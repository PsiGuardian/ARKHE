import {terrainHeight} from '../../../web/js/scene/landscape.js';
import {SITES} from '../../../web/js/ecology/habitat.js';
// Fauna sprites and 3D environmental props. The logical simulation owns all movement.
export function buildEcologyScene(T,scene,sprites){
 const mat=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.9,...extra});
 const hide=mat(0x947651,{side:T.DoubleSide}),wood=mat(0x65482d),rock=mat(0x72695e),leaf=mat(0x486630),berry=mat(0x8e3542),fire=mat(0xff9a27,{emissive:0xff6915,emissiveIntensity:2});
 const sphere=new T.SphereGeometry(1,16,12),cylinder=new T.CylinderGeometry(.8,1,1,10),smallSphere=new T.SphereGeometry(1,8,6);
 function mesh(p,g,m,x,y,z,sx=1,sy=1,sz=1){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;}
 const ell=(p,m,x,y,z,sx,sy,sz)=>mesh(p,sphere,m,x,y,z,sx,sy,sz);
 function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;}
 function animal(kind){const root=group(scene),sprite=sprites[kind].attach(root);return {root,sprite};}
 // Shelter progress is governed by the existing community simulation.
 const camp=SITES.find(s=>s.id==='camp');const fireRoot=group(scene,camp.x,terrainHeight(camp.x,camp.z),camp.z);for(let i=0;i<9;i++){const a=i*Math.PI*2/9;mesh(fireRoot,smallSphere,rock,.38*Math.cos(a),.09,.38*Math.sin(a),.16,.11,.14);}for(const a of [-.7,.7]){const o=mesh(fireRoot,cylinder,wood,0,.12,0,.09,.65,.09);o.rotation.set(Math.PI/2,0,a);}const flame=ell(fireRoot,fire,0,.35,0,.18,.32,.18);
 const shelters=new Map();
 function shelterModel(site){const p=group(scene,site.x,terrainHeight(site.x,site.z),site.z),poles=[];const floor=mesh(p,new T.CircleGeometry(1.35,20),wood,0,.025,0);floor.rotation.x=-Math.PI/2;
  for(let i=0;i<6;i++){const a=i*Math.PI/3;const v1=new T.Vector3(Math.cos(a)*1.25,0,Math.sin(a)*1.25),v2=new T.Vector3(0,2.1,0);const pole=mesh(p,cylinder,wood,0,0,0,.045,v1.distanceTo(v2),.045);pole.position.copy(v1).add(v2).multiplyScalar(.5);pole.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v2.sub(v1).normalize());poles.push(pole);}
  const panels=[];for(let i=0;i<6;i++){if(i===0)continue;const start=i*Math.PI/3,g=new T.ConeGeometry(1.37,2.2,8,1,true,start,Math.PI/3+.035);panels.push(mesh(p,g,hide,0,1.1,0));}
  const piles=[];for(let i=0;i<site.required;i++){const log=mesh(p,cylinder,wood,1.45,.12+i*.11,-.6,.09,.75,.09);log.rotation.z=Math.PI/2;piles.push(log);}return {poles,panels,piles,floor};}
 const woodPile=group(scene,24,terrainHeight(24,-5),-5),logs=[];for(let i=0;i<14;i++){const log=mesh(woodPile,cylinder,wood,(i%5)*.24-.5,.10+Math.floor(i/5)*.16,0,.085,1.25,.085);log.rotation.x=Math.PI/2;logs.push(log);}
 const bushes=group(scene);const berries=SITES.find(s=>s.id==='berries');for(let i=0;i<6;i++){const a=i*Math.PI/3,x=berries.x+1.35*Math.cos(a),z=berries.z+1.35*Math.sin(a);ell(bushes,leaf,x,.43,z,.58,.47,.54);for(let j=0;j<5;j++){const b=j*2.4+i;mesh(bushes,smallSphere,berry,x+.42*Math.cos(b),.52+.13*Math.sin(b),z+.42*Math.sin(b),.065,.065,.065);}}
 const models=new Map();let level='medium';return {quality(q){level=q;},draw(w,t){const c=w.ecology.community;for(const site of c.shelters){let m=shelters.get(site.id);if(!m){m=shelterModel(site);shelters.set(site.id,m);}m.floor.visible=site.materials>0;m.poles.forEach((v,i)=>v.visible=i<Math.ceil(site.progress*12));m.panels.forEach((v,i)=>v.visible=site.progress>=.5+(i+1)*.1-1e-8);m.piles.forEach((v,i)=>v.visible=site.progress<1&&i<site.materials);}logs.forEach((v,i)=>v.visible=i<Math.ceil(c.wood.stock));flame.scale.y=.25+.10*Math.sin(t*7)+.035*Math.sin(t*15);flame.position.y=.30+.04*Math.sin(t*8);const stock=w.ecology.resources.find(s=>s.id==='berries');bushes.children.forEach(o=>{if(o.material===berry)o.visible=stock.stock>.15;});for(const a of w.ecology.animals){let m=models.get(a.id);if(!m){m=animal(a.kind);models.set(a.id,m);}const y=a.kind==='mammoth'?terrainHeight(a.x,a.z):a.y;m.root.position.set(a.x,y,a.z);m.root.rotation.y=a.heading;m.root.scale.setScalar(a.age);m.root.visible=level!=='low'||a.kind==='mammoth'||Number(a.id.split('-')[1])%2===0;sprites[a.kind].draw(m.root,m.sprite,a.action,a.heading,t,a.phase,1);}}};
}
