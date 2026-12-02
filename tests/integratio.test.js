import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../web/vendor/three/build/three.module.js';
import {createNativeRenderFeed,createHumanNative,regionalObservation} from '../web/js/scene/human-native.js';
import {createNativeAnimalMorphology} from '../web/js/scene/animal-native.js';
import {RepresentationPopulation,animalMorphologyProjection} from '../../MORPHOS/src/index.js';
const row={id:'w:human:1',kind:'human',nativeId:1,species:'human',sex:'female',stage:'adult',growth:1,ageTicks:30,bornTick:0,parents:[],gestation:{active:false},physiology:{},inheritedMorphology:null,body:{position:null,positionFrame:null,action:'rest',activity:null,posture:null,manipulation:null,objectRefs:null,targetPosition:null,executionStatus:'unknown'}};
test('native 3D client consumes qualified delta, draws exact matrices at all LODs and avoids double growth',()=>{
 const pop=new RepresentationPopulation({worldId:'w',visualAlgorithm:2,animalVisualAlgorithm:2}),feed=createNativeRenderFeed(),view={schema:1,worldId:'w',tick:0,organisms:[row]},delta=pop.apply({view,delta:{schema:1,worldId:'w',tick:0,fromTick:null,created:[row],updated:[],removed:[]}});
 const game={worldId:'w',tick:0,actors:[{agentId:1}],representation:{version:1,worldId:'w',tick:0,delta}};feed.accept(game,true);
 const scene=new T.Scene(),root=new T.Group();scene.add(root);const renderer=createHumanNative(T,feed,scene),m=renderer.build(root,game.actors[0]);
 for(const lod of ['near','mid','far']){renderer.beginFrame();renderer.draw(m,{lod,size:.4});renderer.endFrame();assert.equal(m.model.scale.x,1);assert.ok(renderer.stats().instances>10);const expected=delta.upsert[0].geometry.frame.instances.find(x=>x.partId==='torso'),mesh=scene.children.find(o=>o.name==='MORPHOS:'+expected.meshKey.split(':')[0]+':'+lod);const matrix=new T.Matrix4();mesh.getMatrixAt(0,matrix);const want=new T.Matrix4().set(...expected.matrix);assert.ok(matrix.elements.every((v,i)=>Math.abs(v-want.elements[i])<1e-6));}
 assert.throws(()=>feed.accept({...game,tick:1}),/revision/);assert.equal(feed.get('human',1).id,row.id);
 renderer.remove(m);renderer.dispose();assert.equal(root.children.length,0);
});
test('NATURA client clones body geometry from original, preserves child anchors and releases only clones',()=>{
 const root=new T.Group(),body=new T.Group();body.name='body';root.add(body);const geometry=new T.BoxGeometry(.4,.4,.4),material=new T.MeshStandardMaterial({color:0x754328}),mesh=new T.Mesh(geometry,material);body.add(mesh);const head=new T.Group();head.name='head';head.position.set(0,.2,.3);body.add(head);const original=[...geometry.attributes.position.array],p=animalMorphologyProjection({species:'wolf',agentId:1,growth:1,sex:'female',gestationProgress:.3}),api=createNativeAnimalMorphology(T,root,p);assert.notEqual(mesh.geometry,geometry);assert.deepEqual([...geometry.attributes.position.array],original);const first=[...mesh.geometry.attributes.position.array];api.update(p);assert.deepEqual([...mesh.geometry.attributes.position.array],first);api.update(animalMorphologyProjection({species:'wolf',agentId:1,growth:.7,sex:'female',gestationProgress:.7}));assert.deepEqual(head.position.toArray(),[0,.2,.3]);api.dispose();assert.equal(mesh.geometry,geometry);assert.equal(mesh.material,material);geometry.dispose();material.dispose();
});

test('instancing grows capacity, transforms by root, hides stale instances, reuses geometry and retains per-instance colors',()=>{
 const pop=new RepresentationPopulation({worldId:'w',visualAlgorithm:2}),feed=createNativeRenderFeed(),rows=Array.from({length:80},(_,i)=>({...row,id:'w:human:'+(i+1),nativeId:i+1})),view={schema:1,worldId:'w',tick:0,organisms:rows},delta=pop.apply({view,delta:{schema:1,worldId:'w',tick:0,fromTick:null,created:rows,updated:[],removed:[]}}),actors=rows.map(r=>({agentId:r.nativeId}));feed.accept({worldId:'w',tick:0,actors,representation:{version:1,worldId:'w',tick:0,delta}},true);
 const scene=new T.Scene(),renderer=createHumanNative(T,feed,scene),models=actors.map((a,i)=>{const root=new T.Group();root.position.x=i*2;scene.add(root);return renderer.build(root,a);});
 renderer.beginFrame();for(const m of models)renderer.draw(m,{lod:'far'});renderer.endFrame();const stats=renderer.stats();assert.ok(stats.instances>1000);assert.ok(stats.batches<=3);assert.ok(stats.capacity>=stats.instances);const mesh=scene.children.find(x=>x.isInstancedMesh&&x.count>0),geom=mesh.geometry;assert.ok(mesh.instanceColor);const matrix=new T.Matrix4();mesh.getMatrixAt(mesh.count-1,matrix);assert.ok(matrix.elements[12]>100);
 renderer.beginFrame();renderer.draw(models[0],{lod:'far'});renderer.endFrame();assert.ok(renderer.stats().instances<40);assert.equal(mesh.geometry,geom);renderer.beginFrame();renderer.endFrame();assert.equal(renderer.stats().instances,0);assert.ok(scene.children.filter(x=>x.isInstancedMesh).every(x=>!x.visible&&x.count===0));for(const m of models)renderer.remove(m);renderer.dispose();assert.equal(scene.children.filter(x=>x.isInstancedMesh).length,0);
});

test('native animal deformation cache ignores growth and non-mammal gestation metadata',()=>{
 const root=new T.Group(),body=new T.Group();body.name='body';root.add(body);const geometry=new T.BoxGeometry(.2,.2,.2),material=new T.MeshStandardMaterial(),mesh=new T.Mesh(geometry,material);body.add(mesh);
 const p=animalMorphologyProjection({species:'bird',agentId:8,growth:.6,sex:'female',gestationProgress:.1}),api=createNativeAnimalMorphology(T,root,p),clone=mesh.geometry,mat=mesh.material;
 api.update(animalMorphologyProjection({species:'bird',agentId:8,growth:.8,sex:'female',gestationProgress:.9}));assert.equal(mesh.geometry,clone);assert.equal(mesh.material,mat);api.dispose();geometry.dispose();material.dispose();
});
test('regional observatory matches native IDs rather than anatomy ordering and distinguishes zero from unavailable',()=>{
 const p={geometry:{observation:{regions:[{id:'palmR',attachment:'handR',centerM:[0,0,0],extentM:[.1,.2,.3],envelopeBoxM3:.006,damagePpm:null}]}}};
 const a=regionalObservation(p,{regionIds:['head','palmR'],stocks:[100,0],rhythm:{phase:[22,0]}},'palmR');assert.equal(a.stockMicroReserve,0);assert.equal(a.phaseIndex,0);assert.equal(a.damagePpm,null);assert.equal(a.physicalGeometry,null);
 assert.equal(regionalObservation(p,{regionIds:['head'],stocks:[0]},'palmR').stockMicroReserve,null);assert.equal(regionalObservation(p,{regionIds:['palmR','palmR'],stocks:[1,2]},'palmR').stockMicroReserve,null);assert.equal(regionalObservation(p,null,'absent'),null);
});
