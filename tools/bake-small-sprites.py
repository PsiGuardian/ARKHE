#!/usr/bin/env python3
"""Original guard, bird and fish procedural shapes, rendered offline as alpha sprites."""
from pathlib import Path
import math,json
import numpy as np
import trimesh
from PIL import Image
from sprite_raster import raster
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'web/assets/sprites'
D=8;ELEV=[.28,.70,1.12]
def linear(h):return np.array([(int(h[i:i+2],16)/255)**2.2 for i in (0,2,4)])
palette=['20282a','e4b858','382a22','513624','947651','93aa97','161410'];tex=np.ones((len(palette),256,256,4),np.float32)
for i,c in enumerate(palette):tex[i,:,:,:3]=linear(c)
cuts=np.zeros(len(palette));double=np.ones(len(palette),dtype=bool)
def R(axis,a):
 return trimesh.transformations.rotation_matrix(a,axis)[:3,:3]
def geo(kind,t):
 parts=[]
 def add(mesh,pos,scale,mat,rot=None,pivot=None):
  v=np.asarray(mesh.vertices)*np.asarray(scale);n=np.asarray(mesh.vertex_normals)/np.asarray(scale);n/=np.maximum(1e-8,np.linalg.norm(n,axis=1,keepdims=True));v=v+pos
  if rot is not None:v=(v-pivot)@rot.T+pivot;n=n@rot.T
  parts.append((v,n,np.asarray(mesh.faces),mat))
 def ell(pos,scale,mat):add(trimesh.creation.uv_sphere(count=[16,12]),pos,scale,mat)
 def box(pos,scale,mat):add(trimesh.creation.box(),pos,scale,mat)
 def polygon(v,f,mat,rot,pivot):
  v=np.array(v,float);f=np.array(f,np.int32);norm=np.cross(v[f[0,1]]-v[f[0,0]],v[f[0,2]]-v[f[0,0]]);norm/=np.linalg.norm(norm);parts.append(((v-pivot)@rot.T+pivot,np.tile(norm@rot.T,(len(v),1)),f,mat))
 if kind=='GRD-001':
  box([0,1.1,0],[.7,1.4,.4],0);ell([0,2,0],[.32,.32,.32],0);box([0,2,.29],[.45,.065,.06],1)
  for s in [-1,1]:box([s*.52,1.25,0],[.25,1.05,.25],0);box([s*.22,.43,0],[.27,.87,.28],0)
 elif kind=='ANI-002':
  ell([0,0,0],[.15,.13,.34],2);ell([0,.06,.28],[.1,.1,.12],3)
  for s in [-1,1]:
   pivot=np.array([s*.10,0,0]);v=np.array([[0,0,.15],[s*.63,0,.02],[s*.85,0,-.13],[s*.38,0,-.31],[0,0,-.16]])+pivot;polygon(v,[[0,1,4],[1,2,3],[1,3,4]],4,R([0,0,1],s*math.sin(t)*.55),pivot)
 else:
  ell([0,0,0],[.12,.14,.32],5);ell([.095,.03,.19],[.018,.018,.018],6);ell([-.095,.03,.19],[.018,.018,.018],6);pivot=np.array([0,0,-.26]);polygon(np.array([[0,0,0],[0,.17,-.28],[0,-.17,-.28]])+pivot,[[0,1,2]],4,R([0,1,0],.35*math.sin(t)),pivot)
 v=[];n=[];f=[];m=[];off=0
 for p,q,r,mat in parts:v.append(p);n.append(q);f.append(r+off);m.extend([mat]*len(r));off+=len(p)
 return np.concatenate(v),np.concatenate(n),np.concatenate(f).astype(np.int32),np.array(m,np.int32),np.zeros((off,2)),np.ones((off,3))
for kind,name,count,speed,SIZE,BOX,CENTER in [('GRD-001','idle',1,1,128,3.2,1.1),('ANI-002','fly',8,6,96,2.1,0),('ANI-003','swim',8,8,96,1.4,0)]:
 frames=[geo(kind,i*2*math.pi/count) for i in range(count)];paths=[]
 for ei,e in enumerate(ELEV):
  atlas=Image.new('RGBA',(D*SIZE,count*SIZE))
  for di in range(D):
   a=di*2*math.pi/D;view=np.array([math.sin(a)*math.cos(e),math.sin(e),math.cos(a)*math.cos(e)]);right=np.array([math.cos(a),0,-math.sin(a)]);up=np.cross(view,right)
   for fi,(pos,normal,faces,mids,uv,col) in enumerate(frames):
    p=np.column_stack([(pos@right/BOX+.5)*SIZE,(.5-(pos@up-CENTER)/BOX)*SIZE,pos@view]);im=Image.fromarray(raster(p,normal,uv,col,faces,mids,tex,cuts,double,SIZE),'RGBA');atlas.paste(im,(di*SIZE,fi*SIZE))
  path=f'{kind.lower()}-{name}-{ei}.webp';atlas.save(OUT/path,format='WEBP',lossless=True,method=3);paths.append('sprites/'+path)
 (OUT/(kind+'.json')).write_text(json.dumps({'schema':1,'frameSize':SIZE,'directions':D,'elevations':ELEV,'worldSize':BOX,'centerAbovePivot':CENTER,'actions':{name:{'frames':count,'phasePeriod':2*math.pi*7/speed,'paths':paths}}},indent=2)+'\n');print(kind,flush=True)
