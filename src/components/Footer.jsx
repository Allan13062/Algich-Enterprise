import {W} from '../data/layout.js';
import {LOGO,P} from '../assets/images.js';
import {CONTACT as C} from '../data/contact.js';
import NavLinks from './NavLinks.jsx';

export default function Footer({pick}){
 return (
  <footer className="bg-white text-slate-700 border-t-4 border-sun py-10"><div className={W+" grid gap-8 md:grid-cols-2"}>
   <div><div className="flex items-center gap-3"><img src={LOGO} alt="" className="h-14"/><b className="font-head text-navy">ALGICH ENTERPRISE</b></div><p className="mt-3">{[C.address,C.phone,C.email].filter(Boolean).join(', ')}</p><a className="underline" href="/privacy.html">Privacy policy</a></div>
   <div className="grid grid-cols-2 gap-3"><NavLinks pick={pick}/></div></div>
   <p className={W+" mt-8 text-xs text-slate-500"}>Photos (cropped) via Wikimedia Commons: {Object.values(P).filter(p=>p.page).map(p=><a key={p.page} href={p.page} className="underline mr-2">{p.alt} by {p.by};</a>)}</p>
   <p className={W+" mt-3 text-sm"}>© 2026 Algich Enterprise</p></footer>
 );
}
