// AUT-036: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-CONST-02-003-02",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-003",
      "topic": "Poder constituinte decorrente",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe 1. Estado; 2. Município; 3. DF aos instrumentos (a) lei orgânica municipal; (b) Constituição estadual; (c) lei orgânica distrital.",
      "options": [
        "1-b, 2-c, 3-a",
        "1-b, 2-a, 3-c",
        "1-a, 2-b, 3-c",
        "1-c, 2-a, 3-b"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Troca os instrumentos municipal e distrital.",
        "Correta: Corresponde aos arts. 25, 29 e 32.",
        "Incorreta: Troca Estado e Município.",
        "Incorreta: Troca Estado e DF."
      ],
      "explanation": "Corresponde aos arts. 25, 29 e 32. Fundamento: CF, arts. 18, 25, 29 e 32; ADCT, art. 11.",
      "concept": "O poder decorrente é a competência de os Estados elaborarem Constituições próprias em conformidade com a CF, associada à autonomia federativa.",
      "trap": "Generalizar o nome Constituição para todos os entes.",
      "examTip": "A banca pode trocar Constituição estadual por lei orgânica municipal ou afirmar que autonomia é soberania.",
      "newExample": "Uma Câmara Municipal vota lei orgânica local.",
      "challenge": "Qual ente elabora Constituição estadual?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 18, 25, 29 e 32; ADCT, art. 11."
    },
    "id": "Q-CONST-02-003-02",
    "optionComments": [
      "Incorreta. O Estado possui Constituição estadual, mas as leis orgânicas municipal e distrital foram trocadas nas duas últimas posições.",
      "Correta. O Estado rege-se por Constituição estadual, o Município por lei orgânica municipal e o DF por lei orgânica distrital.",
      "Incorreta. A lei orgânica municipal não organiza o Estado, nem a Constituição estadual é instrumento de auto-organização do Município.",
      "Incorreta. O DF possui lei orgânica própria, não Constituição estadual; a lei orgânica distrital não organiza o Estado."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-003-03",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-003",
      "topic": "Poder constituinte decorrente",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "A Assembleia estadual aprova Constituição local que declara o Estado soberano e livre para abandonar a Federação. A regra é:",
      "options": [
        "Incompatível com a CF; autonomia não autoriza secessão.",
        "Válida se aprovada pela própria Assembleia.",
        "Válida se confirmada por plebiscito estadual.",
        "Expressão necessária do poder originário estadual."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A Federação é indissolúvel.",
        "Incorreta: A competência estadual tem limites materiais.",
        "Incorreta: Consulta local não afasta o vínculo federal.",
        "Incorreta: O poder estadual é decorrente e subordinado."
      ],
      "explanation": "A Federação é indissolúvel. Fundamento: CF, arts. 18, 25, 29 e 32; ADCT, art. 11.",
      "concept": "O poder decorrente é a competência de os Estados elaborarem Constituições próprias em conformidade com a CF, associada à autonomia federativa.",
      "trap": "Confundir auto-organização com nova soberania.",
      "examTip": "A banca pode trocar Constituição estadual por lei orgânica municipal ou afirmar que autonomia é soberania.",
      "newExample": "O Estado pode organizar secretarias, mas não romper a Federação.",
      "challenge": "Diferencie autonomia e independência estatal.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 18, 25, 29 e 32; ADCT, art. 11."
    },
    "id": "Q-CONST-02-003-03",
    "optionComments": [
      "Correta. A união federativa é indissolúvel nos termos do art. 1º; autonomia estadual não equivale a soberania nem permite secessão.",
      "Incorreta. A aprovação pela Assembleia não supera os limites federais impostos à competência de auto-organização estadual pelo art. 25.",
      "Incorreta. Plebiscito estadual não autoriza romper a união indissolúvel; participação popular deve respeitar a Constituição Federal.",
      "Incorreta. O poder constituinte estadual é derivado decorrente, limitado pela Constituição Federal; não inaugura ordem soberana independente."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-003-04",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-003",
      "topic": "Poder constituinte decorrente",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "I. Estados se organizam por Constituições e leis. II. Municípios se regem por leis orgânicas. III. A competência de auto-organização permite afastar direitos fundamentais federais. Assinale as corretas.",
      "options": [
        "I e III",
        "II e III",
        "III apenas",
        "I e II"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: III é falsa e II correta.",
        "Incorreta: III é falsa e I correta.",
        "Incorreta: Auto-organização tem limites.",
        "Correta: III ignora a supremacia federal."
      ],
      "explanation": "III ignora a supremacia federal. Fundamento: CF, arts. 18, 25, 29 e 32; ADCT, art. 11.",
      "concept": "O poder decorrente é a competência de os Estados elaborarem Constituições próprias em conformidade com a CF, associada à autonomia federativa.",
      "trap": "Desconsiderar o parâmetro federal.",
      "examTip": "A banca pode trocar Constituição estadual por lei orgânica municipal ou afirmar que autonomia é soberania.",
      "newExample": "Uma lei orgânica não pode negar garantia de defesa.",
      "challenge": "Que instrumento rege o DF?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 18, 25, 29 e 32; ADCT, art. 11."
    },
    "id": "Q-CONST-02-003-04",
    "optionComments": [
      "Incorreta. I está correta pelo art. 25, mas III é falsa: a auto-organização estadual não permite afastar direitos fundamentais federais.",
      "Incorreta. II corresponde ao art. 29, mas III ignora que a autonomia dos entes está juridicamente limitada pela Constituição Federal.",
      "Incorreta. III é incompatível com a supremacia constitucional; I e II descrevem instrumentos próprios de organização dos entes.",
      "Correta. I corresponde ao art. 25 e II ao art. 29; III erra ao transformar autonomia constitucionalmente limitada em competência ilimitada."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-004-01",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-004",
      "topic": "Procedimento de emenda constitucional",
      "type": "ce",
      "difficulty": "media",
      "stem": "A aprovação de emenda exige três quintos dos membros de cada Casa em dois turnos em cada uma.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: O art. 60, § 2º, fixa esses requisitos.",
        "Incorreta: A regra é exatamente de quórum qualificado bicameral."
      ],
      "explanation": "O art. 60, § 2º, fixa esses requisitos. Fundamento: CF, art. 60, I–III e §§ 2º, 3º e 5º.",
      "concept": "Podem propor PEC pelo menos um terço de uma das Casas, o Presidente da República ou mais da metade das Assembleias Legislativas estaduais, manifestando-se cada qual pela maioria relativa de seus membros.",
      "trap": "Usar maioria dos presentes.",
      "examTip": "Dois turnos em cada Casa; três quintos dos membros; Mesas promulgam. Sessão legislativa não é legislatura.",
      "newExample": "Uma votação de três quintos em turno único é insuficiente.",
      "challenge": "Quem promulga a emenda?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 60, I–III e §§ 2º, 3º e 5º."
    },
    "id": "Q-CONST-02-004-01",
    "optionComments": [
      "Correta. O art. 60, § 2º, exige dois turnos em cada Casa e três quintos dos respectivos membros em cada votação.",
      "Incorreta. Não basta maioria dos presentes nem votação única; o quórum qualificado incide sobre a composição de cada Casa."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-004-02",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-004",
      "topic": "Procedimento de emenda constitucional",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "A PEC aprovada é promulgada pelas ______, sem ______ presidencial.",
      "options": [
        "Mesas da Câmara e do Senado; sanção",
        "Mesas; iniciativa",
        "Presidência da República; veto",
        "Mesa da Câmara; publicação"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Corresponde ao § 3º do art. 60.",
        "Incorreta: Presidente pode iniciar PEC.",
        "Incorreta: Não cabe promulgação presidencial.",
        "Incorreta: São ambas as Mesas e há publicação."
      ],
      "explanation": "Corresponde ao § 3º do art. 60. Fundamento: CF, art. 60, I–III e §§ 2º, 3º e 5º.",
      "concept": "Podem propor PEC pelo menos um terço de uma das Casas, o Presidente da República ou mais da metade das Assembleias Legislativas estaduais, manifestando-se cada qual pela maioria relativa de seus membros.",
      "trap": "Confundir rito de PEC e projeto de lei.",
      "examTip": "Dois turnos em cada Casa; três quintos dos membros; Mesas promulgam. Sessão legislativa não é legislatura.",
      "newExample": "O Presidente pode propor PEC mas não sanciona o texto aprovado.",
      "challenge": "Diferencie iniciativa de promulgação.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 60, I–III e §§ 2º, 3º e 5º."
    },
    "id": "Q-CONST-02-004-02",
    "optionComments": [
      "Correta. Após a aprovação, as Mesas de ambas as Casas promulgam a emenda, conforme o § 3º; não há sanção presidencial.",
      "Incorreta. As Mesas promulgam a emenda, mas não se pode excluir iniciativa presidencial, expressamente prevista no inciso II.",
      "Incorreta. O Presidente pode apresentar PEC, porém não exerce a promulgação da emenda nem o veto próprio do processo legislativo ordinário.",
      "Incorreta. A promulgação compete às Mesas das duas Casas, e a publicação não é dispensada pelo procedimento especial de reforma."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-004-03",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-004",
      "topic": "Procedimento de emenda constitucional",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "I. O Presidente pode propor PEC. II. Metade exata das Assembleias estaduais basta. III. Um terço dos membros do Senado pode propor PEC. Assinale as corretas.",
      "options": [
        "II e III",
        "I e II",
        "II apenas",
        "I e III"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: II é falsa e I verdadeira.",
        "Incorreta: II é falsa e III verdadeira.",
        "Incorreta: O quórum estadual informado é insuficiente.",
        "Correta: II exige mais da metade, não metade exata."
      ],
      "explanation": "II exige mais da metade, não metade exata. Fundamento: CF, art. 60, I–III e §§ 2º, 3º e 5º.",
      "concept": "Podem propor PEC pelo menos um terço de uma das Casas, o Presidente da República ou mais da metade das Assembleias Legislativas estaduais, manifestando-se cada qual pela maioria relativa de seus membros.",
      "trap": "Trocar mais da metade por metade.",
      "examTip": "Dois turnos em cada Casa; três quintos dos membros; Mesas promulgam. Sessão legislativa não é legislatura.",
      "newExample": "Uma única Assembleia estadual não perfaz o requisito coletivo.",
      "challenge": "Como cada Assembleia manifesta sua vontade?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 60, I–III e §§ 2º, 3º e 5º."
    },
    "id": "Q-CONST-02-004-03",
    "optionComments": [
      "Incorreta. III está correta, mas II exige mais da metade das Assembleias, manifestando-se cada uma pela maioria relativa de seus membros.",
      "Incorreta. I está correta, mas metade exata das Assembleias é insuficiente para satisfazer o inciso III do art. 60.",
      "Incorreta. II reduz indevidamente o requisito constitucional; Presidente e um terço dos senadores são legitimados expressos.",
      "Correta. I corresponde ao inciso II e III ao inciso I; II é falsa porque o texto exige mais da metade das Assembleias."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-004-04",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-004",
      "topic": "Procedimento de emenda constitucional",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "PEC rejeitada em março é apresentada novamente em agosto da mesma sessão legislativa, com novos proponentes. O que dispõe a CF?",
      "options": [
        "Pode voltar se o Presidente assinar.",
        "Deve aguardar toda a legislatura de quatro anos.",
        "A matéria não pode ser objeto de nova proposta na mesma sessão legislativa.",
        "Pode ser reapresentada por outros proponentes sem limite."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A iniciativa presidencial não afasta a restrição.",
        "Incorreta: A vedação se refere à sessão legislativa, não à legislatura inteira.",
        "Correta: A mudança de autores não supera o § 5º.",
        "Incorreta: A vedação recai sobre a matéria."
      ],
      "explanation": "A mudança de autores não supera o § 5º. Fundamento: CF, art. 60, I–III e §§ 2º, 3º e 5º.",
      "concept": "Podem propor PEC pelo menos um terço de uma das Casas, o Presidente da República ou mais da metade das Assembleias Legislativas estaduais, manifestando-se cada qual pela maioria relativa de seus membros.",
      "trap": "Confundir matéria com autoria e sessão com legislatura.",
      "examTip": "Dois turnos em cada Casa; três quintos dos membros; Mesas promulgam. Sessão legislativa não é legislatura.",
      "newExample": "Trocar o número da PEC não elimina o impedimento material.",
      "challenge": "Em que período incide a vedação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 60, I–III e §§ 2º, 3º e 5º."
    },
    "id": "Q-CONST-02-004-04",
    "optionComments": [
      "Incorreta. A assinatura presidencial não afasta a vedação constitucional de reapresentar matéria rejeitada na mesma sessão legislativa.",
      "Incorreta. A proibição vale para a mesma sessão legislativa, não necessariamente para toda a legislatura de quatro anos.",
      "Correta. O § 5º proíbe nova proposta sobre matéria rejeitada ou prejudicada na mesma sessão legislativa, independentemente dos autores.",
      "Incorreta. Trocar os proponentes não altera a identidade da matéria rejeitada, sobre a qual incide a restrição temporal."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-005-01",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-005",
      "topic": "Limites formais, circunstanciais e materiais",
      "type": "ce",
      "difficulty": "media",
      "stem": "A vigência de estado de sítio impede emendar a Constituição Federal.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: É limite circunstancial do art. 60, § 1º.",
        "Incorreta: A situação consta expressamente da vedação."
      ],
      "explanation": "É limite circunstancial do art. 60, § 1º. Fundamento: CF, art. 60, §§ 1º, 2º, 4º e 5º.",
      "concept": "Limites formais regulam iniciativa e procedimento; circunstanciais impedem emenda durante situações excepcionais; materiais protegem núcleos constitucionais contra supressão.",
      "trap": "Ignorar situações excepcionais.",
      "examTip": "Identifique o fato descrito antes de classificar: rito, circunstância ou conteúdo.",
      "newExample": "Intervenção federal também ativa esse limite.",
      "challenge": "Quais as outras duas circunstâncias?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 60, §§ 1º, 2º, 4º e 5º."
    },
    "id": "Q-CONST-02-005-01",
    "optionComments": [
      "Correta. O § 1º do art. 60 impede emendar a Constituição durante estado de sítio, estado de defesa ou intervenção federal.",
      "Incorreta. O impedimento não depende do conteúdo da proposta; decorre da vigência da situação excepcional expressamente indicada."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-005-02",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-005",
      "topic": "Limites formais, circunstanciais e materiais",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe 1. Formal; 2. Circunstancial; 3. Material a (a) estado de defesa; (b) cláusulas pétreas; (c) dois turnos em cada Casa.",
      "options": [
        "1-a, 2-c, 3-b",
        "1-b, 2-a, 3-c",
        "1-c, 2-b, 3-a",
        "1-c, 2-a, 3-b"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Troca forma e circunstância.",
        "Incorreta: Troca matéria e forma.",
        "Incorreta: Troca circunstância e matéria.",
        "Correta: Separa rito, situação e conteúdo."
      ],
      "explanation": "Separa rito, situação e conteúdo. Fundamento: CF, art. 60, §§ 1º, 2º, 4º e 5º.",
      "concept": "Limites formais regulam iniciativa e procedimento; circunstanciais impedem emenda durante situações excepcionais; materiais protegem núcleos constitucionais contra supressão.",
      "trap": "Classificar pelo nome do ato e não pelo requisito.",
      "examTip": "Identifique o fato descrito antes de classificar: rito, circunstância ou conteúdo.",
      "newExample": "Quórum insuficiente constitui vício formal.",
      "challenge": "A proibição de abolir a Federação pertence a qual grupo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 60, §§ 1º, 2º, 4º e 5º."
    },
    "id": "Q-CONST-02-005-02",
    "optionComments": [
      "Incorreta. Estado de defesa é limite circunstancial, e votação em dois turnos constitui requisito formal; somente a última associação procede.",
      "Incorreta. Cláusulas pétreas constituem limite material, não formal; dois turnos são exigência procedimental, não limite de conteúdo.",
      "Incorreta. Dois turnos correspondem ao rito formal, mas cláusulas pétreas são materiais e estado de defesa é circunstancial.",
      "Correta. Dois turnos definem requisito formal (c), estado de defesa caracteriza impedimento circunstancial (a) e cláusulas pétreas limitam conteúdo (b)."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-005-03",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-005",
      "topic": "Limites formais, circunstanciais e materiais",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Durante intervenção federal, uma PEC de conteúdo permitido obtém o quórum exigido. Pretende-se promulgá-la imediatamente. Qual avaliação?",
      "options": [
        "O impedimento só existe para PEC sobre a intervenção.",
        "A intervenção permite reduzir o quórum a maioria absoluta.",
        "O quórum não supera o impedimento circunstancial de emendar durante a intervenção.",
        "O quórum torna dispensável o limite circunstancial."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A CF não prevê essa restrição temática.",
        "Incorreta: O rito permanece constitucionalmente fixado.",
        "Correta: O § 1º mantém eficácia.",
        "Incorreta: Os limites são cumulativos."
      ],
      "explanation": "O § 1º mantém eficácia. Fundamento: CF, art. 60, §§ 1º, 2º, 4º e 5º.",
      "concept": "Limites formais regulam iniciativa e procedimento; circunstanciais impedem emenda durante situações excepcionais; materiais protegem núcleos constitucionais contra supressão.",
      "trap": "Supor que limites sejam alternativos.",
      "examTip": "Identifique o fato descrito antes de classificar: rito, circunstância ou conteúdo.",
      "newExample": "Uma situação excepcional não cria rito de emenda simplificado.",
      "challenge": "Que limite permanece mesmo após o fim da intervenção?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 60, §§ 1º, 2º, 4º e 5º."
    },
    "id": "Q-CONST-02-005-03",
    "optionComments": [
      "Incorreta. O impedimento do § 1º decorre da intervenção vigente e não se restringe à matéria relacionada com a própria intervenção.",
      "Incorreta. A intervenção não reduz o quórum de reforma constitucional; além disso, impede emendar a Constituição enquanto durar.",
      "Correta. O quórum e a licitude do conteúdo não afastam o impedimento circunstancial do art. 60, § 1º.",
      "Incorreta. Requisitos formais e limites circunstanciais são cumulativos; cumprir a votação qualificada não autoriza promulgação durante a intervenção."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-006-01",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-006",
      "topic": "Cláusulas pétreas e mutação constitucional",
      "type": "ce",
      "difficulty": "media",
      "stem": "A mutação constitucional pode ocorrer sem alteração formal da redação constitucional.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Refere-se à evolução interpretativa do sentido normativo.",
        "Incorreta: Alteração formal caracteriza reforma textual, não mutação."
      ],
      "explanation": "Refere-se à evolução interpretativa do sentido normativo. Fundamento: CF, art. 60, § 4º; doutrina da mutação constitucional.",
      "concept": "Cláusulas pétreas protegem núcleos estruturais contra propostas de emenda tendentes a aboli-los. Mutação constitucional é mudança de sentido sem alteração formal do texto.",
      "trap": "Confundir mudança de sentido com emenda.",
      "examTip": "A banca inclui voto obrigatório ou presidencialismo entre os itens literais: analise o texto do § 4º, não conceitos próximos.",
      "newExample": "O significado institucional de uma regra pode evoluir por interpretação compatível.",
      "challenge": "O que limita essa evolução?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 60, § 4º; doutrina da mutação constitucional."
    },
    "id": "Q-CONST-02-006-01",
    "optionComments": [
      "Correta. Mutação constitucional consiste na evolução do sentido interpretativo sem alteração formal do texto, respeitados seus limites normativos.",
      "Incorreta. A ausência de mudança na redação não impede evolução interpretativa; distingue-se, assim, mutação de emenda formal."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-006-02",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-006",
      "topic": "Cláusulas pétreas e mutação constitucional",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual grupo está expressamente protegido no art. 60, § 4º?",
      "options": [
        "Sistema presidencialista.",
        "Número fixo de ministérios.",
        "Forma federativa de Estado.",
        "Obrigatoriedade de todo voto."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Não está na enumeração literal.",
        "Incorreta: Não constitui cláusula pétrea expressa.",
        "Correta: Consta no inciso I.",
        "Incorreta: O dispositivo não enumera voto obrigatório."
      ],
      "explanation": "Consta no inciso I. Fundamento: CF, art. 60, § 4º; doutrina da mutação constitucional.",
      "concept": "Cláusulas pétreas protegem núcleos estruturais contra propostas de emenda tendentes a aboli-los. Mutação constitucional é mudança de sentido sem alteração formal do texto.",
      "trap": "Adicionar itens não expressos.",
      "examTip": "A banca inclui voto obrigatório ou presidencialismo entre os itens literais: analise o texto do § 4º, não conceitos próximos.",
      "newExample": "O caráter secreto do voto integra a proteção literal.",
      "challenge": "Quais características do voto são protegidas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 60, § 4º; doutrina da mutação constitucional."
    },
    "id": "Q-CONST-02-006-02",
    "optionComments": [
      "Incorreta. O presidencialismo não consta expressamente do rol do § 4º; a questão pede a proteção textual enumerada nesse dispositivo.",
      "Incorreta. A quantidade de ministérios é matéria de organização administrativa, não cláusula pétrea expressamente enumerada no § 4º.",
      "Correta. A forma federativa de Estado integra expressamente o inciso I do § 4º, que impede propostas tendentes a aboli-la.",
      "Incorreta. O inciso II protege voto direto, secreto, universal e periódico; não enumera a obrigatoriedade do voto como cláusula pétrea."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-006-03",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-006",
      "topic": "Cláusulas pétreas e mutação constitucional",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "I. A mudança de interpretação não implica necessariamente emenda. II. Proposta tendente a abolir separação dos Poderes não pode ser deliberada. III. Toda ampliação de garantia individual é proibida. Assinale as corretas.",
      "options": [
        "III apenas",
        "I e II",
        "II e III",
        "I e III"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Ampliação não é automaticamente supressão.",
        "Correta: III confunde proteção do núcleo com congelamento.",
        "Incorreta: III falsa e I verdadeira.",
        "Incorreta: III falsa e II verdadeira."
      ],
      "explanation": "III confunde proteção do núcleo com congelamento. Fundamento: CF, art. 60, § 4º; doutrina da mutação constitucional.",
      "concept": "Cláusulas pétreas protegem núcleos estruturais contra propostas de emenda tendentes a aboli-los. Mutação constitucional é mudança de sentido sem alteração formal do texto.",
      "trap": "Tratar cláusula pétrea como vedação de qualquer alteração.",
      "examTip": "A banca inclui voto obrigatório ou presidencialismo entre os itens literais: analise o texto do § 4º, não conceitos próximos.",
      "newExample": "Uma garantia ampliada pode preservar o núcleo protegido.",
      "challenge": "Por que o termo tendente é importante?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 60, § 4º; doutrina da mutação constitucional."
    },
    "id": "Q-CONST-02-006-03",
    "optionComments": [
      "Incorreta. III é falsa porque ampliar garantia individual não equivale a abolir seu núcleo; I e II correspondem às regras examinadas.",
      "Correta. I distingue mutação de reforma formal; II aplica o inciso III do § 4º; III confunde proteção com proibição de ampliar garantias.",
      "Incorreta. II está correta, mas III erra ao proibir toda ampliação de garantia; I também é verdadeira sobre evolução interpretativa.",
      "Incorreta. I procede, porém III é falsa: a cláusula pétrea impede propostas tendentes a abolir direitos e garantias individuais."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-02-006-04",
      "moduleId": "CONST-02",
      "subtopicId": "CONST-02-006",
      "topic": "Cláusulas pétreas e mutação constitucional",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma PEC preserva eleições periódicas e universais, porém prevê que a escolha de cada eleitor seja necessariamente divulgada. Qual avaliação, à luz do § 4º?",
      "options": [
        "A proposta tende a abolir o voto secreto, protegido expressamente.",
        "É válida porque mantém periodicidade.",
        "É válida porque a universalidade basta.",
        "É mutação constitucional porque muda regras eleitorais."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Preservar outras características não salva a supressão do sigilo.",
        "Incorreta: Periodicidade não substitui sigilo.",
        "Incorreta: Cada característica protegida importa.",
        "Incorreta: Uma PEC é reforma formal, não simples mutação."
      ],
      "explanation": "Preservar outras características não salva a supressão do sigilo. Fundamento: CF, art. 60, § 4º; doutrina da mutação constitucional.",
      "concept": "Cláusulas pétreas protegem núcleos estruturais contra propostas de emenda tendentes a aboli-los. Mutação constitucional é mudança de sentido sem alteração formal do texto.",
      "trap": "Examinar características do voto isolando apenas uma favorável.",
      "examTip": "A banca inclui voto obrigatório ou presidencialismo entre os itens literais: analise o texto do § 4º, não conceitos próximos.",
      "newExample": "Uma votação direta não deixa de exigir proteção ao sigilo.",
      "challenge": "Quais são as quatro características do voto enumeradas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 60, § 4º; doutrina da mutação constitucional."
    },
    "id": "Q-CONST-02-006-04",
    "optionComments": [
      "Correta. A divulgação obrigatória da escolha individual elimina o sigilo, atingindo o voto secreto protegido pelo art. 60, § 4º, II.",
      "Incorreta. A periodicidade é apenas uma das características protegidas; preservá-la não permite suprimir o sigilo da escolha eleitoral.",
      "Incorreta. Universalidade garante abrangência do sufrágio, mas não substitui a proteção autônoma do caráter secreto do voto.",
      "Incorreta. PEC altera formalmente a Constituição; não constitui mutação interpretativa e permanece sujeita aos limites materiais de reforma."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-01-001-01",
      "moduleId": "CONST-01",
      "subtopicId": "CONST-01-001",
      "topic": "Conceito, objeto e sentidos da Constituição",
      "type": "ce",
      "difficulty": "media",
      "stem": "A Constituição pode simultaneamente organizar os órgãos estatais e estabelecer garantias contra o exercício abusivo do poder.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: São funções complementares da Constituição.",
        "Incorreta: Organização e limitação coexistem."
      ],
      "explanation": "São funções complementares da Constituição. Fundamento: Doutrina: sentidos sociológico (Lassalle), político (Schmitt) e jurídico (Kelsen); CF, arts. 1º, 2º e 5º.",
      "concept": "A Constituição organiza o Estado, estabelece competências, limita o poder e reconhece direitos. A leitura sociológica destaca os fatores reais de poder; a política enfatiza decisões fundamentais sobre a unidade política; a jurídica considera a Constituição como norma superior do ordenamento.",
      "trap": "Confundir estrutura com finalidade exclusiva.",
      "examTip": "Quando a banca mencionar fatores reais de poder, decisão política fundamental ou norma superior, identifique a perspectiva, sem confundir autor e categoria.",
      "newExample": "A regra de competência do Legislativo convive com a garantia de defesa do cidadão.",
      "challenge": "Identifique uma função constitucional que não seja repartir competências.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "Doutrina: sentidos sociológico (Lassalle), político (Schmitt) e jurídico (Kelsen); CF, arts. 1º, 2º e 5º."
    },
    "id": "Q-CONST-01-001-01",
    "optionComments": [
      "Correta. Organizar competências e limitar o poder mediante direitos e garantias são funções complementares do constitucionalismo, exemplificadas na Constituição brasileira.",
      "Incorreta. A organização estatal não exclui a proteção contra abusos; a mesma Constituição estabelece instituições e limites ao seu funcionamento."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT036_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut036(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-036 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-036 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-036 contém IDs órfãos');return result;}
