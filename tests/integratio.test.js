import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../web/vendor/three/build/three.module.js';
import {createNativeRenderFeed,createHumanNative} from '../web/js/scene/human-native.js';
import {createNativeAnimalMorphology} from '../web/js/scene/animal-native.js';
import {RepresentationPopulation,animalMorphologyProjection} from '../../MORPHOS/src/index.js';
const row={id:'w:human:1',kind:'human',nativeId:1,species:'human',sex:'female',stage:'adult',growth:1,ageTicks:30,bornTick:0,parents:[],gestation:{active:false},physiology:{},inheritedMorphology:null,body:{position:null,positionFrame:null,action:'rest',activity:null,posture:null,manipulation:null,objectRefs:null,targetPosition:null,executionStatus:'unknown'}};
test('native 3D client consumes qualified delta, draws exact matrices at all LODs and avoids double growth',()=>{
 const pop=new RepresentationPopulation({worldId:'w',visualAlgorithm:2,animalVisualAlgorithm:2}),feed=createNativeRenderFeed(),view={schema:1,worldId:'w',tick:0,organisms:[row]},delta=pop.apply({view,delta:{schema:1,worldId:'w',tick:0,fromTick:null,created:[row],updated:[],removed:[]}});
 const game={worldId:'w',tick:0,actors:[{agentId:1}],representation:{version:1,worldId:'w',tick:0,delta}};feed.accept(game,true);
 const renderer=createHumanNative(T,feed),root=new T.Group(),m=renderer.build(root,game.actors[0]);
 for(const lod of ['near','mid','far']){renderer.draw(m,{lod,size:.4});assert.equal(m.model.scale.x,1);assert.ok(m.parts.size>10);assert.ok([...m.parts.values()].every(o=>o.isMesh&&o.matrix.elements.every(Number.isFinite)));const expected=delta.upsert[0].geometry.frame.instances.find(x=>x.partId==='torso');const matrix=new T.Matrix4().set(...expected.matrix);assert.ok(m.parts.get('torso').matrix.equals(matrix));}
 assert.throws(()=>feed.accept({...game,tick:1}),/revision/);assert.equal(feed.get('human',1).id,row.id);
 renderer.remove(m);renderer.dispose();assert.equal(root.children.length,0);
});
test('NATURA client clones body geometry from original, preserves child anchors and releases only clones',()=>{
 const root=new T.Group(),body=new T.Group();body.name='body';root.add(body);const geometry=new T.BoxGeometry(.4,.4,.4),material=new T.MeshStandardMaterial({color:0x754328}),mesh=new T.Mesh(geometry,material);body.add(mesh);const head=new T.Group();head.name='head';head.position.set(0,.2,.3);body.add(head);const original=[...geometry.attributes.position.array],p=animalMorphologyProjection({species:'wolf',agentId:1,growth:1,sex:'female',gestationProgress:.3}),api=createNativeAnimalMorphology(T,root,p);assert.notEqual(mesh.geometry,geometry);assert.deepEqual([...geometry.attributes.position.array],original);const first=[...mesh.geometry.attributes.position.array];api.update(p);assert.deepEqual([...mesh.geometry.attributes.position.array],first);api.update(animalMorphologyProjection({species:'wolf',agentId:1,growth:.7,sex:'female',gestationProgress:.7}));assert.deepEqual(head.position.toArray(),[0,.2,.3]);api.dispose();assert.equal(mesh.geometry,geometry);assert.equal(mesh.material,material);geometry.dispose();material.dispose();
});
