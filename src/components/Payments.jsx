import I from './Icon.jsx';
import {W} from '../data/layout.js';

export default function Payments(){
 return (
  <section className="bg-white py-14 border-t border-slate-200"><div className={W}>
   <h2 className="text-center">Pay your way</h2><div className="grid grid-cols-2 md:grid-cols-5 gap-3">{[['Smartphone','M-Pesa','Lipa na M-Pesa'],['CreditCard','Visa','Debit and credit'],['CreditCard','Mastercard','Debit and credit'],['Wallet','Airtel Money','Mobile money'],['Landmark','Bank wire','Corporate transfers']].map(([ic,n,d],i)=><div key={n} className={'rounded-xl border border-slate-200 p-4 text-center shadow-sm '+(i===4?'col-span-2 md:col-span-1':'')}><I n={ic} className="mx-auto text-sun" size={26}/><b className="block mt-2">{n}</b><span className="text-sm text-slate-500">{d}</span></div>)}</div>
   <h2 className="text-center !mt-14">Memberships and accreditations</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{[['KATO','Kenya Association of Tour Operators'],['KCAA','Kenya Civil Aviation Authority'],['IATA','Travel partner'],['KRA AEO','Authorised Economic Operator']].map(([n,d])=><div key={n} className="flex items-center gap-3 rounded-xl bg-[#f4f8fc] p-4"><I n="BadgeCheck" className="shrink-0 text-gold" size={30}/><div><b className="font-head">{n}</b><p className="text-sm text-slate-600">{d}</p></div></div>)}</div></div></section>
 );
}
