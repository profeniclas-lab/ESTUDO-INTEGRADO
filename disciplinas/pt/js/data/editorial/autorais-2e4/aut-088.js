// AUT-088: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe: 1. “Os técnicos trabalham”. 2. “Os técnicos estão disponíveis”. 3. “Os técnicos chegaram exaustos”. Tipos: A. nominal; B. verbo-nominal; C. verbal. Sequência 1–2–3:",
      "options": [
        "C – A – B.",
        "A – B – C.",
        "C – B – A.",
        "B – A – C."
      ],
      "answer": 0,
      "explanation": "Trabalham é verbo significativo sem predicativo; estão disponíveis liga sujeito a atributo; chegaram exaustos combina ação e estado.",
      "optionComments": [
        "Correta: distingue os três tipos pelo núcleo e predicativos.",
        "Incorreta: “trabalham” não é cópula e “chegaram exaustos” não é puramente verbal.",
        "Incorreta: “estão disponíveis” é nominal, não verbo-nominal.",
        "Incorreta: “trabalham” não tem predicativo."
      ],
      "id": "Q-POR-14-003-03",
      "moduleId": "POR-14",
      "subtopicId": "POR-14-003",
      "topic": "Predicado nominal, verbal e verbo-nominal",
      "concept": "Predicado verbal tem verbo significativo como núcleo; nominal tem predicativo do sujeito ligado por verbo de ligação; verbo-nominal reúne verbo significativo e predicativo.",
      "trap": "Para identificar verbo-nominal, localize o verbo significativo e a qualidade atribuída ao sujeito ou ao objeto.",
      "examTip": "Para identificar verbo-nominal, localize o verbo significativo e a qualidade atribuída ao sujeito ou ao objeto.",
      "newExample": "“As crianças brincavam” é verbal; “estavam tranquilas”, nominal; “voltaram cansadas”, verbo-nominal.",
      "challenge": "Classifique o predicado em “As estudantes chegaram confiantes” e justifique os dois núcleos.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-14-003-03",
    "optionComments": [
      "Correta. Trabalham é núcleo verbal significativo; estão disponíveis tem cópula e predicativo; chegaram exaustos reúne ação e estado do sujeito, na ordem C, A, B.",
      "Incorreta. Trabalham exprime atividade, não ligação a um atributo; chegaram exaustos possui dois núcleos informativos, não apenas o verbo.",
      "Incorreta. Estão disponíveis contém verbo de ligação e predicativo, sem evento autônomo; chegaram exaustos combina chegada e estado, e não constitui predicado nominal.",
      "Incorreta. Trabalham não atribui qualidade por predicativo; chegaram exaustos apresenta o verbo chegar e o estado concomitante dos técnicos."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere as construções indicadas, distinguindo o valor de estado e o de permanência espacial: I. Em “Ela ficou alegre”, “ficou” atua como verbo de ligação. II. Em “Ela ficou na sala”, “ficou” indica permanência em lugar e forma predicado verbal na análise escolar adotada. III. Em “Ela saiu alegre”, há predicado verbo-nominal. Assinale:",
      "options": [
        "Apenas I e II.",
        "I, II e III.",
        "Apenas II e III.",
        "Apenas I."
      ],
      "answer": 1,
      "explanation": "O mesmo verbo pode assumir função diferente segundo a construção, e saiu alegre combina evento e predicativo.",
      "optionComments": [
        "Incorreta: III também é verdadeira, pois alegre predica o sujeito na saída.",
        "Correta: os três enunciados refletem a dependência contextual da predicação.",
        "Incorreta: I também é correta na construção com atributo.",
        "Incorreta: II e III também são corretas."
      ],
      "id": "Q-POR-14-003-04",
      "moduleId": "POR-14",
      "subtopicId": "POR-14-003",
      "topic": "Predicado nominal, verbal e verbo-nominal",
      "concept": "Predicado verbal tem verbo significativo como núcleo; nominal tem predicativo do sujeito ligado por verbo de ligação; verbo-nominal reúne verbo significativo e predicativo.",
      "trap": "Não decida pelo nome da classe; considere a função sintática e o sentido da construção.",
      "examTip": "Para identificar verbo-nominal, localize o verbo significativo e a qualidade atribuída ao sujeito ou ao objeto.",
      "newExample": "“O servidor ficou imóvel” apresenta verbo de ligação; “ficou na recepção” descreve permanência espacial.",
      "challenge": "Compare “a aluna ficou contente” e “a aluna ficou na escola” pela função de “ficou”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-14-003-04",
    "optionComments": [
      "Incorreta. Alegre em saiu alegre caracteriza o sujeito durante a saída; o verbo significativo e o atributo coexistem, tornando III igualmente verdadeira.",
      "Correta. Em I, ficar liga o sujeito a um estado; em II, exprime permanência espacial na análise adotada; em III, sair expressa evento acompanhado de predicativo.",
      "Incorreta. Ficou alegre apresenta mudança de estado, e alegre exerce função de predicativo do sujeito; portanto, I também deve integrar a resposta.",
      "Incorreta. Na análise escolar indicada, ficou na sala expressa permanência espacial e saiu alegre reúne ação e estado; II e III não podem ser descartadas."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe: 1. “O projeto é viável”. 2. “Considero o projeto viável”. 3. “Os técnicos chegaram animados”. Classifique o termo final: A. predicativo do objeto; B. predicativo do sujeito em oração com verbo significativo; C. predicativo do sujeito em predicado nominal. Sequência:",
      "options": [
        "A – B – C.",
        "C – A – B.",
        "C – B – A.",
        "B – C – A."
      ],
      "answer": 1,
      "explanation": "Na primeira, viável predica o sujeito com cópula; na segunda, o objeto de considerar; na terceira, o sujeito de chegaram.",
      "optionComments": [
        "Incorreta: a primeira não possui objeto a que viável se refira.",
        "Correta: a relação com sujeito ou objeto determina a classificação.",
        "Incorreta: no segundo caso, viável refere-se ao objeto projeto.",
        "Incorreta: “chegaram animados” não é predicado nominal."
      ],
      "id": "Q-POR-14-004-03",
      "moduleId": "POR-14",
      "subtopicId": "POR-14-004",
      "topic": "Predicativo do sujeito e do objeto",
      "concept": "Predicativo do sujeito atribui estado ou qualidade ao sujeito; predicativo do objeto atribui característica ao objeto de um verbo.",
      "trap": "Pergunte “quem foi considerado ou julgado assim?” antes de classificar o predicativo.",
      "examTip": "Pergunte “quem foi considerado ou julgado assim?” antes de classificar o predicativo.",
      "newExample": "“O texto parece claro” é predicativo do sujeito; “Julguei o texto claro” é predicativo do objeto.",
      "challenge": "Atribua função a “pronto” em “O relatório ficou pronto” e “Considerei o relatório pronto”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-14-004-03",
    "optionComments": [
      "Incorreta. Em o projeto é viável, viável atribui qualidade ao sujeito o projeto mediante verbo de ligação; não há objeto direto nessa oração.",
      "Correta. Viável predica o sujeito com é, depois o objeto o projeto com considero; animados caracteriza o sujeito os técnicos com verbo significativo chegaram.",
      "Incorreta. Considero seleciona o projeto como objeto direto, e viável atribui a ele uma avaliação; animados, por sua vez, refere-se ao sujeito os técnicos.",
      "Incorreta. É viável tem predicativo associado a cópula, enquanto considero o projeto viável atribui qualidade ao objeto; chegaram animados não possui verbo de ligação."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Em “Precisa-se de atendentes”, a análise tradicional da partícula “se” é:",
      "options": [
        "Partícula apassivadora, porque “atendentes” seriam o sujeito paciente da oração.",
        "Índice de indeterminação do sujeito.",
        "Pronome reflexivo, pois os atendentes precisariam de si mesmos.",
        "Partícula apassivadora, porque todo verbo seguido de “se” aceita passiva analítica."
      ],
      "answer": 1,
      "explanation": "“Precisar de” é transitivo indireto; o se indetermina o sujeito, e o verbo fica na 3ª pessoa do singular.",
      "optionComments": [
        "Incorreta: “de atendentes” é complemento preposicionado, não sujeito paciente.",
        "Correta: com “precisar de”, a oração mantém verbo singular e sujeito indeterminado.",
        "Incorreta: o enunciado não descreve ação que recai reflexivamente sobre o agente.",
        "Incorreta: a função do “se” depende da transitividade do verbo; não é sempre apassivador."
      ],
      "id": "Q-POR-14-005-02",
      "moduleId": "POR-14",
      "subtopicId": "POR-14-005",
      "topic": "Sujeito posposto, indeterminação e impessoalidade",
      "concept": "Sujeito posposto aparece depois do verbo; a indeterminação evita identificar o agente; impessoalidade exclui sujeito; a passiva sintética apresenta sujeito paciente.",
      "trap": "Não decida pelo nome da classe; considere a função sintática e o sentido da construção.",
      "examTip": "Se houver “se”, teste a possibilidade de transformação em passiva analítica e confira a transitividade.",
      "newExample": "“Necessita-se de revisores” não admite “necessitam-se” nessa acepção.",
      "challenge": "Compare a função de “se” em “Alugam-se salas” e “Precisa-se de salas”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-14-005-02",
    "optionComments": [
      "Incorreta. A preposição de introduz complemento exigido por precisar nessa acepção; atendentes não é sujeito paciente e não desencadeia concordância verbal.",
      "Correta. Precisar de é transitivo indireto; se indetermina quem precisa, enquanto de atendentes funciona como objeto indireto e o verbo permanece no singular.",
      "Incorreta. Não há agente expresso que pratique ação sobre si próprio; de atendentes designa aquilo de que alguém necessita, não o próprio agente.",
      "Incorreta. A passiva sintética exige verbo transitivo direto ou direto e indireto; precisar de, nessa acepção, não permite transformar atendentes em sujeito paciente."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue: ( ) “Chegaram convites”: sujeito posposto convites. ( ) “Há convites”: oração sem sujeito. ( ) “Entregam-se convites”: convites é sujeito paciente. ( ) “Necessita-se de convites”: convites exige plural verbal. Sequência:",
      "options": [
        "V – F – V – F.",
        "F – V – V – V.",
        "V – V – V – F.",
        "V – V – F – V."
      ],
      "answer": 2,
      "explanation": "No último caso, necessita-se de é construção com verbo transitivo indireto e sujeito indeterminado; o verbo fica no singular.",
      "optionComments": [
        "Incorreta: “há convites” não apresenta sujeito.",
        "Incorreta: “chegaram convites” concorda com sujeito posposto e o último item é falso.",
        "Correta: os três primeiros termos recebem análises diferentes e válidas.",
        "Incorreta: “entregam-se” permite leitura passiva; “necessita-se” não concorda com convites."
      ],
      "id": "Q-POR-14-005-03",
      "moduleId": "POR-14",
      "subtopicId": "POR-14-005",
      "topic": "Sujeito posposto, indeterminação e impessoalidade",
      "concept": "Sujeito posposto aparece depois do verbo; a indeterminação evita identificar o agente; impessoalidade exclui sujeito; a passiva sintética apresenta sujeito paciente.",
      "trap": "Se houver “se”, teste a possibilidade de transformação em passiva analítica e confira a transitividade.",
      "examTip": "Se houver “se”, teste a possibilidade de transformação em passiva analítica e confira a transitividade.",
      "newExample": "“Publicaram-se pareceres” tem sujeito paciente; “Tratou-se de pareceres” não apresenta passiva sintética.",
      "challenge": "Explique por que a presença de “de” em “necessita-se de auxílio” afeta a análise de “se”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-14-005-03",
    "optionComments": [
      "Incorreta. A segunda afirmação é verdadeira: haver existencial não possui sujeito, diferentemente de chegar com convites como sujeito posposto.",
      "Incorreta. Chegaram concorda com convites, sujeito expresso depois do verbo; necessita-se de convites, ao contrário, fica no singular por indeterminação do sujeito.",
      "Correta. Convites é sujeito posposto de chegaram; há é impessoal; entregam-se equivale a convites são entregues; necessita-se de tem complemento indireto e verbo singular.",
      "Incorreta. Entregam-se convites admite passiva analítica e concordância plural; necessita-se de convites não admite essa transformação, logo a terceira é verdadeira e a quarta falsa."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Complete a sequência em norma-padrão: “________ novas vagas na unidade; ________ candidatos interessados e ________ comprovantes”. Use, na ordem, haver existencial, existir e passiva sintética de entregar.",
      "options": [
        "Hão / existe / entrega-se.",
        "Hão / existem / entrega-se.",
        "Há / existe / entrega-se.",
        "Há / existem / entregam-se."
      ],
      "answer": 3,
      "explanation": "Haver existencial fica no singular; existir concorda com candidatos; entregar-se na voz passiva concorda com comprovantes.",
      "optionComments": [
        "Incorreta: pluraliza haver e singulariza existir e entregar com sujeitos plurais.",
        "Incorreta: pluraliza haver e deixa entregar no singular apesar de comprovantes.",
        "Incorreta: existir e entregar exigem plural nas construções apresentadas.",
        "Correta: respeita a impessoalidade, a concordância do sujeito posposto e a passiva sintética."
      ],
      "id": "Q-POR-14-005-04",
      "moduleId": "POR-14",
      "subtopicId": "POR-14-005",
      "topic": "Sujeito posposto, indeterminação e impessoalidade",
      "concept": "Sujeito posposto aparece depois do verbo; a indeterminação evita identificar o agente; impessoalidade exclui sujeito; a passiva sintética apresenta sujeito paciente.",
      "trap": "Não decida pelo nome da classe; considere a função sintática e o sentido da construção.",
      "examTip": "Se houver “se”, teste a possibilidade de transformação em passiva analítica e confira a transitividade.",
      "newExample": "“Há comunicados”; “existem comunicados”; “enviam-se comunicados” usam, respectivamente, haver impessoal, existir pessoal e passiva.",
      "challenge": "Flexione corretamente “haver”, “existir” e “divulgar-se” diante de “novos resultados”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-14-005-04",
    "optionComments": [
      "Incorreta. Haver existencial é impessoal e exige há; existir concorda com candidatos, e entregar na passiva sintética concorda com comprovantes, ambos no plural.",
      "Incorreta. Hão não cabe com sentido existencial; existem concorda adequadamente com candidatos, mas entrega-se deveria flexionar no plural diante do sujeito paciente comprovantes.",
      "Incorreta. Há está adequado por impessoalidade; candidatos é sujeito plural de existir e comprovantes é sujeito paciente plural de entregar, exigindo existem e entregam-se.",
      "Correta. Há permanece singular sem sujeito; existem concorda com candidatos interessados; entregam-se concorda com comprovantes, equivalendo a comprovantes são entregues."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-23-001-02",
      "moduleId": "POR-23",
      "subtopicId": "POR-23-001",
      "topic": "Metáfora, metonímia e comparação",
      "type": "associacao",
      "difficulty": "media",
      "stem": "No contexto de uma apresentação teatral, considere que “palco” representa os artistas. Associe (1. metáfora; 2. metonímia; 3. comparação): ( ) “O arquivo é um labirinto.” ( ) “O público aplaudiu o palco.” ( ) “O arquivo parece um labirinto.”",
      "options": [
        "1 – 2 – 3",
        "2 – 1 – 3",
        "3 – 2 – 1",
        "1 – 3 – 2"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: há semelhança implícita, troca lugar–ocupantes e comparação explícita, respectivamente.",
        "Incorreta: o arquivo como labirinto não depende de contiguidade.",
        "Incorreta: parece explicita a semelhança, logo é comparação no último caso.",
        "Incorreta: o palco designa os artistas por contiguidade, não símile."
      ],
      "explanation": "A metáfora aproxima realidades implicitamente, a metonímia nomeia artistas por palco e a comparação explicita semelhança.",
      "concept": "Metáfora estabelece aproximação implícita; comparação explicita semelhança; metonímia troca designações por vínculo de contiguidade.",
      "trap": "Classificar toda substituição não literal como metáfora.",
      "examTip": "Pergunte se os termos se relacionam por semelhança (metáfora/comparação) ou contiguidade (metonímia). Para este item, decida a partir de: A metáfora aproxima realidades implicitamente, a metonímia nomeia artistas por palco e a comparação explicita semelhança.",
      "newExample": "“A chefia é uma bússola” usa metáfora; “a chefia orienta como uma bússola” explicita a comparação.",
      "challenge": "Como diferenciar metonímia e metáfora no segundo enunciado?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-23-001-02",
    "optionComments": [
      "Correta. Arquivo e labirinto são aproximados implicitamente; palco designa os artistas por vínculo lugar-ocupantes; parece explicita a analogia, respectivamente metáfora, metonímia e comparação.",
      "Incorreta. Arquivo não designa algo ligado materialmente a um labirinto; a semelhança funcional sugere dificuldade de orientação, enquanto palco substitui os artistas por contiguidade.",
      "Incorreta. A primeira construção identifica figuradamente arquivo e labirinto sem marcador comparativo; a terceira usa parece para tornar explícita a semelhança, invertendo as classificações propostas.",
      "Incorreta. A primeira metáfora está bem classificada, mas palco representa artistas por associação contextual, e parece um labirinto explicita uma comparação, não uma metonímia."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-23-001-03",
      "moduleId": "POR-23",
      "subtopicId": "POR-23-001",
      "topic": "Metáfora, metonímia e comparação",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Em uma campanha de incentivo à leitura, aparece a frase “Cada livro é uma janela para mundos desconhecidos”. Qual interpretação é mais adequada?",
      "options": [
        "Trata-se de metonímia: janela substitui uma biblioteca física por contiguidade.",
        "Trata-se de metáfora: livro é aproximado de janela pela possibilidade de acesso a outras experiências.",
        "Trata-se de comparação explícita: o conectivo como estabelece a relação.",
        "Trata-se de descrição literal: todos os livros possuem uma janela material."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: o vínculo livro–janela é de semelhança funcional, não de proximidade material.",
        "Correta: a metáfora atribui ao livro a função simbólica de abrir perspectivas.",
        "Incorreta: não há como ou outro elemento que explicite um símile.",
        "Incorreta: janela não é componente físico universal dos livros."
      ],
      "explanation": "Livro e janela são aproximados por analogia de acesso; a equivalência é figurada, não literal.",
      "concept": "Metáfora estabelece aproximação implícita; comparação explicita semelhança; metonímia troca designações por vínculo de contiguidade.",
      "trap": "Interpretar a metáfora como identidade física entre os objetos.",
      "examTip": "Pergunte se os termos se relacionam por semelhança (metáfora/comparação) ou contiguidade (metonímia). Para este item, decida a partir de: Livro e janela são aproximados por analogia de acesso; a equivalência é figurada, não literal.",
      "newExample": "“A pesquisa foi uma ponte entre teorias” também usa metáfora por semelhança de conexão.",
      "challenge": "Que palavras mudariam a frase para uma comparação explícita?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "question-bank-hard"
    },
    "id": "Q-POR-23-001-03",
    "optionComments": [
      "Incorreta. Livro e janela compartilham simbolicamente a possibilidade de acesso a outras experiências; não há substituição entre biblioteca e objeto por relação de contiguidade.",
      "Correta. Janela funciona como imagem de abertura de perspectivas: a construção identifica figuradamente o livro com algo que permite acesso a novos mundos, sem conectivo comparativo.",
      "Incorreta. A frase emprega o verbo ser, não como ou parece; a analogia é construída por identificação figurada, não por comparação marcada explicitamente.",
      "Incorreta. O contexto de incentivo à leitura atribui sentido figurado a janela; a abertura para experiências imaginadas não implica que o livro contenha uma abertura física."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-23-001-04",
      "moduleId": "POR-23",
      "subtopicId": "POR-23-001",
      "topic": "Metáfora, metonímia e comparação",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Em cada alternativa, a explicação da figura está correta, EXCETO em:",
      "options": [
        "“Li uma autora brasileira”: autora pode designar obras, por metonímia.",
        "“Sua memória é um cofre”: o cofre fornece imagem metafórica de guarda.",
        "“A sala parecia um formigueiro”: a semelhança é explicitada por parecia.",
        "“Bebeu um copo de água”: copo pela água é metáfora fundada na semelhança."
      ],
      "answer": 3,
      "optionComments": [
        "Correta: autoria relaciona a pessoa às obras por contiguidade.",
        "Correta: a imagem compara memória e recipiente sem conectivo explícito.",
        "Correta: parecia sinaliza comparação explícita entre sala e formigueiro.",
        "Incorreta, como exige o comando: copo pelo conteúdo é metonímia, não metáfora."
      ],
      "explanation": "Em “bebeu um copo”, recipiente designa o líquido nele contido: relação de contiguidade metonímica.",
      "concept": "Metáfora estabelece aproximação implícita; comparação explicita semelhança; metonímia troca designações por vínculo de contiguidade.",
      "trap": "Confundir relação recipiente–conteúdo com semelhança figurativa.",
      "examTip": "Pergunte se os termos se relacionam por semelhança (metáfora/comparação) ou contiguidade (metonímia). Para este item, decida a partir de: Em “bebeu um copo”, recipiente designa o líquido nele contido: relação de contiguidade metonímica.",
      "newExample": "“O auditório se levantou” pode designar as pessoas presentes, por metonímia lugar–ocupantes.",
      "challenge": "Explique por que “copo” e “água” não são semelhantes no mesmo sentido de metáfora.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "question-bank-hard"
    },
    "id": "Q-POR-23-001-04",
    "optionComments": [
      "Incorreta. A classificação é adequada: ler uma autora significa ler obras produzidas por ela, uma substituição baseada na relação autora e obra, não em semelhança.",
      "Incorreta. A classificação é adequada: memória e cofre são associados figuradamente pela função de guardar, mediante identificação sem conectivo comparativo.",
      "Incorreta. A classificação é adequada: parecia estabelece expressamente a aproximação entre a agitação da sala e a de um formigueiro.",
      "Correta. É a exceção: copo designa a quantidade ou o líquido contido no recipiente; a associação recipiente-conteúdo é metonímica, e não uma analogia de semelhança."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-23-002-03",
      "moduleId": "POR-23",
      "subtopicId": "POR-23-002",
      "topic": "Antítese, paradoxo e eufemismo",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe as figuras (1. antítese; 2. paradoxo; 3. eufemismo) aos casos: ( ) “A empresa reduzirá o quadro”, em comunicado que se refere a demissões. ( ) “A ausência dele era a presença mais forte na reunião”, em crônica. ( ) “Alguns silenciaram; outros protestaram”, em relato.",
      "options": [
        "1 – 2 – 3",
        "3 – 1 – 2",
        "2 – 3 – 1",
        "3 – 2 – 1"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: reduzir o quadro atenua demissões, não é apenas oposição.",
        "Incorreta: o segundo trecho reúne tensão paradoxal, não mera antítese.",
        "Incorreta: a primeira frase é atenuação contextual, não paradoxo.",
        "Correta: atenuação, tensão interna e oposição de comportamentos."
      ],
      "explanation": "A ordem é eufemismo, paradoxo e antítese, dadas as situações expressas no enunciado.",
      "concept": "Antítese aproxima sentidos opostos; paradoxo reúne ideias aparentemente incompatíveis; eufemismo suaviza expressão potencialmente dura.",
      "trap": "Ignorar que o eufemismo suaviza a formulação e pode reduzir a transparência.",
      "examTip": "Antítese exige contraste; paradoxo exige tensão semântica internamente interpretável; eufemismo pede atenuação de um referente. Para este item, decida a partir de: A ordem é eufemismo, paradoxo e antítese, dadas as situações expressas no enunciado.",
      "newExample": "“O gestor não renovará alguns contratos” pode ser formulação atenuada em certas situações, mas seu significado factual deve permanecer claro.",
      "challenge": "Por que reduzir o quadro pode ser problemático em um comunicado que exige máxima clareza?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "question-bank-hard"
    },
    "id": "Q-POR-23-002-03",
    "optionComments": [
      "Incorreta. Reduzir o quadro suaviza a referência a demissões; silenciar e protestar contrastam comportamentos, não suavizam um referente, portanto a primeira e a última classificações falham.",
      "Incorreta. Ausência e presença não aparecem apenas como termos contrastantes: atribuir máxima presença à ausência produz incompatibilidade aparente que ganha sentido pelo impacto da pessoa ausente.",
      "Incorreta. Reduzir o quadro atenua a expressão demissões sem gerar incompatibilidade lógica; ausência como presença forte constrói paradoxo, não eufemismo.",
      "Correta. Reduzir o quadro suaviza demissões; ausência que se torna presença expressa tensão interpretável; silenciar e protestar põem comportamentos opostos em contraste: 3, 2, 1."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-23-002-04",
      "moduleId": "POR-23",
      "subtopicId": "POR-23-002",
      "topic": "Antítese, paradoxo e eufemismo",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre os efeitos das figuras, assinale a alternativa INCORRETA.",
      "options": [
        "A antítese pode ressaltar divergência por termos de sentidos opostos.",
        "O paradoxo pode convidar a uma leitura que reconcilia aparentes contradições.",
        "O eufemismo sempre aumenta a precisão informativa de documentos oficiais.",
        "O eufemismo pode modificar o tom de uma notícia desfavorável."
      ],
      "answer": 2,
      "optionComments": [
        "Correta: oposição é o núcleo da antítese contextual.",
        "Correta: tensão paradoxal pode criar significado figurado.",
        "Incorreta, como exige o comando: a atenuação pode ocultar o conteúdo e prejudicar a precisão.",
        "Correta: suavização de um fato desagradável afeta o tom da mensagem."
      ],
      "explanation": "Não se pode afirmar que suavizar sempre torna documento mais preciso; pode inclusive mascarar informação exigida.",
      "concept": "Antítese aproxima sentidos opostos; paradoxo reúne ideias aparentemente incompatíveis; eufemismo suaviza expressão potencialmente dura.",
      "trap": "Confundir delicadeza discursiva com garantia automática de clareza.",
      "examTip": "Antítese exige contraste; paradoxo exige tensão semântica internamente interpretável; eufemismo pede atenuação de um referente. Para este item, decida a partir de: Não se pode afirmar que suavizar sempre torna documento mais preciso; pode inclusive mascarar informação exigida.",
      "newExample": "“Haverá uma adequação do quadro” pode exigir esclarecimento objetivo se significar demissões.",
      "challenge": "Como distinguir uma formulação respeitosa de uma formulação que esconde o fato?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "question-bank-hard"
    },
    "id": "Q-POR-23-002-04",
    "optionComments": [
      "Incorreta. A afirmação é válida: aproximar termos ou comportamentos opostos permite salientar diferenças, como silêncio e protesto, sem necessariamente produzir contradição interna.",
      "Incorreta. A afirmação é válida: o paradoxo une ideias aparentemente incompatíveis e pode revelar sentido contextual, como a influência simbólica de alguém ausente.",
      "Correta. É a afirmação incorreta solicitada: suavizar demissões como redução do quadro pode obscurecer o referente; a atenuação de tom não garante precisão informativa.",
      "Incorreta. A afirmação é válida: substituir uma expressão dura por outra menos direta pode diminuir o impacto emocional de uma notícia, mesmo preservando parte do conteúdo."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-23-003-02",
      "moduleId": "POR-23",
      "subtopicId": "POR-23-003",
      "topic": "Hipérbole, personificação e ironia",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma fila demora muito e alguém exclama, em evidente reclamação: “Esperei mil vidas para ser atendido!”. Qual figura predomina?",
      "options": [
        "Metonímia, pois vidas substitui guichês por contiguidade.",
        "Hipérbole, pois há exagero intencional da duração percebida.",
        "Antítese, pois dois termos opostos aparecem na frase.",
        "Eufemismo, pois a espera é suavizada por uma imagem."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: não há troca contígua entre vidas e guichês.",
        "Correta: a duração impossível no contexto intensifica a demora por exagero.",
        "Incorreta: a frase não contrapõe pares de sentidos opostos.",
        "Incorreta: a exclamação intensifica, em vez de suavizar a experiência."
      ],
      "explanation": "O exagero de mil vidas não é medida cronológica; reforça o incômodo da longa espera.",
      "concept": "Hipérbole intensifica além do literal; personificação atribui ações humanas a não humanos; ironia opõe sentido literal e intenção contextual.",
      "trap": "Confundir dado quantitativo literal com exagero expressivo contextual.",
      "examTip": "Ironia precisa de contexto que justifique leitura contrária; hipérbole não exige número exagerado, e personificação não se aplica a processos literais de máquinas. Para este item, decida a partir de: O exagero de mil vidas não é medida cronológica; reforça o incômodo da longa espera.",
      "newExample": "“A reunião levou uma eternidade” também pode ser hipérbole temporal.",
      "challenge": "Por que números enormes nem sempre formam hipérbole em textos científicos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-23-003-02",
    "optionComments": [
      "Incorreta. Mil vidas não substitui guichês nem outro referente associado por contiguidade; a quantidade impossível intensifica a percepção subjetiva da longa demora.",
      "Correta. Mil vidas amplia intencionalmente a duração da espera além de qualquer medida plausível, intensificando a reclamação; esse exagero expressivo caracteriza hipérbole.",
      "Incorreta. Não existe par de sentidos opostos estruturando a frase; a figura se concentra na amplificação desmedida do tempo percebido.",
      "Incorreta. A expressão não ameniza a experiência negativa: exagera a demora para destacar a insatisfação do falante, efeito contrário à suavização eufemística."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-23-003-04",
      "moduleId": "POR-23",
      "subtopicId": "POR-23-003",
      "topic": "Hipérbole, personificação e ironia",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe (1. hipérbole; 2. personificação; 3. ironia) aos enunciados e contextos.\n( ) “O vento protestava nas janelas” (narrativa).\n( ) “Já te esperei dez séculos” (diálogo de alguém impaciente).\n( ) “Que serviço veloz!”, dito após atraso muito grande (reclamação).",
      "options": [
        "2 – 1 – 3",
        "1 – 2 – 3",
        "2 – 3 – 1",
        "3 – 1 – 2"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: protestar humaniza o vento; dez séculos exagera; elogio contradiz atraso.",
        "Incorreta: vento não expressa aqui medida exagerada de tempo.",
        "Incorreta: o exagero do segundo caso não é crítica por sentido invertido.",
        "Incorreta: a primeira frase não traz avaliação literal invertida pelo contexto."
      ],
      "explanation": "A sequência 2-1-3 depende dos sinais de humanização, exagero e incongruência avaliativa.",
      "concept": "Hipérbole intensifica além do literal; personificação atribui ações humanas a não humanos; ironia opõe sentido literal e intenção contextual.",
      "trap": "Classificar ironia por palavra isolada e personificação por qualquer verbo em sujeito não humano.",
      "examTip": "Ironia precisa de contexto que justifique leitura contrária; hipérbole não exige número exagerado, e personificação não se aplica a processos literais de máquinas. Para este item, decida a partir de: A sequência 2-1-3 depende dos sinais de humanização, exagero e incongruência avaliativa.",
      "newExample": "“O computador se recusou a colaborar” personifica máquina numa reclamação informal.",
      "challenge": "Qual exemplo poderia deixar de ser figura se fosse entendido de modo literal?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "question-bank-hard"
    },
    "id": "Q-POR-23-003-04",
    "optionComments": [
      "Correta. Protestar atribui ação humana ao vento; dez séculos exagera a espera; elogiar velocidade após atraso comunica crítica pelo contraste contextual: personificação, hipérbole e ironia.",
      "Incorreta. O vento recebe comportamento humano, não exagero de quantidade; dez séculos amplia a duração de modo impossível, sem atribuir traço humano a entidade inanimada.",
      "Incorreta. O segundo enunciado exagera a espera, sem inverter elogio e crítica; a terceira frase é irônica porque veloz contrasta com o atraso explicitado.",
      "Incorreta. Protestar humaniza o vento sem intenção de dizer o oposto; que serviço veloz, diante de atraso, inverte o valor do elogio e constitui ironia."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-23-004-02",
      "moduleId": "POR-23",
      "subtopicId": "POR-23-004",
      "topic": "Elipse, pleonasmo e inversão",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe (1. elipse/zeugma; 2. pleonasmo; 3. inversão) às frases: \n( ) “Ana leu três atas; Bruno, duas.”\n( ) “Eu mesmo vi com meus próprios olhos.”\n( ) “Da praça vinham os cantos.”",
      "options": [
        "1 – 3 – 2",
        "2 – 1 – 3",
        "1 – 2 – 3",
        "3 – 2 – 1"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: a segunda frase repete conteúdo, não altera principalmente a ordem.",
        "Incorreta: a primeira omite verbo, não repete informação.",
        "Correta: verbo suprimido, ênfase reiterativa e deslocamento da ordem usual.",
        "Incorreta: a primeira é elipse e a terceira é inversão."
      ],
      "explanation": "A primeira omite leu, a segunda reforça a experiência visual e a terceira antepõe adjunto e verbo ao sujeito.",
      "concept": "Elipse omite termo recuperável; pleonasmo repete conteúdo, com ou sem valor expressivo; inversão altera a ordem não marcada dos termos.",
      "trap": "Afirmar que repetição enfática é sempre erro, sem considerar efeito expressivo.",
      "examTip": "Procure termo recuperável para elipse; redundância com ênfase para pleonasmo; deslocamento sintático relevante para inversão. Para este item, decida a partir de: A primeira omite leu, a segunda reforça a experiência visual e a terceira antepõe adjunto e verbo ao sujeito.",
      "newExample": "“Pedro enviou a carta; Clara, o relatório” apresenta verbo recuperado do primeiro trecho.",
      "challenge": "Como ficaria a terceira frase em ordem mais direta?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-23-004-02",
    "optionComments": [
      "Incorreta. A omissão de leu é recuperável no primeiro período, mas próprios olhos reforça informação já implicada por ver; não desloca termos, ao contrário da última frase.",
      "Incorreta. Ana leu três atas; Bruno, duas omite verbo anteriormente expresso, não repete semanticamente uma informação; próprios olhos enfatiza o ato de ver, sem omissão.",
      "Correta. Na primeira frase leu fica subentendido por zeugma; próprios olhos reforça o testemunho por pleonasmo; da praça vinham os cantos antepõe o locativo e pospõe o sujeito.",
      "Incorreta. A primeira construção omite leu na segunda oração; a última altera a ordem habitual os cantos vinham da praça, sem suprimir termo recuperável."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-23-004-03",
      "moduleId": "POR-23",
      "subtopicId": "POR-23-004",
      "topic": "Elipse, pleonasmo e inversão",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Em uma crônica, a narradora escreve “Vi, com meus próprios olhos, a praça renascer”. Qual análise é mais rigorosa?",
      "options": [
        "A expressão “com meus próprios olhos” pode ser pleonasmo enfático, intensificando o testemunho.",
        "A construção é necessariamente agramatical porque repete ver e olhos.",
        "É zeugma, pois se omite o verbo ver.",
        "É metonímia: olhos substitui todas as pessoas presentes na praça."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: a repetição semântica pode valorizar a experiência pessoal no gênero literário.",
        "Incorreta: redundância expressiva não é, por si, erro gramatical.",
        "Incorreta: o verbo vi está explícito; nada foi elidido nesse ponto.",
        "Incorreta: olhos reforça a percepção da narradora, sem designar um grupo de pessoas."
      ],
      "explanation": "O pleonasmo pode cumprir função enfática e não ser vício obrigatório no contexto de crônica.",
      "concept": "Elipse omite termo recuperável; pleonasmo repete conteúdo, com ou sem valor expressivo; inversão altera a ordem não marcada dos termos.",
      "trap": "Tratar todo pleonasmo como erro universal, ignorando gênero e intenção.",
      "examTip": "Procure termo recuperável para elipse; redundância com ênfase para pleonasmo; deslocamento sintático relevante para inversão. Para este item, decida a partir de: O pleonasmo pode cumprir função enfática e não ser vício obrigatório no contexto de crônica.",
      "newExample": "“Ouvi com estes ouvidos o aviso” pode ser ênfase, embora excessivo num relatório técnico.",
      "challenge": "Por que a mesma construção poderia ser reduzida em um parecer administrativo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "question-bank-hard"
    },
    "id": "Q-POR-23-004-03",
    "optionComments": [
      "Correta. Ver já envolve a visão, mas a repetição semântica com meus próprios olhos pode enfatizar a experiência direta da narradora; no gênero crônica, o pleonasmo pode ser expressivo.",
      "Incorreta. Redundância semântica não equivale automaticamente a erro gramatical; a expressão pode produzir ênfase deliberada sem infringir a estrutura sintática da oração.",
      "Incorreta. O verbo vi aparece expressamente na frase; não há supressão de verbo anteriormente mencionado que caracterize zeugma nesse trecho.",
      "Incorreta. Olhos permanece ligado ao instrumento da percepção da narradora; não representa o público da praça por contiguidade, e a expressão reforça a ideia de testemunho."
    ],
    "notaEditorial": "Revisão individualizada de análise sintática, figuras de linguagem e argumentação conforme o comando; gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT088_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut088(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-088 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-088 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-088 contém IDs órfãos');return result;}
