import {communityStep,interruptCommunity,relationship} from './ecology/community.js';
import {createEcology,chooseDaily,dailyStep,tickEcology} from './ecology/life.js';
import {routeAroundArk,arkContact,inArk} from './navigation.js';
import {observeAgents,chooseReaction,reactionTarget,clearReaction} from './ai/social.js';
// Pure simulation. Coordinates and simulation time do not depend on rendering.
export const STEP=1/30;
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function rng(seed){let state=seed>>>0;return ()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};}
export function createWorld(seed=27,count=12){const random=rng(seed);const w={seed,tick:0,energy:100,integrity:100,mode:'observe',wave:0,controlSequence:0,agents:Array.from({length:count},(_,i)=>({id:i+1,x:8+random()*15,z:-12+random()*24,hp:100,role:i===0?'chief':'hunter',loyalty:random(),curiosity:random(),hunger:random()*.7,fatigue:random()*.6,action:'wander',control:null,target:null,think:0,heading:Math.PI,homeX:18,homeZ:0,attackCooldown:0,reaction:null,reactionUntil:0,socialMemory:[],carryWood:0,sessionId:null,socialReady:0})),events:[],rng:random};w.ecology=createEcology(rng(seed^0xEC0127));return w;}
function emit(w,type,id){w.events.push({tick:w.tick,type,id});if(w.events.length>80)w.events.shift();}
export function applyPower(w,id,key,catalog){const a=w.agents.find(a=>a.id===id&&a.hp>0),p=catalog[key];if(!a||!Object.hasOwn(catalog,key)||!p||w.energy<p.cost||w.mode==='defeat')return false;interruptCommunity(a,w);w.energy-=p.cost;a.control={key,until:w.tick+Math.round(p.duration/STEP),episode:++w.controlSequence};clearReaction(a);a.think=0;emit(w,key,id);return true;}
export function release(w,id){const a=w.agents.find(a=>a.id===id);if(!a?.control)return false;a.control=null;a.think=0;return true;}
function move(a,x,z,speed){const target=routeAroundArk(a,{x,z});const dx=target.x-a.x,dz=target.z-a.z,d=Math.hypot(dx,dz);if(d<.015)return;a.heading=Math.atan2(dx,dz);const step=Math.min(d,speed*STEP);const nx=clamp(a.x+dx/d*step,-23,27),nz=clamp(a.z+dz/d*step,-18,18);if(!inArk(nx,nz)||inArk(a.x,a.z)){a.x=nx;a.z=nz;}}
export function tick(w){if(w.mode==='defeat')return;w.tick++;w.energy=clamp(w.energy+STEP*2,0,100);const perceived=observeAgents(w.agents);for(const a of w.agents){if(a.hp<=0){a.control=null;interruptCommunity(a,w);clearReaction(a);a.action='down';continue;}if(a.control&&w.tick>=a.control.until){a.control=null;a.think=0;}a.hunger=clamp(a.hunger+STEP*.004,0,1);a.fatigue=clamp(a.fatigue+STEP*.003,0,1);a.attackCooldown=Math.max(0,a.attackCooldown-STEP);
if(a.control){switch(a.control.key){case 'chicken':a.action='chicken';a.heading+=STEP*.8;move(a,a.x+Math.sin(a.heading),a.z+Math.cos(a.heading),.55);break;case 'gait':a.action='gait';move(a,25,Math.sin(a.id)*12,.85);break;case 'turn':{a.action='turn';const other=w.agents.filter(b=>b.id!==a.id&&b.hp>0&&!b.control).sort((b,c)=>distance(a,b)-distance(a,c)||b.id-c.id)[0];if(other){if(distance(a,other)>1.3)move(a,other.x,other.z,2.1);else if(a.attackCooldown===0){other.hp=Math.max(0,other.hp-12);a.attackCooldown=1;emit(w,'hit',other.id);}}break;}}continue;}
// A reaction is interrupted if its source disappears, is freed, or the duration ends.
if(a.reaction&&!reactionTarget(a,w.agents,w.tick)){clearReaction(a);a.think=0;}
if(w.tick>=a.think){a.think=w.tick+30+Math.floor(w.rng()*30);
 if(!a.reaction){const reaction=chooseReaction(a,perceived,w.tick,b=>relationship(w,a.id,b.id));if(reaction){interruptCommunity(a,w);a.reaction=reaction;a.reactionUntil=reaction.until;a.action=reaction.action;emit(w,a.action,a.id);if(a.action==='retreat'){const b=w.agents.find(b=>b.id===reaction.targetId);const dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||1;a.target={x:clamp(a.x+dx/d*5,-23,27),z:clamp(a.z+dz/d*5,-18,18)};}}
 else chooseDaily(a,w);}
}
switch(a.action){case 'assault':if(!arkContact(a))move(a,0,0,1.5);else if(a.attackCooldown===0){w.integrity=clamp(w.integrity-1,0,100);a.attackCooldown=1.5;}break;case 'rest':case 'forage':case 'fish':dailyStep(a,w,STEP,move);break;case 'gatherWood':case 'deliverWood':case 'build':case 'talk':communityStep(a,w,STEP,move);break;case 'wander':case 'retreat':if(a.target)move(a,a.target.x,a.target.z,1.2);break;case 'watch':case 'laugh':case 'concern':{const b=reactionTarget(a,w.agents,w.tick);if(b){const d=distance(a,b);if(d> (a.action==='concern'?1.25:3.0))move(a,b.x,b.z,.9);else a.heading=Math.atan2(b.x-a.x,b.z-a.z);}break;}case 'imitate':a.heading+=STEP*.6;break;}}
tickEcology(w,STEP);if(w.integrity===0)w.mode='defeat';}
export function snapshot(w){return {version:4,ecology:structuredClone(w.ecology),seed:w.seed,controlSequence:w.controlSequence,tick:w.tick,energy:w.energy,integrity:w.integrity,mode:w.mode,wave:w.wave,agents:w.agents.map(a=>structuredClone(a))};}
