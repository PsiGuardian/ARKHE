import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {portalPreferences,loadPortalPreferences,storePortalPreferences,latestPortalPoint} from '../web/js/imperium.js';
import {saveReturnCheckpoint,packSave,unpackSave,saveRecord,planWrite} from '../web/js/save-library.js';
import {SessionSlot} from '../web/js/tempus.js';
const save=JSON.parse(readFileSync(new URL('../../Coupling/tests/fixtures/w13c/arkhe-corpus-45.json',import.meta.url)));
const journal=[{kind:'waveCancel',tick:42,id:'e1'}];
test('preferences store only admitted presentation settings and tolerate invalid storage',()=>{
 let stored=null;const storage={getItem:()=>stored,setItem:(key,value)=>{stored=value;}};
 assert.deepEqual(loadPortalPreferences(storage),{language:'fr',quality:'medium'});
 assert.equal(storePortalPreferences(storage,{language:'en',quality:'low',seed:42}),true);
 assert.deepEqual(JSON.parse(stored),{language:'en',quality:'low'});assert.deepEqual(loadPortalPreferences(storage),{language:'en',quality:'low'});
 stored='{';assert.deepEqual(loadPortalPreferences(storage),portalPreferences(null));assert.deepEqual(portalPreferences({language:'es',quality:'ultra'}),portalPreferences(null));
 assert.equal(storePortalPreferences({setItem(){throw Error('quota');}},{}),false);assert.deepEqual(loadPortalPreferences(null),portalPreferences(null));
});
test('latest checkpoint is selected by confirmed storage metadata, with deterministic tie breaking',()=>{
 const p=(id,updatedAt)=>({id,updatedAt});const groups=[{points:[p('b',10),p('z',1)]},{points:[p('a',10),p('c',9)]}];
 assert.equal(latestPortalPoint(groups).id,'a');assert.equal(latestPortalPoint([]),null);assert.equal(groups[0].points[0].id,'b');
});
test('return requires a distinct named checkpoint, read back with intact native state and journal',async()=>{
 const records=new Map();const library={async put(id,name,s,j,options){assert.deepEqual(options,{exclusive:true});if(records.has(id))throw Error('Checkpoint already exists');records.set(id,await packSave(s,j));return id;},async get(id){return unpackSave(records.get(id));}};
 assert.equal(await saveReturnCheckpoint(library,'return-1','Valley',save,journal),'return-1');assert.deepEqual(await library.get('return-1'),{save,journal});
 await assert.rejects(saveReturnCheckpoint(library,'return-1','Valley',save,journal),/already exists/);const row=await saveRecord('return-1','Valley',save,journal);assert.throws(()=>planWrite([row],row,{exclusive:true}),/already exists/);
 await assert.rejects(saveReturnCheckpoint(library,'auto','Valley',save,journal),/named/);
 await assert.rejects(saveReturnCheckpoint({put:async()=>{throw Error('quota');}},'return-2','Valley',save,journal),/quota/);
 await assert.rejects(saveReturnCheckpoint({...library,get:async()=>({save,journal:[]})},'return-2','Valley',save,journal),/mismatch/);assert.ok(records.has('return-1'));
});
test('paused session remains intact after rejected world replacement; successful admission replaces only once',async()=>{
 const slot=new SessionSlot(),old={host:{save:async()=>save},closed:0,close(){this.closed++;}},next={host:{},closed:0,close(){this.closed++;}};
 await slot.replace(()=>old,async()=>({}),()=>{});await assert.rejects(slot.replace(()=>next,async()=>{throw Error('refused');},()=>assert.fail()),/refused/);
 assert.equal(old.closed,0);assert.equal(next.closed,1);assert.deepEqual(await slot.invoke('save'),save);
 const admitted={host:{save:async()=>save},closed:0,close(){this.closed++;}};await slot.replace(()=>admitted,async()=>({}),()=>{});assert.equal(old.closed,1);slot.close();assert.equal(admitted.closed,1);
});
