import {createFileRoute} from '@tanstack/react-router';
import {Dashboard} from '@/components/dashboard';
import {directoryOptions} from '@/lib/directory';
export const Route=createFileRoute('/')({loader:({context})=>context.queryClient.ensureQueryData(directoryOptions),component:Dashboard,head:()=>({meta:[{title:'Overview | HealthConnect AI'},{name:'description',content:'Your personal healthcare dashboard. Manage appointments, medical records, medicines and wellbeing.'},{property:'og:title',content:'HealthConnect AI — Your health, connected'},{property:'og:description',content:'A secure home for your care.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]})});
