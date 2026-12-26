import logo from './logo.png';
export const LOGO=logo;
// Real photos from Wikimedia Commons. Keep the credits: the licences require them.
const F='https://commons.wikimedia.org/wiki/';
const ph=(file,by,alt)=>({src:F+'Special:FilePath/'+encodeURIComponent(file)+'?width=1280',page:F+'File:'+encodeURIComponent(file.replaceAll(' ','_')),by,alt});
export const P={
 hero:ph('Buffalo Nairobi Skyline Savannah Kenya May19 R1600769.jpg','Tagooty','Buffalo in Nairobi National Park with the city skyline behind'),
 flights:ph('Kenya Airways Flight.jpg','Tmaokisa, CC BY-SA 4.0','Kenya Airways plane parked at JKIA'),
 hotels:ph('Eritrean Wedding in Nairobi.jpg','Ninaras, CC BY-SA 4.0','A wedding celebration in Nairobi'),
 city:ph('Nairobi City Skyline.jpg','Raidarmax','Nairobi city seen from Uhuru Park'),
 courier:ph('Boda boda 5.jpg','Elkanah254','Boda boda motorcycle transport in Nairobi'),
 hire:ph('Kenya safari.jpg','DEMOSH, CC BY 2.0','Visitors on a drive in the Maasai Mara')};
