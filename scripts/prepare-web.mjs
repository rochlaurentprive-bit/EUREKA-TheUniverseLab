// Copies www/ to dist/, vendors three.js and the fonts locally so the APK works (and starts fast) offline.
import {cpSync,mkdirSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
rmSync('dist',{recursive:true,force:true});
cpSync('www','dist',{recursive:true});
mkdirSync('dist/vendor/three',{recursive:true});
cpSync('node_modules/three/build','dist/vendor/three/build',{recursive:true});
cpSync('node_modules/three/examples/jsm','dist/vendor/three/examples/jsm',{recursive:true});
mkdirSync('dist/fonts',{recursive:true});
let css='';
for(const [fam,pkg,ws] of [['Fredoka','fredoka',[500,600,700]],['Nunito','nunito',[400,600,800]]])for(const w of ws){
  const f=`${pkg}-latin-${w}-normal.woff2`;
  cpSync(`node_modules/@fontsource/${pkg}/files/${f}`,`dist/fonts/${f}`);
  css+=`@font-face{font-family:${fam};font-style:normal;font-weight:${w};font-display:swap;src:url(./fonts/${f}) format('woff2')}`;
}
let html=readFileSync('dist/index.html','utf8');
html=html.replaceAll('https://cdn.jsdelivr.net/npm/three@0.160.0/','./vendor/three/');
const n=html.length;
html=html.replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*/,'').replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/,`<style>${css}</style>`);
if(html.length===n||html.includes('fonts.googleapis.com'))throw new Error('font link not replaced');

function dualWorld(html){
 const replace=(a,b)=>{if(!html.includes(a))throw new Error('Dual world anchor missing: '+a.slice(0,90));html=html.replace(a,b)};
 replace('</head>',`<style>
 :root[data-world="forest"]{--bg:#142d30;--ink:#fff5da;--mut:#d4e4cb;--card:rgba(23,53,48,.94);--line:#b3d9a955;--acc:#ffdc91;--ok:#a5e8a4}
 :root[data-world="pop"]{--bg:#140b31;--ink:#fff0ff;--mut:#e1c4ff;--card:rgba(35,16,65,.94);--line:#e88cff66;--acc:#ff9eea;--ok:#66f4e3}
 :root[data-world="forest"] .btn{box-shadow:0 5px 0 #9c7139,0 8px 24px #0005}
 :root[data-world="pop"] .btn{box-shadow:0 5px 0 #a13c9e,0 0 24px #fa68e955}
 #worldGate{position:fixed;inset:0;z-index:49;display:grid;place-items:center;overflow:auto;background:radial-gradient(ellipse at top,#34465c,#090c20 75%);padding:24px;color:#fff}
 #worldGate[hidden]{display:none}
 #worldGate .wg{width:min(720px,100%);text-align:center}
 #worldGate .choices{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:18px;margin:24px 0}
 #worldGate button{position:relative;overflow:hidden;min-height:230px;border:1px solid #ffffff55;border-radius:28px;padding:24px;display:grid;place-content:center;gap:12px;box-shadow:0 18px 35px #0007;isolation:isolate}
 #worldGate button:before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(circle at 50% 32%,#fff5,transparent 55%);animation:worldGlow 5s ease-in-out infinite alternate}
 #worldGate button[data-w="forest"]{background:linear-gradient(145deg,#345f54,#102e36)}
 #worldGate button[data-w="pop"]{background:linear-gradient(145deg,#7b267c,#191345)}
 #worldGate .orb{font-size:64px;filter:drop-shadow(0 0 20px #fff8)}
 @keyframes worldGlow{to{transform:scale(1.6);opacity:.4}}
 </style></head>`);
 replace("const gName=()=>S.vg==='m'?'Prof. Max':'Prof. Lina';","const gName=()=>S.vg==='m'?(S.world==='pop'?'Felix':'Prof. Max'):'Prof. Lina';");
 replace("const coat=PM(0xf3f5fb","const coat=PM(S.world==='pop'?0x39245e:S.world==='forest'?0x779a73:0xf3f5fb");
 replace("0x7a3f1d:0x3b3029","0x7a3f1d:S.world==='pop'?0xe9d5a5:0x3b3029");
 replace("guideShow({t:S.vg==='m'?GT.introM:GT.introF})","guideShow({t:S.vg==='m'?(S.world==='pop'?['Salut, je suis Felix ! Prêt à explorer la science ?','Hi, I am Felix! Ready to explore science?']:GT.introM):GT.introF})");
 replace("['Prof. Max · masculine','Prof. Max · male']","S.world==='pop'?['Felix · masculine','Felix · male']:['Prof. Max · masculine','Prof. Max · male']");
 replace("['Prof. Max','Prof. Max']","S.world==='pop'?['Felix','Felix']:['Prof. Max','Prof. Max']");
 replace("<h2>${T(['Réglages','Settings'])}</h2>","<h2>${T(['Réglages','Settings'])}</h2><h3>${T(['Univers','World'])}</h3><div class=\"seg\">${opt('world','forest','Ghibli · Forest')}${opt('world','pop','K-Pop · Neon')}</div>");
 replace("if(b.dataset.k==='vg'){setProf();GD.first=true}","if(b.dataset.k==='world'){applyWorld();setProf();GD.first=true;guideSleep()}if(b.dataset.k==='vg'){setProf();GD.first=true}");
 replace("let GTm=0;function loop()",`const worldFX=new THREE.Group();G.scene.add(worldFX);
 function applyWorld(){
  const pop=S.world==='pop';document.documentElement.dataset.world=pop?'pop':'forest';
  G.scene.background.setHex(pop?0x170824:0x102e30);
  while(worldFX.children.length){const o=worldFX.children[0];worldFX.remove(o);o.geometry.dispose();o.material.dispose()}
  const rand=rng(731),n=pop?240:180,positions=new Float32Array(n*3),colors=new Float32Array(n*3);
  for(let i=0;i<n;i++){const a=rand()*6.283,r=28+rand()*55;positions.set([Math.cos(a)*r,(rand()-.5)*36,Math.sin(a)*r],i*3);const col=new THREE.Color(pop?(i%2?0xff55d9:0x56eaff):(i%2?0xe8e5a0:0x83dba0));colors.set([col.r,col.g,col.b],i*3)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));geo.setAttribute('color',new THREE.BufferAttribute(colors,3));worldFX.add(new THREE.Points(geo,new THREE.PointsMaterial({size:pop?.45:.3,vertexColors:true,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending})));
  for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(32+i*8,pop?.07:.035,6,96),new THREE.MeshBasicMaterial({color:pop?(i%2?0xff4bd8:0x55eaff):0x8dbd83,transparent:true,opacity:pop?.38:.12,depthWrite:false}));m.rotation.x=Math.PI/2+i*.12;m.position.y=-5-i*2;worldFX.add(m)}
 }
 function chooseWorld(){
  const gate=document.createElement('section');gate.id='worldGate';gate.setAttribute('role','dialog');gate.setAttribute('aria-modal','true');
  gate.innerHTML='<div class="wg"><h1>Eurêka · Dual World</h1><p>Choisis ton univers / Choose your world</p><div class="choices"><button data-w="forest"><span class="orb">🌿</span><h2>Ghibli · Forest</h2><span>Nature, magie et science</span></button><button data-w="pop"><span class="orb">✦</span><h2>K-Pop · Neon</h2><span>Felix, néons et science</span></button></div><p>Modifiable dans les réglages / Change in Settings</p></div>';
  document.body.append(gate);
  gate.addEventListener('click',e=>{const b=e.target.closest('button[data-w]');if(!b)return;S.world=b.dataset.w;if(S.world==='pop')S.vg='m';save();applyWorld();setProf();GD.first=true;gate.remove();if(!S.lang||!S.age)onboarding();else{$('gal').hidden=false;warp(2)}});
  gate.querySelector('button').focus();
 }
 let GTm=0;function loop()`);
 replace("GTm+=dt;guideUpdate(dt,GTm);","GTm+=dt;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)worldFX.rotation.y+=dt*.035;guideUpdate(dt,GTm);");
 replace("if(!S.lang||!S.age)onboarding();else{$('gal').hidden=false;warp(2)}\n}","if(!S.world)chooseWorld();else{applyWorld();if(!S.lang||!S.age)onboarding();else{$('gal').hidden=false;warp(2)}}\n}");
 return html;
}

html=dualWorld(html);
writeFileSync('dist/index.html',html);
console.log('dist ready');
