// Sprite-only presentation. Pure functions also used by the W3 laboratory.
const TAU=Math.PI*2;
const mod=(n,d)=>(n%d+d)%d;
export function spriteAction(a,moving){
 if(a.hp<=0||a.action==='down')return 'down';
 if(a.action==='chicken'||a.action==='imitate')return 'chicken';
 if(a.action==='gait')return 'gait';
 if(a.carryWood&&!a.control&&['deliverWood','gatherWood'].includes(a.action))return 'deliverWood';
 if(['laugh','watch','concern'].includes(a.action))return a.action;
 if(['assault','turn'].includes(a.action)&&!moving&&a.attackCooldown>.60)return 'attack';
 if(moving)return 'walk';
 if(['talk','gatherWood','build','forage','fish','rest','deliverWood'].includes(a.action))return a.action;
 return 'idle';
}
export function atlasFrame(manifest,action,heading,azimuth,elevation,time,id,walkPhase=null){
 const entry=manifest.actions[action];if(!entry||!Number.isFinite(elevation))return null;
 let ei=0;for(let i=1;i<manifest.elevations.length;i++)if(Math.abs(elevation-manifest.elevations[i])<Math.abs(elevation-manifest.elevations[ei]))ei=i;
 const direction=mod(Math.round(mod(azimuth-heading,TAU)/TAU*manifest.directions),manifest.directions);
 const frame=Math.floor((action==='walk'&&Number.isFinite(walkPhase)?mod(walkPhase,1):mod(time*7+id,entry.phasePeriod)/entry.phasePeriod)*entry.frames);
 return {path:entry.paths[ei],direction,frame,frames:entry.frames};
}
export function atlasUV(manifest,frame){const d=manifest.directions,s=manifest.frameSize,w=d*s,h=frame.frames*s;return [(frame.direction*s+.5)/w,1-(frame.frame*s+.5)/h,((frame.direction+1)*s-.5)/w,1-((frame.frame+1)*s-.5)/h];}
export async function createSpriteRenderer(T,manifest,camera,base='assets/',equipment=null){
 const loader=new T.TextureLoader(),cache=new Map(),d=new T.Vector3(),up=new T.Vector3(),camQ=new T.Quaternion(),localQ=new T.Quaternion(),yAxis=new T.Vector3(0,1,0);
 const initial=manifest.actions.idle?'idle':manifest.actions.graze?'graze':Object.keys(manifest.actions)[0];
 const warm=[...manifest.actions[initial].paths];
 if(manifest.actions.walk)warm.push(manifest.actions.walk.paths[Math.floor(manifest.elevations.length/2)]);
 const pinned=new Set(warm),used=new Set();let serial=0;const maxBytes=160*1024*1024;
 function beginFrame(){used.clear();serial++;equipment?.beginFrame();}
 function endFrame(){equipment?.endFrame();let total=0;for(const item of cache.values())total+=item.bytes??0;if(total<=maxBytes)return;
  const unused=[...cache].filter(([path,item])=>item.texture&&!used.has(path)&&!pinned.has(path)).sort((a,b)=>a[1].last-b[1].last);
  for(const [path,item] of unused){if(total<=maxBytes)break;item.texture.dispose();total-=item.bytes;cache.delete(path);}
 }

 function texture(path){if(!cache.has(path)){const item={texture:null,promise:null,bytes:0,last:serial};cache.set(path,item);item.promise=loader.loadAsync(base+path).then(t=>{t.colorSpace=T.SRGBColorSpace;t.minFilter=T.LinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=false;item.texture=t;item.bytes=t.image.width*t.image.height*4;return t;}).catch(e=>{console.error('Sprite unavailable',path,e);return null;});}const item=cache.get(path);item.last=serial;return item;}
 await Promise.all(warm.map(path=>texture(path).promise));
 if(manifest.actions[initial].paths.some(p=>!cache.get(p).texture))throw Error('Missing initial sprite atlas: '+initial);
 function attach(root){const sprite=new T.Mesh(new T.PlaneGeometry(manifest.worldSize,manifest.worldSize),new T.MeshBasicMaterial({alphaTest:.40,side:T.DoubleSide,toneMapped:false,depthWrite:true}));root.add(sprite);return sprite;}
 function draw(root,sprite,action,heading,time,id,size=1,attackCooldown=0,walkPhase=null,parts=null){
  d.copy(camera.position).sub(root.position);const azimuth=Math.atan2(d.x,d.z),elevation=Math.atan2(d.y,Math.hypot(d.x,d.z));let frame=atlasFrame(manifest,action,heading,azimuth,elevation,time,id,walkPhase);
  if(frame&&action==='attack')frame.frame=Math.floor(Math.max(0,Math.min(.999,(1-Math.min(1,attackCooldown))/.4))*frame.frames);
  let tex=frame&&texture(frame.path).texture;
  // While another angle is loading, keep the same activity if possible.
  if(!tex&&frame){const paths=manifest.actions[action].paths;const candidates=paths.map((path,i)=>({path,i})).filter(c=>cache.get(c.path)?.texture).sort((a,b)=>Math.abs(manifest.elevations[a.i]-elevation)-Math.abs(manifest.elevations[b.i]-elevation));if(candidates.length){frame={...frame,path:candidates[0].path};tex=texture(frame.path).texture;}}
  if(!tex){frame=atlasFrame(manifest,initial,heading,azimuth,elevation,time,id);tex=texture(frame.path).texture;}
  used.add(frame.path);
  const composed=parts?.length?equipment?.get(frame,tex,parts,size):null;if(composed)tex=composed;
  if(sprite.material.map!==tex){sprite.material.map=tex;sprite.material.needsUpdate=true;}
  const uvKey=composed?"full":`${frame.direction}:${frame.frame}:${frame.frames}`;if(sprite.userData.uvKey!==uvKey){const [u0,v1,u1,v0]=composed?[0,1,1,0]:atlasUV(manifest,frame),uv=sprite.geometry.attributes.uv;uv.setXY(0,u0,v1);uv.setXY(1,u1,v1);uv.setXY(2,u0,v0);uv.setXY(3,u1,v0);uv.needsUpdate=true;sprite.userData.uvKey=uvKey;}
  camera.getWorldQuaternion(camQ);localQ.setFromAxisAngle(yAxis,-heading);sprite.quaternion.copy(localQ).multiply(camQ);up.set(0,1,0).applyQuaternion(sprite.quaternion);sprite.position.copy(up.multiplyScalar(manifest.centerAbovePivot*size));sprite.scale.setScalar(size);
 }
 return {attach,draw,beginFrame,endFrame,dispose(){equipment?.dispose();for(const t of cache.values())t.texture?.dispose();cache.clear();}};
}

export function trackMotion(m,a,time){
 if(m.prevTime!==time){m.moving=m.prevTime!==null&&time>m.prevTime&&m.prevX!==null&&Math.hypot(a.x-m.prevX,a.z-m.prevZ)>1e-5;m.prevX=a.x;m.prevZ=a.z;m.prevTime=time;}return m.moving;
}
