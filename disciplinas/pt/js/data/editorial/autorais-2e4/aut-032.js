// AUT-032: revisão de campos sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-POR-05-002-02",
      "moduleId": "POR-05",
      "subtopicId": "POR-05-002",
      "topic": "Sinonímia, antonímia e gradação",
      "type": "classica",
      "difficulty": "media",
      "stem": "Em “A explicação foi clara e objetiva”, qual substituição preserva melhor o sentido de “clara” nesse contexto?",
      "options": [
        "Minuciosa, no sentido de trazer obrigatoriamente muitos detalhes técnicos.",
        "Direta, no sentido de dispensar qualquer exemplo ou explicação adicional.",
        "Objetiva, no sentido de ser necessariamente imparcial e não avaliar os fatos.",
        "Compreensível, pois se destaca a facilidade de entendimento."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: uma explicação pode ser clara e breve; detalhe técnico não é condição de inteligibilidade.",
        "Incorreta: explicação clara pode ser direta, mas também exigir exemplos quando necessário.",
        "Incorreta: objetividade e imparcialidade não são equivalentes obrigatórios de inteligibilidade.",
        "Correta: “clara” qualifica a facilidade de compreender a explicação, não sua extensão ou neutralidade."
      ],
      "explanation": "Em “explicação clara”, o adjetivo avalia a inteligibilidade, não a luminosidade.",
      "concept": "Sinonímia é proximidade contextual de sentido; antonímia é relação de oposição semântica; gradação ordena intensidades em uma escala.",
      "trap": "Selecionar sinônimo de outra acepção do mesmo adjetivo.",
      "examTip": "Na múltipla escolha, descarte a mudança indevida de sentido: “Clara” descreve inteligibilidade da explicação; não exige tecnicidade, luz ou neutralidade de opiniões.",
      "newExample": "“O roteiro é claro para os participantes” significa fácil de entender.",
      "challenge": "Uma orientação clara precisa ser necessariamente extensa?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-05-002-02",
    "optionComments": [
      "Incorreta. Minúcia descreve quantidade de detalhes, não a facilidade de compreensão. Uma explicação breve pode ser clara.",
      "Incorreta. A direção do discurso diz respeito à forma de exposição; exemplos podem ser indispensáveis à clareza.",
      "Incorreta. Imparcialidade diz respeito à postura diante dos fatos; um texto opinativo também pode ser perfeitamente inteligível.",
      "Correta. Compreensível recupera a acepção contextual de clara: aquilo que o destinatário consegue entender sem dificuldade indevida."
    ],
    "explanation": "A sinonímia depende do contexto e da acepção selecionada. Em uma explicação, clara exprime inteligibilidade; minúcia, concisão e imparcialidade designam propriedades distintas. A substituição por compreensível conserva o sentido relevante sem acrescentar exigências ausentes.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-06-004-03",
      "moduleId": "POR-06",
      "subtopicId": "POR-06-004",
      "topic": "Oralidade, escrita e marcas de interação",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise: I. Transcrições podem conservar pausas e hesitações da fala. II. Um aviso escrito pode exigir a explicitação de referentes apontados por gestos na conversa. III. Todo texto escrito é formal e nenhuma fala pode ser técnica. Qual alternativa é correta?",
      "options": [
        "I, II e III.",
        "Apenas I e II.",
        "Apenas II e III.",
        "Apenas I e III."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: III é falsa.",
        "Correta: I e II descrevem diferenças possíveis de recursos e contexto; III absolutiza indevidamente.",
        "Incorreta: I é verdadeira e III é falsa.",
        "Incorreta: II também é verdadeira e III é falsa."
      ],
      "explanation": "I verdadeira: transcrições podem marcar oralidade. II verdadeira: escrita pode exigir referência explícita. III falsa: ambas modalidades podem ter registros variados.",
      "concept": "Oralidade e escrita são modalidades de produção linguística com recursos e condições diversas; ambas podem apresentar graus variados de formalidade e planejamento.",
      "trap": "Considerar que a modalidade define obrigatoriamente o grau de formalidade.",
      "examTip": "Em assertivas I, II e III, identifique a combinação: Transcrições podem marcar hesitações; a escrita requer referências explícitas; nem toda escrita é formal e nem toda fala é informal.",
      "newExample": "“É... o prazo... terminou” é hesitação possível de transcrição, não de ofício.",
      "challenge": "Que informação se perde ao remover a situação gestual original?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-06-004-03",
    "optionComments": [
      "Incorreta. Inclui III, que generaliza indevidamente a formalidade: conversas técnicas e mensagens escritas informais são possíveis.",
      "Correta. I reconhece marcas da oralidade na transcrição; II reconhece a necessidade de explicitar referências situacionais na escrita.",
      "Incorreta. Exclui I, embora pausas e hesitações possam ser registradas, e inclui III, contrariada pela diversidade de registros.",
      "Incorreta. Exclui II, embora referências gestuais possam exigir identificação escrita, e aceita a generalização falsa de III."
    ],
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "type": "ce",
      "difficulty": "media",
      "stem": "Em “Até os servidores recém-contratados participaram”, “até” pode apresentar inclusão com nuance de surpresa.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "explanation": "Até é focalizador inclusivo nesse contexto; não assinala limite de deslocamento.",
      "optionComments": [
        "Correta: o termo amplia o conjunto de participantes e pode marcar fato inesperado.",
        "Incorreta: não há movimento espacial para definir até como preposição de limite."
      ],
      "id": "Q-POR-13-005-01",
      "moduleId": "POR-13",
      "subtopicId": "POR-13-005",
      "topic": "Interjeições, partículas e classificação contextual",
      "concept": "Interjeições expressam reação, apelo ou emoção; palavras como “até”, “só” e “mesmo” podem exercer funções diferentes conforme o contexto.",
      "trap": "“Até” não será preposição de limite em todas as ocorrências. Identifique o papel efetivo no enunciado.",
      "examTip": "“Até” não será preposição de limite em todas as ocorrências. Identifique o papel efetivo no enunciado.",
      "newExample": "“Até o diretor assistiu à palestra” pode focalizar inclusão inesperada; “caminhou até a entrada” marca limite espacial.",
      "challenge": "Compare o alcance semântico de até em “foi até o balcão” e “até o gerente aprovou”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-13-005-01",
    "optionComments": [
      "Correta. Até focaliza os recém-contratados como integrantes de um conjunto de participantes, sugerindo inclusão menos esperada.",
      "Incorreta. A leitura de limite espacial não explica essa ocorrência: até destaca um grupo incluído na participação."
    ],
    "explanation": "O valor de até é determinado pela construção. Anteposto ao grupo nominal os servidores recém-contratados, funciona como operador de inclusão escalar, sugerindo que mesmo os menos esperados participaram. Diferentemente de caminhar até a entrada, não introduz aqui um limite de percurso.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-23-003-01",
      "moduleId": "POR-23",
      "subtopicId": "POR-23-003",
      "topic": "Hipérbole, personificação e ironia",
      "type": "ce",
      "difficulty": "media",
      "stem": "Na frase “O relógio reclamava do atraso”, atribuir ao relógio a ação humana de reclamar caracteriza personificação.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: o verbo “reclamar” atribui ao relógio ação tipicamente humana.",
        "Incorreta: o relógio não está reclamando fisicamente, e sim sendo personificado."
      ],
      "explanation": "Reclamar é comportamento humano figurativamente atribuído a um objeto inanimado.",
      "concept": "Hipérbole intensifica além do literal; personificação atribui ações humanas a não humanos; ironia opõe sentido literal e intenção contextual.",
      "trap": "Tratar sujeito não humano como impedimento à personificação.",
      "examTip": "Ironia precisa de contexto que justifique leitura contrária; hipérbole não exige número exagerado, e personificação não se aplica a processos literais de máquinas. Para este item, decida a partir de: Reclamar é comportamento humano figurativamente atribuído a um objeto inanimado.",
      "newExample": "“O corredor sussurrava histórias antigas” também humaniza um espaço.",
      "challenge": "Qual traço humano foi transferido ao relógio no enunciado?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-23-003-01",
    "optionComments": [
      "Correta. Reclamar pressupõe uma atitude humana; atribuí-la ao relógio produz a humanização figurada característica da personificação.",
      "Incorreta. A ausência de capacidade literal de reclamar não invalida a figura; precisamente essa transferência expressiva caracteriza personificação."
    ],
    "explanation": "Personificação, ou prosopopeia, atribui propriedades, ações ou sentimentos humanos a seres não humanos. O relógio marca o tempo, mas o verbo reclamar o apresenta figurativamente como alguém insatisfeito com o atraso. A figura não exige que a ação seja fisicamente possível.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "moduleId": "RED-01",
      "subtopicId": "RED-01-005",
      "topic": "Coesão e coerência na redação institucional",
      "concept": "Coesão articula frases e referências; coerência preserva relações lógicas e a compatibilidade entre as informações.",
      "trap": "Considerar que a presença de conectivos torna coerente um texto que contém informações contraditórias.",
      "examTip": "Faça uma linha do tempo das datas e verifique se cada pronome ou expressão retoma um referente inequívoco.",
      "newExample": "O assunto menciona inscrição até dia 10 e o corpo afirma encerramento no dia 8: há incoerência factual a sanar.",
      "challenge": "Explique por que um conectivo de conclusão não torna compatíveis dois prazos contraditórios.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalRevision": "RED-L09-2026",
      "fonte": {
        "natureza": "orientacao_normativa",
        "referencia": "Manual de Redação da Presidência da República (3ª ed., 2018); Decreto nº 9.758/2019 quando pertinente",
        "questaoAutoral": true
      },
      "id": "Q-RED-01-005-01",
      "type": "ce",
      "difficulty": "media",
      "stem": "Um texto pode conter conectivos adequados e, ainda assim, apresentar informações contraditórias.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Conectivos não eliminam contradição factual: datas e comandos inconsistentes continuam incoerentes.",
        "Incorreta: Marcar ERRADO presumiria que a mera presença de conectivos resolve divergências reais entre datas ou decisões."
      ],
      "explanation": "Conectivos não eliminam contradição factual: datas e comandos inconsistentes continuam incoerentes."
    },
    "id": "Q-RED-01-005-01",
    "optionComments": [
      "Correta. Conectivos articulam as partes do texto, mas não corrigem incompatibilidades lógicas entre informações sobre um mesmo acontecimento.",
      "Incorreta. A presença de mecanismos coesivos não garante coerência: duas datas mutuamente incompatíveis podem ser ligadas por uma conjunção adequada."
    ],
    "explanation": "Coesão envolve recursos linguísticos de ligação e retomada; coerência depende da compatibilidade e da unidade de sentido. Um aviso que afirma simultaneamente manutenção e alteração da mesma data continua contraditório mesmo com conectores adequados. O Manual de Redação da Presidência da República trata dessas qualidades na seção 3.4.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT032_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut032(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-032 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-032 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-032 contém IDs órfãos');return result;}
