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
 if(key==='ghibli'){
 const forest=group(labLayer);forest.userData.lab=true;forest.userData.fixed=true;
 const bark=new THREE.MeshStandardMaterial({color:0x624b38,roughness:1}),leaf=new THREE.MeshStandardMaterial({color:0x638d52,roughness:.95}),leaf2=new THREE.MeshStandardMaterial({color:0x9db66b,roughness:1});
 const trunkGeo=new THREE.CylinderGeometry(.13,.25,3.2,9),crownGeo=new THREE.IcosahedronGeometry(1,2),rockGeo=new THREE.DodecahedronGeometry(1,0),rockMat=new THREE.MeshStandardMaterial({color:0x657b70,roughness:1});
 const crowns=[];
 for(let i=0;i<18;i++){const a=i*2.399963,r=10.4+(i%3)*1.3,x=Math.cos(a)*r,z=Math.sin(a)*r,h=1+(i%5)*.12;const trunk=mesh(forest,trunkGeo,bark,x,-.1,z);trunk.scale.y=h;
 const crown=new THREE.Group();crown.position.set(x,1.35*h,z);forest.add(crown);crowns.push(crown);
 for(let j=0;j<4;j++){const b=j*2.39996;const o=mesh(crown,crownGeo,j%2?leaf:leaf2,Math.cos(b)*.55,j*.34,Math.sin(b)*.55);o.scale.set(.9,1.1,.9);}
 const rock=mesh(forest,rockGeo,rockMat,x*.88,-1.45,z*.88);rock.scale.set(.55,.28,.4);rock.rotation.y=a;
 }
 const stream=new THREE.Group();forest.add(stream);const waterMat=new THREE.MeshStandardMaterial({color:0x398f9b,roughness:.24,metalness:.18,transparent:true,opacity:.88});const bankMat=new THREE.MeshStandardMaterial({color:0x73845c,roughness:1});const wood=new THREE.MeshStandardMaterial({color:0x956b42,roughness:.95});const glow=new THREE.MeshBasicMaterial({color:0xffcf78});
 const curve=new THREE.CatmullRomCurve3(Array.from({length:25},(_,i)=>{const a=-1.05+i/24*2.1;return new THREE.Vector3(Math.sin(a)*11,-1.59,Math.cos(a)*11)}));
 const ribbon=(width,offset,mat)=>{const p=[],idx=[];for(let i=0;i<=80;i++){const t=i/80,v=curve.getPoint(t),n=curve.getTangent(t);for(const side of [-1,1])p.push(v.x+n.z*width*side,v.y+offset,v.z-n.x*width*side);if(i<80){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();mat.side=THREE.DoubleSide;const o=new THREE.Mesh(g,mat);stream.add(o);return o;};
 ribbon(.95,-.035,bankMat);ribbon(.66,0,waterMat);
 const rippleMat=new THREE.MeshBasicMaterial({color:0xa6e5df,transparent:true,opacity:.48,depthWrite:false});const rippleGeo=new THREE.TorusGeometry(.16,.009,5,20);const ripples=[];for(let i=0;i<20;i++){const o=mesh(stream,rippleGeo,rippleMat,0,0,0);o.rotation.x=-Math.PI/2;ripples.push(o);}
 const bridge=new THREE.Group();bridge.position.set(0,-1.25,11);stream.add(bridge);const plankGeo=new THREE.BoxGeometry(1.05,.08,.23);for(let i=0;i<10;i++){const z=(i-4.5)*.24;const o=mesh(bridge,plankGeo,wood,0,.24*(1-(z/1.2)**2),z);o.rotation.x=-.32*z;}
 for(const side of [-1,1]){for(const z of [-1,0,1])mesh(bridge,new THREE.CylinderGeometry(.035,.045,.58,8),wood,side*.48,.35,z);const rail=mesh(bridge,new THREE.BoxGeometry(.06,.06,2.3),wood,side*.48,.62,0);}
 for(const x of [-.9,.9])for(const z of [9.5,12.5]){mesh(stream,new THREE.CylinderGeometry(.045,.07,1.05,8),wood,x,-1.05,z);mesh(stream,new THREE.BoxGeometry(.22,.28,.22),glow,x,-.42,z);mesh(stream,new THREE.ConeGeometry(.19,.13,4),wood,x,-.22,z);}
 const falls=new THREE.Group();falls.position.set(9.54,-1.59,5.48);falls.rotation.y=-.7;forest.add(falls);
 const cliffMat=new THREE.MeshStandardMaterial({color:0x64776b,roughness:1});for(let i=0;i<7;i++){const o=mesh(falls,rockGeo,cliffMat,(i%3-1)*.52,.35+Math.floor(i/3)*.65,-.48);o.scale.set(.65,.8,.55);o.rotation.y=i*1.7;}
 const fallMat=new THREE.MeshStandardMaterial({color:0x9bdedb,transparent:true,opacity:.65,roughness:.22,side:THREE.DoubleSide,depthWrite:false});const sheet=mesh(falls,new THREE.PlaneGeometry(.65,1.8,8,16),fallMat,0,.92,.05);const dropsN=64,dropPos=new Float32Array(dropsN*3),dropGeo=new THREE.BufferGeometry();dropGeo.setAttribute('position',new THREE.BufferAttribute(dropPos,3));const drops=new THREE.Points(dropGeo,new THREE.PointsMaterial({color:0xc9f5ef,size:.065,transparent:true,opacity:.8,depthWrite:false}));drops.frustumCulled=false;falls.add(drops);
 const butterflies=[];const wingGeo=new THREE.SphereGeometry(1,12,8);const bodyGeo=new THREE.CapsuleGeometry(.025,.12,4,8);const bodyMat=new THREE.MeshStandardMaterial({color:0x483a35});const wingMats=[0xffbf72,0x93d9cb,0xe9a8c9].map(color=>new THREE.MeshStandardMaterial({color,roughness:.75}));for(let i=0;i<9;i++){const b=new THREE.Group();forest.add(b);mesh(b,bodyGeo,bodyMat,0,0,0).rotation.x=Math.PI/2;const wings=[];for(const side of [-1,1]){const pivot=new THREE.Group();b.add(pivot);const w=mesh(pivot,wingGeo,wingMats[i%3],side*.095,0,0);w.scale.set(.105,.014,.15);wings.push({pivot,side});}butterflies.push({b,wings});}
 const cabin=new THREE.Group();cabin.position.set(-8.8,-1.55,-6.8);cabin.rotation.y=.65;forest.add(cabin);
 const plaster=new THREE.MeshStandardMaterial({color:0xe1c79b,roughness:.95}),roofMat=new THREE.MeshStandardMaterial({color:0x526b4c,roughness:1}),frameMat=new THREE.MeshStandardMaterial({color:0x664630,roughness:.95});
 mesh(cabin,new THREE.BoxGeometry(2.4,1.8,1.9),plaster,0,.9,0);
 for(const side of [-1,1]){const roof=mesh(cabin,new THREE.BoxGeometry(1.65,.13,2.25),roofMat,side*.64,2.04,0);roof.rotation.z=-side*.48;for(const z of [-.96,.96])mesh(cabin,new THREE.BoxGeometry(.13,1.8,.13),frameMat,side*1.14,.9,z);}
 mesh(cabin,new THREE.BoxGeometry(.58,1.15,.08),frameMat,0,.575,.99);mesh(cabin,new THREE.SphereGeometry(.035,8,6),glow,.19,.57,1.05);
 const windowMat=new THREE.MeshBasicMaterial({color:0xffd69a});for(const x of [-.76,.76]){mesh(cabin,new THREE.BoxGeometry(.53,.57,.07),frameMat,x,1.08,.99);mesh(cabin,new THREE.BoxGeometry(.42,.46,.075),windowMat,x,1.08,1.025);mesh(cabin,new THREE.BoxGeometry(.035,.46,.09),frameMat,x,1.08,1.06);mesh(cabin,new THREE.BoxGeometry(.42,.035,.09),frameMat,x,1.08,1.06);}
 mesh(cabin,new THREE.BoxGeometry(.32,.85,.32),rockMat,.72,2.15,-.5);
 const observatory=new THREE.Group();observatory.position.set(1,-1.55,-11.2);forest.add(observatory);mesh(observatory,new THREE.CylinderGeometry(1.05,1.2,1.7,24),plaster,0,.85,0);mesh(observatory,new THREE.SphereGeometry(1.13,32,16,0,Math.PI*2,0,Math.PI/2),roofMat,0,1.7,0);mesh(observatory,new THREE.BoxGeometry(.55,1.1,.12),frameMat,0,.55,1.04);
 const telescope=new THREE.Group();telescope.position.set(0,2.5,0);observatory.add(telescope);const tube=mesh(telescope,new THREE.CylinderGeometry(.13,.19,1.35,20),frameMat,0,0,0);tube.rotation.z=-.65;const lens=mesh(telescope,new THREE.CylinderGeometry(.145,.145,.045,20),waterMat,.41,.54,0);lens.rotation.z=-.65;
 const skyLight=new THREE.HemisphereLight(0xffe4bd,0x405c48,.35);forest.add(skyLight);const sun=new THREE.DirectionalLight(0xffd49a,.35);sun.position.set(6,9,3);forest.add(sun);
 const skyDay=new THREE.Color(0xffe4bd),skyNight=new THREE.Color(0x779bd8),sunDay=new THREE.Color(0xffd49a),sunNight=new THREE.Color(0x849bdf);
 const moon=mesh(forest,new THREE.SphereGeometry(.55,24,16),new THREE.MeshBasicMaterial({color:0xfff0cc}),-9,6,-12);
 const starsN=100,starsPos=new Float32Array(starsN*3);for(let i=0;i<starsN;i++){const a=i*2.39996;starsPos.set([Math.cos(a)*17,5+(i%19)*.42,Math.sin(a)*17],i*3);}const starsGeo=new THREE.BufferGeometry();starsGeo.setAttribute('position',new THREE.BufferAttribute(starsPos,3));const starsMat=new THREE.PointsMaterial({color:0xe6efff,size:.08,transparent:true,opacity:0,depthWrite:false});forest.add(new THREE.Points(starsGeo,starsMat));
 const weatherN=240,weatherPos=new Float32Array(weatherN*6),weatherGeo=new THREE.BufferGeometry();weatherGeo.setAttribute('position',new THREE.BufferAttribute(weatherPos,3));const weatherMat=new THREE.LineBasicMaterial({color:0xb8dbe5,transparent:true,opacity:0,depthWrite:false});const rain=new THREE.LineSegments(weatherGeo,weatherMat);rain.frustumCulled=false;forest.add(rain);
 const cloudGroup=new THREE.Group();forest.add(cloudGroup);const cloudMat=new THREE.MeshStandardMaterial({color:0x9caeb7,transparent:true,opacity:.38,depthWrite:false,roughness:1});const cloudGeo=new THREE.SphereGeometry(1,16,10);for(let i=0;i<5;i++){const c=new THREE.Group();c.position.set((i-2)*5,6+i%2,-12);cloudGroup.add(c);for(let j=0;j<4;j++){const o=mesh(c,cloudGeo,cloudMat,(j-1.5)*.8,Math.sin(j)*.25,0);o.scale.set(1.2,.45,.65);}}
 const n=96,arr=new Float32Array(n*3),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(arr,3));const motes=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffe6a0,size:.075,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending}));motes.frustumCulled=false;forest.add(motes);
 const move=t=>{for(let i=0;i<n;i++){const a=i*2.39996+t*.045,r=7.8+(i%13)*.38;arr.set([Math.cos(a)*r,-.8+(i%17)*.23+.25*Math.sin(t*.8+i),Math.sin(a)*r],i*3);}geo.attributes.position.needsUpdate=true;for(let i=0;i<dropsN;i++){const u=(i/dropsN+t*.75)%1;dropPos.set([.29*Math.sin(i*12.7),1.85*(1-u),.07+.12*u*u],i*3);}dropGeo.attributes.position.needsUpdate=true;butterflies.forEach(({b,wings},i)=>{const a=i*2.39996+t*.15,r=8.5+Math.sin(t*.4+i)*.65;b.position.set(Math.cos(a)*r,.1+.45*Math.sin(t*.8+i),Math.sin(a)*r);b.rotation.y=-a;wings.forEach(({pivot,side})=>{pivot.rotation.z=side*.85*Math.sin(t*13+i);});});const wet=Math.max(0,Math.sin(t*Math.PI/65-.8));weatherMat.opacity=wet*.45;rain.visible=wet>.04;cloudMat.opacity=.15+wet*.38;cloudGroup.position.x=2*Math.sin(t*.025);if(rain.visible){for(let i=0;i<weatherN;i++){const x=Math.sin(i*12.9898)*13,z=Math.cos(i*78.233)*13,y=6-((i*.371+t*4)%8);weatherPos.set([x,y,z,x+.09,y-.38,z+.03],i*6);}weatherGeo.attributes.position.needsUpdate=true;}const daylight=(.5+.5*Math.cos(t*Math.PI/90))*(1-.28*wet);skyLight.color.copy(skyNight).lerp(skyDay,daylight);skyLight.intensity=.12+.23*daylight;sun.color.copy(sunNight).lerp(sunDay,daylight);sun.intensity=.08+.27*daylight;sun.position.set(8*Math.sin(t*Math.PI/90),4+5*daylight,5);starsMat.opacity=(1-daylight)*.85;moon.visible=daylight<.55;glow.color.setHSL(.105,.9,.55+.23*(1-daylight));telescope.rotation.y=.45*Math.sin(t*.12);windowMat.color.setHSL(.105,.85,.69+.045*Math.sin(t*.6));ripples.forEach((o,i)=>{const v=curve.getPoint((i/20+t*.035)%1);o.position.set(v.x,-1.565,v.z);o.scale.setScalar(.7+.3*Math.sin(t*2+i));});crowns.forEach((c,i)=>{c.rotation.z=.035*Math.sin(t*.8+i);c.rotation.x=.025*Math.cos(t*.6+i);});};move(0);forest.userData.motion={update(dt,t){move(t);}};
 }
 const ambient=group(G.scene);const n=key==='ghibli'?360:480;const positions=new Float32Array(n*3);for(let i=0;i<n;i++){const a=i*2.39996,r=5+(i%97)*.48;positions.set([Math.cos(a)*r,Math.sin(i*1.73)*12,Math.sin(a)*r],i*3)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));ambient.add(new THREE.Points(geo,new THREE.PointsMaterial({color:w.dust,size:key==='ghibli'?.09:.055,transparent:true,opacity:.7,depthWrite:false,blending:THREE.AdditiveBlending})));ambient.userData.spin=true;refreshExhibit();
 }
 return {apply,setLab(id,color,allowed,mission=null){discipline=id;missionId=mission;accent=color;allowExhibits=allowed;refreshExhibit();},update(dt,mode,eco=false){if(!eco&&!reduced)time+=dt;for(const {group} of layers){const lab=!!group.userData.lab;group.visible=!eco;if(!eco&&!reduced&&((mode==='lab')===lab)){if(!group.userData.fixed)group.rotation.y+=dt*(lab?.018:group.userData.spin?.025:.12);group.userData.motion?.update(dt,time);}}},get active(){return active;}};
}
