import {createFileRoute} from '@tanstack/react-router';
import {ManagementPage} from '@/components/management-page';
export const Route=createFileRoute('/management')({component:ManagementPage,head:()=>({meta:[{title:'Care management | HealthConnect AI'},{name:'description',content:'Secure doctor availability and hospital administration.'},{property:'og:title',content:'Care management | HealthConnect AI'},{property:'og:description',content:'Your practice and care network, connected.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]})});
