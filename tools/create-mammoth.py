#!/usr/bin/env python3
"""Original articulated mammoth GLB, rigid segment hierarchy, textured alpha coat."""
from pathlib import Path
import math,json,struct
import numpy as np
import trimesh
from collections import defaultdict
from surface_maps import attach
ROOT=Path(__file__).resolve().parents[1];rng=np.random.default_rng(815)
materials={'mammothFur':(.29,.145,.075,1),'mammothSkin':(.21,.125,.075,1),'ivory':(.80,.68,.44,1),'eye':(.025,.013,.008,1),'furCards':(1,1,1,1)}
nodes=[];parts=defaultdict(list)
def group(name,p=None,pos=(0,0,0)):
    i=len(nodes);nodes.append({'name':name,'translation':list(pos)})
    if p is not None:nodes[p].setdefault('children',[]).append(i)
    return i
def add(node,mat,verts,faces,uv=None):
    g=trimesh.Trimesh(vertices=verts,faces=faces,process=False);g.fix_normals();v=np.asarray(g.vertices);n=np.asarray(g.vertex_normals)
    if uv is None:uv=np.column_stack([(v[:,0]+.65*v[:,2])*1.8,v[:,1]*1.8])
    parts[node,mat].append((v,n,np.asarray(g.faces),np.asarray(uv)))
def ell(node,mat,c,s,sub=2):
    g=trimesh.creation.icosphere(subdivisions=sub,radius=1);g.apply_scale(s);g.apply_translation(c);add(node,mat,g.vertices,g.faces)
def tube(node,mat,points,radii,sides=12,steps=4):
    from scipy.interpolate import CubicSpline
    p=np.asarray(points);q=np.linspace(0,len(p)-1,(len(p)-1)*steps+1);p=CubicSpline(np.arange(len(p)),p,axis=0)(q);r=np.interp(q,np.arange(len(radii)),radii);v=[];f=[]
    for i,c in enumerate(p):
        d=p[min(i+1,len(p)-1)]-p[max(0,i-1)];d/=np.linalg.norm(d);a=np.cross(d,[1,0,0]);a/=np.linalg.norm(a);b=np.cross(d,a)
        for k in range(sides):v.append(c+r[i]*(a*math.cos(2*math.pi*k/sides)+b*math.sin(2*math.pi*k/sides)))
    for i in range(len(p)-1):
        for k in range(sides):a=i*sides+k;b=i*sides+(k+1)%sides;c=a+sides;d=b+sides;f.extend([[a,b,c],[b,d,c]])
    for i in [0,len(p)-1]:
        c=len(v);v.append(p[i]);f.extend([[c,i*sides+k,i*sides+(k+1)%sides] for k in range(sides)])
    add(node,mat,v,f)
root=group('ANI-001');body=group('body',root,(0,1.65,0))
# Continuous body with shoulder hump and smaller rump.
rings=[(-1.48,.02,.02,.25),(-1.34,.40,.44,.28),(-1.05,.70,.72,.28),(-.58,.85,.85,.29),(0,.88,.97,.36),(.48,.82,1.04,.47),(.87,.64,.85,.47),(1.19,.43,.48,.41),(1.30,.04,.05,.38)]
v=[];f=[];N=32
for z,rx,ry,y in rings:
    for k in range(N):a=k*2*math.pi/N;v.append([rx*math.cos(a),y+ry*math.sin(a),z])
for j in range(len(rings)-1):
    for k in range(N):a=j*N+k;b=j*N+(k+1)%N;f.extend([[a,a+N,b],[b,a+N,b+N]])
add(body,'mammothFur',v,f)
head=group('head',body,(0,.58,1.04));ell(head,'mammothFur',(0,.05,.10),(.56,.65,.59),3);ell(head,'mammothSkin',(0,-.26,.46),(.40,.27,.25))
for s in [-1,1]:
    ell(head,'mammothFur',(s*.46,.03,-.05),(.12,.30,.30),1);ell(head,'eye',(s*.465,.12,.34),(.046,.039,.037),1)
    tube(head,'ivory',[[s*.34,-.23,.41],[s*.52,-.49,.89],[s*.66,-.55,1.31],[s*.67,-.30,1.68],[s*.59,.05,1.85],[s*.43,.33,1.83]],[.118,.105,.085,.063,.035,.005],12,4)
trunk=group('trunk',head,(0,-.22,.55));tube(trunk,'mammothSkin',[[0,0,0],[0,-.36,.15],[0,-.78,.24],[0,-1.16,.30],[0,-1.43,.48],[0,-1.48,.65]],[.23,.19,.15,.13,.115,.10],16,4)
for i in range(4):
    x=(-.49,.49)[i//2];z=(-.79,.70)[i%2];leg=group('leg'+str(i),root,(x,1.69,z));tube(leg,'mammothFur',[[0,.20,0],[0,-.25,0],[0,-.66,.025],[0,-.96,-.01],[0,-1.40,0]],[.32,.30,.23,.19,.22],16,3);ell(leg,'mammothSkin',(0,-1.51,.045),(.25,.18,.28),2)
    for k in range(3):ell(leg,'ivory',((k-1)*.095,-1.58,.264),(.039,.035,.025),1)
tail=group('tail',body,(0,.35,-1.40));tube(tail,'mammothFur',[[0,0,0],[0,-.27,-.21],[0,-.61,-.26]],[.086,.065,.045],8,3)
# Fur cards root on ellipsoidal surface; directed downward, slight outward curvature.
def coat(node,count,center,radii,zone):
    verts=[];faces=[];uv=[]
    for i in range(count):
        az=i*2.399963;h=(i+.5)/count*2-1;rad=math.sqrt(max(0,1-h*h));n=np.array([rad*math.cos(az),h,rad*math.sin(az)]);anchor=np.array(center)+np.array(radii)*n
        if zone=='body' and h<-.65:continue
        if zone=='head' and n[2]>.55 and h<.35:continue
        tangent=np.cross([0,1,0],n);tangent/=max(1e-6,np.linalg.norm(tangent));width=rng.uniform(.09,.17) if zone=='body' else rng.uniform(.045,.085)
        length=rng.uniform(.22,.49) if zone=='body' else rng.uniform(.14,.28);flow=np.array([0,-1,-.12])+n*.32;flow/=np.linalg.norm(flow)
        # Two segments create draped tuft, not spikes.
        start=len(verts);w=tangent*width/2;mid=anchor+flow*length*.53+n*.045;end=anchor+flow*length+n*.075
        verts.extend([anchor-w,anchor+w,mid-w*.8,mid+w*.8,end-w*.35,end+w*.35]);uv.extend([[0,0],[1,0],[0,.52],[1,.52],[0,1],[1,1]]);faces.extend([[start,start+2,start+1],[start+1,start+2,start+3],[start+2,start+4,start+3],[start+3,start+4,start+5]])
    add(node,'furCards',verts,faces,uv)
coat(body,460,(0,.36,-.16),(.85,.89,1.15),'body');coat(body,170,(0,.50,.53),(.71,.91,.72),'body');coat(head,110,(0,.06,.10),(.56,.65,.59),'head')
# Export GLB, one mesh per articulated node, shared material maps.
buf=bytearray();views=[];access=[];meshes=[]
def acc(a,typ,component,target,limits=False):
    a=np.ascontiguousarray(a);buf.extend(b'\0'*((-len(buf))%4));off=len(buf);buf.extend(a.tobytes());views.append({'buffer':0,'byteOffset':off,'byteLength':a.nbytes,'target':target});d={'bufferView':len(views)-1,'componentType':component,'count':len(a),'type':typ}
    if limits:d.update(min=a.min(axis=0).tolist(),max=a.max(axis=0).tolist())
    access.append(d);return len(access)-1
tri=0;fur=0
for node in range(len(nodes)):
    prim=[]
    for (nd,m),items in parts.items():
        if nd!=node:continue
        v=[];n=[];f=[];uv=[];offset=0
        for vv,nn,ff,uu in items:v.extend(vv);n.extend(nn);f.extend((ff+offset).reshape(-1));uv.extend(uu);offset+=len(vv);tri+=len(ff);fur+=len(ff) if m=='furCards' else 0
        if m=='furCards':
            cards=np.array(f,dtype='<u4').reshape(-1,12);f=cards[rng.permutation(len(cards))].reshape(-1)
        prim.append({'attributes':{'POSITION':acc(np.array(v,dtype='<f4'),'VEC3',5126,34962,True),'NORMAL':acc(np.array(n,dtype='<f4'),'VEC3',5126,34962),'TEXCOORD_0':acc(np.array(uv,dtype='<f4'),'VEC2',5126,34962)},'indices':acc(np.array(f,dtype='<u4'),'SCALAR',5125,34963),'material':list(materials).index(m)})
    if prim:nodes[node]['mesh']=len(meshes);meshes.append({'name':nodes[node]['name']+' surface','primitives':prim})
g={'asset':{'version':'2.0','generator':'ARKHE mammoth 0.0.6'},'scene':0,'scenes':[{'nodes':[0]}],'nodes':nodes,'meshes':meshes,'materials':[{'name':m,'pbrMetallicRoughness':{'baseColorFactor':list(c),'metallicFactor':0,'roughnessFactor':.86}} for m,c in materials.items()],'buffers':[{'byteLength':len(buf)}],'bufferViews':views,'accessors':access};attach(g,buf,views,'mammoth')
j=json.dumps(g,separators=(',',':')).encode();j+=b' '*((-len(j))%4);out=struct.pack('<4sII',b'glTF',2,28+len(j)+len(buf))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf
path=ROOT/'tools/source-models/ANI-001.glb';path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(out);print(path.name,len(out),'triangles',tri,'fur',fur)
