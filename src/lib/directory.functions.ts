import {createServerFn} from '@tanstack/react-start';
export const getDirectory=createServerFn({method:'GET'}).handler(async()=>{const{readDirectory}=await import('./directory.server');return readDirectory();});
