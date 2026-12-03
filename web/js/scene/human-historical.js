import {gaitTransition} from '../performance.js';
import {humanAppearance,humanoidPose} from '../../../../Coupling/adapters/morphos/human-visual.js';
import {nativePartShape} from '../../../../Coupling/adapters/morphos/dominium-visual.js';
// Original 0.0.5 skinned surface, driven by MORPHOS distance-based IK.
// A clone owns its skeleton/materials, but never owns simulation state.
export function cloneSkinned(T,source){
 const model=source.clone(true),original=[],cloned=[];source.traverse(o=>original.push(o));model.traverse(o=>cloned.push(o));
 const map=new Map(original.map((o,i)=>[o,cloned[i]]));
 for(const o of original){const c=map.get(o);if(o.isSkinnedMesh){c.skeleton=new T.Skeleton(o.skeleton.bones.map(b=>{if(!map.has(b))throw Error('Historical rig has external bone');return map.get(b);}),o.skeleton.boneInverses.map(m=>m.clone()));c.bind(c.skeleton,o.bindMatrix);c.frustumCulled=false;}}
 return model;
}
const select=a=>a.sex==='female'||a.stage==='juvenile'?'HUM-006':'HUM-005';
const jointMap={hip:'thigh',knee:'shin',ankle:'foot',shoulder:'upperArm',elbow:'forearm'};
export function createHumanHistorical(T,sources){
 const sharedMaterials=new Map();
 function build(root,actor){const a=humanAppearance(actor),source=sources.get(select(a));if(!source)throw Error('Historical human source missing');const model=cloneSkinned(T,source);root.add(model);
  const bones=new Map();model.traverse(o=>{if(o.isBone)bones.set(o.name,o);if(o.isMesh){o.receiveShadow=true;const tint=m=>{const key=`${m.uuid}:${actor.agentId%5}:${a.stage}`;if(!sharedMaterials.has(key)){const c=m.clone();if(m.name==='skin')c.color.multiplyScalar(.90+(actor.agentId%5)*.045);if(m.name==='hair'&&a.stage==='elder')c.color.setRGB(.42,.39,.33);sharedMaterials.set(key,c);}return sharedMaterials.get(key);};o.material=Array.isArray(o.material)?o.material.map(tint):tint(o.material);}});
  const pelvis=bones.get('pelvis');if(!pelvis||!bones.has('handR'))throw Error('Historical rig incomplete');
  // Lower pelvis slightly for feasible sagittal strides, feet at their original sole offset.
  pelvis.position.y=.845;const profile={version:1,leg:{hip:.820,upper:.395,lower:.400,ankle:.064},eyeHeightM:1.60,stage:a.stage};
  const joints=new Map();for(const [prefix,name] of Object.entries(jointMap))for(const side of ['L','R']){const bone=bones.get(name+side);if(!bone)throw Error('Historical joint missing '+name+side);joints.set(prefix+side,bone);}
  const grip=new T.Group();grip.position.set(0,-.078,.047);bones.get('handR').add(grip);
  return {model,profile,joints,pelvis,head:bones.get('head'),grip,signature:JSON.stringify(a),held:null,heldKey:null};
 }
 function remove(m){m.model.removeFromParent();m.model.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.dispose();});m.held?.geometry.dispose();m.held?.material.dispose();}
 function sync(root,m,actor){if(m.signature===JSON.stringify(humanAppearance(actor)))return m;remove(m);return build(root,actor);}
 function equip(m,parts,size){const p=parts?.[0],key=p?JSON.stringify(p):null;if(key!==m.heldKey){if(m.held){m.held.removeFromParent();m.held.geometry.dispose();m.held.material.dispose();m.held=null;}if(p){const {min,max}=nativePartShape(p,{held:true}).bounds;m.held=new T.Mesh(new T.BoxGeometry(...max.map((v,i)=>v-min[i])),new T.MeshStandardMaterial({color:0x70736b,roughness:.92}));m.grip.add(m.held);}m.heldKey=key;}if(m.held){m.held.scale.setScalar(1/size);m.held.position.z=.04/size;}}
 function draw(m,{size,distance,moving,action,parts,episode=null,phase=0,dt}){m.model.scale.setScalar(size);const pelvis=moving?.845:.880;m.profile.leg.hip=pelvis-.025;const target=humanoidPose(m.profile,{distance,scale:size,moving,action,held:!!parts?.length,episode,phase});const blended=gaitTransition(m,target,moving,dt,pelvis),pose=blended.pose;m.pelvis.position.y=blended.pelvis;for(const [id,x] of Object.entries(pose.angles))m.joints.get(id).rotation.x=x;for(const side of ['L','R'])m.joints.get('shoulder'+side).rotation.z=pose.shoulderSpread[side];if(m.head)m.head.rotation.x=pose.headPitch;equip(m,parts,size);return pose;}
 return {build,sync,draw,remove,dispose(){for(const m of sharedMaterials.values())m.dispose();sharedMaterials.clear();const gs=new Set(),ms=new Set();for(const source of sources.values())source.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.dispose();if(o.geometry)gs.add(o.geometry);if(o.material)for(const m of [].concat(o.material))ms.add(m);});for(const g of gs)g.dispose();for(const m of ms)m.dispose();}};
}
export async function loadHistoricalHumans(T,GLTFLoader){const sources=new Map(),loader=new GLTFLoader();await Promise.all(['HUM-005','HUM-006'].map(async id=>{sources.set(id,(await loader.loadAsync(`assets/models/${id}.glb`)).scene);}));return createHumanHistorical(T,sources);}
