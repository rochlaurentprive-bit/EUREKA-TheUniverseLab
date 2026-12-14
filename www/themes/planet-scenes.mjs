import {surfaceTexture} from './ultimate.mjs';
// Procedural miniature scenery. No external assets, textures or network calls.
export const PLANET_IDS=['chem','force','elec','light','space','life','earth','math','tech'];
export function buildPlanet(THREE,parent,id,world,accent){
 const neon=world==='kpop', animated=[]; const palette=new THREE.Color(accent);
 const mat=(color,glow=false)=>new THREE.MeshStandardMaterial({color,roughness:neon?.3:.85,metalness:neon?.4:0,flatShading:true,emissive:glow?color:0,emissiveIntensity:glow?(neon?.65:.25):0});
 const base=mat(neon?0x302450:0x746553),top=mat(neon?0x51417b:0x65965a),bright=mat(palette,true),white=mat(neon?0xc7eaff:0xffe6b5,true),dark=mat(neon?0x241d42:0x594634);
 for(const [m,kind] of [[base,'rock'],[top,'ground'],[dark,'structure']]){const texture=surfaceTexture(THREE,world,kind);if(texture)m.map=texture;}
 const mesh=(g,m,x=0,y=0,z=0,p=parent)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o;};
 const box=(w,h,d,m,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
 const ring=(r,t,m,x,y,z,p)=>{const o=mesh(new THREE.TorusGeometry(r,t,6,32),m,x,y,z,p);o.rotation.x=Math.PI/2;return o;};
 const crystal=(r,m,x,y,z,p)=>mesh(new THREE.OctahedronGeometry(r),m,x,y,z,p);
 const spin=(o,axis='y',speed=.5)=>animated.push({o,axis,speed});
 for(let j=0;j<2;j++){
  const a=j*Math.PI+.4;const island=new THREE.Group();parent.add(island);island.position.set(Math.cos(a)*1.48,.35,Math.sin(a)*1.48);island.rotation.y=-a;
  const foot=mesh(new THREE.ConeGeometry(.38,.62,neon?6:8),base,0,-.32,0,island);foot.rotation.z=Math.PI;
  mesh(new THREE.CylinderGeometry(.4,.32,.09,neon?6:12),top,0,0,0,island);
  if(neon){ring(.43,.012,bright,0,.03,0,island);for(let k=0;k<6;k++){const a=k*Math.PI/3;box(.055,.12,.055,white,Math.cos(a)*.35,.07,Math.sin(a)*.35,island);}}
  else {for(let k=0;k<5;k++){const a=k*2.39996;const x=Math.cos(a)*.31,z=Math.sin(a)*.31;mesh(new THREE.ConeGeometry(.055,.16,5),top,x,.11,z,island);mesh(new THREE.SphereGeometry(.023,6,5),white,x,.19,z,island);}}
  // Living scenery: small animated water streams or illuminated towers.
  if(neon){for(let k=0;k<3;k++){const a=k*2.094;const x=Math.cos(a)*.29,z=Math.sin(a)*.29;box(.045,.22,.045,dark,x,.15,z,island);const halo=ring(.045,.008,bright,x,.28,z,island);spin(halo,'z',.35);}}
  else {const water=mat(0x75cfe8,true);for(let k=0;k<4;k++){const d=mesh(new THREE.SphereGeometry(.024,6,5),water,.34,.1-k*.13,0,island);animated.push({o:d,fall:true,offset:k/4});}}
  switch(id){
   case 'chem': for(let k=0;k<4;k++){const a=k*1.57;const c=crystal(.12+k*.025,bright,Math.cos(a)*.19,.17+k*.035,Math.sin(a)*.19,island);c.rotation.z=a*.3;}break;
   case 'force': {box(.08,.35,.08,dark,0,.2,0,island);const arm=new THREE.Group();island.add(arm);arm.position.y=.38;box(.65,.055,.08,white,0,0,0,arm);for(const x of [-.27,.27])crystal(.1,bright,x,-.1,0,arm);spin(arm,'y',.65);break;}
   case 'elec': {box(.09,.4,.09,dark,0,.22,0,island);const rotor=new THREE.Group();island.add(rotor);rotor.position.y=.43;for(let k=0;k<3;k++){const b=box(.045,.28,.05,white,0,0,0,rotor);b.rotation.z=k*2.094;b.position.set(-Math.sin(b.rotation.z)*.14,Math.cos(b.rotation.z)*.14,0);}spin(rotor,'z',1.2);break;}
   case 'light': {const prism=mesh(new THREE.CylinderGeometry(.17,.17,.42,3),bright,0,.25,0,island);spin(prism,'y',.45);for(let k=0;k<3;k++){const ray=box(.025,.025,.32,mat([0xff647d,0xffdb65,0x65bfff][k],true),0,.15+k*.08,.22,island);ray.rotation.y=(k-1)*.35;}break;}
   case 'space': {mesh(new THREE.SphereGeometry(.21,16,12),white,0,.25,0,island);const r=ring(.29,.018,bright,0,.25,0,island);r.rotation.x=.8;spin(r,'z',.35);break;}
   case 'life': for(let k=0;k<3;k++){const x=(k-1)*.19;mesh(new THREE.CylinderGeometry(.025,.04,.22,5),dark,x,.14,0,island);mesh(new THREE.IcosahedronGeometry(.13,0),neon?bright:top,x,.3,0,island);}break;
   case 'earth': {mesh(new THREE.ConeGeometry(.28,.44,7),base,0,.25,0,island);const water=mat(neon?0x62eaff:0x79cfea,true);for(let k=0;k<5;k++){const d=mesh(new THREE.SphereGeometry(.035,8,6),water,.23,.1-k*.12,.12,island);animated.push({o:d,fall:true,offset:k/5});}break;}
   case 'math': {for(let k=0;k<3;k++){const c=mesh(new THREE.IcosahedronGeometry(.11+k*.045,0),k%2?white:bright,0,.15+k*.17,0,island);spin(c,'y',.35+k*.2);}break;}
   case 'tech': for(let k=0;k<4;k++){const x=(k%2-.5)*.24,z=(Math.floor(k/2)-.5)*.24,h=.2+k*.09;box(.15,h,.15,dark,x,h/2+.04,z,island);box(.09,.025,.09,bright,x,h+.05,z,island);for(let y=.12;y<h;y+=.1)box(.1,.025,.012,white,x,y,z+.08,island);}break;
  }
 }
 // Distinct atmosphere for each planet; soft continuous glow, no flashing.
 if(neon){const r=ring(1.22,.012,bright,0,0,0);r.rotation.set(.65,.4,0);spin(r,'z',.15);}
 return {update(dt,time){for(const a of animated){if(a.fall)a.o.position.y=.18-((time*.55+a.offset)%1)*.72;else a.o.rotation[a.axis]+=dt*a.speed;}}};
}
