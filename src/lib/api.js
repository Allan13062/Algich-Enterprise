import {supabase} from './supabase.js';
export async function api(path,body){
 const {data}=await supabase.auth.getSession();
 const r=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+data.session?.access_token},body:JSON.stringify(body)});
 const j=await r.json().catch(()=>({}));
 if(!r.ok)throw new Error(j.error||'Service not available. Please WhatsApp us.');
 return j;
}
