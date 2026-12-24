import {createFileRoute} from '@tanstack/react-router';
import {AppointmentsPage} from '@/components/care-pages';
export const Route=createFileRoute('/appointments')({component:AppointmentsPage,head:()=>({meta:[{title:'Appointments | HealthConnect AI'},{name:'description',content:'Secure appointments in your connected healthcare workspace.'},{property:'og:title',content:'Appointments | HealthConnect AI'},{property:'og:description',content:'Your care, connected.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]})});
