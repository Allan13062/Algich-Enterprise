import {createContext,useContext,useEffect,useState} from 'react';
import {supabase} from '../lib/supabase.js';
const Ctx=createContext({user:null});
export const useAuth=()=>useContext(Ctx);
export default function AuthProvider({children}){
 const [user,setUser]=useState(null);
 useEffect(()=>{
  if(!supabase)return;
  const {data}=supabase.auth.onAuthStateChange((_e,session)=>setUser(session?.user??null));
  return ()=>data.subscription.unsubscribe();
 },[]);
 return <Ctx.Provider value={{user}}>{children}</Ctx.Provider>;
}
