import {it,expect} from 'vitest';
import {readAll} from '@/lib/pagination';
it('continues after a short backend page until the result is empty',async()=>{const calls:number[]=[];const all=await readAll(async(from)=>{calls.push(from);return {data:from===0?[1,2]:from===2?[3]:[],error:null};});expect(all).toEqual([1,2,3]);expect(calls).toEqual([0,2,3]);});
it('never returns a partial successful list after a failed page',async()=>{await expect(readAll(async(from)=>from===0?{data:[1],error:null}:{data:null,error:{message:'Connection failed'}})).rejects.toThrow('Connection failed');});
