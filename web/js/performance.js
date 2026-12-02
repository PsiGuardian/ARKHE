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
const deferredOptions=new WeakMap();
function applyOptions(select,options){
 const old=select.value,children=[...select.children];
 if(children.length===options.length&&children.every((n,i)=>n.tagName==='OPTION'&&options[i].tagName==='OPTION'&&n.value===options[i].value)){
  children.forEach((n,i)=>{if(n.textContent!==options[i].textContent)n.textContent=options[i].textContent;});
 }else if(children.length!==options.length||children.some((n,i)=>!n.isEqualNode(options[i]))){select.replaceChildren(...options);if([...select.options].some(o=>o.value===old))select.value=old;}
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
