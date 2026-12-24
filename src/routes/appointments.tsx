import {createFileRoute} from '@tanstack/react-router';
import {AppointmentsPage} from '@/components/care-pages';
export const Route=createFileRoute('/appointments')({validateSearch:(s:Record<string,unknown>):{status?:string}=>({status:typeof s['status']==='string'?s['status']:'all'}),component:Appointments,head:()=>({meta:[{title:'Appointments | HealthConnect AI'},{name:'description',content:'Secure appointments in your connected healthcare workspace.'},{property:'og:title',content:'Appointments | HealthConnect AI'},{property:'og:description',content:'Your care, connected.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]})});

function Appointments(){const{status}=Route.useSearch();const navigate=Route.useNavigate();const filter=['all','pending','confirmed','completed','cancelled'].includes(status??'')?status:'all';return <AppointmentsPage filter={filter??'all'} onFilter={status=>navigate({to:'.',search:{status},replace:true})}/>;}
