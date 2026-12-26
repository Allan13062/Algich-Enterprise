import {useCallback,useEffect,useState} from 'react';
import {supabase} from '../lib/supabase.js';
import {api} from '../lib/api.js';

async function download(r,setMsg){
 setMsg('Preparing receipt…');
 const {data}=await supabase.auth.getSession();
 const res=await fetch('/api/receipts/pdf',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+data.session?.access_token},body:JSON.stringify({id:r.id})}).catch(()=>null);
 if(!res?.ok)return setMsg('Could not download. Please try again.');
 const a=document.createElement('a');a.href=URL.createObjectURL(await res.blob());a.download='Algich-receipt-'+r.number+'.pdf';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);setMsg('');
}
// With userId: the customer's own receipts. Without: all receipts (staff; the database enforces this).
export default function Receipts({userId}){
 const [rows,setRows]=useState([]),[msg,setMsg]=useState(''),[search,setSearch]=useState(''),[from,setFrom]=useState(''),[to,setTo]=useState('');
 const load=useCallback(async()=>{
  let q=supabase.from('receipts').select('*').order('created_at',{ascending:false}).limit(100);
  if(userId)q=q.eq('user_id',userId);
  const term=search.replace(/[^\p{L}\p{N} '-]/gu,'');
  if(term)q=q.or(`customer_name.ilike."%${term}%",number.ilike."%${term}%"`);
  if(from)q=q.gte('paid_at',from+'T00:00:00+03:00');
  if(to)q=q.lte('paid_at',to+'T23:59:59+03:00');
  const {data,error}=await q;
  if(error)setMsg(error.message);else setRows(data);
 },[userId,search,from,to]);
 useEffect(()=>{load()},[load]);
 useEffect(()=>{if(userId)api('receipts/sync',{}).then(load).catch(()=>{})},[userId,load]);
 return <section className="mt-4">
  <h4 className="font-head font-semibold">{userId?'My receipts':'Issued receipts'}</h4>
  {!userId&&<div className="grid grid-cols-2 gap-2 my-2">
   <input className="f col-span-2" aria-label="Search name or receipt number" placeholder="Name or receipt number" value={search} onChange={e=>setSearch(e.target.value)}/>
   <label className="text-sm">From<input className="f" type="date" value={from} onChange={e=>setFrom(e.target.value)}/></label>
   <label className="text-sm">To<input className="f" type="date" value={to} onChange={e=>setTo(e.target.value)}/></label></div>}
  <button className="underline text-sm" onClick={load}>Refresh</button>
  <p role="status" className="text-ember">{msg}</p>
  {!rows.length&&<p>No receipts yet.</p>}
  <ul>{rows.map(r=><li key={r.id} className="border-t py-2 text-sm break-words">
   <b>#{r.number}</b>, KSh {r.amount.toLocaleString()}, {new Date(r.paid_at).toLocaleDateString('en-GB')}
   <p>{!userId&&r.customer_name+', '}{r.service}, booking #{r.quote_id}, M-Pesa {r.mpesa_ref}</p>
   {!userId&&<p className="text-slate-500">Payment request {r.checkout_id}</p>}
   {r.reason&&<p>Corrected: {r.reason}</p>}
   {rows.some(x=>x.revision_of===r.id)&&<p>Replaced by a newer receipt.</p>}
   <button className="underline font-semibold py-2" onClick={()=>download(r,setMsg)}>Download PDF</button></li>)}</ul>
 </section>;
}
