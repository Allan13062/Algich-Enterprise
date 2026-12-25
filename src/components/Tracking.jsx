import {W} from '../data/layout.js';
import Tracker from './Tracker.jsx';

export default function Tracking(){
 return (
  <section id="track" className={W+" py-16"}><h2>Track a shipment or estimate a cost</h2><Tracker/></section>
 );
}
