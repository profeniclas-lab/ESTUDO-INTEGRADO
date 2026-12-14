// AUT-085: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Relacione em “A equipe enviou o parecer ao órgão durante a reunião”: 1. “o parecer”; 2. “ao órgão”; 3. “durante a reunião”. Funções: A. adjunto adverbial temporal; B. objeto indireto; C. objeto direto. Sequência:",
      "options": [
        "B – C – A.",
        "C – A – B.",
        "A – B – C.",
        "C – B – A."
      ],
      "answer": 3,
      "explanation": "Parecer é o conteúdo enviado, órgão o destinatário e durante a reunião a circunstância temporal.",
      "optionComments": [
        "Incorreta: inverte conteúdo e destinatário.",
        "Incorreta: “ao órgão” não informa quando ocorreu a ação.",
        "Incorreta: “o parecer” não exprime circunstância temporal.",
        "Correta: reconhece dois complementos e um adjunto temporal."
      ],
      "id": "Q-POR-15-001-03",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-001",
      "topic": "Objeto direto, indireto e complementos verbais",
      "concept": "Objeto direto complementa verbo transitivo direto, geralmente sem preposição exigida; objeto indireto complementa verbo transitivo indireto, com preposição regida pelo verbo.",
      "trap": "Observe a regência do verbo e se o termo completa seu sentido ou acrescenta apenas circunstância.",
      "examTip": "Observe a regência do verbo e se o termo completa seu sentido ou acrescenta apenas circunstância.",
      "newExample": "“Encaminhei o relatório ao diretor ontem”: relatório é OD, diretor é OI e ontem exprime tempo.",
      "challenge": "Classifique os três termos finais de “Enviei a ata aos conselheiros ontem”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-001-03",
    "optionComments": [
      "Incorreta. 'O parecer' é o conteúdo enviado, complemento sem preposição exigida, portanto objeto direto (C). 'Ao órgão' indica o destinatário preposicionado, objeto indireto (B). A alternativa inverte as duas funções.",
      "Incorreta. O destinatário 'ao órgão' não informa quando o envio ocorreu, mas a quem se enviou o parecer. O segmento temporal é 'durante a reunião'; por isso B e A não podem ser trocados.",
      "Incorreta. 'O parecer' completa diretamente o sentido de enviar e não expressa tempo. 'Durante a reunião' acrescenta circunstância temporal, não é objeto direto. Apenas a classificação de 'ao órgão' está correta.",
      "Correta. Enviar, nesse contexto, admite dois complementos: enviar algo (o parecer, C) a alguém (ao órgão, B). 'Durante a reunião' localiza temporalmente o envio e constitui adjunto adverbial (A)."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Considerando a regência dos verbos e a função das circunstâncias de tempo, marque a alternativa INCORRETA:",
      "options": [
        "“Trabalhou durante a tarde”: durante a tarde é objeto indireto exigido por trabalhar.",
        "“Confiou no resultado”: no resultado completa o verbo confiar.",
        "“Entregou os documentos à servidora”: há objeto direto e indireto.",
        "“Chegou de manhã”: de manhã expressa tempo da chegada."
      ],
      "answer": 0,
      "explanation": "“Durante a tarde” é adjunto adverbial de tempo, e não complemento verbal exigido.",
      "optionComments": [
        "Incorreta e responde à questão: a expressão acrescenta circunstância temporal, sem completar regência de trabalhar.",
        "Adequada: confiar em pede complemento preposicionado.",
        "Adequada: documentos é objeto direto e à servidora, destinatário.",
        "Adequada: de manhã localiza o evento no tempo."
      ],
      "id": "Q-POR-15-001-04",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-001",
      "topic": "Objeto direto, indireto e complementos verbais",
      "concept": "Objeto direto complementa verbo transitivo direto, geralmente sem preposição exigida; objeto indireto complementa verbo transitivo indireto, com preposição regida pelo verbo.",
      "trap": "Não decida pelo nome da classe; considere a função sintática e o sentido da construção.",
      "examTip": "Observe a regência do verbo e se o termo completa seu sentido ou acrescenta apenas circunstância.",
      "newExample": "“Conversou durante horas”: “durante horas” mede duração, não objeto indireto do verbo.",
      "challenge": "Invente uma oração em que termo preposicionado seja objeto indireto e outra em que seja adjunto adverbial.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-001-04",
    "optionComments": [
      "Correta como resposta ao EXCETO. 'Durante a tarde' localiza temporalmente o trabalho; o verbo trabalhar pode ocorrer sem esse segmento, que não é complemento exigido por sua regência. Trata-se de adjunto adverbial de tempo.",
      "Incorreta como resposta ao EXCETO. Na construção 'confiou no resultado', confiar rege a preposição em: em + o = no. O termo completa a relação verbal indicando aquilo em que se depositou confiança, portanto é objeto indireto na análise tradicional.",
      "Incorreta como resposta ao EXCETO. Entregar algo a alguém apresenta objeto direto 'os documentos', sem preposição exigida, e objeto indireto 'à servidora', que identifica a destinatária. A crase resulta da preposição a com o artigo a.",
      "Incorreta como resposta ao EXCETO. 'De manhã' situa a chegada no tempo, sem designar o objeto sobre o qual recai a ação. É locução adverbial temporal e exerce função de adjunto adverbial."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "ce",
      "difficulty": "media",
      "stem": "Em “A necessidade de esclarecimentos ficou evidente”, “de esclarecimentos” é complemento nominal de “necessidade”.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "explanation": "O nome abstrato necessidade pede informação sobre o que é necessário; o termo preposicionado completa esse sentido.",
      "optionComments": [
        "Correta: de esclarecimentos especifica o objeto da necessidade.",
        "Incorreta: não designa matéria, posse ou autoria que caracterize um substantivo concreto."
      ],
      "id": "Q-POR-15-002-01",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-002",
      "topic": "Complemento nominal e distinção de adjunto",
      "concept": "Complemento nominal completa o sentido de substantivo abstrato, adjetivo ou advérbio que exige complemento; adjunto adnominal determina ou caracteriza um substantivo.",
      "trap": "O nome abstrato pode exigir complemento; mas analise a relação semântica e não decida somente pela preposição.",
      "examTip": "O nome abstrato pode exigir complemento; mas analise a relação semântica e não decida somente pela preposição.",
      "newExample": "“O interesse pela pesquisa cresceu”: “pela pesquisa” completa o sentido do nome abstrato interesse.",
      "challenge": "Substitua “necessidade” por outro substantivo abstrato que peça complemento preposicionado.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-002-01",
    "optionComments": [
      "Correta. O substantivo abstrato 'necessidade' seleciona um conteúdo semântico: necessidade de quê? 'De esclarecimentos' especifica aquilo de que se necessita, completando o sentido do nome e funcionando como complemento nominal.",
      "Incorreta. O segmento preposicionado não caracteriza material, autoria ou posse de um objeto, mas aquilo que é necessário. A análise como complemento nominal é adequada, portanto marcar ERRADO rejeitaria uma classificação válida."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Em “Uma mesa de madeira foi colocada na sala”, a função de “de madeira” é:",
      "options": [
        "Complemento nominal exigido por “mesa”.",
        "Objeto indireto de “colocada”.",
        "Agente da passiva de “foi colocada”.",
        "Adjunto adnominal que caracteriza “mesa”."
      ],
      "answer": 3,
      "explanation": "Na expressão “mesa de madeira”, “de madeira” indica matéria/característica do objeto concreto e funciona como adjunto adnominal. “Mesa” não exige complemento nominal como faria um nome abstrato em “necessidade de revisão”.",
      "optionComments": [
        "Incorreta: mesa não exige semanticamente um complemento do tipo necessário a certos nomes abstratos.",
        "Incorreta: a expressão está dentro do grupo nominal sujeito, não complementa o verbo.",
        "Incorreta: a madeira não é apresentada como agente que colocou a mesa.",
        "Correta: caracteriza o nome concreto mesa."
      ],
      "id": "Q-POR-15-002-02",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-002",
      "topic": "Complemento nominal e distinção de adjunto",
      "concept": "Complemento nominal completa o sentido de substantivo abstrato, adjetivo ou advérbio que exige complemento; adjunto adnominal determina ou caracteriza um substantivo.",
      "trap": "Não decida pelo nome da classe; considere a função sintática e o sentido da construção.",
      "examTip": "O nome abstrato pode exigir complemento; mas analise a relação semântica e não decida somente pela preposição.",
      "newExample": "“Prateleira de aço” indica material e caracteriza o substantivo prateleira.",
      "challenge": "Compare “porta de madeira” e “necessidade de madeira”: o mesmo “de” tem que função em cada caso?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-002-02",
    "optionComments": [
      "Incorreta. 'Mesa' é substantivo concreto e não seleciona obrigatoriamente um complemento que indique objeto de uma necessidade ou ação nominal. 'De madeira' caracteriza sua matéria, exercendo função adnominal.",
      "Incorreta. O segmento integra o sintagma nominal 'uma mesa de madeira', que é sujeito paciente da passiva. Não indica destinatário nem completa diretamente a regência do verbo colocar.",
      "Incorreta. Agente da passiva identifica quem pratica a ação na construção passiva, como 'pelos funcionários'. Madeira é o material da mesa, e não quem a colocou na sala.",
      "Correta. 'De madeira' é uma locução adjetiva que caracteriza a composição material do substantivo concreto 'mesa'. A função sintática é adjunto adnominal, dentro do sintagma nominal sujeito."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere o valor semântico das expressões preposicionadas: I. Em “a construção da ponte”, “da ponte” pode designar o objeto construído e funcionar como complemento nominal. II. Em “o relatório do setor”, “do setor” pode indicar autoria ou vínculo, funcionando como adjunto adnominal. III. Toda expressão iniciada por “de” após substantivo será complemento nominal. Assinale:",
      "options": [
        "I e III apenas.",
        "I e II apenas.",
        "II e III apenas.",
        "I, II e III."
      ],
      "answer": 1,
      "explanation": "I e II mostram usos semânticos distintos; a preposição não determina sozinha a função.",
      "optionComments": [
        "Incorreta: III é falsa; “de vidro” e “do setor” podem ser adjuntos.",
        "Correta: o valor paciente/objeto do nome e o de autoria/vínculo ajudam a distinguir.",
        "Incorreta: III é falsa, enquanto I pode ser complemento nominal.",
        "Incorreta: III generaliza incorretamente uma classificação contextual."
      ],
      "id": "Q-POR-15-002-04",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-002",
      "topic": "Complemento nominal e distinção de adjunto",
      "concept": "Complemento nominal completa o sentido de substantivo abstrato, adjetivo ou advérbio que exige complemento; adjunto adnominal determina ou caracteriza um substantivo.",
      "trap": "Não decida pelo nome da classe; considere a função sintática e o sentido da construção.",
      "examTip": "O nome abstrato pode exigir complemento; mas analise a relação semântica e não decida somente pela preposição.",
      "newExample": "“A análise do documento” pode ter documento como objeto analisado; “a análise do perito” pode indicar seu autor.",
      "challenge": "Explique por que a função de “do perito” depende da relação semântica com “análise”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-002-04",
    "optionComments": [
      "Incorreta. I é verdadeira porque, na leitura em que a ponte é o objeto construído, o termo preposicionado completa o nome de ação. III é falsa: preposição de também introduz adjuntos adnominais, como 'de madeira'.",
      "Correta. I exemplifica o valor paciente de um nome de ação, compatível com complemento nominal. II exemplifica autoria ou vínculo, compatível com adjunto adnominal. III é falsa porque a classificação depende da relação semântica e sintática.",
      "Incorreta. II é verdadeira, mas III generaliza indevidamente a preposição de. I também é verdadeira na leitura explicitada, em que a ponte sofre a ação nominalizada de construir.",
      "Incorreta. III invalida o conjunto: termos iniciados por de podem indicar matéria, posse, autoria, vínculo ou objeto de um nome de ação. A preposição isolada não define a função sintática."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual transformação mantém o sentido básico de “A equipe revisou os documentos” na voz passiva analítica?",
      "options": [
        "Os documentos foram revisados pela equipe.",
        "Os documentos foram revisados para a equipe.",
        "A equipe foi revisada pelos documentos.",
        "Os documentos seriam revisados pela equipe."
      ],
      "answer": 0,
      "explanation": "Na transposição para a passiva analítica, o objeto direto “os documentos” vira sujeito paciente, o agente “a equipe” passa a “pela equipe”, e o pretérito perfeito é mantido por “foram revisados”.",
      "optionComments": [
        "Correta: mantém documentos como paciente, equipe como agente e passado concluído.",
        "Incorreta: “para a equipe” indica finalidade/destinatário, não o agente que revisou.",
        "Incorreta: troca paciente e agente, alterando os papéis temáticos.",
        "Incorreta: o futuro do pretérito introduz hipótese e não preserva o fato concluído."
      ],
      "id": "Q-POR-15-003-02",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-003",
      "topic": "Agente da passiva e transformações",
      "concept": "Agente da passiva é termo que, em construção passiva, indica quem pratica a ação sofrida pelo sujeito paciente.",
      "trap": "Não decida pelo nome da classe; considere a função sintática e o sentido da construção.",
      "examTip": "Na passagem de ativa para passiva, o objeto direto normalmente vira sujeito paciente; o sujeito ativo pode virar agente da passiva.",
      "newExample": "“A secretaria arquivou as fichas” → “As fichas foram arquivadas pela secretaria”.",
      "challenge": "Produza a passiva analítica de “Os fiscais conferiram os documentos”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-003-02",
    "optionComments": [
      "Correta. O objeto direto 'os documentos' passa a sujeito paciente, o sujeito agente 'a equipe' torna-se 'pela equipe' e o pretérito perfeito é mantido pela locução 'foram revisados'. Preservam-se os papéis semânticos e o tempo.",
      "Incorreta. 'Para a equipe' introduz destinatário ou beneficiário, não identifica necessariamente quem realizou a revisão. A construção não preserva o agente expresso na frase ativa.",
      "Incorreta. A equipe era agente e os documentos, pacientes. Tornar a equipe sujeito paciente e os documentos agentes inverte os papéis semânticos, alterando o acontecimento descrito.",
      "Incorreta. 'Seriam revisados' emprega o futuro do pretérito, que pode expressar posterioridade em relação ao passado ou hipótese. Não preserva o valor de fato concluído de 'revisou', no pretérito perfeito."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Observe “O parecer foi assinado pela coordenadora”. Relacione: 1. “O parecer”; 2. “foi assinado”; 3. “pela coordenadora”. Funções: A. locução verbal da passiva; B. agente da passiva; C. sujeito paciente. Sequência:",
      "options": [
        "B – A – C.",
        "C – A – B.",
        "C – B – A.",
        "A – C – B."
      ],
      "answer": 1,
      "explanation": "O parecer sofre a ação, a locução marca a voz passiva e a coordenadora assina.",
      "optionComments": [
        "Incorreta: a coordenadora é agente, não sujeito paciente.",
        "Correta: distingue sujeito paciente, núcleo verbal passivo e agente.",
        "Incorreta: “foi assinado” não nomeia quem praticou a ação.",
        "Incorreta: “o parecer” não é locução verbal."
      ],
      "id": "Q-POR-15-003-03",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-003",
      "topic": "Agente da passiva e transformações",
      "concept": "Agente da passiva é termo que, em construção passiva, indica quem pratica a ação sofrida pelo sujeito paciente.",
      "trap": "Na passagem de ativa para passiva, o objeto direto normalmente vira sujeito paciente; o sujeito ativo pode virar agente da passiva.",
      "examTip": "Na passagem de ativa para passiva, o objeto direto normalmente vira sujeito paciente; o sujeito ativo pode virar agente da passiva.",
      "newExample": "“O edital foi enviado pela direção”: edital é paciente, “foi enviado” locução, direção é agente.",
      "challenge": "Localize paciente, locução verbal e agente em “O texto foi corrigido pelos revisores”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-003-03",
    "optionComments": [
      "Incorreta. 'O parecer' recebe a ação de assinar e é sujeito paciente, não agente da passiva. 'Pela coordenadora' identifica quem assinou, portanto agente, não sujeito paciente.",
      "Correta. 'O parecer' é sujeito paciente (C); 'foi assinado', formada por auxiliar ser e particípio, é locução verbal passiva (A); 'pela coordenadora' identifica o agente da ação (B).",
      "Incorreta. 'Foi assinado' expressa a ação na voz passiva, não o seu agente. O agente é a expressão preposicionada 'pela coordenadora'. A segunda e a terceira classificações foram invertidas.",
      "Incorreta. 'O parecer' é sintagma nominal sujeito, não locução verbal. 'Foi assinado' contém a estrutura verbal passiva, não o sujeito paciente; somente a terceira associação está correta."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue as quatro análises da voz passiva: ( ) Em “O edital foi divulgado pelo órgão”, “pelo órgão” é agente da passiva. ( ) Em “O servidor passou pelo corredor”, “pelo corredor” é agente da passiva. ( ) Em “O aviso foi enviado”, pode haver passiva sem agente expresso. ( ) “Os técnicos concluíram o parecer” admite “O parecer foi concluído pelos técnicos”. Sequência:",
      "options": [
        "V – V – F – V.",
        "F – F – V – V.",
        "V – F – V – V.",
        "V – F – F – V."
      ],
      "answer": 2,
      "explanation": "A segunda expressão indica trajeto numa construção ativa, não agente; as demais identificam vozes e transformações válidas.",
      "optionComments": [
        "Incorreta: “pelo corredor” é circunstância espacial e uma passiva pode omitir agente.",
        "Incorreta: a primeira expressão é agente da passiva.",
        "Correta: apenas o segundo emprego de pelo não é agente da passiva.",
        "Incorreta: a passiva “foi enviado” pode omitir agente sem perder estrutura passiva."
      ],
      "id": "Q-POR-15-003-04",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-003",
      "topic": "Agente da passiva e transformações",
      "concept": "Agente da passiva é termo que, em construção passiva, indica quem pratica a ação sofrida pelo sujeito paciente.",
      "trap": "Não decida pelo nome da classe; considere a função sintática e o sentido da construção.",
      "examTip": "Na passagem de ativa para passiva, o objeto direto normalmente vira sujeito paciente; o sujeito ativo pode virar agente da passiva.",
      "newExample": "“O documento foi extraviado”: a passiva existe mesmo sem indicação de quem o extraviou.",
      "challenge": "Explique por que “pelo corredor” em “passou pelo corredor” não é agente da passiva.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-003-04",
    "optionComments": [
      "Incorreta. A segunda afirmação é falsa: 'pelo corredor' indica percurso espacial numa oração ativa, não agente da passiva. A terceira é verdadeira, porque o agente pode ficar indeterminado ou não expresso na passiva analítica.",
      "Incorreta. A primeira afirmação é verdadeira: o edital recebe a ação, e 'pelo órgão' nomeia quem a executou. A presença de auxiliar ser e particípio permite reconhecer a passiva.",
      "Correta. I é verdadeira pelo agente 'pelo órgão'; II é falsa porque 'pelo corredor' expressa trajeto em oração ativa; III é verdadeira, pois o agente é facultativamente expresso; IV preserva os papéis na transformação. V,F,V,V.",
      "Incorreta. III é verdadeira: 'o aviso foi enviado' contém sujeito paciente e locução passiva, mesmo sem identificar o agente. A ausência do agente expresso não converte a oração em voz ativa."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "ce",
      "difficulty": "media",
      "stem": "Na frase “Os três relatórios antigos chegaram ontem”, “ontem” exerce função de adjunto adverbial de tempo.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "explanation": "Ontem situa temporalmente a chegada; os, três e antigos integram o grupo nominal relatórios.",
      "optionComments": [
        "Correta: “ontem” responde à pergunta quando chegaram.",
        "Incorreta: o termo não caracteriza o substantivo relatórios como os adjuntos adnominais."
      ],
      "id": "Q-POR-15-004-01",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-004",
      "topic": "Adjunto adnominal e adjunto adverbial",
      "concept": "Adjunto adnominal acompanha o nome, determinando-o ou caracterizando-o; adjunto adverbial acrescenta circunstâncias à ação, ao estado ou ao enunciado.",
      "trap": "Expressões com “de” podem ter funções distintas: “visita da manhã” versus “visitou de manhã”.",
      "examTip": "Expressões com “de” podem ter funções distintas: “visita da manhã” versus “visitou de manhã”.",
      "newExample": "“A equipe apresentou o trabalho hoje”: “hoje” localiza a apresentação no tempo.",
      "challenge": "Troque “hoje” por outra expressão de tempo sem alterar sua função sintática.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-004-01",
    "optionComments": [
      "Correta. O advérbio 'ontem' modifica o evento expresso por 'chegaram', indicando quando ele ocorreu. A função é adjunto adverbial de tempo, diferentemente dos determinantes do substantivo.",
      "Incorreta. A análise do enunciado é correta: 'ontem' situa a chegada, não caracteriza os relatórios. Os elementos 'os', 'três' e 'antigos' é que integram e determinam o grupo nominal."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Analise os segmentos expressamente isolados por aspas: 1. Em “A visita da manhã foi cancelada”, o segmento “da manhã”. 2. Em “Visitamos de manhã”, o segmento “de manhã”. 3. Em “Os três arquivos chegaram”, o segmento “três”. Classifique: A. adjunto adverbial; B. adjunto adnominal de valor temporal; C. adjunto adnominal de quantificação. Sequência:",
      "options": [
        "A – B – C.",
        "B – C – A.",
        "B – A – C.",
        "C – A – B."
      ],
      "answer": 2,
      "explanation": "Da manhã delimita o nome visita; de manhã situa o verbo visitar; três quantifica arquivos.",
      "optionComments": [
        "Incorreta: “da manhã” na primeira oração modifica visita, não o cancelamento.",
        "Incorreta: “de manhã” não determina o substantivo visitamos.",
        "Correta: identifica termo nominal, circunstância verbal e quantificador nominal.",
        "Incorreta: “da manhã” não quantifica a visita e três não é adjunto adverbial."
      ],
      "id": "Q-POR-15-004-03",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-004",
      "topic": "Adjunto adnominal e adjunto adverbial",
      "concept": "Adjunto adnominal acompanha o nome, determinando-o ou caracterizando-o; adjunto adverbial acrescenta circunstâncias à ação, ao estado ou ao enunciado.",
      "trap": "Expressões com “de” podem ter funções distintas: “visita da manhã” versus “visitou de manhã”.",
      "examTip": "Expressões com “de” podem ter funções distintas: “visita da manhã” versus “visitou de manhã”.",
      "newExample": "“O plantão noturno” usa qualificativo adnominal; “trabalhou à noite” usa expressão adverbial.",
      "challenge": "Compare “reunião da tarde” com “reunimo-nos à tarde” e explique os núcleos modificados.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-004-03",
    "optionComments": [
      "Incorreta. 'Da manhã' modifica o substantivo 'visita', delimitando qual visita foi cancelada, portanto adjunto adnominal temporal. 'De manhã' modifica o evento de visitar, funcionando como adjunto adverbial; as duas primeiras categorias estão trocadas.",
      "Incorreta. A primeira associação está correta. 'De manhã' situa temporalmente o verbo 'visitamos', não quantifica substantivo algum. 'Três' determina a quantidade de arquivos; a segunda e a terceira associações estão erradas.",
      "Correta. 'Da manhã' caracteriza temporalmente o nome visita (B); 'de manhã' indica quando ocorreu a ação de visitar (A); 'três' quantifica o nome arquivos (C). A função depende do elemento modificado.",
      "Incorreta. 'Da manhã' não indica quantidade de visitas, mas especifica a visita por seu horário. 'Três' quantifica arquivos, não determina momento temporal. A alternativa confunde os dois valores adnominais."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Assinale a análise INCORRETA:",
      "options": [
        "Em “os novos relatórios”, “novos” é adjunto adnominal.",
        "Em “trabalharam à noite”, “à noite” é adjunto adverbial de tempo.",
        "Em “os cinco servidores”, “cinco” determina numericamente o substantivo.",
        "Em “os relatórios chegaram ontem”, “ontem” é adjunto adnominal de relatórios."
      ],
      "answer": 3,
      "explanation": "Ontem situa o evento de chegaram e não caracteriza o substantivo relatórios.",
      "optionComments": [
        "Adequada: novos é adjetivo dentro do grupo nominal.",
        "Adequada: à noite indica circunstância temporal do trabalho.",
        "Adequada: cinco quantifica servidores no sintagma nominal.",
        "Incorreta e responde à questão: ontem é adjunto adverbial temporal."
      ],
      "id": "Q-POR-15-004-04",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-004",
      "topic": "Adjunto adnominal e adjunto adverbial",
      "concept": "Adjunto adnominal acompanha o nome, determinando-o ou caracterizando-o; adjunto adverbial acrescenta circunstâncias à ação, ao estado ou ao enunciado.",
      "trap": "Não decida pelo nome da classe; considere a função sintática e o sentido da construção.",
      "examTip": "Expressões com “de” podem ter funções distintas: “visita da manhã” versus “visitou de manhã”.",
      "newExample": "“Os dois relatórios chegaram ontem”: dois determina relatórios; ontem modifica chegaram.",
      "challenge": "Reescreva a análise incorreta do item, trocando “adjunto adnominal” pelo termo correto.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-004-04",
    "optionComments": [
      "Incorreta como resposta ao EXCETO. 'Novos' é adjetivo que modifica diretamente o substantivo 'relatórios' dentro do sintagma nominal. Exerce função de adjunto adnominal, atribuindo característica aos referentes.",
      "Incorreta como resposta ao EXCETO. 'À noite' é uma locução adverbial que situa no tempo a atividade expressa por 'trabalharam'. Exerce função de adjunto adverbial temporal, não modifica um nome.",
      "Incorreta como resposta ao EXCETO. 'Cinco' é numeral cardinal que determina a quantidade de servidores no grupo nominal. Sua função sintática é adnominal, não de circunstância verbal.",
      "Correta como resposta ao EXCETO. 'Ontem' modifica o evento de chegar, informando quando os relatórios chegaram. É adjunto adverbial de tempo, não adjunto adnominal do substantivo 'relatórios'."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Em “Natal, capital do Rio Grande do Norte, sediará a conferência”, qual é a função da expressão entre vírgulas?",
      "options": [
        "Vocativo de chamamento.",
        "Objeto indireto.",
        "Aposto explicativo.",
        "Adjunto adverbial de tempo."
      ],
      "answer": 2,
      "explanation": "A expressão “capital do Rio Grande do Norte” renomeia/esclarece o substantivo próprio Natal.",
      "optionComments": [
        "Incorreta: a frase não chama Natal como interlocutor.",
        "Incorreta: sediar é verbo transitivo direto aqui e a expressão não o complementa.",
        "Correta: oferece uma identificação explicativa do nome anterior.",
        "Incorreta: não informa quando a conferência ocorrerá."
      ],
      "id": "Q-POR-15-005-02",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-005",
      "topic": "Aposto, vocativo e valores sintáticos",
      "concept": "Aposto explica, especifica, resume ou enumera termo da oração; vocativo chama ou interpela o interlocutor e fica fora da estrutura argumental do verbo.",
      "trap": "Não decida pelo nome da classe; considere a função sintática e o sentido da construção.",
      "examTip": "Identifique a função discursiva: explicar um termo existente (aposto) ou dirigir-se a alguém (vocativo).",
      "newExample": "“Brasília, capital federal, recebe visitantes”: o segmento intermediário explica Brasília.",
      "challenge": "Localize o aposto de “A obra, referência da cidade, foi restaurada”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-005-02",
    "optionComments": [
      "Incorreta. O vocativo interpela um interlocutor e não integra a estrutura sintática do sujeito. A expressão 'capital do Rio Grande do Norte' explica Natal, em vez de chamar alguém.",
      "Incorreta. Sediar é empregado como verbo transitivo direto, cujo objeto é 'a conferência'. A expressão entre vírgulas está relacionada ao nome Natal, não à regência do verbo.",
      "Correta. 'Capital do Rio Grande do Norte' esclarece a identidade do nome próprio Natal e constitui aposto explicativo. As vírgulas isolam esse segmento de valor explicativo dentro do período.",
      "Incorreta. A expressão identifica uma característica político-geográfica da cidade, não indica quando ocorrerá a conferência. Não exerce função de adjunto adverbial temporal."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe: 1. “Senhores, a sessão começou.” 2. “Mossoró, município potiguar, recebe o evento.” 3. “O órgão dispõe de três setores: recepção, triagem e protocolo.” Termos: A. aposto explicativo; B. vocativo; C. aposto enumerativo que explicita os três setores. Sequência:",
      "options": [
        "A – B – C.",
        "B – C – A.",
        "C – A – B.",
        "B – A – C."
      ],
      "answer": 3,
      "explanation": "“Senhores” é vocativo de chamamento (B); “município potiguar” explica Mossoró (A); a lista “recepção, triagem e protocolo”, após dois-pontos, enumera os setores anteriormente anunciados (C).",
      "optionComments": [
        "Incorreta: o chamamento “Senhores” é vocativo, não aposto.",
        "Incorreta: “município potiguar” é explicação de Mossoró, não enumeração.",
        "Incorreta: a enumeração final não é vocativo.",
        "Correta: 1 é vocativo (B); 2 é aposto explicativo (A); 3 é aposto enumerativo (C)."
      ],
      "id": "Q-POR-15-005-03",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-005",
      "topic": "Aposto, vocativo e valores sintáticos",
      "concept": "Aposto explica, especifica, resume ou enumera termo da oração; vocativo chama ou interpela o interlocutor e fica fora da estrutura argumental do verbo.",
      "trap": "Identifique a função discursiva: explicar um termo existente (aposto) ou dirigir-se a alguém (vocativo).",
      "examTip": "Identifique a função discursiva: explicar um termo existente (aposto) ou dirigir-se a alguém (vocativo).",
      "newExample": "“Senhoras e senhores, iniciamos”; “Fortaleza, capital cearense,...”; “Três áreas: arquivo, recepção e protocolo”.",
      "challenge": "Classifique o trecho após os dois-pontos em “Os setores atendidos foram três: arquivo, recepção e protocolo”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-005-03",
    "optionComments": [
      "Incorreta. 'Senhores' interpela os destinatários da fala e é vocativo (B), não aposto. 'Município potiguar' explica o nome Mossoró e é aposto explicativo (A); a enumeração final está corretamente identificada.",
      "Incorreta. O vocativo inicial está corretamente classificado. Entretanto 'município potiguar' esclarece Mossoró sem enumerar elementos; a lista após dois-pontos enumera os três setores, não é aposto explicativo.",
      "Incorreta. 'Senhores' não enumera elementos anteriormente anunciados; constitui chamamento. A lista de recepção, triagem e protocolo explicita os setores e não interpela interlocutores; a primeira e a terceira classificações estão incorretas.",
      "Correta. 'Senhores' é vocativo de chamamento (B); 'município potiguar' esclarece o nome Mossoró, aposto explicativo (A); a lista após dois-pontos explicita os três setores, aposto enumerativo (C)."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. Em “Maria, coordenadora da equipe, respondeu”, “coordenadora da equipe” é aposto explicativo. II. Em “Maria, responda ao e-mail”, “Maria” é vocativo. III. Em “Amigos, chegaram as mensagens”, “Amigos” é sujeito de “chegaram”. Quais estão corretas?",
      "options": [
        "I e II apenas.",
        "I e III apenas.",
        "II e III apenas.",
        "I, II e III."
      ],
      "answer": 0,
      "explanation": "“Coordenadora da equipe” explica quem é Maria, sendo aposto; “Maria” diante do imperativo é um vocativo; “Amigos” também é chamamento, enquanto “as mensagens” é sujeito posposto de “chegaram”.",
      "optionComments": [
        "Correta: aposto explica Maria na primeira e vocativo interpela Maria na segunda.",
        "Incorreta: III é falsa, pois o sujeito de chegaram é mensagens.",
        "Incorreta: III é falsa e I descreve aposto corretamente.",
        "Incorreta: III confunde chamamento com sujeito do verbo."
      ],
      "id": "Q-POR-15-005-04",
      "moduleId": "POR-15",
      "subtopicId": "POR-15-005",
      "topic": "Aposto, vocativo e valores sintáticos",
      "concept": "Aposto explica, especifica, resume ou enumera termo da oração; vocativo chama ou interpela o interlocutor e fica fora da estrutura argumental do verbo.",
      "trap": "Não decida pelo nome da classe; considere a função sintática e o sentido da construção.",
      "examTip": "Identifique a função discursiva: explicar um termo existente (aposto) ou dirigir-se a alguém (vocativo).",
      "newExample": "“Paula, chefe do setor, anunciou a decisão” contém aposto; “Paula, anuncie a decisão” contém vocativo.",
      "challenge": "Compare o papel de “Paula” nas duas frases e indique o sujeito verbal em cada caso.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-15-005-04",
    "optionComments": [
      "Correta. I é verdadeira: o segmento entre vírgulas explica Maria e funciona como aposto. II é verdadeira: diante do imperativo, Maria é interlocutora chamada pelo vocativo. III é falsa: 'as mensagens' é sujeito posposto de 'chegaram'.",
      "Incorreta. III é falsa: 'Amigos' interpela os ouvintes, enquanto 'as mensagens' designa aquilo que chegou. II também é verdadeira porque Maria é chamada a responder ao e-mail.",
      "Incorreta. I é verdadeira: 'coordenadora da equipe' esclarece o referente Maria. III é falsa porque a expressão isolada 'Amigos' exerce função de vocativo, não de sujeito da oração.",
      "Incorreta. III invalida o conjunto: o verbo chegaram tem como sujeito posposto 'as mensagens'. 'Amigos' é termo de chamamento, independente da relação sujeito-predicado. I e II permanecem verdadeiras."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. Em “muito cedo”, “muito” intensifica advérbio. II. Em “bem organizado”, “bem” intensifica adjetivo. III. Em “os relatórios muito extensos”, “muito” concorda em número com “relatórios”. Assinale a combinação correta.",
      "options": [
        "Apenas I.",
        "Apenas I e II.",
        "Apenas II e III.",
        "I, II e III."
      ],
      "answer": 1,
      "explanation": "I e II estão corretas. “Muito” é invariável quando advérbio de intensidade, não concordando com relatórios.",
      "optionComments": [
        "Incorreta: II também é verdadeira, pois bem modifica organizado.",
        "Correta: I e II identificam corretamente os elementos intensificados.",
        "Incorreta: III é falsa; muito não sofre flexão em “muito extensos”.",
        "Incorreta: III atribui concordância indevida a um advérbio."
      ],
      "id": "Q-POR-13-001-03",
      "moduleId": "POR-13",
      "subtopicId": "POR-13-001",
      "topic": "Advérbios e locuções adverbiais",
      "concept": "Advérbio é palavra geralmente invariável que modifica verbo, adjetivo, outro advérbio ou, em certos usos, toda a oração; locução adverbial é expressão com função semelhante.",
      "trap": "Pergunte qual elemento sofre a modificação. Não trate “muito” como adjetivo quando ele intensifica um adjetivo ou advérbio.",
      "examTip": "Pergunte qual elemento sofre a modificação. Não trate “muito” como adjetivo quando ele intensifica um adjetivo ou advérbio.",
      "newExample": "“Estava bastante satisfeito” tem bastante intensificador; “bastantes pedidos” traz quantificador flexionado.",
      "challenge": "Em “trabalhou muito bem”, classifique a função de muito e de bem.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-13-001-03",
    "optionComments": [
      "Incorreta. II também é verdadeira: 'bem' modifica 'organizado', intensificando ou qualificando o grau de organização nesse contexto. I é verdadeira, mas a alternativa omite uma análise válida.",
      "Correta. I: 'muito' modifica o advérbio 'cedo'. II: 'bem' modifica o adjetivo 'organizado'. III é falsa: 'muito' funciona como advérbio de intensidade diante de 'extensos' e permanece invariável.",
      "Incorreta. III é falsa: o plural está em 'relatórios' e 'extensos', que concordam entre si. O intensificador 'muito' modifica o adjetivo, não o substantivo, e não recebe flexão. I também é verdadeira.",
      "Incorreta. III invalida a combinação: advérbio não concorda em gênero ou número com o substantivo. Compare 'relatório muito extenso' e 'relatórios muito extensos'; 'muito' mantém a mesma forma."
    ],
    "notaEditorial": "Revisão individualizada, análise sintática, semântica e textual; gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT085_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut085(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-085 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-085 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-085 contém IDs órfãos');return result;}
