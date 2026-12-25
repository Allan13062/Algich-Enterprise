import I from './Icon.jsx';
import {W} from '../data/layout.js';
import {services} from '../data/services.js';
import {P} from '../assets/images.js';

export default function Services({pick}){
 return (
  <section className={W+" py-14"}><h2 className="text-center">Our services at a glance</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{services.map(([ic,n,d,p,t],i)=><article key={n} className="bg-card rounded-xl shadow-lg overflow-hidden flex flex-col"><img src={P[['f','R','t','x','s','w'][i]]} alt="" loading="lazy" className="w-full h-40 object-cover"/><div className="relative p-5 flex-1 flex flex-col"><span className="absolute -top-6 left-5 bg-card rounded-full p-3 shadow text-sun"><I n={ic}/></span><h3 className="font-head font-semibold text-lg mt-4">{n}</h3><p className="opacity-75">{d}</p><div className="flex justify-between items-center mt-auto pt-4"><span className="text-sm">{p}</span><button className="py-2 font-semibold text-ember underline" onClick={()=>pick(t)}>Explore service</button></div></div></article>)}</div></section>
 );
}
