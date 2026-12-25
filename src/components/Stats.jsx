import {W} from '../data/layout.js';

export default function Stats(){
 return (
  <section id="about" className="bg-white text-navy py-14 border-y border-slate-200"><div className={W}><p className="font-head text-2xl max-w-2xl">From JKIA and Mombasa Port to the World — East Africa’s Trusted Mobility Partner.</p><div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">{[['15,000+','Safe trips'],['50+','Global logistics partners'],['250+','Safari and tour destinations'],['100%','Kenyan managed, globally connected']].map(([n,l])=><div key={l} className="border-l-2 border-gold pl-4"><b className="font-head text-3xl">{n}</b><p className="text-slate-600">{l}</p></div>)}</div></div></section>
 );
}
