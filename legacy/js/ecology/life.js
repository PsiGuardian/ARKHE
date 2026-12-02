import {createCommunity,chooseCommunity,tickCommunity} from './community.js';
import {tickHerd} from './herd.js';
import {SITES,riverX} from '../../../web/js/ecology/habitat.js';
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function createEcology(random){
 const resources=SITES.map(s=>({...s,stock:s.capacity}));
 const animals=[];
 for(let i=0;i<3;i++)animals.push({id:`mammoth-${i}`,kind:'mammoth',x:10+i*3,z:-22-i*2,heading:0,phase:random()*6.28,age:i===2?.68:1,action:'graze',target:null,until:0});
 for(let i=0;i<5;i++)animals.push({id:`bird-${i}`,kind:'bird',x:0,z:0,y:8,heading:0,phase:random()*6.28,age:1,action:'fly'});
 for(let i=0;i<9;i++)animals.push({id:`fish-${i}`,kind:'fish',x:0,z:-25+i*6,y:-.09,heading:0,phase:random()*6.28,age:.7+random()*.5,action:'swim'});
 return {resources,animals,community:createCommunity(),herd:{target:null,until:0}};
}
export function chooseDaily(a,w){
 if(a.fatigue>.70||(a.action==='rest'&&a.fatigue>.22)){a.action='rest';a.target={x:18+Math.cos(a.id)*2,z:6+Math.sin(a.id)*2};a.resourceId=null;return;}
 if(a.hunger>.56||(['forage','fish'].includes(a.action)&&a.hunger>.18)){const options=w.ecology.resources.filter(r=>r.kind!=='camp'&&r.stock>.12).sort((b,c)=> (dist(a,b)+(b.kind==='fish'?(a.id%3===0?-40:7):0))-(dist(a,c)+(c.kind==='fish'?(a.id%3===0?-40:7):0))||b.id.localeCompare(c.id));
 const site=options[0];if(site){a.action=site.kind==='fish'?'fish':'forage';a.target={x:site.x,z:site.z};a.resourceId=site.id;return;}}
 if(chooseCommunity(a,w)){a.resourceId=null;return;}
 a.action='wander';a.resourceId=null;a.target={x:8+w.rng()*17,z:-15+w.rng()*30};
}
export function dailyStep(a,w,dt,move){
 if(a.action==='rest'){if(a.target&&dist(a,a.target)>.55)move(a,a.target.x,a.target.z,1.05);else a.fatigue=clamp(a.fatigue-dt*.075,0,1);return;}
 const site=w.ecology.resources.find(s=>s.id===a.resourceId);
 if(!site||site.stock<=.01){a.think=0;a.resourceId=null;return;}
 if(dist(a,site)>.7){move(a,site.x,site.z,1.15);return;}
 a.heading=site.kind==='fish'?-Math.PI/2:a.heading;
 const amount=Math.min(site.stock,dt*.22,a.hunger);site.stock-=amount;a.hunger=clamp(a.hunger-amount*.8,0,1);
}
export function tickEcology(w,dt){
 const t=w.tick*dt;
 tickCommunity(w,dt);tickHerd(w,dt);
 for(const r of w.ecology.resources)r.stock=clamp(r.stock+dt*r.regen,0,r.capacity);
 for(const a of w.ecology.animals){
  if(a.kind==='mammoth'){continue;
  }else if(a.kind==='bird'){const p=t*.13+a.phase;a.x=12+24*Math.sin(p);a.z=-8+19*Math.cos(p);a.y=7+2*Math.sin(p*2+a.phase);a.heading=Math.atan2(24*Math.cos(p),-19*Math.sin(p));}
  else{a.z=-26+((a.z+26+dt*(.55+a.age))%52);a.x=riverX(a.z)+1.6*Math.sin(t*.8+a.phase);a.heading=Math.atan2(1.28*Math.cos(t*.8+a.phase),.55+a.age);}
 }
}
