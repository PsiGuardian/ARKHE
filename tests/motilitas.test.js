import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from '../web/vendor/three/build/three.module.js';
import {advanceLocomotion,advanceLocomotionInto,setGaitScale,WALK_CYCLE_METERS,createVisualClock} from '../web/js/observation.js';
import {advanceAnimal,advanceAnimalInto} from '../web/js/scene/fauna.js';
import {shouldRetargetMotion,motionSummary} from '../web/js/performance.js';
import {riverX} from '../web/js/ecology/habitat.js';
import {SimulationClock} from '../web/js/tempus.js';
import {createHumanNative,createNativeRenderFeed} from '../web/js/scene/human-native.js';
import {RepresentationPopulation} from '../../MORPHOS/src/index.js';
import {ZetaClient,createSessionProtocol} from '../../ZETA/src/sdk.js';
import {dependencies} from '../../Coupling/adapters/zeta/bootstrap.js';
import {CoupledObservation} from '../../Coupling/src/session.js';
import {CURRENT_WORLD_PROFILE} from '../web/js/release.js';
const near=(x,y,e=1e-8)=>assert.ok(Math.abs(x-y)<=e,`${x} != ${y}`);
test('renderer-owned human state is reused and frozen native target is not changed',()=>{
 const m={x:0,z:0,walkMeters:0,size:.8,heading:0,moving:false},target=Object.freeze({x:1.23,z:-2.34});
 let prev={...m};for(let k=0;k<200;k++){const next=advanceLocomotion(prev,target,.016,1.55);assert.equal(advanceLocomotionInto(m,target,.016,1.55),m);assert.deepEqual(m,next);prev=next;}
 assert.equal(m.x,target.x);assert.equal(m.z,target.z);assert.equal(m.moving,false);
});
test('zero-time sample leaves arrived gait unchanged; next valid sample stops',()=>{
 const m={x:1,z:2,heading:1,walkMeters:.2,moving:true};const prev={...m};advanceLocomotionInto(m,{x:1,z:2},0);assert.deepEqual(m,prev);advanceLocomotionInto(m,{x:1,z:2},.01);assert.equal(m.moving,false);
});
test('MORPHOS gait scale preserves normalized phase through growth and mode switches',()=>{
 const m={x:0,z:0,size:.81,walkMeters:.3};const phase=m.walkMeters/(WALK_CYCLE_METERS*m.size);setGaitScale(m,1.06);near(m.walkMeters/(WALK_CYCLE_METERS*1.06),phase);setGaitScale(m,.65);near(m.walkMeters/(WALK_CYCLE_METERS*.65),phase);advanceLocomotionInto(m,{x:1,z:0},.1,1.55);near(m.walkMeters,(phase*WALK_CYCLE_METERS*.65+.155)%(WALK_CYCLE_METERS*.65));assert.throws(()=>setGaitScale(m,0));
});
test('metadata-only receipts preserve an active accelerated segment; target changes replan presentation',()=>{
 const m={actor:{x:1,y:0,z:2,action:'rest'},motionSnapshot:true};assert.equal(shouldRetargetMotion(m,{...m.actor,action:'talk'},.5),false);assert.equal(shouldRetargetMotion(m,{...m.actor,x:2},.5),true);assert.equal(shouldRetargetMotion(m,{...m.actor,y:1},.5,true),true);assert.equal(shouldRetargetMotion(m,m.actor,0),true);assert.equal(shouldRetargetMotion({...m,motionSnapshot:false},m.actor,.5),true);
});
test('fish curved display path respects horizontal displacement budget and meters follow actual samples',()=>{
 const a=Object.freeze({species:'fish',locomotionMedium:'water',growth:1,speed:1.8,natura:{},x:riverX(25)+.6,z:25,y:-.48});const m={x:riverX(-25)-.2,z:-25,y:-.48,heading:0,meters:0};let distance=0;
 for(let k=0;k<400;k++){const {x,z}=m;assert.equal(advanceAnimalInto(m,a,.1),m);const d=Math.hypot(m.x-x,m.z-z);assert.ok(d<=.18+1e-8);distance+=d;assert.ok(Math.abs(m.x-riverX(m.z))<=.601);}
 assert.deepEqual([m.x,m.y,m.z],[a.x,a.y,a.z]);near(m.meters,distance);assert.equal(m.moving,false);
});
test('fauna zero-time receipt cannot move the body, even vertically',()=>{
 const a=Object.freeze({species:'bird',medium:'air',growth:1,speed:2,x:0,y:2,z:0}),m={x:0,y:1,z:0,meters:0,heading:.3,moving:true};const prev={...m};assert.deepEqual(advanceAnimal(m,a,0),prev);assert.equal(advanceAnimalInto(m,a,.1),m);near(m.y,1.2);near(m.meters,.2);near(m.heading,.3);
});
test('settled diagnostics report every actor and separate horizontal and 3D lag',()=>{
 const models=[{x:0,y:1,z:0,actor:{x:3,y:5,z:4}},{x:1,y:0,z:1,actor:{x:1,y:0,z:1}}];assert.deepEqual(motionSummary(models),{count:2,pending:1,maxLagM:5});near(motionSummary(models,true).maxLagM,Math.sqrt(41));assert.deepEqual(motionSummary([]),{count:0,pending:0,maxLagM:0});
});
test('normal tick waits measured separately from native busy and no extra ticks accumulate',()=>{
 const c=new SimulationClock();c.play(0);assert.equal(c.poll(700),null);assert.equal(c.poll(900),null);assert.equal(c.motionWaitMs,200);assert.equal(c.poll(1000,{settled:true,busy:true}),null);assert.equal(c.motionWaitMs,0);assert.equal(c.poll(1200),null);assert.deepEqual(c.poll(1500,{settled:true}),{ticks:1,snapshot:false});assert.equal(c.lastMotionWaitMs,300);assert.equal(c.motionWaitMs,0);assert.equal(c.poll(1501,{settled:true}),null);c.setRate(8);assert.deepEqual(c.poll(2200),{ticks:8,snapshot:true});assert.equal(c.lastMotionWaitMs,0);c.pause();assert.equal(c.motionWaitMs,0);
});
test('pose time advances only by visual dt; raw RAF continues to feed frame metrics',()=>{
 const source=readFileSync(new URL('../web/js/scene/oculus.js',import.meta.url),'utf8');assert.match(source,/poseTime\+=dt;fauna\.draw\(poseTime,dt/);assert.match(source,/phase:poseTime/);assert.match(source,/metrics\.sample\(now,/);let clock=createVisualClock(),time=0;for(const t of [10,26,42])time+=clock(t).dt;clock=createVisualClock();time+=clock(300000).dt;near(time,.032);
});
const row=i=>({id:'m:human:'+i,kind:'human',nativeId:i,species:'human',sex:i%2?'female':'male',stage:'adult',growth:1,ageTicks:30,bornTick:0,parents:[],gestation:{active:false},physiology:{},inheritedMorphology:null,body:{position:null,positionFrame:null,action:'rest',activity:null,posture:null,manipulation:null,objectRefs:null,targetPosition:null,executionStatus:'unknown'}});
test('native color buffer is reused on stable ordering and refreshed after changed instance ordering',()=>{
 const rows=[row(1),row(2)],view={schema:1,worldId:'m',tick:0,organisms:rows},pop=new RepresentationPopulation({worldId:'m',visualAlgorithm:2}),delta=pop.apply({view,delta:{schema:1,worldId:'m',tick:0,fromTick:null,created:rows,updated:[],removed:[]}}),actors=rows.map(r=>({agentId:r.nativeId})),feed=createNativeRenderFeed();feed.accept({worldId:'m',tick:0,actors,representation:{version:1,worldId:'m',tick:0,delta}},true);
 const scene=new T.Scene(),api=createHumanNative(T,feed,scene),models=actors.map(a=>{const r=new T.Group();scene.add(r);return api.build(r,a);});const draw=order=>{api.beginFrame();for(const m of order)api.draw(m,{lod:'near'});api.endFrame();};
 draw(models);const batches=scene.children.filter(m=>m.isInstancedMesh&&m.count),before=batches.map(m=>({data:Array.from(m.instanceColor.array.slice(0,m.count*3)),version:m.instanceColor.version,count:m.count}));draw(models);batches.forEach((m,i)=>{assert.equal(m.instanceColor.version,before[i].version);assert.deepEqual(Array.from(m.instanceColor.array.slice(0,m.count*3)),before[i].data);});draw([...models].reverse());assert.ok(batches.some((m,i)=>m.instanceColor.version>before[i].version));draw(models);batches.forEach((m,i)=>assert.deepEqual(Array.from(m.instanceColor.array.slice(0,m.count*3)),before[i].data));models.forEach(m=>api.remove(m));api.dispose();
});
test('real pinned native session retains exact checkpoint during visual sampling at fixed population',async()=>{
 const host=new CoupledObservation(new ZetaClient(createSessionProtocol(dependencies),{prefix:'motilitas'}));let r=await host.init({worldId:'motilitas-native',seed:27,width:12,height:12,...CURRENT_WORLD_PROFILE});const initial=r.view; r=await host.step(3);const view=r.view,before=await host.save(),humans=view.actors.map(a=>{const prev=initial.actors.find(x=>x.key===a.key)??a;return {x:prev.x,z:prev.z,size:a.vita?.growth??1,walkMeters:0,actor:a};}),animals=(view.fauna?.animals??[]).map(a=>{const prev=initial.fauna.animals.find(x=>x.key===a.key)??a;return {x:prev.x,y:prev.y,z:prev.z,heading:0,meters:0,actor:a};});const original=structuredClone(view);assert.ok(humans.length>0&&animals.length>0);
 for(let i=0;i<200;i++){for(const m of humans)advanceLocomotionInto(m,m.actor,.016);for(const m of animals)advanceAnimalInto(m,m.actor,.016);}
 assert.equal(humans.length,view.actors.length);assert.equal(animals.length,view.fauna.animals.length);assert.deepEqual(view,original);assert.deepEqual(await host.save(),before);
});
