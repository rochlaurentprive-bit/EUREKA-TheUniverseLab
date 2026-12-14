export const guideName=(world,gender)=>gender==='m'?(world==='kpop'?'Prof. Felix':'Prof. Max'):'Prof. Lina';
export const guidePalette=(world,gender)=>world==='kpop'?(gender==='m'?{coat:0x20232e,hair:0xe9d9a8,dark:0x343b50}:{coat:0xe9d8ff,hair:0x9162bc,dark:0x30214e}):{coat:0xf1e4c8,hair:gender==='m'?0x3b3029:0x7a3f1d,dark:0x304b42};
export function addFelixDetails(T,head,body,hair){
 const group=new T.Group();head.add(group);const outfit=new T.Group();body.add(outfit);
 const mesh=(parent,geo,mat,x,y,z)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m};
 const freckle=new T.MeshStandardMaterial({color:0x99624d,roughness:.9});
 for(const s of [-1,1])for(let i=0;i<5;i++){const x=s*(.10+i*.024),y=-.065+(i%2)*.018,z=Math.sqrt(Math.max(0,1-(x/.34)**2-(y/.36)**2))*.33+.004;mesh(group,new T.SphereGeometry(.008,6,5),freckle,x,y,z)}
 const silver=new T.MeshStandardMaterial({color:0xd9e4f7,metalness:.85,roughness:.25});
 for(const s of [-1,1]){mesh(group,new T.TorusGeometry(.035,.007,6,16),silver,s*.345,-.075,.035);const trim=mesh(outfit,new T.BoxGeometry(.035,.42,.025),silver,s*.13,.12,.32);trim.rotation.z=s*.24;}
 for(let i=0;i<5;i++){const lock=mesh(group,new T.SphereGeometry(1,12,8),hair,(i-2)*.085,.25,.25);lock.scale.set(.075,.16,.085);lock.rotation.z=-.42;}
 return {group,outfit};
}
