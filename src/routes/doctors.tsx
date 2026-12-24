import {createFileRoute} from '@tanstack/react-router';
import {DoctorsPage} from '@/components/doctors-page';
import {RouteError,RouteNotFound} from '@/components/route-feedback';
import {directoryOptions} from '@/lib/directory';
export const Route=createFileRoute('/doctors')({validateSearch:(search:Record<string,unknown>):{q?:string}=>({q:typeof search['q']==='string'?search['q']:''}),loader:({context})=>context.queryClient.ensureQueryData(directoryOptions),errorComponent:RouteError,notFoundComponent:RouteNotFound,component:Doctors,head:()=>({meta:[{title:'Find a doctor | HealthConnect AI'},{name:'description',content:'Find verified doctors and available consultation times.'},{property:'og:title',content:'Find a doctor | HealthConnect AI'},{property:'og:description',content:'The right care, closer to you.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]})});
function Doctors(){const{q}=Route.useSearch();const navigate=Route.useNavigate();return <DoctorsPage query={q??''} onQuery={q=>navigate({to:'.',search:{q},replace:true})}/>;}
