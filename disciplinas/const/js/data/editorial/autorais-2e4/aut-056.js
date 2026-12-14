// AUT-056: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-CONST-22-004-03",
      "moduleId": "CONST-22",
      "subtopicId": "CONST-22-004",
      "topic": "Saúde e SUS",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Classifique as proposições. I. Ações de saúde têm relevância pública. II. Entidades sem fins lucrativos têm preferência na participação complementar. III. A prioridade preventiva exclui necessariamente serviços assistenciais. Assinale a sequência correta.",
      "options": [
        "F, V, F",
        "F, F, F",
        "V, V, F",
        "V, F, F"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: I deveria ser V. Art. 197.",
        "Incorreta: I deveria ser V. Art. 197. II deveria ser V. Art. 199, § 1º.",
        "Correta: I: verdadeira — Art. 197. II: verdadeira — Art. 199, § 1º. III: falsa — Art. 198, II não os exclui.",
        "Incorreta: II deveria ser V. Art. 199, § 1º."
      ],
      "explanation": "I: verdadeira — Art. 197. II: verdadeira — Art. 199, § 1º. III: falsa — Art. 198, II não os exclui. Fundamento: CF, arts. 196–200; EC 140/2026.",
      "concept": "SUS é sistema público de saúde, distinto de previdência contributiva.",
      "trap": "Confundir complementaridade e privatização obrigatória.",
      "examTip": "Prioridade preventiva não significa eliminar assistência curativa.",
      "newExample": "Contrato de serviço complementar observa normas públicas.",
      "challenge": "Que artigo lista atribuições do SUS?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 196–200; EC 140/2026"
    },
    "id": "Q-CONST-22-004-03",
    "optionComments": [
      "Incorreta. I é verdadeira pelo art. 197, que reconhece relevância pública das ações e serviços de saúde; II é verdadeira e III contraria a integralidade.",
      "Incorreta. I e II são verdadeiras: ações de saúde têm relevância pública e entidades filantrópicas e sem fins lucrativos têm preferência na participação complementar.",
      "Correta. I decorre do art. 197 e II do art. 199, § 1º; III é falsa porque a prioridade preventiva não elimina os serviços assistenciais.",
      "Incorreta. I é verdadeira e III falsa, porém II também é verdadeira: a Constituição estabelece preferência às entidades filantrópicas e sem fins lucrativos na participação complementar."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-22-004-04",
      "moduleId": "CONST-22",
      "subtopicId": "CONST-22-004",
      "topic": "Saúde e SUS",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Gestor propõe suspender atendimento curativo do SUS sob argumento de prioridade constitucional das atividades preventivas. Qual interpretação?",
      "options": [
        "A prioridade das ações preventivas não exclui serviços assistenciais.",
        "O acesso a serviços curativos exige contribuição prévia ao RGPS.",
        "Os serviços curativos devem ser prestados exclusivamente pelo setor privado.",
        "A prioridade constitucional exige suspender os atendimentos curativos."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A integralidade do SUS abrange atividades preventivas e serviços assistenciais. O art. 198, II, dá prioridade às primeiras sem excluir os segundos.",
        "Incorreta: Saúde tem acesso universal.",
        "Incorreta: Não há essa restrição.",
        "Incorreta: O dispositivo rejeita exclusão."
      ],
      "explanation": "A integralidade do SUS abrange atividades preventivas e serviços assistenciais. O art. 198, II, dá prioridade às primeiras sem excluir os segundos. Fundamento: CF, arts. 196–200; EC 140/2026.",
      "concept": "SUS é sistema público de saúde, distinto de previdência contributiva.",
      "trap": "Confundir prioridade e exclusividade.",
      "examTip": "Prioridade preventiva não significa eliminar assistência curativa.",
      "newExample": "Prevenção e assistência podem coexistir na rede regionalizada.",
      "challenge": "Qual é a diretriz correspondente?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 196–200; EC 140/2026"
    },
    "id": "Q-CONST-22-004-04",
    "optionComments": [
      "Correta. O art. 198, II, estabelece atendimento integral, com prioridade para atividades preventivas, sem prejuízo dos serviços assistenciais, preservando a dimensão curativa.",
      "Incorreta. O acesso à saúde é universal e igualitário nos termos do art. 196, independentemente de contribuição prévia ao regime previdenciário.",
      "Incorreta. A participação privada no SUS é complementar nas condições constitucionais; não existe exclusividade privada para a prestação dos serviços curativos.",
      "Incorreta. A prioridade preventiva orienta a organização dos serviços, mas o próprio art. 198, II, proíbe interpretá-la como exclusão da assistência."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-22-005-01",
      "moduleId": "CONST-22",
      "subtopicId": "CONST-22-005",
      "topic": "Previdência e assistência social",
      "type": "ce",
      "difficulty": "media",
      "stem": "Assistência social depende necessariamente de contribuições previdenciárias anteriores.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A assertiva é falsa: Art. 203 dispensa contribuição.",
        "Correta: Art. 203 dispensa contribuição."
      ],
      "explanation": "Art. 203 dispensa contribuição. Fundamento: CF, arts. 201–204; EC 103/2019 e EC 140/2026.",
      "concept": "Previdência protege riscos sociais nos termos contributivos; assistência atende necessidades sociais sob critérios legais.",
      "trap": "Confundir benefício assistencial e previdenciário.",
      "examTip": "Não confundir BPC com aposentadoria nem presumir concessão automática.",
      "newExample": "Pessoa com deficiência pode preencher requisitos legais sem filiação prévia.",
      "challenge": "Qual é o valor constitucional do BPC?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 201–204; EC 103/2019 e EC 140/2026"
    },
    "id": "Q-CONST-22-005-01",
    "optionComments": [
      "Incorreta. O art. 203 assegura assistência social a quem dela necessitar, independentemente de contribuição à seguridade social, distinguindo-a da previdência contributiva.",
      "Correta. A assistência social possui caráter não contributivo; o acesso depende dos requisitos próprios da prestação, não de recolhimentos previdenciários anteriores."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-22-005-03",
      "moduleId": "CONST-22",
      "subtopicId": "CONST-22-005",
      "topic": "Previdência e assistência social",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Examine previdência e assistência. I. RGPS observa equilíbrio financeiro e atuarial. II. Toda prestação assistencial é aposentadoria. III. Assistência contempla proteção à família. Assinale as corretas.",
      "options": [
        "Apenas II.",
        "Apenas I.",
        "I, II e III.",
        "Apenas I e III."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: I foi excluída indevidamente. Art. 201. II foi incluída indevidamente. Regimes e finalidades diferentes. III foi excluída indevidamente. Art. 203.",
        "Incorreta: III foi excluída indevidamente. Art. 203.",
        "Incorreta: II foi incluída indevidamente. Regimes e finalidades diferentes.",
        "Correta: I: verdadeira — Art. 201. II: falsa — Regimes e finalidades diferentes. III: verdadeira — Art. 203."
      ],
      "explanation": "I: verdadeira — Art. 201. II: falsa — Regimes e finalidades diferentes. III: verdadeira — Art. 203. Fundamento: CF, arts. 201–204; EC 103/2019 e EC 140/2026.",
      "concept": "Previdência protege riscos sociais nos termos contributivos; assistência atende necessidades sociais sob critérios legais.",
      "trap": "Usar nomes de benefícios como sinônimos.",
      "examTip": "Não confundir BPC com aposentadoria nem presumir concessão automática.",
      "newExample": "Assistência pode envolver serviços e benefícios.",
      "challenge": "Qual artigo rege organização assistencial?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 201–204; EC 103/2019 e EC 140/2026"
    },
    "id": "Q-CONST-22-005-03",
    "optionComments": [
      "Incorreta. II é falsa porque assistência social não se confunde com aposentadoria previdenciária; I e III correspondem aos arts. 201 e 203.",
      "Incorreta. I é verdadeira pelo equilíbrio financeiro e atuarial exigido do RGPS, mas III também: a proteção à família é objetivo da assistência social.",
      "Incorreta. I e III são verdadeiras, mas II confunde prestações assistenciais não contributivas com benefícios previdenciários, que possuem disciplina constitucional distinta.",
      "Correta. I decorre do art. 201 e III do art. 203, I; II é falsa porque nem toda prestação assistencial possui natureza de aposentadoria."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-22-006-03",
      "moduleId": "CONST-22",
      "subtopicId": "CONST-22-006",
      "topic": "Educação, cultura e desporto",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue as proposições. I. Desporto formal e não formal recebe fomento estatal. II. Patrimônio cultural pode ser material ou imaterial. III. A CF exige apenas 18% da receita de impostos de Municípios para educação. Assinale a sequência correta.",
      "options": [
        "V, V, F",
        "V, V, V",
        "F, V, V",
        "V, F, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I: verdadeira — Art. 217. II: verdadeira — Art. 216. III: falsa — Art. 212 prevê 25%.",
        "Incorreta: III deveria ser F. Art. 212 prevê 25%.",
        "Incorreta: I deveria ser V. Art. 217. III deveria ser F. Art. 212 prevê 25%.",
        "Incorreta: II deveria ser V. Art. 216. III deveria ser F. Art. 212 prevê 25%."
      ],
      "explanation": "I: verdadeira — Art. 217. II: verdadeira — Art. 216. III: falsa — Art. 212 prevê 25%. Fundamento: CF, arts. 205–217; art. 212-A; EC 108/2020.",
      "concept": "Educação busca desenvolvimento da pessoa, cidadania e qualificação para trabalho; cultura e desporto também recebem proteção constitucional.",
      "trap": "Confundir pisos por ente e restringir patrimônio a imóveis.",
      "examTip": "Não confundir prioridade federativa com competência exclusiva.",
      "newExample": "Tradições e formas de expressão podem integrar patrimônio cultural.",
      "challenge": "Qual mínimo corresponde à União?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 205–217; art. 212-A; EC 108/2020"
    },
    "id": "Q-CONST-22-006-03",
    "optionComments": [
      "Correta. I corresponde ao art. 217, II ao art. 216 e III é falsa porque o mínimo municipal de aplicação em educação é vinte e cinco por cento.",
      "Incorreta. I e II são verdadeiras, mas III confunde o mínimo de dezoito por cento da União com o mínimo de vinte e cinco por cento dos Municípios.",
      "Incorreta. I é verdadeira porque o Estado fomenta práticas desportivas formais e não formais; III é falsa pelo percentual municipal do art. 212.",
      "Incorreta. II também é verdadeira, pois o patrimônio cultural abrange bens materiais e imateriais; III contraria o mínimo municipal de vinte e cinco por cento."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-22-007-03",
      "moduleId": "CONST-22",
      "subtopicId": "CONST-22-007",
      "topic": "Meio ambiente",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Examine as responsabilidades ambientais. I. Sanções administrativas e penais não afastam necessidade de reparar dano. II. Exploração de recursos minerais gera dever de recuperar ambiente degradado. III. Somente pessoas físicas podem sofrer sanções por condutas lesivas. Assinale as corretas.",
      "options": [
        "Apenas II.",
        "Apenas I.",
        "Apenas I e II.",
        "I, II e III."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: I foi excluída indevidamente. § 3º.",
        "Incorreta: II foi excluída indevidamente. § 2º.",
        "Correta: I: verdadeira — § 3º. II: verdadeira — § 2º. III: falsa — O texto inclui pessoas jurídicas.",
        "Incorreta: III foi incluída indevidamente. O texto inclui pessoas jurídicas."
      ],
      "explanation": "I: verdadeira — § 3º. II: verdadeira — § 2º. III: falsa — O texto inclui pessoas jurídicas. Fundamento: CF, art. 225.",
      "concept": "Meio ambiente equilibrado é bem de uso comum e essencial à qualidade de vida.",
      "trap": "Confundir responsabilidade e reparação.",
      "examTip": "A obrigação de reparar pode coexistir com outras sanções.",
      "newExample": "Uma multa não substitui automaticamente recuperação ambiental.",
      "challenge": "Qual princípio econômico também protege ambiente?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 225"
    },
    "id": "Q-CONST-22-007-03",
    "optionComments": [
      "Incorreta. II é verdadeira pelo art. 225, § 2º, mas I também: a obrigação de reparar o dano independe das sanções penais e administrativas.",
      "Incorreta. I está correta, porém II também: a exploração mineral implica obrigação de recuperar o meio ambiente degradado, conforme solução técnica exigida pelo órgão competente.",
      "Correta. I corresponde ao art. 225, § 3º, e II ao § 2º; III é falsa porque pessoas físicas e jurídicas podem sofrer sanções.",
      "Incorreta. I e II são verdadeiras, mas III restringe indevidamente a responsabilização, pois o § 3º inclui expressamente pessoas físicas e jurídicas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-22-008-01",
      "moduleId": "CONST-22",
      "subtopicId": "CONST-22-008",
      "topic": "Família, infância, juventude, idosos e povos indígenas",
      "type": "ce",
      "difficulty": "media",
      "stem": "O dever de assegurar prioridade absoluta às crianças e adolescentes pertence apenas aos pais.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A assertiva é falsa: Art. 227 inclui família, sociedade e Estado.",
        "Correta: Art. 227 inclui família, sociedade e Estado."
      ],
      "explanation": "Art. 227 inclui família, sociedade e Estado. Fundamento: CF, arts. 226–232.",
      "concept": "A ordem social protege família, desenvolvimento integral, dignidade na velhice e diversidade cultural.",
      "trap": "Restringir dever de proteção.",
      "examTip": "Direitos indígenas originários não nascem apenas de ato de demarcação.",
      "newExample": "Serviços públicos devem considerar a prioridade constitucional.",
      "challenge": "Que grupo também consta do art. 227?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 226–232"
    },
    "id": "Q-CONST-22-008-01",
    "optionComments": [
      "Incorreta. O art. 227 atribui o dever de assegurar direitos com absoluta prioridade à família, à sociedade e ao Estado, não exclusivamente aos pais.",
      "Correta. A responsabilidade pela proteção integral de crianças e adolescentes é compartilhada constitucionalmente entre família, sociedade e Estado, conforme o art. 227."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-22-008-03",
      "moduleId": "CONST-22",
      "subtopicId": "CONST-22-008",
      "topic": "Família, infância, juventude, idosos e povos indígenas",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue as proposições. I. A União tem atribuição constitucional de demarcar terras tradicionalmente ocupadas por indígenas. II. O art. 230 prevê gratuidade do transporte coletivo urbano aos maiores de 65 anos. III. Filhos maiores não têm dever de amparar pais idosos ou carentes. Assinale a sequência correta.",
      "options": [
        "V, V, V",
        "F, V, F",
        "V, F, F",
        "V, V, F"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: III deveria ser F. Art. 229 prevê o dever.",
        "Incorreta: I deveria ser V. Art. 231.",
        "Incorreta: II deveria ser V. § 2º.",
        "Correta: I: verdadeira — Art. 231. II: verdadeira — § 2º. III: falsa — Art. 229 prevê o dever."
      ],
      "explanation": "I: verdadeira — Art. 231. II: verdadeira — § 2º. III: falsa — Art. 229 prevê o dever. Fundamento: CF, arts. 226–232.",
      "concept": "A ordem social protege família, desenvolvimento integral, dignidade na velhice e diversidade cultural.",
      "trap": "Ignorar deveres intergeracionais.",
      "examTip": "Direitos indígenas originários não nascem apenas de ato de demarcação.",
      "newExample": "Proteção da velhice envolve Estado, família e sociedade.",
      "challenge": "Qual artigo trata de dever dos filhos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 226–232"
    },
    "id": "Q-CONST-22-008-03",
    "optionComments": [
      "Incorreta. I e II são verdadeiras, mas III contraria o art. 229, que atribui aos filhos maiores o dever de ajudar e amparar os pais nas situações previstas.",
      "Incorreta. I é verdadeira porque o art. 231 atribui à União a demarcação das terras tradicionalmente ocupadas pelos indígenas, além de protegê-las.",
      "Incorreta. II é verdadeira: o art. 230, § 2º, assegura gratuidade dos transportes coletivos urbanos aos maiores de sessenta e cinco anos.",
      "Correta. I corresponde ao art. 231 e II ao art. 230, § 2º; III é falsa porque o art. 229 prevê o dever dos filhos maiores de amparar os pais."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-03-001-01",
      "moduleId": "CONST-03",
      "subtopicId": "CONST-03-001",
      "topic": "Fundamentos da República",
      "type": "ce",
      "difficulty": "media",
      "stem": "O pluralismo político integra os fundamentos da República.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: É fundamento do art. 1º, V.",
        "Incorreta: Não se limita aos objetivos ou aos princípios internacionais."
      ],
      "explanation": "É fundamento do art. 1º, V. Fundamento: CF, art. 1º, I–V.",
      "concept": "Os fundamentos da República Federativa do Brasil são bases estruturantes do Estado democrático e constam do art. 1º.",
      "trap": "Trocar categorias dos arts. 1º a 4º.",
      "examTip": "A banca mistura desenvolvimento nacional, defesa da paz e pluralismo político; confira o artigo de cada expressão.",
      "newExample": "Permitir diversidade de projetos políticos expressa pluralismo.",
      "challenge": "Qual fundamento se liga à proteção da pessoa?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 1º, I–V."
    },
    "id": "Q-CONST-03-001-01",
    "optionComments": [
      "Correta. O pluralismo político integra expressamente os fundamentos da República Federativa do Brasil, nos termos do inciso V do art. 1º da Constituição.",
      "Incorreta. O pluralismo político não é apenas objetivo programático ou princípio internacional; constitui fundamento constitucional expresso da República no art. 1º, V."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-03-001-03",
      "moduleId": "CONST-03",
      "subtopicId": "CONST-03-001",
      "topic": "Fundamentos da República",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe 1. Fundamento; 2. Objetivo; 3. Princípio internacional a (a) prevalência dos direitos humanos; (b) dignidade da pessoa humana; (c) redução das desigualdades regionais.",
      "options": [
        "1-c, 2-b, 3-a",
        "1-b, 2-c, 3-a",
        "1-a, 2-b, 3-c",
        "1-b, 2-a, 3-c"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Inverte fundamento e objetivo.",
        "Correta: Separa os arts. 1º, 3º e 4º.",
        "Incorreta: Troca as três categorias.",
        "Incorreta: Inverte objetivo e princípio internacional."
      ],
      "explanation": "Separa os arts. 1º, 3º e 4º. Fundamento: CF, art. 1º, I–V.",
      "concept": "Os fundamentos da República Federativa do Brasil são bases estruturantes do Estado democrático e constam do art. 1º.",
      "trap": "Classificar pela afinidade temática em vez do texto.",
      "examTip": "A banca mistura desenvolvimento nacional, defesa da paz e pluralismo político; confira o artigo de cada expressão.",
      "newExample": "Combate à pobreza é objetivo mesmo relacionado à dignidade.",
      "challenge": "Classifique a concessão de asilo político.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 1º, I–V."
    },
    "id": "Q-CONST-03-001-03",
    "optionComments": [
      "Incorreta. A prevalência dos direitos humanos está corretamente associada às relações internacionais, mas redução das desigualdades é objetivo e dignidade é fundamento.",
      "Correta. A dignidade da pessoa humana integra o art. 1º, III; redução das desigualdades, o art. 3º, III; prevalência dos direitos humanos, o art. 4º, II.",
      "Incorreta. A prevalência dos direitos humanos é princípio internacional, não fundamento do art. 1º; dignidade é fundamento e redução das desigualdades é objetivo.",
      "Incorreta. A dignidade está corretamente associada ao fundamento, mas prevalência dos direitos humanos é princípio internacional e redução das desigualdades é objetivo constitucional."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-03-002-01",
      "moduleId": "CONST-03",
      "subtopicId": "CONST-03-002",
      "topic": "Soberania popular e democracia",
      "type": "ce",
      "difficulty": "media",
      "stem": "O poder pode ser exercido pelo povo diretamente ou por representantes eleitos.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: É a previsão do art. 1º, parágrafo único.",
        "Incorreta: A CF combina representação e participação direta."
      ],
      "explanation": "É a previsão do art. 1º, parágrafo único. Fundamento: CF, arts. 1º, parágrafo único, e 14.",
      "concept": "Democracia constitucional combina representação e instrumentos de participação direta. A titularidade do poder pertence ao povo.",
      "trap": "Reduzir democracia a eleição de representantes.",
      "examTip": "Não confunda titular do poder com seus representantes, ou consulta com apresentação de proposta.",
      "newExample": "Uma consulta popular pode coexistir com o Congresso eleito.",
      "challenge": "Quais os três instrumentos do art. 14?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 1º, parágrafo único, e 14."
    },
    "id": "Q-CONST-03-002-01",
    "optionComments": [
      "Correta. O art. 1º, parágrafo único, estabelece que todo poder emana do povo, exercido mediante representantes eleitos ou diretamente, nos termos constitucionais.",
      "Incorreta. A soberania popular não se restringe à representação eletiva; a Constituição admite exercício direto, como plebiscito, referendo e iniciativa popular."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-03-003-01",
      "moduleId": "CONST-03",
      "subtopicId": "CONST-03-003",
      "topic": "Separação e harmonia dos Poderes",
      "type": "ce",
      "difficulty": "media",
      "stem": "A separação dos Poderes exige que cada um exerça exclusivamente sua função típica.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Independência não elimina funções atípicas.",
        "Correta: Há competências atípicas constitucionalmente reconhecidas."
      ],
      "explanation": "Há competências atípicas constitucionalmente reconhecidas. Fundamento: CF, arts. 2º, 49, 62, 70 e 92.",
      "concept": "O art. 2º identifica Legislativo, Executivo e Judiciário como Poderes independentes e harmônicos. Cada um possui funções predominantes e competências constitucionalmente atribuídas.",
      "trap": "Confundir predominância e exclusividade.",
      "examTip": "Na prova, desconfie de exclusividade absoluta das funções e de afirmações de hierarquia geral entre os Poderes.",
      "newExample": "O Judiciário gerencia seus serviços administrativos.",
      "challenge": "Qual é a função típica do Judiciário?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 2º, 49, 62, 70 e 92."
    },
    "id": "Q-CONST-03-003-01",
    "optionComments": [
      "Incorreta. A separação dos Poderes não impõe exclusividade funcional absoluta; a Constituição admite funções atípicas e mecanismos recíprocos de controle entre Poderes independentes.",
      "Correta. Além de suas funções típicas, os Poderes exercem atribuições atípicas constitucionalmente previstas, sem que isso elimine sua independência e harmonia."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-03-003-02",
      "moduleId": "CONST-03",
      "subtopicId": "CONST-03-003",
      "topic": "Separação e harmonia dos Poderes",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe 1. Legislativo; 2. Executivo; 3. Judiciário às funções típicas (a) jurisdição; (b) administração governamental; (c) legislar e fiscalizar.",
      "options": [
        "1-c, 2-b, 3-a",
        "1-b, 2-c, 3-a",
        "1-a, 2-b, 3-c",
        "1-c, 2-a, 3-b"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Relaciona as funções predominantes.",
        "Incorreta: Troca Legislativo e Executivo.",
        "Incorreta: Troca Legislativo e Judiciário.",
        "Incorreta: Troca Executivo e Judiciário."
      ],
      "explanation": "Relaciona as funções predominantes. Fundamento: CF, arts. 2º, 49, 62, 70 e 92.",
      "concept": "O art. 2º identifica Legislativo, Executivo e Judiciário como Poderes independentes e harmônicos. Cada um possui funções predominantes e competências constitucionalmente atribuídas.",
      "trap": "Classificar função atípica como predominante.",
      "examTip": "Na prova, desconfie de exclusividade absoluta das funções e de afirmações de hierarquia geral entre os Poderes.",
      "newExample": "A Câmara exerce fiscalização política e financeira.",
      "challenge": "Que função atípica pode exercer um tribunal?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 2º, 49, 62, 70 e 92."
    },
    "id": "Q-CONST-03-003-02",
    "optionComments": [
      "Correta. Legislativo exerce tipicamente legislação e fiscalização; Executivo, administração governamental; Judiciário, jurisdição, sem excluir atribuições atípicas previstas na Constituição.",
      "Incorreta. A jurisdição foi associada corretamente ao Judiciário, mas a administração governamental é típica do Executivo e legislar e fiscalizar do Legislativo.",
      "Incorreta. A administração governamental corresponde ao Executivo, porém legislar e fiscalizar são funções típicas do Legislativo e jurisdição é função típica do Judiciário.",
      "Incorreta. O Legislativo foi corretamente associado à legislação e fiscalização, mas a alternativa inverte as funções típicas de administração governamental e jurisdição."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-03-003-03",
      "moduleId": "CONST-03",
      "subtopicId": "CONST-03-003",
      "topic": "Separação e harmonia dos Poderes",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um tribunal compra equipamentos e realiza concurso para seu quadro. Qual interpretação é adequada?",
      "options": [
        "Função jurisdicional típica, pela gestão dos equipamentos.",
        "Função administrativa sob subordinação ao Executivo.",
        "Função legislativa típica, pela seleção do quadro.",
        "Função administrativa atípica, com autonomia do tribunal."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Compra administrativa não é decisão jurisdicional.",
        "Incorreta: Autonomia administrativa não implica hierarquia entre Poderes.",
        "Incorreta: Gerir pessoal e bens não equivale a editar leis.",
        "Correta: Gerir compras e pessoal é função administrativa, ainda que exercida pelo Judiciário. A função típica jurisdicional não exclui outras atribuições."
      ],
      "explanation": "Gerir compras e pessoal é função administrativa, ainda que exercida pelo Judiciário. A função típica jurisdicional não exclui outras atribuições. Fundamento: CF, arts. 2º, 49, 62, 70 e 92.",
      "concept": "O art. 2º identifica Legislativo, Executivo e Judiciário como Poderes independentes e harmônicos. Cada um possui funções predominantes e competências constitucionalmente atribuídas.",
      "trap": "Confundir órgão com natureza de cada ato.",
      "examTip": "Na prova, desconfie de exclusividade absoluta das funções e de afirmações de hierarquia geral entre os Poderes.",
      "newExample": "Um tribunal organiza seus serviços internos.",
      "challenge": "Como distinguir decisão judicial de ato administrativo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 2º, 49, 62, 70 e 92."
    },
    "id": "Q-CONST-03-003-03",
    "optionComments": [
      "Incorreta. Aquisição de equipamentos e seleção de servidores são atividades administrativas instrumentais, distintas do julgamento de conflitos característico da função jurisdicional típica.",
      "Incorreta. O tribunal exerce autonomia administrativa e financeira, conforme art. 99, e não se subordina hierarquicamente ao Executivo na gestão de seu quadro.",
      "Incorreta. A realização de concurso não caracteriza função legislativa típica, mas exercício administrativo de seleção de pessoal para o funcionamento do tribunal.",
      "Correta. A gestão de equipamentos e pessoal configura função administrativa atípica do Judiciário, amparada por sua autonomia e competências previstas nos arts. 96 e 99."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-03-003-04",
      "moduleId": "CONST-03",
      "subtopicId": "CONST-03-003",
      "topic": "Separação e harmonia dos Poderes",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "I. Harmonia exige obediência hierárquica geral do Legislativo ao Executivo. II. Controle recíproco previsto na CF é compatível com independência. III. Medida provisória exemplifica atuação normativa do Executivo. Assinale as corretas.",
      "options": [
        "I e III",
        "I apenas",
        "II e III",
        "I e II"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: I falsa e II correta.",
        "Incorreta: Não existe hierarquia geral entre os Poderes.",
        "Correta: I contraria a independência dos Poderes.",
        "Incorreta: I falsa e III correta."
      ],
      "explanation": "I contraria a independência dos Poderes. Fundamento: CF, arts. 2º, 49, 62, 70 e 92.",
      "concept": "O art. 2º identifica Legislativo, Executivo e Judiciário como Poderes independentes e harmônicos. Cada um possui funções predominantes e competências constitucionalmente atribuídas.",
      "trap": "Equiparar harmonia à subordinação.",
      "examTip": "Na prova, desconfie de exclusividade absoluta das funções e de afirmações de hierarquia geral entre os Poderes.",
      "newExample": "Fiscalização orçamentária pode revelar irregularidades do Executivo.",
      "challenge": "Por que controle constitucional não significa usurpação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 2º, 49, 62, 70 e 92."
    },
    "id": "Q-CONST-03-003-04",
    "optionComments": [
      "Incorreta. III é verdadeira pela competência presidencial de editar medidas provisórias, mas I é falsa porque harmonia entre Poderes não significa subordinação hierárquica.",
      "Incorreta. I contraria o art. 2º, que estabelece Poderes independentes e harmônicos; II e III são verdadeiras pela existência de controles recíprocos e funções atípicas.",
      "Correta. II expressa o sistema de freios e contrapesos e III a atuação normativa excepcional do Executivo; I é falsa porque não há hierarquia geral entre Poderes.",
      "Incorreta. II é verdadeira, mas I contraria a independência constitucional dos Poderes e III também é verdadeira pela previsão de medidas provisórias no art. 62."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT056_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut056(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-056 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-056 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-056 contém IDs órfãos');return result;}
