import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const file='disciplinas/inf/js/data/questions.js';
let data=await fs.readFile(file,'utf8');
if(!data.includes('import {applyEditorialRealInfo}')){
 const anchor="import { INF_REAL_LOTE_09_QUESTIONS } from './informatica/questoes-reais-lote-09.js';";
 assert.ok(data.includes(anchor));
 data=data.replace(anchor,anchor+"\nimport {applyEditorialRealInfo} from './editorial/real-editorial-2e2.js';");
 assert.ok(data.includes('export const QUESTIONS = Object.freeze(['));
 data=data.replace('export const QUESTIONS = Object.freeze([','export const ORIGINAL_QUESTIONS = Object.freeze([');
 const end='export const questionsForModule = id => QUESTIONS.filter(q => q.moduleId === id);';
 assert.ok(data.includes(end));
 data=data.replace(end,'export const QUESTIONS = applyEditorialRealInfo(ORIGINAL_QUESTIONS);\n'+end);
 await fs.writeFile(file,data);
}
