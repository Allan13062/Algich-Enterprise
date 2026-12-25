import {useState} from 'react';
import {supabase} from '../lib/supabase.js';
import Dialog from './Dialog.jsx';
export default function AuthDialog({onClose,note}){
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[msg,setMsg]=useState('');
 const redirect=()=>window.location.origin;
 const run=async(fn,ok)=>{
  if(!supabase)return setMsg('Sign-in is not set up yet. See README.md.');
  setMsg('Please wait…');
  const {error}=await fn();
  setMsg(error?error.message:ok);
 };
 const social=provider=>run(()=>supabase.auth.signInWithOAuth({provider,options:{redirectTo:redirect()}}),'Redirecting…');
 return <Dialog title="Sign in or register" onClose={onClose}>
  {note&&<p className="mb-3">{note}</p>}
  <div className="grid gap-2">
   <button className="f font-semibold" onClick={()=>social('google')}>Continue with Google</button>
   <button className="f font-semibold" onClick={()=>social('facebook')}>Continue with Facebook</button>
  </div>
  <p className="my-3 text-center text-sm text-slate-500">or use your email</p>
  <form className="grid gap-2" onSubmit={e=>{e.preventDefault();run(()=>supabase.auth.signInWithPassword({email,password}),'Signed in.')}}>
   <input className="f" type="email" required aria-label="Email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
   <input className="f" type="password" minLength={8} required aria-label="Password" placeholder="Password (8+ characters)" value={password} onChange={e=>setPassword(e.target.value)}/>
   <button className="btn">Sign in</button>
   <button type="button" className="underline py-1" onClick={()=>run(()=>supabase.auth.signUp({email,password,options:{emailRedirectTo:redirect()}}),'Check your email to confirm your account.')}>Create account with this email and password</button>
   <button type="button" className="underline py-1" onClick={()=>run(()=>supabase.auth.signInWithOtp({email,options:{emailRedirectTo:redirect()}}),'Check your email for a sign-in link.')}>Email me a sign-in link (also if you forgot your password)</button>
  </form>
  <p role="status" className="mt-2 text-ember">{msg}</p>
  <p className="text-sm text-slate-500">See our <a className="underline" href="/privacy.html">privacy policy</a>.</p>
 </Dialog>;
}
