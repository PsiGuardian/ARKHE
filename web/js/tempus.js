// Client time and session orchestration. No simulation state or physical laws.
import {TIME_RATES,timePlan} from './observation.js';
export const TICK_INTERVAL_MS=700;
const validTime=now=>Number.isFinite(now)&&now>=0;
export class SimulationClock{
 #running=false;#rate=1;#due=0;#last=0;#motionSince=null;#lastMotionWait=0;#waitSamples=new Float64Array(256);#waitIndex=0;#waitCount=0;
 get motionWaitReport(){const values=Array.from(this.#waitSamples.subarray(0,this.#waitCount)).sort((a,b)=>a-b);return values.length?{count:values.length,p95:values[Math.ceil(.95*values.length)-1],max:values.at(-1)}:null;}
 get running(){return this.#running;}get rate(){return this.#rate;}get motionWaitMs(){return this.#motionSince===null?0:this.#last-this.#motionSince;}get lastMotionWaitMs(){return this.#lastMotionWait;}
 setRate(rate){if(!TIME_RATES.includes(rate))throw Error('Invalid time rate');if(rate!==this.#rate){this.#motionSince=null;this.#lastMotionWait=0;}this.#rate=rate;}
 play(now){if(!validTime(now)||now<this.#last)throw Error('Invalid clock time');if(this.#running)return;this.#last=now;this.#due=now+TICK_INTERVAL_MS;this.#running=true;}
 pause(){this.#running=false;this.#motionSince=null;this.#lastMotionWait=0;}
 poll(now,{busy=false,hidden=false,settled=false}={}){
  if(hidden){this.pause();return null;}
  if(!validTime(now)||now<this.#last)return null;this.#last=now;
  if(!this.#running||busy||now<this.#due){this.#motionSince=null;return null;}
  const plan=timePlan(this.#rate,settled);if(!plan.ticks){if(this.#motionSince===null)this.#motionSince=now;return null;}
  this.#lastMotionWait=this.motionWaitMs;if(this.#rate===1){this.#waitSamples[this.#waitIndex]=this.#lastMotionWait;this.#waitIndex=(this.#waitIndex+1)%this.#waitSamples.length;this.#waitCount=Math.min(this.#waitCount+1,this.#waitSamples.length);}this.#motionSince=null;
  // No catch-up debt: one bounded native request, even after a long stall.
  this.#due=now+TICK_INTERVAL_MS;return plan;
 }
}
export class CommandGate{
 #busy=false;#closed=false;
 get busy(){return this.#busy;}get closed(){return this.#closed;}
 close(){this.#closed=true;}
 async run(task,changed=()=>{}){
  if(this.#closed)return {status:'closed'};if(this.#busy)return {status:'busy'};
  this.#busy=true;try{changed();if(this.#closed)return {status:'closed'};return {status:'ok',value:await task()};}
  finally{this.#busy=false;if(!this.#closed)changed();}
 }
}
// Snapshot only the client context, not native state or command admission.
export function commandContext(view,selected,{target=false,link=false}={}){
 return Object.freeze({worldId:view?.worldId??null,...(target?{targetKey:selected?.key??null}:{}),...(link?{linkAgentId:view?.psyche?.link?.agentId??null}:{})});
}
export function currentCommandContext(context,view,selected){
 if(context.worldId!==(view?.worldId??null))return false;
 if(Object.hasOwn(context,'targetKey')&&(context.targetKey===null||context.targetKey!==selected?.key||!view?.actors.some(a=>a.key===context.targetKey)))return false;
 return !Object.hasOwn(context,'linkAgentId')||context.linkAgentId===(view?.psyche?.link?.agentId??null);
}
// Only these pre-admission refusals are attested by the pinned DOMINIUM port.
// Untyped errors are NOT proof of a rollback (including worker failure/timeout).
function knownPreflightRefusal(method,args,error){
 if(method!=='command')return false;const kind=args[0]?.kind,message=error?.message;
 return kind==='walk'&&(message==='Movement unavailable'||typeof message==='string'&&message.startsWith('Movement refused: '))||kind==='item'&&['Manipulation unavailable','Manipulation refused: dependent child'].includes(message)||kind==='frontCancel'&&message==='Unknown active front';
}
export class SessionSlot{
 #current=null;#candidate=null;#closed=false;#inFlight=false;#diagnostics=null;#uncertain=false;
 get uncertain(){return this.#uncertain;}
 setDiagnostics(metrics){this.#diagnostics=metrics;}
 get ready(){return !this.#closed&&!!this.#current;}
 get closed(){return this.#closed;}
 async replace(open,prepare,apply){
  if(this.#closed||this.#candidate||this.#inFlight)throw Error('Session unavailable');
  const next=open(),old=this.#current;this.#candidate=next;
  try{
   const result=await prepare(next.host);
   if(this.#closed||this.#candidate!==next)throw Error('Session expired');
   // Commit only after native init/restore has succeeded. A projection failure is fatal:
   // it may already have changed the renderer, so do not pretend rollback succeeded.
   try{apply(result);}catch(e){this.close();throw e;}
   if(this.#closed||this.#candidate!==next)throw Error('Session expired');
   this.#current=next;this.#candidate=null;this.#uncertain=false;old?.close();return result;
  }catch(e){if(this.#candidate===next){this.#candidate=null;next.close();}throw e;}
 }
 async invoke(method,...args){
  const current=this.#current;if(!this.ready||this.#candidate||this.#inFlight||this.#uncertain)throw Error('Session unavailable');
  this.#inFlight=true;try{const start=this.#diagnostics?.mark();let result;try{result=await current.host[method](...args);}catch(e){if(!this.#closed&&!knownPreflightRefusal(method,args,e))this.#uncertain=true;throw e;}finally{this.#diagnostics?.elapsed('nativeRoundTrip',start);}
   if(this.#closed||current!==this.#current)throw Error('Session expired');return result;
  }finally{this.#inFlight=false;}
 }
 close(){if(this.#closed)return;this.#closed=true;const current=this.#current,candidate=this.#candidate;this.#current=null;this.#candidate=null;candidate?.close();current?.close();}
}

// Background observation is not a foreground lock. One explicit player order can
// wait for the already admitted native operation; no second order or auto tick can pass it.
export class ClientCommandLane{
 #gate;#background=null;#foreground=false;
 constructor(gate){this.#gate=gate;}
 get busy(){return this.#foreground||this.#gate.busy;}
 get uiBusy(){return this.#foreground||this.#gate.busy&&!this.#background;}
 async runBackground(fn){if(this.busy||this.#gate.closed)return {status:'busy'};const work=this.#gate.run(fn);this.#background=work;try{return await work;}finally{this.#background=null;}}
 async runForeground(fn,changed=()=>{},canRun=()=>true){
  if(this.#foreground||this.#gate.closed||this.#gate.busy&&!this.#background)return {status:'busy'};
  this.#foreground=true;try{changed();if(this.#background)await this.#background;if(this.#gate.closed||!canRun())return {status:'closed'};return await this.#gate.run(fn);}finally{this.#foreground=false;if(!this.#gate.closed)changed();}
 }
}
