// Three.js adapter for the pure native MORPHOS body-local deformation.
import {deformAnimalBodyPoint} from '../../../../Coupling/adapters/morphos/fauna-visual.js';
export function createNativeAnimalMorphology(T,model,projection){
 if(projection?.visualAlgorithm!==2)throw Error('NATURA visual v2 required');
 const body=model.getObjectByName('body');if(!body)throw Error('NATURA body node missing');
 const protectedNodes=new Set(projection.graph.regions.slice(1).map(r=>r.id).concat(['eye right','eye left']));
 model.updateMatrixWorld(true);const inverse=body.matrixWorld.clone().invert(),meshes=[];
 body.traverse(n=>{
  if(!n.isMesh)return;for(let q=n;q!==body;q=q.parent)if(protectedNodes.has(q.name))return;
  if(n.isSkinnedMesh||n.geometry.morphAttributes.position?.length)throw Error('NATURA unsupported mesh');
  const toBody=inverse.clone().multiply(n.matrixWorld);meshes.push({node:n,geometry:n.geometry,material:n.material,toBody,fromBody:toBody.clone().invert(),clones:null});
 });
 if(!meshes.length)throw Error('NATURA body mesh unavailable');
 let signature=null;
 function clear(m){if(m.clones){m.clones.geometry.dispose();for(const v of [].concat(m.clones.material))v.dispose();m.clones=null;}}
 function update(p){
  if(p?.visualAlgorithm!==2||p.asset.id!==projection.asset.id)throw Error('NATURA asset identity mismatch');
  // Only fields consumed by the body deformation or tint affect this cache.
  const {body,surface}=p.visual,key=JSON.stringify([body.centerM,body.sizeM,body.breadthScale,body.depthScale,body.ventralExpansionFraction??0,surface.linearRGBMultiplier]);if(key===signature)return;
  // Stage all clones before publishing; never deform an already deformed mesh.
  const staged=[];
  try{for(const m of meshes){const geometry=m.geometry.clone(),position=geometry.getAttribute('position'),v=new T.Vector3(),out={geometry,material:[]};staged.push(out);
   for(let i=0;i<position.count;i++){v.fromBufferAttribute(position,i).applyMatrix4(m.toBody);v.set(...deformAnimalBodyPoint(p,v.toArray())).applyMatrix4(m.fromBody);position.setXYZ(i,v.x,v.y,v.z);}
   position.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingBox();geometry.computeBoundingSphere();
   const tint=p.visual.surface.linearRGBMultiplier,clone=source=>{const q=source.clone();if(q.color)q.color.multiply(new T.Color(...tint));return q;};
   out.material=Array.isArray(m.material)?m.material.map(clone):clone(m.material);
  }}catch(e){for(const x of staged){x.geometry.dispose();for(const v of [].concat(x.material))v.dispose();}throw e;}
  meshes.forEach((m,i)=>{clear(m);m.clones=staged[i];m.node.geometry=m.clones.geometry;m.node.material=m.clones.material;});signature=key;
 }
 update(projection);
 return {update,dispose(){for(const m of meshes){clear(m);m.node.geometry=m.geometry;m.node.material=m.material;}signature=null;}};
}
