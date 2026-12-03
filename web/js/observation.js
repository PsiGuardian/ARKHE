import {corpusBody} from '../../../Coupling/anatomy/src/corpus-body.js';
// Presentation state only. No imports from the simulation, no RNG, no commands.
export const MODES=Object.freeze(['free','follow','shoulder','eyes']);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const TAU=Math.PI*2;
const norm=a=>((a+Math.PI)%TAU+TAU)%TAU-Math.PI;
export const heightFor=id=>corpusBody(id).eyeHeightM;
export const ACTION_SPRITES=Object.freeze({forage:'forage',explore:'walk',experiment:'watch',communicate:'talk',cooperate:'watch',rest:'rest',reproduce:'idle'});
export function visualAction(action,moving,activity=null){if(!moving&&action==='forage'&&['drink','eat'].includes(activity))return activity;return moving?'walk':(action==='explore'?'idle':ACTION_SPRITES[action]??'idle');}
export function headingFor(previous,next,old=0){return previous&&Math.hypot(next.x-previous.x,next.z-previous.z)>1e-8?Math.atan2(next.x-previous.x,next.z-previous.z):old;}
export class Observatory {
 #view=null; #key=null; #mode='free'; #history=new Map(); #losses=[]; #limit;
 constructor(limit=128){if(!Number.isSafeInteger(limit)||limit<1||limit>2048)throw Error('History limit');this.#limit=limit;}
 get mode(){return this.#mode;} get key(){return this.#key;} get selected(){return this.#view?.actors.find(a=>a.key===this.#key)??null;}
 accept(view,{reset=false}={}){
  if(!view||!Array.isArray(view.actors))throw Error('Invalid projection');
  if(this.#view&&(this.#view.worldId!==view.worldId||this.#view.tick>view.tick)&&!reset)throw Error('Explicit reset required');
  if(reset){this.#key=null;this.#mode='free';this.#history.clear();this.#losses=[];}
  const old=this.selected;const live=new Set(view.actors.map(a=>a.key));
  for(const key of this.#history.keys())if(!live.has(key))this.#history.delete(key);
  for(const a of view.actors){let h=this.#history.get(a.key);if(!h){h=[];this.#history.set(a.key,h);}const prev=h.at(-1);if(!prev||prev.action!==a.action||prev.cell!==a.cell){h.push({tick:view.tick,action:a.action,cell:a.cell});if(h.length>this.#limit)h.shift();}}
  this.#view={worldId:view.worldId,tick:view.tick,actors:structuredClone(view.actors)};
  if(this.#key&&!this.selected){this.#losses.push({tick:view.tick,agentId:old?.agentId??null});if(this.#losses.length>this.#limit)this.#losses.shift();this.#key=null;this.#mode='free';return {lost:old?.agentId??null};}
  return {lost:null};
 }
 select(key){if(key===null){this.#key=null;this.#mode='free';return;}if(!this.#view?.actors.some(a=>a.key===key))throw Error('Target absent');this.#key=key;}
 setMode(mode){if(!MODES.includes(mode))throw Error('Unknown camera mode');if(mode!=='free'&&!this.selected)throw Error('Select a living target');this.#mode=mode;}
 losses(){return structuredClone(this.#losses);}
 history(){return structuredClone(this.#history.get(this.#key)??[]);}
 relatives(){const a=this.selected;if(!a)return null;return {parent:a.parent,children:this.#view.actors.filter(b=>b.parent===a.agentId).map(b=>b.agentId)};}
}
// All angles and heights are visual estimates, not sensory/cognitive state.
export function cameraPose(mode,target,settings={},ground=()=>0){
 if(!MODES.includes(mode))throw Error('Unknown camera mode');
 if(mode!=='free'&&!target)throw Error('Target required');
 const {yaw=.35,pitch=.48,radius=40,lookYaw=0,lookPitch=0,centerX=1,centerZ=0}=settings;
 if(mode==='eyes'){
  const h=target.eyeHeight??heightFor(target.agentId),a=(target.heading??0)+clamp(lookYaw,-Math.PI/2,Math.PI/2),p=clamp(lookPitch,-1.15,1.15);
  const x=target.x,y=ground(x,target.z)+h,z=target.z;
  return {position:[x,y,z],look:[x+Math.sin(a)*Math.cos(p)*10,y+Math.sin(p)*10,z+Math.cos(a)*Math.cos(p)*10]};
 }
 if(mode==='shoulder'){
  const a=(target.heading??0)+norm(lookYaw),x=target.x,z=target.z,h=target.eyeHeight??heightFor(target.agentId),y=ground(x,z)+h;
  const r=clamp(radius,2.4,8),px=x-Math.sin(a)*r+Math.cos(a)*.55,pz=z-Math.cos(a)*r-Math.sin(a)*.55;
  return {position:[px,Math.max(ground(px,pz)+.5,y+.65+clamp(lookPitch,-.5,.9)*r),pz],look:[x+Math.sin(a)*2,y-.25,z+Math.cos(a)*2]};
 }
 const x=mode==='follow'?target.x:centerX,z=mode==='follow'?target.z:centerZ,y=ground(x,z)+(mode==='follow'?1.1:1.5),r=clamp(radius,3,mode==='free'?150:75),p=clamp(pitch,.15,1.35);
 const px=x+Math.sin(yaw)*Math.cos(p)*r,pz=z+Math.cos(yaw)*Math.cos(p)*r;
 return {position:[px,Math.max(ground(px,pz)+.5,y+Math.sin(p)*r),pz],look:[x,y,z]};
}

// Pure presentation clock: bounded continuous movement, no writes into ZETA.
export const WALK_SPEED=1.55;
export const WALK_CYCLE_METERS=.96;
export const TIME_RATES=Object.freeze([1,2,4,8,32]);
// Use only the animation-frame timebase. First frame and stale samples do not move the body.
export function createVisualClock(){
 let last=null;
 return function sample(now){
  if(!Number.isFinite(now)||now<0)return {now:(last??0)/1000,dt:0};
  if(last===null){last=now;return {now:now/1000,dt:0};}
  if(now<=last)return {now:last/1000,dt:0};
  const dt=Math.min(.1,(now-last)/1000);last=now;
  return {now:now/1000,dt};
 };
}
// In-place variant is restricted to renderer-owned motion state; never pass a native actor.
export function advanceLocomotionInto(m,target,dt,speed=WALK_SPEED){
 if(!Number.isFinite(dt)||dt<0||!Number.isFinite(speed)||speed<=0)throw Error('Invalid visual clock');
 if(dt===0)return m;
 const dx=target.x-m.x,dz=target.z-m.z,distance=Math.hypot(dx,dz);
 if(distance<1e-7){m.x=target.x;m.z=target.z;m.moving=false;return m;}
 const travelled=Math.min(distance,speed*Math.min(dt,.1));
 m.x=travelled===distance?target.x:m.x+dx/distance*travelled;
 m.z=travelled===distance?target.z:m.z+dz/distance*travelled;
 m.heading=Math.atan2(dx,dz);m.walkMeters=((m.walkMeters??0)+travelled)%(WALK_CYCLE_METERS*(m.gaitScale??m.size??1));m.moving=travelled>0;return m;
}
// Preserve the normalized visual gait phase when the rendered profile changes scale.
export function setGaitScale(m,scale){
 if(!Number.isFinite(scale)||scale<=0)throw Error('Invalid visual gait scale');
 const prev=m.gaitScale??m.size??1;if(scale!==prev)m.walkMeters=((m.walkMeters??0)/(WALK_CYCLE_METERS*prev)%1)*WALK_CYCLE_METERS*scale;m.gaitScale=scale;
}
export function advanceLocomotion(m,target,dt,speed=WALK_SPEED){return advanceLocomotionInto({...m},target,dt,speed);}
export function timePlan(rate,settled){
 if(!TIME_RATES.includes(rate))throw Error('Invalid time rate');
 return rate===1?{ticks:settled?1:0,snapshot:false}:{ticks:rate,snapshot:true};
}

export function motorNeighbor(grid,cell,direction){const {width,height}=grid;if(!Number.isInteger(cell)||cell<0||cell>=width*height)return null;const x=cell%width,z=Math.floor(cell/width);return ({north:z>0?cell-width:null,south:z<height-1?cell+width:null,west:x>0?cell-1:null,east:x<width-1?cell+1:null})[direction]??null;}
export function accessibleItems(inventory,actor){if(!actor)return [];return inventory.filter(i=>i.holder===actor.agentId||i.location?.cell===actor.cell&&Math.hypot(i.location.x-actor.x,i.location.z-actor.z)<=1.2*(actor.vita?.growth??1));}

// Read-only identity presentation. Missing native sex stays unknown.
export const IDENTITY_COLORS=Object.freeze({male:0x73c9cf,female:0xc2a1ed,unknown:0xa0aaa1,selected:0xe9c15b});
export function identitySex(actor){const s=actor?.vita?.sex;return s==='female'||s==='male'?s:'unknown';}
export function identityLabel(actor,t){return `#${actor.agentId} · ${t('identity-'+identitySex(actor))}`;}
export function identityCounts(actors){const counts={male:0,female:0,unknown:0};for(const actor of actors)counts[identitySex(actor)]++;return counts;}
export function identityMarker(actor,{selected=false,enabled=true,subjective=false}={}){return subjective?null:selected?'selected':enabled?identitySex(actor):null;}
