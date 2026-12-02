// Presentation only. No sound is emitted by the physical world and no engine state is changed.
export function createSubjectiveAudio(createContext=()=>{const C=globalThis.AudioContext??globalThis.webkitAudioContext;if(!C)throw Error('Web Audio unavailable');return new C();}){
 let context=null,enabled=false,last=null,note=null;
 function silence(){if(note){const n=note;note=null;try{n.osc.stop();}catch{}n.gain.disconnect();}}
 return {
  get enabled(){return enabled;},
  async enable(){context??=createContext();await context.resume();if(context.state!=='running')throw Error('Audio context not running');enabled=true;},
  disable(){enabled=false;silence();last=null;},
  update(stimulus,subject,tick,pan=0){
   if(!enabled||!stimulus||stimulus.kind!=='auditory'||stimulus.source!=='fictional-wave'||!Number.isFinite(stimulus.strength)||stimulus.strength<=0||stimulus.strength>1){silence();return;}
   if(context.state!=='running')return;
   const id=JSON.stringify([subject,tick]);if(id===last)return;last=id;silence();
   const osc=context.createOscillator(),gain=context.createGain(),panner=context.createStereoPanner?.(),now=context.currentTime;
   osc.type='sine';osc.frequency.setValueAtTime(420+180*stimulus.strength,now);
   gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.035*stimulus.strength,now+.03);gain.gain.linearRampToValueAtTime(0,now+.22);
   osc.connect(gain);if(panner){panner.pan.value=Math.max(-1,Math.min(1,Number.isFinite(pan)?pan:0));gain.connect(panner);panner.connect(context.destination);}else gain.connect(context.destination);
   const n={osc,gain};note=n;osc.onended=()=>{if(note===n)note=null;osc.disconnect();gain.disconnect();panner?.disconnect();};osc.start(now);osc.stop(now+.23);
  },
  dispose(){this.disable();if(context)context.close().catch(()=>{});}
 };
}
