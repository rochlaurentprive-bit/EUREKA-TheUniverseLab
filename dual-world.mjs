import {disposeLayer} from './ultimate.mjs';
import {buildLabScenery} from './lab-scenes.mjs';
import {buildPlanet,PLANET_IDS} from './planet-scenes.mjs';
// Decorative scene layers only: mission geometry and scientific colours stay unchanged.
export const WORLDS={ghibli:{name:'Enchanted World',bg:0x102e35,lab:'#284b43',floor:0x26483e,dust:0xffe6a0},kpop:{name:'K-Pop Universe',bg:0x160b35,lab:'#38205d',floor:0x382050,dust:0xff9bea}};
export function createWorlds(THREE,G,LAB){
 const layers=[]; const labLayer=new THREE.Group(); LAB.scene.add(labLayer); LAB.base=LAB.scene.children.length; const palette=Object.keys(WORLDS);
 function clear(){for(const {parent,group} of layers.splice(0)){parent.remove(group);disposeLayer(group);}}
 function group(parent){const group=new THREE.Group();parent.add(group);layers.push({parent,group});return group;}
 function mesh(parent,geo,mat,x,y,z){const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);parent.add(o);return o;}
 let active=null,time=0,discipline=null,missionId=null,accent=0xffffff,allowExhibits=false,exhibit=null; const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false;
 function refreshExhibit(){
 if(exhibit){const i=layers.findIndex(x=>x.group===exhibit);if(i>=0)layers.splice(i,1);labLayer.remove(exhibit);disposeLayer(exhibit);exhibit=null;}
 if(!active||!discipline||!allowExhibits)return;exhibit=group(labLayer);exhibit.userData.lab=true;exhibit.userData.fixed=true;exhibit.userData.motion=buildLabScenery(THREE,exhibit,discipline,active,accent,missionId);
 }
 function apply(key){key=palette.includes(key)?key:'ghibli';if(active===key)return;active=key;clear();exhibit=null;const w=WORLDS[key];G.scene.background.set(w.bg);LAB.flo.material.color.set(w.floor);LAB.dust.material.color.set(w.dust);LAB.scan.material.color.set(w.dust);LAB.bgTint(w.lab);
 for(const [i,p] of G.pl.entries()){
  const a=group(p.grp);const color=new THREE.Color(p.mesh.material.emissive);p.mesh.material.roughness=key==='ghibli'?.92:.28;p.mesh.material.metalness=key==='ghibli'?0:.38;p.mesh.material.emissiveIntensity=key==='ghibli'?.09:.24;
  a.userData.motion=buildPlanet(THREE,a,PLANET_IDS[i],key,color);
 }
 // Peripheral scenery is outside the experiment area and never participates in its physics.
 const stage=group(labLayer);stage.userData.lab=true;
 const trim=new THREE.MeshBasicMaterial({color:key==='ghibli'?0xe6bc72:0xf58aff,transparent:true,opacity:.65});
 const solid=new THREE.MeshStandardMaterial({color:key==='ghibli'?0x557c61:0x49316e,roughness:key==='ghibli'?.9:.3,metalness:key==='ghibli'?0:.55});
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4,x=Math.cos(a)*8.5,z=Math.sin(a)*8.5;
  if(key==='ghibli'){
   mesh(stage,new THREE.CylinderGeometry(.13,.25,2.7,7),solid,x,-.2,z);
   mesh(stage,new THREE.IcosahedronGeometry(.85,1),solid,x,1.45,z);
   mesh(stage,new THREE.OctahedronGeometry(.13),trim,x,2.35,z);
  }else{
   const pillar=mesh(stage,new THREE.BoxGeometry(.23,3.8,.23),solid,x,.1,z);pillar.rotation.y=a;
   mesh(stage,new THREE.BoxGeometry(.08,3.5,.08),trim,x,.1,z);
   const ring=mesh(stage,new THREE.TorusGeometry(.48,.025,6,24),trim,x,2.15,z);ring.rotation.x=Math.PI/2;
  }
 }
 const ambient=group(G.scene);const n=key==='ghibli'?360:480;const positions=new Float32Array(n*3);for(let i=0;i<n;i++){const a=i*2.39996,r=5+(i%97)*.48;positions.set([Math.cos(a)*r,Math.sin(i*1.73)*12,Math.sin(a)*r],i*3)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));ambient.add(new THREE.Points(geo,new THREE.PointsMaterial({color:w.dust,size:key==='ghibli'?.09:.055,transparent:true,opacity:.7,depthWrite:false,blending:THREE.AdditiveBlending})));ambient.userData.spin=true;refreshExhibit();
 }
 return {apply,setLab(id,color,allowed,mission=null){discipline=id;missionId=mission;accent=color;allowExhibits=allowed;refreshExhibit();},update(dt,mode,eco=false){if(!eco&&!reduced)time+=dt;for(const {group} of layers){const lab=!!group.userData.lab;group.visible=!eco;if(!eco&&!reduced&&((mode==='lab')===lab)){if(!group.userData.fixed)group.rotation.y+=dt*(lab?.018:group.userData.spin?.025:.12);group.userData.motion?.update(dt,time);}}},get active(){return active;}};
}
