import test from 'node:test';
import assert from 'node:assert/strict';
import {SessionSlot,CommandGate,ClientCommandLane,commandContext,currentCommandContext} from '../web/js/tempus.js';
const actor={key:'h1',agentId:1},other={key:'h2',agentId:2};
const view={worldId:'world-a',actors:[actor,other],psyche:{link:{agentId:1}}};
const connection=host=>({host,closed:0,close(){this.closed++;}});
const install=(slot,c)=>slot.replace(()=>c,async()=>({}),()=>{});
test('captured context rejects a disappeared target, changed selection, link or world',()=>{
 const c=commandContext(view,actor,{target:true,link:true});
 assert.ok(currentCommandContext(c,view,actor));
 assert.equal(currentCommandContext(c,{...view,actors:[other]},actor),false);
 assert.equal(currentCommandContext(c,view,other),false);
 assert.equal(currentCommandContext(c,{...view,worldId:'world-b'},actor),false);
 assert.equal(currentCommandContext(c,{...view,psyche:{link:{agentId:2}}},actor),false);
 assert.equal(currentCommandContext(commandContext(view,null,{target:true}),view,null),false);
 assert.ok(currentCommandContext(commandContext(view,null),view,other));
});
test('a queued player action is not retargeted after a background tick',async()=>{
 const lane=new ClientCommandLane(new CommandGate());let next=view,release;
 const bg=lane.runBackground(()=>new Promise(r=>{release=r;}));const c=commandContext(view,actor,{target:true,link:true});
 const action=lane.runForeground(()=>assert.fail('stale action dispatched'),()=>{},()=>currentCommandContext(c,next,actor));
 next={...view,actors:[other]};release();await bg;assert.deepEqual(await action,{status:'closed'});assert.equal(lane.busy,false);
});
test('an untyped native error freezes requests and saves until a verified replacement',async()=>{
 const slot=new SessionSlot();let calls=0;
 const first=connection({command:async()=>{calls++;throw Error('Worker timeout: outcome unknown; inspect state before retry');},save:async()=>assert.fail('uncertain save'),step:async()=>assert.fail('retry')});await install(slot,first);
 await assert.rejects(slot.invoke('command',{kind:'wave'}),/outcome unknown/);assert.equal(slot.uncertain,true);assert.equal(slot.ready,true);
 await assert.rejects(slot.invoke('step',1),/unavailable/);await assert.rejects(slot.invoke('save'),/unavailable/);assert.equal(calls,1);
 const bad=connection({});await assert.rejects(slot.replace(()=>bad,async()=>{throw Error('bad checkpoint');},()=>assert.fail()),/bad checkpoint/);assert.equal(slot.uncertain,true);assert.equal(first.closed,0);assert.equal(bad.closed,1);
 const good=connection({save:async()=>42});await install(slot,good);assert.equal(slot.uncertain,false);assert.equal(first.closed,1);assert.equal(await slot.invoke('save'),42);slot.close();
});
test('pinned preflight movement refusal allows a later explicit request, without automatic retry',async()=>{
 const slot=new SessionSlot();let calls=0;await install(slot,connection({command:async()=>{calls++;throw Error('Movement refused: dependent child');},save:async()=>7}));
 await assert.rejects(slot.invoke('command',{kind:'walk',direction:'east'}),/Movement refused/);assert.equal(slot.uncertain,false);assert.equal(calls,1);assert.equal(await slot.invoke('save'),7);slot.close();
});
test('a refusal-looking error on another method is not a confirmed refusal',async()=>{
 const slot=new SessionSlot();await install(slot,connection({step:async()=>{throw Error('Movement refused: dependent child');}}));await assert.rejects(slot.invoke('step',1),/Movement refused/);assert.ok(slot.uncertain);slot.close();
});
