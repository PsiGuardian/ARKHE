import test from 'node:test';
import assert from 'node:assert/strict';
import {ZetaClient,createSessionProtocol} from '../../ZETA/src/sdk.js';
import {dependencies} from '../../Coupling/adapters/zeta/bootstrap.js';
import {DominiumSession} from '../../Coupling/src/dominium-session.js';
import {PsycheSession} from '../../Coupling/src/psyche-session.js';
import {CoupledObservation} from '../../Coupling/src/session.js';
import {DominiumInventory} from '../../Coupling/adapters/hydros/dominium-inventory.js';
import {checkDominiumRoute} from '../../Coupling/adapters/hydros/dominium-movement.js';
import {checkCorpusStride} from '../../Coupling/adapters/hydros/corpus-movement.js';
import {establishedLink,linkPresentation,exitAfterLoss} from '../web/js/dominium-console.js';
const make=prefix=>new DominiumSession(new PsycheSession(new CoupledObservation(new ZetaClient(createSessionProtocol(dependencies),{prefix}),{movement:checkDominiumRoute})),(v,s)=>new DominiumInventory(v,s),checkCorpusStride);
test('native link presentation, admitted stride, refused order, release and exact replay',async()=>{
 const h=make('dom-ui'),get=r=>r.view.actors.find(a=>a.agentId===2);let r=await h.init({worldId:'dom-console',seed:27});const initial=await h.save();assert.equal(establishedLink(r.view,get(r)),false);await assert.rejects(h.command({kind:'walk',direction:'east'}),/Movement unavailable/);assert.deepEqual(await h.save(),initial);
 r=await h.command({kind:'start',agentId:2,power:100});for(let i=0;i<35&&!establishedLink(r.view,get(r));i++){r=await h.step();assert.ok(r.view.psyche.link);if(r.view.psyche.link.phase==='fragmentation')r=await h.command({kind:'tune',power:100,mode:'reconstruct'});}
 assert.equal(establishedLink(r.view,get(r)),true);const linked=await h.save();assert.equal(linkPresentation(r.view,get(r)).progress,r.view.psyche.link.progress);assert.deepEqual(await h.save(),linked);
 r=await h.command({kind:'walk',direction:'east'});assert.equal(r.receipt.accepted,true);const before=await h.save();await assert.rejects(h.command({kind:'walk',direction:'invalid'}),/Movement refused/);assert.deepEqual(await h.save(),before);
 r=await h.command({kind:'release'});assert.equal(exitAfterLoss(r.view,get(r),true),'follow');assert.equal(linkPresentation(r.view,get(r)).end.type,'release');const released=await h.save();await assert.rejects(h.command({kind:'walk',direction:'east'}),/Movement unavailable/);assert.deepEqual(await h.save(),released);const replay=make('dom-ui-replay');assert.deepEqual((await replay.restore(released)).view,r.view);assert.deepEqual(await replay.save(),released);
});
