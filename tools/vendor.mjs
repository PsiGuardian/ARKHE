import {mkdir,copyFile,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const base=new URL('../',import.meta.url),vendor=new URL('web/vendor/three/',base);
const version=JSON.parse(await readFile(new URL('package.json',base),'utf8')).dependencies.three;
const files=['build/three.module.js','build/three.core.js','examples/jsm/loaders/GLTFLoader.js','examples/jsm/utils/BufferGeometryUtils.js','LICENSE'];
const hash=b=>createHash('sha256').update(b).digest('hex');
async function manifest(){return {version,files:Object.fromEntries(await Promise.all(files.map(async f=>[f,hash(await readFile(new URL(f,vendor)))])))};}
if(process.argv.includes('--check')){
 const expected=JSON.parse(await readFile(new URL('vendor-manifest.json',vendor),'utf8'));
 if(JSON.stringify(expected)!==JSON.stringify(await manifest()))throw Error('Three.js local vendor integrity/version mismatch');
 console.log('Three.js '+version+' : dépendance locale vérifiée');
}else{
 const installed=JSON.parse(await readFile(new URL('node_modules/three/package.json',base),'utf8')).version;
 if(version!==installed)throw Error(`Three.js version mismatch: ${installed} != ${version}`);
 for(const f of files){const dest=new URL(f,vendor);await mkdir(new URL('.',dest),{recursive:true});await copyFile(new URL('node_modules/three/'+f,base),dest);}
 await writeFile(new URL('vendor-manifest.json',vendor),JSON.stringify(await manifest(),null,2)+'\n');
}
