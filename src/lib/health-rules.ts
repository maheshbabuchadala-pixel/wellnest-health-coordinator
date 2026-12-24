export type Role = 'patient'|'doctor'|'hospital_admin'|'super_admin';
export type Status = 'pending'|'confirmed'|'completed'|'cancelled';
export function canTransition(from:Status,to:Status,role:Role,startsAt:string,now=Date.now()) {
 if(from==='completed'||from==='cancelled')return false;
 if(role==='patient'&&to!=='cancelled')return false;
 if(to==='cancelled'&&new Date(startsAt).getTime()<=now)return false;
 if(to==='completed'&&new Date(startsAt).getTime()>now)return false;
 return (from==='pending'&&(to==='confirmed'||to==='cancelled'))||(from==='confirmed'&&(to==='completed'||to==='cancelled'));
}
export function emergencyWarning(text:string){return /chest pain|can.?t breathe|cannot breathe|difficulty breathing|severe bleeding|unconscious|stroke|suicid|overdose|ఛాతీ నొప్పి|శ్వాస తీసుకోలే|తీవ్ర రక్తస్రావం|అపస్మారక/i.test(text);}
export const emergencyMessage='This could be a medical emergency. Call your local emergency number now (112 in India) or go to the nearest emergency department. Do not wait for this assistant. If possible, ask someone nearby to help you.';
