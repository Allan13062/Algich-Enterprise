import {useEffect,useState} from 'react';
import {supabase} from '../lib/supabase.js';
import {useAuth} from './AuthProvider.jsx';
import Receipts from './Receipts.jsx';
import PayButton from './PayButton.jsx';
import Dialog from './Dialog.jsx';
export default function Account({onClose,onStaff}){
 const [staff,setStaff]=useState(false);
 useEffect(()=>{supabase.rpc('is_staff').then(({data})=>setStaff(!!data))},[]);
 const {user}=useAuth();
 const [profile,setProfile]=useState({full_name:'',phone:''}),[quotes,setQuotes]=useState([]),[password,setPassword]=useState(''),[msg,setMsg]=useState('');
 useEffect(()=>{
  supabase.from('profiles').select('full_name,phone').eq('id',user.id).single().then(({data,error})=>error?setMsg(error.message):setProfile(data));
  supabase.from('quotes').select('*').order('created_at',{ascending:false}).then(({data,error})=>error?setMsg(error.message):setQuotes(data));
 },[user.id]);
 const save=async e=>{
  e.preventDefault();
  let {error}=await supabase.from('profiles').update({full_name:profile.full_name,phone:profile.phone}).eq('id',user.id);
  if(!error&&password)({error}=await supabase.auth.updateUser({password}));
  setMsg(error?error.message:'Saved.');
 };
 const field=(k,label)=><label>{label}<input className="f" value={profile[k]||''} onChange={e=>setProfile({...profile,[k]:e.target.value})}/></label>;
 return <Dialog title="My account" onClose={onClose}>
  <p className="text-sm text-slate-500 mb-3">{user.email}</p>
  <form onSubmit={save} className="grid gap-2">{field('full_name','Full name')}{field('phone','Phone')}
   <label>New password (optional)<input className="f" type="password" minLength={8} value={password} onChange={e=>setPassword(e.target.value)}/></label>
   <button className="btn">Save</button></form>
  <p role="status" className="text-ember mt-2">{msg}</p>
  <h4 className="font-head font-semibold mt-4">My requests</h4>
  {!quotes.length&&<p>No requests yet.</p>}
  <ul>{quotes.map(q=><li key={q.id} className="border-t py-2"><b>{q.service}</b> ({q.status}), {new Date(q.created_at).toLocaleDateString()}<p className="text-sm">{Object.entries(q.details).map(([k,v])=>k+': '+v).join(', ')}</p><PayButton quote={q} phone={profile.phone}/></li>)}</ul>
  <Receipts userId={user.id}/>
  {staff&&<button className="btn mr-3" onClick={onStaff}>Staff screen</button>}
  <button className="underline mt-3" onClick={async()=>{await supabase.auth.signOut();onClose()}}>Sign out</button>
 </Dialog>;
}
