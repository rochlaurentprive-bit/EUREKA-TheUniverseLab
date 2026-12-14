import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {missionStyle,trophies} from '../www/themes/release.mjs';
const html=readFileSync('www/index.html','utf8');
const ids=[...html.matchAll(/THEMES\[\d\]\.m=\[([^\n]+)\];/g)].flatMap(m=>[...m[1].matchAll(/'([a-z0-9_]+)'/g)].map(x=>x[1]));
assert(ids.length>100);for(const id of ids){const s=missionStyle(id);assert.deepEqual(s,missionStyle(id));assert(s.facets>=5&&s.facets<=9);assert(Number.isFinite(s.angle));}
assert(new Set(ids.map(id=>missionStyle(id).seed)).size===new Set(ids).size);
assert.deepEqual(trophies({planets:[{id:'a',total:3,completed:0,mastered:0},{id:'b',total:3,completed:1,mastered:0},{id:'c',total:3,completed:3,mastered:1},{id:'d',total:3,completed:3,mastered:3}]}).map(x=>x.level),[0,1,2,3]);
console.log('Mission identity and trophy rules passed; no WebGL or Android execution.');
