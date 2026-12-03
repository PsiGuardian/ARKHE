// CPU-only renderer fixture, not a population simulation or a GPU/FPS benchmark.
// Optional comparison: node tests/motilitas-benchmark.mjs ../ARKHE-base
import {resolve} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {performance} from 'node:perf_hooks';
import * as T from '../web/vendor/three/build/three.module.js';
import {RepresentationPopulation} from '../../MORPHOS/src/index.js';
const current=fileURLToPath(new URL('../',import.meta.url));
const paths=process.argv[2]?[['reference',resolve(process.argv[2])],['candidate',current]]:[['candidate',current]];
const implementations=[];for(const [name,path] of paths){const load=p=>import(pathToFileURL(resolve(path,'web/js',p)).href);implementations.push({name,human:await load('scene/human-native.js'),motion:await load('observation.js'),fauna:await load('scene/fauna.js')});}
const row=i=>({id:'bench:human:'+i,kind:'human',nativeId:i,species:'human',sex:i%2?'female':'male',stage:'adult',growth:1,ageTicks:30,bornTick:0,parents:[],gestation:{active:false},physiology:{},inheritedMorphology:null,body:{position:null,positionFrame:null,action:'rest',activity:null,posture:null,manipulation:null,objectRefs:null,targetPosition:null,executionStatus:'unknown'}});
const quantile=(a,p)=>[...a].sort((a,b)=>a-b)[Math.ceil(a.length*p)-1];
function fixture(impl,n){
 const rows=Array.from({length:n},(_,i)=>row(i+1)),view={schema:1,worldId:'bench',tick:0,organisms:rows},pop=new RepresentationPopulation({worldId:'bench',visualAlgorithm:2}),delta=pop.apply({view,delta:{schema:1,worldId:'bench',tick:0,fromTick:null,created:rows,updated:[],removed:[]}}),actors=rows.map(r=>({agentId:r.nativeId})),feed=impl.human.createNativeRenderFeed();feed.accept({worldId:'bench',tick:0,actors,representation:{version:1,worldId:'bench',tick:0,delta}},true);
 const scene=new T.Scene(),api=impl.human.createHumanNative(T,feed,scene),models=actors.map(a=>{const r=new T.Group();r.position.x=a.agentId*2;scene.add(r);return api.build(r,a);});
 return {frame(i){api.beginFrame();for(let j=0;j<n;j++)api.draw(models[j],{lod:'near',moving:j%2===0,distance:i*.023,phase:i/60});api.endFrame();},stats:()=>api.stats(),dispose(){models.forEach(m=>api.remove(m));api.dispose();}};
}
function motionFixture(impl,n){const humans=Array.from({length:n},(_,i)=>({x:i,z:0,size:1,walkMeters:0})),animals=Array.from({length:n},(_,i)=>({x:i,y:1,z:0,heading:0,meters:0}));const hs=humans.map(m=>Object.freeze({x:m.x,z:1000})),as=animals.map(m=>Object.freeze({species:'bird',medium:'air',growth:1,speed:2,x:m.x,y:3,z:1000}));const human=impl.motion.advanceLocomotionInto??((m,a,dt)=>Object.assign(m,impl.motion.advanceLocomotion(m,a,dt))),animal=impl.fauna.advanceAnimalInto??((m,a,dt)=>Object.assign(m,impl.fauna.advanceAnimal(m,a,dt)));return ()=>{for(let i=0;i<n;i++){human(humans[i],hs[i],.016);animal(animals[i],as[i],.016);}};}
console.log(JSON.stringify({node:process.version,platform:process.platform,arch:process.arch,fixture:'all humans visible near LOD, half moving, same native geometry; motion-only sample separate (n humans+n birds); no WebGL'}));
for(const n of [24,64,128]){const data=implementations.map(impl=>({impl,renderer:fixture(impl,n),motion:motionFixture(impl,n),frames:[],motions:[]}));for(const d of data){for(let i=0;i<60;i++)d.renderer.frame(i);for(let i=0;i<1000;i++)d.motion();}
 for(let round=0;round<5;round++){const order=round%2?[...data].reverse():data;for(const d of order){for(let i=0;i<90;i++){const t=performance.now();d.renderer.frame(i);d.frames.push(performance.now()-t);}const t=performance.now();for(let i=0;i<1000;i++)d.motion();d.motions.push((performance.now()-t)/1000);}}
 for(const d of data){console.log(JSON.stringify({implementation:d.impl.name,population:n,frames:d.frames.length,renderCPU_p50_ms:quantile(d.frames,.5),renderCPU_p95_ms:quantile(d.frames,.95),motionCPU_median_ms_per_frame:quantile(d.motions,.5),...d.renderer.stats()}));d.renderer.dispose();}
}
