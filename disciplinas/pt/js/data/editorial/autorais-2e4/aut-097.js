// AUT-097: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Complete as locuções: “O setor respondeu ___ noite, organizou os papéis ___ pressas e permaneceu ___ espera do parecer.”",
      "options": [
        "a — as — a",
        "à — as — à",
        "à — às — a",
        "à — às — à"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: as três expressões são locuções femininas grafadas com acento grave.",
        "Incorreta: “às pressas” exige acento e forma plural.",
        "Incorreta: “à espera de” é locução prepositiva feminina com crase.",
        "Correta: à noite, às pressas e à espera de são expressões femininas consagradas com crase."
      ],
      "explanation": "As três lacunas pertencem às locuções “à noite”, “às pressas” e “à espera de”. O acento grave integra essas grafias no padrão formal.",
      "trap": "O plural em “pressas” exige às, não à; grafias sem acento são armadilhas.",
      "examTip": "Confira singular/plural do artigo e reconheça a unidade da locução.",
      "newExample": "“Às escondidas”, “à espera” e “à tarde” seguem a grafia convencional com acento grave.",
      "challenge": "Explique a diferença entre “às pressas” e “a pé” quanto à escrita do acento.",
      "id": "Q-POR-18-002-03",
      "moduleId": "POR-18",
      "subtopicId": "POR-18-002",
      "topic": "Crase obrigatória em locuções e termos femininos",
      "concept": "Locuções adverbiais, prepositivas e conjuntivas femininas costumam apresentar crase em expressões como “à noite”, “às pressas”, “à medida que” e “à procura de”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-18-002-03",
    "optionComments": [
      "Incorreta. A sequência omite os acentos graves nas três locuções consagradas; à noite, às pressas e à espera de são as grafias formais esperadas.",
      "Incorreta. À noite e à espera estão corretas, mas às pressas exige acento grave na locução adverbial feminina plural, ausente na segunda posição.",
      "Incorreta. As duas primeiras locuções estão corretas; à espera de também recebe acento grave na expressão prepositiva feminina, não devendo ser escrita a espera nesse contexto.",
      "Correta. À noite indica tempo, às pressas indica modo e à espera de indica situação de espera; as três locuções femininas têm acento grave no padrão formal."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "As locuções destacadas estão grafadas adequadamente, EXCETO:",
      "options": [
        "A documentação chegou à noite.",
        "À medida que o atendimento cresceu, o setor se reorganizou.",
        "O protocolo será alterado à partir de segunda-feira.",
        "O prazo foi prorrogado às pressas."
      ],
      "answer": 2,
      "optionComments": [
        "Correta como frase: à noite é locução temporal feminina.",
        "Correta como frase: à medida que é locução proporcional.",
        "Incorreta como frase e resposta: a partir de não admite crase diante de partir.",
        "Correta como frase: às pressas é locução adverbial feminina plural."
      ],
      "explanation": "A expressão “a partir de” inicia-se com preposição a seguida do infinitivo “partir”, sem artigo feminino. Por isso “à partir” está fora do padrão, diferentemente de “à noite”, “à medida que” e “às pressas”.",
      "trap": "A sequência “a partir de” parece locução feminina por analogia indevida com “à medida que”.",
      "examTip": "Compare a categoria da palavra nuclear: partir é infinitivo; noite, pressas e medida são nomes.",
      "newExample": "“Voltaremos a partir de janeiro” mostra “a partir” sem crase.",
      "challenge": "Identifique a classe de “partir” na locução que impede a crase.",
      "id": "Q-POR-18-002-04",
      "moduleId": "POR-18",
      "subtopicId": "POR-18-002",
      "topic": "Crase obrigatória em locuções e termos femininos",
      "concept": "Locuções adverbiais, prepositivas e conjuntivas femininas costumam apresentar crase em expressões como “à noite”, “às pressas”, “à medida que” e “à procura de”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-18-002-04",
    "optionComments": [
      "Incorreta. À noite é locução adverbial feminina temporal consagrada com acento grave; a grafia está adequada para informar quando a documentação chegou.",
      "Incorreta. À medida que é locução conjuntiva proporcional grafada com acento grave; relaciona o crescimento do atendimento à reorganização do setor.",
      "Correta. É a exceção: a partir de contém a preposição a seguida do infinitivo partir, sem artigo feminino para fusão. A grafia correta não tem acento grave.",
      "Incorreta. Às pressas é locução adverbial feminina plural de modo; o acento grave integra sua grafia e indica a forma precipitada de prorrogação."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Quando o termo imediatamente seguinte é um verbo no infinitivo, não se emprega crase. Assinale a frase que exemplifica esse caso.",
      "options": [
        "A reunião começou às nove horas.",
        "A solicitação foi encaminhada à secretaria.",
        "O setor se referiu àquela decisão.",
        "O funcionário começou a organizar os arquivos."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta como resposta: a indicação de hora definida com a preposição a exige às.",
        "Incorreta como resposta: a secretaria admite artigo feminino e o verbo enviar rege a.",
        "Incorreta como resposta: referir-se a + aquela produz àquela.",
        "Correta: organizar é infinitivo e não admite artigo feminino que gere crase."
      ],
      "explanation": "A preposição a antes de organizar não se funde com artigo: verbos no infinitivo não são precedidos do artigo feminino a.",
      "trap": "Horário determinado, artigo feminino e demonstrativo aquela podem exigir crase em outros contextos.",
      "examTip": "Diferencie a classe gramatical do termo imediatamente posterior ao a.",
      "newExample": "“A reunião começou às nove horas”; já em “a equipe começou a organizar os arquivos”, o infinitivo impede crase.",
      "challenge": "Diferencie “começou às oito” e “começou a trabalhar” pelo termo após a preposição.",
      "id": "Q-POR-18-003-02",
      "moduleId": "POR-18",
      "subtopicId": "POR-18-003",
      "topic": "Casos proibidos e situações sem artigo",
      "concept": "Não ocorre crase antes de verbo, em geral antes de artigo indefinido e de pronomes pessoais, nem quando não existe artigo feminino.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-18-003-02",
    "optionComments": [
      "Incorreta. Às nove horas indica instante determinado com preposição a e artigo as; a palavra seguinte é numeral, não verbo no infinitivo.",
      "Incorreta. À secretaria resulta da preposição a exigida pelo encaminhamento e do artigo feminino de secretaria; não exemplifica ausência de crase antes de verbo.",
      "Incorreta. Àquela combina a preposição a exigida por referir-se com o demonstrativo aquela; o acento grave marca essa fusão, não uma construção infinitiva.",
      "Correta. Organizar é verbo no infinitivo e integra a locução começou a organizar; não há artigo feminino para se fundir com a preposição a."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue a grafia: I. “Entregou o documento a uma candidata.” II. “O servidor informou a ela o resultado.” III. “O técnico voltou à revisar a planilha.” IV. “Os colegas se encontraram frente a frente.” Qual sequência V/F é correta?",
      "options": [
        "V, V, F, V.",
        "V, F, V, F.",
        "F, V, F, V.",
        "V, V, V, F."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: a uma, a ela e frente a frente não têm crase; à revisar está errada.",
        "Incorreta: II é correta com ela sem artigo; III é incorreta diante de infinitivo.",
        "Incorreta: I está correta diante de indefinido uma.",
        "Incorreta: III é incorreta e IV é uma construção fixa sem crase."
      ],
      "explanation": "I usa preposição e artigo indefinido; II contém pronome pessoal sem artigo; III põe crase antes de verbo, erro; IV é expressão repetida sem artigo feminino.",
      "trap": "A palavra uma feminina não torna obrigatória a fusão com artigo definido a.",
      "examTip": "Separe casos de infinitivo, indefinido, pronome pessoal e expressão repetida.",
      "newExample": "“Enviei a carta a ela” não admite artigo; “frente a frente” mantém preposição sem crase.",
      "challenge": "Justifique a ausência de crase em “entreguei a ela” e em “cara a cara”.",
      "id": "Q-POR-18-003-03",
      "moduleId": "POR-18",
      "subtopicId": "POR-18-003",
      "topic": "Casos proibidos e situações sem artigo",
      "concept": "Não ocorre crase antes de verbo, em geral antes de artigo indefinido e de pronomes pessoais, nem quando não existe artigo feminino.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-18-003-03",
    "optionComments": [
      "Correta. A uma contém preposição e artigo indefinido; a ela não recebe artigo; à revisar é incorreto antes de infinitivo; frente a frente não tem crase. V, V, F, V.",
      "Incorreta. II é verdadeira porque ela é pronome pessoal sem artigo nesse emprego; III é falsa porque revisar é infinitivo e não admite a fusão indicada.",
      "Incorreta. I é verdadeira: a preposição a antecede o artigo indefinido uma, sem fusão com artigo definido feminino; a sequência erra ao negar essa grafia.",
      "Incorreta. III é falsa pela ausência de artigo antes de revisar; IV é verdadeira porque frente a frente é expressão repetida sem acento grave."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. Antes de verbo no infinitivo, não se emprega crase em construções como “passou a estudar”. II. Em “escreveu a ela”, há crase porque ela é feminino. III. “Referiu-se àquela norma” é possível, pois a preposição a se combina ao demonstrativo aquela. Assinale a opção correta.",
      "options": [
        "Apenas I.",
        "Apenas I e III.",
        "Apenas II e III.",
        "I, II e III."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: III também está correta com àquela.",
        "Correta: I e III descrevem mecanismos distintos; II erra ao atribuir artigo a ela.",
        "Incorreta: II é falsa diante de pronome pessoal, e I é verdadeira.",
        "Incorreta: II é falsa; a feminilidade de ela não cria artigo feminino."
      ],
      "explanation": "I aplica a ausência de artigo diante de infinitivo. II é falsa: pronomes pessoais não recebem artigo feminino nesse uso. III mostra crase com demonstrativo aquela.",
      "trap": "Confundir a proibição diante de pronomes pessoais com a crase em demonstrativos iniciados por a.",
      "examTip": "Agrupe os pronomes por classe: ela ≠ aquela quanto ao mecanismo da fusão.",
      "newExample": "“Referiu-se àquela servidora” contrai a preposição com o demonstrativo; “referiu-se a ela” não.",
      "challenge": "Compare “entregou a esta equipe” e “entregou àquela equipe” quanto ao demonstrativo.",
      "id": "Q-POR-18-003-04",
      "moduleId": "POR-18",
      "subtopicId": "POR-18-003",
      "topic": "Casos proibidos e situações sem artigo",
      "concept": "Não ocorre crase antes de verbo, em geral antes de artigo indefinido e de pronomes pessoais, nem quando não existe artigo feminino.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-18-003-04",
    "optionComments": [
      "Incorreta. I é verdadeira porque estudar é infinitivo, mas III também é verdadeira: a preposição a pode fundir-se com a inicial do demonstrativo aquela.",
      "Correta. Passou a estudar não admite crase; a ela contém somente preposição antes do pronome pessoal; referiu-se àquela combina preposição e demonstrativo. I e III são verdadeiras.",
      "Incorreta. II é falsa: o gênero feminino do pronome ela não produz artigo nesse contexto; I é verdadeira pela ausência de artigo diante do infinitivo.",
      "Incorreta. II impede aceitar o conjunto: escreveu a ela não contém artigo feminino, portanto a preposição exigida pelo verbo permanece sem acento grave."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Assinale a frase com indicação de horário determinada corretamente acentuada.",
      "options": [
        "A sessão começará as 14 horas.",
        "A sessão começará às 14 horas.",
        "A sessão durará às duas horas.",
        "A sessão começará à 14 horas."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: com preposição a indicando instante e artigo plural as, escreve-se às 14 horas.",
        "Correta: preposição a + artigo as diante de hora determinada resulta em às.",
        "Incorreta: duas horas indica duração como objeto do verbo durar, sem preposição a exigida.",
        "Incorreta: hora expressa no plural exige às, não à."
      ],
      "explanation": "A indicação de instante “começará às 14 horas” envolve preposição a e artigo as. Na duração “durará duas horas”, a preposição não é exigida.",
      "trap": "Uma questão pode confundir o instante de início com o tempo de duração.",
      "examTip": "Determine se a expressão informa “a que horas?” ou “por quanto tempo?”.",
      "newExample": "“O evento começará às 9 horas” indica horário determinado; “durou nove horas” indica duração.",
      "challenge": "Compare as preposições em “iniciou às dez” e “durou dez horas”.",
      "id": "Q-POR-18-005-02",
      "moduleId": "POR-18",
      "subtopicId": "POR-18-005",
      "topic": "Crase em topônimos, horas e reescritas",
      "concept": "Topônimos podem ou não receber artigo; horas determinadas com preposição a costumam exigir crase; intervalos devem manter paralelismo de “de... a...” ou “das... às...”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-18-005-02",
    "optionComments": [
      "Incorreta. Na indicação de instante determinado, a preposição a combina-se com o artigo plural as de horas; escrever as 14 horas omite o acento grave.",
      "Correta. Às 14 horas indica horário determinado e contém a fusão da preposição a com o artigo as, exigindo a grafia com acento grave.",
      "Incorreta. Durar indica extensão temporal e recebe duas horas sem a preposição a; às duas horas indicaria horário, não a duração pedida nessa oração.",
      "Incorreta. O artigo referente a 14 horas é plural as; sua fusão com a preposição a exige às, e não a forma singular à."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe topônimo e forma usual: 1. ir ___ Bahia (voltar da Bahia); 2. ir ___ Natal (voltar de Natal); 3. ir ___ Paraíba (voltar da Paraíba). Qual sequência é correta?",
      "options": [
        "a — à — a",
        "à — à — à",
        "à — a — à",
        "a — a — à"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: troca o comportamento dos artigos dos três topônimos.",
        "Incorreta: Natal em contexto neutro não recebe artigo; não há crase.",
        "Correta: Bahia e Paraíba admitem artigo a; Natal geralmente ocorre sem artigo nesse contexto.",
        "Incorreta: Bahia admite artigo feminino, produzindo à com a preposição de destino."
      ],
      "explanation": "Em contextos neutros, vai-se à Bahia e à Paraíba (volta-se da), mas vai-se a Natal (volta-se de). O comportamento do artigo define a crase.",
      "trap": "A palavra cidade pode ser feminina sem que o nome da cidade receba artigo.",
      "examTip": "Use o teste “volto de/da” para cada nome de lugar individualmente.",
      "newExample": "“Viajei à Bahia”, “viajei a Natal”, “viajei à Paraíba” ilustram uso habitual dos topônimos.",
      "challenge": "Explique por que “viajar à Bahia” e “viajar a Natal” não exigem a mesma grafia.",
      "id": "Q-POR-18-005-03",
      "moduleId": "POR-18",
      "subtopicId": "POR-18-005",
      "topic": "Crase em topônimos, horas e reescritas",
      "concept": "Topônimos podem ou não receber artigo; horas determinadas com preposição a costumam exigir crase; intervalos devem manter paralelismo de “de... a...” ou “das... às...”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-18-005-03",
    "optionComments": [
      "Incorreta. Bahia admite artigo feminino, portanto à Bahia; Natal não o admite no contexto neutro, portanto a Natal; Paraíba admite artigo, exigindo à Paraíba.",
      "Incorreta. Natal, no emprego neutro apresentado, não recebe artigo feminino: volta-se de Natal, não da. A crase na segunda lacuna está inadequada.",
      "Correta. Voltar da Bahia e da Paraíba revela artigo feminino; voltar de Natal revela ausência de artigo. Com ir a, as formas são à, a, à.",
      "Incorreta. A primeira lacuna exige à porque Bahia admite artigo feminino no contexto indicado; as formas a Natal e à Paraíba estão adequadas."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Em “Os fiscais conferiram as salas, portanto a aplicação começou”, qual a relação sinalizada por “portanto”?",
      "options": [
        "Adição: inclui um segundo fato sem conexão argumentativa.",
        "Conclusão: a segunda oração apresenta desfecho argumentativo.",
        "Alternância: oferece duas opções mutuamente excludentes.",
        "Explicação: apresenta a causa de uma ordem anterior."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: portanto assinala conclusão derivada do fato anterior, não simples acréscimo.",
        "Correta: portanto é conjunção coordenativa conclusiva no período apresentado.",
        "Incorreta: não há estrutura alternativa como “ou...ou”, mas uma conclusão.",
        "Incorreta: o segundo segmento constitui consequência inferida, e não justificativa de imperativo anterior."
      ],
      "explanation": "O conectivo “portanto” estabelece conclusão: a conferência das salas fundamenta o início da aplicação.",
      "concept": "Orações coordenadas conservam autonomia sintática relativa; a ligação pode ocorrer sem conjunção (assindética) ou com conjunção (sindética). O conectivo sinaliza relação discursiva.",
      "trap": "Confundir uma conclusão com a causa que a sustenta altera o sentido do conectivo.",
      "examTip": "Substitua “portanto” por “logo” e verifique se o nexo se mantém.",
      "newExample": "“A inscrição foi homologada; assim, o candidato poderá participar” explicita conclusão.",
      "challenge": "Troque assim por um conectivo aditivo e identifique qual inferência deixaria de estar explicitada.",
      "id": "Q-POR-19-001-02",
      "moduleId": "POR-19",
      "subtopicId": "POR-19-001",
      "topic": "Orações coordenadas sindéticas e assindéticas",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-19-001-02",
    "optionComments": [
      "Incorreta. Embora haja duas informações, portanto não apenas acrescenta um fato: estabelece relação inferencial entre a conferência e o início da aplicação.",
      "Correta. Portanto introduz uma conclusão decorrente da conferência das salas; o segundo fato é apresentado como desfecho argumentativo apoiado pelo primeiro.",
      "Incorreta. Alternância pressupõe opções, normalmente introduzidas por ou; portanto não oferece escolhas, mas conecta uma premissa ao resultado inferido.",
      "Incorreta. A oração introduzida por portanto apresenta resultado ou conclusão, não justificativa de uma ordem anterior; não há ordem no enunciado."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Classifique como V ou F: I. “O acesso abriu, os usuários entraram” tem coordenação assindética. II. “A fila aumentou, porém o atendimento prosseguiu” exprime oposição. III. “Estude, pois há prova amanhã” apresenta justificativa. IV. Em “Envie o documento ou aguarde”, “ou” indica conclusão.",
      "options": [
        "V, V, V, F.",
        "V, F, V, F.",
        "F, V, V, F.",
        "V, V, F, V."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I é assindética; II adversativa; III explicativa; IV é alternativa, não conclusiva.",
        "Incorreta: porém indica precisamente oposição, tornando II verdadeira.",
        "Incorreta: a justaposição sem conjunção em I caracteriza coordenação assindética.",
        "Incorreta: pois justifica a orientação, e “ou” não converte opções em conclusão."
      ],
      "explanation": "Oração assindética dispensa conjunção; porém marca adversidade; pois justifica a ordem; ou estabelece alternativa.",
      "concept": "Orações coordenadas conservam autonomia sintática relativa; a ligação pode ocorrer sem conjunção (assindética) ou com conjunção (sindética). O conectivo sinaliza relação discursiva.",
      "trap": "O item IV tenta atribuir valor conclusivo a um conectivo nitidamente alternativo.",
      "examTip": "Julgue cada trecho pela função discursiva, não pela pontuação isolada.",
      "newExample": "“O alarme tocou; todos saíram” é assindética; “saíram porque havia risco” introduz causa.",
      "challenge": "Classifique as relações em “Pedi silêncio, pois havia leitura; mas alguém falou”.",
      "id": "Q-POR-19-001-03",
      "moduleId": "POR-19",
      "subtopicId": "POR-19-001",
      "topic": "Orações coordenadas sindéticas e assindéticas",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-19-001-03",
    "optionComments": [
      "Correta. I apresenta coordenação sem conjunção; porém exprime contraste; pois justifica a ordem; ou indica alternativa, não conclusão. A sequência é V, V, V, F.",
      "Incorreta. II é verdadeira: porém estabelece contraste entre o aumento da fila e a continuidade do atendimento, caracterizando coordenação adversativa.",
      "Incorreta. I é verdadeira porque as duas orações são coordenadas sem conectivo expresso; a vírgula marca a sequência assindética, não uma conjunção.",
      "Incorreta. III é verdadeira porque pois justifica o imperativo estude; IV é falsa porque ou introduz alternativa entre enviar e aguardar, não conclusão."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Assinale a alternativa cuja classificação da oração coordenada introduzida pelo conectivo está INCORRETA.",
      "options": [
        "“O prazo venceu, mas o setor manteve o plantão” — adversativa.",
        "“O relatório está pronto, logo pode ser enviado” — conclusiva.",
        "“Ou revisamos os dados, ou adiaremos o envio” — alternativa.",
        "“Concluímos a análise, porém faltam assinaturas” — explicativa."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta como resposta: mas realmente introduz coordenada adversativa.",
        "Incorreta como resposta: logo assinala conclusão ou consequência argumentativa.",
        "Incorreta como resposta: a correlação ou...ou exprime alternância.",
        "Correta como resposta EXCETO: porém é adversativo, e não explicativo, pois contrapõe conclusão e pendência."
      ],
      "explanation": "A coordenação introduzida por “porém” é adversativa: a pendência contrasta com a conclusão da análise.",
      "concept": "Orações coordenadas conservam autonomia sintática relativa; a ligação pode ocorrer sem conjunção (assindética) ou com conjunção (sindética). O conectivo sinaliza relação discursiva.",
      "trap": "O comando EXCETO exige localizar um único rótulo falso entre classificações verdadeiras.",
      "examTip": "Troque “porém” por “mas” para reconhecer o sentido opositivo.",
      "newExample": "“Ela tentou novamente, entretanto o portal persistiu fora do ar” traz oposição.",
      "challenge": "Justifique por que porém não é explicativo em “Tentei, porém falhei”.",
      "id": "Q-POR-19-001-04",
      "moduleId": "POR-19",
      "subtopicId": "POR-19-001",
      "topic": "Orações coordenadas sindéticas e assindéticas",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-19-001-04",
    "optionComments": [
      "Incorreta. Mas introduz contraste entre o vencimento do prazo e a manutenção do plantão, caracterizando oração coordenada sindética adversativa.",
      "Incorreta. Logo introduz conclusão inferida da condição de o relatório estar pronto; a classificação como coordenada sindética conclusiva está adequada.",
      "Incorreta. A repetição de ou introduz opções alternativas entre revisão e adiamento; a classificação expressa corretamente o vínculo entre as orações.",
      "Correta. É a classificação incorreta: porém contrapõe a conclusão da análise à falta de assinaturas; a oração é adversativa, e não explicativa."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual alternativa contém uma oração adjetiva explicativa claramente isolada por vírgulas?",
      "options": [
        "Os relatórios que estavam incompletos voltaram para revisão.",
        "A comissão confirmou que a seleção terminou.",
        "Os técnicos que participaram receberam o aviso.",
        "A diretora, que coordena o projeto, assinou a ata."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: a relativa sem vírgulas restringe o conjunto de relatórios.",
        "Incorreta: “que a seleção terminou” é completiva do verbo confirmar, não oração relativa explicativa.",
        "Incorreta: “que participaram” restringe quais técnicos receberam o aviso.",
        "Correta: “que coordena o projeto” é relativa explicativa isolada por vírgulas."
      ],
      "explanation": "A relativa explicativa acrescenta um dado sobre o antecedente já identificado e é isolada por vírgulas: “A diretora, que coordena o projeto, assinou a ata”. Nas demais frases, há relativas restritivas ou subordinada substantiva.",
      "concept": "Orações subordinadas adjetivas caracterizam um antecedente e costumam ser iniciadas por pronome relativo. A restritiva delimita o conjunto; a explicativa acrescenta informação acessória.",
      "trap": "A simples presença de “que” é insuficiente para classificar uma subordinada como adjetiva.",
      "examTip": "Confirme o antecedente de que e a presença de intercalação explicativa.",
      "newExample": "“A professora, que coordena o projeto, chegou cedo” traz informação explicativa.",
      "challenge": "Remova as vírgulas e diga por que a leitura pode passar a selecionar apenas uma professora.",
      "id": "Q-POR-19-003-02",
      "moduleId": "POR-19",
      "subtopicId": "POR-19-003",
      "topic": "Subordinadas adjetivas restritivas e explicativas",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-19-003-02",
    "optionComments": [
      "Incorreta. Que estavam incompletos seleciona somente os relatórios com essa característica e não está isolada por vírgulas; trata-se de relativa restritiva.",
      "Incorreta. Que a seleção terminou completa o sentido de confirmou, funcionando como subordinada substantiva objetiva direta, sem caracterizar antecedente nominal.",
      "Incorreta. Que participaram delimita o grupo de técnicos que recebeu o aviso; a ausência de vírgulas corresponde à leitura restritiva, não explicativa.",
      "Correta. Que coordena o projeto acrescenta informação sobre a diretora já identificada e está delimitada por vírgulas; é oração subordinada adjetiva explicativa."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Que relação a oração inicial estabelece em “Se houver inscrições suficientes, a turma será aberta”?",
      "options": [
        "Concessão, pois um obstáculo não impede o efeito.",
        "Condição, pois a abertura depende de hipótese expressa.",
        "Consequência, pois indica resultado de intensidade.",
        "Finalidade, pois descreve objetivo pretendido."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: a abertura depende de uma hipótese, não ocorre apesar de um obstáculo.",
        "Correta: “se houver inscrições suficientes” estabelece condição para abertura.",
        "Incorreta: a oração não emprega estrutura consecutiva como “tão...que”.",
        "Incorreta: não equivale a “para que” e sim a “caso”."
      ],
      "explanation": "O conectivo “se” introduz uma condição hipotética para a abertura da turma.",
      "concept": "A oração adverbial expressa circunstância ou relação lógica em torno da oração principal: condição, causa, tempo, finalidade, concessão, consequência etc.",
      "trap": "A possibilidade futura não basta para classificar a oração como finalidade.",
      "examTip": "Substitua “se” por “caso” e compare a preservação de sentido.",
      "newExample": "“Caso o sistema funcione, os relatórios serão enviados” contém condição.",
      "challenge": "Diferencie a hipótese em “se abrir” da certeza temporal em “quando abrir”.",
      "id": "Q-POR-19-004-02",
      "moduleId": "POR-19",
      "subtopicId": "POR-19-004",
      "topic": "Subordinadas adverbiais e valores semânticos",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-19-004-02",
    "optionComments": [
      "Incorreta. Concessão indica circunstância contrária à expectativa que não impede o efeito; se houver inscrições suficientes não apresenta obstáculo superado, mas requisito hipotético.",
      "Correta. Se introduz uma condição: a abertura da turma é apresentada como dependente de inscrições suficientes, sem afirmar que esse requisito já foi satisfeito.",
      "Incorreta. A oração inicial não exprime resultado de intensidade; ela estabelece a hipótese necessária para o acontecimento futuro apresentado na oração principal.",
      "Incorreta. Finalidade indica objetivo pretendido, geralmente com para que; a existência de inscrições suficientes não é finalidade da abertura, mas condição para realizá-la."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual desenvolvimento preserva a relação final em “A equipe se reuniu para conferir os cadastros”?",
      "options": [
        "A equipe se reuniu, embora conferisse os cadastros.",
        "A equipe se reuniu porque conferiu os cadastros.",
        "A equipe se reuniu para que os cadastros fossem conferidos.",
        "A equipe se reuniu quando os cadastros foram conferidos."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: embora troca finalidade por concessão.",
        "Incorreta: porque dá uma causa já efetivada, e não o objetivo da reunião.",
        "Correta: para que mantém a finalidade de conferir os cadastros.",
        "Incorreta: quando transforma a finalidade em indicação temporal."
      ],
      "explanation": "A locução reduzida “para conferir” tem valor final; sua forma desenvolvida pode empregar “para que” e um verbo finito adequado.",
      "concept": "Orações reduzidas apresentam verbo em infinitivo, gerúndio ou particípio sem a conjunção subordinativa típica da desenvolvida; a expansão precisa conservar a relação expressa.",
      "trap": "Trocar o conectivo altera a relação lógica mesmo quando as palavras de conteúdo permanecem.",
      "examTip": "Compare a pergunta “Com que objetivo a equipe se reuniu?” antes e depois da transformação.",
      "newExample": "“Treinou para melhorar o desempenho” pode virar “Treinou para que o desempenho melhorasse”.",
      "challenge": "Justifique por que “treinou porque melhorou” inverte finalidade e causa.",
      "id": "Q-POR-19-005-02",
      "moduleId": "POR-19",
      "subtopicId": "POR-19-005",
      "topic": "Orações reduzidas, desenvolvidas e reescritas",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-19-005-02",
    "optionComments": [
      "Incorreta. Embora introduz concessão, transformando a conferência em circunstância contrastante; o original apresenta conferência como objetivo da reunião, e não ressalva.",
      "Incorreta. Porque introduz causa e apresenta a conferência como motivo ocorrido; para conferir exprime objetivo pretendido, relação que a reescrita não conserva.",
      "Correta. Para que introduz oração final desenvolvida, com verbo finito no subjuntivo; fossem conferidos mantém a conferência como objetivo da reunião.",
      "Incorreta. Quando marca localização temporal da reunião em relação à conferência; não conserva a finalidade expressa por para conferir no período original."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Todas as reescritas preservam a relação semântica principal dos trechos, EXCETO:",
      "options": [
        "“Ao receber a mensagem, respondeu” → “Quando recebeu a mensagem, respondeu”.",
        "“Embora cansada, participou” → “Apesar de estar cansada, participou”.",
        "“Para obter aprovação, estudou” → “Como obteve aprovação, estudou”.",
        "“Concluída a conferência, iniciou-se a distribuição” → “Depois que a conferência foi concluída, iniciou-se a distribuição”."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta como EXCETO: a leitura temporal é preservada.",
        "Incorreta como EXCETO: ambas as construções exprimem concessão.",
        "Correta como EXCETO: objetivo de estudar transforma-se em causa já realizada; a relação é alterada.",
        "Incorreta como EXCETO: a anterioridade da conferência é mantida."
      ],
      "explanation": "A terceira reescrita transforma a oração de finalidade “para obter” em causa “como obteve”, mudando a orientação temporal e lógica.",
      "concept": "Orações reduzidas apresentam verbo em infinitivo, gerúndio ou particípio sem a conjunção subordinativa típica da desenvolvida; a expansão precisa conservar a relação expressa.",
      "trap": "Repetir as mesmas palavras de conteúdo não garante preservação do sentido entre orações.",
      "examTip": "Reescreva cada caso respondendo “quando?”, “apesar de quê?” e “para quê?”.",
      "newExample": "“Para concluir a auditoria, reuniu documentos” não equivale a “Como concluiu a auditoria...”.",
      "challenge": "Reescreva “Apesar de alertada, insistiu” mantendo concessão sem usar oração reduzida.",
      "id": "Q-POR-19-005-04",
      "moduleId": "POR-19",
      "subtopicId": "POR-19-005",
      "topic": "Orações reduzidas, desenvolvidas e reescritas",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-19-005-04",
    "optionComments": [
      "Incorreta. Ao receber é oração reduzida temporal; quando recebeu desenvolve a mesma relação de tempo, preservando a sequência entre recebimento e resposta.",
      "Incorreta. Embora cansada expressa concessão; apesar de estar cansada conserva a circunstância que poderia impedir a participação, mas não a impediu.",
      "Correta. É a exceção: para obter aprovação exprime finalidade futura do estudo; como obteve aprovação transforma o objetivo em causa já realizada, alterando a relação lógica.",
      "Incorreta. Concluída a conferência estabelece anterioridade temporal; depois que a conferência foi concluída desenvolve a mesma sequência antes do início da distribuição."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-04-002-02",
      "moduleId": "POR-04",
      "subtopicId": "POR-04-002",
      "topic": "Referência, anáfora, catáfora e elipse",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe os fenômenos aos trechos. I: 1. anáfora; 2. catáfora; 3. elipse. II: ( ) “O parecer chegou. Ele será examinado.” ( ) “Isto importa: cumprir o prazo.” ( ) “Ana revisou a minuta; Bia, os anexos.”",
      "options": [
        "3 – 2 – 1",
        "2 – 1 – 3",
        "1 – 3 – 2",
        "1 – 2 – 3"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: a primeira frase tem pronome anafórico, não elipse.",
        "Incorreta: “ele” retoma e não anuncia “parecer”.",
        "Incorreta: a segunda frase antecipa “cumprir o prazo”; não omite verbo.",
        "Correta: retomada pronominal, antecipação e verbo “revisou” elíptico, nessa ordem."
      ],
      "explanation": "“Ele” retoma “parecer”; “isto” antecipa oração explicativa; no terceiro exemplo, recupera-se “revisou” após “Bia”.",
      "concept": "Anáfora retoma referente já apresentado; catáfora antecipa elemento que será esclarecido; elipse omite termo recuperável pelo contexto.",
      "trap": "Tratar elipse como sinônimo de qualquer referência pronominal.",
      "examTip": "Na associação, resolva cada par por seu conceito: “Ele” retoma referente prévio; “isto” anuncia informação; a elipse permite recuperar “revisou”.",
      "newExample": "“O ofício chegou. Ele será lido; eis o problema: falta assinatura; Júlia revisou, Marta, imprimiu.”",
      "challenge": "Que informação a vírgula permite recuperar no exemplo de elipse?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-04-002-02",
    "optionComments": [
      "Incorreta. Ele retoma o parecer anteriormente mencionado, caracterizando anáfora, não elipse; revisou está omitido após Bia e é recuperável, caracterizando elipse por zeugma.",
      "Incorreta. Ele remete a antecedente já expresso, não a conteúdo posterior; isto antecipa cumprir o prazo, portanto exerce função catafórica, não anafórica.",
      "Incorreta. A primeira classificação está correta, mas isto aparece antes do conteúdo anunciado; na terceira frase, revisou é omitido e recuperado do trecho anterior.",
      "Correta. Ele retoma parecer por anáfora; isto anuncia cumprir o prazo por catáfora; após Bia omite-se revisou, recuperável por elipse do termo já expresso."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT097_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut097(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-097 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-097 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-097 contém IDs órfãos');return result;}
