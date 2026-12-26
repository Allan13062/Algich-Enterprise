import {ROUTES} from '../src/data/routes.js';
import {renderReceipt} from './receipt.js';
const json=(d,s=200)=>Response.json(d,{status:s});
const db=async(env,path,opts={})=>{
 const r=await fetch(env.SUPABASE_URL+'/rest/v1/'+path,{...opts,headers:{apikey:env.SUPABASE_SERVICE_KEY,Authorization:'Bearer '+env.SUPABASE_SERVICE_KEY,'Content-Type':'application/json',Prefer:'return=representation'}});
 if(!r.ok)throw new Error('Database error '+r.status);
 return r.json();
};
const patch=(env,path,body)=>db(env,path,{method:'PATCH',body:JSON.stringify(body)});
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const email=async(env,to,subject,html,attachments)=>{
 if(!env.RESEND_API_KEY||!to)return false;
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:env.MAIL_FROM,to,subject,html,attachments})});
 if(!r.ok)console.log('Email failed',r.status);
 return r.ok;
};
const userOf=async(env,req)=>{
 const r=await fetch(env.SUPABASE_URL+'/auth/v1/user',{headers:{apikey:env.SUPABASE_SERVICE_KEY,Authorization:req.headers.get('Authorization')||''}});
 return r.ok?r.json():null;
};
async function daraja(env,path,body){
 const t=await fetch(env.MPESA_BASE+'/oauth/v1/generate?grant_type=client_credentials',{headers:{Authorization:'Basic '+btoa(env.MPESA_KEY+':'+env.MPESA_SECRET)}}).then(r=>r.json());
 const ts=new Date(Date.now()+3*3600e3).toISOString().replace(/\D/g,'').slice(0,14);
 return fetch(env.MPESA_BASE+path,{method:'POST',headers:{Authorization:'Bearer '+t.access_token,'Content-Type':'application/json'},
  body:JSON.stringify({BusinessShortCode:env.MPESA_SHORTCODE,Password:btoa(env.MPESA_SHORTCODE+env.MPESA_PASSKEY+ts),Timestamp:ts,...body})}).then(r=>r.json());
}
const stk=(env,origin,phone,amount,id)=>daraja(env,'/mpesa/stkpush/v1/processrequest',{
 TransactionType:env.MPESA_TYPE||'CustomerPayBillOnline',Amount:amount,PartyA:phone,PartyB:env.MPESA_PARTYB||env.MPESA_SHORTCODE,PhoneNumber:phone,
 CallBackURL:origin+'/api/mpesa/callback/'+env.CALLBACK_SECRET,AccountReference:'ALG'+id,TransactionDesc:'Booking'});

const file=async(env,path,opts={})=>fetch(env.SUPABASE_URL+'/storage/v1/object/receipts/'+path,{...opts,headers:{apikey:env.SUPABASE_SERVICE_KEY,Authorization:'Bearer '+env.SUPABASE_SERVICE_KEY,...opts.headers}});
const bytes=async(env,path)=>{const r=await file(env,path);if(!r.ok)throw new Error('Missing file '+path);return new Uint8Array(await r.arrayBuffer())};
// Returns the stored PDF, creating it the first time. Stored files are never overwritten.
async function pdfOf(env,row){
 const path='issued/'+row.id+'.pdf';
 if(!row.pdf_path){
  const [template,bold,body]=await Promise.all(['template.jpg','bold.ttf','body.ttf'].map(n=>bytes(env,'template/'+n)));
  const [old]=row.revision_of?await db(env,'receipts?id=eq.'+row.revision_of):[];
  const up=await file(env,path,{method:'POST',headers:{'Content-Type':'application/pdf'},body:await renderReceipt(row,{template,bold,body},old?.number)});
  if(!up.ok&&!(await file(env,path)).ok)throw new Error('Could not store receipt '+row.number);
  await patch(env,'receipts?pdf_path=is.null&id=eq.'+row.id,{pdf_path:path});
 }
 return bytes(env,path);
}
const base64=b=>{let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(s)};

// Safe to call repeatedly: confirms with Safaricom, issues one receipt, stores it, emails it once.
async function settle(env,checkout){
 const where='payments?checkout_id=eq.'+encodeURIComponent(checkout);
 const [p]=await db(env,where);
 if(!p?.receipt||!['pending','paid'].includes(p.status))return;
 if(p.status==='pending'){
  const q=await daraja(env,'/mpesa/stkpushquery/v1/query',{CheckoutRequestID:checkout});
  if(String(q.ResultCode)!=='0')return console.log('Payment not yet verified',checkout);
 }
 const [row]=await db(env,'rpc/confirm_payment',{method:'POST',body:JSON.stringify({p_checkout:checkout})});
 if(!row)return;
 const pdf=await pdfOf(env,row);
 const [claim]=await patch(env,'receipts?emailed_at=is.null&id=eq.'+row.id,{emailed_at:new Date().toISOString()});
 if(!claim)return;
 const sent=await email(env,row.email,'Payment received: receipt #'+row.number,
  '<h2>Payment confirmed</h2><p>Receipt #'+row.number+', KSh '+row.amount+', M-Pesa '+esc(row.mpesa_ref)+'. Your receipt is attached and is also under My account.</p>',
  [{filename:'Algich-receipt-'+row.number+'.pdf',content:base64(pdf)}]).catch(()=>false);
 if(!sent)await patch(env,'receipts?id=eq.'+row.id,{emailed_at:null});
}
async function callback(env,req){
 const c=(await req.json()).Body?.stkCallback;
 if(!c)return json({},400);
 const items=Object.fromEntries((c.CallbackMetadata?.Item||[]).map(i=>[i.Name,i.Value]));
 const where='payments?status=eq.pending&receipt=is.null&checkout_id=eq.'+encodeURIComponent(c.CheckoutRequestID);
 const [p]=await db(env,where);
 if(p){
  const ok=c.ResultCode===0&&Number(items.Amount)>=p.amount&&items.MpesaReceiptNumber;
  await patch(env,where,ok?{receipt:items.MpesaReceiptNumber}:{status:'failed'});
 }
 if(c.ResultCode===0)await settle(env,c.CheckoutRequestID);
 return json({ResultCode:0,ResultDesc:'Accepted'});
}
export default{async fetch(req,env){
 const url=new URL(req.url);
 if(!url.pathname.startsWith('/api/'))return env.ASSETS.fetch(req);
 if(req.method!=='POST')return json({error:'Not found'},404);
 try{
  if(env.CALLBACK_SECRET&&url.pathname==='/api/mpesa/callback/'+env.CALLBACK_SECRET)return await callback(env,req);
  const user=await userOf(env,req);
  if(!user)return json({error:'Please sign in again.'},401);
  const body=await req.json();
  if(url.pathname==='/api/receipts/sync'){
   const rows=await db(env,'payments?receipt=not.is.null&status=in.(pending,paid)&order=created_at.desc&limit=10&user_id=eq.'+user.id);
   for(const p of rows)await settle(env,p.checkout_id).catch(e=>console.log(e.message));
   return json({ok:true});
  }
  if(url.pathname==='/api/receipts/pdf'){
   if(!/^[0-9a-f-]{36}$/.test(body.id))return json({error:'Not found'},404);
   const [row]=await db(env,'receipts?id=eq.'+body.id);
   const allowed=row&&(row.user_id===user.id||(await db(env,'staff?user_id=eq.'+user.id)).length);
   if(!allowed)return json({error:'Not found'},404);
   return new Response(await pdfOf(env,row),{headers:{'Content-Type':'application/pdf','Cache-Control':'private, no-store'}});
  }
  const id=Number(body.quoteId)|0;
  const mine='quotes?id=eq.'+id+'&user_id=eq.'+user.id;
  if(url.pathname==='/api/notify'){
   const [q]=await patch(env,mine+'&notified=is.false',{notified:true});
   if(q){const html='<p>Booking request #'+q.id+': '+esc(q.service)+'</p><p>'+esc(Object.entries(q.details).map(([k,v])=>k+': '+v).join(', '))+'</p>';
    await email(env,env.STAFF_EMAIL,'New booking #'+q.id,html);
    await email(env,user.email,'We received your request #'+q.id,html+'<p>We will confirm shortly.</p>')}
   return json({ok:true});
  }
  if(url.pathname==='/api/pay'){
   const phone=String(body.phone||'').replace(/\D/g,'').replace(/^0/,'254');
   if(!/^254[17]\d{8}$/.test(phone))return json({error:'Save a valid Safaricom number under My account first.'},400);
   const [q]=await db(env,mine);
   if(!q||['paid','completed','cancelled'].includes(q.status))return json({error:'This booking cannot be paid.'},400);
   const amount=q.price??ROUTES[q.details.Route]?.[q.details.Vehicle];
   if(!amount)return json({error:'We have not set a price yet.'},400);
   const recent=await db(env,'payments?quote_id=eq.'+id+'&status=eq.pending&created_at=gt.'+new Date(Date.now()-90e3).toISOString());
   if(recent.length)return json({error:'A prompt was just sent. Check your phone.'},429);
   const r=await stk(env,url.origin,phone,amount,id);
   if(r.ResponseCode!=='0')return json({error:'M-Pesa could not start the payment.'},502);
   await db(env,'payments',{method:'POST',body:JSON.stringify({checkout_id:r.CheckoutRequestID,quote_id:id,user_id:user.id,email:user.email,amount})});
   return json({amount});
  }
  return json({error:'Not found'},404);
 }catch(e){console.log(e.message);return json({error:'Something went wrong. Please try again.'},500)}
}};
