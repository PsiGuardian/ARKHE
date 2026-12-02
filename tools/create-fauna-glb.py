#!/usr/bin/env python3
"""Original ARKHE 0.0.6 bird/fish procedural shapes exported as rigid articulated GLB.
Wolf: new original prototype. No external models or images. Python numpy + trimesh.
"""
from pathlib import Path
import math,json,struct
import numpy as np
import trimesh
OUT=Path(__file__).resolve().parents[1]/'web/assets/models'
def color(h):
    rgb=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return [v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in rgb]+[1]
class Model:
    def __init__(self,id):
        self.id=id; self.buf=bytearray();self.views=[];self.access=[];self.meshes=[];self.nodes=[];self.materials=[];self.root=self.group(id)
    def group(self,name,parent=None,pos=(0,0,0)):
        i=len(self.nodes);self.nodes.append({'name':name,'translation':list(pos)})
        if parent is not None:self.nodes[parent].setdefault('children',[]).append(i)
        return i
    def mat(self,name,h,metal=0,rough=.9,double=False):
        i=len(self.materials);self.materials.append({'name':name,'doubleSided':double,'pbrMetallicRoughness':{'baseColorFactor':color(h),'metallicFactor':metal,'roughnessFactor':rough}});return i
    def acc(self,a,t,comp,target):
        a=np.ascontiguousarray(a);self.buf.extend(b'\0'*((-len(self.buf))%4));off=len(self.buf);self.buf.extend(a.tobytes());self.views.append({'buffer':0,'byteOffset':off,'byteLength':a.nbytes,'target':target});d={'bufferView':len(self.views)-1,'componentType':comp,'count':len(a),'type':t}
        if target==34962 and t=='VEC3':d.update(min=a.min(axis=0).tolist(),max=a.max(axis=0).tolist())
        self.access.append(d);return len(self.access)-1
    def add(self,p,name,mat,v,f):
        g=trimesh.Trimesh(vertices=v,faces=f,process=False);g.fix_normals();n=self.group(name,p);self.nodes[n]['mesh']=len(self.meshes);self.meshes.append({'primitives':[{'attributes':{'POSITION':self.acc(np.array(g.vertices,dtype='<f4'),'VEC3',5126,34962),'NORMAL':self.acc(np.array(g.vertex_normals,dtype='<f4'),'VEC3',5126,34962)},'indices':self.acc(np.array(g.faces,dtype='<u4').reshape(-1),'SCALAR',5125,34963),'material':mat}]})
    def ell(self,p,name,mat,c,s):
        g=trimesh.creation.icosphere(subdivisions=2,radius=1);g.apply_scale(s);g.apply_translation(c);self.add(p,name,mat,g.vertices,g.faces)
    def write(self):
        g={'asset':{'version':'2.0','generator':'ARKHE FAUNA v1 original procedural'},'scene':0,'scenes':[{'nodes':[0]}],'nodes':self.nodes,'meshes':self.meshes,'materials':self.materials,'buffers':[{'byteLength':len(self.buf)}],'bufferViews':self.views,'accessors':self.access};j=json.dumps(g,separators=(',',':')).encode();j+=b' '*((-len(j))%4);data=struct.pack('<4sII',b'glTF',2,28+len(j)+len(self.buf))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(self.buf),b'BIN\0')+self.buf;(OUT/(self.id+'.glb')).write_bytes(data)
m=Model('ANI-002');dark=m.mat('dark','382a22');brown=m.mat('brown','513624');hide=m.mat('hide','947651',double=True);m.ell(0,'body',dark,(0,0,0),(.15,.13,.34));m.ell(0,'head',brown,(0,.06,.28),(.10,.10,.12))
for i,s in enumerate((-1,1)):
    w=m.group('wing'+str(i),0,(s*.10,0,0));m.add(w,'wing surface',hide,[[0,0,.15],[s*.63,0,.02],[s*.85,0,-.13],[s*.38,0,-.31],[0,0,-.16]],[[0,1,4],[1,2,3],[1,3,4]])
m.write()
m=Model('ANI-003');silver=m.mat('silver','93aa97',.25,.4);eye=m.mat('eye','161410');hide=m.mat('hide','947651',double=True);m.ell(0,'body',silver,(0,0,0),(.12,.14,.32));m.ell(0,'eye right',eye,(.095,.03,.19),(.018,.018,.018));m.ell(0,'eye left',eye,(-.095,.03,.19),(.018,.018,.018));t=m.group('tail',0,(0,0,-.26));m.add(t,'tail fin',hide,[[0,0,0],[0,.17,-.28],[0,-.17,-.28]],[[0,1,2]]);m.write()
m=Model('ANI-004');fur=m.mat('grey fur','77766f');light=m.mat('light fur','b2a99a');dark=m.mat('dark fur','3d3936');eye=m.mat('eye','24211d');m.ell(0,'body',fur,(0,.63,0),(.22,.29,.55));m.ell(0,'shoulder',fur,(0,.66,.30),(.25,.33,.32));head=m.group('head',0,(0,.88,.53));m.ell(head,'head surface',fur,(0,0,0),(.18,.19,.23));m.ell(head,'muzzle',light,(0,-.08,.22),(.115,.10,.20));m.ell(head,'nose',dark,(0,-.065,.39),(.07,.06,.055));
for i,s in enumerate((-1,1)):
    m.add(head,'ear'+str(i),fur,[[s*.06,.10,-.08],[s*.19,.10,-.12],[s*.13,.34,-.08],[s*.12,.10,.035]],[[0,1,2],[0,2,3],[1,3,2],[0,3,1]]);m.ell(head,'eye'+str(i),eye,(s*.15,.025,.13),(.035,.025,.025))
for i in range(4):
    leg=m.group('leg'+str(i),0,((-1,1)[i//2]*.15,.59,(-.35,.32)[i%2]));m.ell(leg,'leg surface',fur,(0,-.24,0),(.07,.28,.085));m.ell(leg,'paw',dark,(0,-.52,.045),(.075,.07,.12))
t=m.group('tail',0,(0,.68,-.46));m.ell(t,'tail surface',fur,(0,-.16,-.25),(.10,.16,.32));m.write()
