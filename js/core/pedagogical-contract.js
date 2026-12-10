/** Contrato comum de questões: não altera os registros de origem. */
export const isRealQuestion=q=>q?.tipo==='REAL'||q?.origem==='REAL';
export const isScorableQuestion=(q,contextAvailable=()=>true)=>!!(q&&typeof q.id==='string'&&Array.isArray(q.options)&&q.options.length>=2&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length&&contextAvailable(q));
export function optionComment(q,index){const v=q?.optionComments?.[index];return typeof v==='string'&&v.trim()?v:null;}
export const MISSING_COMMENT='Comentário individual ainda não disponível no conteúdo original. Consulte o fundamento; revisão pedagógica pendente.';
export const commentOrNotice=(q,index)=>optionComment(q,index)??MISSING_COMMENT;
export function originalAnswerLabel(q){const v=q?.gabaritoOriginal;return isRealQuestion(q)&&typeof v==='string'&&v.trim()?v:null;}
export function describeQuestion(q,{discipline,collection='active'}={}){
 return Object.freeze({key:discipline+':'+q.id,discipline,id:q.id,moduleId:q.moduleId,subtopicId:q.subtopicId,format:q.type,origin:isRealQuestion(q)?'real':'autoral',collection,version:q.version??1,previousId:q.previousId??null,documentaryStatus:q.revisao?.status??q.situacaoGabarito??null,scorable:collection==='active'&&isScorableQuestion(q),record:q});
}
export function makeOriginalOrder(q,random=Math.random){const a=q.options.map((_,i)=>i);if(q.type==='ce'||q.embaralharAlternativas===false)return a;for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
