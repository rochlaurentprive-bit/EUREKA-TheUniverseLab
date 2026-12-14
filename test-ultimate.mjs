import assert from 'node:assert/strict';
import {surfaceTexture,disposeLayer} from '../www/themes/ultimate.mjs';
assert.equal(surfaceTexture({},'ghibli','rock'),null);
let count=0;const shared={dispose(){count++}};const material={map:shared,dispose(){count++}};const geometry={dispose(){count++}};
disposeLayer({traverse(fn){fn({geometry,material});fn({geometry,material:[material]});}});assert.equal(count,3);
const ctx={fillRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){}};globalThis.document={createElement(){return {getContext(){return ctx}}}};
class CanvasTexture{constructor(c){this.canvas=c;}}
for(const w of ['ghibli','kpop']){const t=surfaceTexture({CanvasTexture,SRGBColorSpace:'srgb'},w,'rock');assert.equal(t.canvas.width,128);assert.equal(t.colorSpace,'srgb');}
console.log('Ultimate texture creation and shared-resource disposal passed (test doubles).');
