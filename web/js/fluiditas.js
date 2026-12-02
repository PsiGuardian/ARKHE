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
