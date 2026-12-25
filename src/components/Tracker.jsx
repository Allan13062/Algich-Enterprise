import {useState} from 'react';
import {km} from '../data/rates.js';

export default function Tracker(){
 const [tab,setTab]=useState('Track'),[id,setId]=useState(''),[res,setRes]=useState(null),[a,setA]=useState('Nairobi'),[b,setB]=useState('Mombasa'),[kg,setKg]=useState(100);
 const d=a==='International'||b==='International'?6000:Math.abs(km[a]-km[b]);
 const price=Math.round(2500+kg*(a==='International'||b==='International'?650:12+d*.06));
 return <div className="bg-card rounded-lg p-6 shadow-xl text-ink">
  <div className="flex gap-6 border-b mb-4 border-gray-400/30">{['Track','Estimate'].map(t=><button key={t} onClick={()=>setTab(t)} className={'pb-2 font-semibold border-b-2 '+(tab===t?'border-sun':'border-transparent opacity-60')}>{t}</button>)}</div>
  {tab==='Track'?<div><div className="flex flex-col sm:flex-row gap-2"><input aria-label="Tracking ID" className="f" placeholder="ALG-7492-KE" value={id} onChange={e=>setId(e.target.value.toUpperCase())}/><button className="btn" onClick={()=>setRes(/^ALG-\d{4}-KE$/.test(id.trim()))}>Track</button></div>
   {res===false&&<p className="mt-3 text-ember">Enter an ID in the form ALG-1234-KE.</p>}
   {res&&<ol className="mt-4 border-l-2 border-sun pl-4 space-y-2">{['Booked in Mombasa','Cleared at port','In transit near Voi','Nairobi delivery pending'].map(s=><li key={s}>{s}</li>)}<li className="text-sm opacity-60">Sample data, not a live shipment</li></ol>}</div>
  :<div className="grid sm:grid-cols-3 gap-3">{[['From',a,setA],['To',b,setB]].map(([n,v,s])=><label key={n}>{n}<select className="f" value={v} onChange={e=>s(e.target.value)}>{Object.keys(km).map(k=><option key={k}>{k}</option>)}</select></label>)}<label>Weight (kg)<input type="number" min="1" className="f" value={kg} onChange={e=>setKg(e.target.value)}/></label>
   <p className="sm:col-span-3 font-head text-2xl">{a===b?'Choose two different places':kg>0?'About Ksh '+price.toLocaleString():'Enter a weight'}</p><p className="sm:col-span-3 text-sm opacity-60">Illustrative rate only, not a binding quote.</p></div>}
 </div>}
