import {W} from '../data/layout.js';

export default function TopBar(){
 return (
  <div className="bg-navy text-white text-xs"><div className={W+" py-2 flex flex-wrap justify-between gap-2"}><span>Nairobi headquarters, 24/7 support</span><span><a href="tel:+254700000000">+254 700 000 000</a>, <a href="tel:+254200000000">+254 20 000 0000</a></span></div></div>
 );
}
