// AUT-009: originais imutáveis e revisão exclusiva de comentários/fundamento.
const records = [
  {
    "expected": {
      "id": "Q-POR-01-001-03",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-001",
      "topic": "Tema, assunto e ideia central",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Texto: “O município ampliou os pontos de coleta seletiva. A adesão ainda é desigual entre bairros, por isso a prefeitura planeja campanhas de orientação.” Todas as sínteses preservam a ideia central, EXCETO:",
      "options": [
        "A ampliação de pontos é acompanhada da necessidade de estimular a participação.",
        "A coleta seletiva avançou na oferta de pontos, mas há desigualdade de adesão.",
        "A prefeitura pretende orientar a população diante da adesão desigual.",
        "A ampliação eliminou diferenças de participação entre os bairros."
      ],
      "answer": 3,
      "optionComments": [
        "Correta como síntese: reúne avanço e necessidade de orientação.",
        "Correta como síntese: reconhece as duas informações principais.",
        "Correta como síntese: respeita a intenção futura das campanhas.",
        "Incorreta, como pede EXCETO: contradiz a adesão desigual."
      ],
      "explanation": "A última opção nega o dado que fundamenta a campanha.",
      "concept": "Síntese fiel da ideia central",
      "trap": "Converter um avanço parcial em conclusão absoluta.",
      "examTip": "Observe palavras como “eliminou” diante de ressalvas explícitas.",
      "newExample": "A escola abriu novas turmas; a procura permanece maior que as vagas.",
      "challenge": "Redija uma síntese que não afirme que todas as demandas foram atendidas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-001-03",
    "optionComments": [
      "Incorreta como resposta ao EXCETO. A síntese preserva a ampliação dos pontos e a necessidade de orientar a população, sem eliminar a desigualdade relatada.",
      "Incorreta como resposta ao EXCETO. A oposição entre avanço na oferta e adesão desigual corresponde ao contraste central do trecho.",
      "Incorreta como resposta ao EXCETO. A intenção de orientar a população decorre da campanha planejada, motivada pela adesão desigual; a afirmação é compatível com o texto.",
      "Correta como resposta ao EXCETO. A afirmação de que as diferenças foram eliminadas contradiz diretamente a informação de que a adesão continua desigual entre bairros."
    ],
    "explanation": "O comando EXCETO pede a síntese incompatível. A ideia central combina ampliação da infraestrutura, participação desigual e necessidade de orientação. A alternativa D transforma um problema persistente em problema resolvido, invertendo a relação causal que fundamenta a campanha.",
    "notaEditorial": "Revisão de interpretação ancorada no texto original; comando e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-002-02",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-002",
      "topic": "Informações explícitas e localização textual",
      "type": "vf",
      "difficulty": "media",
      "stem": "Texto: “Em agosto, duas unidades iniciaram atendimento noturno. A terceira unidade fará teste em setembro.” Marque V/F: I. Duas unidades iniciaram atendimento noturno em agosto. II. As três iniciaram em agosto. III. A terceira fará teste em setembro.",
      "options": [
        "V – F – V",
        "V – V – F",
        "F – F – V",
        "F – V – V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I e III são literais; II antecipa o teste da terceira unidade.",
        "Incorreta: II generaliza e III nega o que consta.",
        "Incorreta: I é explícita no primeiro período.",
        "Incorreta: I não é falsa e II não é verdadeira."
      ],
      "explanation": "A sequência preserva quantidades e datas distintas para os dois grupos.",
      "concept": "Leitura de informações explícitas",
      "trap": "Agrupar acontecimentos em datas diferentes.",
      "examTip": "Controle sujeito, número e marcador temporal em cada afirmação.",
      "newExample": "Três postos abriram em maio; outro abrirá em junho.",
      "challenge": "Reescreva II de modo que se torne verdadeira.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-002-02",
    "optionComments": [
      "Correta. I reproduz o início de duas unidades em agosto; II é falsa porque a terceira ainda fará teste em setembro; III reproduz essa previsão. A sequência é V–F–V.",
      "Incorreta. I está corretamente marcada como verdadeira, mas II generaliza o início a três unidades e III nega a previsão explicitada no segundo período.",
      "Incorreta. II e III estão bem classificadas, porém I é verdadeira: o primeiro período afirma literalmente o atendimento noturno de duas unidades em agosto.",
      "Incorreta. III está correta, mas I não é falsa e II não é verdadeira. A distinção temporal entre as duas primeiras unidades e a terceira impede a generalização."
    ],
    "explanation": "A compreensão literal exige preservar número de unidades e referência temporal. Duas iniciaram em agosto, enquanto a terceira fará teste em setembro. A sequência I verdadeira, II falsa, III verdadeira decorre diretamente dos dois períodos, sem inferência externa.",
    "notaEditorial": "Revisão de interpretação ancorada no texto original; comando e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-002-03",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-002",
      "topic": "Informações explícitas e localização textual",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um aviso diz: “A partir de 12 de abril, a sala de estudos funcionará de segunda a sábado, das 8h às 18h. Aos domingos, permanecerá fechada.” Qual informação pode ser afirmada sem extrapolação?",
      "options": [
        "A sala já funcionava aos sábados desde janeiro.",
        "A sala ficará aberta todos os dias da semana após 12 de abril.",
        "A partir de 12 de abril, haverá atendimento aos sábados até as 18h.",
        "O encerramento aos domingos foi motivado por falta de funcionários."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: o texto não informa o funcionamento de janeiro.",
        "Incorreta: domingos estão expressamente excluídos.",
        "Correta: dia e horário decorrem diretamente do aviso.",
        "Incorreta: nenhuma causa do fechamento foi informada."
      ],
      "explanation": "A única opção respeita simultaneamente data, horário e exclusão de domingo.",
      "concept": "Precisão da informação explícita",
      "trap": "Acrescentar causa não declarada.",
      "examTip": "Não preencha lacunas informativas com hipóteses plausíveis.",
      "newExample": "O curso ocorrerá às terças de março; nada informa sobre abril.",
      "challenge": "Qual dado adicional seria necessário para afirmar que a sala sempre abriu aos sábados?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-002-03",
    "optionComments": [
      "Incorreta. A data de início da nova programação não informa qual era o horário em janeiro. A afirmação sobre funcionamento passado extrapola a informação fornecida.",
      "Incorreta. O aviso delimita segunda a sábado e exclui domingos expressamente; afirmar funcionamento diário contradiz essa restrição.",
      "Correta. Sábado pertence ao intervalo de dias indicado, e o encerramento às 18h consta do horário válido a partir de 12 de abril.",
      "Incorreta. O aviso informa o fechamento aos domingos, mas não apresenta sua motivação. A falta de funcionários é uma hipótese não sustentada."
    ],
    "explanation": "Na interpretação literal, uma conclusão deve decorrer das informações disponíveis. O aviso define início da vigência, dias e horário; não informa o regime anterior nem motivos administrativos. A alternativa C conserva os três parâmetros sem acrescentar fatos.",
    "notaEditorial": "Revisão de interpretação ancorada no texto original; comando e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-003-02",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-003",
      "topic": "Inferências e pressupostos autorizados",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe as expressões às informações: 1. “deixou de usar”; 2. “voltou a usar”; 3. “ainda usa”. A. Continuidade no presente. B. Uso anterior retomado. C. Uso anterior encerrado. Assinale a sequência correta para 1–2–3.",
      "options": [
        "A – B – C",
        "C – B – A",
        "B – C – A",
        "C – A – B"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 1 pressupõe cessação, não continuidade.",
        "Correta: deixou de = C; voltou a = B; ainda = A.",
        "Incorreta: 1 não expressa retomada, e 2 não expressa cessação.",
        "Incorreta: 2 não indica continuidade simples, mas retomada."
      ],
      "explanation": "As expressões acionam pressupostos distintos de cessação, retomada e continuidade.",
      "concept": "Marcadores de pressuposição",
      "trap": "Tratar “ainda” e “voltou” como sinônimos.",
      "examTip": "Leia o significado que a expressão toma como dado, não só o evento principal.",
      "newExample": "A secretaria ainda utiliza formulários físicos.",
      "challenge": "Qual informação implícita está embutida em “parou de receber”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-003-02",
    "optionComments": [
      "Incorreta. A expressão 'deixou de usar' indica cessação de uso anterior, não continuidade; 'ainda usa' sinaliza persistência, não encerramento.",
      "Correta. 'Deixou de usar' pressupõe uso anterior cessado (C); 'voltou a usar' indica retomada (B); 'ainda usa' expressa continuidade (A).",
      "Incorreta. A retomada é marcada por 'voltou a', e a cessação por 'deixou de'; a alternativa troca essas duas relações e acerta apenas a continuidade.",
      "Incorreta. Acerta a cessação em 1, mas atribui continuidade simples à retomada em 2 e retomada à continuidade em 3, invertendo as últimas relações."
    ],
    "explanation": "Expressões aspectuais permitem recuperar informação implícita sobre fases de uma ação. 'Deixar de' marca interrupção, 'voltar a' pressupõe realização anterior seguida de retomada, e 'ainda' marca persistência em relação a um momento anterior. A associação correta é C–B–A.",
    "notaEditorial": "Revisão de interpretação ancorada no texto original; comando e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-004-01",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-004",
      "topic": "Fato, opinião, tese e argumentos",
      "type": "ce",
      "difficulty": "media",
      "stem": "Na frase “A biblioteca recebeu 350 visitantes na terça-feira, número que considero excelente”, a quantidade mencionada constitui um dado verificável e “excelente” expressa avaliação.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: quantidade verificável e adjetivo avaliativo desempenham funções distintas.",
        "Incorreta: o juízo “excelente” não é mera contagem."
      ],
      "explanation": "O período combina informação passível de conferência com apreciação do enunciador.",
      "concept": "Fato e opinião",
      "trap": "Tomar todo enunciado com número como inteiramente objetivo.",
      "examTip": "Separe a informação mensurável da avaliação que a acompanha.",
      "newExample": "O evento teve 80 participantes, adesão considerada insuficiente pela organização.",
      "challenge": "Qual critério seria necessário para justificar “excelente”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-004-01",
    "optionComments": [
      "Correta. A quantidade de visitantes é uma informação suscetível de conferência em registros; 'considero excelente' explicita a avaliação subjetiva do enunciador.",
      "Incorreta. O fato de um número ser verificável não torna objetiva toda a frase. O verbo 'considero' e o adjetivo 'excelente' introduzem uma apreciação, não uma contagem."
    ],
    "explanation": "Um enunciado pode combinar dado factual verificável com julgamento de valor. O número 350 é uma alegação que pode ser confrontada com registros de frequência; 'excelente' qualifica o resultado segundo o critério do falante. Verificável não significa necessariamente já comprovado.",
    "notaEditorial": "Revisão de interpretação ancorada no texto original; comando e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-004-02",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-004",
      "topic": "Fato, opinião, tese e argumentos",
      "type": "vfseq",
      "difficulty": "media",
      "stem": "Analise: I. “O edital foi publicado na segunda-feira” é afirmação verificável. II. “O edital é muito confuso” contém avaliação. III. “É necessário simplificar o edital” exprime posicionamento defendível. A sequência correta é:",
      "options": [
        "V – V – V",
        "V – F – V",
        "F – V – V",
        "V – V – F"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I é verificável; II é avaliação; III defende uma posição.",
        "Incorreta: II tem avaliação explícita.",
        "Incorreta: I pode ser conferida documentalmente.",
        "Incorreta: III formula uma tese normativa."
      ],
      "explanation": "As três frases exercem papéis discursivos distintos.",
      "concept": "Fato, opinião e tese",
      "trap": "Confundir tese com relato neutro.",
      "examTip": "Procure marcadores avaliativos e verbos de necessidade.",
      "newExample": "O campus recebeu 400 visitantes; ampliar visitas é uma prioridade.",
      "challenge": "Qual argumento concreto poderia sustentar a terceira assertiva?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-004-02",
    "optionComments": [
      "Correta. I apresenta ocorrência passível de conferência, II atribui qualidade negativa ao edital e III defende uma ação desejável. As três classificações procedem.",
      "Incorreta. II é verdadeira porque 'muito confuso' contém julgamento avaliativo intensificado pelo advérbio; não é mera descrição neutra.",
      "Incorreta. I é verdadeira: a data da publicação pode ser examinada em registros oficiais. Não é necessário comprovar o fato para reconhecer seu caráter verificável.",
      "Incorreta. III é verdadeira porque 'é necessário' formula uma posição normativa sobre o que deveria ser feito, e não apenas relata um acontecimento."
    ],
    "explanation": "A distinção discursiva envolve verificabilidade, avaliação e posicionamento. I admite verificação documental; II expressa juízo de clareza; III apresenta uma tese sobre a necessidade de mudança. A sequência V–V–V reconhece cada função.",
    "notaEditorial": "Revisão de interpretação ancorada no texto original; comando e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-004-04",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-004",
      "topic": "Fato, opinião, tese e argumentos",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Texto: “A taxa de respostas no prazo foi de 92%. Esse resultado é satisfatório porque superou a meta de 90%.” Avalie: I. A taxa de 92% é uma afirmação verificável. II. “Satisfatório” revela juízo de valor. III. A superação da meta é apresentada como argumento para a avaliação.",
      "options": [
        "Apenas I.",
        "Apenas I e II.",
        "Apenas II e III.",
        "I, II e III."
      ],
      "answer": 3,
      "optionComments": [
        "Incompleta: II e III também procedem.",
        "Incompleta: III identifica a justificativa explícita.",
        "Incompleta: I é dado verificável.",
        "Correta: I, II e III identificam dado, avaliação e razão."
      ],
      "explanation": "O período distingue índice, apreciação e critério que a fundamenta.",
      "concept": "Relação entre evidência e avaliação",
      "trap": "Tratar justificativa como novo juízo sem dado.",
      "examTip": "Identifique a expressão “porque” e sua função argumentativa.",
      "newExample": "O setor registrou 95% de satisfação; foi elogiado por superar a meta de 90%.",
      "challenge": "Por que o mesmo índice poderia ser avaliado de forma diferente com outra meta?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-004-04",
    "optionComments": [
      "Incorreta. I procede, mas a resposta omite II e III: o adjetivo avalia o índice e a oração causal justifica a apreciação pela meta superada.",
      "Incorreta. I e II são verdadeiras, porém III também: a conjunção 'porque' explicita a razão apresentada para considerar o resultado satisfatório.",
      "Incorreta. II e III procedem, mas I não pode ser excluída. O percentual de respostas no prazo é informação mensurável, passível de conferência.",
      "Correta. O percentual é o dado, 'satisfatório' é a avaliação, e a superação da meta constitui a justificativa introduzida por 'porque'. Todas as proposições são verdadeiras."
    ],
    "explanation": "O trecho reúne uma informação quantitativa, um juízo de valor e um argumento. A meta de 90% funciona como critério de comparação com os 92%, sustentando a avaliação. A relação causal indicada por 'porque' permite reconhecer a justificativa explicitamente formulada.",
    "notaEditorial": "Revisão de interpretação ancorada no texto original; comando e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-005-01",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-005",
      "topic": "Intenção comunicativa, ponto de vista e efeitos de sentido",
      "type": "ce",
      "difficulty": "media",
      "stem": "No aviso “Apresente o comprovante no atendimento”, o uso do imperativo contribui para orientar diretamente a conduta do destinatário.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: o imperativo dirige uma instrução ao leitor.",
        "Incorreta: a forma verbal é compatível com orientação ao destinatário."
      ],
      "explanation": "O comando de apresentar documento tem função predominantemente diretiva.",
      "concept": "Intenção comunicativa e imperativo",
      "trap": "Supor que todo imperativo tem tom agressivo.",
      "examTip": "Relacione modo verbal ao contexto do aviso.",
      "newExample": "Guarde seu número de protocolo para futuras consultas.",
      "challenge": "Como a finalidade mudaria se a frase fosse uma pergunta informativa?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-005-01",
    "optionComments": [
      "Correta. 'Apresente' funciona como imperativo dirigido ao destinatário, orientando a ação de levar ou exibir o comprovante no atendimento.",
      "Incorreta. A frase não se limita a descrever um fato passado ou presente. A forma verbal dirige uma instrução prática ao leitor, característica da função diretiva."
    ],
    "explanation": "A função diretiva procura orientar o comportamento do interlocutor. No aviso, a forma 'apresente' tem valor imperativo e estabelece uma instrução relativa ao atendimento. O contexto permite distinguir esse emprego de outros usos formais da mesma forma verbal.",
    "notaEditorial": "Revisão de interpretação ancorada no texto original; comando e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-005-02",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-005",
      "topic": "Intenção comunicativa, ponto de vista e efeitos de sentido",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Complete: “Na frase ‘Talvez o serviço seja ampliado’, o termo ‘talvez’ expressa ____; já ‘certamente’, em contexto apropriado, expressa ____.”",
      "options": [
        "ordem; dúvida",
        "dúvida; maior grau de certeza",
        "fato comprovado; proibição",
        "ironia obrigatória; ausência de opinião"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: “talvez” não é ordem nem “certamente” é dúvida.",
        "Correta: são marcas de diferentes graus de comprometimento.",
        "Incorreta: modalizadores não comprovam fatos por si mesmos.",
        "Incorreta: nenhuma das palavras exige ironia."
      ],
      "explanation": "Os advérbios modalizam a força da afirmação: possibilidade versus certeza expressa.",
      "concept": "Modalização",
      "trap": "Confundir certeza linguística com verificação externa.",
      "examTip": "Observe como uma palavra muda o grau de compromisso do enunciador.",
      "newExample": "Provavelmente a comissão divulgará o calendário amanhã.",
      "challenge": "Como “possivelmente” alteraria o sentido de “O curso acontecerá”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-005-02",
    "optionComments": [
      "Incorreta. 'Talvez' indica possibilidade ou incerteza, não ordem. 'Certamente' reforça a certeza expressa, não a dúvida.",
      "Correta. 'Talvez' reduz o compromisso do enunciador com a ocorrência, enquanto 'certamente' sinaliza grau mais alto de convicção, conforme o contexto.",
      "Incorreta. 'Talvez' não comprova a ocorrência, e 'certamente' não expressa proibição. Modalizadores indicam atitude perante a proposição, não sua comprovação factual.",
      "Incorreta. Nenhum dos advérbios implica ironia obrigatória ou neutralidade. Ambos podem expressar o posicionamento do falante quanto à certeza da informação."
    ],
    "explanation": "Modalização epistêmica expressa o grau de compromisso do enunciador com a verdade de uma proposição. 'Talvez' apresenta a ampliação como possível, e 'certamente' indica convicção. A certeza linguística expressa não equivale necessariamente a prova objetiva do fato.",
    "notaEditorial": "Revisão de interpretação ancorada no texto original; comando e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-005-03",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-005",
      "topic": "Intenção comunicativa, ponto de vista e efeitos de sentido",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Texto: “Antes de comparecer, confirme se o setor estará aberto. Essa consulta evita deslocamentos desnecessários.” São efeitos de sentido ou propósitos sustentados pelo texto, EXCETO:",
      "options": [
        "Orientar o leitor a conferir o funcionamento do setor.",
        "Apresentar a consulta prévia como medida útil.",
        "Afirmar que o setor fechará definitivamente no mês seguinte.",
        "Indicar uma relação entre consulta prévia e prevenção de deslocamentos."
      ],
      "answer": 2,
      "optionComments": [
        "Correta: o imperativo promove orientação prática.",
        "Correta: “evita” atribui utilidade à consulta.",
        "Incorreta, como pede EXCETO: não há previsão de fechamento definitivo.",
        "Correta: a segunda frase fundamenta a orientação."
      ],
      "explanation": "O aviso orienta preventivamente, sem anunciar interrupção futura definitiva.",
      "concept": "Propósito e efeitos de sentido",
      "trap": "Inventar notícia a partir de advertência preventiva.",
      "examTip": "Não confunda orientação condicional com confirmação de risco.",
      "newExample": "Verifique a disponibilidade antes da visita para evitar espera.",
      "challenge": "Que expressão valoriza a ação de consultar?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-005-03",
    "optionComments": [
      "Incorreta como resposta ao EXCETO. O imperativo 'confirme' orienta explicitamente a consulta prévia sobre o funcionamento do setor.",
      "Incorreta como resposta ao EXCETO. A segunda frase apresenta a consulta como útil porque permite evitar deslocamentos desnecessários.",
      "Correta como resposta ao EXCETO. O aviso não afirma que o setor fechará definitivamente, nem estabelece prazo mensal. A alternativa acrescenta previsão sem apoio textual.",
      "Incorreta como resposta ao EXCETO. O texto estabelece justamente uma relação entre consultar antes e prevenir deslocamentos; essa é a justificativa da orientação."
    ],
    "explanation": "A leitura deve respeitar a finalidade preventiva do aviso. O imperativo orienta uma verificação anterior à visita, e a segunda frase explica sua utilidade. Não há anúncio de fechamento permanente ou previsão para o mês seguinte; somente C extrapola o trecho.",
    "notaEditorial": "Revisão de interpretação ancorada no texto original; comando e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-POR-08-001-01",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-001",
      "topic": "Sílaba tônica e classificação quanto à tonicidade",
      "type": "ce",
      "difficulty": "media",
      "stem": "Em “médico”, a sílaba tônica é a antepenúltima, razão por que a palavra é proparoxítona.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: MÉ-di-co apresenta tonicidade antepenúltima.",
        "Incorreta: não se trata de paroxítona; a força recai em “mé”, terceira sílaba contada do fim."
      ],
      "explanation": "A tonicidade antepenúltima classifica a palavra como proparoxítona.",
      "concept": "Oxítonas têm última sílaba tônica; paroxítonas, penúltima; proparoxítonas, antepenúltima. A tonicidade existe mesmo sem acento gráfico.",
      "trap": "Contar sílabas a partir do início, não do fim.",
      "examTip": "Em julgamentos C/E, avalie a proposição inteira: “Médico” tem tônica “mé”, antepenúltima sílaba; classifica-se como proparoxítona.",
      "newExample": "“Lâmpada” tem tônica “lâm” e também é proparoxítona.",
      "challenge": "Em “caderno”, qual sílaba é tônica?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-08-001-01",
    "optionComments": [
      "Correta. Na divisão mé-di-co, a primeira sílaba é a tônica e corresponde à antepenúltima contada do fim. A palavra é, portanto, proparoxítona.",
      "Incorreta. Classificar 'médico' como não proparoxítona contraria sua tonicidade: 'di' seria a penúltima e 'co' a última, mas a maior intensidade recai em 'mé'."
    ],
    "explanation": "A classificação quanto à tonicidade depende da posição da sílaba forte, contada a partir do fim da palavra. Em MÉ-di-co, mé é a antepenúltima. As proparoxítonas recebem acento gráfico, conforme a Base XI do Acordo Ortográfico.",
    "notaEditorial": "Revisão de tonicidade e acentuação; Acordo Ortográfico, Bases VIII, IX e XI, Decreto 6.583/2008 (https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm). Gabarito preservado."
  },
  {
    "expected": {
      "id": "Q-POR-08-001-02",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-001",
      "topic": "Sílaba tônica e classificação quanto à tonicidade",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe 1. oxítona; 2. paroxítona; 3. proparoxítona. ( ) papel; ( ) lápis; ( ) lâmpada; ( ) caju.",
      "options": [
        "1 – 2 – 3 – 1",
        "2 – 1 – 3 – 2",
        "1 – 3 – 2 – 1",
        "3 – 2 – 1 – 1"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: pa-PEL e ca-JU são oxítonas; LÁ-pis, paroxítona; LÂM-pa-da, proparoxítona.",
        "Incorreta: “papel” não tem tonicidade penúltima, e “lápis” não é oxítona.",
        "Incorreta: “lápis” não tem a antepenúltima sílaba forte.",
        "Incorreta: “papel” tem última sílaba forte, não antepenúltima."
      ],
      "explanation": "A ordem correta é oxítona, paroxítona, proparoxítona, oxítona.",
      "concept": "Oxítonas têm última sílaba tônica; paroxítonas, penúltima; proparoxítonas, antepenúltima. A tonicidade existe mesmo sem acento gráfico.",
      "trap": "Achar que a existência de acento gráfico determina por si só a tonicidade.",
      "examTip": "Na associação, resolva cada par por seu conceito: Papel e caju têm última sílaba tônica; lápis tem penúltima; lâmpada tem antepenúltima.",
      "newExample": "“Café” é oxítona, “fácil” é paroxítona e “música” é proparoxítona.",
      "challenge": "A presença de acento, por si, informa a classe tônica?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-08-001-02",
    "optionComments": [
      "Correta. Pa-PEL e ca-JU têm tonicidade final (1); LÁ-pis tem tonicidade penúltima (2); LÂM-pa-da tem tonicidade antepenúltima (3). A sequência é 1–2–3–1.",
      "Incorreta. Papel e caju são oxítonas, não paroxítonas. Lápis é paroxítona, não oxítona. Apenas lâmpada está corretamente classificada.",
      "Incorreta. Acerta papel e caju, mas troca as classes de lápis e lâmpada. Lápis tem duas sílabas e tonicidade penúltima, enquanto lâmpada é proparoxítona.",
      "Incorreta. Papel não é proparoxítona, pois a tonicidade é final. Lâmpada não é oxítona, pois a tonicidade recai na antepenúltima. Lápis e caju estão corretos."
    ],
    "explanation": "A classificação depende da posição tônica, não da presença de acento gráfico. Pa-PEL e ca-JU são oxítonas; LÁ-pis é paroxítona; LÂM-pa-da é proparoxítona. Contar a posição a partir do fim produz 1–2–3–1.",
    "notaEditorial": "Revisão de tonicidade e acentuação; Acordo Ortográfico, Bases VIII, IX e XI, Decreto 6.583/2008 (https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm). Gabarito preservado."
  },
  {
    "expected": {
      "id": "Q-POR-08-001-03",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-001",
      "topic": "Sílaba tônica e classificação quanto à tonicidade",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue: I. “Papel” é oxítona sem acento gráfico. II. “Mesa” é paroxítona sem acento gráfico. III. “Público” é oxítona por conter acento.",
      "options": [
        "V – V – V",
        "V – V – F",
        "F – V – F",
        "V – F – V"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: III é falsa; PÚ-bli-co tem tonicidade antepenúltima.",
        "Correta: papel é oxítona; mesa, paroxítona; público, proparoxítona.",
        "Incorreta: I é verdadeira: pa-PEL tem última sílaba tônica.",
        "Incorreta: II é verdadeira; III é falsa."
      ],
      "explanation": "Ter acento gráfico não implica ser oxítona; público é proparoxítona.",
      "concept": "Oxítonas têm última sílaba tônica; paroxítonas, penúltima; proparoxítonas, antepenúltima. A tonicidade existe mesmo sem acento gráfico.",
      "trap": "Classificar a palavra pelo fato de apresentar acento, não pelo lugar da sílaba forte.",
      "examTip": "Na sequência V/F, confira cada afirmação: Papel é oxítona sem acento; mesa é paroxítona sem acento; público é proparoxítona acentuada.",
      "newExample": "“Escola” é paroxítona sem acento e “sábado” é proparoxítona.",
      "challenge": "Por que não se deduz oxitonicidade pelo acento gráfico?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-08-001-03",
    "optionComments": [
      "Incorreta. I e II estão corretas, mas III é falsa: o acento de público indica tonicidade na antepenúltima sílaba, e não na última.",
      "Correta. Pa-PEL é oxítona sem acento gráfico, ME-sa é paroxítona sem acento, e PÚ-bli-co é proparoxítona acentuada. Logo, V–V–F.",
      "Incorreta. II e III estão classificadas corretamente, mas I é verdadeira. Papel tem tonicidade final e não se enquadra nas terminações oxítonas que exigem acento.",
      "Incorreta. I é verdadeira, porém II também: mesa tem tonicidade penúltima. III é falsa porque público é proparoxítona, independentemente da mera presença do acento."
    ],
    "explanation": "A sílaba tônica é uma propriedade da pronúncia; o acento gráfico obedece a regras ortográficas específicas. Papel é oxítona terminada em l, mesa é paroxítona terminada em a e público é proparoxítona. A sequência é V–V–F.",
    "notaEditorial": "Revisão de tonicidade e acentuação; Acordo Ortográfico, Bases VIII, IX e XI, Decreto 6.583/2008 (https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm). Gabarito preservado."
  },
  {
    "expected": {
      "id": "Q-POR-08-002-02",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-002",
      "topic": "Regras de acentuação de oxítonas e paroxítonas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual sequência apresenta somente palavras corretamente acentuadas?",
      "options": [
        "Café, cajú, lápis, herói.",
        "Café, júri, parabéns, chapéu.",
        "Cafe, júri, parabens, herói.",
        "Café, juri, parabéns, chapéu."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: “caju” não recebe acento gráfico.",
        "Correta: as quatro formas obedecem às regras de oxítonas/paroxítonas e ditongos abertos tônicos.",
        "Incorreta: “café” e “parabéns” exigem acento.",
        "Incorreta: “júri” é paroxítona terminada em i e recebe acento."
      ],
      "explanation": "Café, júri, parabéns e chapéu estão grafados adequadamente.",
      "concept": "Oxítonas terminadas em a(s), e(s), o(s), em, ens recebem acento, com regras próprias para ditongos abertos; paroxítonas obedecem a outro conjunto de terminações.",
      "trap": "Contaminar a avaliação de uma sequência inteira por três palavras corretas e uma incorreta.",
      "examTip": "Na múltipla escolha, descarte a mudança indevida de sentido: As quatro palavras da opção estão de acordo com regras atuais de tonicidade e terminações.",
      "newExample": "“Parabéns” é oxítona terminada em ens e recebe acento.",
      "challenge": "Como verificar se “júri” se enquadra em regra de paroxítona?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-08-002-02",
    "optionComments": [
      "Incorreta. Café, lápis e herói estão corretos; caju é oxítona terminada em u e não recebe acento nessa configuração. A forma 'cajú' está inadequada.",
      "Correta. Café é oxítona terminada em e; júri é paroxítona terminada em i; parabéns é oxítona terminada em ens; chapéu tem ditongo aberto tônico final. Todas estão corretas.",
      "Incorreta. As formas 'cafe' e 'parabens' omitem acentos exigidos nas respectivas oxítonas. Júri e herói estão corretos, mas não tornam toda a sequência adequada.",
      "Incorreta. Café, parabéns e chapéu estão corretos. 'Juri' omite o acento exigido na paroxítona terminada em i, cuja forma normativa é júri."
    ],
    "explanation": "As regras de acentuação das oxítonas e paroxítonas dependem da terminação e da tonicidade. Café e parabéns enquadram-se nas terminações oxítonas acentuadas; júri termina em i átono; chapéu possui ditongo aberto tônico em posição final. A sequência B é a única integralmente adequada, conforme Bases VIII e IX.",
    "notaEditorial": "Revisão de tonicidade e acentuação; Acordo Ortográfico, Bases VIII, IX e XI, Decreto 6.583/2008 (https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm). Gabarito preservado."
  },
  {
    "expected": {
      "id": "Q-POR-08-002-04",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-002",
      "topic": "Regras de acentuação de oxítonas e paroxítonas",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Complete os registros formais: “O ___ apresentou os ___ ao ___.” (referentes a personagem corajoso; documentos de papel; comissão de julgamento).",
      "options": [
        "heroi / papéis / júri",
        "herói / papeis / juri",
        "herói / papéis / júri",
        "heróico / papéis / júri"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: “herói” exige acento gráfico.",
        "Incorreta: “papéis” e “júri” necessitam acento.",
        "Correta: herói e papéis são oxítonas com ditongos abertos tônicos; júri é paroxítona terminada em i.",
        "Incorreta: “heroico” é outro vocábulo, adjetivo sem acento, inadequado ao sujeito substantivo pedido."
      ],
      "explanation": "As três grafias correspondem a regras diferentes de acentuação.",
      "concept": "Oxítonas terminadas em a(s), e(s), o(s), em, ens recebem acento, com regras próprias para ditongos abertos; paroxítonas obedecem a outro conjunto de terminações.",
      "trap": "Achar que toda palavra com oi deve ser escrita como “heróico”.",
      "examTip": "Em lacunas, releia a oração completa: Herói leva acento em ditongo aberto de oxítona; papéis em éi tônico final; júri é paroxítona terminada em i.",
      "newExample": "“O júri ouviu o herói da história e reuniu os papéis.”",
      "challenge": "Que palavra da frase é paroxítona acentuada por terminação em i?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-08-002-04",
    "optionComments": [
      "Incorreta. Papéis e júri estão corretos, mas 'heroi' omite o acento do ditongo aberto tônico final ói. A grafia exigida é herói.",
      "Incorreta. Herói está correto, porém 'papeis' omite o acento do ditongo aberto éi na oxítona, e 'juri' omite o acento da paroxítona terminada em i.",
      "Correta. Herói e papéis contêm ditongos abertos tônicos em oxítonas; júri é paroxítona terminada em i. As três formas atendem ao sentido pedido e às regras ortográficas.",
      "Incorreta. O adjetivo heroico perdeu o acento do ditongo aberto em posição paroxítona e não é o substantivo pedido para personagem corajoso. Papéis e júri estão corretos."
    ],
    "explanation": "Herói e papéis conservam acento nos ditongos abertos tônicos de palavras oxítonas; júri recebe acento por ser paroxítona terminada em i. Heroico é adjetivo paroxítono sem acento nesse ditongo, conforme a Base IX do Acordo Ortográfico. A alternativa C combina grafia e sentido adequados.",
    "notaEditorial": "Revisão de tonicidade e acentuação; Acordo Ortográfico, Bases VIII, IX e XI, Decreto 6.583/2008 (https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm). Gabarito preservado."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT009_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut009(questions){
 const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-009 duplicado: '+r.id);patches.set(r.id,r);}
 const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-009 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],explanation:r.explanation};});
 if(seen.size!==patches.size)throw Error('AUT-009 contém IDs órfãos');return result;
}
