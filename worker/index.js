import {ROUTES} from '../src/data/routes.js';
const json=(d,s=200)=>Response.json(d,{status:s});
const db=async(env,path,opts={})=>{
 const r=await fetch(env.SUPABASE_URL+'/rest/v1/'+path,{...opts,headers:{apikey:env.SUPABASE_SERVICE_KEY,Authorization:'Bearer '+env.SUPABASE_SERVICE_KEY,'Content-Type':'application/json',Prefer:'return=representation'}});
 if(!r.ok)throw new Error('Database error '+r.status);
 return r.json();
};
const patch=(env,path,body)=>db(env,path,{method:'PATCH',body:JSON.stringify(body)});
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const email=async(env,to,subject,html)=>{
 if(!env.RESEND_API_KEY||!to)return;
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:env.MAIL_FROM,to,subject,html})});
 if(!r.ok)console.log('Email failed',r.status);
};
const userOf=async(env,req)=>{
 const r=await fetch(env.SUPABASE_URL+'/auth/v1/user',{headers:{apikey:env.SUPABASE_SERVICE_KEY,Authorization:req.headers.get('Authorization')||''}});
 return r.ok?r.json():null;
};
async function stk(env,origin,phone,amount,id){
 const t=await fetch(env.MPESA_BASE+'/oauth/v1/generate?grant_type=client_credentials',{headers:{Authorization:'Basic '+btoa(env.MPESA_KEY+':'+env.MPESA_SECRET)}}).then(r=>r.json());
 const ts=new Date(Date.now()+3*3600e3).toISOString().replace(/\D/g,'').slice(0,14);
 return fetch(env.MPESA_BASE+'/mpesa/stkpush/v1/processrequest',{method:'POST',headers:{Authorization:'Bearer '+t.access_token,'Content-Type':'application/json'},body:JSON.stringify({
  BusinessShortCode:env.MPESA_SHORTCODE,Password:btoa(env.MPESA_SHORTCODE+env.MPESA_PASSKEY+ts),Timestamp:ts,
  TransactionType:env.MPESA_TYPE||'CustomerPayBillOnline',Amount:amount,PartyA:phone,PartyB:env.MPESA_PARTYB||env.MPESA_SHORTCODE,PhoneNumber:phone,
  CallBackURL:origin+'/api/mpesa/callback/'+env.CALLBACK_SECRET,AccountReference:'ALG'+id,TransactionDesc:'Booking'})}).then(r=>r.json());
}
async function callback(env,req){
 const c=(await req.json()).Body?.stkCallback;
 if(!c)return json({},400);
 const items=Object.fromEntries((c.CallbackMetadata?.Item||[]).map(i=>[i.Name,i.Value]));
 const where='payments?status=eq.pending&checkout_id=eq.'+encodeURIComponent(c.CheckoutRequestID);
 const [p]=await db(env,where);
 if(p){
  const ok=c.ResultCode===0&&Number(items.Amount)>=p.amount;
  await patch(env,where,{status:ok?'paid':'failed',receipt:items.MpesaReceiptNumber||null});
  if(ok){
   const [q]=await patch(env,'quotes?id=eq.'+p.quote_id,{status:'paid'});
   await email(env,p.email,'Your Algich voucher #'+q.id,'<h2>Payment received</h2><p>Booking #'+q.id+' ('+esc(q.service)+'). KSh '+p.amount+'. M-Pesa receipt '+esc(items.MpesaReceiptNumber)+'.</p>');
  }
 }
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
  const body=await req.json(),id=Number(body.quoteId)|0;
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
