// Copies www/ to dist/ and vendors three.js locally so the APK works offline.
import {cpSync,mkdirSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
rmSync('dist',{recursive:true,force:true});
cpSync('www','dist',{recursive:true});
mkdirSync('dist/vendor/three',{recursive:true});
cpSync('node_modules/three/build','dist/vendor/three/build',{recursive:true});
cpSync('node_modules/three/examples/jsm','dist/vendor/three/examples/jsm',{recursive:true});
let html=readFileSync('dist/index.html','utf8');
html=html.replaceAll('https://cdn.jsdelivr.net/npm/three@0.160.0/','./vendor/three/');
writeFileSync('dist/index.html',html);
console.log('dist ready');
