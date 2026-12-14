// AUT-053: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-CONST-08-006-03",
      "moduleId": "CONST-08",
      "subtopicId": "CONST-08-006",
      "topic": "Anterioridade eleitoral",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Lei que efetivamente altera processo eleitoral é publicada dez meses antes do pleito. Qual consequência decorre da literalidade do art. 16?",
      "options": [
        "Só entrará em vigor após um ano.",
        "Aplica-se porque foi publicada antes do pleito.",
        "É definitivamente inválida por ter sido publicada naquele período.",
        "Vigora desde a publicação, mas não se aplica a esse pleito."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Vigência e aplicação são diferentes.",
        "Incorreta: O prazo de um ano impede aplicação.",
        "Incorreta: A norma pode incidir em eleições futuras.",
        "Correta: A eleição ocorre dentro do período protegido."
      ],
      "explanation": "A eleição ocorre dentro do período protegido. Fundamento: CF, art. 16; EC 4/1993",
      "concept": "A anterioridade eleitoral protege previsibilidade e igualdade no processo eleitoral, restringindo aplicação de mudanças próximas ao pleito.",
      "trap": "Tratar anterioridade como invalidade permanente.",
      "examTip": "Não confunda vacatio legis com limitação de aplicabilidade eleitoral.",
      "newExample": "Mudança com antecedência superior a um ano pode ser analisada sem esse impedimento temporal.",
      "challenge": "O que deve ser verificado sobre conteúdo da lei?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 16; EC 4/1993"
    },
    "id": "Q-CONST-08-006-03",
    "optionComments": [
      "Incorreta. A anterioridade do art. 16 não posterga a vigência por um ano; a lei entra em vigor na data de sua publicação.",
      "Incorreta. A publicação antes do pleito não basta para autorizar aplicação, pois dez meses estão compreendidos no período constitucional de anterioridade eleitoral.",
      "Incorreta. A publicação no intervalo protegido não torna a lei definitivamente inválida; a Constituição impede sua aplicação ao pleito abrangido pelo prazo.",
      "Correta. A lei vigora desde a publicação, mas não se aplica à eleição realizada dez meses depois, conforme a regra expressa do art. 16."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-001-01",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-001",
      "topic": "Presidente e Vice-Presidente",
      "type": "ce",
      "difficulty": "media",
      "stem": "O Vice-Presidente sucede ao Presidente em caso de vaga e o substitui em impedimento.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: São hipóteses distintas do art. 79.",
        "Incorreta: A assertiva é verdadeira: São hipóteses distintas do art. 79."
      ],
      "explanation": "São hipóteses distintas do art. 79. Fundamento: CF, arts. 14, § 3º, 76, 79 e 80.",
      "concept": "No presidencialismo brasileiro, o Presidente reúne as funções de chefe de Estado e chefe de governo.",
      "trap": "Trocar sucessão definitiva e substituição temporária.",
      "examTip": "Não confundir Vice com ministro nem auxílio com titularidade.",
      "newExample": "Licença temporária não cria vaga.",
      "challenge": "Quem auxilia o Presidente na direção administrativa?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 14, § 3º, 76, 79 e 80"
    },
    "id": "Q-CONST-17-001-01",
    "optionComments": [
      "Correta. O art. 79 distingue sucessão em caso de vacância definitiva e substituição durante impedimento temporário do Presidente da República pelo Vice-Presidente.",
      "Incorreta. A Constituição atribui ao Vice tanto substituição temporária quanto sucessão definitiva, conforme a natureza do afastamento do titular do Executivo."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-001-02",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-001",
      "topic": "Presidente e Vice-Presidente",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe 1. Presidente; 2. Vice; 3. Ministro a (a) auxílio na direção setorial; (b) titularidade do Executivo federal; (c) sucessão presidencial.",
      "options": [
        "1-b, 2-a, 3-c.",
        "1-b, 2-c, 3-a.",
        "1-a, 2-c, 3-b.",
        "1-c, 2-b, 3-a."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Ministro não é sucessor constitucional.",
        "Correta: Arts. 76 e 79.",
        "Incorreta: Confunde auxílio ministerial e comando.",
        "Incorreta: Inverte titular e sucessor."
      ],
      "explanation": "Arts. 76 e 79. Fundamento: CF, arts. 14, § 3º, 76, 79 e 80.",
      "concept": "No presidencialismo brasileiro, o Presidente reúne as funções de chefe de Estado e chefe de governo.",
      "trap": "Confundir papéis na estrutura federal.",
      "examTip": "Não confundir Vice com ministro nem auxílio com titularidade.",
      "newExample": "Vice convocado para missão diplomática pode auxiliar o titular.",
      "challenge": "É exigida idade mínima de 35 anos para ministro?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 14, § 3º, 76, 79 e 80"
    },
    "id": "Q-CONST-17-001-02",
    "optionComments": [
      "Incorreta. A titularidade presidencial está corretamente associada, mas sucessão compete ao Vice, enquanto Ministros auxiliam na direção setorial da administração federal.",
      "Correta. O Presidente exerce a titularidade do Executivo federal; o Vice sucede em caso de vaga; os Ministros auxiliam na direção administrativa de suas áreas.",
      "Incorreta. A sucessão está corretamente atribuída ao Vice, mas o Presidente é titular do Executivo e o Ministro exerce auxílio na direção setorial.",
      "Incorreta. O auxílio setorial está corretamente associado ao Ministro, mas titularidade presidencial e sucessão pelo Vice foram indevidamente invertidas na alternativa."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-001-03",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-001",
      "topic": "Presidente e Vice-Presidente",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise as condições e funções dos titulares. I. A idade mínima para ambos é 35 anos. II. Presidente e Vice são cargos privativos de brasileiros natos. III. Vice só pode atuar se o Presidente renunciar. Assinale as corretas.",
      "options": [
        "I, II e III.",
        "Apenas I e II.",
        "Apenas I e III.",
        "Apenas II."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: III foi incluída indevidamente. Também substitui e auxilia.",
        "Correta: I: verdadeira — Art. 14, § 3º, VI. II: verdadeira — Art. 12, § 3º. III: falsa — Também substitui e auxilia.",
        "Incorreta: II foi excluída indevidamente. Art. 12, § 3º. III foi incluída indevidamente. Também substitui e auxilia.",
        "Incorreta: I foi excluída indevidamente. Art. 14, § 3º, VI."
      ],
      "explanation": "I: verdadeira — Art. 14, § 3º, VI. II: verdadeira — Art. 12, § 3º. III: falsa — Também substitui e auxilia. Fundamento: CF, arts. 14, § 3º, 76, 79 e 80.",
      "concept": "No presidencialismo brasileiro, o Presidente reúne as funções de chefe de Estado e chefe de governo.",
      "trap": "Confundir elegibilidade e exercício.",
      "examTip": "Não confundir Vice com ministro nem auxílio com titularidade.",
      "newExample": "Vice pode substituir Presidente hospitalizado.",
      "challenge": "Qual é o regime de governo brasileiro?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 14, § 3º, 76, 79 e 80"
    },
    "id": "Q-CONST-17-001-03",
    "optionComments": [
      "Incorreta. I e II são verdadeiras, mas III ignora a substituição presidencial em caso de impedimento e outras atribuições constitucionais do Vice.",
      "Correta. A idade mínima de 35 anos e a nacionalidade nata são exigidas para ambos; III é falsa porque o Vice também substitui o titular em impedimentos.",
      "Incorreta. I é verdadeira, porém III restringe indevidamente a atuação do Vice à renúncia; II também corresponde à reserva constitucional de nacionalidade nata.",
      "Incorreta. II está correta, mas I também: o art. 14, § 3º, VI, a, estabelece idade mínima de trinta e cinco anos para ambos."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-002-01",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-002",
      "topic": "Eleição, mandato, sucessão e substituição",
      "type": "ce",
      "difficulty": "media",
      "stem": "Nas eleições presidenciais, votos brancos e nulos integram a base para calcular maioria absoluta.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A assertiva é falsa: A maioria é calculada sobre votos válidos.",
        "Correta: A maioria é calculada sobre votos válidos."
      ],
      "explanation": "A maioria é calculada sobre votos válidos. Fundamento: CF, arts. 77–83; EC 111/2021.",
      "concept": "A chapa presidencial é eleita conjuntamente, com maioria absoluta dos votos válidos; se necessário, segundo turno entre os dois mais votados.",
      "trap": "Calcular maioria sobre comparecimento geral.",
      "examTip": "A ordem de substituição não transforma presidentes de Casas em titulares definitivos.",
      "newExample": "Se há 100 votos válidos, 51 formam maioria absoluta.",
      "challenge": "Qual é a regra quando ninguém alcança maioria no primeiro turno?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 77–83; EC 111/2021"
    },
    "id": "Q-CONST-17-002-01",
    "optionComments": [
      "Incorreta. O art. 77, § 2º, exclui votos brancos e nulos do cálculo da maioria absoluta necessária à eleição presidencial no primeiro turno.",
      "Correta. A maioria absoluta é calculada sobre votos válidos, desconsiderados brancos e nulos, de modo que essas manifestações não integram a base de cálculo."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-002-03",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-002",
      "topic": "Eleição, mandato, sucessão e substituição",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Avalie as regras de mandato e substituição. I. A posse presidencial decorrente das eleições de 2026 ocorre em 5 de janeiro de 2027. II. Eleitos na dupla vacância completam o período de seus antecessores. III. O primeiro na linha de substituição após o Vice é o presidente do Senado. Assinale a sequência correta.",
      "options": [
        "V, V, F",
        "F, V, F",
        "F, F, F",
        "F, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I: verdadeira — EC 111, art. 5º. II: verdadeira — Art. 81, § 2º. III: falsa — É o presidente da Câmara.",
        "Incorreta: I deveria ser V. EC 111, art. 5º.",
        "Incorreta: I deveria ser V. EC 111, art. 5º. II deveria ser V. Art. 81, § 2º.",
        "Incorreta: I deveria ser V. EC 111, art. 5º. III deveria ser F. É o presidente da Câmara."
      ],
      "explanation": "I: verdadeira — EC 111, art. 5º. II: verdadeira — Art. 81, § 2º. III: falsa — É o presidente da Câmara. Fundamento: CF, arts. 77–83; EC 111/2021.",
      "concept": "A chapa presidencial é eleita conjuntamente, com maioria absoluta dos votos válidos; se necessário, segundo turno entre os dois mais votados.",
      "trap": "Usar a data de posse anterior ou inverter a ordem.",
      "examTip": "A ordem de substituição não transforma presidentes de Casas em titulares definitivos.",
      "newExample": "O presidente da Câmara pode exercer provisoriamente a Presidência.",
      "challenge": "Qual é a terceira autoridade da linha do art. 80?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 77–83; EC 111/2021"
    },
    "id": "Q-CONST-17-002-03",
    "optionComments": [
      "Correta. A sequência V, V, F corresponde à posse em 5/1/2027 conforme EC 111/2021, à conclusão do período pelos eleitos e à precedência do presidente da Câmara.",
      "Incorreta. II é verdadeira e III falsa, mas I também é verdadeira porque a nova data constitucional de posse se aplica às eleições presidenciais de 2026.",
      "Incorreta. I e II são verdadeiras: a posse ocorre em cinco de janeiro de 2027 e os eleitos em dupla vacância completam o período restante.",
      "Incorreta. II está correta, mas III contraria a ordem do art. 80, que começa pelo presidente da Câmara; I também é verdadeira."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-003-01",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-003",
      "topic": "Competências presidenciais",
      "type": "ce",
      "difficulty": "media",
      "stem": "O art. 84, XXIX, introduzido pela EC 142/2026, atribui ao Presidente a fixação da Política Nacional de Inteligência.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A competência presidencial é expressa.",
        "Incorreta: A assertiva é verdadeira: A competência presidencial é expressa."
      ],
      "explanation": "A competência presidencial é expressa. Fundamento: CF, art. 84; arts. 49, X-A e 62; EC 142/2026.",
      "concept": "Presidente tem direção superior da administração federal e competências enumeradas no art. 84.",
      "trap": "Confundir fixação de política e controle congressual.",
      "examTip": "Decreto autônomo não autoriza criar ministério ou aumentar despesa; XXIX não consta da lista delegável.",
      "newExample": "Congresso fiscaliza atividade de inteligência sem ser o titular da atribuição presidencial.",
      "challenge": "Qual dispositivo confere fiscalização ao Congresso?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 84; arts. 49, X-A e 62; EC 142/2026"
    },
    "id": "Q-CONST-17-003-01",
    "optionComments": [
      "Correta. O art. 84, XXIX, incluído pela EC 142/2026, atribui expressamente ao Presidente da República a fixação da Política Nacional de Inteligência.",
      "Incorreta. A competência presidencial foi expressamente acrescentada ao art. 84 e não se confunde com o controle parlamentar da inteligência previsto no art. 49."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-003-02",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-003",
      "topic": "Competências presidenciais",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual ato pode ser praticado por decreto autônomo presidencial, respeitadas as condições constitucionais?",
      "options": [
        "Criação de cargo ocupado por decreto.",
        "Criação de órgão federal sem lei.",
        "Extinção de cargo público federal vago.",
        "Aumento de despesa por reorganização administrativa."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Não é hipótese do VI.",
        "Incorreta: O inciso VI, a, exclui criação de órgãos.",
        "Correta: Art. 84, VI, b.",
        "Incorreta: A alínea a exige ausência de aumento."
      ],
      "explanation": "Art. 84, VI, b. Fundamento: CF, art. 84; arts. 49, X-A e 62; EC 142/2026.",
      "concept": "Presidente tem direção superior da administração federal e competências enumeradas no art. 84.",
      "trap": "Confundir regulamento executivo e decreto autônomo.",
      "examTip": "Decreto autônomo não autoriza criar ministério ou aumentar despesa; XXIX não consta da lista delegável.",
      "newExample": "Reorganização interna que não cria órgãos nem aumenta despesa pode enquadrar-se no VI, a.",
      "challenge": "Qual ato exige lei, mesmo que não aumente despesa?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 84; arts. 49, X-A e 62; EC 142/2026"
    },
    "id": "Q-CONST-17-003-02",
    "optionComments": [
      "Incorreta. O decreto autônomo não autoriza criar cargos públicos; o art. 84, VI, b, permite extinguir funções ou cargos públicos quando vagos.",
      "Incorreta. A reorganização administrativa por decreto autônomo não pode implicar criação ou extinção de órgãos públicos, nos termos do art. 84, VI, a.",
      "Correta. O art. 84, VI, b, autoriza extinguir função ou cargo público federal quando vago, independentemente de lei específica para esse ato.",
      "Incorreta. A competência de organização administrativa por decreto do art. 84, VI, a, exige ausência de aumento de despesa e de criação ou extinção de órgãos."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-003-04",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-003",
      "topic": "Competências presidenciais",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um decreto presidencial reorganiza secretarias internas, cria novo órgão e aumenta despesa. Seu fundamento exclusivo é o art. 84, VI, a. Como avaliar?",
      "options": [
        "É válido por ser decreto de execução de lei, mesmo sem lei.",
        "É válido se houver ratificação do Vice.",
        "É válido porque todo órgão integra a administração federal.",
        "O decreto ultrapassa os limites constitucionais dessa competência."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: A hipótese exige fundamento e limites próprios.",
        "Incorreta: Ratificação não sana o vício.",
        "Incorreta: A restrição é expressa.",
        "Correta: Não pode criar órgãos nem aumentar despesa."
      ],
      "explanation": "Não pode criar órgãos nem aumentar despesa. Fundamento: CF, art. 84; arts. 49, X-A e 62; EC 142/2026.",
      "concept": "Presidente tem direção superior da administração federal e competências enumeradas no art. 84.",
      "trap": "Supor que direção superior implica poder legislativo ilimitado.",
      "examTip": "Decreto autônomo não autoriza criar ministério ou aumentar despesa; XXIX não consta da lista delegável.",
      "newExample": "Reorganização sem criação de órgão e sem aumento pode ser admitida.",
      "challenge": "Qual alínea trata de cargos vagos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 84; arts. 49, X-A e 62; EC 142/2026"
    },
    "id": "Q-CONST-17-003-04",
    "optionComments": [
      "Incorreta. O decreto de execução pressupõe lei a regulamentar; a invocação do art. 84, VI, a, não autoriza criar órgão nem aumentar despesa.",
      "Incorreta. Ratificação pelo Vice-Presidente não afasta as condições constitucionais impostas à organização e ao funcionamento da administração por decreto autônomo.",
      "Incorreta. A integração à administração federal não torna irrestrita a reorganização por decreto: a criação de órgão e o aumento de despesa extrapolam seus limites.",
      "Correta. O art. 84, VI, a, exige ausência de aumento de despesa e de criação ou extinção de órgãos; o decreto descrito viola ambas as condições."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-004-01",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-004",
      "topic": "Responsabilização do Presidente",
      "type": "ce",
      "difficulty": "media",
      "stem": "Uma autorização de dois terços da Câmara equivale à condenação definitiva do Presidente.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A assertiva é falsa: Autorizar não significa julgar.",
        "Correta: Autorizar não significa julgar."
      ],
      "explanation": "Autorizar não significa julgar. Fundamento: CF, arts. 51, I, 52, I e parágrafo único, 85–86.",
      "concept": "Crimes de responsabilidade são infrações político-administrativas contra a Constituição, definidas em lei especial; crimes comuns seguem regime penal.",
      "trap": "Misturar etapas parlamentares.",
      "examTip": "Não confundir autorização e afastamento, nem crime penal e responsabilidade.",
      "newExample": "Câmara autoriza eventual processamento; órgão julgador decide.",
      "challenge": "Qual órgão julga crime comum?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 51, I, 52, I e parágrafo único, 85–86"
    },
    "id": "Q-CONST-17-004-01",
    "optionComments": [
      "Incorreta. A autorização de dois terços da Câmara é requisito para instauração do procedimento, não julgamento definitivo nem condenação do Presidente da República.",
      "Correta. O julgamento compete ao Senado nos crimes de responsabilidade e ao STF nas infrações penais comuns, conforme a disciplina do art. 86."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-004-03",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-004",
      "topic": "Responsabilização do Presidente",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere o afastamento do Presidente. I. Em responsabilidade, o marco é a instauração do processo pelo Senado. II. Após 180 dias sem julgamento, o processo se extingue automaticamente. III. No caso de infração penal comum, o afastamento decorre do recebimento da acusação pelo STF. Assinale as corretas.",
      "options": [
        "Apenas III.",
        "Apenas II e III.",
        "Apenas I e III.",
        "I, II e III."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: I foi excluída indevidamente. Inciso II.",
        "Incorreta: I foi excluída indevidamente. Inciso II. II foi incluída indevidamente. Cessa afastamento, não o processo.",
        "Correta: I: verdadeira — Inciso II. II: falsa — Cessa afastamento, não o processo. III: verdadeira — Art. 86, § 1º, I.",
        "Incorreta: II foi incluída indevidamente. Cessa afastamento, não o processo."
      ],
      "explanation": "I: verdadeira — Inciso II. II: falsa — Cessa afastamento, não o processo. III: verdadeira — Art. 86, § 1º, I. Fundamento: CF, arts. 51, I, 52, I e parágrafo único, 85–86.",
      "concept": "Crimes de responsabilidade são infrações político-administrativas contra a Constituição, definidas em lei especial; crimes comuns seguem regime penal.",
      "trap": "Confundir prazo de suspensão e duração processual.",
      "examTip": "Não confundir autorização e afastamento, nem crime penal e responsabilidade.",
      "newExample": "Após 180 dias, pode haver retorno presidencial com processo em curso.",
      "challenge": "A votação da Câmara sozinha produz suspensão?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 51, I, 52, I e parágrafo único, 85–86"
    },
    "id": "Q-CONST-17-004-03",
    "optionComments": [
      "Incorreta. III é verdadeira, mas I também: nos crimes de responsabilidade, o afastamento decorre da instauração do processo pelo Senado Federal.",
      "Incorreta. III está correta, porém II confunde cessação do afastamento com extinção do processo; I também é verdadeira conforme art. 86, § 1º.",
      "Correta. I e III reproduzem os marcos do art. 86, § 1º; II é falsa porque o decurso de 180 dias encerra o afastamento, sem impedir prosseguimento do processo.",
      "Incorreta. I e III são verdadeiras, mas II contraria o art. 86, § 2º, que determina cessação do afastamento sem prejuízo do regular prosseguimento."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-005-01",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-005",
      "topic": "Ministros de Estado",
      "type": "ce",
      "difficulty": "media",
      "stem": "Todo Ministro de Estado deve necessariamente ser brasileiro nato.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A assertiva é falsa: A exigência específica recai sobre ministro da Defesa.",
        "Correta: A exigência específica recai sobre ministro da Defesa."
      ],
      "explanation": "A exigência específica recai sobre ministro da Defesa. Fundamento: CF, arts. 84, I, 87 e 88; art. 50.",
      "concept": "Ministros são auxiliares presidenciais nomeados e exonerados pelo Presidente.",
      "trap": "Generalizar nacionalidade originária.",
      "examTip": "Não estender a exigência de brasileiro nato da Defesa a todos os ministros.",
      "newExample": "Brasileiro naturalizado pode exercer ministério não reservado a nato se preencher demais requisitos.",
      "challenge": "Qual ministério é reservado a nato?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 84, I, 87 e 88; art. 50"
    },
    "id": "Q-CONST-17-005-01",
    "optionComments": [
      "Incorreta. O art. 87 admite brasileiros que preencham seus requisitos, enquanto o art. 12, § 3º, VII, reserva especificamente a pasta da Defesa aos natos.",
      "Correta. A nacionalidade nata não é requisito geral de todos os cargos ministeriais; a reserva constitucional específica recai sobre o Ministro de Estado da Defesa."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-005-03",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-005",
      "topic": "Ministros de Estado",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue as competências ministeriais. I. Ministro dispõe de competência ordinária para editar emenda constitucional. II. Expedir instruções para execução de leis, decretos e regulamentos é atribuição expressa. III. Orientar e supervisionar órgãos federais da própria área é atribuição ministerial. Assinale a sequência correta.",
      "options": [
        "F, F, F",
        "V, V, F",
        "F, F, V",
        "F, V, V"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: II deveria ser V. Inciso II. III deveria ser V. Art. 87, parágrafo único.",
        "Incorreta: I deveria ser F. Não integra os proponentes do art. 60 por ocupar ministério. III deveria ser V. Art. 87, parágrafo único.",
        "Incorreta: II deveria ser V. Inciso II.",
        "Correta: I: falsa — Não integra os proponentes do art. 60 por ocupar ministério. II: verdadeira — Inciso II. III: verdadeira — Art. 87, parágrafo único."
      ],
      "explanation": "I: falsa — Não integra os proponentes do art. 60 por ocupar ministério. II: verdadeira — Inciso II. III: verdadeira — Art. 87, parágrafo único. Fundamento: CF, arts. 84, I, 87 e 88; art. 50.",
      "concept": "Ministros são auxiliares presidenciais nomeados e exonerados pelo Presidente.",
      "trap": "Atribuir poder constituinte ao auxiliar presidencial.",
      "examTip": "Não estender a exigência de brasileiro nato da Defesa a todos os ministros.",
      "newExample": "Ministro envia relatório de gestão anual ao Presidente.",
      "challenge": "Qual inciso prevê relatório?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 84, I, 87 e 88; art. 50"
    },
    "id": "Q-CONST-17-005-03",
    "optionComments": [
      "Incorreta. I é falsa porque ministro não possui iniciativa ordinária de PEC; II e III são verdadeiras por corresponderem às atribuições enumeradas no art. 87.",
      "Incorreta. I é falsa porque ministro não edita emenda constitucional; II é verdadeira pela competência de expedir instruções e III também é verdadeira.",
      "Incorreta. I é falsa, mas II é verdadeira: expedir instruções para execução de leis, decretos e regulamentos é atribuição expressamente prevista no art. 87.",
      "Correta. A sequência F, V, V distingue ausência de competência para editar emenda constitucional e atribuições ministeriais de instrução, orientação, coordenação e supervisão administrativa."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-17-006-03",
      "moduleId": "CONST-17",
      "subtopicId": "CONST-17-006",
      "topic": "Conselhos da República e de Defesa Nacional",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Sobre os Conselhos, avalie as proposições. I. Vice-Presidente integra os dois órgãos. II. O Conselho de Defesa Nacional se manifesta sobre declaração de guerra e celebração da paz. III. O Conselho da República inclui cidadãos brasileiros natos. Assinale as corretas.",
      "options": [
        "Apenas I e III.",
        "Apenas III.",
        "Apenas I e II.",
        "I, II e III."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: II foi excluída indevidamente. Art. 91, § 1º, I.",
        "Incorreta: I foi excluída indevidamente. Arts. 89 e 91. II foi excluída indevidamente. Art. 91, § 1º, I.",
        "Incorreta: III foi excluída indevidamente. Art. 89, VII.",
        "Correta: I: verdadeira — Arts. 89 e 91. II: verdadeira — Art. 91, § 1º, I. III: verdadeira — Art. 89, VII."
      ],
      "explanation": "I: verdadeira — Arts. 89 e 91. II: verdadeira — Art. 91, § 1º, I. III: verdadeira — Art. 89, VII. Fundamento: CF, arts. 89–91.",
      "concept": "O Conselho da República é órgão superior de consulta; o Conselho de Defesa Nacional é consultivo em soberania nacional e defesa do Estado democrático.",
      "trap": "Presumir que sempre há uma proposição falsa.",
      "examTip": "Uma opinião consultiva não é autorização legislativa nem decisão final.",
      "newExample": "Presidentes da Câmara e do Senado participam dos dois órgãos.",
      "challenge": "Qual Conselho possui comandantes militares?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 89–91"
    },
    "id": "Q-CONST-17-006-03",
    "optionComments": [
      "Incorreta. I e III são verdadeiras, mas II também: o Conselho de Defesa Nacional opina nas hipóteses de declaração de guerra e celebração da paz.",
      "Incorreta. III está correta, porém I também porque o Vice integra os dois Conselhos, e II corresponde à atribuição consultiva do Conselho de Defesa Nacional.",
      "Incorreta. I e II são verdadeiras, mas III também: o art. 89, VII, prevê participação de seis cidadãos brasileiros natos no Conselho da República.",
      "Correta. As três proposições correspondem aos arts. 89 e 91: Vice integra ambos os Conselhos, Defesa Nacional opina sobre guerra e paz, e República inclui cidadãos natos."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-18-001-02",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-001",
      "topic": "Estrutura do Poder Judiciário",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual órgão figura expressamente no rol do Judiciário e exerce controle administrativo e financeiro?",
      "options": [
        "Conselho Nacional do Ministério Público.",
        "Tribunal de Contas da União.",
        "Advocacia-Geral da União.",
        "Conselho Nacional de Justiça."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Integra disciplina do MP.",
        "Incorreta: Órgão de controle externo.",
        "Incorreta: Função essencial à Justiça.",
        "Correta: Arts. 92 e 103-B."
      ],
      "explanation": "Arts. 92 e 103-B. Fundamento: CF, arts. 92–94, 96 e 99.",
      "concept": "O Judiciário é organizado em órgãos nacionais, federais especializados e justiça comum estadual; CNJ é órgão de controle, não instância recursal jurisdicional.",
      "trap": "Confundir órgãos autônomos e Poderes.",
      "examTip": "TCU e Ministério Público não são órgãos do art. 92.",
      "newExample": "CNJ pode examinar reclamação disciplinar de magistrado.",
      "challenge": "Qual artigo assegura autonomia administrativa e financeira?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 92–94, 96 e 99"
    },
    "id": "Q-CONST-18-001-02",
    "optionComments": [
      "Incorreta. O CNMP exerce controle administrativo e financeiro do Ministério Público nos termos do art. 130-A, não integra o rol de órgãos judiciais do art. 92.",
      "Incorreta. O TCU auxilia o Congresso no controle externo, conforme art. 71, sem integrar o Poder Judiciário ou exercer o controle administrativo próprio do CNJ.",
      "Incorreta. A AGU representa a União e exerce consultoria jurídica do Executivo federal, nos termos do art. 131, não compondo o rol do Judiciário.",
      "Correta. O CNJ integra o rol de órgãos do Judiciário pelo art. 92, I-A, e exerce controle administrativo, financeiro e disciplinar conforme o art. 103-B."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT053_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut053(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-053 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-053 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-053 contém IDs órfãos');return result;}
