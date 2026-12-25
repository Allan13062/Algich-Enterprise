import I from './Icon.jsx';
import {W} from '../data/layout.js';
import {tabs} from '../data/booking.js';
import {P} from '../assets/images.js';
import BookingForm from './BookingForm.jsx';

export default function Hero({tab,setTab,onDone}){
 return (<>
  <section className="relative bg-gradient-to-b from-[#b9d8f0] to-[#f4f8fc] text-navy">
   <img src={P.L} alt="" className="hidden lg:block absolute left-0 bottom-0 w-[30%] h-full object-cover object-bottom [mask-image:linear-gradient(to_right,black_65%,transparent)]"/>
   <img src={P.R} alt="" className="hidden lg:block absolute right-0 bottom-0 w-[30%] h-full object-cover object-bottom [mask-image:linear-gradient(to_left,black_65%,transparent)]"/>
   <div className="relative max-w-2xl mx-auto px-5 pt-10 pb-6 lg:pt-16 lg:pb-44 text-center"><h1 className="font-head font-semibold text-3xl md:text-5xl leading-tight">Connecting Kenya to the World. Connecting the World to Kenya.</h1>
    <p className="mt-4 md:text-lg">Global flights, luxury hotels, reliable logistics, airport transfers and unforgettable East African safaris. Karibu.</p></div>
   <img src={P.L} alt="Airport, train and taxi" className="lg:hidden w-full h-48 sm:h-72 object-cover object-bottom"/></section>
  <div className={W+" relative z-10 -mt-6 lg:-mt-32"}><div id="book" className="max-w-4xl mx-auto bg-card text-ink rounded-xl shadow-2xl overflow-hidden">
     <div className="grid grid-cols-5 border-b border-gray-400/30">{Object.keys(tabs).map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)} className={'flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-3 text-[11px] sm:text-sm font-semibold border-b-4 '+(tab===t?'border-sun':'border-transparent opacity-60')}><I n={tabs[t][0]} size={18} className="text-sun"/>{t}</button>)}</div>
     <div className="p-4 sm:p-6"><BookingForm key={tab} type={tab} onDone={onDone}/></div></div>
    <p className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm opacity-75">{['M-Pesa & Card Secured','KATO Registered','24/7 Global Support','Live Tracking'].map(x=><span key={x}>{x}</span>)}</p></div>
 </>);
}
