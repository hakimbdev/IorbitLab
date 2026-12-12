import * as THREE from 'three';
import type { Discipline } from '@/types/lab';
const CYAN = 0x22d3ee, BRAND = 0x5b5cff, AMBER = 0xffb020;
function mesh(geometry: THREE.BufferGeometry, color: number, glow = false) { return new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, metalness: .5, roughness: .28, emissive: glow ? color : 0x000000, emissiveIntensity: glow ? .6 : 0 })); }
function line(points: THREE.Vector3[], color: number) { return new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color, transparent: true, opacity: .75 })); }
export function createSatellite(id: Discipline): THREE.Group {
 const group = new THREE.Group(); group.userData.discipline = id;
 if (id === 'software') {
  group.add(mesh(new THREE.BoxGeometry(.95,.65,.12), 0x11182f));
  const screen = mesh(new THREE.PlaneGeometry(.79,.49), CYAN); screen.position.z = .065; group.add(screen);
  const code = ['<', '/', '>'];
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) { ctx.fillStyle = '#071421'; ctx.fillRect(0,0,256,160); ctx.fillStyle = '#22d3ee'; ctx.font = 'bold 65px monospace'; code.forEach((character,i) => ctx.fillText(character,28+i*70,109)); const texture = new THREE.CanvasTexture(canvas); const face = new THREE.Mesh(new THREE.PlaneGeometry(.79,.49), new THREE.MeshBasicMaterial({ map: texture })); face.position.z=.07; group.add(face); }
 } else if (id === 'ai') {
  const positions = [new THREE.Vector3(0,.5,0),new THREE.Vector3(-.45,0,.1),new THREE.Vector3(.45,0,.1),new THREE.Vector3(0,-.45,0),new THREE.Vector3(0,0,.4)];
  positions.forEach((position,i) => { const node = mesh(new THREE.IcosahedronGeometry(.11,1), CYAN,true); node.position.copy(position); group.add(node); positions.slice(i+1).forEach(other=>group.add(line([position,other],CYAN))); });
 } else if (id === 'data') {
  [.35,.65,.95].forEach((height,i)=> { const bar=mesh(new THREE.BoxGeometry(.19,height,.24),AMBER); bar.position.set((i-1)*.3,height/2-.35,0); group.add(bar); });
  group.add(line([new THREE.Vector3(-.55,-.4,0),new THREE.Vector3(.55,-.4,0)],AMBER));
 } else {
  const lens = mesh(new THREE.CylinderGeometry(.37,.42,.35,32),0x151c31); lens.rotation.x=Math.PI/2; group.add(lens);
  const rim = mesh(new THREE.TorusGeometry(.3,.055,12,40), BRAND); rim.position.z=.19; group.add(rim);
  const glass=mesh(new THREE.SphereGeometry(.25,24,16),CYAN); glass.scale.z=.25; glass.position.z=.19; group.add(glass);
 }
 return group;
}
export function createLabOrbit() {
 const world = new THREE.Group();
 const core = mesh(new THREE.IcosahedronGeometry(.76,0),BRAND,true); core.add(new THREE.LineSegments(new THREE.EdgesGeometry(core.geometry),new THREE.LineBasicMaterial({color:CYAN,transparent:true,opacity:.65}))); world.add(core);
 [0,1,2].forEach(i=> { const ring = new THREE.Mesh(new THREE.TorusGeometry(2.05+i*.25,.009,6,160),new THREE.MeshBasicMaterial({color:i===1?CYAN:BRAND,transparent:true,opacity:.3})); ring.rotation.set(Math.PI/2+i*.3,.5+i*.35,i*.45); world.add(ring); });
 const satellites = (['software','ai','data','video'] as Discipline[]).map(id=>createSatellite(id)); satellites.forEach(item=>world.add(item));
 return { world, core, satellites };
}
export function disposeScene(scene: THREE.Scene) { scene.traverse(object=>{ if (object instanceof THREE.Mesh || object instanceof THREE.Line) { object.geometry.dispose(); const materials = Array.isArray(object.material)?object.material:[object.material]; materials.forEach(material=>{ if ('map' in material && material.map instanceof THREE.Texture) material.map.dispose(); material.dispose(); }); } }); }
