import {W} from '../data/layout.js';
import {services} from '../data/services.js';
import {P} from '../assets/images.js';

export default function Services({pick}){
 return (
  <section className={W+" py-14 md:py-20"}><h2>Our services</h2>
   <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.map(([k,n,d,t])=><article key={k} className={'flex flex-col overflow-hidden rounded-xl bg-white border border-gray-200 shadow-sm'}>
    <img src={P[k].src} alt={P[k].alt} loading="lazy" className={'w-full h-56 object-cover bg-slate-200'}/>
    <div className="flex flex-1 flex-col items-start p-5"><h3 className="font-head font-semibold text-xl">{n}</h3><p className="mt-1 mb-4 text-slate-600">{d}</p>
    <button className="btn mt-auto w-full sm:w-auto" onClick={()=>pick(t)}>Request a quote</button></div></article>)}</div></section>
 );
}
