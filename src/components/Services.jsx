import {W} from '../data/layout.js';
import {services} from '../data/services.js';
import {P} from '../assets/images.js';

export default function Services({pick}){
 return (
  <section className={W+" py-16"}><h2>What we arrange</h2><div className="grid sm:grid-cols-2 gap-x-6 gap-y-10">{services.map(([k,n,d,t])=><article key={k}><img src={P[k].src} alt={P[k].alt} loading="lazy" className="w-full aspect-[3/2] object-cover rounded-lg bg-slate-200"/><h3 className="font-head font-semibold text-xl mt-3">{n}</h3><p className="text-slate-600">{d}</p><button className="py-2 font-semibold text-ember underline" onClick={()=>pick(t)}>Request a quote</button></article>)}</div></section>
 );
}
