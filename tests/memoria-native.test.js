import test from 'node:test';import assert from 'node:assert/strict';
import {CURRENT_WORLD_PROFILE} from '../web/js/release.js';
import {packSave,unpackSave} from '../web/js/save-library.js';
import {InterventionLog} from '../web/js/resonance-console.js';
import {SessionSlot} from '../web/js/tempus.js';
import {ZetaClient,createSessionProtocol} from '../../ZETA/src/sdk.js';
import {dependencies} from '../../Coupling/adapters/zeta/bootstrap.js';
import {DominiumSession} from '../../Coupling/src/dominium-session.js';
import {PsycheSession} from '../../Coupling/src/psyche-session.js';
import {CoupledObservation} from '../../Coupling/src/session.js';
import {DominiumInventory} from '../../Coupling/adapters/hydros/dominium-inventory.js';
import {checkDominiumRoute} from '../../Coupling/adapters/hydros/dominium-movement.js';
import {checkCorpusStride} from '../../Coupling/adapters/hydros/corpus-movement.js';
function open(prefix){const host=new DominiumSession(new PsycheSession(new CoupledObservation(new ZetaClient(createSessionProtocol(dependencies),{prefix}),{movement:checkDominiumRoute})),(v,s)=>new DominiumInventory(v,s),checkCorpusStride);return {host,close(){}};}
test('current profile: two native worlds, verified export, real receipt journal, restore and deterministic continuation',async()=>{
 const slot=new SessionSlot(),a=open('memoria-a'),b=open('memoria-b'),c=open('memoria-c'),log=new InterventionLog();let view;
 const accept=r=>{view=r.view;};const init=(host,id)=>host.init({worldId:id,seed:27,width:12,height:12,...CURRENT_WORLD_PROFILE});
 try{await slot.replace(()=>a,h=>init(h,'memoria-a'),accept);const target=view.actors[0].agentId;
 const r=await slot.invoke('command',{kind:'wave',spec:{version:2,components:[{id:'Ω02',amplitude:50,action:'rest'}],target:{mode:'individual',agentId:target,radius:0},duration:1,signal:'continuous',propagation:'direct',delay:0,period:1}});accept(r);assert.equal(log.record('wave',r),true);
 accept(await slot.invoke('step',2));const saved=await slot.invoke('save'),prior=structuredClone(view),envelope=await packSave(saved,log.rows());
 await slot.replace(()=>b,h=>init(h,'memoria-b'),accept);assert.equal(view.worldId,'memoria-b');assert.equal(view.tick,0);log.reset();const bSave=await slot.invoke('save');
 await assert.rejects(unpackSave({...envelope,digest:'0'.repeat(64)}),/checksum/);assert.deepEqual(await slot.invoke('save'),bSave);
 const data=await unpackSave(envelope);await slot.replace(()=>c,h=>h.restore(data.save),accept);log.restore(data.journal);assert.deepEqual(view,prior);assert.equal(log.rows()[0].cost,r.receipt.cost);assert.deepEqual(await slot.invoke('save'),saved);assert.deepEqual((await slot.invoke('step',1)).view,(await a.host.step(1)).view);
 }finally{slot.close();}
});
