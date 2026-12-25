import {W} from '../data/layout.js';
import {deals} from '../data/deals.js';
import {P} from '../assets/images.js';

export default function Tours({pick}){
 return (
  <section id="tours" className="bg-navy text-white py-16"><div className={W}><h2>See Kenya</h2><div className="grid md:grid-cols-3 gap-8">{deals.map(([n,k,t,d])=><article key={n} className="flex flex-col"><img src={P[k].src} alt={P[k].alt} loading="lazy" className="w-full aspect-[4/5] max-h-96 object-cover rounded-lg bg-slate-700"/><h3 className="font-head font-semibold text-lg mt-3">{n}</h3><p className="text-slate-300 mb-3">{d}</p><button className="btn mt-auto" onClick={()=>pick(t)}>Request a quote</button></article>)}</div></div></section>
 );
}
