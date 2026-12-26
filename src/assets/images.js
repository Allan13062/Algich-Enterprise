import logo from './logo.png';
import sarova from './sarova.jpg';
import boats from './boats.jpg';
import airport from './airport.jpg';
export const LOGO=logo;
// Real photos from Wikimedia Commons. Keep the credits: the licences require them.
const F='https://commons.wikimedia.org/wiki/';
const ph=(file,by,alt)=>({src:F+'Special:FilePath/'+encodeURIComponent(file)+'?width=1280',page:F+'File:'+encodeURIComponent(file.replaceAll(' ','_')),by,alt});
export const P={
 hero:ph('Buffalo Nairobi Skyline Savannah Kenya May19 R1600769.jpg','Tagooty','Buffalo in Nairobi National Park with the city skyline behind'),
 travel:{src:boats,alt:'Painted boats at Dunga beach on Lake Victoria, Kisumu'},
 hotels:{src:sarova,alt:'Sarova Imperial hotel in Kisumu'},
 flights:{src:airport,alt:'Kenya Airways Dreamliner parked at an airport terminal'},
 city:ph('Lake Victoria, Sunset at Dunga Hill Camp.jpg','a Wikimedia Commons contributor','Sunset over Lake Victoria at Dunga'),
 courier:ph('Boda boda 5.jpg','Elkanah254','Boda boda motorcycle transport in Nairobi'),
 hire:ph('Kenya safari.jpg','DEMOSH, CC BY 2.0','Visitors on a drive in the Maasai Mara')};
