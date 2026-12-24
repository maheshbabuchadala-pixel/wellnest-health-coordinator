import {createFileRoute} from '@tanstack/react-router';
import {ProfilePage} from '@/components/care-pages';
export const Route=createFileRoute('/profile')({component:ProfilePage,head:()=>({meta:[{title:'My profile | HealthConnect AI'},{name:'description',content:'Secure my profile in your connected healthcare workspace.'},{property:'og:title',content:'My profile | HealthConnect AI'},{property:'og:description',content:'Your care, connected.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]})});
