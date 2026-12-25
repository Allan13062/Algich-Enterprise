import {useState,useEffect} from 'react';
import {useAuth} from './auth/AuthProvider.jsx';
import AuthDialog from './auth/AuthDialog.jsx';
import Account from './auth/Account.jsx';
import Dialog from './auth/Dialog.jsx';
import {holdQuote,takeQuote,saveQuote} from './lib/quotes.js';
import TopBar from './components/TopBar.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Stats from './components/Stats.jsx';
import Tracking from './components/Tracking.jsx';
import Tours from './components/Tours.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton, {waLink} from './components/WhatsAppButton.jsx';

import Staff from './auth/Staff.jsx';
import {api} from './lib/api.js';

export default function App(){
 const [tab,setTab]=useState('Flights'),[dialog,setDialog]=useState(null),[notice,setNotice]=useState('');
 const {user}=useAuth();
 const send=async q=>{
  const {data,error}=await saveQuote(q);
  if(error)holdQuote(q);
  else api('notify',{quoteId:data.id}).catch(()=>{});
  setDialog(null);
  setNotice(error?'We could not save your request. Please try again or call us.':'Your '+q.service+' request is saved. You can see it under My account.');
 };
 useEffect(()=>{if(!user)return;setDialog(d=>d==='auth'?null:d);const q=takeQuote();if(q)send(q)},[user?.id]);
 const submit=(service,details)=>{
  const q={service,details};
  if(user)return send(q);
  holdQuote(q);setDialog('auth');
 };
 const pick=t=>{setTab(t);document.getElementById('book').scrollIntoView()};
 return <div id="top">
  <TopBar/><Header pick={pick} onAccount={()=>setDialog(user?'account':'auth')}/><Hero tab={tab} setTab={setTab} onDone={submit}/>
  <Services pick={pick}/><Stats/><Tracking/><Tours pick={pick}/><Footer pick={pick}/><WhatsAppButton/>
  {dialog==='auth'&&<AuthDialog onClose={()=>setDialog(null)}/>}
  {dialog==='account'&&user&&<Account onClose={()=>setDialog(null)} onStaff={()=>setDialog('staff')}/>}
  {dialog==='staff'&&user&&<Staff onClose={()=>setDialog(null)}/>}
  {notice&&<Dialog title="Your request" onClose={()=>setNotice('')}>
  <p>{notice}</p>
  <a className="btn inline-block mt-4" target="_blank" rel="noreferrer"
    href={waLink('Hello, I need help with my booking. '+notice)}>Message us on WhatsApp</a>
</Dialog>}
 </div>;
}
