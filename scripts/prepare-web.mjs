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
writeFileSync('dist/index.html',html);
console.log('dist ready');
