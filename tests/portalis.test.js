import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parsePortalSeed} from '../web/js/imperium.js';
import {SessionSlot} from '../web/js/tempus.js';
import {CURRENT_WORLD_PROFILE} from '../web/js/release.js';
import {packSave,unpackSave,checkpointInfo,saveReturnCheckpoint} from '../web/js/save-library.js';
import {ZetaClient,createSessionProtocol} from '../../ZETA/src/sdk.js';
import {dependencies} from '../../Coupling/adapters/zeta/bootstrap.js';
import {DominiumSession} from '../../Coupling/src/dominium-session.js';
import {PsycheSession} from '../../Coupling/src/psyche-session.js';
import {CoupledObservation} from '../../Coupling/src/session.js';
import {DominiumInventory} from '../../Coupling/adapters/hydros/dominium-inventory.js';
import {checkDominiumRoute} from '../../Coupling/adapters/hydros/dominium-movement.js';
import {checkCorpusStride} from '../../Coupling/adapters/hydros/corpus-movement.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('PORTALIS accepts exactly integer seeds within the native uint32 domain',()=>{
 for(const [text,seed] of [['0',0],['27',27],[' 00042 ',42],['4294967295',4294967295]])assert.equal(parsePortalSeed(text),seed);
 for(const text of ['', ' ', '-1','+1','1e2','1.0','4294967296','00000000001','0x10','１２',null,27,Infinity])assert.throws(()=>parsePortalSeed(text),/seed/);
});
test('entry UI has no native authority, mandatory tutorial or automatic launch',()=>{
 const html=read('web/index.html'),js=read('web/js/main.js'),ui=read('web/js/imperium.js');
 assert.match(html,/<section id="portal" hidden/);assert.match(html,/<details id="portalGuide">/);assert.match(html,/id="portalNew"[^>]*disabled/);
 const boot=js.slice(js.indexOf('async function init(){try{'));assert.match(boot,/Mixed Workspace release/);assert.match(boot,/await initLibrary\(\);portal.setReady\(\)/);assert.doesNotMatch(boot,/newSession\(|preparePortalScene\(|restoreSession\(|\.step\(/);
 assert.match(js,/if\(intent.kind==='new'\)await newSession\(intent.seed\);else await restoreSession/);assert.match(js,/host\.init\(\{worldId:'arkhe-'\+crypto.randomUUID\(\),seed,width:12,height:12,\.\.\.CURRENT_WORLD_PROFILE\}\)/);
 assert.match(ui,/await enter\(Object.freeze\(intent\)\);closed=true;root.hidden=true/);assert.doesNotMatch(ui,/host\.(init|restore|step|command)|new Worker|indexedDB/);
});
test('entry labels are complete and symmetrical in FR and EN',()=>{const html=read('web/index.html'),keys=[...html.slice(html.indexOf('<section id="portal"'),html.indexOf('<main id="game">')).matchAll(/data-i="([^"]+)"/g)].map(m=>m[1]);const fr=JSON.parse(read('web/locales/fr.json')),en=JSON.parse(read('web/locales/en.json'));for(const k of keys)assert.ok(fr[k]&&en[k],k);assert.deepEqual(Object.keys(fr).filter(k=>k.startsWith('portal')).sort(),Object.keys(en).filter(k=>k.startsWith('portal')).sort());});
function open(prefix){const host=new DominiumSession(new PsycheSession(new CoupledObservation(new ZetaClient(createSessionProtocol(dependencies),{prefix}),{movement:checkDominiumRoute})),(v,s)=>new DominiumInventory(v,s),checkCorpusStride);return {host,closed:0,close(){this.closed++;}};}
test('native entry: explicit new worlds with boundary seeds and verified restoration, no implicit tick',async()=>{
 const slot=new SessionSlot(),first=open('portalis-first'),second=open('portalis-second'),restore=open('portalis-restore');let view;const accept=r=>{view=r.view;};const start=(connection,worldId,text)=>slot.replace(()=>connection,h=>h.init({worldId,seed:parsePortalSeed(text),width:12,height:12,...CURRENT_WORLD_PROFILE}),accept);
 try{assert.equal(slot.ready,false);await start(first,'portalis-a','0');assert.equal(view.tick,0);assert.equal(view.worldId,'portalis-a');assert.ok(view.actors.length>0);const initial=await slot.invoke('save');assert.equal(initial.psyche.zetaCheckpoint.engine.config.seed,0);
 const prior=(await slot.invoke('step',2)).view,saved=await slot.invoke('save'),envelope=await packSave(saved);await start(second,'portalis-b','4294967295');assert.equal(view.tick,0);assert.equal(view.worldId,'portalis-b');assert.equal(first.closed,1);const b=await slot.invoke('save');assert.equal(b.psyche.zetaCheckpoint.engine.config.seed,4294967295);
 await assert.rejects(unpackSave({...envelope,digest:'0'.repeat(64)}),/checksum/);assert.deepEqual(await slot.invoke('save'),b);
 const data=await unpackSave(envelope);assert.equal(checkpointInfo(data.save).worldId,'portalis-a');await slot.replace(()=>restore,h=>h.restore(data.save),accept);assert.equal(second.closed,1);assert.deepEqual(view,prior);assert.deepEqual(await slot.invoke('save'),saved);
 }finally{slot.close();}
});

test('native REDITUS keeps a confirmed world until the next admission, then restores its exact checkpoint',async()=>{
 const slot=new SessionSlot(),first=open('reditus-first'),refused=open('reditus-refused'),second=open('reditus-second'),restored=open('reditus-restored');let view;const accept=r=>{view=r.view;};const start=(connection,worldId,seed)=>slot.replace(()=>connection,h=>h.init({worldId,seed,width:12,height:12,...CURRENT_WORLD_PROFILE}),accept);
 const points=new Map(),library={async put(id,name,s,j,options){assert.deepEqual(options,{exclusive:true});assert.ok(!points.has(id));points.set(id,await packSave(s,j));return id;},async get(id){return unpackSave(points.get(id));}};
 try{await start(first,'reditus-a',27);const prior=(await slot.invoke('step',2)).view;view=prior;const checkpoint=await slot.invoke('save');await saveReturnCheckpoint(library,'return-a','Valley',checkpoint,[]);
 await assert.rejects(slot.replace(()=>refused,h=>h.restore({}),accept));assert.equal(first.closed,0);assert.equal(refused.closed,1);assert.deepEqual(view,prior);assert.deepEqual(await slot.invoke('save'),checkpoint);
 await start(second,'reditus-b',42);assert.equal(first.closed,1);assert.equal(view.tick,0);assert.equal(view.worldId,'reditus-b');const saved=await library.get('return-a');await slot.replace(()=>restored,h=>h.restore(saved.save),accept);assert.equal(second.closed,1);assert.deepEqual(view,prior);assert.deepEqual(await slot.invoke('save'),checkpoint);
 }finally{slot.close();}
});
