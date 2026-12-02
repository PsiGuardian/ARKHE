import test from 'node:test';
import assert from 'node:assert/strict';
import {SessionSlot,CommandGate,SimulationClock} from '../web/js/tempus.js';
import {CURRENT_WORLD_PROFILE} from '../web/js/release.js';
import {ZetaClient,createSessionProtocol} from '../../ZETA/src/sdk.js';
import {dependencies} from '../../Coupling/adapters/zeta/bootstrap.js';
import {DominiumSession} from '../../Coupling/src/dominium-session.js';
import {PsycheSession} from '../../Coupling/src/psyche-session.js';
import {CoupledObservation} from '../../Coupling/src/session.js';
import {DominiumInventory} from '../../Coupling/adapters/hydros/dominium-inventory.js';
import {checkDominiumRoute} from '../../Coupling/adapters/hydros/dominium-movement.js';
import {checkCorpusStride} from '../../Coupling/adapters/hydros/corpus-movement.js';
function open(prefix){const host=new DominiumSession(new PsycheSession(new CoupledObservation(new ZetaClient(createSessionProtocol(dependencies),{prefix}),{movement:checkDominiumRoute})),(v,s)=>new DominiumInventory(v,s),checkCorpusStride);return {host,closed:0,close(){this.closed++;}};}
test('TEMPUS with native SDK: pause, intervention, export, rejected restore and exact replay',async()=>{
 const clock=new SimulationClock(),gate=new CommandGate(),slot=new SessionSlot(),a=open('tempus-native-a'),b=open('tempus-native-b'),bad=open('tempus-native-bad');let view;
 const accept=r=>{view=r.view;};const run=async fn=>{const r=await gate.run(fn);assert.equal(r.status,'ok');return r.value;};
 try{
  await run(()=>slot.replace(()=>a,h=>h.init({worldId:'tempus-native',seed:27,width:12,height:12,...CURRENT_WORLD_PROFILE}),accept));
  clock.play(0);const plan=clock.poll(700,{settled:true});assert.equal(plan.ticks,1);
  const pending=run(async()=>{accept(await slot.invoke('step',plan.ticks));});clock.pause();assert.deepEqual(await gate.run(()=>assert.fail()),{status:'busy'});await pending;
  assert.equal(view.tick,1);assert.equal(clock.poll(10000,{settled:true}),null);
  const target=view.actors[0].agentId;await run(async()=>accept(await slot.invoke('command',{kind:'start',agentId:target,power:75})));assert.equal(view.tick,1);
  clock.setRate(8);clock.play(10000);const fast=clock.poll(10700);assert.deepEqual(fast,{ticks:8,snapshot:true});await run(async()=>accept(await slot.invoke('step',fast.ticks)));clock.pause();assert.equal(view.tick,9);
  const saved=await run(()=>slot.invoke('save')),prior=structuredClone(view);const altered=structuredClone(saved);altered.format='invalid';
  await assert.rejects(run(()=>slot.replace(()=>bad,h=>h.restore(altered),accept)));assert.equal(bad.closed,1);assert.equal(a.closed,0);assert.deepEqual(view,prior);assert.deepEqual(await run(()=>slot.invoke('save')),saved);
  await run(()=>slot.replace(()=>b,h=>h.restore(saved),accept));assert.equal(a.closed,1);assert.deepEqual(view,prior);assert.deepEqual(await run(()=>slot.invoke('save')),saved);
  const expected=(await a.host.step(1)).view;await run(async()=>accept(await slot.invoke('step',1)));assert.deepEqual(view,expected);assert.equal(view.tick,10);
 }finally{slot.close();}
});
