import {createFileRoute} from '@tanstack/react-router';
import {MedicinesPage} from '@/components/care-pages';
export const Route=createFileRoute('/medicines')({component:MedicinesPage,head:()=>({meta:[{title:'Medicine reminders | HealthConnect AI'},{name:'description',content:'Secure medicine reminders in your connected healthcare workspace.'},{property:'og:title',content:'Medicine reminders | HealthConnect AI'},{property:'og:description',content:'Your care, connected.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]})});
