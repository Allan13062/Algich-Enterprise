import {useAuth} from '../auth/AuthProvider.jsx';
import {useState} from 'react';
import I from './Icon.jsx';
import {W} from '../data/layout.js';
import NavLinks from './NavLinks.jsx';
import {LOGO} from '../assets/images.js';

export default function Header({pick,onAccount}){
 const {user}=useAuth();
 const [menu,setMenu]=useState(false);
 const links=<NavLinks pick={pick} onNavigate={()=>setMenu(false)}/>;
 return (
  <header className="sticky z-20 bg-white text-navy border-b border-gray-200" style={{top:'env(safe-area-inset-top,0px)'}}><div className={W+" py-3 flex items-center justify-between gap-4"}>
   <div className="flex items-center gap-2"><img src={LOGO} alt="Algich Enterprise logo" className="h-11"/><b className="font-head tracking-wide leading-tight">ALGICH<br/><span className="text-xs font-normal">ENTERPRISE</span></b></div>
   <nav className="hidden xl:flex gap-4">{links}</nav>
   <div className="flex gap-3 items-center"><button className="text-sm font-semibold whitespace-nowrap py-2" onClick={onAccount}>{user?'Account':'Sign in'}</button><button className="hidden sm:block btn text-sm whitespace-nowrap" onClick={()=>pick('Airport transfer')}>Get a quote</button><button className="xl:hidden" aria-label="Menu" onClick={()=>setMenu(!menu)}><I n="Menu"/></button></div></div>
   {menu&&<nav className={W+" pb-4 grid gap-3 xl:hidden"}>{links}</nav>}</header>
 );
}
