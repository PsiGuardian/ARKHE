#!/usr/bin/env python3
"""Bake the original stylized mammoth to directional alpha atlases (offline only)."""
from pathlib import Path
import io,json,struct,math
import numpy as np
from PIL import Image
from numba import njit
ROOT=Path(__file__).resolve().parents[1]; OUT=ROOT/'web/assets/sprites'
raw=(ROOT/'tools/source-models/ANI-001.glb').read_bytes();size=struct.unpack_from('<I',raw,12)[0];g=json.loads(raw[20:20+size]);binary=raw[28+size:]
def array(i):
 a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];return np.frombuffer(binary,dtype={5126:'<f4',5125:'<u4',5123:'<u2'}[a['componentType']],count=a['count']*{'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']],offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(a['count'],-1)
textures=[];cuts=[];double=[]
for m in g['materials']:
 p=m['pbrMetallicRoughness'];idx=p.get('baseColorTexture',{}).get('index');im=Image.new('RGBA',(256,256),(255,255,255,255))
 if idx is not None:
  v=g['bufferViews'][g['images'][g['textures'][idx]['source']]['bufferView']];im=Image.open(io.BytesIO(binary[v['byteOffset']:v['byteOffset']+v['byteLength']])).convert('RGBA').resize((256,256))
 t=np.array(im,dtype=np.float32)/255;t[:,:,:3]=t[:,:,:3]**2.2*np.array(p['baseColorFactor'][:3]);textures.append(t);cuts.append(m.get('alphaCutoff',0));double.append(m.get('doubleSided',False))
tex=np.array(textures);cuts=np.array(cuts);double=np.array(double)
parts=[];uv=[];faces=[];matids=[];offset=0
for ni,nd in enumerate(g['nodes']):
 if 'mesh' not in nd:continue
 for p in g['meshes'][nd['mesh']]['primitives']:
  a=p['attributes'];v=array(a['POSITION']);n=array(a['NORMAL']);parts.append((ni,v,n));uv.append(array(a['TEXCOORD_0']));f=array(p['indices']).reshape(-1,3)+offset;faces.append(f);matids.extend([p['material']]*len(f));offset+=len(v)
uv=np.concatenate(uv);faces=np.concatenate(faces).astype(np.int32);matids=np.array(matids,np.int32);col=np.ones((offset,3));parents={c:i for i,nd in enumerate(g['nodes']) for c in nd.get('children',[])}
def rot(x,z=0):
 c,s=math.cos(x),math.sin(x);d,e=math.cos(z),math.sin(z);return np.array([[d,-e,0],[c*e,c*d,-s],[s*e,s*d,c]])
def pose(action,t):
 walking=action in ('walk','alert');s=math.sin(t) if walking else 0;M={}
 for i,nd in enumerate(g['nodes']):
  name=nd['name'];p=np.array(nd.get('translation',[0,0,0]),float);x=z=0
  if name.startswith('leg'):x=s*(.32 if int(name[-1]) in (0,3) else -.32)
  elif name=='head':x=-.15 if action=='alert' else .035*math.sin(t) if walking else .12+.08*math.sin(t)
  elif name=='trunk':x=.14*math.sin(t)
  elif name=='tail':z=.17*math.sin(t)
  elif name=='body':p[1]+=.035*abs(s)
  m=np.eye(4);m[:3,:3]=rot(x,z);m[:3,3]=p;M[i]=M.get(parents.get(i),np.eye(4))@m
 return np.concatenate([v@M[i][:3,:3].T+M[i][:3,3] for i,v,n in parts]),np.concatenate([n@M[i][:3,:3].T for i,v,n in parts])
from sprite_raster import raster

SIZE=160;D=8;ELEV=[.28,.70,1.12];BOX=6.4;CENTER=1.5
manifest={'schema':1,'frameSize':SIZE,'directions':D,'elevations':ELEV,'worldSize':BOX,'centerAbovePivot':CENTER,'actions':{}}
for name,count,speed in [('graze',6,1.4),('walk',8,3),('alert',8,5)]:
 paths=[];frames=[pose(name,i*2*math.pi/count) for i in range(count)]
 for ei,e in enumerate(ELEV):
  atlas=Image.new('RGBA',(D*SIZE,count*SIZE))
  for di in range(D):
   a=di*2*math.pi/D;view=np.array([math.sin(a)*math.cos(e),math.sin(e),math.cos(a)*math.cos(e)]);right=np.array([math.cos(a),0,-math.sin(a)]);up=np.cross(view,right)
   for fi,(pos,normal) in enumerate(frames):
    proj=np.column_stack([(pos@right/BOX+.5)*SIZE,(.5-(pos@up-CENTER)/BOX)*SIZE,pos@view]);im=Image.fromarray(raster(proj,normal,uv,col,faces,matids,tex,cuts,double,SIZE),'RGBA');atlas.paste(im,(di*SIZE,fi*SIZE))
  path=f'mammoth-{name}-{ei}.webp';atlas.save(OUT/path,format='WEBP',lossless=True,method=3);paths.append('sprites/'+path)
 manifest['actions'][name]={'frames':count,'phasePeriod':2*math.pi*7/speed,'paths':paths};print(name,flush=True)
(OUT/'ANI-001.json').write_text(json.dumps(manifest,indent=2)+'\n')
