import {useState,type ReactNode} from 'react';
import {cleanup,fireEvent,render,screen,waitFor} from '@testing-library/react';
import {afterEach,describe,expect,it,vi} from 'vitest';
import {AssistantPage} from '@/components/assistant-page';

vi.mock('@/components/workspace',()=>({Workspace:({children}:{children:ReactNode})=><div>{children}</div>}));
vi.mock('@/components/care-pages',()=>({PageHeading:()=>null,GuestNotice:()=>null}));
vi.mock('@/integrations/supabase/client',()=>({supabase:{auth:{getSession:async()=>({data:{session:null}})}}}));
vi.mock('@/components/health-provider',()=>({useHealth:()=>{
 const [language,setLanguage]=useState('en');
 return {language,dark:false,user:{id:'unit-test'},setAuthOpen:vi.fn(),preferences:async(lang:string)=>setLanguage(lang),t:(en:string,te:string)=>language==='te'?te:en};
}}));

afterEach(()=>{cleanup();vi.unstubAllGlobals();vi.restoreAllMocks();});
describe('Assistant language',()=>{
 it('sends the selected Telugu language and displays the returned Telugu explanation',async()=>{
  // A simulated stream checks UI handling, not live model quality or authentication.
  const fetchMock=vi.fn(async()=>({ok:true,body:new ReadableStream({start(controller){
   controller.enqueue(new TextEncoder().encode(JSON.stringify({type:'delta',text:'రక్తపోటు అంటే రక్తం ధమనుల గోడలపై చూపే ఒత్తిడి.'})+'\n'+JSON.stringify({type:'done'})+'\n'));controller.close();
  }})}));
  vi.stubGlobal('fetch',fetchMock);
  Object.defineProperty(HTMLElement.prototype,'scrollIntoView',{configurable:true,value:()=>{}});
  render(<AssistantPage/>);
  fireEvent.click(screen.getByRole('button',{name:'తెలుగు'}));
  fireEvent.change(screen.getByRole('textbox',{name:'మీ ఆరోగ్య ప్రశ్న'}),{target:{value:'రక్తపోటు అంటే ఏమిటి?'}});
  fireEvent.click(screen.getByRole('button',{name:'ప్రశ్న పంపండి'}));
  await waitFor(()=>expect(fetchMock).toHaveBeenCalledWith('/api/assistant',expect.objectContaining({body:expect.stringContaining('"language":"te"')})));
  expect(await screen.findByText('రక్తపోటు అంటే రక్తం ధమనుల గోడలపై చూపే ఒత్తిడి.')).toBeVisible();
 });
});