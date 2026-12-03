// Renderer-owned view of native REPRESENTATION. No actor, inventory or biology mutation.
import {humanUnitMesh,compileHuman3D,humanActionPose,humanoidPose,selectHumanLOD} from '../../../../Coupling/adapters/morphos/human-visual.js';
import {nativePartShape} from '../../../../Coupling/adapters/morphos/dominium-visual.js';
import {gaitTransition} from '../performance.js';
const check=(x,m)=>{if(!x)throw Error('MORPHOS client: '+m);};
export function createNativeRenderFeed(){
 let world=null,tick=null,rows=new Map();
 return {accept(view,reset=false){
  const r=view.representation;
  if(!r){check(reset||world===null,'missing active representation');world=null;tick=null;rows=new Map();return;}
  const d=r.delta;check(r.version===1&&r.worldId===view.worldId&&r.tick===view.tick&&d.version===1&&d.worldId===r.worldId&&d.tick===r.tick&&(reset?d.fromTick===null:world===r.worldId&&d.fromTick===tick),'revision mismatch');
  const next=reset?new Map():new Map(rows),seen=new Set();
  for(const id of d.remove){check(!seen.has(id)&&next.has(id),'invalid removal');seen.add(id);next.delete(id);}
  for(const p of d.upsert){check(p.worldId===r.worldId&&p.id===r.worldId+':'+p.kind+':'+p.native.nativeId&&['human','animal'].includes(p.kind)&&!seen.has(p.id),'invalid qualified identity');seen.add(p.id);next.set(p.id,p);}
  const roster=[...view.actors.map(x=>r.worldId+':human:'+x.agentId),...(view.fauna?.animals??[]).map(x=>r.worldId+':animal:'+x.id)];
  check(new Set(roster).size===roster.length&&roster.length===next.size&&roster.every(id=>next.has(id)),'roster mismatch');
  rows=next;world=r.worldId;tick=r.tick;
 },get(kind,id){return world===null?null:rows.get(world+':'+kind+':'+id)??null;},active(){return world!==null;}};
}
// One instance batch per shared mesh/LOD. All instance matrices are in scene-local coordinates.
export function createHumanNative(T,feed,scene){
 check(scene?.isObject3D,'scene required');
 const geometries=new Map(),batches=new Map(),material=new T.MeshStandardMaterial({color:0xffffff,roughness:.88});
 const local=new T.Matrix4(),world=new T.Matrix4(),sceneInverse=new T.Matrix4(),instance=new T.Matrix4(),color=new T.Color();
 function geometry(key){if(!geometries.has(key)){const [kind,lod]=key.split(':'),m=humanUnitMesh(kind,lod),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(m.positions,3));g.setAttribute('normal',new T.Float32BufferAttribute(m.normals,3));g.setIndex(m.indices);g.computeBoundingSphere();geometries.set(key,g);}return geometries.get(key);}
 let frameOpen=false;
 function beginFrame(){check(!frameOpen,'nested frame');frameOpen=true;scene.updateWorldMatrix(true,false);sceneInverse.copy(scene.matrixWorld).invert();for(const b of batches.values())b.used=0;}
 function allocate(key,capacity){const mesh=new T.InstancedMesh(geometry(key),material,capacity);mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.count=0;mesh.receiveShadow=true;mesh.frustumCulled=false;mesh.raycast=()=>{};mesh.name='MORPHOS:'+key;scene.add(mesh);const colors=new Uint32Array(capacity);colors.fill(0xffffffff);return {mesh,capacity,used:0,colors,colorDirty:false,tokens:new Array(capacity),indices:new Int32Array(capacity),matrixDirty:false};}
 function append(key,buffer,index,c,token){
  let b=batches.get(key);if(!b){b=allocate(key,32);batches.set(key,b);}
  if(b.used===b.capacity){const n=allocate(key,b.capacity*2);n.used=b.used;n.colors.set(b.colors);for(let i=0;i<b.used;i++)n.tokens[i]=b.tokens[i];n.indices.set(b.indices);n.matrixDirty=true;n.mesh.instanceMatrix.array.set(b.mesh.instanceMatrix.array);if(b.mesh.instanceColor){n.mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n.capacity*3),3);n.mesh.instanceColor.setUsage(T.DynamicDrawUsage);n.mesh.instanceColor.array.set(b.mesh.instanceColor.array);}b.mesh.removeFromParent();b.mesh.dispose();b=n;batches.set(key,b);}
  if(!token||b.tokens[b.used]!==token||b.indices[b.used]!==index){b.mesh.setMatrixAt(b.used,instance.multiplyMatrices(world,readMatrix(buffer,index)));b.tokens[b.used]=token;b.indices[b.used]=index;b.matrixDirty=true;}if(b.colors[b.used]!==c){b.mesh.setColorAt(b.used,color.setHex(c));b.colors[b.used]=c;b.colorDirty=true;}b.used++;
 }
 function endFrame(){check(frameOpen,'frame not open');for(const b of batches.values()){for(let i=b.used;i<b.mesh.count;i++)b.tokens[i]=null;b.mesh.count=b.used;b.mesh.visible=b.used>0;if(b.used){if(b.matrixDirty)b.mesh.instanceMatrix.needsUpdate=true;b.matrixDirty=false;if(b.colorDirty)b.mesh.instanceColor.needsUpdate=true;b.colorDirty=false;}}frameOpen=false;}
 const profile=actor=>{const p=feed.get('human',actor.agentId);check(p?.geometry?.profile&&p.geometryStatus==='available','human geometry unavailable');return p.geometry.profile;};
 function compile(m,p){if(m.profile===p)return;m.profile=p;m.rig=compileHuman3D(p);m.buffer=new Float64Array(m.rig.layout('near').matrixCount*16);m.staticLayout=null;m.gaitDisplay=null;m.staticToken=null;}
 function build(root,actor){const model=new T.Group();model.userData.morphosNative=true;root.add(model);const m={model,profile:null,held:null,heldKey:null,lod:'mid',staticLayout:null};compile(m,profile(actor));return m;}
 function sync(root,m,actor){compile(m,profile(actor));return m;}
 function readMatrix(buffer,i){const o=i*16;return local.set(buffer[o],buffer[o+1],buffer[o+2],buffer[o+3],buffer[o+4],buffer[o+5],buffer[o+6],buffer[o+7],buffer[o+8],buffer[o+9],buffer[o+10],buffer[o+11],buffer[o+12],buffer[o+13],buffer[o+14],buffer[o+15]);}
 function removeHeld(m){if(m.held){m.held.removeFromParent();m.held.geometry.dispose();m.held.material.dispose();m.held=null;}}
 function draw(m,{distance=0,moving=false,parts=null,episode=null,phase=0,lod='near',distanceM=null,dt}={}){
  check(frameOpen,'draw outside frame');
  if(distanceM!==null)lod=selectHumanLOD(distanceM,m.lod,{nearM:12,farM:35,hysteresisM:2});m.lod=lod;
  const p=m.profile,held=!!parts?.length,cycle=((phase%1)+1)%1,cacheable=!moving&&!episode;
  let pose,layout;
  if(cacheable&&m.staticLayout?.lod===lod&&m.staticLayout.held===held){({pose,layout}=m.staticLayout);}
  else{const target=episode&&!moving?humanoidPose(p,{moving:false,episode,phase,held}):humanActionPose(p,{action:moving?'walk':held?'carry':'idle',distance,phase:cycle});const blended=gaitTransition(m,target,moving,dt);pose=blended.pose;layout=m.rig.write(pose,{lod,buffer:m.buffer});m.staticLayout=cacheable&&!blended.active?{lod,held,pose,layout}:null;}
  // Slot identity includes the exact static layout and scene-local transform.
  // Reordered/culling/LOD/growth changes invalidate it; dynamic poses always write.
  m.model.updateWorldMatrix(true,false);world.multiplyMatrices(sceneInverse,m.model.matrixWorld);
  let token=null;if(m.staticLayout){if(m.staticToken?.layout!==m.staticLayout||!m.staticToken.world.equals(world))m.staticToken={layout:m.staticLayout,world:world.clone()};token=m.staticToken;}else m.staticToken=null;
  for(const x of layout.instances)append(x.meshKey,m.buffer,x.matrixIndex,x.color,token);
  const part=parts?.length===1?parts[0]:null,key=part?JSON.stringify(part):null;
  if(key!==m.heldKey){removeHeld(m);if(part){const {bounds}=nativePartShape(part,{held:true}),dims=bounds.max.map((v,i)=>v-bounds.min[i]);m.held=new T.Mesh(new T.BoxGeometry(...dims),new T.MeshStandardMaterial({color:0x70736b,roughness:.92}));m.held.userData.placement='visual-socket-not-physical-grip';m.model.add(m.held);}m.heldKey=key;}
  if(m.held){const socket=layout.sockets.find(x=>x.id==='gripR');m.held.matrixAutoUpdate=false;m.held.matrix.copy(readMatrix(m.buffer,socket.matrixIndex));m.held.matrixWorldNeedsUpdate=true;}
  return pose;
 }
 function remove(m){removeHeld(m);m.model.removeFromParent();}
 return {build,sync,draw,remove,beginFrame,endFrame,stats(){return {batches:[...batches.values()].filter(b=>b.used>0).length,instances:[...batches.values()].reduce((n,b)=>n+b.used,0),capacity:[...batches.values()].reduce((n,b)=>n+b.capacity,0)};},dispose(){for(const b of batches.values()){b.mesh.removeFromParent();b.mesh.dispose();}for(const g of geometries.values())g.dispose();material.dispose();batches.clear();geometries.clear();frameOpen=false;}};
}

// Read-only observatory: visual envelopes and native regional stocks are distinct.
// A regional match requires the explicit native region ID, never array order alone.
export function regionalObservation(projection,circulation,regionId){
 const region=projection?.geometry?.observation?.regions?.find(r=>r.id===regionId);
 if(!region)return null;
 const n=circulation?.regionIds?.indexOf(regionId)??-1;
 const exact=n>=0&&new Set(circulation.regionIds).size===circulation.regionIds.length;
 const value=(xs)=>exact&&Array.isArray(xs)&&xs.length===circulation.regionIds.length&&Number.isFinite(xs[n])?xs[n]:null;
 return {id:region.id,attachment:region.attachment,centerM:region.centerM,extentM:region.extentM,envelopeBoxM3:region.envelopeBoxM3,damagePpm:region.damagePpm??null,stockMicroReserve:value(circulation?.stocks),phaseIndex:value(circulation?.rhythm?.phase),physicalGeometry:null,mechanicalStatus:'unavailable'};
}
