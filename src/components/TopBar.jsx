import {W} from '../data/layout.js';
import {CONTACT as C} from '../data/contact.js';

export default function TopBar(){
 return (
  <div className="bg-navy text-white text-xs"><div className={W+" py-2 flex flex-wrap justify-between gap-2"}><span>{C.address}</span>{C.phone&&<a href={'tel:'+C.phone.replace(/\s/g,'')}>{C.phone}</a>}</div></div>
 );
}
