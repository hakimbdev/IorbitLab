import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import OrbitPoster from '@/components/features/OrbitPoster';
import ServiceIcon from '@/components/features/ServiceIcon';
import { SERVICES } from '@/constants/services';
import type { Discipline } from '@/types/lab';
const OrbitScene=lazy(()=>import('@/components/scenes/OrbitScene'));
interface OrbitExperienceProps { selected?: Discipline; onSelect?: (id: Discipline) => void }
export default function OrbitExperience({selected,onSelect}:OrbitExperienceProps) {
 const [active,setActive]=useState<Discipline>('software'),[focus,setFocus]=useState<Discipline>(),[enabled,setEnabled]=useState(false),[ready,setReady]=useState(false),[failed,setFailed]=useState(false);
 const choose=useCallback((id:Discipline)=>{setActive(id);setFocus(id);onSelect?.(id);},[onSelect]); const markReady=useCallback(()=>setReady(true),[]),fail=useCallback(()=>setFailed(true),[]);
 useEffect(()=> { const media=matchMedia('(prefers-reduced-motion: reduce)'); const device=navigator as Navigator & {connection?:{saveData?:boolean};deviceMemory?:number}; const update=()=>setEnabled(!media.matches&&!device.connection?.saveData&&(!device.deviceMemory||device.deviceMemory>=4)); const timer=setTimeout(update,600);media.addEventListener('change',update);return()=>{clearTimeout(timer);media.removeEventListener('change',update);}; },[]);
 const current=SERVICES.find(service=>service.id===(selected??active))!;
 return <div className="orbit-experience"><div className="orbit-stage"><div className={`absolute inset-0 ${ready&&enabled&&!failed?'opacity-0':'opacity-100'}`}><OrbitPoster/></div>{enabled&&!failed&&<Suspense fallback={null}><OrbitScene onSelect={choose} onReady={markReady} onFailure={fail} focus={selected??focus}/></Suspense>}<span className="orbit-coordinate orbit-coordinate-top">THE LAB / 01.00</span><span className="orbit-coordinate orbit-coordinate-bottom">FOUR DISCIPLINES. ONE CORE.</span><span className="orbit-cross orbit-cross-a" aria-hidden="true">+</span><span className="orbit-cross orbit-cross-b" aria-hidden="true">+</span></div><div className="orbit-controls" aria-label="Explore the four disciplines">{SERVICES.map(service=><button key={service.id} onClick={()=>choose(service.id)} aria-pressed={current.id===service.id} className={`orbit-control ${current.id===service.id?'is-active':''}`}><ServiceIcon id={service.id} size={17}/><span>{service.short}</span></button>)}</div><p className="orbit-caption" aria-live="polite"><span className="inline-block size-1.5 rounded-full bg-cyan"/>{current.title}<span className="ml-auto hidden sm:inline">{enabled&&!failed?'Explore the orbit':'Explore each discipline'}</span></p></div>;
}
