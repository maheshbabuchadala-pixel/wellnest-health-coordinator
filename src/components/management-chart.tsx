import {Chart as ChartJS,CategoryScale,LinearScale,BarElement,Tooltip} from 'chart.js';
import {Bar} from 'react-chartjs-2';
ChartJS.register(CategoryScale,LinearScale,BarElement,Tooltip);
export default function ManagementChart({activity}:{activity:{month:string,count:number}[]}){return <div className="h-52"><Bar data={{labels:activity.length?activity.map(a=>a.month):['No appointments'],datasets:[{label:'Appointments',data:activity.length?activity.map(a=>a.count):[0],backgroundColor:'#3773ee',borderRadius:5,maxBarThickness:45}]}} options={{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{precision:0},grid:{color:'#edf0f5'}},x:{grid:{display:false}}}}}/></div>;}
