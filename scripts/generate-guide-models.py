"""Original stylised guide outfits, exported as textured GLB assets."""
from pathlib import Path
import trimesh as tm
import numpy as np
from PIL import Image, ImageDraw
from trimesh.visual.texture import TextureVisuals
from trimesh.visual.material import PBRMaterial
out=Path('www/themes/models');out.mkdir(exist_ok=True)
def model(name,base,accent,pants):
 s=tm.Scene()
 def part(label,mesh,color,position,texture=False):
  mesh.apply_translation(position)
  if texture:
   im=Image.new('RGB',(128,128),color);d=ImageDraw.Draw(im)
   for y in range(0,128,4):d.line((0,y,128,y),fill=tuple(max(0,c-12) for c in color))
   v=mesh.vertices; uv=np.column_stack(((np.arctan2(v[:,2],v[:,0])+np.pi)/(2*np.pi),(v[:,1]-v[:,1].min())/max(np.ptp(v[:,1]),.001)))
   mesh.visual=TextureVisuals(uv=uv,material=PBRMaterial(baseColorTexture=im,roughnessFactor=.75,metallicFactor=.05))
  else:mesh.visual.face_colors=[*color,255]
  s.add_geometry(mesh,node_name=label,geom_name=label)
 def ell(label,scale,pos,color,tex=False):
  m=tm.creation.icosphere(subdivisions=3);m.apply_scale(scale);part(label,m,color,pos,tex)
 ell('jacket',(.33,.47,.25),(0,-.025,0),base,True)
 for side in [-1,1]:
  ell('trouser'+str(side),(.105,.22,.11),(side*.13,-.60,0),pants,True)
  ell('boot'+str(side),(.115,.08,.17),(side*.13,-.83,.045),pants)
  ell('lapel'+str(side),(.055,.20,.025),(side*.11,.18,.24),accent)
 for y in [-.20,-.06,.08]:ell('button'+str(y),(.023,.023,.012),(0,y,.25),accent)
 ell('badge',(.05,.05,.016),(.18,.13,.22),accent)
 (out/(name+'.glb')).write_bytes(s.export(file_type='glb'))
for args in [('felix',(34,37,49),(193,215,240),(27,29,39)),('max',(211,194,153),(67,106,77),(54,69,55)),('lina-kpop',(219,200,245),(120,72,190),(62,44,91)),('lina-enchanted',(229,212,176),(80,130,89),(61,85,66))]:model(*args)
