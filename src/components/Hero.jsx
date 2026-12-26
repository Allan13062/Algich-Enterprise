import I from './Icon.jsx';
import {W} from '../data/layout.js';
import {tabs} from '../data/booking.js';
import {P} from '../assets/images.js';
import BookingForm from './BookingForm.jsx';

export default function Hero({tab,setTab,onDone}){
 return (<>
  <section className="relative bg-navy text-white">
   <img src={P.hero.src} alt={P.hero.alt} className="absolute inset-0 w-full h-full object-cover"/>
   <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-navy/10"/>
   <div className={W+" relative min-h-[420px] md:min-h-[560px] flex flex-col justify-end pt-24 pb-16 md:pb-40"}>
    <h1 className="font-head font-semibold text-4xl md:text-6xl leading-tight max-w-3xl">Travel with confidence, starting in Kisumu.</h1>
    <p className="mt-3 text-lg max-w-xl">Trips, hotel bookings, airport transfers, city tours, deliveries and car hire with a driver.</p></div></section>
  <div className={W+" relative z-10 -mt-8 md:-mt-28"}><div id="book" className="bg-card rounded-lg shadow-xl overflow-hidden border-t-4 border-sun">
   <div className="grid grid-cols-3 md:grid-cols-6 border-b border-gray-200">{Object.keys(tabs).map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)} className={'flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-3 text-[11px] leading-tight text-center px-1 sm:text-sm font-semibold '+(tab===t?'bg-navy text-white':'text-navy')}><I n={tabs[t][0]} size={18}/>{t}</button>)}</div>
   <div className="p-4 sm:p-6"><BookingForm key={tab} type={tab} onDone={onDone}/></div></div></div>
 </>);
}
