import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const file='disciplinas/mat/js/data/questions.js';
let data=await fs.readFile(file,'utf8');
if(!data.includes('import {applyEditorialReal}')){
 const anchor="import {REAL_REVISION_LAYERS} from './question-versions-real.js';";
 assert.ok(data.includes(anchor));
 data=data.replace(anchor,anchor+"\nimport {applyEditorialReal} from './editorial/real-editorial-2e2.js';");
 const original='export const ACTIVE_REAL_QUESTIONS=Object.freeze(realActive);';
 assert.ok(data.includes(original));
 data=data.replace(original,`// Fotografia anterior à revisão qualitativa; conserva os comentários originais.
export const ORIGINAL_ACTIVE_REAL_QUESTIONS=Object.freeze(realActive);
export const ACTIVE_REAL_QUESTIONS=applyEditorialReal(ORIGINAL_ACTIVE_REAL_QUESTIONS);
for(const q of ACTIVE_REAL_QUESTIONS)assertRealQuestion(q);`);
 const all='export const ALL_QUESTION_VERSIONS=Object.freeze([...ACTIVE_QUESTIONS,...archived]);';
 assert.ok(data.includes(all));
 data=data.replace(all,`export const ORIGINAL_ALL_QUESTION_VERSIONS=Object.freeze([...ACTIVE_AUTHORIAL_QUESTIONS,...ORIGINAL_ACTIVE_REAL_QUESTIONS,...archived]);
export const ALL_QUESTION_VERSIONS=Object.freeze([...ACTIVE_QUESTIONS,...archived]);`);
 await fs.writeFile(file,data);
}
