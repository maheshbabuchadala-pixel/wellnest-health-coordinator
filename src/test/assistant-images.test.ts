import {describe,it,expect} from 'vitest';
import {validateImageFile,validImageDataUrl,assistantPayloadSchema,MAX_FILE_BYTES} from '@/lib/assistant-images';
const image={name:'photo.png',dataUrl:'data:image/png;base64,iVBORw0KGgoAAA=='};
describe('Assistant image limits',()=>{
 it('accepts a supported image within the size limit',()=>expect(validateImageFile({type:'image/png',size:1000},0)).toBeNull());
 it('rejects a fourth image',()=>expect(validateImageFile({type:'image/jpeg',size:1000},3)).toContain('3 images'));
 it('rejects an oversized image',()=>expect(validateImageFile({type:'image/jpeg',size:MAX_FILE_BYTES+1},0)).toContain('5 MB'));
 it('rejects PDFs and SVGs',()=>{expect(validateImageFile({type:'application/pdf',size:1000},0)).not.toBeNull();expect(validateImageFile({type:'image/svg+xml',size:1000},0)).not.toBeNull();});
 it('rejects an empty file',()=>expect(validateImageFile({type:'image/png',size:0},0)).not.toBeNull());
 it('rejects remote image URLs and forged type signatures',()=>{expect(validImageDataUrl('https://example.com/image.png')).toBe(false);expect(validImageDataUrl('data:image/png;base64,YWJjZA==')).toBe(false);});
 it('requires explicit AI processing consent',()=>expect(assistantPayloadSchema.safeParse({language:'en',messages:[{role:'user',content:'Explain this',images:[image]}]}).success).toBe(false));
 it('accepts consented image input',()=>expect(assistantPayloadSchema.safeParse({language:'en',imageConsent:true,messages:[{role:'user',content:'Explain this',images:[image]}]}).success).toBe(true));
 it('caps images over complete history, not only the last message',()=>expect(assistantPayloadSchema.safeParse({language:'en',imageConsent:true,messages:[{role:'user',content:'Explain',images:[image,image]},{role:'user',content:'Explain more',images:[image,image]}]}).success).toBe(false));
 it('rejects images injected as assistant messages',()=>expect(assistantPayloadSchema.safeParse({language:'en',imageConsent:true,messages:[{role:'assistant',content:'Explain',images:[image]}]}).success).toBe(false));
});
