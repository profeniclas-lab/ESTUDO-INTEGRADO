// AUT-098: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-POR-04-002-03",
      "moduleId": "POR-04",
      "subtopicId": "POR-04-002",
      "topic": "Referência, anáfora, catáfora e elipse",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Considere: “Fernanda contou a Patrícia que ela fora convocada. Isso surpreendeu a equipe.” Julgue: I. “Ela” tem referente potencialmente ambíguo. II. “Isso” retoma o conteúdo do período anterior. III. “Isso” aponta para uma informação obrigatoriamente posterior. IV. Substituir “ela” pelo nome pretendido pode eliminar a ambiguidade.",
      "options": [
        "V – F – V – V",
        "F – V – F – V",
        "V – V – F – V",
        "V – V – V – F"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: “isso” recupera fato expresso anteriormente.",
        "Incorreta: “ela” pode apontar para duas mulheres no período.",
        "Correta: I, II e IV são verdadeiras; III confunde anáfora com catáfora.",
        "Incorreta: “isso” é retomada e o nome explícito permite desambiguação."
      ],
      "explanation": "I verdadeira: há duas referentes femininas. II verdadeira: “isso” retoma a situação. III falsa: não antecipa trecho posterior. IV verdadeira: nomear a pessoa esclarece.",
      "concept": "Anáfora retoma referente já apresentado; catáfora antecipa elemento que será esclarecido; elipse omite termo recuperável pelo contexto.",
      "trap": "Atribuir automaticamente um pronome ao sujeito mais próximo sem contexto suficiente.",
      "examTip": "Na sequência V/F, confira cada afirmação: “Ela” pode retomar Fernanda ou Patrícia; “isso” resume o evento anterior e nomear referente desfaz a incerteza.",
      "newExample": "“Rosa avisou Lara que ela foi aprovada. A notícia emocionou os colegas.” Quem foi aprovada?",
      "challenge": "Que alteração substitui “ela” por referência inequívoca?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-04-002-03",
    "optionComments": [
      "Incorreta. II é verdadeira: isso encapsula o conteúdo já comunicado; III é falsa porque o demonstrativo retoma informação anterior, não exige anúncio de conteúdo posterior.",
      "Incorreta. I é verdadeira porque ela pode representar Fernanda ou Patrícia. A existência de dois antecedentes femininos compatíveis impede identificação inequívoca sem contexto adicional.",
      "Correta. Ela admite duas referentes; isso retoma o acontecimento relatado por anáfora; nomear a pessoa pretendida resolve a ambiguidade. A sequência é V, V, F, V.",
      "Incorreta. III é falsa porque isso retoma o período anterior; IV é verdadeira, pois substituir o pronome pelo nome confirmado distingue as duas possíveis referentes."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-04-002-04",
      "moduleId": "POR-04",
      "subtopicId": "POR-04-002",
      "topic": "Referência, anáfora, catáfora e elipse",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre a frase “Os técnicos organizaram o material. Os profissionais o catalogaram depois”, assinale a afirmação INCORRETA.",
      "options": [
        "“Depois” ajuda a ordenar temporalmente as duas ações.",
        "O pronome “o” retoma “o material” do período anterior.",
        "“O” funciona necessariamente como referência catafórica, pois o seu antecedente ainda não foi mencionado.",
        "“Os profissionais” pode designar os mesmos técnicos se o contexto permitir essa retomada."
      ],
      "answer": 2,
      "optionComments": [
        "Correta: “depois” situa a catalogação como posterior à organização.",
        "Correta: o clítico “o” recupera “material”, referente já apresentado.",
        "Incorreta: o referente “material” precede o pronome; portanto, a relação é anafórica, não catafórica.",
        "Correta: uma expressão nominal pode reclassificar o referente anterior, sem garantir identidade em qualquer contexto."
      ],
      "explanation": "O pronome “o” remete a “material” anteriormente mencionado; a frase já fornece o referente, logo não exige informação posterior.",
      "concept": "Anáfora retoma referente já apresentado; catáfora antecipa elemento que será esclarecido; elipse omite termo recuperável pelo contexto.",
      "trap": "Confundir pronome objeto anafórico com antecipação de referente.",
      "examTip": "Em questões EXCETO, localize apenas a proposição incompatível: A retomada de material por “o” é anafórica, pois o referente está no período anterior.",
      "newExample": "“O arquivo ficou pronto. Carlos o enviou.” O clítico retoma “arquivo”.",
      "challenge": "Como distinguir anáfora de catáfora pela ordem das menções?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-04-002-04",
    "optionComments": [
      "Incorreta. Depois estabelece posterioridade da catalogação em relação à organização, contribuindo para a coesão temporal entre os dois períodos apresentados.",
      "Incorreta. O clítico o funciona como objeto direto de catalogaram e retoma o material, sintagma masculino singular já introduzido no período anterior.",
      "Correta. É a afirmação incorreta: o material antecede o pronome o, que realiza retomada anafórica. Catáfora anunciaria referente ainda não apresentado no texto.",
      "Incorreta. Os profissionais pode funcionar como retomada lexical de os técnicos quando ambos designam o mesmo grupo; essa identidade depende do contexto, não é automática."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-04-003-03",
      "moduleId": "POR-04",
      "subtopicId": "POR-04-003",
      "topic": "Conectores e relações semânticas",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Leia: “O servidor revisou o texto para que o público compreendesse as etapas. Como o aviso era longo, retirou repetições; contudo, manteve os prazos.” Julgue: I. “Para que” exprime finalidade. II. “Como”, no início, apresenta causa. III. “Contudo” expressa adição sem contraste. Assinale a correta.",
      "options": [
        "Apenas I e II.",
        "Apenas II e III.",
        "I, II e III.",
        "Apenas I e III."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I marca propósito e II motiva a retirada; III é falsa.",
        "Incorreta: III é falsa, pois “contudo” sinaliza oposição ou ressalva.",
        "Incorreta: “contudo” não é simples marcador aditivo.",
        "Incorreta: II também é verdadeira e III é falsa."
      ],
      "explanation": "Finalidade em “para que”; causa em “como” inicial; ressalva/oposição em “contudo”, e não adição.",
      "concept": "Conectores explicitam relações semânticas entre orações e segmentos; a troca entre eles só preserva sentido quando a relação expressa permanece a mesma.",
      "trap": "Classificar todos os conectivos sem considerar posição e relação discursiva.",
      "examTip": "Em assertivas I, II e III, identifique a combinação: “Para que” marca finalidade; “como” inicial tem valor causal; “contudo” introduz ressalva.",
      "newExample": "“Como houve atraso, reabriram o portal para que todos tentassem; contudo, o prazo final não mudou.”",
      "challenge": "Qual conector não pode ser lido como adição simples?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-04-003-03",
    "optionComments": [
      "Correta. Para que introduz o objetivo da revisão; como apresenta o motivo da retirada de repetições; contudo indica contraste entre eliminar excessos e preservar prazos. I e II são verdadeiras.",
      "Incorreta. II é verdadeira porque como introduz a causa da retirada de repetições; III é falsa, pois contudo marca ressalva adversativa, não simples acréscimo.",
      "Incorreta. III impede aceitar o conjunto: contudo contrapõe a redução do texto à manutenção de informações essenciais, estabelecendo relação de contraste.",
      "Incorreta. I está correta pela finalidade expressa por para que; III é falsa porque contudo tem valor adversativo, enquanto II reconhece corretamente a causa."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-04-003-04",
      "moduleId": "POR-04",
      "subtopicId": "POR-04-003",
      "topic": "Conectores e relações semânticas",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Assinale a substituição que NÃO preserva a relação lógica do período.",
      "options": [
        "“Se houver vaga, será atendido” → “Caso haja vaga, será atendido”.",
        "“Embora chovesse, a reunião ocorreu” → “Apesar da chuva, a reunião ocorreu”.",
        "“Para que não haja filas, agende seu horário” → “Porque não há filas, agende seu horário”.",
        "“O documento faltou; portanto, houve diligência” → “Como o documento faltou, houve diligência”."
      ],
      "answer": 2,
      "optionComments": [
        "Preserva condição: existência de vaga.",
        "Preserva concessão: o obstáculo não impediu o fato.",
        "Não preserva: finalidade preventiva é substituída por motivo afirmado, alterando o sentido.",
        "Preserva o vínculo causal/conclusivo na interpretação de que a falta motivou a diligência."
      ],
      "explanation": "A troca de “para que” por “porque” converte finalidade projetada em razão, deixando de preservar a relação original.",
      "concept": "Conectores explicitam relações semânticas entre orações e segmentos; a troca entre eles só preserva sentido quando a relação expressa permanece a mesma.",
      "trap": "Confundir objetivo não realizado ainda com causa apresentada como fato.",
      "examTip": "Em questões EXCETO, localize apenas a proposição incompatível: Trocar “para que” por “porque” substitui finalidade a alcançar por causa apresentada como existente.",
      "newExample": "“Para evitar atrasos, chegou cedo” não equivale a “porque não havia atrasos, chegou cedo”.",
      "challenge": "Qual diferença temporal e lógica há entre finalidade e causa?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-04-003-04",
    "optionComments": [
      "Incorreta. Caso haja mantém a hipótese estabelecida por se houver; ambas as construções subordinam o atendimento à existência de vaga, preservando a condição.",
      "Incorreta. Apesar da chuva conserva a concessão introduzida por embora: a chuva constitui circunstância que poderia impedir a reunião, mas não a impediu.",
      "Correta. É a substituição inadequada: para que não haja filas apresenta objetivo a alcançar; porque não há filas apresenta ausência de filas como causa já afirmada.",
      "Incorreta. Portanto apresenta a diligência como conclusão decorrente da falta do documento; como introduz essa falta como causa. A reescrita conserva a relação causal-resultativa principal."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-04-005-03",
      "moduleId": "POR-04",
      "subtopicId": "POR-04-005",
      "topic": "Rupturas de coesão e revisão de encadeamento",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: “Luísa avisou a estagiária de que ela precisaria reenviar o arquivo até quarta.” I. Há ambiguidade potencial no referente de “ela”. II. Substituir “ela” pelo nome da pessoa que deve agir elimina a dúvida. III. Suprimir “até quarta” preserva integralmente o prazo. Qual combinação está correta?",
      "options": [
        "I, II e III.",
        "Apenas I e III.",
        "Apenas II e III.",
        "Apenas I e II."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: III é falsa, embora I e II sejam verdadeiras.",
        "Incorreta: III é falsa, e II é verdadeira.",
        "Incorreta: a supressão do prazo modifica a informação; I também é verdadeira.",
        "Correta: a referência pode ser ambígua; o nome esclarece; o prazo não pode ser omitido."
      ],
      "explanation": "“Ela” pode designar Luísa ou a estagiária. Nomear a pessoa pretendida resolve a referência. Retirar o prazo muda a obrigação.",
      "concept": "Rupturas de coesão incluem referente incerto, conectivo incompatível, elipse irrecuperável e progressão truncada; a revisão deve restabelecer relações sem inventar dados.",
      "trap": "Corrigir pronome enquanto elimina informação temporal obrigatória.",
      "examTip": "Em assertivas I, II e III, identifique a combinação: “Ela” pode referir-se a duas pessoas; nomear a encarregada esclarece; retirar a data elimina prazo.",
      "newExample": "“Sofia avisou Lídia que ela seria convocada até sexta.” Há ambiguidade e limite temporal.",
      "challenge": "O que precisa ser explicitado para fixar a pessoa convocada?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-04-005-03",
    "optionComments": [
      "Incorreta. III é falsa porque até quarta estabelece limite temporal explícito; suprimi-lo elimina informação que condiciona o cumprimento da obrigação de reenviar o arquivo.",
      "Incorreta. I é verdadeira pela existência de duas possíveis referentes femininas, mas III é falsa porque a retirada de até quarta modifica a informação de prazo.",
      "Incorreta. II é verdadeira se o nome inserido corresponder à pessoa pretendida; III é falsa porque a data-limite não pode ser inferida da versão reduzida.",
      "Correta. Ela pode representar Luísa ou a estagiária; explicitar o nome confirmado resolve a referência. O prazo até quarta é informação indispensável, tornando III falsa."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-08-003-01",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-003",
      "topic": "Proparoxítonas, hiatos e acentos diferenciais",
      "type": "ce",
      "difficulty": "media",
      "stem": "As palavras “pôr” (verbo) e “pôde” (pretérito) mantêm acentos diferenciais na ortografia vigente.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: pôr diferencia-se da preposição por; pôde diferencia-se de pode no presente.",
        "Incorreta: o acordo não eliminou esses dois acentos diferenciais."
      ],
      "explanation": "Pôr/por e pôde/pode são pares em que os acentos diferenciais foram preservados.",
      "concept": "Todas as proparoxítonas são acentuadas. O i e o u tônicos em hiato recebem acento sob condições específicas; pôr/por e pôde/pode são contrastes diferenciais mantidos.",
      "trap": "Generalizar a eliminação de acentos diferenciais.",
      "examTip": "Em julgamentos C/E, avalie a proposição inteira: O acento diferencia pôr (verbo) da preposição por e pôde (pretérito) de pode (presente).",
      "newExample": "“Ontem ela pôde sair; hoje pode estudar; precisa pôr os livros na mesa.”",
      "challenge": "Qual forma indica capacidade no passado?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-08-003-01",
    "optionComments": [
      "Correta. O acento circunflexo distingue o verbo pôr da preposição por e o pretérito perfeito pôde do presente pode; ambos os acentos diferenciais foram mantidos.",
      "Incorreta. A supressão de outros acentos diferenciais pelo Acordo Ortográfico não alcançou esses dois pares; negar a manutenção de pôr e pôde contraria a regra vigente."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-08-003-03",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-003",
      "topic": "Proparoxítonas, hiatos e acentos diferenciais",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue: I. “Saída” e “saúde” apresentam i/u tônicos em hiato acentuáveis. II. “Juiz” deve ser escrito “juíz”. III. “Juízes” recebe acento no i tônico.",
      "options": [
        "V – F – V",
        "V – V – F",
        "F – F – V",
        "F – V – V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: saída/saúde e juízes levam acento; juiz, terminado em z, não leva.",
        "Incorreta: “juíz” não é grafia atual; III é verdadeira.",
        "Incorreta: I é verdadeira, pois saída e saúde têm hiato tônico.",
        "Incorreta: I é verdadeira e II é falsa."
      ],
      "explanation": "“Juiz” não recebe acento, mas “juízes” recebe em virtude das condições do hiato.",
      "concept": "Todas as proparoxítonas são acentuadas. O i e o u tônicos em hiato recebem acento sob condições específicas; pôr/por e pôde/pode são contrastes diferenciais mantidos.",
      "trap": "Supor que toda forma da mesma família conserva acento.",
      "examTip": "Na sequência V/F, confira cada afirmação: Saída e saúde têm hiato tônico; juiz não recebe acento, mas juízes recebe.",
      "newExample": "“Raiz” não leva acento, e “raízes” leva pelo hiato.",
      "challenge": "Como a posição e a sílaba seguinte explicam “juiz/juízes”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-08-003-03",
    "optionComments": [
      "Correta. Sa-í-da e sa-ú-de apresentam vogais tônicas em hiato; juiz termina em z sem acento no i; ju-í-zes tem i tônico isolado na sílaba. V, F, V.",
      "Incorreta. II é falsa porque o i tônico de juiz integra sílaba terminada em z; III é verdadeira porque em juízes o i constitui sílaba própria.",
      "Incorreta. I é verdadeira: saída e saúde apresentam i e u tônicos em hiato, isolados na respectiva sílaba, satisfazendo as condições de acentuação.",
      "Incorreta. I é verdadeira pela regra do hiato; II é falsa porque juiz não recebe acento gráfico. A flexão plural juízes modifica a divisão silábica e exige acento."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-08-005-01",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-005",
      "topic": "Hífen em prefixos e palavras compostas",
      "type": "ce",
      "difficulty": "media",
      "stem": "As formas “micro-ondas” e “anti-inflamatório” levam hífen porque o segundo elemento começa pela mesma vogal final do prefixo.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: micro- + ondas repete o; anti- + inflamatório repete i.",
        "Incorreta: as duas formas exemplificam a regra de vogais iguais."
      ],
      "explanation": "O encontro o+o e i+i exige hífen nos exemplos comuns de prefixação.",
      "concept": "Hífen após prefixo terminado em vogal costuma ocorrer antes de h ou da mesma vogal; r/s após vogal diferente geralmente duplicam-se; há prefixos com regras próprias.",
      "trap": "Escolher hífen apenas porque a palavra é longa.",
      "examTip": "Em julgamentos C/E, avalie a proposição inteira: Micro-ondas tem o+o e anti-inflamatório i+i: a vogal repetida exige hífen nesses casos.",
      "newExample": "“Auto-observação” tem encontro o+o e conserva hífen.",
      "challenge": "Por que “autoescola” não segue a mesma regra?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-08-005-01",
    "optionComments": [
      "Correta. Micro- termina em o e ondas começa em o; anti- termina em i e inflamatório começa em i. A identidade das vogais na fronteira exige hífen nesses casos.",
      "Incorreta. A afirmação aplica corretamente a regra geral de prefixação com vogais iguais, exemplificada por micro-ondas e anti-inflamatório; não se trata da duplicação de r ou s."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-08-005-02",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-005",
      "topic": "Hífen em prefixos e palavras compostas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual série está integralmente escrita de acordo com a ortografia atual?",
      "options": [
        "Anti-social, microondas, ex aluno",
        "Antissocial, micro-ondas, ex-aluno",
        "Antisocial, micro-ondas, exaluno",
        "Anti-social, micro-ondas, ex-aluno"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: antissocial duplica s, micro-ondas pede hífen e ex-aluno também.",
        "Correta: antissocial é sem hífen e com ss; micro-ondas e ex-aluno têm hífen por regras próprias.",
        "Incorreta: falta duplicar s em antissocial e hifenizar ex-aluno.",
        "Incorreta: anti- + social forma antissocial sem hífen."
      ],
      "explanation": "Os três casos exigem raciocínios distintos: duplicação de s, vogais iguais e ex- com sentido anterior.",
      "concept": "Hífen após prefixo terminado em vogal costuma ocorrer antes de h ou da mesma vogal; r/s após vogal diferente geralmente duplicam-se; há prefixos com regras próprias.",
      "trap": "Generalizar a mesma regra de hífen a todos os prefixos.",
      "examTip": "Na múltipla escolha, descarte a mudança indevida de sentido: Antissocial duplica s sem hífen; micro-ondas separa o+o; ex-aluno recebe hífen com ex- em sentido anterior.",
      "newExample": "“O ex-aluno leu sobre micro-ondas e comportamento antissocial.”",
      "challenge": "Por que não se escreve “anti-social” na ortografia atual?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-08-005-02",
    "optionComments": [
      "Incorreta. Anti diante de s exige duplicação da consoante sem hífen; micro seguido de o exige hífen; ex com sentido de condição anterior exige hífen.",
      "Correta. Antissocial duplica s após prefixo terminado em vogal; micro-ondas separa vogais iguais; ex-aluno emprega hífen com prefixo ex indicativo de condição anterior.",
      "Incorreta. Micro-ondas está correta, mas antissocial requer s dobrado para conservar a pronúncia surda, e ex-aluno deve manter hífen após ex.",
      "Incorreta. Micro-ondas e ex-aluno estão adequadas; anti-social está incorreta porque, nesse encontro de vogal com s, elimina-se o hífen e duplica-se a consoante."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-08-005-04",
      "moduleId": "POR-08",
      "subtopicId": "POR-08-005",
      "topic": "Hífen em prefixos e palavras compostas",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considerando a ortografia vigente no Brasil, julgue: I. “Pré-escolar” e “pós-graduação” levam hífen. II. “Super-resistente” leva hífen diante de r. III. “Fim-de-semana” é a grafia padrão da locução “fim de semana”. Assinale a combinação correta.",
      "options": [
        "Apenas I e III.",
        "Apenas II e III.",
        "I, II e III.",
        "Apenas I e II."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: III é falsa; usa-se “fim de semana” sem hífen.",
        "Incorreta: III é falsa e I é verdadeira.",
        "Incorreta: III cria hífen indevido numa locução.",
        "Correta: pré-/pós- tônicos e super- diante de r conservam hífen; “fim de semana” é separado."
      ],
      "explanation": "Os prefixos tônicos pré- e pós- usam hífen diante de formas autônomas, e super- recebe hífen antes de r. A locução usual “fim de semana” escreve-se sem hífen. Logo, I e II são verdadeiras, e III é falsa.",
      "concept": "Hífen após prefixo terminado em vogal costuma ocorrer antes de h ou da mesma vogal; r/s após vogal diferente geralmente duplicam-se; há prefixos com regras próprias.",
      "trap": "Tratar locuções como se todas fossem compostos obrigatoriamente hifenizados.",
      "examTip": "Em assertivas I, II e III, identifique a combinação: Pré-escolar e pós-graduação usam hífen; super-resistente tem r após super-; fim de semana é locução sem hífen.",
      "newExample": "“O ex-aluno participará de curso pré-vestibular no fim de semana.”",
      "challenge": "Por que “fim de semana” não se escreve com hífen?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-08-005-04",
    "optionComments": [
      "Incorreta. I está correta porque pré- e pós- tônicos recebem hífen diante de bases autônomas; III é falsa porque fim de semana é locução grafada sem hífen.",
      "Incorreta. II está correta: super- recebe hífen antes de elemento iniciado por r; III é falsa pela grafia usual sem hífen da locução fim de semana.",
      "Incorreta. III invalida o conjunto: fim de semana escreve-se com espaços, sem hífens. As duas regras prefixais indicadas em I e II permanecem válidas.",
      "Correta. Pré-escolar e pós-graduação usam prefixos tônicos com hífen; super-resistente exige hífen diante de r. Fim de semana é locução sem hífen, tornando III falsa."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Todas as construções seguem a colocação formal tradicional diante de palavra atrativa, EXCETO:",
      "options": [
        "“Não me comunicaram a alteração.”",
        "“Os dados que se perderam foram recuperados.”",
        "“Espero que lhe enviem a resposta.”",
        "“Jamais informaram-me o resultado.”"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta como EXCETO: a negação atrai corretamente me.",
        "Incorreta como EXCETO: o pronome relativo que favorece se antes do verbo.",
        "Incorreta como EXCETO: que subordinativo favorece próclise de lhe.",
        "Correta como EXCETO: jamais é palavra negativa atrativa; deve-se usar “Jamais me informaram”."
      ],
      "explanation": "O advérbio negativo jamais atrai próclise no registro escolar formal; “informaram-me” depois dele é a construção inadequada.",
      "concept": "Em construções normativas tradicionais, certos termos anteriores atraem o pronome átono para antes do verbo da oração.",
      "trap": "Uma construção enclítica isoladamente correta pode falhar quando precedida de palavra negativa na mesma oração.",
      "examTip": "Localize o advérbio jamais e reposicione me antes do verbo.",
      "newExample": "“Nunca nos autorizaram a entrada” antepõe nos ao verbo; “nunca autorizaram-nos” contraria essa norma.",
      "challenge": "Transforme “Jamais lhe telefonarei” para uma frase sem elemento negativo e com mesóclise.",
      "id": "Q-POR-21-002-04",
      "moduleId": "POR-21",
      "subtopicId": "POR-21-002",
      "topic": "Fatores de atração da próclise",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-21-002-04",
    "optionComments": [
      "Incorreta. Não é advérbio de negação que favorece próclise obrigatória no padrão tradicional indicado; me aparece corretamente antes do verbo comunicaram.",
      "Incorreta. Que é pronome relativo e elemento atrativo; se antecede perderam, respeitando a colocação pronominal na oração relativa que caracteriza os dados.",
      "Incorreta. A conjunção subordinativa que favorece próclise na norma escolar formal; lhe antecede enviem e representa o destinatário da resposta.",
      "Correta. É a exceção: jamais é elemento negativo atrativo e exige próclise no padrão solicitado. A construção esperada é jamais me informaram o resultado."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue V/F na norma escolar formal: I. “Comunique-me a decisão” emprega ênclise. II. “Não me comunique a decisão” emprega próclise. III. “Comunique, me a decisão” emprega ênclise adequada. IV. O imperativo negativo com não admite próclise.",
      "options": [
        "V, V, F, V.",
        "V, F, V, V.",
        "F, V, F, V.",
        "V, V, V, F."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I usa ênclise, II e IV próclise normativa; III introduz vírgula inadequada no lugar do hífen.",
        "Incorreta: II apresenta próclise adequada e III não constitui ênclise gramatical.",
        "Incorreta: “Comunique-me” é exemplo inequívoco de ênclise.",
        "Incorreta: III não emprega corretamente a ligação com clítico; IV descreve o negativo com não."
      ],
      "explanation": "A posição muda conforme o caráter afirmativo ou negativo do imperativo; na ênclise escreve-se hífen, não vírgula.",
      "concept": "Na convenção normativa formal, sem elemento atrativo, a ênclise é característica de início de período com verbo e de determinadas formas do imperativo afirmativo.",
      "trap": "A pontuação não substitui a ortografia morfológica das formas pronominais.",
      "examTip": "Observe o verbo em cada comando e avalie a influência de não.",
      "newExample": "“Encaminhe-nos o ofício”; “Não nos encaminhe o ofício” contrastam ênclise e próclise.",
      "challenge": "Reescreva “Comunique, nos a resposta” retirando o erro de pontuação e mantendo imperativo afirmativo.",
      "id": "Q-POR-21-003-04",
      "moduleId": "POR-21",
      "subtopicId": "POR-21-003",
      "topic": "Ênclise e construções formais",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-21-003-04",
    "optionComments": [
      "Correta. Comunique-me apresenta ênclise com hífen; não me comunique apresenta próclise; a vírgula não liga clítico ao verbo; o imperativo negativo admite próclise. V, V, F, V.",
      "Incorreta. II é verdadeira porque não atrai o clítico para antes do verbo; III é falsa porque a vírgula não substitui o hífen da ênclise.",
      "Incorreta. I é verdadeira: me está posposto e ligado por hífen a comunique no imperativo afirmativo, caracterizando precisamente a ênclise.",
      "Incorreta. III é falsa porque comunique, me separa inadequadamente o clítico; IV é verdadeira porque a negação favorece a próclise no imperativo negativo."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Todas as construções pronominais são adequadas à norma formal tradicional explicitada, EXCETO:",
      "options": [
        "“Enviar-lhe-ei os dados amanhã.”",
        "“Não lhe enviarei os dados amanhã.”",
        "“Dir-se-ia que houve engano.”",
        "“Nunca enviar-lhe-ei uma cópia.”"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta como EXCETO: mesóclise sem palavra atrativa em futuro do presente.",
        "Incorreta como EXCETO: não atrai próclise antes de enviarei.",
        "Incorreta como EXCETO: mesóclise em futuro do pretérito sem elemento atrativo.",
        "Correta como EXCETO: nunca é negativo e exige “Nunca lhe enviarei uma cópia” no padrão formal."
      ],
      "explanation": "O advérbio nunca atrai o pronome para antes do verbo; a mesóclise não se mantém diante desse elemento negativo.",
      "concept": "A mesóclise é colocação pronominal no interior de futuro sintético do presente ou do pretérito, quando não há elemento que atraia próclise.",
      "trap": "A presença de futuro não é condição suficiente para mesóclise quando há atrativo na mesma oração.",
      "examTip": "Antes de aprovar a forma mesoclítica, procure negativos e relativos anteriores.",
      "newExample": "“Nunca lhes enviaremos os anexos” contém próclise por nunca.",
      "challenge": "Identifique o erro de “Jamais dar-te-ei notícia” no padrão formal pedido e corrija-o.",
      "id": "Q-POR-21-004-04",
      "moduleId": "POR-21",
      "subtopicId": "POR-21-004",
      "topic": "Mesóclise e tempos verbais",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-21-004-04",
    "optionComments": [
      "Incorreta. Enviar-lhe-ei apresenta mesóclise no futuro do presente sem palavra atrativa, com o pronome entre a base infinitiva e a terminação verbal.",
      "Incorreta. Não atrai o clítico lhe para antes de enviarei, impedindo mesóclise nessa construção negativa segundo a norma formal tradicional solicitada.",
      "Incorreta. Dir-se-ia emprega mesóclise no futuro do pretérito sem elemento atrativo; a posição do clítico segue a construção tradicional do tempo verbal.",
      "Correta. É a exceção: nunca atrai próclise e impede a mesóclise no contexto. A forma tradicional esperada é nunca lhe enviarei uma cópia."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Em uma comunicação escrita que adota a norma formal tradicional, qual versão coloca adequadamente o clítico em locução com particípio?",
      "options": [
        "O servidor havia encaminhado-me a declaração.",
        "O servidor havia-me encaminhado a declaração.",
        "O servidor havia encaminhado, me a declaração.",
        "O servidor havia encaminhado me a declaração."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: o pronome me aparece enclítico ao particípio encaminhado.",
        "Correta: o clítico liga-se ao auxiliar havia, sem ênclise ao particípio.",
        "Incorreta: a vírgula não legitima a colocação após o particípio.",
        "Incorreta: coloca me após o particípio sem vínculo sintático ou hífen adequado."
      ],
      "explanation": "No padrão tradicional explicitado, a ênclise ao particípio (“encaminhado-me”) é inadequada. “Havia-me encaminhado” liga o pronome ao auxiliar, com valor de pretérito mais-que-perfeito composto.",
      "concept": "Em locuções verbais a posição do clítico depende do verbo auxiliar, do principal, de atrativos e da tradição normativa; uma mesma ideia pode admitir mais de uma forma.",
      "trap": "A proximidade do particípio encaminhado ao objeto pode tornar natural uma ênclise indevida.",
      "examTip": "Localize o auxiliar e mantenha a ligação do clítico a ele, não ao particípio.",
      "newExample": "“Tinham-nos informado o resultado” é uma ênclise ao auxiliar na tradição formal.",
      "challenge": "Substitua “encaminhado-me” por construção válida com auxiliar sem mudar o pretérito mais-que-perfeito composto.",
      "id": "Q-POR-21-005-02",
      "moduleId": "POR-21",
      "subtopicId": "POR-21-005",
      "topic": "Colocação pronominal em locuções e reescrita",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-21-005-02",
    "optionComments": [
      "Incorreta. Encaminhado é particípio e não admite ênclise no padrão tradicional solicitado; o clítico deve vincular-se adequadamente ao auxiliar, não ao particípio.",
      "Correta. Havia-me encaminhado liga o clítico por ênclise ao auxiliar havia; a locução com particípio expressa pretérito mais-que-perfeito composto e respeita o padrão indicado.",
      "Incorreta. A vírgula não integra a colocação pronominal e separa indevidamente o clítico de sua estrutura verbal; não resolve a posição do pronome na locução.",
      "Incorreta. O pronome aparece isolado após o particípio, sem vínculo adequado ao auxiliar; a norma tradicional pedida não admite essa colocação pós-participial."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Todas as frases apresentam uso adequado da vírgula na norma-padrão, EXCETO:",
      "options": [
        "“Durante a visita, a comissão ouviu os servidores.”",
        "“A comissão, após a visita, reuniu os dados.”",
        "“A comissão, reuniu os dados e elaborou a conclusão.”",
        "“A comissão reuniu os dados e elaborou a conclusão.”"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta como EXCETO: a vírgula isola adjunto temporal deslocado.",
        "Incorreta como EXCETO: duas vírgulas isolam adjunto intercalado.",
        "Correta como EXCETO: a vírgula separa o sujeito “A comissão” do verbo “reuniu” sem termo intercalado.",
        "Incorreta como EXCETO: sujeito único e ações coordenadas sem intercalação admitem ausência de vírgula."
      ],
      "explanation": "A vírgula logo depois de “A comissão” rompe indevidamente a relação entre o sujeito e o verbo reuniu, pois não há intercalação.",
      "concept": "A vírgula não deve separar termos que integram diretamente uma relação sintática essencial, quando não há elemento intercalado.",
      "trap": "A mera possibilidade de pausa oral depois do sujeito não justifica uma vírgula nesse contexto.",
      "examTip": "Verifique se aparece algum trecho intercalado entre o sujeito e o verbo; sem ele, a separação é inadequada.",
      "newExample": "“Após a vistoria, a equipe elaborou o parecer” apresenta circunstância anteposta.",
      "challenge": "Pontue “A equipe após a vistoria entregou a ata”, isolando a intercalação.",
      "id": "Q-POR-20-003-04",
      "moduleId": "POR-20",
      "subtopicId": "POR-20-003",
      "topic": "Restrições: sujeito, verbo e complementos",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-20-003-04",
    "optionComments": [
      "Incorreta. Durante a visita é adjunto adverbial temporal anteposto; a vírgula delimita esse elemento e preserva a ligação sintática entre comissão e ouviu.",
      "Incorreta. Após a visita é adjunto adverbial intercalado; as duas vírgulas delimitam a intercalação sem separar indevidamente sujeito e verbo na estrutura principal.",
      "Correta. É a exceção: a comissão é sujeito de reuniu, e nenhuma expressão intercalada justifica a vírgula. O sinal rompe indevidamente essa ligação sintática.",
      "Incorreta. Reuniu e elaborou são verbos coordenados com o mesmo sujeito, ligados por e; a ausência de vírgula é adequada à estrutura simples apresentada."
    ],
    "notaEditorial": "Revisão individualizada de coesão, ortografia, colocação pronominal e pontuação; gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT098_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut098(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-098 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-098 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-098 contém IDs órfãos');return result;}
