import {readFileSync,mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const html=readFileSync('www/index.html','utf8');
const dir=mkdtempSync(join(tmpdir(),'eureka-check-'));
try {const modules=[...html.matchAll(/<script\s+type="module"[^>]*>([\s\S]*?)<\/script>/g)];assert(modules.length);for(const [i,m] of modules.entries()){const f=join(dir,`${i}.mjs`);writeFileSync(f,m[1]);execFileSync(process.execPath,['--check',f],{stdio:'inherit'});}execFileSync(process.execPath,['--check','www/themes/dual-world.mjs'],{stdio:'inherit'});execFileSync(process.execPath,['--check','www/themes/cinematic.mjs'],{stdio:'inherit'});execFileSync(process.execPath,['--check','www/themes/planet-scenes.mjs'],{stdio:'inherit'});assert(html.includes("const KEY='eureka.v1'"));assert(html.includes('DW.update(dt,'));console.log('Static checks passed (not a browser or Android test).');}finally{rmSync(dir,{recursive:true,force:true})}
