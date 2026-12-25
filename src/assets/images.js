import logo from './logo.png';
export const LOGO=logo;
// Real photos from Wikimedia Commons. Keep the credits: the licences require them.
const F='https://commons.wikimedia.org/wiki/';
const ph=(file,by,alt)=>({src:F+'Special:FilePath/'+encodeURIComponent(file)+'?width=1280',page:F+'File:'+encodeURIComponent(file.replaceAll(' ','_')),by,alt});
export const P={
 hero:ph('Buffalo Nairobi Skyline Savannah Kenya May19 R1600769.jpg','Tagooty','Buffalo in Nairobi National Park with the city skyline behind'),
 flights:ph('Kenya Airways Flight.jpg','Tmaokisa, CC BY-SA 4.0','Kenya Airways plane parked at JKIA'),
 hotels:ph('Diani Beach, Kenya - 51976371945.jpg','Ninara, CC BY 2.0','Diani Beach on the Kenyan coast'),
 freight:ph("A general view of Mombasa Port on Kenya's Indian Ocean coast.jpg",'MEAACT / Stuart Price','Mombasa Port'),
 transfers:ph('Nairobi Green Park Terminal.jpg','Wikimedia Commons contributor','Green Park bus terminal in Nairobi'),
 safari:ph('Elephants at Amboseli national park against Mount Kilimanjaro.jpg','Amoghavarsha JS','Elephants in Amboseli with Mount Kilimanjaro behind'),
 amboseli:ph('Kilimanjaro from Amboseli.jpg','Sergey Pesterev, CC BY-SA 4.0','Mount Kilimanjaro seen from Amboseli')};
