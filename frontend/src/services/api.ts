import type {Status} from '../types';
async function request<T>(path:string,init:RequestInit):Promise<T>{const r=await fetch('/api/3d/'+path,init);const data=await r.json();if(!r.ok)throw new Error(data.error||'Falha na comunicação.');return data as T;}
export function generate(file:File|null,description:string,signal:AbortSignal){const form=new FormData();if(file)form.append('image',file);form.append('description',description);return request<{taskId:string}>('generate',{method:'POST',body:form,signal});}
export const status=(id:string,signal:AbortSignal)=>request<Status>('status/'+encodeURIComponent(id),{signal});
export function safeModel(value:string){try{const u=new URL(value);return u.protocol==='https:'&&u.hostname==='assets.meshy.ai'&&!u.port&&!u.username&&!u.password&&/\.glb$/i.test(u.pathname);}catch{return false;}}
