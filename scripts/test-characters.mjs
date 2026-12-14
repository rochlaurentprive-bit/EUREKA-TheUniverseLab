import assert from 'node:assert/strict';
import {guideName,guidePalette} from '../www/themes/characters.mjs';
assert.equal(guideName('kpop','m'),'Prof. Felix');assert.equal(guideName('ghibli','m'),'Prof. Max');for(const w of ['kpop','ghibli',null])assert.equal(guideName(w,'f'),'Prof. Lina');assert.notEqual(guidePalette('kpop','m').hair,guidePalette('ghibli','m').hair);console.log('Guide names and palettes passed.');
