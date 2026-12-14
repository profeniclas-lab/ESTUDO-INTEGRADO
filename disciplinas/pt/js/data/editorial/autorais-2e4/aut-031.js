// AUT-031: revisão de campos sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-POR-07-001-04",
      "moduleId": "POR-07",
      "subtopicId": "POR-07-001",
      "topic": "Sistema ortográfico e emprego de letras",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Todas as associações entre grafia e significado estão adequadas, EXCETO:",
      "options": [
        "Cessão — ato de ceder um direito ou bem.",
        "Seção — parte ou divisão de uma instituição.",
        "Sessão — período destinado a uma reunião ou atividade.",
        "Seção — transferência gratuita do uso de um espaço."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta para o comando: cessão designa efetivamente ato de ceder.",
        "Incorreta para o comando: seção é divisão, departamento ou parte.",
        "Incorreta para o comando: sessão pode ser reunião ou período de trabalho.",
        "Correta para o comando EXCETO: transferência/ato de ceder é cessão, não seção."
      ],
      "explanation": "A quarta associação atribui a “seção” sentido próprio de “cessão”.",
      "concept": "A ortografia padroniza a escrita; não há correspondência biunívoca entre fonema e letra. O mesmo som pode ser representado por grafemas diferentes.",
      "trap": "Em itens EXCETO, esquecer que a alternativa escolhida deve ser a única incorreta.",
      "examTip": "Em questões EXCETO, localize apenas a proposição incompatível: A transferência de direito ou bem é “cessão”; seção é unidade, sessão é encontro ou período.",
      "newExample": "“A cessão de uso foi discutida na sessão da seção administrativa.”",
      "challenge": "Qual palavra designa o ato jurídico de ceder?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-07-001-04",
    "optionComments": [
      "Incorreta como resposta ao EXCETO. Cessão designa o ato de ceder, como na cessão de direitos autorais; a associação é adequada e não satisfaz o comando EXCETO.",
      "Incorreta como resposta ao EXCETO. Seção significa parte ou divisão, como uma seção de atendimento; essa associação está semanticamente adequada.",
      "Incorreta como resposta ao EXCETO. Sessão designa reunião ou período de atividade, como sessão de cinema ou sessão legislativa; não há erro nessa associação.",
      "Correta como resposta ao EXCETO. Transferir gratuitamente o uso de espaço é ceder esse uso, portanto o substantivo adequado é cessão, e não seção."
    ],
    "explanation": "Cessão, seção e sessão são palavras homófonas na pronúncia brasileira usual, mas distintas na escrita e no significado. Cessão vem de ceder; seção designa uma divisão; sessão é reunião ou intervalo de atividade. O comando pede a associação inadequada, que atribui a seção o sentido de cessão.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-07-002-01",
      "moduleId": "POR-07",
      "subtopicId": "POR-07-002",
      "topic": "Por que, porque, por quê e porquê",
      "type": "ce",
      "difficulty": "media",
      "stem": "Em “Não sei porque o atendimento foi adiado”, a grafia “porque” é adequada para uma pergunta indireta.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: “não sei” introduz a pergunta indireta “por que foi adiado”, escrita em duas palavras.",
        "Correta: em interrogativa indireta, cabe “por que”, equivalente a “por qual motivo”."
      ],
      "explanation": "A construção exige “Não sei por que o atendimento foi adiado”.",
      "concept": "Por que: pergunta ou relativo “pelo qual”; porque: conjunção causal/explicativa ou resposta; por quê: por que tônico ao fim de oração; porquê: substantivo acompanhado de determinante.",
      "trap": "Associar toda frase sem ponto de interrogação ao “porque” junto.",
      "examTip": "Em julgamentos C/E, avalie a proposição inteira: Pergunta indireta exige “por que” separado, com sentido de “por qual motivo”.",
      "newExample": "“Não entendi por que a fila aumentou” apresenta pergunta indireta.",
      "challenge": "Por que “porque” não serve na pergunta indireta do enunciado?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-07-002-01",
    "optionComments": [
      "Incorreta. A grafia porque, própria da conjunção causal ou explicativa, não expressa adequadamente a pergunta indireta introduzida por “não sei”.",
      "Correta. A afirmação é falsa: a substituição por “por qual motivo” mostra que a interrogativa indireta exige por que, em duas palavras."
    ],
    "explanation": "Em uma interrogativa indireta, por que equivale a por qual motivo, ainda que não haja ponto de interrogação. A frase correta é “Não sei por que o atendimento foi adiado”. Porque, em uma palavra, normalmente introduz uma causa ou explicação.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-07-003-01",
      "moduleId": "POR-07",
      "subtopicId": "POR-07-003",
      "topic": "Onde, aonde, mas, mais e demais contrastes",
      "type": "ce",
      "difficulty": "media",
      "stem": "Na norma-padrão, em “Daqui a dois dias haverá nova reunião”, a preposição “a” indica tempo futuro, e “haverá” é verbo.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: “daqui a dois dias” projeta o prazo; “haverá” exprime acontecimento futuro.",
        "Incorreta: “há dois dias” indicaria tempo decorrido; “daqui a” é a forma adequada para projeção."
      ],
      "explanation": "A construção de prazo futuro usa “daqui a”, não “daqui há”.",
      "concept": "Onde indica localização ou permanência; aonde indica destino com verbo que pede a; mas contrasta, mais quantifica; mal opõe-se a bem, mau a bom.",
      "trap": "Confundir o há de tempo decorrido com o a prepositivo de tempo futuro.",
      "examTip": "Em julgamentos C/E, avalie a proposição inteira: “Daqui a dois dias” indica intervalo futuro com preposição a; “haverá” é verbo haver.",
      "newExample": "“Daqui a uma semana haverá inscrições” difere de “há uma semana houve inscrições”.",
      "challenge": "Como distinguir “há” de “a” em expressão temporal?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-07-003-01",
    "optionComments": [
      "Correta. A preposição a integra o marcador temporal futuro “daqui a dois dias”; haverá é verbo no futuro do presente, indicando ocorrência de reunião.",
      "Incorreta. Não cabe escrever daqui há para indicar prazo futuro: há dois dias aponta para o passado, ao passo que daqui a projeta o acontecimento."
    ],
    "explanation": "A expressão daqui a indica o intervalo até um acontecimento futuro, enquanto há, do verbo haver, pode indicar tempo decorrido. Na frase, haverá é futuro do presente de haver, empregado impessoalmente no sentido de ocorrer ou existir.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-07-004-03",
      "moduleId": "POR-07",
      "subtopicId": "POR-07-004",
      "topic": "Uso de maiúsculas, minúsculas e abreviações",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São usos normalmente compatíveis com a ortografia e com um texto institucional corrente, EXCETO:",
      "options": [
        "Os estudantes brasileiros receberão aviso.",
        "A reunião ocorrerá na terça-feira.",
        "A biblioteca fica em Natal, no Rio Grande do Norte.",
        "O diretor enviou o ofício em Outubro."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada: o gentílico “brasileiros” é adjetivo comum, com inicial minúscula.",
        "Adequada: o dia da semana é grafado com inicial minúscula em texto corrente.",
        "Adequada: topônimos Natal e Rio Grande do Norte conservam iniciais maiúsculas.",
        "Inadequada: “outubro” é nome comum de mês e não pede maiúscula em texto corrente."
      ],
      "explanation": "Meses e nomes comuns de documentos normalmente não recebem maiúsculas.",
      "concept": "Nomes próprios e denominações oficiais usam inicial maiúscula; nomes comuns de cargos e gentílicos usam geralmente minúscula, ressalvadas convenções específicas.",
      "trap": "Tratar iniciais maiúsculas como sinal universal de formalidade.",
      "examTip": "Em questões EXCETO, localize apenas a proposição incompatível: Outubro como nome de mês deve ser “outubro” no texto corrente; o substantivo ofício já está corretamente minúsculo.",
      "newExample": "“A reunião será em março” não usa maiúscula para o mês.",
      "challenge": "Em que casos uma maiúscula pode decorrer de nome oficial?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-07-004-03",
    "optionComments": [
      "Incorreta como resposta ao EXCETO. Brasileiros é gentílico empregado como adjetivo comum; a inicial minúscula está adequada à frase, portanto não deve ser marcada.",
      "Incorreta como resposta ao EXCETO. Terça-feira é nome de dia da semana e recebe minúscula no texto corrente, salvo situação que exija maiúscula, como início de frase.",
      "Incorreta como resposta ao EXCETO. Natal e Rio Grande do Norte são topônimos, nomes próprios geográficos, cuja grafia com maiúsculas está adequada ao contexto.",
      "Correta como resposta ao EXCETO. Outubro é nome comum de mês nesse contexto e deve ser escrito com inicial minúscula; a maiúscula não se justifica nessa frase."
    ],
    "explanation": "Na escrita institucional corrente, o Acordo Ortográfico, Base XIX, prevê minúscula para nomes de meses e dias da semana; gentílicos comuns também não exigem maiúscula. Nomes próprios geográficos conservam maiúsculas. Assim, outubro deve ter inicial minúscula nesse contexto.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-08-001-04",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-001",
      "topic": "Sílaba tônica e classificação quanto à tonicidade",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Todas as classificações de tonicidade estão corretas, EXCETO:",
      "options": [
        "café — oxítona",
        "lâmpada — proparoxítona",
        "médico — proparoxítona",
        "lápis — oxítona"
      ],
      "answer": 3,
      "optionComments": [
        "Correta como classificação: café tem tonicidade na última sílaba.",
        "Correta: lâmpada tem sílaba tônica antepenúltima.",
        "Correta: médico é proparoxítona.",
        "Incorreta: lápis é paroxítona; a sílaba forte é “lá”."
      ],
      "explanation": "Lápis é paroxítona, não oxítona. Os demais exemplos têm classificações inequívocas, sem recorrer a divergências sobre proparoxítonas aparentes.",
      "concept": "Oxítonas têm última sílaba tônica; paroxítonas, penúltima; proparoxítonas, antepenúltima. A tonicidade existe mesmo sem acento gráfico.",
      "trap": "Trocar a classificação de paroxítona por oxítona porque a palavra é curta.",
      "examTip": "Em questões EXCETO, localize apenas a proposição incompatível: A sílaba tônica de lápis é “lá”, penúltima, de modo que a classificação como oxítona está errada.",
      "newExample": "“Ônibus” é proparoxítona, e “tórax” é paroxítona.",
      "challenge": "Como localizar a tônica antes de aplicar regra de acento?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-08-001-04",
    "optionComments": [
      "Incorreta como resposta ao EXCETO. Ca-fé tem a última sílaba tônica, fé; a classificação oxítona está correta, por isso não atende ao comando EXCETO.",
      "Incorreta como resposta ao EXCETO. Lâm-pa-da tem tonicidade na antepenúltima sílaba, lâm; portanto a classificação proparoxítona é adequada.",
      "Incorreta como resposta ao EXCETO. Mé-di-co tem a primeira de três sílabas como tônica, portanto é proparoxítona e não constitui a classificação incorreta solicitada.",
      "Correta como resposta ao EXCETO. Lá-pis tem tonicidade na penúltima sílaba, lá; é paroxítona, não oxítona, e essa é a classificação inadequada pedida."
    ],
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-08-002-01",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-002",
      "topic": "Regras de acentuação de oxítonas e paroxítonas",
      "type": "ce",
      "difficulty": "media",
      "stem": "“Caju” e “café” são oxítonas; somente “café” recebe acento pela regra geral de terminação em e.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: caju termina em u e não recebe acento por essa regra; café termina em e tônico.",
        "Incorreta: serem ambas oxítonas não significa que toda terminação deva ser acentuada."
      ],
      "explanation": "A tonicidade é a mesma, mas as terminações ortográficas diferem.",
      "concept": "Oxítonas terminadas em a(s), e(s), o(s), em, ens recebem acento, com regras próprias para ditongos abertos; paroxítonas obedecem a outro conjunto de terminações.",
      "trap": "Acreditar que toda oxítona recebe acento.",
      "examTip": "Em julgamentos C/E, avalie a proposição inteira: Caju é oxítona terminada em u, sem acento pela regra geral; café é oxítona terminada em e e recebe acento.",
      "newExample": "“Açaí” leva acento por hiato, enquanto “caju” não o recebe pela regra geral.",
      "challenge": "Por que a terminação importa na acentuação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-08-002-01",
    "optionComments": [
      "Correta. Caju e café têm tonicidade final, mas apenas café termina em e tônico abrangido pela regra geral de acentuação das oxítonas.",
      "Incorreta. Ser oxítona não torna toda palavra graficamente acentuada; o critério considera também a terminação, que em caju é u."
    ],
    "explanation": "As duas palavras são oxítonas porque a última sílaba é tônica: ca-ju e ca-fé. Pela regra geral de acentuação das oxítonas, terminações em a, e, o, seguidas ou não de s, e em em/ens, recebem acento conforme o caso. Caju termina em u e não se enquadra nessa regra.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-08-004-01",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-004",
      "topic": "Acordo Ortográfico e alterações relevantes",
      "type": "ce",
      "difficulty": "media",
      "stem": "Na ortografia atual, “ideia”, “joia”, “voo” e “leem” são grafadas sem os acentos antigos.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: os ditongos abertos de paroxítonas e os hiatos ee/oo indicados perderam o acento.",
        "Incorreta: todas as quatro grafias exemplificadas estão de acordo com o acordo vigente."
      ],
      "explanation": "As formas novas perderam acentos de “idéia”, “jóia”, “vôo” e “lêem”.",
      "concept": "O Acordo eliminou o acento de ditongos abertos éi/ói em paroxítonas, o circunflexo de oo/ee em certos casos e o trema de palavras comuns portuguesas.",
      "trap": "Tentar restaurar acentos antigos por analogia com oxítonas.",
      "examTip": "Em julgamentos C/E, avalie a proposição inteira: Ideia e joia perderam acento de ditongo aberto em paroxítonas; voo e leem perderam circunflexos em hiatos repetidos.",
      "newExample": "“Os servidores leem o edital; a comissão lê a ata.” As duas formas verbais exigem concordância, e leem não tem acento.",
      "challenge": "Além do acento, qual concordância distingue “lê” e “leem”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-08-004-01",
    "optionComments": [
      "Correta. As quatro grafias estão corretas: ideia e joia seguem a regra dos ditongos em paroxítonas; voo e leem seguem a supressão dos circunflexos.",
      "Incorreta. Restaurar os acentos de idéia, jóia, vôo ou lêem não corresponde à ortografia brasileira vigente nesses vocábulos."
    ],
    "explanation": "Pela Base IX do Acordo Ortográfico, os ditongos abertos ei e oi em palavras paroxítonas como ideia e joia perderam o acento. Também foram suprimidos os circunflexos nas formas voo e leem, relativos às sequências oo e ee previstas na regra.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-001-01",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-001",
      "topic": "Pronomes pessoais, possessivos e demonstrativos",
      "type": "ce",
      "difficulty": "media",
      "stem": "Em “A comissão o convidou para a reunião”, o pronome “o” retoma um participante e desempenha função de objeto direto.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: convidar alguém é transitivo direto no sentido apresentado; “o” retoma o convidado.",
        "Incorreta: o pronome oblíquo “o” não é artigo nem sujeito da oração."
      ],
      "explanation": "O pronome oblíquo átono o atua como objeto direto de convidou.",
      "concept": "Pronomes podem substituir, retomar, apontar ou determinar referentes; pessoas do discurso e funções sintáticas não são a mesma classificação.",
      "trap": "Confundir o pronome o com o artigo definido masculino.",
      "examTip": "Procure o verbo e pergunte “convidou quem?” para reconhecer o complemento.",
      "newExample": "“A chefia os convocou” emprega “os” como objeto direto de convocou; “os convocados” empregaria artigo diante de substantivo.",
      "challenge": "Em “A direção a chamou”, substitua “a” por “a candidata” para comprovar a função sintática.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-001-01",
    "optionComments": [
      "Correta. O pronome o equivale ao participante convidado, complementando diretamente o verbo convidou; a comissão é o sujeito que realiza a ação.",
      "Incorreta. O elemento o não determina um substantivo, como faria um artigo, nem exerce função de sujeito; representa o complemento direto do verbo."
    ],
    "explanation": "Na construção convidar alguém para uma reunião, o verbo convidar seleciona objeto direto que representa a pessoa convidada. O pronome pessoal oblíquo átono o substitui esse complemento, sem preposição obrigatória, e retoma um referente masculino singular recuperável pelo contexto.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-002-01",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-002",
      "topic": "Pronomes relativos e retomada de antecedentes",
      "type": "ce",
      "difficulty": "media",
      "stem": "Na norma-padrão, “A pesquisadora cujas análises foram publicadas” apresenta “cujas” concordando com “análises”, e não com “pesquisadora”.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: cujas concorda com o elemento possuído análises, feminino plural.",
        "Incorreta: o pronome não concorda com pesquisadora, mas com o nome que o sucede."
      ],
      "explanation": "Cujo marca posse e flexiona-se segundo o substantivo possuído.",
      "concept": "Pronomes relativos introduzem oração subordinada e estabelecem vínculo com antecedente; a regência dentro da oração relativa pode exigir preposição.",
      "trap": "Concordar cujo com o possuidor ou inserir artigo após o relativo.",
      "examTip": "Localize imediatamente o nome depois de cujo e verifique gênero e número.",
      "newExample": "“O servidor cujo relatório foi divulgado” faz cujo concordar com relatório, não com servidor; também não admite artigo após cujo.",
      "challenge": "Em “a autora cujos livros chegaram”, indique o antecedente de cujos e a palavra com que concorda.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-002-01",
    "optionComments": [
      "Correta. Cujas está no feminino plural porque acompanha análises, o termo possuído; a pesquisadora é o antecedente que identifica a possuidora.",
      "Incorreta. Concordar com pesquisadora produziria cuja, inadequado diante do plural análises; o relativo cujo flexiona-se segundo o nome seguinte."
    ],
    "explanation": "O pronome relativo cujo estabelece uma relação de posse entre o antecedente, pesquisadora, e o substantivo seguinte, análises. Sua flexão de gênero e número acompanha o termo possuído, não o antecedente. Assim, cujas é feminino plural, concordando com análises.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-11-004-01",
      "moduleId": "POR-11",
      "subtopicId": "POR-11-004",
      "topic": "Emprego de este, esse, aquele e variantes",
      "type": "ce",
      "difficulty": "media",
      "stem": "Em “O prazo terminou ontem. Isso exigiu nova organização”, “isso” recupera a informação expressa pela frase anterior.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: isso retoma o fato de o prazo ter terminado.",
        "Incorreta: demonstrativos podem recuperar uma proposição inteira, não só um nome isolado."
      ],
      "explanation": "Isso funciona anaforicamente, estabelecendo coesão entre duas frases.",
      "concept": "Demonstrativos podem apontar participantes, lugares ou trechos do próprio discurso; na escrita formal, este pode anunciar e esse pode retomar, conforme o contexto.",
      "trap": "Afirmar que pronome demonstrativo só pode retomar substantivo explícito.",
      "examTip": "Procure a proposição anterior que explica a consequência.",
      "newExample": "“O sistema falhou. Isso atrasou a inscrição”: isso recupera a proposição anterior, não um objeto físico específico.",
      "challenge": "Substitua “isso” por uma paráfrase explícita do fato retomado.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-11-004-01",
    "optionComments": [
      "Correta. Isso recupera o fato completo de o prazo ter terminado ontem, funcionando como elemento anafórico e sujeito de exigiu.",
      "Incorreta. A retomada não precisa limitar-se a um substantivo: um demonstrativo neutro pode recuperar um acontecimento ou uma proposição inteira."
    ],
    "explanation": "A anáfora consiste na retomada de uma informação anteriormente apresentada. No exemplo, isso é pronome demonstrativo neutro que recupera a proposição inteira de que o prazo terminou ontem. Essa retomada evita repetição e estabelece coesão entre as frases.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-001-01",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-001",
      "topic": "Tempos, modos e aspectos verbais",
      "type": "ce",
      "difficulty": "media",
      "stem": "Em “A inscrição começa amanhã”, o presente do indicativo pode expressar um evento futuro programado, sinalizado por “amanhã”.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: a referência futura decorre do marcador amanhã associado ao presente.",
        "Incorreta: o presente pode expressar programação futura, não apenas simultaneidade com a fala."
      ],
      "explanation": "O presente do indicativo possui usos referenciais além do presente cronológico.",
      "concept": "Tempo localiza evento no eixo temporal; modo expressa atitude de enunciação; aspecto indica desenvolvimento, repetição ou conclusão da situação.",
      "trap": "Definir tempo verbal somente pela data imediata da enunciação.",
      "examTip": "Leia adjuntos temporais e intenção comunicativa em conjunto com a forma verbal.",
      "newExample": "“Os exames começam na próxima terça” usa presente morfológico para evento agendado no futuro.",
      "challenge": "Que marcador temporal permitiria ler “as aulas terminam” como previsão futura?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-001-01",
    "optionComments": [
      "Correta. A forma começa está no presente do indicativo, enquanto amanhã estabelece referência futura para o evento programado da inscrição.",
      "Incorreta. Não há obrigação de usar começará para indicar futuro; o presente associado a um marcador temporal pode expressar programação futura."
    ],
    "explanation": "O presente do indicativo não se limita ao instante da enunciação. Com marcador temporal futuro e contexto de programação, pode ter valor prospectivo. Em “A inscrição começa amanhã”, a flexão começa permanece no presente, mas o evento é situado no futuro por amanhã.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-003-01",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-003",
      "topic": "Voz ativa, passiva e reflexiva",
      "type": "ce",
      "difficulty": "media",
      "stem": "Em “Publicaram-se os editais”, a norma-padrão analisa “os editais” como sujeito paciente plural e justifica a flexão plural de “publicaram”.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: “os editais foram publicados” é paráfrase passiva e exige plural.",
        "Incorreta: o se é apassivador com publicar transitivo direto; o sujeito paciente é plural."
      ],
      "explanation": "Publicar admite objeto direto e, com se apassivador, sujeito paciente plural.",
      "concept": "Na voz ativa, o sujeito pode praticar ação; na passiva, o sujeito é paciente da ação; na reflexiva, o referente do sujeito participa também como alvo.",
      "trap": "Tratar se de toda construção como indeterminador do sujeito.",
      "examTip": "Transforme em “os editais foram publicados” e observe a concordância.",
      "newExample": "“Divulgaram-se as notas” põe notas como sujeito paciente; “precisa-se de apoio” não tem sujeito paciente.",
      "challenge": "Transforme “Foram entregues os certificados” em passiva sintética sem perder a concordância.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-003-01",
    "optionComments": [
      "Correta. Os editais recebe a ação de publicar e funciona como sujeito paciente; por isso publicaram concorda no plural, como na passiva analítica.",
      "Incorreta. Não se trata de índice de indeterminação do sujeito: publicar é transitivo direto nesse emprego, permitindo a passiva sintética e a concordância plural."
    ],
    "explanation": "Na construção com verbo transitivo direto publicar e se apassivador, os editais é sujeito paciente plural. A paráfrase os editais foram publicados conserva o sentido. Por concordância com o núcleo plural editais, o verbo da passiva sintética fica no plural: publicaram-se.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-004-01",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-004",
      "topic": "Locuções verbais e formas nominais",
      "type": "ce",
      "difficulty": "media",
      "stem": "Em “Os documentos foram conferidos”, a sequência “foram conferidos” constitui voz passiva analítica, com auxiliar ser e particípio.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: “foram” é auxiliar ser, e “conferidos” é particípio que concorda com documentos.",
        "Incorreta: a presença de ser + particípio é marca de passiva analítica nesse contexto."
      ],
      "explanation": "A locução ser + particípio forma passiva analítica; documentos recebe a ação.",
      "concept": "Locução verbal reúne auxiliar e verbo principal em forma nominal; infinitivo, gerúndio e particípio também aparecem em outras construções.",
      "trap": "Confundir toda locução com tempo composto ativo de ter/haver.",
      "examTip": "Localize auxiliar e particípio, depois compare com oração ativa.",
      "newExample": "“As propostas foram aceitas” reúne auxiliar ser e particípio aceitas em voz passiva.",
      "challenge": "Substitua “foram conferidos os dados” por “a equipe conferiu os dados” e identifique o agente.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-004-01",
    "optionComments": [
      "Correta. Foram é auxiliar ser no pretérito perfeito, e conferidos é particípio masculino plural, concordando com o sujeito paciente documentos.",
      "Incorreta. A sequência não está na voz ativa: documentos recebe a ação e a construção ser mais particípio constitui a passiva analítica nesse contexto."
    ],
    "explanation": "A voz passiva analítica é formada pelo auxiliar ser, flexionado em tempo, modo e número, seguido do particípio do verbo principal. Em foram conferidos, foram é forma de ser e conferidos concorda com documentos, sujeito paciente que recebe a ação.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-09-003-01",
      "moduleId": "POR-09",
      "subtopicId": "POR-09-003",
      "topic": "Composição por justaposição e aglutinação",
      "type": "ce",
      "difficulty": "media",
      "stem": "“Guarda-chuva” é exemplo de composição por justaposição, pois suas bases se mantêm reconhecíveis.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: guarda e chuva preservam estrutura na união do composto.",
        "Incorreta: o hífen não caracteriza aglutinação; as bases permanecem distinguíveis."
      ],
      "explanation": "Guarda-chuva combina bases sem redução fonética significativa.",
      "concept": "Na justaposição, as bases conservam substancialmente sua forma; na aglutinação, há alteração fonética ou gráfica decorrente da união.",
      "trap": "Confundir união com hífen e aglutinação.",
      "examTip": "Ignore inicialmente o hífen: compare a estrutura original das bases e verifique se houve perda ou fusão de segmentos.",
      "newExample": "Em “couve-flor”, ambas as bases são reconhecíveis; o sinal de hífen não é prova suficiente do processo.",
      "challenge": "Por que “girassol” não deixa de ser composto por ser escrito sem hífen?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-09-003-01",
    "optionComments": [
      "Correta. Guarda e chuva conservam sua estrutura reconhecível no composto guarda-chuva, característica da composição por justaposição.",
      "Incorreta. A presença de hífen não indica aglutinação; esta envolve fusão com alteração formal das bases, o que não ocorre no exemplo apresentado."
    ],
    "explanation": "Composição por justaposição reúne duas ou mais bases sem perda relevante de sua identidade formal ou alteração fonética que caracterize aglutinação. Em guarda-chuva, as bases guarda e chuva permanecem reconhecíveis; o hífen é sinal ortográfico do composto, não critério isolado de classificação.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-POR-09-005-01",
      "moduleId": "POR-09",
      "subtopicId": "POR-09-005",
      "topic": "Famílias de palavras e sentido dos afixos",
      "type": "ce",
      "difficulty": "media",
      "stem": "Em “reler”, o elemento re- pode exprimir repetição da ação de ler.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: reler significa ler de novo, e re- tem valor reiterativo.",
        "Incorreta: o prefixo re- é produtivo e marca repetição neste vocábulo."
      ],
      "explanation": "Reler modifica o verbo ler pela ideia de repetição.",
      "concept": "Uma família lexical reúne formas relacionadas por uma base; afixos podem indicar negação, repetição, ação, agente, qualidade ou intensidade, conforme a palavra.",
      "trap": "Confundir repetição com negação.",
      "examTip": "Exija parentesco morfológico real: letras iniciais idênticas não bastam para provar prefixação.",
      "newExample": "“Reeditar” contém re- com sentido de fazer nova edição; “editou” flexiona o verbo sem criar outro lexema.",
      "challenge": "Compare “revisar novamente” e “revisar”: qual elemento na palavra “rever” indica repetição?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-09-005-01",
    "optionComments": [
      "Correta. Em reler, o prefixo re- indica repetição da ação de ler, produzindo o sentido de ler novamente.",
      "Incorreta. Negar o valor reiterativo nesse exemplo contraria a relação semântica entre ler e reler; não se trata de composição de duas bases independentes."
    ],
    "explanation": "A prefixação é processo de derivação que acrescenta um prefixo à base lexical, modificando seu significado. Em reler, re- antecede o verbo ler e assume valor reiterativo: ler novamente. Essa interpretação depende do vocábulo, não de atribuir ao prefixo um único sentido universal.",
    "notaEditorial": "Análise gramatical e semântica individual; gabarito e campos não sinalizados preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT031_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut031(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-031 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-031 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-031 contém IDs órfãos');return result;}
