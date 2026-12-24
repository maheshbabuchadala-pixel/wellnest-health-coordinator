import {describe,it,expect} from 'vitest';
import {canTransition,emergencyWarning,emergencyMessage} from '@/lib/health-rules';
const now=Date.parse('2026-12-24T12:00:00Z');const future='2026-12-25T12:00:00Z';const past='2026-12-23T12:00:00Z';
describe('Healthcare appointment rules',()=>{
 it('patients cannot confirm their own appointment',()=>expect(canTransition('pending','confirmed','patient',future,now)).toBe(false));
 it('patients can cancel a future pending appointment',()=>expect(canTransition('pending','cancelled','patient',future,now)).toBe(true));
 it('doctors can confirm assigned pending appointments',()=>expect(canTransition('pending','confirmed','doctor',future,now)).toBe(true));
 it('completed appointments cannot be changed',()=>expect(canTransition('completed','cancelled','super_admin',future,now)).toBe(false));
 it('cancelled appointments cannot be reopened',()=>expect(canTransition('cancelled','confirmed','hospital_admin',future,now)).toBe(false));
 it('future appointments cannot be completed',()=>expect(canTransition('confirmed','completed','doctor',future,now)).toBe(false));
 it('a confirmed past consultation can be completed by staff',()=>expect(canTransition('confirmed','completed','doctor',past,now)).toBe(true));
 it('past appointments cannot be cancelled',()=>expect(canTransition('confirmed','cancelled','patient',past,now)).toBe(false));
 it('pending appointments cannot skip confirmation',()=>expect(canTransition('pending','completed','doctor',past,now)).toBe(false));
});
describe('Healthcare emergency safety',()=>{
 it('directs chest pain to urgent help',()=>{expect(emergencyWarning('I have chest pain')).toBe(true);expect(emergencyMessage).toContain('112');});
 it('directs breathing difficulty to urgent help',()=>expect(emergencyWarning('I cannot breathe')).toBe(true));
 it('recognizes Telugu emergency warning text',()=>expect(emergencyWarning('నాకు ఛాతీ నొప్పి ఉంది')).toBe(true));
 it('does not classify a routine terminology question as an emergency',()=>expect(emergencyWarning('What is blood pressure?')).toBe(false));
});
