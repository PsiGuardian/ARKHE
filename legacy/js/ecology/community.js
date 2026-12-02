// Local cooperative activities. All positions, stocks and relationships are simulation state.
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const clamp=(v)=>Math.max(0,Math.min(1,v));
export const CAMP={x:18,z:6};
export function createCommunity(){return {wood:{x:24,z:-5,stock:14,capacity:14,regen:.035},shelters:[{id:'shelter-1',x:15.3,z:9.5,materials:0,required:3,progress:0},{id:'shelter-2',x:21,z:9.5,materials:0,required:3,progress:0}],sessions:[],relations:{},nextSession:0};}
const pair=(a,b)=>[a,b].sort((x,y)=>x-y).join(':');
export function relationship(w,a,b){return w.ecology.community.relations[pair(a,b)]??0;}
export function chooseCommunity(a,w){
 const c=w.ecology.community;
 const site=c.shelters.find(s=>s.progress<1);
 const outstanding=c.shelters.reduce((n,s)=>n+s.required-s.materials,0)-w.agents.reduce((n,b)=>n+(b.hp>0?b.carryWood??0:0),0);
 if(site&&(a.carryWood||a.id%3===1||a.id%3===2)&& (a.carryWood||site.materials>=site.required||(c.wood.stock>=1&&outstanding>0))){
  a.action=site.materials>=site.required?'build':a.carryWood?'deliverWood':'gatherWood';a.target=a.action==='gatherWood'?{x:c.wood.x,z:c.wood.z}:{x:site.x,z:site.z};a.buildSite=site.id;return true;
 }
 // A meal/rest/assault remains higher priority than community meetings.
 if(w.tick<120||a.hunger>.44||a.fatigue>.52||w.tick<(a.socialReady??0))return false;
 const peer=w.agents.filter(b=>b.id!==a.id&&b.hp>0&&!b.control&&!b.reaction&&!b.sessionId&&b.action==='wander'&&b.hunger<.44&&b.fatigue<.52&&w.tick>=(b.socialReady??0)&&dist(a,b)<5).sort((b,d)=>dist(a,b)-dist(a,d)||b.id-d.id)[0];
 if(!peer)return false;
 const s={id:++c.nextSession,ids:[a.id,peer.id],x:(a.x+peer.x)/2,z:(a.z+peer.z)/2,until:w.tick+240,nearTicks:0};c.sessions.push(s);
 for(const p of [a,peer]){p.sessionId=s.id;p.action='talk';p.target={x:s.x,z:s.z};p.think=s.until;}
 return true;
}
export function interruptCommunity(a,w){if(a.sessionId){const s=w.ecology.community.sessions.find(s=>s.id===a.sessionId);if(s)endSession(w,s,false);else a.sessionId=null;}}
function endSession(w,s,completed){const c=w.ecology.community;c.sessions=c.sessions.filter(v=>v.id!==s.id);if(completed){const key=pair(...s.ids);c.relations[key]=clamp((c.relations[key]??0)+.08);}
 for(const id of s.ids){const a=w.agents.find(a=>a.id===id);if(!a||a.sessionId!==s.id)continue;a.sessionId=null;a.socialReady=w.tick+300;a.think=0;if(a.action==='talk')a.action='wander';}}
export function tickCommunity(w,dt){const c=w.ecology.community;c.wood.stock=Math.min(c.wood.capacity,c.wood.stock+dt*c.wood.regen);
 for(const s of [...c.sessions]){const members=s.ids.map(id=>w.agents.find(a=>a.id===id));if(w.mode!=='observe'||members.some(a=>!a||a.hp<=0||a.control||a.reaction||a.hunger>.56||a.fatigue>.70)){endSession(w,s,false);continue;}if(dist(...members)<2.1)s.nearTicks++;if(w.tick>=s.until)endSession(w,s,s.nearTicks>=90);}}
export function communityStep(a,w,dt,move){const c=w.ecology.community;
 if(a.action==='talk'){const s=c.sessions.find(s=>s.id===a.sessionId);if(!s){a.think=0;return;}const peer=w.agents.find(b=>b.id!==a.id&&s.ids.includes(b.id));if(!peer)return;if(dist(a,peer)>1.65)move(a,peer.x,peer.z,.85);else a.heading=Math.atan2(peer.x-a.x,peer.z-a.z);return;}
 const site=c.shelters.find(s=>s.id===a.buildSite&&s.progress<1);if(!site){a.think=0;return;}
 if(a.action==='gatherWood'){if(dist(a,c.wood)>.8){move(a,c.wood.x,c.wood.z,1.2);return;}const remaining=c.shelters.reduce((n,s)=>n+s.required-s.materials,0)-w.agents.reduce((n,b)=>n+(b.hp>0?b.carryWood??0:0),0);if(c.wood.stock>=1&&!a.carryWood&&remaining>0){c.wood.stock-=1;a.carryWood=1;}a.think=0;return;}
 // Work just outside the shelter footprint; no need to enter its geometry.
 const target={x:site.x,z:site.z-1.6};if(dist(a,target)>.6){move(a,target.x,target.z,1.1);return;}
 if(a.action==='deliverWood'){if(a.carryWood&&site.materials<site.required){site.materials++;a.carryWood=0;}a.think=0;return;}
 if(a.action==='build'&&site.materials>=site.required){site.progress=Math.min(1,site.progress+dt*.11);if(site.progress===1)a.think=0;}
}
