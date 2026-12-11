import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
for(const [d,fn] of [['pt','applyEditorialRealPt'],['inf','applyEditorialRealInfo'],['const','applyEditorialRealConst']]){
 const p='disciplinas/'+d+'/js/data/questions.js';
 let s=await fs.readFile(p,'utf8');
 if(s.includes('import {applyFundamentos2E3}'))continue;
 const old='export const QUESTIONS = '+fn+'(ORIGINAL_QUESTIONS);';
 assert.ok(s.includes(old),d);
 s="import {applyFundamentos2E3} from '../../../../js/data/editorial/fundamentos-2e3.js';\n"+s.replace(old,'export const PRE_2E3_QUESTIONS = '+fn+'(ORIGINAL_QUESTIONS);\nexport const QUESTIONS = applyFundamentos2E3('+JSON.stringify(d)+',PRE_2E3_QUESTIONS);');
 await fs.writeFile(p,s);
}
