// AUT-030: revisão de campos sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-RAC-13-001-01-V2",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-001",
      "topic": "Necessidade e suficiência",
      "type": "ce",
      "difficulty": "media",
      "stem": "Se a regra é que todo processo arquivado recebeu despacho, receber despacho é condição necessária para o arquivamento.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correto: Arquivamento implica despacho; sem despacho, não há arquivamento pela contrapositiva.",
        "Incorreto: Arquivamento implica despacho; sem despacho, não há arquivamento pela contrapositiva."
      ],
      "explanation": "Arquivamento implica despacho; sem despacho, não há arquivamento pela contrapositiva.",
      "trap": "Diferencie condição necessária de suficiente.",
      "newExample": "“Um processo será arquivado somente se tiver despacho” representa A → D. Se não houve despacho, conclui-se que não foi arquivado (¬D → ¬A). O despacho, por si só, não demonstra arquivamento.",
      "challenge": "A regra “Se A, então B” autoriza concluir A quando B é verdadeiro? E o que permite concluir se B é falso?",
      "concept": "Em p → q, p é condição suficiente para q; q é condição necessária para p. A condicional falha somente com p verdadeiro e q falso.",
      "examTip": "Sublinhe “se” e “somente se”. Troque a frase por p → q e teste o caso proibido p=V, q=F.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "version": 2,
      "previousId": "Q-RAC-13-001-01"
    },
    "id": "Q-RAC-13-001-01-V2",
    "optionComments": [
      "Correta. Se A representa arquivamento e D representa despacho, a regra A → D torna D necessário para A: quando A ocorre, D deve ocorrer. A contrapositiva ¬D → ¬A confirma essa necessidade.",
      "Incorreta. Negar a necessidade permitiria um processo arquivado sem despacho, combinação A verdadeira e D falsa, que viola A → D. A regra não afirma que receber despacho seja suficiente para arquivar."
    ],
    "explanation": "Formalizando arquivamento por A e despacho por D, a regra é A → D. A tabela-verdade exclui somente A verdadeira e D falsa. Logo D é condição necessária para A, e A é suficiente para D. A contrapositiva ¬D → ¬A é equivalente à regra. Já D → A não decorre dela: A falsa e D verdadeira satisfazem a premissa, mas refutam a recíproca.",
    "notaEditorial": "Verificação independente das quatro valorações; versão V2 e gabarito preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT030_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut030(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-030 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-030 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],explanation:r.explanation};});if(seen.size!==patches.size)throw Error('AUT-030 contém IDs órfãos');return result;}
