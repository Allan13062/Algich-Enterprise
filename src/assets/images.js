import logo from './logo.png';
export const LOGO=logo;
// Real photos from Wikimedia Commons. Keep the credits: the licences require them.
const F='https://commons.wikimedia.org/wiki/';
const ph=(file,by,alt)=>({src:F+'Special:FilePath/'+encodeURIComponent(file)+'?width=1280',page:F+'File:'+encodeURIComponent(file.replaceAll(' ','_')),by,alt});
export const P={
 hero:ph('Buffalo Nairobi Skyline Savannah Kenya May19 R1600769.jpg','Tagooty','Buffalo in Nairobi National Park with the city skyline behind'),
 travel:ph('KISU - Boats and landing sites on Lake Victoria at Kisumu, Kenya, 2012.jpg','JosepMGracia, CC BY-SA 4.0','Boats on Lake Victoria at Kisumu'),
 hotels:ph('Diani Beach, Kenya - 51976371945.jpg','Ninara, CC BY 2.0','Diani Beach on the Kenyan coast'),
 flights:ph('Kisumu International Airport Terminal.jpg','Mholanzi, CC BY-SA 4.0','Kisumu International Airport terminal'),
 city:ph('Lake Victoria, Sunset at Dunga Hill Camp.jpg','a Wikimedia Commons contributor','Sunset over Lake Victoria at Dunga'),
 courier:ph('Boda boda 5.jpg','Elkanah254','Boda boda motorcycle transport in Nairobi'),
 hire:ph('Kenya safari.jpg','DEMOSH, CC BY 2.0','Visitors on a drive in the Maasai Mara')};
