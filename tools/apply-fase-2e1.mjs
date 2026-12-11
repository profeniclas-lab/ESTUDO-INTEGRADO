import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const path='js/data/questions.js';
let s=await fs.readFile(path,'utf8');
if(!s.includes('export const ORIGINAL_QUESTIONS')){
 assert.ok(s.includes('export const QUESTIONS = ['));assert.ok(s.includes('export const questionsForModule'));
 s="import { applyEditorialADM } from './editorial/adm-editorial.js';\n"+s.replace('export const QUESTIONS = [','export const ORIGINAL_QUESTIONS = [').replace('export const questionsForModule','export const QUESTIONS = applyEditorialADM(ORIGINAL_QUESTIONS);\nexport const questionsForModule');
 await fs.writeFile(path,s);
}

const registry='js/data/editorial/adm-editorial.js';
let layer=await fs.readFile(registry,'utf8');
if(!layer.includes('import {EDITORIAL_07}')){
 const oldBatches='const batches=[EDITORIAL_01,EDITORIAL_02];';
 assert.ok(layer.includes(oldBatches));
 const imports=[3,4,5,6,7].map(i=>{const n=String(i).padStart(2,'0');return "import {EDITORIAL_"+n+"} from './adm-lote-editorial-"+n+".js';";}).join('\n');
 layer=layer.replace(oldBatches,imports+'\nconst batches=[EDITORIAL_01,EDITORIAL_02,EDITORIAL_03,EDITORIAL_04,EDITORIAL_05,EDITORIAL_06,EDITORIAL_07];');
 await fs.writeFile(registry,layer);
}

layer=await fs.readFile(registry,'utf8');
if(!layer.includes('import {EDITORIAL_11}')){
 const oldBatches='const batches=[EDITORIAL_01,EDITORIAL_02,EDITORIAL_03,EDITORIAL_04,EDITORIAL_05,EDITORIAL_06,EDITORIAL_07];';
 assert.ok(layer.includes(oldBatches));
 const imports=[8,9,10,11].map(i=>{const n=String(i).padStart(2,'0');return "import {EDITORIAL_"+n+"} from './adm-lote-editorial-"+n+".js';";}).join('\n');
 layer=layer.replace(oldBatches,imports+'\nconst batches=[EDITORIAL_01,EDITORIAL_02,EDITORIAL_03,EDITORIAL_04,EDITORIAL_05,EDITORIAL_06,EDITORIAL_07,EDITORIAL_08,EDITORIAL_09,EDITORIAL_10,EDITORIAL_11];');
 await fs.writeFile(registry,layer);
}

layer=await fs.readFile(registry,'utf8');
if(!layer.includes('import {EDITORIAL_14}')){
 const oldBatches='const batches=[EDITORIAL_01,EDITORIAL_02,EDITORIAL_03,EDITORIAL_04,EDITORIAL_05,EDITORIAL_06,EDITORIAL_07,EDITORIAL_08,EDITORIAL_09,EDITORIAL_10,EDITORIAL_11];';
 assert.ok(layer.includes(oldBatches));
 const imports=[12,13,14].map(i=>{const n=String(i).padStart(2,'0');return "import {EDITORIAL_"+n+"} from './adm-lote-editorial-"+n+".js';";}).join('\n');
 layer=layer.replace(oldBatches,imports+'\nconst batches=[EDITORIAL_01,EDITORIAL_02,EDITORIAL_03,EDITORIAL_04,EDITORIAL_05,EDITORIAL_06,EDITORIAL_07,EDITORIAL_08,EDITORIAL_09,EDITORIAL_10,EDITORIAL_11,EDITORIAL_12,EDITORIAL_13,EDITORIAL_14];');
 await fs.writeFile(registry,layer);
}

layer=await fs.readFile(registry,'utf8');
if(!layer.includes('import {EDITORIAL_19}')){
 const oldBatches='const batches=[EDITORIAL_01,EDITORIAL_02,EDITORIAL_03,EDITORIAL_04,EDITORIAL_05,EDITORIAL_06,EDITORIAL_07,EDITORIAL_08,EDITORIAL_09,EDITORIAL_10,EDITORIAL_11,EDITORIAL_12,EDITORIAL_13,EDITORIAL_14];';
 assert.ok(layer.includes(oldBatches));
 const imports=[15,16,17,18,19].map(i=>{const n=String(i).padStart(2,'0');return "import {EDITORIAL_"+n+"} from './adm-lote-editorial-"+n+".js';";}).join('\n');
 layer=layer.replace(oldBatches,imports+'\nconst batches=[EDITORIAL_01,EDITORIAL_02,EDITORIAL_03,EDITORIAL_04,EDITORIAL_05,EDITORIAL_06,EDITORIAL_07,EDITORIAL_08,EDITORIAL_09,EDITORIAL_10,EDITORIAL_11,EDITORIAL_12,EDITORIAL_13,EDITORIAL_14,EDITORIAL_15,EDITORIAL_16,EDITORIAL_17,EDITORIAL_18,EDITORIAL_19];');
 await fs.writeFile(registry,layer);
}
