// AUT-090: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-POR-11-001-03",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-001",
      "topic": "Pronomes pessoais, possessivos e demonstrativos",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise: I. Em “Ela apresentou o projeto”, ela é pronome do caso reto. II. Em “Entregaram-lhe o protocolo”, lhe pode indicar destinatário. III. Em “O atendente chegou”, o é necessariamente pronome oblíquo átono. Assinale:",
      "options": [
        "I e II apenas",
        "II e III apenas",
        "I e III apenas",
        "Todas",
        "Apenas III"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I e II descrevem funções adequadas; em III, o acompanha substantivo e é artigo.",
        "Incorreta: III é falsa e I verdadeira.",
        "Incorreta: III é falsa e II verdadeira.",
        "Incorreta: III confunde artigo e pronome.",
        "Incorreta: III é falsa; I e II são verdadeiras."
      ],
      "explanation": "A classe depende da função na oração: ela sujeito, lhe complemento e o artigo em “o atendente”.",
      "concept": "Pronomes podem substituir, retomar, apontar ou determinar referentes; pessoas do discurso e funções sintáticas não são a mesma classificação.",
      "trap": "Classificar formas isoladas sem observar presença de substantivo depois delas.",
      "examTip": "Verifique se “o” acompanha nome ou substitui termo nominal.",
      "newExample": "“Ele recebeu a carta” traz ele como sujeito; “o responsável chegou” usa artigo; “entregaram-lhe” marca destinatário do envio.",
      "challenge": "Diferencie “o” em “o chamaram” e “o candidato chegou”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-001-03",
    "optionComments": [
      "Correta. Ela é pronome pessoal reto que exerce a função de sujeito; lhe representa o destinatário de entregar, como objeto indireto. O em o atendente determina um substantivo e é artigo, logo III é falsa.",
      "Incorreta. II descreve corretamente o complemento indireto de entregar, mas III confunde o artigo definido que antecede atendente com pronome oblíquo que substituiria um objeto.",
      "Incorreta. I identifica corretamente o sujeito ela; III erra porque o acompanha o substantivo atendente e não substitui um complemento verbal. II também é verdadeira.",
      "Incorreta. As três não podem ser aceitas: o em o atendente integra o sintagma nominal sujeito como artigo definido; não exerce função de objeto direto.",
      "Incorreta. III é falsa por classificar o determinante de atendente como pronome oblíquo. I e II descrevem funções sintáticas efetivamente exercidas pelos pronomes."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-001-04",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-001",
      "topic": "Pronomes pessoais, possessivos e demonstrativos",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Todas as análises abaixo são adequadas, EXCETO:",
      "options": [
        "“Meu parecer” contém possessivo que determina “parecer”.",
        "“Eles conferiram os dados” contém pronome pessoal reto como sujeito.",
        "“A equipe lhe enviou o aviso” pode usar “lhe” para destinatário.",
        "“A equipe a recebeu” usa “a” obrigatoriamente como artigo definido."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada: meu relaciona o parecer a um possuidor.",
        "Adequada: eles funciona como sujeito de conferiram.",
        "Adequada: lhe pode substituir “a ela” ou “a ele”, destinatário de enviar.",
        "É a EXCEÇÃO: “a” substitui objeto direto feminino, logo é pronome oblíquo."
      ],
      "explanation": "Em “a recebeu”, a não acompanha nome, mas substitui o complemento direto do verbo.",
      "concept": "Pronomes podem substituir, retomar, apontar ou determinar referentes; pessoas do discurso e funções sintáticas não são a mesma classificação.",
      "trap": "Pressupor que a forma “a” seja sempre artigo definido.",
      "examTip": "Identifique se há nome imediatamente determinado ou complemento verbal substituído.",
      "newExample": "“A médica a examinou” usa a como objeto direto; “a médica chegou” traz a como artigo determinante do nome.",
      "challenge": "Explique o teste de substituição por “ela” ou “a médica” nas duas ocorrências de “a”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-001-04",
    "optionComments": [
      "Incorreta. Meu determina parecer e indica vínculo possessivo com a primeira pessoa. O possessivo acompanha o substantivo, sem ocupar a função de sujeito isoladamente.",
      "Incorreta. Eles é pronome pessoal do caso reto e funciona como sujeito de conferiram, cuja flexão plural corresponde à pessoa gramatical expressa.",
      "Incorreta. Enviar admite objeto direto o aviso e destinatário como objeto indireto; lhe pode representar à pessoa a quem o aviso foi enviado.",
      "Correta. É a exceção solicitada: a antecede o verbo recebeu e substitui o objeto direto feminino, sem determinar substantivo. Nesse emprego é pronome oblíquo átono."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-002-03",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-002",
      "topic": "Pronomes relativos e retomada de antecedentes",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue V/F: I. “O local onde trabalho” usa relativo com antecedente espacial. II. “O processo onde discordo” é a reescrita mais apropriada à norma-padrão para “o processo de que discordo”. III. “A servidora cujo relatório foi citado” estabelece posse.",
      "options": [
        "V – F – V",
        "V – V – F",
        "F – F – V",
        "V – F – F"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I é espacial, II viola a regência “discordar de”, III exprime posse.",
        "Incorreta: II é falsa e III verdadeira.",
        "Incorreta: I é verdadeira; local admite onde.",
        "Incorreta: III é verdadeira e exprime relação de posse."
      ],
      "explanation": "Onde tem valor locativo, de que respeita regência e cujo indica possuidor/possuído.",
      "concept": "Pronomes relativos introduzem oração subordinada e estabelecem vínculo com antecedente; a regência dentro da oração relativa pode exigir preposição.",
      "trap": "Trocar de que por onde quando a oração pede outra preposição.",
      "examTip": "Analise antecedente e regência: “discordar de uma decisão”.",
      "newExample": "“O bairro onde moro” tem antecedente espacial; “a proposta de que discordo” exige de e não onde.",
      "challenge": "Substitua “a ideia onde discordo” por uma construção em norma-padrão e explique a mudança.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-002-03",
    "optionComments": [
      "Correta. Onde retoma o antecedente espacial local; discordar exige de, justificando de que, não onde; cujo relaciona a servidora ao relatório que lhe pertence. A sequência é V, F, V.",
      "Incorreta. II é falsa porque processo não indica lugar nesse contexto e discordar exige a preposição de; III é verdadeira pela relação de posse entre servidora e relatório.",
      "Incorreta. I é verdadeira: o antecedente local designa espaço e onde equivale a em que nessa construção, respeitando o sentido locativo.",
      "Incorreta. III é verdadeira: cujo determina relatório e vincula o substantivo ao antecedente servidora, estabelecendo relação de posse, autoria ou pertencimento."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-002-04",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-002",
      "topic": "Pronomes relativos e retomada de antecedentes",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "As construções abaixo estão adequadas à norma-padrão, EXCETO:",
      "options": [
        "O livro de que preciso está na mesa.",
        "A editora cujas obras consultamos foi premiada.",
        "O setor no qual trabalho mudou de endereço.",
        "A autora cujo o texto foi citado virá amanhã."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada: de que preserva a regência de precisar de.",
        "Adequada: cujas concorda com obras e marca relação de posse.",
        "Adequada: no qual retoma setor como lugar de trabalho.",
        "É a EXCEÇÃO: não se usa artigo o depois de cujo; “cujo texto” é suficiente."
      ],
      "explanation": "O relativo cujo não é seguido de artigo definido na norma-padrão.",
      "concept": "Pronomes relativos introduzem oração subordinada e estabelecem vínculo com antecedente; a regência dentro da oração relativa pode exigir preposição.",
      "trap": "Repetir a determinação nominal ao usar “cujo o”.",
      "examTip": "Verifique a sequência “cujo + substantivo”, com concordância no possuído.",
      "newExample": "“A pesquisadora cuja tese lemos” não admite artigo entre cuja e tese; “o lugar em que moro” mantém relação locativa.",
      "challenge": "Reescreva “a servidora cujo o relatório chegou” retirando apenas o elemento incompatível.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-002-04",
    "optionComments": [
      "Incorreta. Precisar, com sentido de necessitar, rege de; o relativo que retoma livro com a preposição exigida, preservando a relação sintática entre as orações.",
      "Incorreta. Cujas concorda em gênero e número com obras, o termo possuído, e retoma editora como antecedente; não recebe artigo interposto.",
      "Incorreta. No qual equivale a em que, com contração da preposição em e do artigo integrado ao relativo o qual, retomando o setor em que se trabalha.",
      "Correta. É a exceção: cujo já determina o substantivo texto e não admite artigo definido imediatamente depois. A forma adequada é a autora cujo texto foi citado."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-003-01",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-003",
      "topic": "Indefinidos, interrogativos e tratamento",
      "type": "ce",
      "difficulty": "media",
      "stem": "Considerando apenas a concordância gramatical das formas tradicionais de tratamento, em “Vossa Senhoria receberá a documentação”, o verbo na terceira pessoa está adequado.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: pronomes de tratamento exigem verbo na terceira pessoa.",
        "Incorreta: a forma receberá está correta; “recebereis” não é exigida pelo tratamento."
      ],
      "explanation": "Na gramática tradicional, a forma “Vossa Senhoria” exige concordância do verbo na terceira pessoa. Isso não recomenda seu uso na comunicação oficial federal, cuja forma de tratamento deve observar o Decreto nº 9.758/2019 e as normas aplicáveis.",
      "concept": "Indefinidos quantificam ou identificam de modo não preciso; interrogativos marcam perguntas; pronomes de tratamento selecionam o interlocutor, com concordância verbal de terceira pessoa.",
      "trap": "Confundir pessoa do discurso com pessoa exigida pela flexão verbal.",
      "examTip": "Não flexione o verbo por analogia com “vós”.",
      "newExample": "“Vossa Excelência comparecerá” usa a terceira pessoa gramatical; isso não determina qual tratamento é permitido em um documento institucional específico.",
      "challenge": "Qual pessoa do verbo aparece em “Sua Excelência deverá assinar”, independentemente da escolha protocolar?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-003-01",
    "optionComments": [
      "Correta. Na concordância tradicional, a forma de tratamento Vossa Senhoria refere-se ao interlocutor, mas exige verbo na terceira pessoa; receberá satisfaz essa exigência gramatical.",
      "Incorreta. A segunda pessoa do interlocutor no plano comunicativo não determina a flexão verbal de Vossa Senhoria; na gramática tradicional, emprega-se receberá, não recebereis."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-003-02",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-003",
      "topic": "Indefinidos, interrogativos e tratamento",
      "type": "classica",
      "difficulty": "media",
      "stem": "Em “Não sei quem revisou o arquivo”, a palavra “quem” introduz:",
      "options": [
        "uma pergunta indireta sobre a identidade do revisor.",
        "uma ordem explícita para revisar.",
        "uma relação de posse com arquivo.",
        "um artigo que determina revisou."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: quem introduz interrogativa indireta dependente de “não sei”.",
        "Incorreta: não há imperativo ou ordem dirigida ao interlocutor.",
        "Incorreta: quem não estabelece posse nessa construção.",
        "Incorreta: o termo é pronome e não determina substantivo."
      ],
      "explanation": "Quem pode ser interrogativo em pergunta indireta mesmo sem ponto de interrogação.",
      "concept": "Indefinidos quantificam ou identificam de modo não preciso; interrogativos marcam perguntas; pronomes de tratamento selecionam o interlocutor, com concordância verbal de terceira pessoa.",
      "trap": "Pensar que pergunta precisa obrigatoriamente de sinal gráfico de interrogação.",
      "examTip": "Procure verbo como “saber” ou “perguntar” que introduza conteúdo interrogativo.",
      "newExample": "“Perguntei quem assinou a lista” apresenta uma interrogativa indireta sem ponto de interrogação.",
      "challenge": "Transforme a pergunta direta “Quem conferiu o formulário?” em uma subordinada dependente de “não sei”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-003-02",
    "optionComments": [
      "Correta. Quem introduz uma interrogação indireta subordinada a não sei e exerce função de sujeito de revisou; a identidade do responsável constitui a informação desconhecida.",
      "Incorreta. Não há forma imperativa nem pedido dirigido ao interlocutor. Não sei indica desconhecimento, e quem revisou formula a questão de identidade indiretamente.",
      "Incorreta. Quem não estabelece relação possessiva entre revisor e arquivo; representa a pessoa cuja identidade se deseja conhecer, atuando como sujeito de revisou.",
      "Incorreta. Quem é pronome interrogativo nesse contexto, e revisou é verbo. Artigos determinam nomes, não introduzem uma oração interrogativa indireta dessa natureza."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-003-03",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-003",
      "topic": "Indefinidos, interrogativos e tratamento",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "No estudo gramatical dos pronomes — sem recomendar fórmulas de tratamento para documentos oficiais —, considere: I. “Nenhum servidor faltou” contém indefinido determinante. II. “Qual chegou primeiro?” contém interrogativo substantivo. III. Em referência à terceira pessoa mencionada, deve-se usar “Vossa Senhoria” em vez de “Sua Senhoria”. Quais são corretas?",
      "options": [
        "Apenas I e II",
        "Apenas II e III",
        "Apenas I e III",
        "I, II e III"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I determina servidor; II substitui nome recuperável; III inverte Vossa (interlocutor) e Sua (terceira pessoa).",
        "Incorreta: III é falsa e I verdadeira.",
        "Incorreta: III é falsa e II verdadeira.",
        "Incorreta: III confunde a pessoa a quem se fala com aquela de quem se fala."
      ],
      "explanation": "Nenhum é pronome indefinido que determina “servidor”; qual é interrogativo com função substantiva; no tratamento gramatical tradicional, Vossa se dirige ao interlocutor e Sua refere-se a terceiros. O Decreto nº 9.758/2019 rege formas de tratamento no Executivo federal.",
      "concept": "Indefinidos quantificam ou identificam de modo não preciso; interrogativos marcam perguntas; pronomes de tratamento selecionam o interlocutor, com concordância verbal de terceira pessoa.",
      "trap": "Ignorar a diferença entre falar com alguém e falar de alguém.",
      "examTip": "Identifique o papel do pronome e a pessoa a que o texto se dirige.",
      "newExample": "“Nenhuma pessoa respondeu” usa indefinido; “Qual respondeu?” usa pronome interrogativo substantivo; “Sua Senhoria” é tradicional em referência a terceiro.",
      "challenge": "Em um relato sobre pessoa ausente, explique a diferença tradicional de referência entre Vossa e Sua, sem extrapolar para o protocolo federal vigente.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-003-03",
    "optionComments": [
      "Correta. Nenhum determina servidor com quantificação indefinida negativa; qual substitui um referente nominal na pergunta. Na convenção tradicional, Vossa dirige-se ao interlocutor e Sua a terceiros.",
      "Incorreta. II é verdadeira porque qual ocupa posição substantiva de sujeito, mas III inverte a distinção tradicional entre dirigir-se à pessoa e mencioná-la.",
      "Incorreta. I caracteriza corretamente nenhum como indefinido determinante; III troca Vossa por Sua na referência a terceiros, e II também está correta.",
      "Incorreta. III é falsa: na distinção gramatical tradicional, Vossa Senhoria é vocativo de tratamento direto, enquanto Sua Senhoria designa a pessoa mencionada; isso não prescreve fórmula oficial."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-004-03",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-004",
      "topic": "Emprego de este, esse, aquele e variantes",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Pela convenção escolar de retomada de dois referentes em enumeração, leia: “Joana e Lúcia organizaram os documentos; esta revisou as datas e aquela numerou as páginas.” I. “Esta” retoma Lúcia, o referente mais próximo. II. “Aquela” retoma Joana, o mais distante. III. “Esta” retoma obrigatoriamente Joana por aparecer após os dois nomes. Assinale:",
      "options": [
        "Apenas I e II",
        "Apenas II e III",
        "Apenas I e III",
        "Todas"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: a convenção retoma a mais próxima por esta e a mais distante por aquela.",
        "Incorreta: III inverte a leitura de esta e I é verdadeira.",
        "Incorreta: III é falsa e II verdadeira.",
        "Incorreta: III contradiz a distinção feita pelo par esta/aquela."
      ],
      "explanation": "Na convenção textual indicada, “esta” recupera o último nome da série, Lúcia, e “aquela” recupera o primeiro, Joana. É um recurso de clareza, não uma descrição absoluta de toda fala brasileira.",
      "concept": "Demonstrativos podem apontar participantes, lugares ou trechos do próprio discurso; na escrita formal, este pode anunciar e esse pode retomar, conforme o contexto.",
      "trap": "Trocar ordem de proximidade e distância no encadeamento dos nomes.",
      "examTip": "Marque visualmente a posição dos antecedentes antes de atribuir os pronomes.",
      "newExample": "“Bia e Carla revisaram a ata; esta assinou, aquela digitou”: pela convenção textual, esta aproxima Carla e aquela retoma Bia.",
      "challenge": "Reescreva a frase com nomes próprios no lugar de “esta” e “aquela” para eliminar dúvida.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-004-03",
    "optionComments": [
      "Correta. Pela convenção explicitamente adotada, esta recupera o último nome, Lúcia, e aquela recupera o primeiro, Joana. III contraria a ordem de retomada estabelecida.",
      "Incorreta. II identifica corretamente Joana como referente distante, porém III atribui indevidamente a esta o primeiro nome; I também é verdadeira nessa convenção.",
      "Incorreta. I é verdadeira pela proximidade de Lúcia na enumeração; III a contradiz ao atribuir esta obrigatoriamente a Joana, e II deve ser incluída.",
      "Incorreta. A convenção escolar enunciada não permite aceitar III: esta remete a Lúcia, enquanto aquela remete a Joana; a simples posição posterior não altera essa associação."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-004-04",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-004",
      "topic": "Emprego de este, esse, aquele e variantes",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Quanto aos usos textuais de demonstrativos, as afirmações são adequadas, EXCETO:",
      "options": [
        "“Isso”, após uma afirmação, pode retomá-la.",
        "“Isto”, antes de dois-pontos, pode anunciar conteúdo.",
        "“Aquele”, em contraste com “este”, pode retomar antecedente mais distante.",
        "“Este” e “esse” têm usos absolutamente rígidos em toda fala brasileira atual, sem variação contextual."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada: isso é recurso comum de retomada de informação.",
        "Adequada: isto pode introduzir explicação que vem depois.",
        "Adequada: aquele é usado na convenção de contraste distanciador.",
        "É a EXCEÇÃO: a distinção existe na tradição normativa, mas há variação contextual e de uso."
      ],
      "explanation": "A interpretação de demonstrativos depende de situação, referência e convenções, não de proibições universais.",
      "concept": "Demonstrativos podem apontar participantes, lugares ou trechos do próprio discurso; na escrita formal, este pode anunciar e esse pode retomar, conforme o contexto.",
      "trap": "Transformar uma tendência normativa em regra descritiva sem exceções.",
      "examTip": "Em questões sobre uso, diferencie convenção de escrita e variação contemporânea.",
      "newExample": "“Assim ficou definido: isto será alterado” pode ser catafórico; “isso” frequentemente é anafórico, mas usos reais variam.",
      "challenge": "Por que uma regra de distinção absoluta entre “este” e “esse” falha na descrição de usos brasileiros?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-004-04",
    "optionComments": [
      "Incorreta. Isso pode desempenhar função anafórica ao recuperar uma proposição ou acontecimento já mencionado, contribuindo para a continuidade temática do texto.",
      "Incorreta. Isto pode exercer função catafórica ao anunciar informação que será apresentada em seguida, por exemplo após dois-pontos, conforme a organização textual.",
      "Incorreta. Na retomada contrastiva tradicional de dois antecedentes, aquele pode remeter ao mais distante e este ao mais próximo, facilitando a identificação referencial.",
      "Correta. É a exceção: os demonstrativos variam conforme situação, modalidade e contexto; a convenção escolar não descreve como absolutamente rígido todo uso contemporâneo do português brasileiro."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-005-03",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-005",
      "topic": "Coesão pronominal e ambiguidades de referência",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue V/F: I. “A secretária avisou à gerente que seu relatório estava pronto” pode ser ambígua. II. “O prazo expirou. Isso impediu a inscrição” retoma um acontecimento. III. “Carlos telefonou a Daniel quando ele chegou” determina sempre que foi Carlos quem chegou.",
      "options": [
        "V – V – F",
        "V – F – V",
        "F – V – V",
        "F – F – V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I e II são verdadeiras; III contém retomada potencialmente ambígua de ele.",
        "Incorreta: II é verdadeira e III falsa.",
        "Incorreta: I é verdadeira e III falsa.",
        "Incorreta: I e II são verdadeiras; III é falsa."
      ],
      "explanation": "Ambiguidade surge quando duas leituras referenciais são possíveis; demonstrativo pode recuperar evento.",
      "concept": "Coesão pronominal estabelece cadeias referenciais; uma forma pode ser ambígua quando gênero, número e contexto não distinguem antecedentes.",
      "trap": "Atribuir obrigatoriamente o pronome ao sujeito da oração anterior.",
      "examTip": "Identifique todos os candidatos a antecedente antes de concluir a referência.",
      "newExample": "“O gerente falou ao técnico quando ele entrou”: ele pode retomar gerente ou técnico se não houver outro dado contextual.",
      "challenge": "Reescreva a terceira frase substituindo “ele” por “Carlos” e verifique a mudança na inferência.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-005-03",
    "optionComments": [
      "Correta. Seu pode remeter à secretária ou à gerente; isso recupera o acontecimento da expiração; ele pode designar Carlos ou Daniel, sem identificação obrigatória. Sequência V, V, F.",
      "Incorreta. II é verdadeira porque isso encapsula a oração anterior e transforma seu conteúdo em referente. III é falsa, pois ele pode recuperar qualquer dos dois nomes masculinos.",
      "Incorreta. I é verdadeira pela possível dupla referência de seu relatório; III é falsa porque o pronome ele, sem contexto adicional, não identifica necessariamente Carlos.",
      "Incorreta. I e II são verdadeiras: o possessivo admite dois antecedentes e o demonstrativo retoma a expiração do prazo. III não determina univocamente o referente de ele."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-005-04",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-005",
      "topic": "Coesão pronominal e ambiguidades de referência",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Qual alternativa NÃO resolve adequadamente a ambiguidade quanto à pessoa que recebeu a mensagem em “Rita avisou a Joana que ela receberia a mensagem”?",
      "options": [
        "Rita avisou a Joana que a própria Joana receberia a mensagem.",
        "Rita avisou a Joana: “Você receberá a mensagem.”",
        "Rita avisou a Joana que Joana receberia a mensagem.",
        "Rita avisou a Joana que ela, depois do aviso, receberia a mensagem."
      ],
      "answer": 3,
      "optionComments": [
        "Resolve: indica expressamente Joana como destinatária futura.",
        "Resolve no discurso direto dirigido a Joana: “você” identifica a destinatária da fala.",
        "Resolve: repete Joana como sujeito de receber.",
        "Não resolve: ela continua podendo se referir a Rita ou Joana."
      ],
      "explanation": "O adjunto “depois do aviso” localiza tempo, mas não identifica o antecedente de ela.",
      "concept": "Coesão pronominal estabelece cadeias referenciais; uma forma pode ser ambígua quando gênero, número e contexto não distinguem antecedentes.",
      "trap": "Introduzir expressão temporal e tratá-la como desambiguação pronominal.",
      "examTip": "Veja se a alteração nomeia a pessoa cuja ação se quer atribuir.",
      "newExample": "“Rita avisou Joana: ‘Você receberá a mensagem’” identifica a destinatária pelo discurso direto; “ela receberia” segue ambíguo.",
      "challenge": "Por que acrescentar “depois do aviso” não define quem é “ela”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-005-04",
    "optionComments": [
      "Incorreta. A expressão a própria Joana identifica nominalmente a pessoa que receberia a mensagem, excluindo Rita como referente da oração subordinada.",
      "Incorreta. O discurso direto, introduzido por Rita avisou a Joana, estabelece Joana como interlocutora de você, esclarecendo quem receberá a mensagem no contexto apresentado.",
      "Incorreta. Repetir o nome Joana no lugar de ela elimina a competição entre dois antecedentes femininos; a referência fica explícita, embora haja repetição lexical.",
      "Correta. É a resposta ao NÃO: depois do aviso indica circunstância temporal, mas não identifica a pessoa representada por ela; tanto Rita quanto Joana continuam possíveis."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-001-03",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-001",
      "topic": "Tempos, modos e aspectos verbais",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue V/F: I. “Talvez cheguem” pode expressar hipótese no subjuntivo. II. “Revisava” pode apresentar ação habitual passada. III. O imperativo é a única maneira de expressar orientação ou pedido em português.",
      "options": [
        "V – V – F",
        "V – F – V",
        "F – V – F",
        "V – V – V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I e II são verdadeiras; III é falsa porque orientações podem ter outras formas verbais.",
        "Incorreta: II é verdadeira e III falsa.",
        "Incorreta: I é verdadeira, e II também.",
        "Incorreta: III é falsa; a orientação também pode usar infinitivo ou futuro contextual."
      ],
      "explanation": "Modo e aspecto ajudam a interpretar hipóteses e hábitos; atos diretivos não dependem exclusivamente do imperativo.",
      "concept": "Tempo localiza evento no eixo temporal; modo expressa atitude de enunciação; aspecto indica desenvolvimento, repetição ou conclusão da situação.",
      "trap": "Confundir o modo verbal com exclusividade da função comunicativa.",
      "examTip": "Busque contraexemplo: “É necessário preencher o campo” orienta sem imperativo.",
      "newExample": "“Talvez ela participe” usa subjuntivo; “revisava” pode ser repetitivo; “Poderia enviar?” é pedido sem imperativo.",
      "challenge": "Formule um pedido cortês sem usar imperativo e explique por que III seria falsa.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-001-03",
    "optionComments": [
      "Correta. Talvez cheguem exprime possibilidade com presente do subjuntivo; revisava admite habitualidade passada; pedidos também podem ser formulados por interrogativas ou declarativas. A sequência é V, V, F.",
      "Incorreta. II é verdadeira porque o imperfeito pode apresentar ação habitual passada; III é falsa, como mostra o pedido indireto você pode fechar a porta?",
      "Incorreta. I é verdadeira: talvez pode introduzir hipótese expressa por cheguem no subjuntivo. A sequência erra ao negar esse valor modal.",
      "Incorreta. III é falsa: o ato comunicativo de orientar ou pedir não se limita ao modo imperativo, podendo recorrer a construções interrogativas ou modais."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-001-04",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-001",
      "topic": "Tempos, modos e aspectos verbais",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Leia: I. “Se houvesse tempo, revisaríamos o texto” articula hipótese e consequência. II. “Amanhã se encerra o prazo” usa presente com sentido futuro. III. “Ontem ela revisava o arquivo” descreve necessariamente ação já concluída. Estão corretas:",
      "options": [
        "I e II apenas",
        "II e III apenas",
        "I e III apenas",
        "Todas"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I e II são verdadeiras; III atribui conclusão necessária a forma imperfeita.",
        "Incorreta: III é falsa e I verdadeira.",
        "Incorreta: III é falsa e II verdadeira.",
        "Incorreta: III não apresenta conclusão obrigatória do evento."
      ],
      "explanation": "I relaciona imperfeito do subjuntivo e futuro do pretérito; II usa presente do indicativo com leitura prospectiva; III erra por atribuir necessariamente valor perfectivo a “revisava”.",
      "concept": "Tempo localiza evento no eixo temporal; modo expressa atitude de enunciação; aspecto indica desenvolvimento, repetição ou conclusão da situação.",
      "trap": "Ler todo pretérito como evento terminado antes de outro.",
      "examTip": "Julgue o que a forma assegura, não apenas o que é possível no mundo.",
      "newExample": "“Se houvesse recursos, ampliaríamos o atendimento” é hipótese; “o prazo acaba amanhã” é presente com valor de futuro.",
      "challenge": "Por que “analisava” não garante que a análise tenha terminado?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-001-04",
    "optionComments": [
      "Correta. Houvesse expressa condição hipotética, revisaríamos sua consequência; amanhã confere leitura futura ao presente encerra; revisava não afirma necessariamente conclusão. I e II são verdadeiras.",
      "Incorreta. II reconhece adequadamente o presente prospectivo, mas III confunde o pretérito imperfeito, que pode apresentar processo em curso, com aspecto necessariamente concluído.",
      "Incorreta. I está correta pela correlação entre hipótese e consequência. III é falsa porque revisava descreve ação passada sem assegurar que terminou.",
      "Incorreta. III impede aceitar todas as proposições: a forma revisava, mesmo acompanhada de ontem, não implica necessariamente que a revisão foi concluída."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-002-02",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-002",
      "topic": "Formação dos tempos e verbos irregulares",
      "type": "classica",
      "difficulty": "media",
      "stem": "Complete: “Quando a relatora ___ (fazer) a conferência, encaminhará o documento”.",
      "options": [
        "fazer",
        "faz",
        "fizer",
        "fazia"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: fazer é infinitivo, não a forma exigida pelo futuro do subjuntivo nessa construção.",
        "Incorreta: faz é presente do indicativo.",
        "Correta: fizer é futuro do subjuntivo de fazer após quando em referência futura.",
        "Incorreta: fazia é pretérito imperfeito do indicativo."
      ],
      "explanation": "O futuro do subjuntivo de fazer é fizer, diferentemente do infinitivo fazer.",
      "concept": "Verbos regulares seguem paradigma produtivo; verbos irregulares alteram radical, terminações ou ambos em certas formas.",
      "trap": "Usar infinitivo depois de “quando” por falsa regularidade.",
      "examTip": "Teste “quando ele fizer”; nunca infira a forma apenas pelo infinitivo.",
      "newExample": "“Quando ela trouxer o parecer, registraremos” usa futuro do subjuntivo de trazer; “fizer” é a forma de fazer.",
      "challenge": "Complete “Se eles fizerem a vistoria, avisarão” e identifique a diferença para “fazem”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-002-02",
    "optionComments": [
      "Incorreta. Fazer é infinitivo; nessa oração temporal com quando e referência a evento futuro, a norma-padrão exige a forma finita fizer do futuro do subjuntivo.",
      "Incorreta. Faz é presente do indicativo, empregado em outros contextos, como hábito. Aqui a conferência é apresentada como acontecimento futuro condicionante do encaminhamento.",
      "Correta. Fizer é a terceira pessoa do singular do futuro do subjuntivo de fazer; expressa a conferência futura que antecede o encaminhamento do documento.",
      "Incorreta. Fazia é pretérito imperfeito do indicativo, adequado a descrições passadas, mas não à correlação temporal futura estabelecida por quando e encaminhará."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-002-03",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-002",
      "topic": "Formação dos tempos e verbos irregulares",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue V/F: I. “Se eles propuserem mudanças, analisaremos” usa futuro do subjuntivo de propor. II. “Se ela mantiver a decisão” segue o paradigma de ter. III. “Quando ele trazer os papéis” está adequado à norma-padrão para hipótese futura.",
      "options": [
        "V – V – F",
        "F – V – V",
        "V – F – V",
        "V – V – V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: propuserem e mantiver são formas esperadas; “trouxer” substitui trazer na condição futura.",
        "Incorreta: I é verdadeira e III falsa.",
        "Incorreta: II é verdadeira e III falsa.",
        "Incorreta: III é falsa: o futuro do subjuntivo de trazer é trouxer."
      ],
      "explanation": "“Propuserem” vem de propor; “mantiver” vem de manter; e “trouxer”, não “trazer”, é o futuro do subjuntivo de trazer. A sequência é V–V–F.",
      "concept": "Verbos regulares seguem paradigma produtivo; verbos irregulares alteram radical, terminações ou ambos em certas formas.",
      "trap": "Confundir futuro do subjuntivo com infinitivo em verbos irregulares.",
      "examTip": "Conjugue o verbo-base: pôr → puser; ter → tiver; trazer → trouxer.",
      "newExample": "“Se ela contiver os gastos” deriva de conter; “quando ele trouxer” deriva de trazer, e não trazer no futuro do subjuntivo.",
      "challenge": "Forme o futuro do subjuntivo de “compor”, “reter” e “trazer” em condições futuras.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-002-03",
    "optionComments": [
      "Correta. Propuserem é futuro do subjuntivo de propor; mantiver segue o paradigma de ter; trazer é infinitivo, devendo ser substituído por trouxer na hipótese futura. Sequência V, V, F.",
      "Incorreta. I é verdadeira porque propor segue o paradigma de pôr, produzindo propuserem; III é falsa, pois a forma requerida de trazer é trouxer.",
      "Incorreta. II é verdadeira: manter deriva de ter e apresenta mantiver no futuro do subjuntivo. III é falsa porque trazer não corresponde à flexão requerida.",
      "Incorreta. III invalida a sequência: quando ele trouxer os papéis é a construção normativa para o evento futuro, e trazer é a forma infinitiva."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT090_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut090(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-090 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-090 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-090 contém IDs órfãos');return result;}
