// Local social perception. Pure, deterministic and independent of graphics.
export const REACTION_RADIUS=8.5;
export const reactionActions=new Set(['imitate','watch','laugh','concern','retreat']);
const clamp=(v)=>Math.max(0,Math.min(1,v));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
// Stable pair affinity; initially a trait, not an evolving relationship system.
export function affinity(a,b){return clamp(.35+.35*a.loyalty+.3*(1-Math.abs(a.curiosity-b.curiosity))+(b.role==='chief'?.10:0));}
export function observeAgents(agents){return agents.filter(a=>a.hp>0).map(a=>({id:a.id,x:a.x,z:a.z,role:a.role,curiosity:a.curiosity,control:a.control?{...a.control}:null}));}
export function clearReaction(a){a.reaction=null;a.reactionUntil=0;}
export function chooseReaction(a,perceived,tick,bond=()=>0){
 // Deliberately only directly imposed abnormal behavior, not recursive contagion yet.
 const remembered=a.socialMemory??(a.socialMemory=[]);
 const candidate=perceived.filter(b=>b.id!==a.id&&b.control&&b.control.until>tick&&['chicken','gait'].includes(b.control.key)&&dist(a,b)<=REACTION_RADIUS&&!remembered.some(m=>m.id===b.id&&m.episode===b.control.episode)).sort((b,c)=>dist(a,b)-dist(a,c)||b.id-c.id)[0];
 if(!candidate)return null;
 const trust=clamp(affinity(a,candidate)+.20*bond(candidate));let action;
 if(candidate.role==='chief'&&a.loyalty>.6&&candidate.control.key==='chicken')action='imitate';
 else if(candidate.control.key==='chicken'&&trust>.74&&a.loyalty>.75)action='imitate';
 else if(a.curiosity>.72&&a.loyalty<.65)action='laugh';
 else if(trust>.68&&a.curiosity<.45)action='concern';
 else if(a.curiosity>.45)action='watch';
 else action='retreat';
 remembered.push({id:candidate.id,episode:candidate.control.episode});if(remembered.length>24)remembered.shift();
 return {action,targetId:candidate.id,episode:candidate.control.episode,until:tick+180};
}
export function reactionTarget(a,agents,tick){const r=a.reaction;if(!r||tick>=r.until)return null;return agents.find(b=>b.id===r.targetId&&b.hp>0&&b.control?.episode===r.episode&&b.control.until>tick)??null;}
