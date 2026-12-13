// AUT-021: revisão exclusiva dos comentários sinalizados; originais imutáveis.
const records = [
  {
    "expected": {
      "id": "Q-CONST-05-001-03",
      "moduleId": "CONST-05",
      "subtopicId": "CONST-05-001",
      "topic": "Habeas corpus",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe 1. HC preventivo; 2. HC liberatório; 3. Paciente a (a) pessoa cuja locomoção é protegida; (b) coação já existente; (c) ameaça concreta.",
      "options": [
        "1-b, 2-c, 3-a",
        "1-a, 2-b, 3-c",
        "1-c, 2-a, 3-b",
        "1-c, 2-b, 3-a"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Inverte as modalidades.",
        "Incorreta: Confunde paciente e ameaça.",
        "Incorreta: Confunde paciente e coação.",
        "Correta: Distingue modalidades e sujeito protegido."
      ],
      "explanation": "Distingue modalidades e sujeito protegido. Fundamento: CF, art. 5º, LXVIII e LXXVII; CPP, arts. 647–667",
      "concept": "O habeas corpus protege o direito de ir, vir e permanecer. Não é remédio genérico contra qualquer ilegalidade.",
      "trap": "Trocar momento e sujeito do remédio.",
      "examTip": "Identifique o bem protegido antes de examinar a autoridade ou o tipo de ato.",
      "newExample": "Uma ameaça de prisão ainda não executada diferencia HC preventivo do liberatório.",
      "challenge": "Quando pode ocorrer salvo-conduto?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 5º, LXVIII e LXXVII; CPP, arts. 647–667"
    },
    "id": "Q-CONST-05-001-03",
    "optionComments": [
      "Incorreta. Paciente foi corretamente associado, mas o HC preventivo tutela ameaça de coação; o liberatório busca cessar coação já concretizada. Os dois primeiros itens foram invertidos.",
      "Incorreta. O HC liberatório foi corretamente associado à coação existente. Paciente é a pessoa protegida, não a ameaça, e o HC preventivo volta-se ao risco de coação.",
      "Incorreta. HC preventivo corresponde à ameaça, mas HC liberatório combate coação existente; paciente é o titular da liberdade protegida. Os itens 2 e 3 estão invertidos.",
      "Correta. Ameaça concreta à locomoção corresponde ao HC preventivo; coação ilegal já existente, ao liberatório; paciente é a pessoa em favor de quem se requer proteção."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CF art. 5º, LXVIII; CPP arts. 647, 654 e 660. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-05-001-04",
      "moduleId": "CONST-05",
      "subtopicId": "CONST-05-001",
      "topic": "Habeas corpus",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um familiar não advogado impetra HC em favor de pessoa física submetida a coação ilegal de locomoção. O que se pode afirmar?",
      "options": [
        "Somente Ministério Público pode impetrar.",
        "A ação depende de taxa judicial prévia.",
        "A ausência de advogado não impede por si a impetração de HC.",
        "Apenas o paciente pode impetrar."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A legitimidade não é exclusiva.",
        "Incorreta: É constitucionalmente gratuita.",
        "Correta: O remédio admite impetração leiga por terceiro.",
        "Incorreta: Terceiro também possui legitimidade."
      ],
      "explanation": "O remédio admite impetração leiga por terceiro. Fundamento: CF, art. 5º, LXVIII e LXXVII; CPP, arts. 647–667",
      "concept": "O habeas corpus protege o direito de ir, vir e permanecer. Não é remédio genérico contra qualquer ilegalidade.",
      "trap": "Transferir requisitos de outras ações ao HC.",
      "examTip": "Identifique o bem protegido antes de examinar a autoridade ou o tipo de ato.",
      "newExample": "Uma pessoa pode impetrar HC para proteger outra.",
      "challenge": "Qual bem jurídico deve continuar presente?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 5º, LXVIII e LXXVII; CPP, arts. 647–667"
    },
    "id": "Q-CONST-05-001-04",
    "optionComments": [
      "Incorreta. O Ministério Público pode impetrar HC, mas não detém exclusividade: o CPP permite impetração por qualquer pessoa em benefício próprio ou alheio.",
      "Incorreta. A Constituição garante gratuidade do habeas corpus no inciso LXXVII; o ajuizamento não depende de recolhimento de taxa judicial prévia.",
      "Correta. A legitimação ampla do art. 654 do CPP permite ao familiar impetrar HC em favor do paciente mesmo sem advogado, observados os requisitos processuais pertinentes.",
      "Incorreta. Impetrante e paciente podem ser pessoas distintas; a pessoa cuja locomoção está ameaçada ou restringida não precisa formular pessoalmente o pedido."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CF art. 5º, LXVIII e LXXVII; CPP art. 654. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-05-002-03",
      "moduleId": "CONST-05",
      "subtopicId": "CONST-05-002",
      "topic": "Mandado de segurança individual",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "I. O MS protege direito já coberto por HC como primeira escolha. II. Abuso de agente em atribuição pública pode fundamentar MS. III. Direito líquido e certo exige fatos demonstráveis de plano. Assinale as corretas.",
      "options": [
        "I e II",
        "II apenas",
        "II e III",
        "I e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: I é falsa e III correta.",
        "Incorreta: III também é verdadeira.",
        "Correta: I contraria o caráter residual.",
        "Incorreta: I é falsa."
      ],
      "explanation": "I contraria o caráter residual. Fundamento: CF, art. 5º, LXIX; Lei 12.016/2009, arts. 1º e 23",
      "concept": "Direito líquido e certo exige fatos demonstráveis de plano por prova documental ou equivalente já disponível. O MS não substitui HC ou HD.",
      "trap": "Confundir remédios e natureza da prova.",
      "examTip": "Líquido e certo refere-se sobretudo à demonstração dos fatos, não a direito sem controvérsia jurídica.",
      "newExample": "Documento administrativo pode demonstrar o fato constitutivo.",
      "challenge": "Por que complexidade jurídica não é igual à necessidade de instrução probatória?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 5º, LXIX; Lei 12.016/2009, arts. 1º e 23"
    },
    "id": "Q-CONST-05-002-03",
    "optionComments": [
      "Incorreta. II é verdadeira, mas I erra a subsidiariedade: MS não é o remédio próprio para direito amparado por HC ou HD. A alternativa omite III.",
      "Incorreta. II isoladamente é válida, pois ato abusivo de agente no exercício de atribuição pública pode ser objeto de MS, mas III também é verdadeira: fatos devem ser demonstráveis de plano.",
      "Correta. II e III são verdadeiras: o ato ilegal ou abusivo em atribuição pública pode fundamentar MS, e direito líquido e certo exige suporte fático demonstrável por prova pré-constituída. I é falsa.",
      "Incorreta. III é verdadeira, mas I contraria o caráter residual do MS perante HC e HD. II, sobre exercício de atribuição pública, foi omitida indevidamente."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CF art. 5º, LXIX; Lei 12.016/2009 art. 1º. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-05-003-02",
      "moduleId": "CONST-05",
      "subtopicId": "CONST-05-003",
      "topic": "Mandado de segurança coletivo",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe 1. Partido; 2. Associação; 3. MS individual a (a) direito próprio ou de titular legitimado individualmente; (b) representação no Congresso; (c) funcionamento mínimo de um ano.",
      "options": [
        "1-b, 2-a, 3-c",
        "1-c, 2-b, 3-a",
        "1-b, 2-c, 3-a",
        "1-a, 2-c, 3-b"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A exigência anual diz respeito à associação.",
        "Incorreta: Inverte condições coletivas.",
        "Correta: Distingue as condições indicadas.",
        "Incorreta: Troca partido e ação individual."
      ],
      "explanation": "Distingue as condições indicadas. Fundamento: CF, art. 5º, LXX; Lei 12.016/2009, art. 21",
      "concept": "O MS coletivo protege direitos líquidos e certos de grupo por legitimados específicos, sem exigir autorização individual especial dos substituídos.",
      "trap": "Trocar legitimidade e tempo de funcionamento.",
      "examTip": "Não confundir um ano de funcionamento da associação com prazo geral de impetração.",
      "newExample": "Uma associação recém-criada não satisfaz o requisito anual.",
      "challenge": "Qual requisito se aplica ao partido?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 5º, LXX; Lei 12.016/2009, art. 21"
    },
    "id": "Q-CONST-05-003-02",
    "optionComments": [
      "Incorreta. Partido está corretamente associado à representação no Congresso, mas o requisito temporal pertence à associação, não ao MS individual; este tutela direito próprio ou de titular individualmente legitimado.",
      "Incorreta. O MS individual foi corretamente associado. Partido exige representação no Congresso e a associação deve estar legalmente constituída e em funcionamento há pelo menos um ano; as duas primeiras relações foram trocadas.",
      "Correta. Partido com representação no Congresso é legitimado coletivo; associação tem requisito de constituição e funcionamento mínimo de um ano; MS individual protege direito de titular individualmente legitimado.",
      "Incorreta. Associação foi corretamente associada ao requisito anual, mas representação no Congresso é condição do partido; o item de direito individual corresponde ao MS individual."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CF art. 5º, LXIX–LXX; Lei 12.016/2009 arts. 1º e 21. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-05-003-04",
      "moduleId": "CONST-05",
      "subtopicId": "CONST-05-003",
      "topic": "Mandado de segurança coletivo",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "I. Direito líquido e certo continua necessário. II. Sindicato possui legitimidade constitucional coletiva. III. A associação não precisa observar pertinência de suas finalidades. Assinale as corretas.",
      "options": [
        "I e II",
        "II e III",
        "I e III",
        "I apenas"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A pertinência é exigida pelo art. 21.",
        "Incorreta: III falsa.",
        "Incorreta: III falsa e II verdadeira.",
        "Incorreta: II também correta."
      ],
      "explanation": "A pertinência é exigida pelo art. 21. Fundamento: CF, art. 5º, LXX; Lei 12.016/2009, art. 21",
      "concept": "O MS coletivo protege direitos líquidos e certos de grupo por legitimados específicos, sem exigir autorização individual especial dos substituídos.",
      "trap": "Tratar legitimidade como autorização ilimitada.",
      "examTip": "Não confundir um ano de funcionamento da associação com prazo geral de impetração.",
      "newExample": "Sindicato defende direito relacionado à categoria.",
      "challenge": "O que diferencia legitimidade de mérito?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 5º, LXX; Lei 12.016/2009, art. 21"
    },
    "id": "Q-CONST-05-003-04",
    "optionComments": [
      "Correta. I e II são verdadeiras: o caráter coletivo não dispensa direito líquido e certo e sindicato tem legitimidade constitucional. III erra ao afastar a pertinência estatutária da associação.",
      "Incorreta. II é verdadeira, mas III é falsa: a tutela coletiva associativa deve guardar relação com seus membros e finalidades estatutárias nos termos legais. I também deve ser incluída.",
      "Incorreta. I é verdadeira, porém III contraria a exigência de pertinência com finalidades estatutárias; II foi indevidamente excluída apesar da legitimação sindical expressa.",
      "Incorreta. I está correta, mas não é a única: o art. 5º, LXX, b, também legitima organização sindical para tutela coletiva nas condições constitucionais."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CF art. 5º, LXIX–LXX; Lei 12.016/2009 art. 21. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-05-004-02",
      "moduleId": "CONST-05",
      "subtopicId": "CONST-05-004",
      "topic": "Mandado de injunção",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual situação se aproxima do objeto do MI?",
      "options": [
        "Ato lesivo ao patrimônio coletivo questionado por cidadão.",
        "Falta de norma que torna inexercitável direito constitucional.",
        "Recusa de acesso a dado próprio em cadastro governamental.",
        "Ameaça ilegal à locomoção."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Objeto de ação popular.",
        "Correta: É hipótese do inciso LXXI.",
        "Incorreta: Objeto típico de HD.",
        "Incorreta: Objeto de HC."
      ],
      "explanation": "É hipótese do inciso LXXI. Fundamento: CF, art. 5º, LXXI; Lei 13.300/2016, arts. 2º, 8º, 9º e 12",
      "concept": "O MI enfrenta omissão normativa que torna inviável o exercício de direito constitucional, não qualquer omissão administrativa.",
      "trap": "Escolher por mera insatisfação com ato estatal.",
      "examTip": "Não confundir ausência de norma com descumprimento de norma já suficiente.",
      "newExample": "Omissão normativa pode impedir concretização de direito.",
      "challenge": "MI exige necessariamente ausência total de norma?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 5º, LXXI; Lei 13.300/2016, arts. 2º, 8º, 9º e 12"
    },
    "id": "Q-CONST-05-004-02",
    "optionComments": [
      "Incorreta. A impugnação por cidadão de ato lesivo aos bens constitucionalmente tutelados caracteriza ação popular, não suprimento de omissão normativa pelo MI.",
      "Correta. A falta de regulamentação que inviabiliza exercício de direito, liberdade ou prerrogativa constitucional protegida é o pressuposto do MI, nos termos do inciso LXXI e da Lei 13.300/2016.",
      "Incorreta. A obtenção de informação pessoal em registro governamental é matéria de habeas data, observados os requisitos legais, não de mandado de injunção.",
      "Incorreta. Ameaça ilegal à liberdade de locomoção é objeto de habeas corpus preventivo; não pressupõe ausência de norma regulamentadora."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CF art. 5º, LXXI; Lei 13.300/2016 art. 2º. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-05-004-03",
      "moduleId": "CONST-05",
      "subtopicId": "CONST-05-004",
      "topic": "Mandado de injunção",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "I. Regulamentação parcial insuficiente pode justificar MI. II. MI é necessariamente restrito a modalidade individual. III. Omissão deve impedir exercício do direito protegido. Julgue.",
      "options": [
        "V, F, V",
        "V, V, F",
        "F, F, V",
        "F, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Lei admite MI coletivo e omissão parcial.",
        "Incorreta: II falsa, III verdadeira.",
        "Incorreta: I verdadeira.",
        "Incorreta: I verdadeira, II falsa."
      ],
      "explanation": "Lei admite MI coletivo e omissão parcial. Fundamento: CF, art. 5º, LXXI; Lei 13.300/2016, arts. 2º, 8º, 9º e 12",
      "concept": "O MI enfrenta omissão normativa que torna inviável o exercício de direito constitucional, não qualquer omissão administrativa.",
      "trap": "Ignorar modalidades e omissão parcial.",
      "examTip": "Não confundir ausência de norma com descumprimento de norma já suficiente.",
      "newExample": "Grupo pode pleitear tutela injuncional segundo legitimidade legal.",
      "challenge": "Qual requisito diferencia MI de MS?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 5º, LXXI; Lei 13.300/2016, arts. 2º, 8º, 9º e 12"
    },
    "id": "Q-CONST-05-004-03",
    "optionComments": [
      "Correta. I é verdadeira pela previsão de omissão total ou parcial; II é falsa porque existe MI coletivo; III é verdadeira porque a insuficiência normativa deve tornar inviável o exercício do direito tutelado.",
      "Incorreta. I está correta, mas II ignora o MI coletivo previsto em lei; III foi negada embora a inviabilidade do exercício seja requisito constitucional.",
      "Incorreta. II e III foram corretamente julgadas, mas I é verdadeira: regulamentação parcial insuficiente pode caracterizar omissão, quando inviabiliza o exercício protegido.",
      "Incorreta. III é verdadeira, mas I também é verdadeira e II é falsa: a lei contempla omissão parcial e disciplina legitimados do MI coletivo."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. Lei 13.300/2016 arts. 2º e 12; CF art. 5º, LXXI. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-05-005-02",
      "moduleId": "CONST-05",
      "subtopicId": "CONST-05-005",
      "topic": "Habeas data",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "A lei admite HD para conhecimento, retificação e ______ de contestação ou explicação em hipótese legal.",
      "options": [
        "anotação",
        "desapropriação",
        "sanção disciplinar",
        "anulação de eleição"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: É a terceira modalidade do art. 7º.",
        "Incorreta: Instituto patrimonial distinto.",
        "Incorreta: Não é finalidade do HD.",
        "Incorreta: Não corresponde à tutela de dados."
      ],
      "explanation": "É a terceira modalidade do art. 7º. Fundamento: CF, art. 5º, LXXII e LXXVII; Lei 9.507/1997, arts. 7º e 8º",
      "concept": "HD protege informação pessoal em banco governamental ou de caráter público. É gratuito.",
      "trap": "Limitar o objeto à leitura dos registros.",
      "examTip": "Memorize a titularidade do dado e a gratuidade; não confunda com direito de certidão.",
      "newExample": "Dado verdadeiro sob pendência pode justificar anotação.",
      "challenge": "Qual é a condição legal para anotação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 5º, LXXII e LXXVII; Lei 9.507/1997, arts. 7º e 8º"
    },
    "id": "Q-CONST-05-005-02",
    "optionComments": [
      "Correta. A lei admite anotação de contestação ou explicação sobre dado verdadeiro, mas justificável e sob pendência judicial ou amigável, além de conhecimento e retificação de dados pessoais.",
      "Incorreta. Desapropriação transfere compulsoriamente propriedade nas hipóteses legais e não constitui modalidade de tutela de dados pessoais pelo habeas data.",
      "Incorreta. Sanção disciplinar é consequência de infração administrativa, não uma das finalidades do habeas data enumeradas no art. 7º.",
      "Incorreta. Anular eleição não é finalidade do habeas data; o remédio diz respeito a informações relativas ao impetrante e às hipóteses de conhecimento, retificação e anotação."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. Lei 9.507/1997 art. 7º, III; CF art. 5º, LXXII. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-05-006-02",
      "moduleId": "CONST-05",
      "subtopicId": "CONST-05-006",
      "topic": "Ação popular",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual bem integra expressamente a tutela da ação popular?",
      "options": [
        "Somente patrimônio financeiro da União.",
        "Exclusivamente liberdade de locomoção.",
        "Acesso a registro de dado próprio exclusivamente.",
        "Patrimônio histórico e cultural."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: O alcance é mais amplo.",
        "Incorreta: Objeto de HC.",
        "Incorreta: Objeto de HD.",
        "Correta: O inciso LXXIII o inclui."
      ],
      "explanation": "O inciso LXXIII o inclui. Fundamento: CF, art. 5º, LXXIII; Lei 4.717/1965, arts. 1º e 9º",
      "concept": "A ação popular permite controle judicial de ato lesivo por cidadão. Não basta ser pessoa jurídica ou mero residente.",
      "trap": "Limitar lesividade a dinheiro.",
      "examTip": "Pessoa jurídica não é cidadão para esse fim. Má-fé comprovada afasta a isenção.",
      "newExample": "Ato lesivo a patrimônio ambiental pode ser objeto de ação popular.",
      "challenge": "Qual princípio administrativo também é protegido?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 5º, LXXIII; Lei 4.717/1965, arts. 1º e 9º"
    },
    "id": "Q-CONST-05-006-02",
    "optionComments": [
      "Incorreta. A ação popular não se limita ao patrimônio financeiro federal; a Constituição alcança patrimônio público de entidades estatais, moralidade, meio ambiente e patrimônio histórico e cultural.",
      "Incorreta. Liberdade de locomoção é objeto do habeas corpus; a ação popular protege os bens e interesses coletivos enumerados no inciso LXXIII.",
      "Incorreta. Conhecimento de dado próprio em registro governamental ou público é matéria de habeas data, não o objeto exclusivo da ação popular.",
      "Correta. O inciso LXXIII inclui expressamente patrimônio histórico e cultural, além de patrimônio público, moralidade administrativa e meio ambiente, na tutela contra atos lesivos."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CF art. 5º, LXXIII. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-05-006-03",
      "moduleId": "CONST-05",
      "subtopicId": "CONST-05-006",
      "topic": "Ação popular",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "I. Moralidade administrativa integra a proteção. II. A isenção ressalva má-fé comprovada. III. Pessoa jurídica, por si, possui a cidadania eleitoral exigida para propor ação popular. Assinale as corretas.",
      "options": [
        "II e III",
        "III apenas",
        "I e II",
        "I e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: III falsa e I correta.",
        "Incorreta: Pessoa jurídica não é cidadão eleitoral.",
        "Correta: III confunde personalidade jurídica e cidadania.",
        "Incorreta: III falsa."
      ],
      "explanation": "III confunde personalidade jurídica e cidadania. Fundamento: CF, art. 5º, LXXIII; Lei 4.717/1965, arts. 1º e 9º",
      "concept": "A ação popular permite controle judicial de ato lesivo por cidadão. Não basta ser pessoa jurídica ou mero residente.",
      "trap": "Confundir legitimados de ações coletivas.",
      "examTip": "Pessoa jurídica não é cidadão para esse fim. Má-fé comprovada afasta a isenção.",
      "newExample": "Um cidadão apresenta título eleitoral para comprovação.",
      "challenge": "Qual documento pode comprovar cidadania?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 5º, LXXIII; Lei 4.717/1965, arts. 1º e 9º"
    },
    "id": "Q-CONST-05-006-03",
    "optionComments": [
      "Incorreta. II é verdadeira, mas III é falsa: pessoa jurídica não tem legitimidade ativa para propor ação popular, conforme Súmula 365. I também deveria ser incluída.",
      "Incorreta. III isoladamente é falsa, pois cidadania eleitoral é condição de pessoa física no exercício de direitos políticos; I e II descrevem objeto e regime de despesas.",
      "Correta. I e II são verdadeiras: a moralidade administrativa é objeto autônomo de tutela e o autor fica isento de custas e sucumbência, salvo má-fé comprovada. III contraria a Súmula 365.",
      "Incorreta. I é verdadeira, mas III é falsa porque pessoa jurídica não ostenta cidadania eleitoral; II foi omitida apesar da ressalva constitucional de má-fé."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CF art. 5º, LXXIII; STF Súmula 365. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-05-007-03",
      "moduleId": "CONST-05",
      "subtopicId": "CONST-05-007",
      "topic": "Cabimento comparado dos remédios constitucionais",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "I. HC e HD são gratuitos. II. Ação popular admite isenção ressalvada má-fé comprovada. III. MI protege qualquer pedido de retificação cadastral. Julgue.",
      "options": [
        "F, F, V",
        "V, V, F",
        "V, F, V",
        "F, V, F"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Inverte os três juízos.",
        "Correta: MI tem objeto de omissão normativa, não dados.",
        "Incorreta: II verdadeira e III falsa.",
        "Incorreta: I verdadeira."
      ],
      "explanation": "MI tem objeto de omissão normativa, não dados. Fundamento: CF, art. 5º, LXVIII–LXXIII e LXXVII",
      "concept": "A escolha parte do direito ameaçado e do resultado pretendido, não do nome da autoridade.",
      "trap": "Generalizar gratuidade a todos os remédios ou confundir objetos.",
      "examTip": "Identifique palavras-chave de objeto, mas confirme as condições específicas; mera ilegalidade não define um único remédio.",
      "newExample": "Custas da ação popular e gratuidade de HC têm fundamentos distintos.",
      "challenge": "Qual ressalva diferencia a ação popular?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 5º, LXVIII–LXXIII e LXXVII"
    },
    "id": "Q-CONST-05-007-03",
    "optionComments": [
      "Incorreta. I é verdadeira pela gratuidade expressa de HC e HD; II também é verdadeira pela regra da ação popular; III é falsa porque retificação de dado próprio é matéria de HD.",
      "Correta. I e II são verdadeiras: HC e HD são gratuitos e a ação popular prevê isenção de custas e sucumbência, salvo má-fé comprovada. III é falsa porque MI trata de omissão regulamentadora.",
      "Incorreta. I está correta, mas II foi negada indevidamente e III foi aceita apesar de confundir MI com o habeas data destinado à retificação de informações pessoais.",
      "Incorreta. II e III foram corretamente avaliadas, porém I é verdadeira: o inciso LXXVII assegura a gratuidade de habeas corpus e habeas data."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CF art. 5º, LXXI–LXXIII e LXXVII. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-23-001-02",
      "moduleId": "CONST-23",
      "subtopicId": "CONST-23-001",
      "topic": "Princípios e organização estadual",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual fundamento explicitamente aparece no art. 1º da Constituição potiguar, em formulação própria estadual?",
      "options": [
        "Subordinação municipal irrestrita ao governador.",
        "Autonomia do Estado e de seus Municípios.",
        "Soberania internacional do RN.",
        "Supremacia do Executivo sobre o Legislativo."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Municípios são autônomos.",
        "Correta: Inciso I.",
        "Incorreta: O Estado não é soberano.",
        "Incorreta: Contraria art. 2º."
      ],
      "explanation": "Inciso I. Fundamento: Constituição do RN, arts. 1º–3º e 11–15.",
      "concept": "RN é unidade federada inseparável do Brasil, com autonomia e não soberania.",
      "trap": "Trocar autonomia por soberania.",
      "examTip": "Diferencie fundamentos da República e formulação específica do art. 1º estadual.",
      "newExample": "Município edita lei orgânica respeitando CF e CE.",
      "challenge": "Qual é a origem do poder?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "Constituição do RN, arts. 1º–3º e 11–15"
    },
    "id": "Q-CONST-23-001-02",
    "optionComments": [
      "Incorreta. A autonomia municipal é expressamente reconhecida; os municípios não estão sujeitos a subordinação irrestrita ao governador dentro da organização federativa.",
      "Correta. O art. 1º, I, da CE/RN explicita a autonomia estadual e municipal como fundamento, compatível com a repartição constitucional de competências da Federação.",
      "Incorreta. O RN tem autonomia federativa, não soberania internacional própria; a soberania pertence à República Federativa do Brasil, da qual o estado é parte integrante.",
      "Incorreta. A separação de poderes impede supremacia geral do Executivo sobre o Legislativo; o fundamento específico estadual indicado no art. 1º, I, é a autonomia."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CE/RN art. 1º, I e art. 13; CF art. 18. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-23-001-04",
      "moduleId": "CONST-23",
      "subtopicId": "CONST-23-001",
      "topic": "Princípios e organização estadual",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Órgão estadual instala imagem do chefe do Poder em repartições públicas como promoção institucional. Qual dispositivo estadual se aplica especificamente?",
      "options": [
        "Art. 12, § 3º, que veda a fixação dessas imagens nas repartições.",
        "Art. 11 autoriza a imagem por estar na capital.",
        "Art. 15 permite preferência política na divulgação oficial.",
        "Art. 13 torna publicidade pessoal obrigatória."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Vedação expressa.",
        "Incorreta: Trata da capital.",
        "Incorreta: Não autoriza personalização.",
        "Incorreta: Trata da organização político-administrativa."
      ],
      "explanation": "Vedação expressa. Fundamento: Constituição do RN, arts. 1º–3º e 11–15.",
      "concept": "RN é unidade federada inseparável do Brasil, com autonomia e não soberania.",
      "trap": "Ignorar norma estadual específica de impessoalidade.",
      "examTip": "Diferencie fundamentos da República e formulação específica do art. 1º estadual.",
      "newExample": "Marca de governo deve respeitar limites do art. 12.",
      "challenge": "Qual princípio geral da administração se relaciona à vedação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "Constituição do RN, arts. 1º–3º e 11–15"
    },
    "id": "Q-CONST-23-001-04",
    "optionComments": [
      "Correta. O § 3º do art. 12, incluído pela EC estadual 9/2013, proíbe fixar imagens de chefes de Poder ou presidentes de órgãos em repartições, reforçando a impessoalidade.",
      "Incorreta. O art. 11 identifica Natal como capital estadual; não cria exceção à vedação de imagens de autoridades em repartições públicas na capital.",
      "Incorreta. O art. 15 contém vedações ao Estado e aos Municípios, não uma permissão de preferência política na publicidade institucional. O art. 12, § 3º, disciplina diretamente as imagens.",
      "Incorreta. O art. 13 organiza Estado e municípios autônomos, sem impor publicidade pessoal. A promoção individual de autoridade não decorre da autonomia administrativa."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CE/RN art. 12, § 3º; CF art. 37, § 1º. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-23-002-04",
      "moduleId": "CONST-23",
      "subtopicId": "CONST-23-002",
      "topic": "Competências e autonomia do RN",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Governo pretende organizar região metropolitana com municípios limítrofes para integração de funções públicas comuns. Qual requisito específico da CE?",
      "options": [
        "Lei orgânica de um único Município vincula todos os vizinhos.",
        "Instituição mediante lei complementar estadual.",
        "Aprovação de emenda à Constituição Federal para cada região.",
        "Decreto autônomo do governador basta em qualquer hipótese."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Não cria região estadual.",
        "Correta: Art. 18, III.",
        "Incorreta: Não há essa exigência.",
        "Incorreta: A CE exige LC."
      ],
      "explanation": "Art. 18, III. Fundamento: Constituição do RN, arts. 13–20; CF, arts. 23–25.",
      "concept": "RN possui organização própria mas atua conforme repartição constitucional de competências.",
      "trap": "Confundir consórcio e região metropolitana constitucional.",
      "examTip": "Transporte que ultrapassa limites estaduais não deve ser confundido com serviço interno estadual.",
      "newExample": "Planejamento integrado respeita autonomia local.",
      "challenge": "Que dispositivo da CF trata dessas regiões?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "Constituição do RN, arts. 13–20; CF, arts. 23–25"
    },
    "id": "Q-CONST-23-002-04",
    "optionComments": [
      "Incorreta. Lei orgânica municipal organiza o município respectivo, mas não substitui o ato estadual exigido para agrupar municípios limítrofes em região metropolitana.",
      "Correta. O art. 18, III, exige lei complementar estadual para instituir região metropolitana, visando integrar organização, planejamento e execução de funções de interesse comum.",
      "Incorreta. A Constituição Federal já atribui essa competência aos estados no art. 25, § 3º; não exige emenda federal individual para cada região.",
      "Incorreta. Decreto autônomo não substitui lei complementar estadual exigida pelo texto constitucional, ainda que possa haver atos posteriores de execução administrativa."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CE/RN art. 18, III; CF art. 25, § 3º. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  },
  {
    "expected": {
      "id": "Q-CONST-23-003-02",
      "moduleId": "CONST-23",
      "subtopicId": "CONST-23-003",
      "topic": "Administração pública e servidores estaduais",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "O servidor efetivo concursado adquire estabilidade após ______ anos de efetivo exercício e avaliação ______.",
      "options": [
        "três; especial de desempenho.",
        "cinco; apenas periódica.",
        "dois; facultativa.",
        "três; dispensada por chefia."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Art. 30 CE.",
        "Incorreta: Não corresponde ao art. 30.",
        "Incorreta: Prazo e requisito errados.",
        "Incorreta: Avaliação é obrigatória."
      ],
      "explanation": "Art. 30 CE. Fundamento: Constituição do RN, arts. 26 e 28–30; CF, arts. 37–41; EC 138/2025.",
      "concept": "CE art. 26 disciplina administração direta e indireta e seus servidores, inclusive concurso, funções de confiança e acumulação.",
      "trap": "Misturar vitaliciedade e estabilidade.",
      "examTip": "Em provas, conferir se pedem literalidade de redação histórica ou norma federal vigente.",
      "newExample": "Comissão especial avalia aquisição de estabilidade.",
      "challenge": "Qual regra se aplica a perda via processo administrativo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "Constituição do RN, arts. 26 e 28–30; CF, arts. 37–41; EC 138/2025"
    },
    "id": "Q-CONST-23-003-02",
    "optionComments": [
      "Correta. A estabilidade exige três anos de efetivo exercício do servidor nomeado para cargo efetivo mediante concurso, além de avaliação especial por comissão instituída para esse fim.",
      "Incorreta. Cinco anos não é o prazo constitucional. A avaliação periódica de desempenho é instituto distinto da avaliação especial exigida para adquirir estabilidade.",
      "Incorreta. Dois anos não corresponde à regra vigente e a avaliação especial não é facultativa; ambas as lacunas contrariam o art. 30.",
      "Incorreta. Três anos é correto, mas a chefia não pode dispensar a avaliação especial obrigatória prevista no § 4º, realizada por comissão própria."
    ],
    "notaEditorial": "Revisão individual de cada alternativa; gabarito e fundamento preservados. CE/RN art. 30, caput e § 4º; CF art. 41. Consulta em 13/12/2026; fontes no relatório AUT-020/021."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT021_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut021(questions){
 const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-021 duplicado: '+r.id);patches.set(r.id,r);}
 const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-021 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});
 if(seen.size!==patches.size)throw Error('AUT-021 contém IDs órfãos');return result;
}
