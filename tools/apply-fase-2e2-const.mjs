import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const file='disciplinas/const/js/data/questions.js';
let data=await fs.readFile(file,'utf8');
if(!data.includes('import {applyEditorialRealConst}')){
 const anchor="import { CONST_REAL_LOTE_11 } from './constitucional/questoes-reais-lote-11.js';";
 assert.ok(data.includes(anchor));
 data=data.replace(anchor,anchor+"\nimport {applyEditorialRealConst} from './editorial/real-editorial-2e2.js';");
 assert.ok(data.includes('export const QUESTIONS = ['));
 data=data.replace('export const QUESTIONS = [','export const ORIGINAL_QUESTIONS = [');
 const end='export const questionsForModule = id => QUESTIONS.filter(q=>q.moduleId===id);';
 assert.ok(data.includes(end));
 data=data.replace(end,'export const QUESTIONS = applyEditorialRealConst(ORIGINAL_QUESTIONS);\n'+end);
 await fs.writeFile(file,data);
}
