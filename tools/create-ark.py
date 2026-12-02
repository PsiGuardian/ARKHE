"""Original parametric ARK-001 model; authoring source, not a patch installer.
Requires Python, NumPy and trimesh. Output is checked into the delivered archive.
"""
from pathlib import Path
import random, numpy as np, trimesh
from trimesh.visual.material import PBRMaterial
from trimesh.visual import TextureVisuals
ROOT=Path(__file__).resolve().parents[1]
rng=random.Random(27491)
parts={}
materials={
 'obsidian':([24,29,30,255],.52,.62,None),
 'frame':([48,54,55,255],.62,.49,None),
 'maze':([103,109,107,255],.58,.44,None),
 'edge':([65,72,72,255],.72,.38,None),
 'door':([255,205,93,255],.08,.35,[1,.65,.10]),
 'circuits':([255,163,43,255],.35,.4,[1,.32,.025]),
}
def box(name, pos, size, angle=0, vertical=True):
    m=trimesh.creation.box(extents=size)
    m.apply_translation(pos)
    if angle:
        m.apply_transform(trimesh.transformations.rotation_matrix(angle,[0,1,0]))
    parts.setdefault(name,[]).append(m)
# Body rests on y=0, local front +Z. Maze is raised over a recessed substrate.
box('obsidian',(0,2.65,0),(5.16,5.30,5.16))
for face in range(4):
    a=face*np.pi/2
    for y in (.16,5.14): box('frame',(0,y,2.625),(5.28,.25,.16),a)
    for x in (-2.51,2.51): box('frame',(x,2.65,2.63),(.22,5.14,.18),a)
    # randomized spanning tree in 12 x 12, walls left behind; each panel has different pattern
    n=12; cell=.385; xmin=-n*cell/2; ymin=.34
    visited={(0,0)}; stack=[(0,0)]; passages=set()
    while stack:
        i,j=stack[-1]; candidates=[(k,l) for k,l in [(i+1,j),(i-1,j),(i,j+1),(i,j-1)] if 0<=k<n and 0<=l<n and (k,l) not in visited]
        if not candidates: stack.pop(); continue
        p=rng.choice(candidates); passages.add(frozenset(((i,j),p)));visited.add(p);stack.append(p)
    def segment(x,y,sx,sy):
        if face==0 and abs(x)<.68+sx/2 and y-sy/2<2.8: return
        box('maze',(x,y,2.65),(sx,sy,.14),a)
    for i in range(n):
      for j in range(n):
        x=xmin+i*cell; y=ymin+j*cell
        if i==0 or frozenset(((i,j),(i-1,j))) not in passages: segment(x,y+cell/2,.095,cell+.095)
        if j==0 or frozenset(((i,j),(i,j-1))) not in passages: segment(x+cell/2,y,cell+.095,.095)
        if i==n-1: segment(x+cell,y+cell/2,.095,cell+.095)
        if j==n-1: segment(x+cell/2,y+cell,cell+.095,.095)
        if (i*7+j*3+face)%29==0 and not(face==0 and abs(x)<.8 and y<2.8): box('circuits',(x+.17,y+.17,2.735),(.12,.032,.025),a)
    # horizontal subdivision and narrow metallic insets
    for y in (1.4,3.8):
        if face==0 and y<2.8: continue
        box('edge',(0,y,2.735),(4.74,.045,.035),a)
# Tall luminous door with layered jambs
box('frame',(0,1.42,2.69),(1.38,2.84,.22));box('obsidian',(0,1.37,2.82),(1.05,2.70,.07));box('door',(0,1.34,2.87),(.78,2.60,.045))
for x in (-.57,.57): box('edge',(x,1.41,2.86),(.14,2.82,.13))
box('edge',(0,2.84,2.86),(1.28,.15,.13))
# Roof: three nested bands and central emitter, not a flat blank face
for radius in (2.31,1.85,1.39,.94,.46):
  for s in (-1,1):
    box('maze',(s*radius,5.35,0),(.105,.1,2*radius))
    box('maze',(0,5.35,s*radius),(2*radius,.1,.105))
box('circuits',(0,5.365,0),(.36,.09,.36))
scene=trimesh.Scene()
for name,meshes in parts.items():
    mesh=trimesh.util.concatenate(meshes)
    mesh.unmerge_vertices()  # flat face normals preserve the carved edges
    color,metal,rough,em=materials[name]
    material=PBRMaterial(name=name,baseColorFactor=color,metallicFactor=metal,roughnessFactor=rough,emissiveFactor=em)
    mesh.visual=TextureVisuals(material=material)
    scene.add_geometry(mesh,node_name=name,geom_name=name)
path=ROOT/'web/assets/models/ARK-001.glb'
path.write_bytes(scene.export(file_type='glb',include_normals=True))
print(path.name, path.stat().st_size, 'bytes;', sum(len(m.faces) for m in scene.geometry.values()),'triangles;',scene.bounds.tolist())
