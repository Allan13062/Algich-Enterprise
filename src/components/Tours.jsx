import {useState} from 'react';
import I from './Icon.jsx';
import {W} from '../data/layout.js';
import {deals} from '../data/deals.js';

export default function Tours({pick}){
 const [filter,setF]=useState('All');
 return (
  <section id="tours" className={W+" pb-16"}><h2>East African tours and popular deals</h2><div className="flex gap-2 mb-5 flex-wrap">{['All','Safari','City','Coast','Cargo'].map(c=><button key={c} onClick={()=>setF(c)} className={'px-4 py-1 rounded-full border '+(filter===c?'bg-navy text-white border-gold':'border-gray-400/40')}>{c}</button>)}</div>
   <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{deals.filter(d=>filter==='All'||d[1]===filter).map(([n,c,t,len,p,it,g,ic])=><article key={n} className="bg-card rounded-lg overflow-hidden flex flex-col"><div className={'h-36 bg-gradient-to-br grid place-items-center text-gold '+g}><I n={ic} size={48}/></div><div className="p-4 flex flex-col flex-1"><h3 className="font-head font-semibold">{n}</h3><p className="text-sm opacity-70 mt-1">{len}. {it}.</p><p className="font-semibold mt-auto pt-3">{p}</p><button className="btn mt-3 text-sm" onClick={()=>pick(t)}>Enquire now</button></div></article>)}</div></section>
 );
}
