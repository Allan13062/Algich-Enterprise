import {useState} from 'react';
import {tabs} from '../data/booking.js';

export default function BookingForm({type,onDone}){
 const [v,set]=useState({}),[err,setErr]=useState('');
 const fields=[...tabs[type][1]].filter(f=>!(v.Trip==='One way'&&f.startsWith('Return|')));
 const go=e=>{e.preventDefault();
  if(fields.some(f=>{const [n,t]=f.split('|');return !(t&&t.includes(','))&&!v[n]}))return setErr('Fill in every field to get your quote.');
  if((v['Return']&&v.Trip!=='One way'&&v['Return']<v['Departure'])||(v['End date']&&v['End date']<v['Start date'])||(v['Check-out date']&&v['Check-out date']<=v['Check-in date']))return setErr('The end date must be after the start date.');
  setErr('');onDone(type,Object.fromEntries(fields.map(f=>{const [n,t]=f.split('|');return [n,v[n]??t?.split(',')[0]]})))};
 return <form onSubmit={go} noValidate className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
  {fields.map(f=>{const [n,t]=f.split('|');const p={className:'f mt-1',value:v[n]||'',onChange:e=>set({...v,[n]:e.target.value})};
   return <label key={n} className="text-sm font-medium">{n}{t&&t.includes(',')?<select {...p}>{t.split(',').map(o=><option key={o}>{o}</option>)}</select>:<input {...p} type={t||'text'} min={t==='number'?1:undefined}/>}</label>})}
  <button className="btn self-end w-full">Request a quote</button>
  {err&&<p role="alert" className="sm:col-span-2 md:col-span-3 text-ember font-medium">{err}</p>}
 </form>}
