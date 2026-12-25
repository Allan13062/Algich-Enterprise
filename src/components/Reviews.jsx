import I from './Icon.jsx';
import {W} from '../data/layout.js';
import {reviews} from '../data/reviews.js';

export default function Reviews(){
 return (
  <section className="bg-[#f4f8fc] py-14"><div className={W}><h2 className="text-center">What travellers say</h2><div className="grid md:grid-cols-3 gap-5">{reviews.map(([city,text])=><figure key={city} className="bg-white rounded-xl shadow-md border-t-4 border-sun p-6 flex flex-col"><blockquote className="text-lg">“{text}”</blockquote><figcaption className="mt-auto pt-5 flex items-center gap-2 text-sm text-slate-500"><I n="MapPin" size={16} className="text-sun"/>Sample review, {city}</figcaption></figure>)}</div></div></section>
 );
}
