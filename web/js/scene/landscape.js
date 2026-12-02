// Original procedural landscape. Flat playable clearing; relief outside its bounds.
export function seeded(seed=27){let s=seed>>>0;return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);}
import {riverX,terrainHeight,WORLD_BOUNDS} from '../ecology/habitat.js';
export {riverX,terrainHeight};
export function buildLandscape(T,scene){
 const r=seeded(717); const material=(color,extra={})=>new T.MeshStandardMaterial({color,...extra});
 const groundGeo=new T.PlaneGeometry(WORLD_BOUNDS.maxX-WORLD_BOUNDS.minX,WORLD_BOUNDS.maxZ-WORLD_BOUNDS.minZ,126,115);groundGeo.rotateX(-Math.PI/2);groundGeo.translate((WORLD_BOUNDS.minX+WORLD_BOUNDS.maxX)/2,0,(WORLD_BOUNDS.minZ+WORLD_BOUNDS.maxZ)/2);
 const pos=groundGeo.attributes.position, colors=[];const a=new T.Color(), base=new T.Color(0x426e34), dry=new T.Color(0x91815e), rock=new T.Color(0x69716a), snow=new T.Color(0xdce5e5);
 for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),z=pos.getZ(i),h=terrainHeight(x,z);pos.setY(i,h);
   const noise=.5+.24*Math.sin(x*.71+z*.37)+.19*Math.sin(z*1.25-x*.42)+.07*r();
   a.copy(base).lerp(dry,Math.max(0,Math.min(1,noise*.42+(Math.abs(x-riverX(z))<6?.32:0))));
   if(h>4)a.lerp(rock,Math.min(1,(h-4)/8));if(h>13)a.lerp(snow,Math.min(1,(h-13)/6));colors.push(a.r,a.g,a.b);
 }groundGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3));groundGeo.computeVertexNormals();
 // Original repeating microtexture: deterministic grass, earth and fine mineral detail.
 const texSize=128, pixels=new Uint8Array(texSize*texSize*4),detail=seeded(9128);
 for(let y=0;y<texSize;y++)for(let x=0;x<texSize;x++){const i=(y*texSize+x)*4;const grain=detail(), mottling=.5+.5*Math.sin(x*Math.PI/16)*Math.cos(y*Math.PI/16);const v=Math.round(185+grain*43+mottling*23);pixels[i]=v;pixels[i+1]=Math.min(255,v+3);pixels[i+2]=v-8;pixels[i+3]=255;}
 const groundMap=new T.DataTexture(pixels,texSize,texSize,T.RGBAFormat);groundMap.colorSpace=T.SRGBColorSpace;groundMap.wrapS=groundMap.wrapT=T.RepeatWrapping;groundMap.repeat.set(78,72);groundMap.magFilter=T.LinearFilter;groundMap.minFilter=T.LinearMipmapLinearFilter;groundMap.generateMipmaps=true;groundMap.needsUpdate=true;
 const ground=new T.Mesh(groundGeo,material(0xffffff,{vertexColors:true,roughness:1,map:groundMap}));ground.receiveShadow=true;scene.add(ground);
 // A continuous river mesh follows the banks; a shader animates waves on its surface.
 const v=[],uv=[],idx=[];for(let i=0;i<=120;i++){const z=WORLD_BOUNDS.minZ+i*(WORLD_BOUNDS.maxZ-WORLD_BOUNDS.minZ)/120;const x=riverX(z);for(const s of [-1,1]){v.push(x+s*4.5,-.17,z);uv.push((s+1)/2,i/120);}if(i<120){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3);}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 const watermat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:{value:0},light:{value:1}},side:T.DoubleSide,vertexShader:`varying vec2 vUV; void main(){vUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 vUV;uniform float time;uniform float light;void main(){float w=sin(vUV.y*420.0-time*2.7+sin(vUV.x*39.0)*1.5)*.5+.5;float b=sin(vUV.y*135.0-time*1.1+vUV.x*26.0)*.5+.5;float edge=pow(abs(vUV.x-.5)*2.0,6.0);vec3 c=mix(vec3(.065,.19,.23),vec3(.20,.40,.43),w*.45+b*.25);c=mix(c,vec3(.48,.62,.56),edge*.5+pow(w*b,12.0)*.4);gl_FragColor=vec4(c*light,.67);}`});scene.add(new T.Mesh(geo,watermat));
 // Instanced vegetation: one geometry per variety, no thousands of draw calls.
 const dummy=new T.Object3D();function batch(g,m,entries,shadow=true){const o=new T.InstancedMesh(g,m,entries.length);entries.forEach((e,i)=>{dummy.position.set(e.x,e.y,e.z);dummy.rotation.set(e.rx||0,e.rot||0,e.rz||0);dummy.scale.set(e.sx||1,e.sy||1,e.sz||1);dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix);if(e.color!==undefined)o.setColorAt(i,new T.Color(e.color));});o.castShadow=shadow;o.receiveShadow=true;scene.add(o);return o;}
 const trunks=[],branches=[],twigs=[],rocks=[],grass=[],flowers=[];
 for(let i=0;i<145;i++){
  const x=-55+r()*110,z=-44+r()*77;if(Math.abs(x-riverX(z))<7|| (x>-24&&x<28&&Math.abs(z)<20))continue;
  const h=3.0+r()*5.2,y=terrainHeight(x,z),rot=r()*Math.PI*2;trunks.push({x,y:y+h*.38,z,sy:h*.76,sx:h*.06,sz:h*.06,rot});
  for(let j=0;j<5;j++){const size=h*(.31-j*.043),cy=y+h*(.40+j*.12);const color=[0x284e2d,0x365f34,0x284633,0x42643a][Math.floor(r()*4)];branches.push({x:x+(r()-.5)*.16,y:cy+h*.10,z,rot:rot+j*.7,sx:size*.70,sz:size*.70,sy:h*.34,color});
   for(let k=0;k<6;k++){const a=rot+j*.78+k*Math.PI/3,reach=size*(.55+r()*.13);twigs.push({x:x+Math.cos(a)*reach,y:cy+(r()-.5)*h*.055,z:z+Math.sin(a)*reach,rot:-a+Math.PI/2,rx:.24+r()*.18,sx:size*.34,sy:h*.20,sz:size*.64,color});}
  }
 }
 batch(new T.CylinderGeometry(.42,.65,1,8),material(0x604936),trunks);
 const foliageGeo=new T.ConeGeometry(1,1,12,4);const fv=foliageGeo.attributes.position;for(let i=0;i<fv.count;i++){const x=fv.getX(i),z=fv.getZ(i),y=fv.getY(i),a=Math.atan2(z,x);const noise=1+.14*Math.sin(a*5+y*13)+.09*Math.cos(a*7-y*11);fv.setXYZ(i,x*noise,y,z*noise);}foliageGeo.computeVertexNormals();
 const foliageMat=material(0xffffff,{roughness:.96});batch(foliageGeo,foliageMat,branches);const twigMesh=batch(foliageGeo,foliageMat,twigs);
 for(let i=0;i<150;i++){const x=-50+r()*100,z=-44+r()*77;if(Math.hypot(x,z)<5||Math.abs(x-riverX(z))<4.8|| (x>-23&&x<27&&Math.abs(z)<19))continue;const s=.28+r()*1.1;rocks.push({x,y:terrainHeight(x,z)+s*.2,z,sx:s,sy:s*.55,sz:s*.84,rot:r()*6.28,color:[0x626963,0x777e70,0x8b8777][Math.floor(r()*3)]});}
 batch(new T.DodecahedronGeometry(1,0),material(0xffffff,{roughness:1}),rocks);
 for(let i=0;i<12500;i++){const x=-51+r()*102,z=-40+r()*72;if(Math.hypot(x,z)<4.4||Math.abs(x-riverX(z))<5.3)continue;const s=.11+r()*.26;grass.push({x,y:terrainHeight(x,z)+.01,z,rot:r()*6.28,sx:s*.85,sy:s,sz:s*.85,color:[0x526e36,0x769145,0x3e613b,0xa0a366][Math.floor(r()*4)]});if(i%23===0)flowers.push({x,y:terrainHeight(x,z)+.13,z,sx:.07,sy:.14,sz:.07,color:[0xb69bc1,0xe5ca84,0xd7d8c0][Math.floor(r()*3)]});}
 // Six tapering curved blades per tuft, vertical ribbon geometry instead of cones.
 const blades=[],indices=[];for(let k=0;k<6;k++){const a=k*Math.PI/3,dx=Math.cos(a),dz=Math.sin(a),tx=-dz,tz=dx,base=k*5,h=.55+(k%3)*.17,spread=.32+(k%2)*.10;blades.push(dx*.12+tx*.08,0,dz*.12+tz*.08,dx*.12-tx*.08,0,dz*.12-tz*.08,dx*spread*.65+tx*.045,h*.55,dz*spread*.65+tz*.045,dx*spread*.65-tx*.045,h*.55,dz*spread*.65-tz*.045,dx*spread,h,dz*spread);indices.push(base,base+1,base+2,base+1,base+3,base+2,base+2,base+3,base+4);}
 const grassGeo=new T.BufferGeometry();grassGeo.setAttribute('position',new T.Float32BufferAttribute(blades,3));grassGeo.setIndex(indices);grassGeo.computeVertexNormals();
 const grassMesh=batch(grassGeo,material(0xffffff,{roughness:1,side:T.DoubleSide}),grass,false);const flowerMesh=batch(new T.IcosahedronGeometry(1,0),material(0xffffff),flowers,false);
 // The source descriptors are from the physical observation, never generated by the renderer.
 let resourceGroup=null,resourceSignature='',resourceMeshes=null;
 function acceptResources(sites=[]){const signature=JSON.stringify(sites.map(({id,x,z,kind})=>[id,x,z,kind]));const food=sites.filter(x=>x.kind==='food'&&x.medium!=='water'),aquatic=sites.filter(x=>x.kind==='food'&&x.medium==='water'),water=sites.filter(x=>x.kind==='water'),carcasses=sites.filter(x=>x.kind==='carcass');if(signature!==resourceSignature){if(resourceGroup){scene.remove(resourceGroup);resourceGroup.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});}resourceSignature=signature;resourceGroup=new T.Group();scene.add(resourceGroup);
  const mesh=(g,m,count)=>{const a=new T.InstancedMesh(g,m,count);a.receiveShadow=true;resourceGroup.add(a);return a;};resourceMeshes={bush:mesh(new T.IcosahedronGeometry(1,1),material(0x355d2a),food.length),fruit:mesh(new T.IcosahedronGeometry(1,0),material(0xb24b37),food.length*5),bank:mesh(new T.DodecahedronGeometry(1,0),material(0x8c8774),water.length*3),aquatic:mesh(new T.ConeGeometry(1,1,5),material(0x487652),aquatic.length*3),carcass:mesh(new T.IcosahedronGeometry(1,1),material(0x73614a),carcasses.length)};
  food.forEach((s,i)=>{dummy.position.set(s.x,terrainHeight(s.x,s.z)+.38,s.z);dummy.rotation.set(0,i*.8,0);dummy.scale.set(.65,.48,.65);dummy.updateMatrix();resourceMeshes.bush.setMatrixAt(i,dummy.matrix);});
  water.forEach((s,i)=>{for(let k=0;k<3;k++){const x=s.x+.25*Math.cos(k*2.094),z=s.z+.25*Math.sin(k*2.094);dummy.position.set(x,terrainHeight(x,z)+.04,z);dummy.rotation.set(0,k,0);dummy.scale.set(.16,.08,.14);dummy.updateMatrix();resourceMeshes.bank.setMatrixAt(i*3+k,dummy.matrix);}});resourceMeshes.bush.instanceMatrix.needsUpdate=true;resourceMeshes.bank.instanceMatrix.needsUpdate=true;}
  if(!resourceMeshes)return;food.forEach((s,i)=>{const fill=s.capacityG?Math.max(0,Math.min(1,s.availableG/s.capacityG)):0;for(let k=0;k<5;k++){const a=k*2.4+i;dummy.position.set(s.x+.47*Math.cos(a),terrainHeight(s.x,s.z)+.50+.1*(k%2),s.z+.47*Math.sin(a));dummy.rotation.set(0,0,0);dummy.scale.setScalar(k<Math.ceil(fill*5)?.065:0);dummy.updateMatrix();resourceMeshes.fruit.setMatrixAt(i*5+k,dummy.matrix);}});resourceMeshes.fruit.instanceMatrix.needsUpdate=true;aquatic.forEach((s,i)=>{const fill=s.capacityG?Math.max(0,Math.min(1,s.availableG/s.capacityG)):0;for(let k=0;k<3;k++){const x=s.x+.15*(k-1),z=s.z+.1*(k%2);dummy.position.set(x,terrainHeight(x,z)+.08,z);dummy.rotation.set(0,k,0);dummy.scale.set(.08,fill>.01?.14+.08*fill:0,.08);dummy.updateMatrix();resourceMeshes.aquatic.setMatrixAt(i*3+k,dummy.matrix);}});resourceMeshes.aquatic.instanceMatrix.needsUpdate=true;carcasses.forEach((s,i)=>{const radius=s.availableG>0?Math.max(.09,Math.min(.8,Math.cbrt(s.availableG/1000)*.32)):0;dummy.position.set(s.x,terrainHeight(s.x,s.z)+radius*.36,s.z);dummy.rotation.set(0,i*.8,0);dummy.scale.set(radius*1.6,radius*.45,radius);dummy.updateMatrix();resourceMeshes.carcass.setMatrixAt(i,dummy.matrix);});resourceMeshes.carcass.instanceMatrix.needsUpdate=true;
 }
 return {acceptResources,update(time,light){watermat.uniforms.time.value=time;watermat.uniforms.light.value=light;},quality(q){grassMesh.count=Math.floor(grass.length*(q==='low'?.18:q==='medium'?.50:1));flowerMesh.visible=q!=='low';twigMesh.visible=q!=='low';}};
}
