import {useState} from 'react';
import {api} from '../lib/api.js';
export default function PayButton({quote,phone}){
 const [msg,setMsg]=useState(''),[busy,setBusy]=useState(false);
 const pay=async()=>{setBusy(true);setMsg('Sending…');
  try{const r=await api('pay',{quoteId:quote.id,phone});setMsg('Enter your M-Pesa PIN on your phone to pay KSh '+r.amount+'.')}catch(e){setMsg(e.message)}
  setBusy(false)};
 if(['paid','completed','cancelled'].includes(quote.status))return null;
 return <div>{quote.driver_name&&<p className="text-sm">Driver: {quote.driver_name}, {quote.driver_phone}, {quote.vehicle_plate}</p>}
  <button className="btn text-sm mt-1" disabled={busy} onClick={pay}>Pay with M-Pesa</button><p role="status" className="text-sm">{msg}</p></div>;
}
