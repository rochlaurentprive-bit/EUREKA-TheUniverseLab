import {addMissionEmblem} from './release.mjs';
import {buildPlanet,PLANET_IDS} from './planet-scenes.mjs';
// Peripheral exhibits, independent of the experiment root and its raycasting.
export function buildLabScenery(THREE,parent,id,world,accent,missionId=null){
 if(!PLANET_IDS.includes(id))return {update(){}};
 const motions=[]; const neon=world==='kpop';
 for(let i=0;i<2;i++){
  const exhibit=new THREE.Group();parent.add(exhibit);
  exhibit.position.set(i?6.6:-6.6,-1.15,-3.6);exhibit.scale.setScalar(.85);
  motions.push(buildPlanet(THREE,exhibit,id,world,accent));
  if(missionId)motions.push(addMissionEmblem(THREE,exhibit,missionId,world,accent));
  const material=new THREE.MeshStandardMaterial({color:neon?0x48366e:0x73684e,roughness:neon?.35:.85,metalness:neon?.45:0});
  const pedestal=new THREE.Mesh(new THREE.CylinderGeometry(.85,1.05,.48,12),material);pedestal.position.y=-.35;exhibit.add(pedestal);
 }
 return {update(dt,time){for(const m of motions)m.update(dt,time)}};
}
