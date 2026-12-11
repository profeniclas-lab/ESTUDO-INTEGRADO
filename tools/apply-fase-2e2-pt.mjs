import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const file='disciplinas/pt/js/data/questions.js';
let data=await fs.readFile(file,'utf8');
if(!data.includes('import {applyEditorialRealPt}')){
 const anchor="import { PT_REAL_LOTE_19_UFT_QUESTIONS } from './portugues/questoes-reais-lote-19-uft.js';";
 assert.ok(data.includes(anchor));
 data=data.replace(anchor,anchor+"\nimport {applyEditorialRealPt} from './editorial/real-editorial-2e2.js';");
 assert.ok(data.includes('export const QUESTIONS = ['));
 data=data.replace('export const QUESTIONS = [','export const ORIGINAL_QUESTIONS = [');
 const end='export const questionsForModule = id => QUESTIONS.filter(q=>q.moduleId===id);';
 assert.ok(data.includes(end));
 data=data.replace(end,'export const QUESTIONS = applyEditorialRealPt(ORIGINAL_QUESTIONS);\n'+end);
 await fs.writeFile(file,data);
}
