import assert from 'node:assert/strict';
import {PLANET_IDS} from '../www/themes/planet-scenes.mjs';
import {buildLabScenery} from '../www/themes/lab-scenes.mjs';
class Node {constructor(){this.children=[];this.scale={setScalar(v){assert(Number.isFinite(v))}};this.position={x:0,y:0,z:0,set(x,y,z){Object.assign(this,{x,y,z})}};this.rotation={x:0,y:0,z:0,set(x,y,z){Object.assign(this,{x,y,z})}}}add(o){this.children.push(o)}}
class Mesh extends Node {constructor(g,m){super();this.geometry=g;this.material=m}}
class Geometry {constructor(...args){assert(args.every(Number.isFinite));this.args=args}}
const THREE={Group:Node,Mesh,Color:class {constructor(c){this.c=c}},MeshStandardMaterial:class {},BoxGeometry:Geometry,TorusGeometry:Geometry,OctahedronGeometry:Geometry,ConeGeometry:Geometry,CylinderGeometry:Geometry,SphereGeometry:Geometry,IcosahedronGeometry:Geometry};
for(const world of ['ghibli','kpop'])for(const id of PLANET_IDS){const root=new Node();const motion=buildLabScenery(THREE,root,id,world,0xffffff);assert(root.children.length>=2);for(let i=0;i<60;i++)motion.update(1/60,i/60);const visit=o=>{for(const k of ['x','y','z']){assert(Number.isFinite(o.position[k]));assert(Number.isFinite(o.rotation[k]))}o.children.forEach(visit)};visit(root)}
console.log('18 peripheral laboratory scenes constructed and animated using test doubles (not WebGL).');
