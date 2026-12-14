// Original offline surface artwork. Textures are owned by the material's scene.
export function surfaceTexture(T,world,kind){
 if(!T.CanvasTexture||typeof document==='undefined')return null;
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');if(!x)return null;
 const neon=world==='kpop';x.fillStyle='#ffffff';x.fillRect(0,0,128,128);
 let seed=kind==='rock'?81:23;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 if(neon){x.strokeStyle='#a5a5a5';x.lineWidth=2;for(let i=0;i<128;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,128);x.moveTo(0,i);x.lineTo(128,i);x.stroke();}x.fillStyle='#d5d5d5';for(let i=8;i<128;i+=32)for(let j=8;j<128;j+=32)x.fillRect(i,j,16,2);}
 else {for(let i=0;i<1800;i++){const v=180+Math.floor(rnd()*76);x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(rnd()*128,rnd()*128,2+rnd()*5,1+rnd()*3);}}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}
export function disposeLayer(root){const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(o=>{if(o.geometry)gs.add(o.geometry);for(const m of (Array.isArray(o.material)?o.material:[o.material]))if(m){ms.add(m);if(m.map)ts.add(m.map);}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());ts.forEach(t=>t.dispose());}
