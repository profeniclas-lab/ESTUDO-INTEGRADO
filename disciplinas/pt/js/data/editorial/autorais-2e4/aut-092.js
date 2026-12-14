// AUT-092: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-POR-05-005-03",
      "moduleId": "POR-05",
      "subtopicId": "POR-05-005",
      "topic": "Pressuposição, subentendido e ironia",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Situação: depois de três quedas de conexão, uma usuária diz “Que ótimo, o portal caiu outra vez!”. I. Há indício contextual de ironia. II. “Outra vez” sinaliza recorrência. III. O elogio é necessariamente literal porque “ótimo” é palavra positiva. IV. A frase permite inferir insatisfação, mas não a causa técnica precisa da queda. Assinale V/F.",
      "options": [
        "F – V – V – F",
        "V – V – F – V",
        "V – F – F – V",
        "V – V – V – F"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: a repetição e o contraste sustentam ironia, e III é falsa.",
        "Correta: o contexto sustenta ironia; “outra vez” indica repetição; não há causa técnica.",
        "Incorreta: II é verdadeira porque “outra vez” marca recorrência.",
        "Incorreta: III é falsa e IV verdadeira: não há dado sobre causa técnica."
      ],
      "explanation": "I verdadeira: avaliação positiva contradiz situação frustrante. II verdadeira: recorrência explícita. III falsa: sentido literal não é obrigatório. IV verdadeira: falta causa técnica.",
      "concept": "Pressuposto é conteúdo tomado como dado por certas expressões ou construções; subentendido é sentido inferido contextualmente; ironia pode produzir distância entre formulação literal e avaliação pretendida.",
      "trap": "Julgar o tom apenas pelo valor lexical positivo de “ótimo”, ignorando o contexto.",
      "examTip": "Na sequência V/F, confira cada afirmação: As quedas anteriores justificam ironia de “ótimo”; “outra vez” indica repetição, não diagnóstico técnico.",
      "newExample": "“Que maravilha, perdi a conexão novamente!” tende a expressar insatisfação.",
      "challenge": "A fala prova que a queda ocorreu por falha da operadora?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-05-005-03",
    "optionComments": [
      "Incorreta. I é verdadeira: o elogio contrasta com três falhas frustrantes. III é falsa porque a avaliação positiva pode ser irônica; IV é verdadeira porque não se informa diagnóstico técnico.",
      "Correta. A oposição entre ótimo e as quedas sustenta ironia; outra vez indica repetição; o elogio não precisa ser literal e a causa técnica não é identificada. V, V, F, V.",
      "Incorreta. II é verdadeira: outra vez indica que a queda se repetiu, independentemente de se conhecer o mecanismo técnico responsável pelo problema.",
      "Incorreta. III é falsa porque o sentido pragmático de ótimo depende da situação; IV é verdadeira, pois a insatisfação inferida não identifica a causa da falha."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-05-005-04",
      "moduleId": "POR-05",
      "subtopicId": "POR-05-005",
      "topic": "Pressuposição, subentendido e ironia",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre “Pedro também entregou o formulário”, todas as afirmações a seguir são sustentáveis, EXCETO:",
      "options": [
        "O enunciado informa diretamente que Pedro realizou uma entrega.",
        "A expressão sugere inclusão de Pedro em conjunto de participantes ou ações semelhantes.",
        "“Também” normalmente pressupõe outra entrega relacionada no contexto.",
        "O enunciado identifica quem foi o primeiro a entregar o formulário."
      ],
      "answer": 3,
      "optionComments": [
        "Sustentável: o verbo “entregou” apresenta a ação de Pedro.",
        "Sustentável: “também” adiciona Pedro a uma série ou situação comparável.",
        "Sustentável: o valor aditivo pressupõe uma entrega ou ação comparável anterior no discurso.",
        "Incorreta: a adição não nomeia outras pessoas nem determina qual entrega ocorreu primeiro."
      ],
      "explanation": "“Também” possui valor aditivo; pressupõe outra ação relacionada, mas não permite identificar autores nem a ordem exata das entregas.",
      "concept": "Pressuposto é conteúdo tomado como dado por certas expressões ou construções; subentendido é sentido inferido contextualmente; ironia pode produzir distância entre formulação literal e avaliação pretendida.",
      "trap": "Confundir pressuposto genérico de inclusão com listagem completa de participantes.",
      "examTip": "Em questões EXCETO, localize apenas a proposição incompatível: “Também” marca adição, mas não dá o nome nem a ordem das outras pessoas envolvidas.",
      "newExample": "“Lúcia também participou do curso” não diz quem participou primeiro.",
      "challenge": "Que informação adicional identificaria a primeira entrega?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-05-005-04",
    "optionComments": [
      "Incorreta. A afirmação é sustentada: Pedro é sujeito de entregou, e a oração afirma que ele realizou a entrega do formulário.",
      "Incorreta. O advérbio também acrescenta Pedro ou sua ação a um conjunto contextual de participantes ou eventos, produzindo efeito de inclusão.",
      "Incorreta. O valor aditivo de também normalmente pressupõe outra entrega ou ação relevante semelhante, ainda que o texto não explicite quem a realizou.",
      "Correta. É a exceção: também indica adição, não ordenação cronológica. A frase não informa quem entregou primeiro nem estabelece a sequência dos participantes."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-22-001-02",
      "moduleId": "POR-22",
      "subtopicId": "POR-22-001",
      "topic": "Manutenção de sentido em substituições",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Complete a reescrita que preserva a relação: “A inscrição foi adiada porque o sistema ficou indisponível.” A inscrição foi adiada _____ a indisponibilidade do sistema.",
      "options": [
        "apesar de",
        "em razão de",
        "a fim de",
        "desde que"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: apesar de apresenta concessão, não causa.",
        "Correta: em razão de mantém o nexo causal entre falha e adiamento.",
        "Incorreta: a fim de exprime finalidade.",
        "Incorreta: desde que pode estabelecer condição, não a causa já informada."
      ],
      "explanation": "A locução em razão de introduz motivo; por isso preserva a causalidade de porque.",
      "concept": "Reescrita equivalente conserva as relações de sentido, as informações relevantes e a referência dos elementos do texto, além da adequação gramatical.",
      "trap": "Escolher conectivo pela semelhança superficial entre expressões.",
      "examTip": "Para julgar equivalência, destaque quantificadores, negação, tempos verbais e conectivos antes de avaliar se a nova frase está bem escrita. Para este item, decida a partir de: A locução em razão de introduz motivo; por isso preserva a causalidade de porque.",
      "newExample": "“A sessão foi interrompida devido à queda de energia” também exprime causa.",
      "challenge": "Como ficaria a frase com “por causa de” sem alterar a relação lógica?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-22-001-02",
    "optionComments": [
      "Incorreta. Apesar de introduz concessão, isto é, circunstância que poderia contrariar a expectativa; não expressa o motivo que ocasionou o adiamento.",
      "Correta. Em razão de introduz a causa nominalizada, a indisponibilidade do sistema, preservando a relação causal antes expressa pela oração iniciada por porque.",
      "Incorreta. A fim de indica finalidade ou objetivo pretendido, não causa já ocorrida; a indisponibilidade não foi apresentada como propósito do adiamento.",
      "Incorreta. Desde que normalmente introduz condição ou delimitação temporal em construções oracionais; não preserva aqui a causa expressa no período original."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-22-001-03",
      "moduleId": "POR-22",
      "subtopicId": "POR-22-001",
      "topic": "Manutenção de sentido em substituições",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Original: “Apenas os cursos presenciais terão inscrições prorrogadas, embora o portal esteja disponível.” Julgue as proposições sobre possíveis reescritas.\nI. “Somente os cursos presenciais terão inscrições prorrogadas” preserva a restrição de alcance.\nII. “Todos os cursos terão inscrições prorrogadas” conserva o mesmo grupo.\nIII. “Apesar de o portal estar disponível, apenas os cursos presenciais terão inscrições prorrogadas” conserva a concessão.",
      "options": [
        "Apenas I.",
        "Apenas II.",
        "Apenas I e III.",
        "I, II e III.",
        "Apenas II e III."
      ],
      "answer": 2,
      "optionComments": [
        "Incompleta: a reescrita III também preserva o contraste concessivo.",
        "Incorreta: II amplia a prorrogação para todos os cursos.",
        "Correta: I mantém a restrição e III mantém restrição mais concessão.",
        "Incorreta: II não é equivalente, pois elimina a limitação a presenciais.",
        "Incorreta: II é falsa e I foi omitida."
      ],
      "explanation": "Apenas I e III conservam quantificador e relação concessiva; II altera o conjunto contemplado.",
      "concept": "Reescrita equivalente conserva as relações de sentido, as informações relevantes e a referência dos elementos do texto, além da adequação gramatical.",
      "trap": "Ignorar o efeito de só/somente/apenas sobre o alcance do enunciado.",
      "examTip": "Para julgar equivalência, destaque quantificadores, negação, tempos verbais e conectivos antes de avaliar se a nova frase está bem escrita. Para este item, decida a partir de: Apenas I e III conservam quantificador e relação concessiva; II altera o conjunto contemplado.",
      "newExample": "“Embora estivesse aberto, o balcão não recebeu pessoas” equivale a “Apesar de estar aberto, o balcão não recebeu pessoas”.",
      "challenge": "Por que “ainda que” exigiria atenção ao modo verbal nessa transformação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "question-bank-hard"
    },
    "id": "Q-POR-22-001-03",
    "optionComments": [
      "Incorreta. I preserva a exclusão dos cursos não presenciais, mas III também mantém tanto a restrição quanto a relação concessiva, de modo que a seleção está incompleta.",
      "Incorreta. II é falsa: todos amplia o universo de cursos contemplados e elimina a limitação aos presenciais, alterando o conteúdo da afirmação.",
      "Correta. Somente equivale a apenas nesse contexto; apesar de o portal estar disponível mantém a concessão. Todos elimina a restrição, tornando II falsa.",
      "Incorreta. II impede a aceitação do conjunto: incluir todos os cursos não equivale a limitar a prorrogação aos presenciais, ainda que se mantenha o restante do período.",
      "Incorreta. III é verdadeira pela preservação da concessão, porém II é falsa por ampliar o grupo; I também deve ser considerada verdadeira."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-22-002-03",
      "moduleId": "POR-22",
      "subtopicId": "POR-22-002",
      "topic": "Voz passiva, nominalização e transformação",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma banca pede reescrita na voz passiva, sem mudar o tempo: “Os fiscais conferirão os documentos amanhã”. Qual forma atende ao pedido?",
      "options": [
        "Os documentos são conferidos amanhã pelos fiscais.",
        "Os documentos serão conferidos amanhã pelos fiscais.",
        "Os documentos foram conferidos amanhã pelos fiscais.",
        "Conferiram-se amanhã os documentos pelos fiscais."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: são conferidos está no presente, não no futuro.",
        "Correta: serão conferidos mantém o futuro de conferirão e o agente.",
        "Incorreta: foram conferidos altera para o pretérito.",
        "Incorreta: conferiram-se também muda para passado e combina indevidamente estruturas."
      ],
      "explanation": "Auxiliar serão e particípio conferidos expressam futuro passivo com sujeito paciente documentos.",
      "concept": "Na passagem da ativa à passiva analítica, o objeto direto torna-se sujeito paciente; tempos, agentes e papéis semânticos devem ser preservados.",
      "trap": "Conservar o verbo lexical, mas trocar inadvertidamente o tempo verbal.",
      "examTip": "Na passiva, compare agente e paciente e confira a flexão do auxiliar; na nominalização, procure informações sobre autoria que podem desaparecer. Para este item, decida a partir de: Auxiliar serão e particípio conferidos expressam futuro passivo com sujeito paciente documentos.",
      "newExample": "“Os técnicos examinarão o sistema” → “O sistema será examinado pelos técnicos”.",
      "challenge": "Como ficaria a passiva equivalente se o original fosse “conferiram”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "question-bank-hard"
    },
    "id": "Q-POR-22-002-03",
    "optionComments": [
      "Incorreta. São conferidos está no presente do indicativo, embora amanhã possa conferir leitura prospectiva; a instrução exige conservar a flexão explícita de futuro do original.",
      "Correta. Serão conferidos combina futuro do presente do auxiliar ser e particípio concordante com documentos; pelos fiscais mantém o agente e amanhã conserva a referência temporal.",
      "Incorreta. Foram conferidos emprega pretérito perfeito do auxiliar ser, deslocando a ação para o passado e contrariando o futuro explícito de conferirão.",
      "Incorreta. Conferiram-se está no pretérito perfeito, não no futuro; além disso, a construção sintética com agente expresso não é a transformação escolar esperada."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-22-003-02",
      "moduleId": "POR-22",
      "subtopicId": "POR-22-003",
      "topic": "Paralelismo sintático e semântico",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um relatório traz “O setor busca ampliar o horário e a redução das filas”. Qual reescrita melhora o paralelismo mantendo as duas metas?",
      "options": [
        "O setor busca a ampliação do horário e reduzir as filas.",
        "O setor busca ampliar o horário e a redução das filas.",
        "O setor busca ampliando o horário e reduzir as filas.",
        "O setor busca ampliar o horário e reduzir as filas."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: combina nome a ampliação com infinitivo reduzir.",
        "Incorreta: reproduz a assimetria original entre infinitivo e nome.",
        "Incorreta: combina gerúndio e infinitivo e compromete a construção com busca.",
        "Correta: ampliar e reduzir são infinitivos paralelos regidos por busca."
      ],
      "explanation": "Dois infinitivos coordenados mantêm o mesmo papel sintático como complementos de busca.",
      "concept": "Paralelismo é a correspondência formal e lógica entre elementos apresentados como equivalentes numa enumeração, coordenação ou comparação.",
      "trap": "Confundir paralelismo com repetição desnecessária da palavra “busca”.",
      "examTip": "Observe a categoria gramatical e o papel dos elementos unidos por e, ou, tanto...quanto; só julgue incorreção absoluta se houver fundamento sintático. Para este item, decida a partir de: Dois infinitivos coordenados mantêm o mesmo papel sintático como complementos de busca.",
      "newExample": "“A equipe planeja registrar e conferir os dados” apresenta paralelismo verbal claro.",
      "challenge": "Escreva uma variante com dois substantivos precedidos da preposição adequada.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-22-003-02",
    "optionComments": [
      "Incorreta. A ampliação é sintagma nominal, enquanto reduzir as filas é oração infinitiva; a troca apenas inverte a assimetria entre os dois complementos de busca.",
      "Incorreta. A construção mantém o desequilíbrio original: ampliar o horário é expressão verbal infinitiva e a redução das filas é expressão nominal coordenada.",
      "Incorreta. Ampliando emprega gerúndio e não ocupa paralelamente a mesma função do infinitivo reduzir; a construção compromete a apresentação simétrica das metas.",
      "Correta. Ampliar e reduzir são infinitivos coordenados que desempenham função equivalente como complementos de busca, preservando as duas metas com paralelismo sintático."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-22-003-03",
      "moduleId": "POR-22",
      "subtopicId": "POR-22-003",
      "topic": "Paralelismo sintático e semântico",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise as reescritas de “A proposta prevê capacitar servidores e modernizar sistemas”.\nI. “A proposta prevê a capacitação de servidores e a modernização de sistemas” preserva as duas metas e cria paralelismo nominal.\nII. “A proposta prevê a capacitação de servidores e modernizar sistemas” é tão simétrica quanto a original.\nIII. “A proposta prevê capacitar servidores e modernizar sistemas” coordena infinitivos de mesma função.",
      "options": [
        "Apenas I e II.",
        "Apenas II.",
        "Apenas I e III.",
        "Apenas III."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II mistura substantivo e infinitivo, sem simetria plena.",
        "Incorreta: II não é plenamente paralela e I e III são verdadeiras.",
        "Correta: I paraleliza nominalmente e III verbalmente.",
        "Incompleta: a reescrita I também estabelece paralelismo."
      ],
      "explanation": "A estrutura paralela pode ser formada por dois nomes ou por dois infinitivos, como em I e III.",
      "concept": "Paralelismo é a correspondência formal e lógica entre elementos apresentados como equivalentes numa enumeração, coordenação ou comparação.",
      "trap": "Julgar toda enumeração correta apenas porque as metas são semanticamente relacionadas.",
      "examTip": "Observe a categoria gramatical e o papel dos elementos unidos por e, ou, tanto...quanto; só julgue incorreção absoluta se houver fundamento sintático. Para este item, decida a partir de: A estrutura paralela pode ser formada por dois nomes ou por dois infinitivos, como em I e III.",
      "newExample": "“Promover o acesso e ampliar a permanência” pode virar “A promoção do acesso e a ampliação da permanência”.",
      "challenge": "Por que a equivalência informacional deve ser verificada mesmo quando a enumeração ficou mais simétrica?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "question-bank-hard"
    },
    "id": "Q-POR-22-003-03",
    "optionComments": [
      "Incorreta. I é verdadeira, pois coordena dois substantivos de ação; II é falsa porque mistura complemento nominal com oração infinitiva, ao contrário da simetria original.",
      "Incorreta. II é falsa: a capacitação de servidores e modernizar sistemas possuem estruturas sintáticas distintas; I e III apresentam formas paralelas adequadas.",
      "Correta. I apresenta dois sintagmas nominais, capacitação e modernização; III coordena dois infinitivos, capacitar e modernizar. II mistura categorias e rompe a simetria.",
      "Incorreta. III é verdadeira porque os infinitivos têm função equivalente, mas I também é verdadeira por manter ambas as metas mediante coordenação nominal."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-22-004-02",
      "moduleId": "POR-22",
      "subtopicId": "POR-22-004",
      "topic": "Correção de períodos com ambiguidade ou redundância",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Para eliminar a ambiguidade sem escolher referente sem fundamento, a revisão deve primeiro identificar _____ e depois explicitar _____ no período.",
      "options": [
        "a pontuação; o modo verbal",
        "o sujeito gramatical; uma sigla",
        "o referente pretendido; a relação de posse",
        "a extensão do texto; o destinatário"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: pontuação isolada não revela quem possui um objeto.",
        "Incorreta: localizar sujeito não basta, pois sua pode remeter a outros termos.",
        "Correta: é necessário determinar qual referente a situação atribui ao possessivo e torná-lo explícito.",
        "Incorreta: extensão e destinatário não resolvem automaticamente a posse."
      ],
      "explanation": "Eliminar ambiguidade pede recuperar o referente real e escolher construção explícita coerente com o contexto.",
      "concept": "Ambiguidade relevante permite mais de uma leitura plausível; redundância repete informação sem ganho funcional no contexto.",
      "trap": "Resolver ambiguidade mediante uma suposição arbitrária que altera o dado original.",
      "examTip": "Para localizar ambiguidade, teste dois referentes possíveis para cada possessivo e dois encaixes para cada adjunto deslocável. Para este item, decida a partir de: Eliminar ambiguidade pede recuperar o referente real e escolher construção explícita coerente com o contexto.",
      "newExample": "“A assistente elogiou o projeto de Clara” deixa claro de quem é o projeto.",
      "challenge": "Qual seria uma reescrita se o referente pretendido fosse a diretora?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-22-004-02",
    "optionComments": [
      "Incorreta. Pontuação e modo verbal podem auxiliar a clareza, mas não identificam por si mesmos a pessoa a que se refere um possessivo ambíguo.",
      "Incorreta. Localizar o sujeito gramatical não basta para determinar o possuidor pretendido; introduzir uma sigla pode inclusive criar nova dificuldade de identificação.",
      "Correta. Primeiro recupera-se o referente pretendido pelo contexto ou pela fonte; depois explicita-se a relação possessiva, evitando atribuir arbitrariamente a posse a alguém.",
      "Incorreta. Extensão e destinatário orientam decisões de estilo, mas não determinam a ligação referencial do possessivo nem resolvem a ambiguidade específica da posse."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-22-004-04",
      "moduleId": "POR-22",
      "subtopicId": "POR-22-004",
      "topic": "Correção de períodos com ambiguidade ou redundância",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Assinale a única revisão que altera indevidamente a informação, em vez de apenas reduzir redundância ou explicitar referência.",
      "options": [
        "“A equipe repetiu novamente o aviso” → “A equipe repetiu o aviso”.",
        "“A chefia confirmou por escrito a decisão” → “A chefia confirmou a decisão”.",
        "“O servidor planejou antecipadamente as tarefas” → “O servidor planejou as tarefas”.",
        "“A assistente preparou uma síntese resumida dos resultados” → “A assistente preparou uma síntese dos resultados”."
      ],
      "answer": 1,
      "optionComments": [
        "Correta como redução de redundância: repetir implica fazer novamente.",
        "Incorreta como equivalência integral: “por escrito” identifica meio ou registro da confirmação e sua supressão elimina um dado. Esta é a EXCETO.",
        "Correta como redução de redundância no contexto: o planejamento já pressupõe antecipação às tarefas.",
        "Correta como redução de redundância: uma síntese já se caracteriza por condensar informações."
      ],
      "explanation": "A expressão “por escrito” especifica o meio de confirmação; suprimi-la perde uma informação verificável, ao contrário da eliminação de “novamente” após repetir e de “resumida” após síntese. O mesmo raciocínio só é seguro quando o contexto não atribui ao advérbio uma diferença adicional.",
      "concept": "Ambiguidade relevante permite mais de uma leitura plausível; redundância repete informação sem ganho funcional no contexto.",
      "trap": "Eliminar informação de circunstância necessária sob pretexto de concisão.",
      "examTip": "Para localizar ambiguidade, teste dois referentes possíveis para cada possessivo e dois encaixes para cada adjunto deslocável. Para este item, decida a partir de: A segunda revisão elimina o meio por escrito; os demais cortes atingem reforços redundantes no contexto proposto.",
      "newExample": "“Registrou o pedido no sistema” não equivale a “Registrou o pedido” se o meio digital for relevante.",
      "challenge": "Por que “por escrito” não pode ser tratado como pleonasmo de confirmar?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "question-bank-hard"
    },
    "id": "Q-POR-22-004-04",
    "optionComments": [
      "Incorreta. No contexto usual, repetir já implica nova ocorrência do aviso; retirar novamente pode eliminar redundância sem alterar o evento, ressalvada eventual ênfase contextual.",
      "Correta. Por escrito especifica a modalidade de confirmação e distingue registro escrito de confirmação oral. Suprimir essa informação verificável altera o conteúdo, não apenas o estilo.",
      "Incorreta. Planejar normalmente envolve preparação prévia; antecipadamente pode ser redundante no contexto apresentado, desde que não indique prazo adicional relevante para a informação.",
      "Incorreta. Síntese já designa apresentação condensada de informações; resumida pode ser retirada sem perder conteúdo específico, se não houver contraste contextual de extensão."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-22-005-02",
      "moduleId": "POR-22",
      "subtopicId": "POR-22-005",
      "topic": "Coesão, pontuação, regência e concordância integradas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual opção apresenta concordância adequada na norma-padrão?",
      "options": [
        "Divulgou-se os resultados da seleção.",
        "Precisa-se de técnicos para o atendimento.",
        "Houveram mudanças no calendário.",
        "Fazem duas semanas que a inscrição terminou."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: “divulgar-se” é passiva sintética e “resultados” pede “divulgaram-se”.",
        "Correta: “precisar de” tem sujeito indeterminado com se e verbo singular.",
        "Incorreta: “haver” existencial é impessoal; exige “houve mudanças”.",
        "Incorreta: “fazer” temporal é impessoal; exige “faz duas semanas”."
      ],
      "explanation": "Com precisar de, se é índice de indeterminação do sujeito; o verbo permanece na terceira pessoa do singular.",
      "concept": "A revisão integrada verifica simultaneamente relações lógicas, estrutura sintática, marcas de concordância, regência e pontuação.",
      "trap": "Confundir o se indeterminador de transitivo indireto com se apassivador de transitivo direto.",
      "examTip": "Compare o significado antes e depois de inserir uma vírgula em oração adjetiva; depois confira regência e concordância, separadamente. Para este item, decida a partir de: Com precisar de, se é índice de indeterminação do sujeito; o verbo permanece na terceira pessoa do singular.",
      "newExample": "“Necessita-se de monitores” conserva o singular pela regência de necessitar de.",
      "challenge": "Por que “Enviaram-se as mensagens” tem plural, diferentemente da opção correta?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-22-005-02",
    "optionComments": [
      "Incorreta. Divulgar é transitivo direto e se funciona como partícula apassivadora; resultados é sujeito paciente plural, exigindo divulgaram-se os resultados.",
      "Correta. Precisar de é transitivo indireto; se indetermina o sujeito e técnicos integra complemento preposicionado. O verbo deve permanecer na terceira pessoa singular.",
      "Incorreta. Haver com sentido existencial é impessoal, não concorda com mudanças e deve ficar no singular: houve mudanças no calendário.",
      "Incorreta. Fazer indicando tempo decorrido é impessoal e permanece no singular: faz duas semanas. A expressão temporal plural não constitui sujeito do verbo."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-22-005-03",
      "moduleId": "POR-22",
      "subtopicId": "POR-22-005",
      "topic": "Coesão, pontuação, regência e concordância integradas",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere “A coordenadora afirmou que os candidatos que concluíram a prova seriam chamados.”\nI. As duas ocorrências de que introduzem construções com funções distintas: a primeira completiva, a segunda relativa restritiva.\nII. Inserir vírgulas em torno de “que concluíram a prova” conserva obrigatoriamente a mesma delimitação de candidatos.\nIII. Substituir “seriam chamados” por “serão chamados” altera o tempo/modalidade da previsão.",
      "options": [
        "Apenas I e II.",
        "Apenas II e III.",
        "Apenas I e III.",
        "I, II e III."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é falsa; vírgulas podem ampliar a referência.",
        "Incorreta: II é falsa e I também é correta.",
        "Correta: I diferencia subordinadas e III detecta mudança da flexão verbal.",
        "Incorreta: II não preserva necessariamente a restrição original."
      ],
      "explanation": "A primeira oração introduz o conteúdo afirmado; a segunda restringe candidatos; mudar vírgulas ou tempo pode alterar o sentido.",
      "concept": "A revisão integrada verifica simultaneamente relações lógicas, estrutura sintática, marcas de concordância, regência e pontuação.",
      "trap": "Tratar todas as ocorrências de que como mesma classe e toda vírgula como facultativa.",
      "examTip": "Compare o significado antes e depois de inserir uma vírgula em oração adjetiva; depois confira regência e concordância, separadamente. Para este item, decida a partir de: A primeira oração introduz o conteúdo afirmado; a segunda restringe candidatos; mudar vírgulas ou tempo pode alterar o sentido.",
      "newExample": "“A chefia disse que as turmas que terminaram seriam liberadas” também contém completiva e relativa.",
      "challenge": "Em qual das orações do exemplo se seleciona um subconjunto dos candidatos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "question-bank-hard"
    },
    "id": "Q-POR-22-005-03",
    "optionComments": [
      "Incorreta. I identifica corretamente a oração completiva e a relativa restritiva, mas II é falsa: vírgulas podem converter a restrição em explicação, alterando o conjunto.",
      "Incorreta. II é falsa porque as vírgulas modificam o alcance da oração relativa; III é verdadeira, pois serão e seriam possuem referências temporais ou modais diferentes.",
      "Correta. O primeiro que introduz o conteúdo afirmado; o segundo delimita os candidatos. Serão substitui futuro do pretérito por futuro do presente, podendo mudar a perspectiva temporal.",
      "Incorreta. II invalida o conjunto: a oração entre vírgulas tende a caracterizar explicativamente os candidatos já identificados, em vez de selecionar apenas os concluintes."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-22-005-04",
      "moduleId": "POR-22",
      "subtopicId": "POR-22-005",
      "topic": "Coesão, pontuação, regência e concordância integradas",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue as afirmações sobre revisão integrada.\nI. “Publicaram-se os avisos” contém passiva sintética com concordância plural.\nII. “Precisa-se de servidores” exige “Precisam-se” para concordar com servidores.\nIII. Em “O relatório, que foi revisado, circulou”, as vírgulas marcam relativa explicativa.\nIV. Trocar “porque” por “embora” conserva sempre a relação de causa.",
      "options": [
        "V – F – V – F",
        "V – V – F – F",
        "F – F – V – V",
        "V – F – F – V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I e III verdadeiras; II e IV falsas pelos critérios de regência e conectivo.",
        "Incorreta: II não exige plural e III é explicativa.",
        "Incorreta: I é verdadeira, e IV não expressa causa.",
        "Incorreta: III é verdadeira e IV é falsa."
      ],
      "explanation": "A sequência é V-F-V-F: passiva sintética concorda, precisar de é indireto, vírgulas indicam explicação, embora é concessivo.",
      "concept": "A revisão integrada verifica simultaneamente relações lógicas, estrutura sintática, marcas de concordância, regência e pontuação.",
      "trap": "Generalizar que qualquer conectivo mantém a mesma relação lógica e que todo se pede plural.",
      "examTip": "Compare o significado antes e depois de inserir uma vírgula em oração adjetiva; depois confira regência e concordância, separadamente. Para este item, decida a partir de: A sequência é V-F-V-F: passiva sintética concorda, precisar de é indireto, vírgulas indicam explicação, embora é concessivo.",
      "newExample": "“Enviaram-se ofícios”, mas “Necessita-se de mais prazo” ilustram funções distintas de se.",
      "challenge": "Por que “embora” pode exigir alteração de modo verbal numa reescrita?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "question-bank-hard"
    },
    "id": "Q-POR-22-005-04",
    "optionComments": [
      "Correta. Publicaram-se concorda com avisos; precisar de exige singular com sujeito indeterminado; vírgulas marcam relativa explicativa; embora expressa concessão, não causa. V, F, V, F.",
      "Incorreta. II é falsa porque servidores integra complemento indireto, não sujeito; III é verdadeira, pois as vírgulas delimitam uma informação explicativa sobre o relatório.",
      "Incorreta. I é verdadeira pela equivalência os avisos foram publicados; IV é falsa porque trocar causa por concessão altera a relação semântica do período.",
      "Incorreta. III é verdadeira porque a relativa entre vírgulas é explicativa; IV é falsa porque embora introduz circunstância concessiva, distinta da justificativa causal."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-09-001-02",
      "moduleId": "POR-09",
      "subtopicId": "POR-09-001",
      "topic": "Radical, afixos e desinências",
      "type": "classica",
      "difficulty": "media",
      "stem": "Na análise de “cantávamos”, qual segmento marca pessoa e número da forma verbal?",
      "options": [
        "cant-",
        "-a-",
        "-va-",
        "-mos"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: cant- é radical lexical ligado ao verbo cantar.",
        "Incorreta: -a- é vogal temática da primeira conjugação.",
        "Incorreta: -va- marca tempo e modo nessa forma do imperfeito.",
        "Correta: -mos indica primeira pessoa do plural."
      ],
      "explanation": "A forma cant-á-va-mos apresenta radical, vogal temática, marca temporal/modal e marca pessoal.",
      "concept": "O radical contém o núcleo lexical; afixos alteram a formação e o sentido; desinências expressam categorias flexionais, como número, pessoa e tempo.",
      "trap": "Tomar o segmento -va- por indicador de pessoa e número.",
      "examTip": "Pergunte se o segmento cria palavra nova (derivação) ou flexiona uma palavra existente (desinência).",
      "newExample": "Na forma “recebíamos”, o segmento -mos informa primeira pessoa do plural; -ia- contribui para o tempo e o modo.",
      "challenge": "Identifique em “estudávamos” a parte que revela pessoa e número, sem confundi-la com o imperfeito.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-09-001-02",
    "optionComments": [
      "Incorreta. Cant- é o radical que conserva o núcleo lexical do verbo cantar; não identifica sozinho a pessoa gramatical nem o número do sujeito.",
      "Incorreta. A vogal temática a associa a forma verbal à primeira conjugação e integra o tema verbal; não constitui a desinência de primeira pessoa plural.",
      "Incorreta. A desinência modo-temporal -va- marca o pretérito imperfeito do indicativo nessa forma; a pessoa e o número são indicados por outro segmento.",
      "Correta. A desinência número-pessoal -mos indica primeira pessoa do plural, como em nós cantávamos, enquanto -va- marca o tempo e modo verbal."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-09-001-04",
      "moduleId": "POR-09",
      "subtopicId": "POR-09-001",
      "topic": "Radical, afixos e desinências",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. “Livros” resulta de flexão de número em relação a “livro”. II. “Jornalista” contém formação lexical com -ista. III. “Cantávamos” é forma verbal cujos morfemas podem indicar tempo e pessoa.",
      "options": [
        "Apenas I e II.",
        "Apenas II e III.",
        "I, II e III.",
        "Apenas I e III."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: III também é verdadeira; a forma verbal exprime tempo e primeira pessoa do plural.",
        "Incorreta: I também é verdadeira: -s flexiona número.",
        "Correta: os três enunciados distinguem flexão nominal, derivação lexical e flexão verbal.",
        "Incorreta: II é verdadeira: -ista contribui para criar vocábulo."
      ],
      "explanation": "O segmento final de palavras pode indicar flexão ou participar de derivação, dependendo da função.",
      "concept": "O radical contém o núcleo lexical; afixos alteram a formação e o sentido; desinências expressam categorias flexionais, como número, pessoa e tempo.",
      "trap": "Tratar sufixo -ista e -s plural como equivalentes.",
      "examTip": "Pergunte se o segmento cria palavra nova (derivação) ou flexiona uma palavra existente (desinência).",
      "newExample": "Em “jardineiros”, -eiro participa da derivação de “jardim”, enquanto -s marca plural; em “visitávamos”, há marcas verbais.",
      "challenge": "O plural de “pintores” e o surgimento de “pintor” a partir de “pintar” pertencem ao mesmo processo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-09-001-04",
    "optionComments": [
      "Incorreta. I e II são verdadeiras, mas III também: cantávamos contém desinências modo-temporal e número-pessoal que exprimem propriedades gramaticais da forma verbal.",
      "Incorreta. II e III estão corretas, porém I também: o plural livros resulta de flexão de número, não da criação de um novo lexema.",
      "Correta. Livros apresenta flexão plural; jornalista contém o sufixo lexical -ista; cantávamos reúne morfemas que indicam tempo, modo, pessoa e número. Todas são verdadeiras.",
      "Incorreta. I e III estão corretas, mas II também descreve formação lexical: -ista participa da derivação de jornalista e não é mera marca de flexão."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-09-002-04",
      "moduleId": "POR-09",
      "subtopicId": "POR-09-002",
      "topic": "Derivação prefixal, sufixal e parassintética",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Todas as afirmações são adequadas à classificação escolar usual de derivação, EXCETO:",
      "options": [
        "“Desfazer” tem prefixação em relação a fazer.",
        "“Bondade” é derivada de bom por sufixação, com alteração da base.",
        "“Entardecer” é tradicionalmente analisada como parassintética.",
        "“Infelizmente” só pode existir se in- e -mente forem acrescentados simultaneamente."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta para EXCETO: desfazer traz des- com valor de reversão.",
        "Incorreta para EXCETO: bondade envolve sufixação e alternância de base.",
        "Incorreta para EXCETO: entardecer é exemplo escolar de parassíntese.",
        "Correta para EXCETO: infeliz e felizmente existem; a formação pode ocorrer em etapas."
      ],
      "explanation": "Na análise escolar usual, desfazer é prefixal, bondade é sufixal e entardecer é parassintética. Infelizmente admite bases intermediárias, como infeliz e felizmente; por isso não exige afixação simultânea.",
      "concept": "Prefixal acrescenta elemento antes da base; sufixal, depois; parassíntese exige acréscimo simultâneo de prefixo e sufixo para a forma resultante.",
      "trap": "Tomar prefixo + sufixo como prova automática de parassíntese.",
      "examTip": "Não basta encontrar dois afixos: teste a existência e a pertinência das formas intermediárias.",
      "newExample": "“Envelhecer” é tradicionalmente parassintético; já “injustamente” se relaciona a “injusto” e “justamente”.",
      "challenge": "Escolha uma palavra com prefixo e sufixo e procure bases intermediárias reais antes de rotulá-la.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-09-002-04",
    "optionComments": [
      "Incorreta. Desfazer resulta da anexação de des- à base fazer, com valor de reversão em determinados contextos, constituindo derivação prefixal na análise escolar.",
      "Incorreta. Bondade é substantivo derivado de bom por sufixação com alteração formal da base; a mudança não elimina o vínculo morfológico entre as palavras.",
      "Incorreta. Entardecer é tradicionalmente analisado como formação parassintética, pela combinação de elementos prefixal e sufixal na formação verbal a partir de tarde.",
      "Correta. É a exceção: infelizmente admite infeliz e felizmente como formas intermediárias. A existência dessas bases mostra que a afixação simultânea não é obrigatória."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT092_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut092(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-092 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-092 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-092 contém IDs órfãos');return result;}
