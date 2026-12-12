import { useEffect, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import { createLabOrbit, disposeScene } from '@/components/scenes/orbitObjects';
import type { Discipline } from '@/types/lab';
interface OrbitRendererOptions { container: RefObject<HTMLDivElement>; onSelect: (id: Discipline) => void; onReady: () => void; onFailure: () => void; focus?: Discipline }
export function useOrbitRenderer({ container, onSelect, onReady, onFailure, focus }: OrbitRendererOptions) {
 const focusRef=useRef(focus);useEffect(()=>{focusRef.current=focus;},[focus]);
 useEffect(() => {
  const host=container.current; if (!host) return;
  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ alpha:true, antialias:window.innerWidth>768, powerPreference:'low-power' }); } catch { onFailure(); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,window.innerWidth<768?1:1.5)); renderer.setClearColor(0x000000,0); host.appendChild(renderer.domElement);
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(38,1,.1,50); camera.position.set(0,1.5,8.7); camera.lookAt(0,0,0);
  scene.add(new THREE.AmbientLight(0xffffff,2)); const light=new THREE.PointLight(0x22d3ee,25); light.position.set(3,3,4); scene.add(light); const rim=new THREE.PointLight(0x5b5cff,30); rim.position.set(-3,1,2); scene.add(rim);
  const {world,core,satellites}=createLabOrbit(); scene.add(world); world.rotation.z=-.15;
  const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2(0,0), target=new THREE.Vector3(), look=new THREE.Vector3(), desiredCamera=new THREE.Vector3(); let visible=true, frame=0, last=0, hovered: Discipline | null=null;
  const resize=()=>{ const {width,height}=host.getBoundingClientRect(); if (!width || !height) return; renderer.setSize(width,height); camera.aspect=width/height; camera.updateProjectionMatrix(); };
  const observer=new ResizeObserver(resize); observer.observe(host); resize();
  const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;},{rootMargin:'100px'}); intersection.observe(host);
  const point=(event:PointerEvent)=> { const box=host.getBoundingClientRect(); pointer.set((event.clientX-box.left)/box.width*2-1,-(event.clientY-box.top)/box.height*2+1); raycaster.setFromCamera(pointer,camera); const hit=raycaster.intersectObjects(satellites,true)[0]; let object:THREE.Object3D | null=hit?.object??null; while(object && !object.userData.discipline) object=object.parent; hovered=(object?.userData.discipline as Discipline)??null; renderer.domElement.style.cursor=hovered?'pointer':'default'; };
  const select=()=>{if(hovered)onSelect(hovered);}; const leave=()=>{pointer.set(0,0);hovered=null;};
  host.addEventListener('pointermove',point); host.addEventListener('pointerdown',point); host.addEventListener('pointerup',select); host.addEventListener('pointerleave',leave);
  const tilt=(event:DeviceOrientationEvent)=>{if(event.gamma!==null&&event.beta!==null)pointer.set(THREE.MathUtils.clamp(event.gamma/60,-1,1),THREE.MathUtils.clamp((event.beta-45)/60,-1,1));};window.addEventListener('deviceorientation',tilt);
  const lost=(event:Event)=> {event.preventDefault();onFailure();}; renderer.domElement.addEventListener('webglcontextlost',lost);
  const render=(now:number)=> { frame=requestAnimationFrame(render); if(!visible||document.hidden||now-last<33)return; last=now;
   const time=now*.00009; core.rotation.y=now*.00012; core.rotation.x=.2;
   satellites.forEach((satellite,i)=>{const a=time+i*Math.PI/2+.45; satellite.position.set(Math.cos(a)*2.4,Math.sin(a)*1.55,Math.sin(a+i)*.7); satellite.rotation.y=Math.sin(a)*.3; satellite.rotation.z=Math.cos(a)*.15; satellite.scale.setScalar(hovered===satellite.userData.discipline||focusRef.current===satellite.userData.discipline?1.18:1);});
   world.rotation.y+=(pointer.x*.12-world.rotation.y)*.04; world.rotation.x+=(-pointer.y*.08-world.rotation.x)*.04;
   const focused=satellites.find(item=>item.userData.discipline===focusRef.current);scene.updateMatrixWorld();if(focused)focused.getWorldPosition(target);else target.set(0,0,0);target.multiplyScalar(.45);look.lerp(target,.045);desiredCamera.set(target.x*.4,1.5+target.y*.3,focused?7.3:8.7);camera.position.lerp(desiredCamera,.04);camera.lookAt(look);renderer.render(scene,camera);
  };
  frame=requestAnimationFrame(render); onReady();
  return ()=>{window.removeEventListener('deviceorientation',tilt);cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();host.removeEventListener('pointermove',point);host.removeEventListener('pointerdown',point);host.removeEventListener('pointerup',select);host.removeEventListener('pointerleave',leave);renderer.domElement.removeEventListener('webglcontextlost',lost);disposeScene(scene);renderer.dispose();renderer.domElement.remove();};
 },[container,onSelect,onReady,onFailure]);
}
