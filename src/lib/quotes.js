import {supabase} from './supabase.js';
const KEY='algich-pending-quote';
export const holdQuote=q=>{try{localStorage.setItem(KEY,JSON.stringify({...q,at:Date.now()}))}catch{}};
export const takeQuote=()=>{try{const q=JSON.parse(localStorage.getItem(KEY));localStorage.removeItem(KEY);return q&&Date.now()-q.at<30*60*1000?q:null}catch{return null}};
export const saveQuote=({service,details})=>supabase.from('quotes').insert({service,details}).select('id').single();
