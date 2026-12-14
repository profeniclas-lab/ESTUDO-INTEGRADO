// AUT-063: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-RAC-01-002-03",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-002",
      "topic": "Proposições simples e compostas",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Se p e q são proposições atômicas, avalie: I. p é simples. II. ¬p contém operador lógico. III. p∨q é simples. Assinale a sequência V/F.",
      "options": [
        "V, F, V",
        "F, V, F",
        "V, V, F",
        "V, V, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é verdadeira, visto que ¬ é um operador unário.",
        "Incorreta: I é verdadeira porque p representa uma unidade proposicional.",
        "Correta: I é verdadeira; II também, pois há negação; III é falsa: p∨q combina duas proposições pelo operador ou.",
        "Incorreta: III é falsa, pois uma disjunção é composta."
      ],
      "explanation": "I é verdadeira; II também, pois há negação; III é falsa: p∨q combina duas proposições pelo operador ou.",
      "trap": "Classificar uma expressão pelo número de palavras em vez de pela estrutura formal.",
      "newExample": "p∧q combina “A chegou” e “B assinou”; mesmo que a frase seja curta, são duas proposições ligadas.",
      "challenge": "Forme uma proposição composta com duas declarações independentes e o conectivo “ou”.",
      "concept": "Proposição simples não é formada pela ligação lógica de outras proposições; composta usa conectivos entre proposições.",
      "examTip": "Separe os blocos declarativos antes de simbolizar. A negação incide sobre a proposição à qual está vinculada.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-01-002-03",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II também porque ¬ é operador; III é falsa pois a disjunção contém conectivo binário.",
      "Incorreta. II é verdadeira e III falsa, porém I também é verdadeira: p foi definida como átomo.",
      "Correta. p é atômica; ¬p contém negação; p∨q é composta por disjunção. A sequência é V, V, F.",
      "Incorreta. I e II são verdadeiras, mas III é falsa porque p∨q possui operador lógico que liga duas fórmulas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-002-04",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-002",
      "topic": "Proposições simples e compostas",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Complete: a expressão ¬(p∧q) possui como operador principal a __, enquanto p∧q, tomada sem essa negação, é uma __.",
      "options": [
        "conjunção; negação",
        "negação; conjunção",
        "disjunção; condicional",
        "bicondicional; sentença aberta"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: O operador principal da fórmula inteira é o ¬ externo, não o ∧ interno.",
        "Correta: O conectivo externo de ¬(p∧q) é ¬; a subfórmula p∧q contém a conjunção ∧.",
        "Incorreta: Não há ∨ nem → em nenhuma das fórmulas descritas.",
        "Incorreta: A expressão não contém ↔ e p∧q é proposição composta, não aberta."
      ],
      "explanation": "O conectivo externo de ¬(p∧q) é ¬; a subfórmula p∧q contém a conjunção ∧.",
      "trap": "Não identificar o escopo dos parênteses e o conectivo externo.",
      "newExample": "“A turma chegou e o professor saiu” é composta; “O professor saiu” isolada é simples.",
      "challenge": "Se p e q forem simples, quais operadores tornam ¬p e p→q compostas?",
      "concept": "Proposição simples não é formada pela ligação lógica de outras proposições; composta usa conectivos entre proposições.",
      "examTip": "Separe os blocos declarativos antes de simbolizar. A negação incide sobre a proposição à qual está vinculada.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-01-002-04",
    "optionComments": [
      "Incorreta. A conjunção é interna ao primeiro bloco; a negação externa é o operador principal de ¬(p∧q).",
      "Correta. A negação abrange toda a conjunção no primeiro bloco; sem ela, p∧q é uma conjunção.",
      "Incorreta. Nenhuma das fórmulas tem disjunção ou condicional como operador principal; os símbolos presentes são ¬ e ∧.",
      "Incorreta. Não há bicondicional, nem variável livre em p∧q; as letras representam proposições atômicas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-002-06",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-002",
      "topic": "Proposições simples e compostas",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Adote p=“O lote chegou”, q=“O lote foi conferido” e r=“O lote foi registrado”. Considere a fórmula [p∧(q∨r)]→¬r. Qual descrição identifica corretamente seu operador principal e o número de letras proposicionais distintas?",
      "options": [
        "Conjunção; três",
        "Condicional; quatro",
        "Condicional; três",
        "Negação; três"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A conjunção pertence ao antecedente; não liga os dois blocos externos.",
        "Incorreta: r ocorre duas vezes, mas continua sendo uma única letra distinta.",
        "Correta: A seta liga o antecedente inteiro ao consequente ¬r; há p,q,r.",
        "Incorreta: A negação atua somente no consequente."
      ],
      "explanation": "Os blocos externos são [p∧(q∨r)] e ¬r, unidos por →. Portanto o conectivo principal é condicional. O conjunto de átomos é {p,q,r}, com três elementos.",
      "concept": "O operador principal governa a fórmula inteira; ocorrências repetidas não criam novos átomos.",
      "trap": "Contar ocorrências em vez de letras distintas ou escolher o primeiro símbolo visível.",
      "examTip": "Identifique o conectivo situado fora de todos os agrupamentos internos.",
      "newExample": "Em ¬(p∨q)∧p, ∧ é principal e há duas letras distintas.",
      "challenge": "Em ¬[(p→q)∨r], qual operador principal e quantos átomos?",
      "desafioResposta": "Negação; três átomos.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-002-06",
    "optionComments": [
      "Incorreta. A conjunção está no antecedente entre p e (q∨r); o operador que une os dois blocos maiores é a condicional.",
      "Incorreta. A condicional está correta, mas r aparece duas vezes e continua sendo uma única letra distinta: há apenas p, q, r.",
      "Correta. A seta → une o antecedente p∧(q∨r) ao consequente ¬r, sendo o operador principal. As três letras distintas são p, q e r.",
      "Incorreta. A negação atua somente sobre r no consequente; o conectivo externo é a condicional."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-002-07",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-002",
      "topic": "Proposições simples e compostas",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Na fórmula ¬(p∧q)∨(q→¬p), em que p e q são proposições simples, o conectivo principal é ___ e o número total de ocorrências de operadores lógicos (contando repetições) é ___.",
      "options": [
        "Negação; 4",
        "Disjunção; 4",
        "Condicional; 5",
        "Disjunção; 5"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: A primeira negação está restrita ao bloco esquerdo; há cinco operadores.",
        "Incorreta: Há duas negações, uma conjunção, uma disjunção e uma condicional, total 5.",
        "Incorreta: A condicional está somente no bloco direito.",
        "Correta: A disjunção conecta os blocos; contam-se 2 ¬, 1 ∧, 1 ∨, 1 →."
      ],
      "explanation": "A fórmula tem dois blocos unidos pelo ∨. Dentro do esquerdo há ¬ e ∧; no direito há → e ¬. Assim são quatro internos mais o principal, total cinco.",
      "concept": "Operadores unários e binários contam como ocorrências distintas, independentemente de se repetirem.",
      "trap": "Omitir negações por não ligarem duas proposições.",
      "examTip": "Marque o operador principal e depois conte símbolos nos subgrupos.",
      "newExample": "¬p∨(q∧¬r) possui quatro operadores: duas negações, uma disjunção e uma conjunção.",
      "challenge": "Quantos operadores em ¬(p→q)∧¬q?",
      "desafioResposta": "Quatro: dois ¬, uma → e um ∧.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-002-07",
    "optionComments": [
      "Incorreta. A negação pertence ao bloco esquerdo, não ao nível externo; há cinco ocorrências de operadores, não quatro.",
      "Incorreta. A disjunção é principal, mas a contagem omite um operador: duas negações, uma conjunção, uma condicional e uma disjunção somam cinco.",
      "Incorreta. A contagem de cinco é correta, porém a condicional pertence apenas ao bloco direito; a disjunção é externa.",
      "Correta. O ∨ conecta os dois blocos maiores; no esquerdo há ¬ e ∧, no direito → e ¬. Com o ∨ externo, são cinco ocorrências."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-002-08",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-002",
      "topic": "Proposições simples e compostas",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Fixe p=“O arquivo está íntegro” e q=“O arquivo foi enviado”. Julgue:\nI. “O arquivo está íntegro, porém não foi enviado” contém uma conjunção e uma negação.\nII. “Não é verdade que o arquivo está íntegro e foi enviado” tem a conjunção como operador principal.\nIII. p∧p é sintaticamente composta, embora seja equivalente a p.\nQual sequência?",
      "options": [
        "V, F, V",
        "V, V, F",
        "F, F, V",
        "V, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I traduz p∧¬q; II traduz ¬(p∧q); III tem operador ∧.",
        "Incorreta: II é falsa: a negação externa governa tudo.",
        "Incorreta: I é verdadeira: “porém” exprime conjunção.",
        "Incorreta: II é falsa, apesar de haver conjunção interna."
      ],
      "explanation": "I: p∧¬q, dois operadores. II: ¬(p∧q), ¬ principal, ∧ interno. III: p∧p possui ∧ e é composta sintaticamente; sua tabela tem os mesmos resultados de p.",
      "concept": "Equivalência semântica não significa identidade de estrutura sintática.",
      "trap": "Chamar uma fórmula composta de simples por ter uma única letra ou por ser equivalente a um átomo.",
      "examTip": "Diferencie a forma escrita de seu comportamento na tabela-verdade.",
      "newExample": "p∨p é composta pela presença de ∨, embora tenha o mesmo valor de p.",
      "challenge": "¬¬p é sintaticamente simples ou composta?",
      "desafioResposta": "Composta, com duas negações.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-002-08",
    "optionComments": [
      "Correta. I é verdadeira: p∧¬q; II é falsa pois ¬ é externo em ¬(p∧q); III é verdadeira, pois p∧p tem conectivo, embora equivalente a p.",
      "Incorreta. I é verdadeira, mas II é falsa pela abrangência da negação externa, e III é verdadeira pela distinção entre sintaxe e equivalência.",
      "Incorreta. II é falsa e III verdadeira, mas I também é verdadeira porque porém representa conjunção e não enviado representa negação.",
      "Incorreta. I e III são verdadeiras, mas II é falsa: negar a verdade de toda a conjunção torna a negação seu operador principal."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-003-02",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-003",
      "topic": "Valores lógicos e princípio da não contradição",
      "type": "classica",
      "difficulty": "media",
      "stem": "Se p é falsa, qual o valor lógico de ¬p e de p∨¬p, respectivamente?",
      "options": [
        "F e F",
        "V e F",
        "F e V",
        "V e V"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: A negação de F não é F e a disjunção contém ao menos uma parcela V.",
        "Incorreta: p∨¬p é V, pois ¬p vale V.",
        "Incorreta: A negação de p falsa é verdadeira, então o primeiro valor não pode ser F.",
        "Correta: ¬p é V quando p é F, e a disjunção inclusiva F∨V tem valor V."
      ],
      "explanation": "¬p é V quando p é F, e a disjunção inclusiva F∨V tem valor V.",
      "trap": "Confundir conhecimento do valor de p com o valor de sua negação.",
      "newExample": "Se p=“6 é par”, p é V e ¬p é F; p∧¬p é sempre F.",
      "challenge": "Avalie p∨¬p quando p=F.",
      "concept": "Na lógica clássica, p assume V ou F; p ∧ ¬p é sempre F e p ∨ ¬p é sempre V.",
      "examTip": "Bancas trocam “não sei se é verdade” por “não tem valor lógico”: a falta de informação do candidato não elimina a bivalência.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-01-003-02",
    "optionComments": [
      "Incorreta. Se p é F, ¬p é V, e a disjunção F∨V é V; ambos os valores propostos estão errados.",
      "Incorreta. A negação de p é verdadeira, mas a disjunção inclusiva com uma parcela verdadeira também é verdadeira.",
      "Incorreta. A disjunção está corretamente avaliada, porém a negação de uma proposição falsa é verdadeira.",
      "Correta. Para p=F, ¬p=V e p∨¬p=F∨V=V, pela tabela da disjunção inclusiva."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-003-03",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-003",
      "topic": "Valores lógicos e princípio da não contradição",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Na lógica clássica, I. se p é V, então ¬p é F; II. p∧¬p é sempre F; III. p∨¬p é sempre F. Quais estão corretas?",
      "options": [
        "Apenas I",
        "Apenas I e II",
        "Apenas II e III",
        "Todas"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II também é correta: a contradição nunca é V.",
        "Correta: I e II expressam negação e não contradição; III é falsa, pois p∨¬p é sempre verdadeira (terceiro excluído).",
        "Incorreta: III é falsa: a disjunção de p com sua negação é uma tautologia.",
        "Incorreta: III é falsa independentemente do valor de p."
      ],
      "explanation": "I e II expressam negação e não contradição; III é falsa, pois p∨¬p é sempre verdadeira (terceiro excluído).",
      "trap": "Trocar o valor de uma contradição pelo do terceiro excluído.",
      "newExample": "Se p=“7 é ímpar”, p∨¬p é V: uma afirmação e sua negação não podem ser ambas falsas.",
      "challenge": "Explique por que p∧¬p não pode ser verdadeira, sem testar números.",
      "concept": "Na lógica clássica, p assume V ou F; p ∧ ¬p é sempre F e p ∨ ¬p é sempre V.",
      "examTip": "Bancas trocam “não sei se é verdade” por “não tem valor lógico”: a falta de informação do candidato não elimina a bivalência.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-01-003-03",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II também: uma proposição nunca pode ser simultaneamente verdadeira com sua própria negação.",
      "Correta. I e II são verdadeiras pela tabela da negação e pelo princípio de não contradição; III é falsa, pois p∨¬p é tautologia.",
      "Incorreta. II é verdadeira, mas III é falsa: se p for V ou F, uma das duas parcelas de p∨¬p será verdadeira. I também é verdadeira.",
      "Incorreta. I e II são verdadeiras, porém III contraria o terceiro excluído: p∨¬p é sempre V."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-003-06",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-003",
      "topic": "Valores lógicos e princípio da não contradição",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Em uma auditoria, p afirma que o pedido 17 foi aprovado, e q afirma que ele foi publicado. Sabe-se que p∨q é verdadeira e p∧q é falsa. Além disso, ¬q é falsa. Qual é a única combinação compatível?",
      "options": [
        "p=V; q=V",
        "p=F; q=V",
        "p=V; q=F",
        "p=F; q=F"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Satisfaz a disjunção, mas torna a conjunção verdadeira.",
        "Correta: ¬q falsa implica q verdadeira; p∧q falsa exige p falsa.",
        "Incorreta: q falsa torna ¬q verdadeira, contrariando a informação.",
        "Incorreta: Torna a disjunção falsa e a negação de q verdadeira."
      ],
      "explanation": "Da falsidade de ¬q, q=V. Como p∧q=F, p=F. A disjunção F∨V é V, confirmando a consistência.",
      "concept": "Valores de fórmulas impõem restrições sobre os valores dos átomos.",
      "trap": "Usar somente uma condição e ignorar as demais.",
      "examTip": "Comece pela negação de um átomo, que fixa imediatamente seu valor.",
      "newExample": "Se p∧q=V e ¬r=V, então p=q=V e r=F.",
      "challenge": "Se p∨q=F, quais os valores de ¬p e ¬q?",
      "desafioResposta": "Ambos V, pois p=q=F.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-003-06",
    "optionComments": [
      "Incorreta. Com p=q=V, p∧q seria V, contrariando a condição de que a conjunção é falsa.",
      "Correta. Como ¬q=F, q=V. Para p∧q=F, p precisa ser F. Assim p∨q=V, satisfazendo todas as condições.",
      "Incorreta. Se q=F, ¬q seria V, em desacordo com a premissa de que ¬q é falsa.",
      "Incorreta. Com ambos falsos, p∨q seria F e ¬q seria V; duas condições seriam violadas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-003-07",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-003",
      "topic": "Valores lógicos e princípio da não contradição",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Em lógica clássica, p e q são proposições quaisquer.\nI. Não existe valoração que torne p∧¬p verdadeira.\nII. Se p→q e p→¬q são ambas verdadeiras, necessariamente p é falsa.\nIII. Se p e q são falsas, p∨¬q é falsa.\nQuais estão corretas?",
      "options": [
        "I e II, apenas",
        "I e III, apenas",
        "II e III, apenas",
        "I, II e III"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I é princípio de não contradição; II força p=F; III é falsa.",
        "Incorreta: III é falsa: F∨V=V; II também é verdadeira.",
        "Incorreta: I é verdadeira e III falsa.",
        "Incorreta: III usa q em vez de ¬q, cujo valor é V."
      ],
      "explanation": "I: p e ¬p nunca são V juntas. II: se p=V, ambas condicionais verdadeiras exigiriam q=V e ¬q=V, impossível; portanto p=F. III: quando p=q=F, p∨¬q=F∨V=V.",
      "concept": "Não contradição permite excluir valorações impossíveis, inclusive dentro de condicionais.",
      "trap": "Acreditar que duas condicionais com consequentes opostos são sempre incompatíveis, mesmo com antecedente falso.",
      "examTip": "Teste primeiro o antecedente verdadeiro; se gerar contradição, ele deve ser falso.",
      "newExample": "Se r→s e r→¬s são verdadeiras, r é falsa, sem fixar s.",
      "challenge": "Se p=F, ambas p→q e p→¬q podem ser verdadeiras?",
      "desafioResposta": "Sim; uma condicional com antecedente falso é verdadeira na lógica clássica.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-003-07",
    "optionComments": [
      "Correta. I é verdadeira por não contradição; II é verdadeira porque p=V exigiria q e ¬q verdadeiras simultaneamente; III é falsa porque F∨V=V.",
      "Incorreta. I é verdadeira, mas III é falsa: com p=q=F, ¬q=V. II também é verdadeira pela incompatibilidade das condicionais quando p=V.",
      "Incorreta. II é verdadeira, mas III não; a disjunção com ¬q verdadeira é verdadeira. I também é verdadeira.",
      "Incorreta. I e II são verdadeiras, mas III é falsa: p∨¬q vale V quando ambas as proposições originais são falsas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-003-08",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-003",
      "topic": "Valores lógicos e princípio da não contradição",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Adote p e q como átomos. Qual fórmula é falsa em todas as quatro valorações possíveis?",
      "options": [
        "(p∨q)∧¬p",
        "(p→q)∧p",
        "(p∨q)∧¬p∧¬q",
        "(p∧q)∨(¬p∧¬q)"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: É verdadeira quando p=F e q=V; portanto não é contradição.",
        "Incorreta: É verdadeira quando p=q=V.",
        "Correta: Se ¬p e ¬q são V, p∨q é F; em qualquer outro caso uma negação é F.",
        "Incorreta: É verdadeira quando ambos os átomos têm o mesmo valor."
      ],
      "explanation": "A fórmula (p∨q)∧¬p∧¬q exige p∨q=V e, ao mesmo tempo, p=q=F, incompatíveis. Em VV, VF, FV e FF, ela resulta F,F,F,F. As demais admitem ao menos uma linha verdadeira.",
      "concept": "Contradição é uma fórmula sem valoração satisfatória, e não apenas uma afirmação falsa em algum caso.",
      "trap": "Confundir contingência com contradição.",
      "examTip": "Para eliminar uma alternativa que não é contradição, basta encontrar uma linha V.",
      "newExample": "(r∧s)∧¬r é contradição, pois r precisaria ser V e F.",
      "challenge": "A fórmula r∨¬r é contraditória, contingente ou tautológica?",
      "desafioResposta": "Tautológica; em r=V ou F, a disjunção é V.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-003-08",
    "optionComments": [
      "Incorreta. Para p=F e q=V, (p∨q)∧¬p=V∧V=V, portanto a fórmula não é contradição.",
      "Incorreta. Para p=q=V, (p→q)∧p=V∧V=V, logo existe valoração verdadeira.",
      "Correta. A fórmula exige p∨q verdadeira e simultaneamente p=q=F. Essas condições são incompatíveis em todas as quatro valorações.",
      "Incorreta. Para p=q=V, o primeiro bloco p∧q é verdadeiro; para p=q=F, o segundo bloco é verdadeiro. Portanto não é sempre falsa."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-004-03",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-004",
      "topic": "Representação simbólica de proposições",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe as fórmulas: 1. ¬(p∨q); 2. ¬p∧q; 3. p→q. A) p é falsa e q é verdadeira; B) se p, então q; C) nem p nem q.",
      "options": [
        "1-A, 2-C, 3-B",
        "1-C, 2-A, 3-B",
        "1-C, 2-B, 3-A",
        "1-B, 2-A, 3-C"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A primeira fórmula nega ambas, não declara q verdadeira.",
        "Correta: Por De Morgan, ¬(p∨q) é nem p nem q; ¬p∧q é não p e q; p→q é se p, então q.",
        "Incorreta: A segunda é uma conjunção, não uma condicional.",
        "Incorreta: A primeira não representa a condicional e a terceira não representa “nem”."
      ],
      "explanation": "Por De Morgan, ¬(p∨q) é nem p nem q; ¬p∧q é não p e q; p→q é se p, então q.",
      "trap": "Trocar negação externa, conjunção e condicional durante a tradução.",
      "newExample": "p=“Há vaga” e q=“Há inscrição”: p∧q representa “Há vaga e há inscrição”.",
      "challenge": "Traduza ¬(p∨q) em linguagem natural, sem perder o alcance dos parênteses.",
      "concept": "Letras p,q,r identificam declarações; ¬ nega, ∧ conjuga, ∨ disjunge, → condiciona e ↔ indica bicondicional.",
      "examTip": "Escreva primeiro p e q; depois localize escopo, conectivo principal e parênteses.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-01-004-03",
    "optionComments": [
      "Incorreta. A terceira associação está correta, mas ¬(p∨q) significa nem p nem q (C) e ¬p∧q corresponde a A.",
      "Correta. Pela lei de De Morgan, ¬(p∨q)=¬p∧¬q (C); ¬p∧q corresponde a A; p→q corresponde a B.",
      "Incorreta. A primeira associação é correta, mas ¬p∧q não é uma condicional; p→q corresponde a B, e a segunda fórmula a A.",
      "Incorreta. A segunda associação está correta, mas a primeira fórmula é uma negação da disjunção, e a terceira é uma condicional."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-004-05",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-004",
      "topic": "Representação simbólica de proposições",
      "type": "ce",
      "difficulty": "media",
      "stem": "Considere p=“O relatório foi entregue” e q=“O relatório foi validado”. “O relatório foi validado somente se foi entregue” pode ser representada por q→p.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: “Somente se” introduz condição necessária: validação exige entrega.",
        "Incorreta: Inverter para p→q faria da entrega condição suficiente, não necessária."
      ],
      "explanation": "“q somente se p” significa que q não pode ocorrer sem p. A única situação proibida é q=V,p=F, exatamente a falsidade de q→p.",
      "concept": "Em A somente se B, A é suficiente para B e B é necessária para A.",
      "trap": "Interpretar “somente se” como se o conectivo apontasse para o primeiro termo.",
      "examTip": "Reescreva como “se A, então B” antes de simbolizar.",
      "newExample": "“Acesso somente se autorizado” corresponde a acesso→autorização.",
      "challenge": "“A matrícula é válida somente se o pagamento foi confirmado”: qual o antecedente?",
      "desafioResposta": "A matrícula é válida.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-004-05",
    "optionComments": [
      "Correta. A expressão q somente se p torna p condição necessária de q. A fórmula q→p proíbe exatamente q=V e p=F.",
      "Incorreta. Inverter a implicação para p→q não preservaria o sentido de somente se: entrega não é afirmada como condição suficiente de validação."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-004-06",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-004",
      "topic": "Representação simbólica de proposições",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Fixe p=“O formulário foi revisado”, q=“O formulário foi assinado” e r=“O formulário foi enviado”. Associe:\n1. “Se foi revisado e assinado, então foi enviado.”\n2. “Foi revisado e, se foi assinado, então foi enviado.”\n3. “Se foi revisado, então foi assinado e enviado.”\nA. p→(q∧r)\nB. (p∧q)→r\nC. p∧(q→r)\nQual associação?",
      "options": [
        "1–A; 2–C; 3–B",
        "1–B; 2–C; 3–A",
        "1–C; 2–B; 3–A",
        "1–B; 2–A; 3–C"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Troca os antecedentes de 1 e 3.",
        "Correta: Em 1, p∧q é antecedente; em 2, p é afirmado; em 3, q∧r é consequente.",
        "Incorreta: A primeira frase é condicional, não conjunção externa.",
        "Incorreta: Em 2, p é afirmado fora da condicional; em 3, p é antecedente."
      ],
      "explanation": "Leia os limites dos conectivos: 1) se [p e q], então r; 2) p e [se q, então r]; 3) se p, então [q e r]. Assim B,C,A.",
      "concept": "Parênteses registram o alcance de cada conectivo e preservam a estrutura do enunciado.",
      "trap": "Mover a conjunção entre antecedente, consequente e nível externo.",
      "examTip": "Sublinhe o trecho completo introduzido por “se” e delimite o consequente.",
      "newExample": "“Se A, então B, e C” é ambígua sem escopo; “Se A, então (B e C)” fixa A→(B∧C).",
      "challenge": "Traduza “A ocorreu e, caso B ocorra, C ocorrerá”.",
      "desafioResposta": "A∧(B→C): A é afirmada independentemente da condicional.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-004-06",
    "optionComments": [
      "Incorreta. A primeira sentença tem antecedente p∧q, portanto B, e a terceira tem consequente q∧r, portanto A; a segunda é C.",
      "Correta. 1 é (p∧q)→r (B); 2 é p∧(q→r) (C); 3 é p→(q∧r) (A), respeitando o alcance dos conectivos.",
      "Incorreta. A terceira associação está correta, mas a primeira tem condicional externa e a segunda tem conjunção externa; correspondem a B e C.",
      "Incorreta. A primeira é B, porém a segunda mantém p fora da condicional (C) e a terceira mantém q∧r no consequente (A)."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-004-07",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-004",
      "topic": "Representação simbólica de proposições",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Considere p=“A comissão aprovou o pedido”, q=“A chefia assinou o pedido” e r=“O pedido foi encaminhado”. A regra afirma: “É falso que o pedido tenha sido encaminhado sem que a comissão o aprovasse; além disso, a chefia o assinou.” Qual tradução literal, mantendo a negação externa sobre o primeiro trecho?",
      "options": [
        "¬(r∧¬p)∧q",
        "¬r∧¬p∧q",
        "¬(r∧p)∧q",
        "¬(r∧¬p∧q)"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: “Encaminhado sem aprovação” é r∧¬p; negue o bloco e acrescente q.",
        "Incorreta: Nega o próprio encaminhamento, e não o bloco completo.",
        "Incorreta: “Sem aprovação” é ¬p, não p.",
        "Incorreta: Inclui a assinatura no alcance da negação, embora deva ser afirmada separadamente."
      ],
      "explanation": "Primeiro bloco: encaminhado sem aprovação = r∧¬p. A regra nega esse cenário: ¬(r∧¬p). “Além disso” acrescenta q por conjunção, fora da negação.",
      "concept": "Negação externa atua no grupo delimitado, não necessariamente em cada átomo isolado.",
      "trap": "Alargar o alcance da negação ou inverter a polaridade de “sem”.",
      "examTip": "Formalize a oração negada antes de acrescentar outros fatos.",
      "newExample": "“É falso que A ocorreu sem B” = ¬(A∧¬B), equivalente a A→B.",
      "challenge": "Simbolize “Não é verdade que p ocorreu sem q; além disso, r ocorreu”.",
      "desafioResposta": "¬(p∧¬q)∧r.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-004-07",
    "optionComments": [
      "Correta. Encaminhado sem aprovação é r∧¬p; sua negação externa é ¬(r∧¬p), e a assinatura q é acrescentada por conjunção independente.",
      "Incorreta. ¬r∧¬p exige que nem encaminhamento nem aprovação ocorram, condição mais restritiva e diferente de negar o encaminhamento sem aprovação.",
      "Incorreta. ¬(r∧p) nega encaminhamento com aprovação, mas o texto nega precisamente encaminhamento sem aprovação.",
      "Incorreta. A negação não deve alcançar q, pois além disso afirma positivamente a assinatura; q permanece fora do primeiro bloco negado."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-004-08",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-004",
      "topic": "Representação simbólica de proposições",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Use p=“O requerimento foi recebido”, q=“Foi deferido” e r=“Foi arquivado”. Julgue as traduções:\nI. “Foi recebido, mas não deferido” ↔ p∧¬q.\nII. “Foi deferido somente se foi recebido” ↔ p→q.\nIII. “Foi recebido e não é verdade que foi deferido ou arquivado” ↔ p∧¬(q∨r).\nQual sequência?",
      "options": [
        "V, V, F",
        "F, V, V",
        "V, F, V",
        "V, V, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é falsa: a direção correta é q→p; III é verdadeira.",
        "Incorreta: I é verdadeira, pois “mas” é conjunção.",
        "Correta: I e III são corretas; II troca condição necessária por suficiente.",
        "Incorreta: II é falsa, pois recebimento não é afirmado como suficiente."
      ],
      "explanation": "I: p∧¬q. II: “q somente se p” significa q→p. III: p está fora da negação, que abrange q∨r. Julgamentos V,F,V.",
      "concept": "A formalização preserva polaridade, escopo e direção da condição.",
      "trap": "Traduzir por ordem de palavras sem analisar a função de “somente se”.",
      "examTip": "Faça a tradução de cada item em separado; compare símbolo por símbolo.",
      "newExample": "“A é suficiente para B, mas C não ocorre” = (A→B)∧¬C.",
      "challenge": "Traduza “p é necessário para q e r não ocorreu”.",
      "desafioResposta": "(q→p)∧¬r: p é necessária para q, enquanto r é negada.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-004-08",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II é falsa: q somente se p significa q→p. III é verdadeira pela negação externa de q∨r.",
      "Incorreta. III é verdadeira, mas I também: recebido e não deferido é p∧¬q. II inverte condição necessária e suficiente.",
      "Correta. I corresponde a p∧¬q; II inverte a implicação q→p; III é p∧¬(q∨r). Logo V, F, V.",
      "Incorreta. I e III são verdadeiras, mas II é falsa porque p→q afirma que recebimento implica deferimento, diferente de deferimento somente se recebido."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT063_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut063(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-063 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-063 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-063 contém IDs órfãos');return result;}
