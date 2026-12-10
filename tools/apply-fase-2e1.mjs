import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const path='js/data/questions.js';
let s=await fs.readFile(path,'utf8');
if(!s.includes('export const ORIGINAL_QUESTIONS')){
 assert.ok(s.includes('export const QUESTIONS = ['));assert.ok(s.includes('export const questionsForModule'));
 s="import { applyEditorialADM } from './editorial/adm-editorial.js';\n"+s.replace('export const QUESTIONS = [','export const ORIGINAL_QUESTIONS = [').replace('export const questionsForModule','export const QUESTIONS = applyEditorialADM(ORIGINAL_QUESTIONS);\nexport const questionsForModule');
 await fs.writeFile(path,s);
}
