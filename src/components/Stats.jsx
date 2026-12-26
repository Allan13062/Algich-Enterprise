import {W} from '../data/layout.js';

export default function Stats(){
 return (
  <section id="about" className={W+" py-16"}><h2>How a request works</h2><ol className="grid md:grid-cols-3 gap-6 list-decimal pl-5">{['Choose a service and fill in your trip or delivery details.','Sign in so your request is saved to your account.','We review it and get back to you with a quote.'].map(s=><li key={s} className="border-t-2 border-sun pt-3 text-lg">{s}</li>)}</ol></section>
 );
}
