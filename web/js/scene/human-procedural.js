import {gaitTransition} from '../performance.js';
import {humanMorphology,humanoidPose,humanAppearance} from '../../../../Coupling/adapters/morphos/human-visual.js';
export {humanAppearance};
import {nativePartShape} from '../../../../Coupling/adapters/morphos/dominium-visual.js';
// Renderer-owned objects only; no mutable actor or physical inventory state.
export function humanLod(distance,previous='near',selected=false,held=false,force3D=false){return force3D||selected||held||distance<(previous==='near'?36:30)?'near':'far';}
export function createHumanProcedural(T){
 const geometries={ellipsoid:new T.SphereGeometry(.5,12,8),'hair-cap':new T.SphereGeometry(.5,12,6,0,Math.PI*2,0,Math.PI*.42),box:new T.BoxGeometry(1,1,1)},materials=new Map();
 function mat(color){if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.88}));return materials.get(color);}
 function build(root,actor){const appearance=humanAppearance(actor),profile=humanMorphology(appearance),model=new T.Group(),joints=new Map(),parts=[];root.add(model);
  for(const j of profile.joints){const o=new T.Group();o.position.set(...j.position);(j.parent?joints.get(j.parent):model).add(o);joints.set(j.id,o);}
  for(const p of profile.parts){const o=new T.Mesh(geometries[p.kind],mat(p.color));o.position.set(...p.position);o.scale.set(...p.size);o.receiveShadow=true;joints.get(p.parent).add(o);parts.push(o);}
  const socket=profile.sockets[0],grip=new T.Group();grip.position.set(...socket.position);joints.get(socket.joint).add(grip);
  return {model,profile,joints,grip,parts,signature:JSON.stringify(appearance),held:null,heldKey:null};
 }
 function remove(m){m.model.removeFromParent();m.held?.geometry.dispose();m.held?.material.dispose();}
 function sync(root,m,actor){if(m.signature===JSON.stringify(humanAppearance(actor)))return m;remove(m);return build(root,actor);}
 function equip(m,parts,size){const part=parts?.[0],key=part?JSON.stringify(part):null;
  if(key!==m.heldKey){if(m.held){m.held.removeFromParent();m.held.geometry.dispose();m.held.material.dispose();m.held=null;}
   if(part){const shape=nativePartShape(part,{held:true}),{min,max}=shape.bounds;const dims=max.map((v,i)=>v-min[i]);m.held=new T.Mesh(new T.BoxGeometry(...dims),new T.MeshStandardMaterial({color:0x70736b,roughness:.92}));m.grip.add(m.held);}
   m.heldKey=key;
  }
  if(m.held){m.held.scale.setScalar(1/size);m.held.position.z=.04/size;}
 }
 function draw(m,{size,distance,moving,action,parts,episode=null,phase=0,dt}){m.model.scale.setScalar(size);const target=humanoidPose(m.profile,{distance,scale:size,moving,action,held:!!parts?.length,episode,phase}),{pose}=gaitTransition(m,target,moving,dt);for(const [id,x] of Object.entries(pose.angles))m.joints.get(id).rotation.x=x;for(const side of ['L','R'])m.joints.get('shoulder'+side).rotation.z=pose.shoulderSpread[side];m.joints.get('head').rotation.x=pose.headPitch;equip(m,parts,size);return pose;}
 return {build,sync,draw,remove,dispose(){for(const g of Object.values(geometries))g.dispose();for(const m of materials.values())m.dispose();materials.clear();}};
}
