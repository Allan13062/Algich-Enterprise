import {PDFDocument,rgb} from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
const SIZE=562.5,K=SIZE/1080*0.988; // grid measured from the design
const NAVY=rgb(4/255,31/255,90/255),ORANGE=rgb(1,.36,0),DARK=rgb(.17,.17,.17),WHITE=rgb(1,1,1);
const clean=s=>String(s??'').replace(/→/g,'-').replace(/[^\x20-\x7E\xA0-\xFF\u2013\u2014\u2019\u2026]/g,'').trim();
const money=n=>'Ksh '+Number(n).toLocaleString('en-US',{minimumFractionDigits:2});

export async function renderReceipt(r,assets,previous){
 const pdf=await PDFDocument.create();pdf.registerFontkit(fontkit);
 const page=pdf.addPage([SIZE,SIZE]);
 page.drawImage(await pdf.embedJpg(assets.template),{x:0,y:0,width:SIZE,height:SIZE});
 const bold=await pdf.embedFont(assets.bold),body=await pdf.embedFont(assets.body);
 // x, y and size use the 1080px grid of the original design
 const put=(t,x,y,size=15,color=DARK,font=bold,max=0,centre=false)=>{
  t=clean(t);
  while(max&&size>9&&font.widthOfTextAtSize(t,size*K)>max*K)size-=.5;
  if(centre)x-=font.widthOfTextAtSize(t,size*K)/K/2;
  page.drawText(t,{x:x*K,y:SIZE-y*K,size:size*K,font,color});
 };
 const date=new Date(r.paid_at).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Africa/Nairobi'}).replace(/ (\d{4})$/,', $1');
 put('Date : '+date,628,202,20,ORANGE);
 put('Receipt #'+r.number,628,246,20,DARK,bold,250);
 put(r.customer_name.toUpperCase(),224,256,21,DARK,bold,370);
 if(previous)put('Replaces receipt #'+previous,628,272,11,DARK,body);
 // Columns are centred under the AMOUNT, QTY and TOTAL headings; each detail gets its own line.
 let y=398;
 for(const i of r.items){
  const lines=[];
  for(const part of clean(i.description).split(', ')){
   let line='';
   for(const word of part.split(' ')){
    const next=(line+' '+word).trim();
    if(line&&bold.widthOfTextAtSize(next,15*K)>300*K){lines.push(line);line=word}else line=next;
   }
   lines.push(line);
  }
  if(y+(lines.length-1)*19>508)throw new Error('Too many item lines for the template');
  lines.forEach((l,n)=>put(l,224,y+n*19,n?13.5:15,DARK,n?body:bold,300));
  put(money(i.unit),635,y,15,DARK,bold,170,true);put(i.qty,737,y,15,DARK,bold,0,true);put(money(i.unit*i.qty),823,y,15,DARK,bold,150,true);
  y+=lines.length*19+20;
 }
 put('Ref: '+r.mpesa_ref,224,658,15);
 put(': '+money(r.amount),721,591,18,ORANGE,bold,180);
 put(money(r.amount),718,635,18,WHITE,bold,140);
 return pdf.save();
}
