// Shared herd destination; each animal navigates independently, with family cohesion and local avoidance.
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
export function tickHerd(w,dt){const herd=w.ecology.herd,animals=w.ecology.animals.filter(a=>a.kind==='mammoth');if(!animals.length)return;
 const leader=animals[0];if(w.tick>=herd.until){herd.target=herd.target?null:{x:8+w.rng()*14,z:-15-w.rng()*12};herd.until=w.tick+360+Math.floor(w.rng()*330);}
 // Perception of an approaching human is a local disturbance, not a psychic power.
 for(let i=0;i<animals.length;i++){const a=animals[i];const human=w.agents.filter(b=>b.hp>0&&dist(a,b)<5.5).sort((b,c)=>dist(a,b)-dist(a,c)||b.id-c.id)[0];if(human){const dx=a.x-human.x,dz=a.z-human.z,d=Math.hypot(dx,dz)||1;a.alarmUntil=w.tick+150;a.escape={x:clamp(a.x+dx/d*7,5,26),z:clamp(a.z+dz/d*7,-31,-10)};}}
 const alarm=animals.some(a=>w.tick<(a.alarmUntil??0));
 for(let i=0;i<animals.length;i++){const a=animals[i];let goal=null;if(alarm){const source=animals.find(b=>w.tick<(b.alarmUntil??0));goal=a.escape&&w.tick<a.alarmUntil?a.escape:{x:clamp(source.escape.x+(i-1)*2.5,5,26),z:clamp(source.escape.z-i*1.6,-31,-10)};a.action='alert';}else if(herd.target){goal={x:clamp(herd.target.x+i*2.7,5,26),z:clamp(herd.target.z-i*1.8,-31,-10)};a.action='walk';}else if(i>0&&dist(a,leader)>7){goal={x:clamp(leader.x+i*2.3,5,26),z:clamp(leader.z-i*1.8,-31,-10)};a.action='walk';}else a.action='graze';
 if(!goal)continue;const dx=goal.x-a.x,dz=goal.z-a.z,d=Math.hypot(dx,dz);if(d>.18){a.heading=Math.atan2(dx,dz);const step=Math.min(d,dt*(alarm?1.6:.85));a.x+=dx/d*step;a.z+=dz/d*step;}else if(!alarm)a.action='graze';}
}
