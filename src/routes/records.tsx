import {createFileRoute} from '@tanstack/react-router';
import {RecordsPage} from '@/components/care-pages';
export const Route=createFileRoute('/records')({component:RecordsPage,head:()=>({meta:[{title:'Medical records | HealthConnect AI'},{name:'description',content:'Secure medical records in your connected healthcare workspace.'},{property:'og:title',content:'Medical records | HealthConnect AI'},{property:'og:description',content:'Your care, connected.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]})});
