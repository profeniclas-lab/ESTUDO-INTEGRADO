import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const roots=['.','disciplinas/const','disciplinas/pt','disciplinas/inf','disciplinas/mat'],changed=[];
const D='$',T=String.fromCharCode(96);
for(const r of roots){
 const core=r==='.'?'../core/pedagogical-contract.js':'../../../../js/core/pedagogical-contract.js';
 for(const name of ['banco-questoes','simulados','exercises','review-errors']){
  const p=path.join(r,'js/features',name+'.js');let s=await fs.readFile(p,'utf8'),old=s;
  if(name==='banco-questoes'||name==='simulados'){
   const re=/const valid = q => q && typeof q\.id[\s\S]*?;/;assert.match(s,re,p);
   const hasContext=s.match(re)[0].includes('isQuestionContextAvailable');
   s=s.replace(re,'const valid = q => isScorableQuestion(q'+(hasContext?', isQuestionContextAvailable':'')+');');
   s='import {isScorableQuestion,isRealQuestion,commentOrNotice,originalAnswerLabel} from "'+core+'";\n'+s;
   s=s.replace(/const isReal = q => q\?\.origem==='REAL' \|\| q\?\.tipo==='REAL';/,'const isReal = isRealQuestion;');
  }
  if(name==='banco-questoes'){
   assert.ok(s.includes('const comment = q.optionComments?.[index];'),p);
   s=s.replace('const comment = q.optionComments?.[index];','const comment = commentOrNotice(q,index);');
   s=s.replace('order.some(i => q.optionComments?.[i])','order.length > 0');
   const a='    '+D+'{q.observacaoTecnicaGabarito ?';
   assert.ok(s.includes(a),p);
   s=s.replace(a,'    '+D+'{originalAnswerLabel(q) ? '+T+'<p><strong>Gabarito documental:</strong> alternativa original '+D+'{esc(originalAnswerLabel(q))} (ordem da prova).</p>'+T+' : \'\'}\n'+a);
  }
  if(name==='exercises'||name==='review-errors'){
   s='import {commentOrNotice} from "'+core+'";\n'+s;
   s=s.replace(/current\.optionComments\?\.\[originalIndex\]\s*\|\|\s*'Consulte o fundamento acima\.'/g,'commentOrNotice(current,originalIndex)').replace(/q\.optionComments\?\.\[i\]\s*\|\|\s*'Consulte o fundamento\.'/g,'commentOrNotice(q,i)');
  }
  if(s!==old){await fs.writeFile(p,s);changed.push(p);}
 }
 const p=path.join(r,'js/core/simulado-correction.js');let s=await fs.readFile(p,'utf8');
 const loc=r==='.'?'./pedagogical-contract.js':'../../../../js/core/pedagogical-contract.js';
 assert.ok(s.includes('const comment=q.optionComments?.[idx];'),p);
 s='import {commentOrNotice} from "'+loc+'";\n'+s.replace('const comment=q.optionComments?.[idx];','const comment=commentOrNotice(q,idx);');await fs.writeFile(p,s);changed.push(p);
}
console.log('Interfaces adaptadas:',changed.length);
