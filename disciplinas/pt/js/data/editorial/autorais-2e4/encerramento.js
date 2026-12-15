// Correções residuais autorizadas; não reescrevem nenhum lote AUT.
const records=[
  {
    "id": "Q-POR-05-002-04",
    "disciplina": "pt",
    "lote": "AUT-091",
    "answer": 0,
    "reason": "Referência à última alternativa incorreta; a resposta é a primeira.",
    "expected": {
      "id": "Q-POR-05-002-04",
      "moduleId": "POR-05",
      "subtopicId": "POR-05-002",
      "topic": "Sinonímia, antonímia e gradação",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre a paráfrase “O parecer identificou indícios de irregularidade”, assinale a reescrita que NÃO preserva a cautela expressa.",
      "options": [
        "“O documento demonstrou a ocorrência das irregularidades investigadas.”",
        "“O parecer apontou sinais de possível irregularidade.”",
        "“O documento registrou elementos indicativos de irregularidade.”",
        "“A análise observou indícios de que poderia haver irregularidade.”"
      ],
      "answer": 0,
      "optionComments": [
        "Correta. É a resposta ao NÃO: demonstrou a ocorrência converte indícios em comprovação categórica e amplia a certeza sobre as irregularidades investigadas, eliminando a cautela original.",
        "Incorreta. Sinais de possível irregularidade conserva o caráter não conclusivo dos indícios; possível explicita que a hipótese ainda não está demonstrada definitivamente.",
        "Incorreta. Elementos indicativos preserva a natureza evidencial preliminar do parecer; registrar tais elementos não equivale a afirmar a ocorrência comprovada da irregularidade.",
        "Incorreta. Indícios de que poderia haver irregularidade mantém a modalidade de possibilidade e a ausência de conclusão definitiva, preservando a cautela exigida pelo enunciado."
      ],
      "explanation": "“Indícios” não equivalem a prova definitiva de todas as condutas; a última opção altera certeza e extensão.",
      "concept": "Sinonímia é proximidade contextual de sentido; antonímia é relação de oposição semântica; gradação ordena intensidades em uma escala.",
      "trap": "Transformar indício em comprovação absoluta por escolha lexical.",
      "examTip": "Em questões EXCETO, localize apenas a proposição incompatível: “Indícios” mantêm conclusão cautelosa; “demonstrou a ocorrência” afirma fato mais forte que o texto.",
      "newExample": "“Foram encontrados sinais de falha” não comprova automaticamente culpa de alguém.",
      "challenge": "Qual verbo indica conclusão mais forte que “sugerir”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "patch": {
      "explanation": "“Indícios” expressa evidência preliminar, sem comprovação definitiva. A primeira alternativa, “demonstrou a ocorrência”, aumenta indevidamente o grau de certeza e deixa de preservar a cautela do parecer. As demais mantêm o sentido de possibilidade."
    }
  },
  {
    "id": "Q-RED-02-002-04",
    "disciplina": "pt",
    "lote": "AUT-095",
    "answer": 1,
    "reason": "A expressão na oportunidade não é adjetivo de cortesia.",
    "expected": {
      "moduleId": "RED-02",
      "subtopicId": "RED-02-002",
      "topic": "Cabeçalho, local, data, assunto e vocativo",
      "concept": "Cabeçalho, identificação, local e data, assunto e vocativo têm funções distintas na organização do padrão ofício.",
      "trap": "Confundir assunto com saudação, identificação numérica com data ou vocativo com endereço postal.",
      "examTip": "Classifique cada campo por sua função antes de julgar o alinhamento ou a fórmula de tratamento.",
      "newExample": "Em minuta, falta a data de emissão e sobram adjetivos de cortesia: os adjetivos não preenchem o campo ausente.",
      "challenge": "Indique por que um preenchimento estético não corrige omissão documental.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalRevision": "RED-L09-2026",
      "fonte": {
        "natureza": "orientacao_normativa",
        "referencia": "Manual de Redação da Presidência da República (3ª ed., 2018); Decreto nº 9.758/2019 quando pertinente",
        "questaoAutoral": true
      },
      "id": "Q-RED-02-002-04",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Ao montar o início de um ofício, todos os procedimentos são adequados, EXCETO:",
      "options": [
        "Sintetizar o pedido no campo de assunto.",
        "Preencher o campo de local e data apenas com a expressão “na oportunidade”, sem indicar emissão.",
        "Aplicar o vocativo compatível com a norma de tratamento pertinente.",
        "Conferir o número e a sigla do setor emissor."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta. O campo assunto deve sintetizar a matéria ou providência tratada, permitindo identificar rapidamente o conteúdo sem depender de leitura integral do documento.",
        "Correta. É a exceção: na oportunidade não identifica local nem data de emissão; os campos documentais devem registrar informações concretas segundo o padrão aplicável.",
        "Incorreta. O vocativo dirige-se ao destinatário e deve observar o tratamento normativo aplicável, inclusive as regras específicas do Decreto nº 9.758/2019 quando incidentes.",
        "Incorreta. Conferir número e sigla emissora assegura identificação do expediente e de sua origem institucional, permitindo recuperação e controle documental."
      ],
      "explanation": "Adjetivos de cortesia não indicam quando e onde o documento foi emitido; local e data cumprem função documental."
    },
    "patch": {
      "explanation": "A expressão vaga “na oportunidade” não identifica o local nem a data de emissão do ofício. Esses elementos documentais devem indicar concretamente o local e a data, conforme o padrão aplicável; assunto, vocativo e identificação do expediente têm outras funções."
    }
  },
  {
    "id": "Q-POR-16-004-02",
    "disciplina": "pt",
    "lote": "AUT-094",
    "answer": 1,
    "reason": "Fundamento omite a concordância da locução verbal passiva.",
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Em qual frase a concordância nominal segue a norma-padrão?",
      "options": [
        "As certidões foram entregue ontem.",
        "As atas seguem anexas ao processo.",
        "As servidoras estavam meias apreensivas.",
        "Foi recebida bastante reclamações."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta. Entregue funciona como particípio da passiva e deve concordar com certidões, feminino plural; a forma adequada é as certidões foram entregues.",
        "Correta. Anexas é adjetivo relacionado a atas e concorda em gênero e número com o substantivo feminino plural, formando predicação nominalmente adequada.",
        "Incorreta. Meio, quando modifica o adjetivo apreensivas com sentido de um pouco, é advérbio invariável; a construção normativa é meio apreensivas.",
        "Incorreta. Reclamações é sujeito paciente plural da passiva, exigindo foram recebidas; bastante, como determinante desse substantivo, deve flexionar: bastantes reclamações."
      ],
      "explanation": "“Anexas” é adjetivo e concorda com “atas”. “Entregue” precisaria ser “entregues”; “meio”, quando advérbio, é invariável; “bastantes reclamações” requer concordância do determinante.",
      "trap": "Aparência feminina de palavras vizinhas favorece flexão indevida do advérbio meio.",
      "examTip": "Diferencie adjetivo variável de advérbio intensificador antes de flexionar.",
      "newExample": "“As folhas seguiram anexas”; “As notas estavam bastante claras” apresentam flexões diferentes.",
      "challenge": "Corrija “As cartas foram enviada” e “As funcionárias estavam meias cansadas”.",
      "id": "Q-POR-16-004-02",
      "moduleId": "POR-16",
      "subtopicId": "POR-16-004",
      "topic": "Concordância nominal e expressões invariáveis",
      "concept": "Adjetivos, artigos, pronomes e particípios em função adjetiva acompanham o gênero/número do núcleo; advérbios como meio e bastante intensificadores são invariáveis.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "patch": {
      "explanation": "“Anexas” concorda em gênero e número com “atas”. Na passiva, o particípio de entregar deve ser “entregues”, concordando com “certidões”; “meio”, como advérbio com sentido de um pouco, permanece invariável. A última frase exige “Foram recebidas bastantes reclamações”: o auxiliar e o particípio concordam com o sujeito paciente plural, e o determinante “bastantes” flexiona com o substantivo."
    }
  },
  {
    "id": "Q-POR-07-002-03",
    "disciplina": "pt",
    "lote": "AUT-096",
    "answer": 2,
    "reason": "Fundamento não explica a falsidade da assertiva III.",
    "expected": {
      "id": "Q-POR-07-002-03",
      "moduleId": "POR-07",
      "subtopicId": "POR-07-002",
      "topic": "Por que, porque, por quê e porquê",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. “A razão por que recorri” admite “pela qual”. II. “O porquê do indeferimento” contém substantivo. III. “Quero saber porque o edital mudou” usa grafia própria da interrogativa indireta. Assinale:",
      "options": [
        "Apenas I.",
        "I, II e III.",
        "Apenas I e II.",
        "Apenas II e III."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta. I está correta porque por que equivale a pela qual após razão; II também é verdadeira, pois o artigo o substantiva porquê.",
        "Incorreta. III é falsa: em quero saber por que o edital mudou, há interrogação indireta acerca do motivo, exigindo grafia separada e sem acento.",
        "Correta. Por que tem valor relativo em a razão por que recorri; porquê é substantivo determinado por artigo. A interrogativa indireta exige por que, não porque.",
        "Incorreta. II é verdadeira, mas III confunde a conjunção causal porque com a expressão interrogativa por que; I também respeita a grafia do relativo preposicionado."
      ],
      "explanation": "O relativo “por que” e o substantivo “porquê” podem aparecer sem interrogação direta.",
      "concept": "Por que: pergunta ou relativo “pelo qual”; porque: conjunção causal/explicativa ou resposta; por quê: por que tônico ao fim de oração; porquê: substantivo acompanhado de determinante.",
      "trap": "Achar que toda expressão fora de pergunta direta deve ser “porque”.",
      "examTip": "Em assertivas I, II e III, identifique a combinação: “Razão por que” admite “pela qual”; “o porquê” é substantivo; pergunta indireta pede “por que” separado.",
      "newExample": "“Não compreendi por que o serviço fechou; quero conhecer o porquê da decisão.”",
      "challenge": "Qual substituição comprova o relativo em “razão por que”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "patch": {
      "explanation": "I é verdadeira: “por que” tem valor relativo, equivalente a “pela qual”, após “razão”. II é verdadeira: “o porquê” é substantivo determinado pelo artigo. III é falsa: “Quero saber por que o edital mudou” é interrogativa indireta sobre o motivo, com grafia separada e sem acento; “porque” é conjunção causal ou explicativa."
    }
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
const same=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
export const RESIDUAL_RECORDS=Object.freeze(records.map(r=>Object.freeze(structuredClone(r))));
export const RESIDUAL_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyResidual(questions){const map=new Map(records.map(r=>[r.id,r]));const seen=new Set();const result=questions.map(q=>{const r=map.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||q.answer!==r.answer||!same(q,r.expected))throw Error('Encerramento divergência: '+q.id);seen.add(q.id);return {...q,...structuredClone(r.patch)};});if(seen.size!==map.size)throw Error('Encerramento IDs órfãos');return result;}
