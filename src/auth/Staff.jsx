import {useEffect,useState} from 'react';
import {supabase} from '../lib/supabase.js';
import {waLink} from '../components/WhatsAppButton.jsx';
import Receipts from './Receipts.jsx';
import Dialog from './Dialog.jsx';
function Row({q,customer}){
 const [f,set]=useState(q),[msg,setMsg]=useState('');
 const save=async()=>{const {price,driver_name,driver_phone,vehicle_plate,status}=f;
  const {error}=await supabase.from('quotes').update({price:price||null,driver_name,driver_phone,vehicle_plate,status}).eq('id',q.id);
  setMsg(error?error.message:'Saved')};
 const input=(k,label,type)=><input className="f" aria-label={label} placeholder={label} type={type||'text'} value={f[k]??''} onChange={e=>set({...f,[k]:e.target.value})}/>;
 const phone=(customer?.phone||'').replace(/\D/g,'').replace(/^0/,'254');
 return <li className="border-t py-3 grid gap-2"><b>#{q.id} {q.service}, {customer?.full_name} {customer?.phone}</b>
  <p className="text-sm">{Object.entries(q.details).map(([k,v])=>k+': '+v).join(', ')}</p>
  {input('price','Price (KSh)','number')}{input('driver_name','Driver name')}{input('driver_phone','Driver phone')}{input('vehicle_plate','Number plate')}
  <select className="f" aria-label="Status" value={f.status} onChange={e=>set({...f,status:e.target.value})}>{['new','confirmed','paid','completed','cancelled'].map(s=><option key={s}>{s}</option>)}</select>
  <button className="btn" onClick={save}>Save</button>
  {phone&&<a className="underline" target="_blank" rel="noreferrer" href={waLink('Algich booking #'+q.id+': driver '+(f.driver_name||'to be assigned')+' '+(f.driver_phone||'')+' '+(f.vehicle_plate||''),phone)}>WhatsApp customer</a>}
  <span role="status">{msg}</span></li>;
}
export default function Staff({onClose}){
 const [rows,setRows]=useState([]),[people,setPeople]=useState({}),[msg,setMsg]=useState('Loading…');
 useEffect(()=>{Promise.all([supabase.from('quotes').select('*').order('created_at',{ascending:false}).limit(50),supabase.from('profiles').select('*')]).then(([q,p])=>{
  setMsg(q.error?.message||p.error?.message||'');setRows(q.data||[]);setPeople(Object.fromEntries((p.data||[]).map(x=>[x.id,x])))})},[]);
 return <Dialog title="Staff: latest bookings" onClose={onClose}><p>{msg}</p><ul>{rows.map(q=><Row key={q.id} q={q} customer={people[q.user_id]}/>)}</ul><Receipts/></Dialog>;
}
