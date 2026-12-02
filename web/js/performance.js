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
