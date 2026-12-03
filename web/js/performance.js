// Rendering policy only: no simulation time, population or native command authority.
const LEVELS=Object.freeze(['low','medium','high']);
export class AdaptiveQuality{
 #mode='medium';#level='medium';#slow=0;#fast=0;
 get mode(){return this.#mode;}get level(){return this.#level;}
 reset(){this.#slow=0;this.#fast=0;}
 select(mode){if(mode!=='auto'&&!LEVELS.includes(mode))throw Error('Invalid render quality');this.#mode=mode;this.reset();if(mode!=='auto')this.#level=mode;return this.#level;}
 sample(fps){if(this.#mode!=='auto'||!Number.isFinite(fps)||fps<=0)return null;
  if(fps<26){this.#slow++;this.#fast=0;}else if(fps>48){this.#fast++;this.#slow=0;}else this.reset();
  const i=LEVELS.indexOf(this.#level);let next=i;
  if(this.#slow>=3)next=Math.max(0,i-1);else if(this.#fast>=8)next=Math.min(2,i+1);
  if(next===i)return null;this.reset();this.#level=LEVELS[next];return this.#level;
 }
}
export class FrameMetrics{
 #start=null;#last=null;#cost=0;#count=0;#peak=0;
 reset(){this.#start=null;this.#last=null;this.#cost=0;this.#count=0;this.#peak=0;}
 sample(now,cpuMs){if(!Number.isFinite(now)||!Number.isFinite(cpuMs)||now<0||cpuMs<0||(this.#last!==null&&now<=this.#last))return null;
  this.#last=now;if(this.#start===null){this.#start=now;return null;}
  this.#count++;this.#cost+=cpuMs;this.#peak=Math.max(this.#peak,cpuMs);const elapsed=now-this.#start;if(elapsed<1)return null;
  const report={fps:Math.round(this.#count/elapsed),cpuMs:this.#cost/this.#count,cpuPeakMs:this.#peak};this.reset();this.#start=now;this.#last=now;return report;
 }
}
// All geometric inputs of the existing front renderer, excluding status metadata.
export const frontGeometryKey=f=>JSON.stringify([f.origin.x,f.origin.z,f.radius,f.direction,f.aperture]);

// Keep controls alive across native receipts. Focused native selects defer option changes.
const deferredOptions=new WeakMap(),initializedSelects=new WeakSet();
function applyOptions(select,options){
 const old=select.value,hadOptions=select.options.length>0||initializedSelects.has(select),hadSelection=select.selectedIndex>=0,children=[...select.children];
 const direct=children.every(n=>n.tagName==='OPTION')&&options.every(n=>n.tagName==='OPTION');
 const byValue=new Map(children.map(n=>[n.value,n]));
 if(direct&&byValue.size===children.length&&new Set(options.map(n=>n.value)).size===options.length){
  const desired=options.map(n=>{const prev=byValue.get(n.value);if(!prev)return n;patchDisplay(prev,n);return prev;});
  const live=new Set(desired);for(const n of children)if(!live.has(n))n.remove();
  desired.forEach((n,i)=>{if(select.children[i]!==n)select.insertBefore(n,select.children[i]??null);});
 }else if(children.length!==options.length||children.some((n,i)=>!n.isEqualNode(options[i])))select.replaceChildren(...options);
 // A vanished choice is never replaced by a different actor, item or front.
 if(hadSelection&&[...select.options].some(o=>o.value===old&&!o.disabled&&!(o.parentElement?.tagName==='OPTGROUP'&&o.parentElement.disabled)))select.value=old;
 else if(hadOptions){const empty=[...select.options].findIndex(o=>o.value===''&&!o.disabled);select.selectedIndex=empty;}
 if(hadOptions||select.options.length)initializedSelects.add(select);

}
function patchDisplay(old,next){
 if(old.isEqualNode(next))return;
 if(old.nodeName!==next.nodeName){old.replaceWith(next);return;}
 if(old.nodeType===3){old.data=next.data;return;}
 for(const a of [...old.attributes])if(!next.hasAttribute(a.name))old.removeAttribute(a.name);
 for(const a of next.attributes)if(old.getAttribute(a.name)!==a.value)old.setAttribute(a.name,a.value);
 const a=[...old.childNodes],b=[...next.childNodes];if(a.length!==b.length)old.replaceChildren(...b);else a.forEach((n,i)=>patchDisplay(n,b[i]));
}
export function syncChildren(parent,...nodes){
 if(parent.tagName==='SELECT'){
  const old=deferredOptions.get(parent);
  if(parent.ownerDocument.activeElement===parent){if(old)old.nodes=nodes;else{const state={nodes};deferredOptions.set(parent,state);parent.addEventListener('blur',()=>{deferredOptions.delete(parent);applyOptions(parent,state.nodes);},{once:true});}return;}
  applyOptions(parent,nodes);return;
 }
 const children=[...parent.children];if(children.length===nodes.length){children.forEach((n,i)=>patchDisplay(n,nodes[i]));return;}
 parent.replaceChildren(...nodes);
}
export function syncSelectValue(select,value){if(select.value!==value&&select.ownerDocument.activeElement!==select)select.value=value;}
export function turnHeading(previous,target,dt){if(!Number.isFinite(previous))return target;const delta=Math.atan2(Math.sin(target-previous),Math.cos(target-previous)),step=8*Math.max(0,Math.min(.1,dt));return previous+Math.max(-step,Math.min(step,delta));}
// Accelerated batches are visually approached, never teleported. Normal speed unchanged.
export function catchupSpeed(base,distance,accelerated){return accelerated?Math.max(base,distance/.7):base;}
// Presentation-only gait transition; the native pose remains the target.
// A short interpolation of displayed leg angles is not a contact/IK solution.
export const GAIT_BLEND_SECONDS=.18;
const GAIT_JOINTS=['hipL','kneeL','ankleL','hipR','kneeR','ankleR'];
export function gaitTransition(state,pose,moving,dt,pelvis=null){
 const prev=state.gaitDisplay;
 if(!prev||dt===undefined){state.gaitDisplay={moving,pose,pelvis,from:null,elapsed:0};return {pose,pelvis,active:false};}
 const changed=prev.moving!==moving,from=changed?{pose:prev.pose,pelvis:prev.pelvis}:prev.from;
 const elapsed=from?Math.min(GAIT_BLEND_SECONDS,(changed?0:prev.elapsed)+Math.max(0,Math.min(.1,Number.isFinite(dt)?dt:0))):0;
 let shown=pose,y=pelvis;
 if(from&&elapsed<GAIT_BLEND_SECONDS){const q=elapsed/GAIT_BLEND_SECONDS,a=q*q*(3-2*q);const angles={...pose.angles};for(const k of GAIT_JOINTS)angles[k]=from.pose.angles[k]+(pose.angles[k]-from.pose.angles[k])*a;shown={...pose,angles};if(Number.isFinite(pelvis)&&Number.isFinite(from.pelvis))y=from.pelvis+(pelvis-from.pelvis)*a;}
 const active=!!from&&elapsed<GAIT_BLEND_SECONDS;state.gaitDisplay={moving,pose:shown,pelvis:y,from:active?from:null,elapsed:active?elapsed:0};return {pose:shown,pelvis:y,active};
}
// Do not restart an accelerated interpolation on a metadata-only receipt.
export function sameMotionTarget(a,b,vertical=false){return !!a&&!!b&&a.x===b.x&&a.z===b.z&&(!vertical||a.y===b.y);}
export function shouldRetargetMotion(m,actor,lag,vertical=false){return !m.motionSnapshot||!sameMotionTarget(m.actor,actor,vertical)||lag<1e-7;}
// Read-only convergence statistics. Horizontal human distance, 3D animal distance.
export function motionSummary(models,vertical=false){let count=0,pending=0,maxLagM=0;for(const m of models){count++;const a=m.actor,d=vertical?Math.hypot(m.x-a.x,m.y-a.y,m.z-a.z):Math.hypot(m.x-a.x,m.z-a.z);if(d>=1e-7)pending++;maxLagM=Math.max(maxLagM,d);}return {count,pending,maxLagM};}

// Client-only diagnostics. Milliseconds on a monotonic clock; never a simulation input.
const NAMES=Object.freeze(['frame','draw','foregroundWait','backgroundWait','foregroundJob','backgroundJob','nativeRoundTrip','projection']);
const valid=n=>Number.isFinite(n)&&n>=0;
class WindowSamples{
 #values;#index=0;#count=0;
 constructor(capacity){this.#values=new Float64Array(capacity);}
 add(n){this.#values[this.#index]=n;this.#index=(this.#index+1)%this.#values.length;this.#count=Math.min(this.#count+1,this.#values.length);}
 report(){if(!this.#count)return null;const a=Array.from(this.#values.subarray(0,this.#count)).sort((a,b)=>a-b),q=p=>a[Math.ceil(p*a.length)-1];return {count:a.length,p50:q(.5),p95:q(.95),p99:q(.99),max:a.at(-1),over50ms:a.filter(n=>n>50).length};}
}
export class FluiditasMetrics{
 #samples;#clock;#lastFrame=null;
 constructor({capacity=512,now=()=>performance.now()}={}){
  if(!Number.isSafeInteger(capacity)||capacity<1||capacity>8192||typeof now!=='function')throw Error('Invalid diagnostics configuration');
  this.#clock=now;this.#samples=new Map(NAMES.map(n=>[n,new WindowSamples(capacity)]));
 }
 mark(){return this.#clock();}
 record(name,ms){if(!this.#samples.has(name)||!valid(ms))return false;this.#samples.get(name).add(ms);return true;}
 elapsed(name,start){return valid(start)&&this.record(name,this.mark()-start);}
 frame(now){if(!valid(now)||this.#lastFrame!==null&&now<=this.#lastFrame)return false;const last=this.#lastFrame;this.#lastFrame=now;return last!==null&&this.record('frame',now-last);}
 suspend(){this.#lastFrame=null;}
 report(){return Object.fromEntries([...this.#samples].map(([name,samples])=>[name,samples.report()]));}
}
