import {useState} from 'react';
import I from './Icon.jsx';
import {W} from '../data/layout.js';
import {LOGO} from '../assets/images.js';
import NavLinks from './NavLinks.jsx';

export default function Footer({pick}){
 const [mail,setMail]=useState(''),[note,setNote]=useState('');
 const links=<NavLinks pick={pick}/>;
 return (
  <footer className="bg-white text-slate-700 border-t-4 border-sun pt-12 pb-8"><div className={W+" grid gap-10 md:grid-cols-3"}>
   <div><div className="flex items-center gap-3"><img src={LOGO} alt="" className="h-14"/><div><b className="font-head text-navy">ALGICH ENTERPRISE</b><p className="text-sm">Transport, travel, logistics</p></div></div>
    <ul className="mt-5 space-y-3">{[['MapPin','Upper Hill, Nairobi, Kenya'],['Phone','Emergency: +254 700 000 000'],['Globe','www.algichenterprise.com']].map(([ic,t])=><li key={t} className="flex gap-3"><I n={ic} size={20} className="shrink-0 text-sun"/>{t}</li>)}</ul></div>
   <div><h3 className="font-head font-semibold text-navy mb-4">Explore</h3><div className="grid grid-cols-2 gap-x-4 gap-y-3">{links}</div></div>
   <div><h3 className="font-head font-semibold text-navy mb-2">Newsletter</h3><p className="text-sm mb-3">Travel deals and logistics updates.</p><form onSubmit={e=>{e.preventDefault();setNote(/^\S+@\S+\.\S+$/.test(mail)?'Demo only: sign-up is not connected yet.':'Enter a valid email address.')}} noValidate><input aria-label="Email address" type="email" placeholder="Your email address" className="f mb-2" value={mail} onChange={e=>setMail(e.target.value)}/><button className="btn w-full">Subscribe</button><p className="mt-2 text-ember">{note}</p></form>
    <div className="mt-4 flex gap-3">{['Facebook','Instagram','Linkedin','Twitter'].map(n=><span key={n} title={n} className="rounded-full border border-slate-200 p-3 text-navy"><I n={n} size={18}/></span>)}</div></div></div>
   <p className={W+" mt-10 pt-5 border-t border-slate-200 text-center text-sm text-slate-500"}>© 2026 Algich Enterprise. All rights reserved.</p></footer>
 );
}
