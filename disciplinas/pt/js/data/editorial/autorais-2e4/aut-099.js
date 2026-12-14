// AUT-099: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual sinal melhor completa “O edital exige três anexos___ documento de identidade, declaração e comprovante”, anunciando uma enumeração?",
      "options": [
        "Ponto e vírgula, pois os anexos são orações independentes.",
        "Dois-pontos, pois a sequência apresenta os três anexos.",
        "Travessão de encerramento de fala, pois há mudança de locutor.",
        "Vírgula entre sujeito e verbo, pois o sinal equivale a uma pausa."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: os itens não são orações independentes; são uma lista anunciada.",
        "Correta: os dois-pontos introduzem enumeração explicitamente anunciada.",
        "Incorreta: não ocorre alternância de fala nem citação de outro interlocutor.",
        "Incorreta: não há separação sujeito-verbo, e a função é anunciar uma lista."
      ],
      "explanation": "Após “três anexos”, os dois-pontos introduzem o conjunto nomeado a seguir e tornam a enumeração explícita.",
      "concept": "Ponto e vírgula separa segmentos relativamente autônomos, sobretudo em enumerações complexas; dois-pontos anunciam explicação, citação ou enumeração; travessões destacam inserções e falas.",
      "trap": "O ponto e vírgula separa blocos, mas não é o sinal preferencial de anúncio simples de itens.",
      "examTip": "Pergunte se o texto prepara o leitor para uma lista: nesse caso, dois-pontos resolvem.",
      "newExample": "“São exigidos estes documentos: identidade, histórico e requerimento” anuncia a lista.",
      "challenge": "Explique por que uma vírgula entre “exigidos” e “estes” não teria a função de dois-pontos.",
      "id": "Q-POR-20-004-02",
      "moduleId": "POR-20",
      "subtopicId": "POR-20-004",
      "topic": "Ponto e vírgula, dois-pontos e travessão",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-20-004-02",
    "optionComments": [
      "Incorreta. Os itens documento de identidade, declaração e comprovante são sintagmas nominais, não orações independentes; ponto e vírgula não é o sinal introdutório esperado.",
      "Correta. Os dois-pontos anunciam a enumeração explicativa que especifica quais são os três anexos mencionados anteriormente, estabelecendo relação clara entre o conjunto e seus itens.",
      "Incorreta. Não há diálogo nem mudança de locutor; o travessão de encerramento de fala não corresponde à função de introduzir a lista de anexos.",
      "Incorreta. Não existe fronteira entre sujeito e verbo nessa lacuna: três anexos integra o objeto de exige, e a sequência seguinte especifica seus componentes."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT099_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut099(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-099 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-099 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-099 contém IDs órfãos');return result;}
