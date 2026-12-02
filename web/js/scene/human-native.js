// Renderer-owned view of native REPRESENTATION. No actor, inventory or biology mutation.
import {humanUnitMesh,human3DInstances,humanActionPose,humanoidPose} from '../../../../Coupling/adapters/morphos/human-visual.js';
import {nativePartShape} from '../../../../Coupling/adapters/morphos/dominium-visual.js';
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
export function createHumanNative(T,feed){
 const geometries=new Map(),materials=new Map();
 function geometry(key){if(!geometries.has(key)){const [kind,lod]=key.split(':'),m=humanUnitMesh(kind,lod),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(m.positions,3));g.setAttribute('normal',new T.Float32BufferAttribute(m.normals,3));g.setIndex(m.indices);g.computeBoundingSphere();geometries.set(key,g);}return geometries.get(key);}
 function material(color){if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.88}));return materials.get(color);}
 const profile=actor=>{const p=feed.get('human',actor.agentId);check(p?.geometry?.profile&&p.geometryStatus==='available','human geometry unavailable');return p.geometry.profile;};
 function build(root,actor){const model=new T.Group();model.userData.morphosNative=true;root.add(model);return {model,profile:profile(actor),parts:new Map(),held:null,heldKey:null};}
 function sync(root,m,actor){m.profile=profile(actor);return m;}
 function setMatrix(mesh,m){mesh.matrixAutoUpdate=false;mesh.matrix.set(...m);mesh.matrixWorldNeedsUpdate=true;}
 function removeHeld(m){if(m.held){m.held.removeFromParent();m.held.geometry.dispose();m.held.material.dispose();m.held=null;}}
 function draw(m,{distance=0,moving=false,action='idle',parts=null,episode=null,phase=0,lod='near'}={}){
  const p=m.profile,held=!!parts?.length,cycle=((phase%1)+1)%1;
  // Animation preview only; walking is driven by observed/interpolated movement, never native intent.
  const pose=episode&&!moving?humanoidPose(p,{moving:false,episode,phase,held}):humanActionPose(p,{action:moving?'walk':held?'carry':'idle',distance,phase:cycle});
  const f=human3DInstances(p,pose,{lod}),ids=new Set(f.instances.map(x=>x.partId));
  for(const [id,o] of m.parts)if(!ids.has(id)){o.removeFromParent();m.parts.delete(id);}
  for(const x of f.instances){let o=m.parts.get(x.partId);if(!o){o=new T.Mesh(geometry(x.meshKey),material(x.color));o.receiveShadow=true;m.model.add(o);m.parts.set(x.partId,o);}else{o.geometry=geometry(x.meshKey);o.material=material(x.color);}setMatrix(o,x.matrix);}
  // Legacy DOMINIUM exposes confirmed held inventory, not native physical contact. Placement is a visual socket.
  const part=parts?.length===1?parts[0]:null,key=part?JSON.stringify(part):null;
  if(key!==m.heldKey){removeHeld(m);if(part){const {bounds}=nativePartShape(part,{held:true}),dims=bounds.max.map((v,i)=>v-bounds.min[i]);m.held=new T.Mesh(new T.BoxGeometry(...dims),new T.MeshStandardMaterial({color:0x70736b,roughness:.92}));m.held.userData.placement='visual-socket-not-physical-grip';m.model.add(m.held);}m.heldKey=key;}
  if(m.held)setMatrix(m.held,f.sockets.gripR);
  // Growth already exists in the native profile. Do not apply caller size again.
  return pose;
 }
 function remove(m){removeHeld(m);m.model.removeFromParent();m.parts.clear();}
 return {build,sync,draw,remove,dispose(){for(const g of geometries.values())g.dispose();for(const m of materials.values())m.dispose();geometries.clear();materials.clear();}};
}
