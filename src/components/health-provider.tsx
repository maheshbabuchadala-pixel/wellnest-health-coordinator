import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {useQuery,useQueryClient} from '@tanstack/react-query';
import type {User} from '@supabase/supabase-js';
import {supabase} from '@/integrations/supabase/client';
import type {Role} from '@/lib/health-rules';
import {toast} from 'sonner';
import {readAll} from '@/lib/pagination';
export function useHealthData(user:User|null){return useQuery({queryKey:['health',user?.id],enabled:!!user,queryFn:async()=>{
 const results=await Promise.all([
 supabase.from('profiles').select('*').eq('id',user!.id).single(),
 supabase.from('user_roles').select('*').eq('user_id',user!.id),
 readAll((from,to)=>supabase.from('appointments').select('*').order('starts_at',{ascending:false}).order('id').range(from,to)).then(data=>({data,error:null})),
 readAll((from,to)=>supabase.from('medical_records').select('*').order('record_date',{ascending:false}).order('id').range(from,to)).then(data=>({data,error:null})),
 readAll((from,to)=>supabase.from('medicines').select('*').order('reminder_time').order('id').range(from,to)).then(data=>({data,error:null})),
 readAll((from,to)=>supabase.from('vitals').select('*').order('measured_at',{ascending:false}).order('id').range(from,to)).then(data=>({data,error:null})),
 supabase.from('notifications').select('*').order('created_at',{ascending:false}).limit(100),
 supabase.rpc('dashboard_metrics'),
 ]);
 for(const r of results)if(r.error)throw r.error;
 return {profile:results[0].data!,roles:results[1].data??[],appointments:results[2].data??[],records:results[3].data??[],medicines:results[4].data??[],vitals:results[5].data??[],notifications:results[6].data??[],metrics:results[7].data};
 }});}
function useProvider(){
 const [user,setUser]=useState<User|null>(null);const[ready,setReady]=useState(false);const[authOpen,setAuthOpen]=useState(false);const[language,setLanguage]=useState('en');const[dark,setDark]=useState(false);
 const qc=useQueryClient();const data=useHealthData(user);
 useEffect(()=>{const{data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{if(!['INITIAL_SESSION','SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event))return;setUser(session?.user??null);setReady(true);if(event==='SIGNED_OUT')qc.clear();else qc.invalidateQueries({queryKey:['health']});});supabase.auth.getUser().then(({data})=>{setUser(data.user);setReady(true);});return()=>subscription.unsubscribe();},[qc]);
 useEffect(()=>{if(data.data?.profile){setLanguage(data.data.profile.language);setDark(data.data.profile.dark_mode);}},[data.data?.profile]);
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark);document.documentElement.lang=language;},[dark,language]);
 useEffect(()=>{if(!user)return;let timer:ReturnType<typeof setTimeout>|undefined;const refresh=()=>{clearTimeout(timer);timer=setTimeout(()=>qc.invalidateQueries({queryKey:['health',user.id]}),200);};const channel=supabase.channel(`health-${user.id}-${crypto.randomUUID()}`).on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications',filter:`user_id=eq.${user.id}`},()=>{refresh();toast.info('Your appointments have an update');}).on('postgres_changes',{event:'UPDATE',schema:'public',table:'appointments',filter:`patient_id=eq.${user.id}`},refresh).subscribe(status=>{if(status==='SUBSCRIBED')refresh();});return()=>{clearTimeout(timer);supabase.removeChannel(channel);};},[user,qc]);
 const role:Role=data.data?.roles.some(r=>r.role==='super_admin')?'super_admin':data.data?.roles.some(r=>r.role==='hospital_admin')?'hospital_admin':data.data?.roles.some(r=>r.role==='doctor')?'doctor':'patient';
 const t=(en:string,te:string)=>language==='te'?te:en;
 const refresh=()=>qc.invalidateQueries({queryKey:['health']});
 const requireLogin=(fn:()=>void)=>{if(user)fn();else setAuthOpen(true);};
 const preferences=async(lang:string,theme:boolean)=>{setLanguage(lang);setDark(theme);if(user){const{error}=await supabase.from('profiles').update({language:lang,dark_mode:theme}).eq('id',user.id);if(error)toast.error('Could not save preferences');}};
 const signOut=async()=>{await qc.cancelQueries();qc.clear();const{error}=await supabase.auth.signOut();if(error)toast.error(error.message);};
 return{signOut,user,ready,authOpen,setAuthOpen,language,dark,preferences,data,role,t,refresh,requireLogin};
}
type Health=ReturnType<typeof useProvider>;const Context=createContext<Health|null>(null);
export function HealthProvider({children}:{children:ReactNode}){const value=useProvider();return <Context.Provider value={value}>{children}</Context.Provider>;}
export function useHealth(){const c=useContext(Context);if(!c)throw new Error('Health provider missing');return c;}
