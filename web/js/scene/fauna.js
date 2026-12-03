import {turnHeading,catchupSpeed,shouldRetargetMotion,motionSummary} from '../performance.js';
import {createNativeAnimalMorphology} from './animal-native.js';
import {animalPose} from '../../../../Coupling/adapters/morphos/fauna-visual.js';
import {habitatHeight} from '../../../../Coupling/adapters/hydros/habitat-visual.js';
// Rigid animal GLBs only. Independent from the human procedural renderer.
import {riverX,terrainHeight} from './landscape.js';
const paths=Object.freeze({mammoth:'ANI-001',bird:'ANI-002',fish:'ANI-003',wolf:'ANI-004'});
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const riverPoint=(z,dz,startOffset,endOffset,t)=>riverX(z+dz*t)+startOffset*(1-t)+endOffset*t;
export function advanceAnimalInto(m,a,dt){
 if(!Number.isFinite(dt)||dt<0)throw Error('Invalid fauna visual clock');if(dt===0)return m;
 const ox=m.x,oy=m.y,oz=m.z,dx=a.x-ox,dz=a.z-oz,dy=a.y-oy,medium=a.locomotionMedium??a.medium,grounded=medium==='land'||a.species==='fish';
 const d=grounded?Math.hypot(dx,dz):Math.hypot(dx,dz,dy),budget=(m.visualSpeed??a.speed*Math.max(.4,a.growth))*Math.min(.1,dt);
 if(!Number.isFinite(budget)||budget<0)throw Error('Invalid fauna visual speed');
 if(d<1e-7){m.x=a.x;m.y=a.y;m.z=a.z;m.moving=false;return m;}if(budget===0)return m;
 let k=Math.min(1,budget/d),z=oz+dz*k,x=ox+dx*k,y=oy+dy*k;
 if(a.species==='fish'){
  const startOffset=ox-riverX(oz),endOffset=a.x-riverX(a.z);
  
  x=k===1?a.x:riverPoint(oz,dz,startOffset,endOffset,k);
  // The river curve can exceed the straight chord budget. Retain the largest
  // tested feasible fraction; this is presentation sampling, not physical navigation.
  if(Math.hypot(x-ox,z-oz)>budget){let lo=0,hi=k;for(let i=0;i<16;i++){const mid=(lo+hi)/2;if(Math.hypot(riverPoint(oz,dz,startOffset,endOffset,mid)-ox,dz*mid)<=budget)lo=mid;else hi=mid;}k=lo;z=oz+dz*k;x=riverPoint(oz,dz,startOffset,endOffset,k);}
  y=a.natura?habitatHeight('water',{x,z}):a.y;
 }
 if(medium==='land')y=terrainHeight(x,z);if(k===1){x=a.x;y=a.y;z=a.z;}
 const horizontal=Math.hypot(x-ox,z-oz),travelled=grounded?horizontal:Math.hypot(x-ox,y-oy,z-oz);
 if(horizontal>1e-8)m.heading=Math.atan2(x-ox,z-oz);m.x=x;m.y=y;m.z=z;m.meters=(m.meters??0)+travelled;m.moving=travelled>0;return m;
}
export function advanceAnimal(m,a,dt){return advanceAnimalInto({...m},a,dt);}
// Tint only alpha-masked hair cards. The historical geometry, UVs and tusks stay intact.
export function tintMammoth(root){const seen=new Set();root.traverse(o=>{if(o.isMesh)for(const m of [].concat(o.material??[]))if(m.name==='furCards'&&!seen.has(m)){seen.add(m);m.color.setHex(0x754328);}});}

export function animalCamera(mode,m,settings={}){const h=m.actor.eye*(m.visualScale??m.actor.growth),y=m.y+h,heading=(m.visualHeading??m.heading)+(settings.lookYaw??0),pitch=clamp(settings.lookPitch??0,-1.15,1.15),x=m.x,z=m.z;if(mode==='eyes')return {position:[x,y,z],look:[x+Math.sin(heading)*Math.cos(pitch)*10,y+Math.sin(pitch)*10,z+Math.cos(heading)*Math.cos(pitch)*10]};const r=clamp(settings.radius??8,3,40),p=clamp(settings.pitch??.45,.15,1.35),yaw=settings.yaw??.35;return {position:[x+Math.sin(yaw)*Math.cos(p)*r,y+Math.sin(p)*r,z+Math.cos(yaw)*Math.cos(p)*r],look:[x,y,z]};}
export async function createFaunaScene(T,scene,GLTFLoader){const sources=new Map();const loader=new GLTFLoader();await Promise.all(Object.entries(paths).map(async([species,id])=>{const glb=await loader.loadAsync(`assets/models/${id}.glb`);if(species==='mammoth')tintMammoth(glb.scene);sources.set(species,glb.scene);}));const models=new Map();let selected=null;
 function remove(m){m.morphology?.dispose();scene.remove(m.root);m.proxy.geometry.dispose();m.proxy.material.dispose();}
 function accept(view,reset=false,snapshot=false,nativeFeed=null){const animals=view.fauna?.animals??[],live=new Set(animals.map(a=>a.key));for(const [key,m] of models)if(reset||!live.has(key)){remove(m);models.delete(key);}if(reset||!live.has(selected))selected=null;for(const a of animals){let m=models.get(a.key);if(!m){const root=new T.Group(),model=sources.get(a.species).clone(true);root.add(model);scene.add(root);const body=model.getObjectByName('body'),head=model.getObjectByName('head'),trunk=model.getObjectByName('trunk'),tail=model.getObjectByName('tail'),legs=Array.from({length:4},(_,i)=>model.getObjectByName('leg'+i)),wings=Array.from({length:2},(_,i)=>model.getObjectByName('wing'+i));const proxy=new T.Mesh(new T.SphereGeometry(a.species==='mammoth'?1.5:a.species==='wolf'?.7:.45,8,6),new T.MeshBasicMaterial({visible:false}));proxy.position.y=a.species==='mammoth'?1.5:a.species==='wolf'?.5:0;proxy.userData.animalKey=a.key;root.add(proxy);m={root,model,body,head,trunk,tail,legs,wings,proxy,x:a.x,y:a.y,z:a.z,heading:0,meters:0,moving:false,actor:a};models.set(a.key,m);}const lag=Math.hypot(a.x-m.x,a.y-m.y,a.z-m.z);if(shouldRetargetMotion(m,a,lag,true)){m.visualSpeed=catchupSpeed(a.speed*Math.max(.4,a.growth),lag,snapshot);m.motionSnapshot=snapshot;}m.actor=a;const native=nativeFeed?.get('animal',a.id);if(nativeFeed?.active()){if(native?.geometry?.visualAlgorithm!==2)throw Error('NATURA native representation unavailable');if(!m.morphology)m.morphology=createNativeAnimalMorphology(T,m.model,native.geometry);else m.morphology.update(native.geometry);m.visualScale=native.geometry.rootScale;}else m.visualScale=a.growth;m.root.scale.setScalar(m.visualScale);}}
 function draw(now,dt,mode){for(const m of models.values()){const a=m.actor;advanceAnimalInto(m,a,dt);m.root.position.set(m.x,m.y,m.z);m.visualHeading=turnHeading(m.visualHeading,m.heading,dt);m.root.rotation.y=m.visualHeading;m.root.visible=!(selected===a.key&&mode==='eyes');const pose=animalPose({species:a.species,moving:m.moving,meters:m.meters,time:now,id:a.id,action:a.action,localized:!!a.natura,airborne:a.species==='bird'&&m.y-terrainHeight(m.x,m.z)>.3});if(a.species==='mammoth'||a.species==='wolf'){m.legs.forEach((l,i)=>{if(l)l.rotation.x=pose.legs[i];});if(m.head)m.head.rotation.x=pose.head;if(m.trunk)m.trunk.rotation.x=pose.trunk;if(m.tail)m.tail.rotation.z=pose.tailZ;}else if(a.species==='bird'){m.wings.forEach((w,i)=>{if(w)w.rotation.z=pose.wing*(i===0?-1:1);});}else if(m.tail)m.tail.rotation.y=pose.tailY;}}
 return {accept,draw,select(key){selected=models.has(key)?key:null;},subject(){return models.get(selected)??null;},proxies(){return [...models.values()].map(m=>m.proxy);},motionStats(){return motionSummary(models.values(),true);},settled(){for(const m of models.values())if(Math.hypot(m.x-m.actor.x,m.y-m.actor.y,m.z-m.actor.z)>=1e-7)return false;return true;},dispose(){for(const m of models.values())remove(m);const geometries=new Set(),materials=new Set(),textures=new Set();for(const root of sources.values())root.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)for(const m of [].concat(o.material)){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v);}});for(const x of [...geometries,...materials,...textures])x.dispose();}};
}
