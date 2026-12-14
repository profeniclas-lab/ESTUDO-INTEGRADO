// AUT-054: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-CONST-18-001-03",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-001",
      "topic": "Estrutura do Poder Judiciário",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Examine a organização judiciária. I. O CNJ é tribunal superior encarregado de julgar apelações de todos os ramos. II. O Poder Judiciário possui autonomia administrativa e financeira. III. O STF e tribunais superiores têm jurisdição em todo território nacional. Assinale as corretas.",
      "options": [
        "I, II e III.",
        "Apenas I e II.",
        "Apenas I e III.",
        "Apenas II e III."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: I foi incluída indevidamente. Não exerce jurisdição recursal.",
        "Incorreta: I foi incluída indevidamente. Não exerce jurisdição recursal. III foi excluída indevidamente. Art. 92, § 2º.",
        "Incorreta: I foi incluída indevidamente. Não exerce jurisdição recursal. II foi excluída indevidamente. Art. 99.",
        "Correta: I: falsa — Não exerce jurisdição recursal. II: verdadeira — Art. 99. III: verdadeira — Art. 92, § 2º."
      ],
      "explanation": "I: falsa — Não exerce jurisdição recursal. II: verdadeira — Art. 99. III: verdadeira — Art. 92, § 2º. Fundamento: CF, arts. 92–94, 96 e 99.",
      "concept": "O Judiciário é organizado em órgãos nacionais, federais especializados e justiça comum estadual; CNJ é órgão de controle, não instância recursal jurisdicional.",
      "trap": "Generalizar função jurisdicional a todos os órgãos.",
      "examTip": "TCU e Ministério Público não são órgãos do art. 92.",
      "newExample": "Tribunais elaboram propostas orçamentárias dentro dos limites da LDO.",
      "challenge": "Qual diferença entre sede e jurisdição?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 92–94, 96 e 99"
    },
    "id": "Q-CONST-18-001-03",
    "optionComments": [
      "Incorreta. II e III são verdadeiras, mas I atribui ao CNJ função jurisdicional recursal que não integra suas competências constitucionais de controle administrativo e financeiro.",
      "Incorreta. II decorre do art. 99, porém I é falsa porque o CNJ não funciona como tribunal superior de apelação; III também é verdadeira.",
      "Incorreta. III é verdadeira pelo art. 92, § 2º, mas I confunde controle administrativo com jurisdição recursal; II também corresponde ao texto constitucional.",
      "Correta. II e III reproduzem os arts. 99 e 92, § 2º; I é falsa porque o CNJ exerce controle administrativo, financeiro e disciplinar, não julgamento de apelações."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-18-003-01",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-003",
      "topic": "Supremo Tribunal Federal",
      "type": "ce",
      "difficulty": "media",
      "stem": "O STF é composto por 11 ministros e tem como atribuição precípua guardar a Constituição.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Arts. 101 e 102.",
        "Incorreta: A assertiva é verdadeira: Arts. 101 e 102."
      ],
      "explanation": "Arts. 101 e 102. Fundamento: CF, arts. 101–103-A; EC 122/2022.",
      "concept": "STF tem função central de guarda constitucional, além das competências penais, federativas e outras enumeradas no art. 102.",
      "trap": "Confundir STF com STJ.",
      "examTip": "Não confundir RE (constitucional) com REsp (legislação federal).",
      "newExample": "Uma ADC de lei federal é julgada no STF.",
      "challenge": "Qual idade máxima de ingresso?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 101–103-A; EC 122/2022"
    },
    "id": "Q-CONST-18-003-01",
    "optionComments": [
      "Correta. O art. 101 estabelece onze ministros e o art. 102 atribui ao Supremo Tribunal Federal, precipuamente, a guarda da Constituição.",
      "Incorreta. A composição de onze ministros é expressa na Constituição, assim como a missão primordial de guarda constitucional, sem excluir outras competências enumeradas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-18-003-03",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-003",
      "topic": "Supremo Tribunal Federal",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise as competências. I. STF julga ADC de lei municipal como competência ordinária do art. 102, I, a. II. Recurso extraordinário possui requisito de repercussão geral. III. STF julga ADI de lei estadual perante a CF. Assinale as corretas.",
      "options": [
        "Apenas I e II.",
        "I, II e III.",
        "Apenas III.",
        "Apenas II e III."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: I foi incluída indevidamente. ADC federal tem objeto federal. III foi excluída indevidamente. Art. 102, I, a.",
        "Incorreta: I foi incluída indevidamente. ADC federal tem objeto federal.",
        "Incorreta: II foi excluída indevidamente. Art. 102, § 3º.",
        "Correta: I: falsa — ADC federal tem objeto federal. II: verdadeira — Art. 102, § 3º. III: verdadeira — Art. 102, I, a."
      ],
      "explanation": "I: falsa — ADC federal tem objeto federal. II: verdadeira — Art. 102, § 3º. III: verdadeira — Art. 102, I, a. Fundamento: CF, arts. 101–103-A; EC 122/2022.",
      "concept": "STF tem função central de guarda constitucional, além das competências penais, federativas e outras enumeradas no art. 102.",
      "trap": "Confundir objetos de ADI e ADC.",
      "examTip": "Não confundir RE (constitucional) com REsp (legislação federal).",
      "newExample": "Lei estadual impugnada diretamente perante CF pode ser objeto de ADI no STF.",
      "challenge": "Qual maioria é exigida para súmula vinculante?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 101–103-A; EC 122/2022"
    },
    "id": "Q-CONST-18-003-03",
    "optionComments": [
      "Incorreta. I é falsa porque a ADC perante o STF tem objeto federal; II é verdadeira pela repercussão geral, e III também pela competência para ADI de lei estadual.",
      "Incorreta. II e III são verdadeiras, mas I confunde o objeto da ADC com outras ações de controle concentrado, pois lei municipal não é objeto de ADC no STF.",
      "Incorreta. III está correta, mas II também: a demonstração da repercussão geral integra os requisitos constitucionais do recurso extraordinário previstos no art. 102, § 3º.",
      "Correta. II corresponde ao art. 102, § 3º, e III ao inciso I, a; I é falsa porque ADC perante o STF se restringe a norma federal."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-18-003-04",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-003",
      "topic": "Supremo Tribunal Federal",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Após decisão de última instância, recorrente sustenta contrariedade direta a dispositivo da Constituição. Qual via se relaciona à guarda constitucional, preenchidos os requisitos?",
      "options": [
        "Recurso extraordinário ao STF.",
        "Reclamação administrativa ao CNJ como recurso universal.",
        "Recurso especial ao STJ apenas por contrariedade constitucional.",
        "Pedido de ADC individual perante o Senado."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Art. 102, III, a.",
        "Incorreta: CNJ não é instância judicial recursal.",
        "Incorreta: REsp tutela lei federal.",
        "Incorreta: Não é recurso nem competência do Senado."
      ],
      "explanation": "Art. 102, III, a. Fundamento: CF, arts. 101–103-A; EC 122/2022.",
      "concept": "STF tem função central de guarda constitucional, além das competências penais, federativas e outras enumeradas no art. 102.",
      "trap": "Trocar recurso extraordinário por especial.",
      "examTip": "Não confundir RE (constitucional) com REsp (legislação federal).",
      "newExample": "Repercussão geral deve ser demonstrada nos termos legais.",
      "challenge": "Qual diferença entre competência originária e recursal?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 101–103-A; EC 122/2022"
    },
    "id": "Q-CONST-18-003-04",
    "optionComments": [
      "Correta. O art. 102, III, a, prevê recurso extraordinário quando decisão de única ou última instância contrariar dispositivo constitucional, observados os requisitos de admissibilidade.",
      "Incorreta. O CNJ controla administração e finanças do Judiciário, mas não substitui os recursos jurisdicionais cabíveis contra decisões de última instância.",
      "Incorreta. O recurso especial tutela direito federal infraconstitucional nas hipóteses do art. 105, III; contrariedade direta à Constituição remete ao recurso extraordinário.",
      "Incorreta. ADC é ação objetiva perante o STF relativa a norma federal, com legitimados constitucionais específicos, e não recurso individual dirigido ao Senado."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-18-004-01",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-004",
      "topic": "Superior Tribunal de Justiça",
      "type": "ce",
      "difficulty": "media",
      "stem": "A Constituição fixa exatamente 33 ministros no STJ, proibindo número maior.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A assertiva é falsa: O art. 104 estabelece mínimo de 33.",
        "Correta: O art. 104 estabelece mínimo de 33."
      ],
      "explanation": "O art. 104 estabelece mínimo de 33. Fundamento: CF, arts. 104–105; EC 122/2022 e EC 125/2022; Lei 15.484/2026 e Emenda Regimental STJ 55/2026.",
      "concept": "STJ exerce competências originárias e recursais; REsp tutela interpretação de tratado ou lei federal nos casos do art. 105, III.",
      "trap": "Confundir mínimo e número fixo do STF.",
      "examTip": "Não usar STJ como terceira instância de reexame geral de fatos.",
      "newExample": "A composição pode superar o mínimo observadas regras constitucionais.",
      "challenge": "Quantos ministros há no STF segundo a CF?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 104–105; EC 122/2022 e EC 125/2022; Lei 15.484/2026 e Emenda Regimental STJ 55/2026"
    },
    "id": "Q-CONST-18-004-01",
    "optionComments": [
      "Incorreta. O art. 104 estabelece composição de no mínimo trinta e três ministros, e não número máximo ou fixo que impeça ampliação mediante disciplina legal.",
      "Correta. A expressão constitucional indica piso de composição do STJ; número superior a trinta e três não é, por si só, incompatível com o art. 104."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-18-004-03",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-004",
      "topic": "Superior Tribunal de Justiça",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Considere as competências do STJ. I. STJ julga governador por crime comum. II. A relevância da questão federal passou a ser exigida para recursos contra acórdãos publicados a partir de 03/09/2026, segundo regulamentação da EC 125. III. Recurso especial é via específica para impugnar diretamente qualquer violação da CF. Assinale a sequência correta.",
      "options": [
        "F, V, F",
        "F, F, F",
        "V, F, F",
        "V, V, F"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: I deveria ser V. Art. 105, I, a.",
        "Incorreta: I deveria ser V. Art. 105, I, a. II deveria ser V. Lei 15.484/2026 e Emenda Regimental 55/2026.",
        "Incorreta: II deveria ser V. Lei 15.484/2026 e Emenda Regimental 55/2026.",
        "Correta: I: verdadeira — Art. 105, I, a. II: verdadeira — Lei 15.484/2026 e Emenda Regimental 55/2026. III: falsa — Essa função é do RE."
      ],
      "explanation": "I: verdadeira — Art. 105, I, a. II: verdadeira — Lei 15.484/2026 e Emenda Regimental 55/2026. III: falsa — Essa função é do RE. Fundamento: CF, arts. 104–105; EC 122/2022 e EC 125/2022; Lei 15.484/2026 e Emenda Regimental STJ 55/2026.",
      "concept": "STJ exerce competências originárias e recursais; REsp tutela interpretação de tratado ou lei federal nos casos do art. 105, III.",
      "trap": "Confundir relevância e repercussão geral.",
      "examTip": "Não usar STJ como terceira instância de reexame geral de fatos.",
      "newExample": "Lei federal interpretada divergentemente pode ensejar REsp.",
      "challenge": "Qual entidade aprova a nomeação dos ministros?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 104–105; EC 122/2022 e EC 125/2022; Lei 15.484/2026 e Emenda Regimental STJ 55/2026"
    },
    "id": "Q-CONST-18-004-03",
    "optionComments": [
      "Incorreta. I é verdadeira porque o art. 105, I, a, prevê competência originária para crimes comuns de governadores; II é verdadeira e III é falsa.",
      "Incorreta. I não pode ser classificada como falsa, pois governadores são julgados pelo STJ nos crimes comuns, observados os critérios constitucionais e jurisprudenciais de competência.",
      "Incorreta. II também é verdadeira: a Lei 15.484/2026 e a Emenda Regimental 55/2026 regulamentaram o requisito para acórdãos publicados desde 3 de setembro de 2026.",
      "Correta. I corresponde ao art. 105, I, a; II à regulamentação do filtro de relevância; III é falsa porque violação constitucional direta é matéria de recurso extraordinário."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-18-006-01",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-006",
      "topic": "Justiça estadual e do DF",
      "type": "ce",
      "difficulty": "media",
      "stem": "Compete ao próprio Distrito Federal organizar e manter seu Judiciário por força exclusiva de autonomia local.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A assertiva é falsa: Art. 21, XIII atribui à União.",
        "Correta: Art. 21, XIII atribui à União."
      ],
      "explanation": "Art. 21, XIII atribui à União. Fundamento: CF, arts. 92, VII, 125, 126 e 21, XIII.",
      "concept": "Justiça estadual comum aprecia causas não atribuídas a outros ramos, salvo competências específicas da CF.",
      "trap": "Transferir a regra estadual ao DF.",
      "examTip": "DF tem autonomia política, mas Judiciário é organizado e mantido pela União.",
      "newExample": "TJDFT é organizado e mantido pela União.",
      "challenge": "Qual ente organiza justiça estadual?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 92, VII, 125, 126 e 21, XIII"
    },
    "id": "Q-CONST-18-006-01",
    "optionComments": [
      "Incorreta. O art. 21, XIII, atribui à União a organização e manutenção do Poder Judiciário do Distrito Federal e dos Territórios.",
      "Correta. A autonomia distrital não transfere ao DF a competência federal expressamente prevista para organizar e manter seu Poder Judiciário."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-18-006-03",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-006",
      "topic": "Justiça estadual e do DF",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Classifique as proposições. I. A Constituição estadual pode entregar à Justiça comum a competência privativa da Justiça Eleitoral. II. Estados devem observar princípios da CF ao organizar sua Justiça. III. União organiza e mantém o Judiciário do DF e Territórios. Assinale a sequência correta.",
      "options": [
        "V, F, F",
        "V, V, V",
        "F, V, V",
        "V, V, F"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: I deveria ser F. Deve respeitar repartição constitucional. II deveria ser V. Art. 125. III deveria ser V. Art. 21, XIII.",
        "Incorreta: I deveria ser F. Deve respeitar repartição constitucional.",
        "Correta: I: falsa — Deve respeitar repartição constitucional. II: verdadeira — Art. 125. III: verdadeira — Art. 21, XIII.",
        "Incorreta: I deveria ser F. Deve respeitar repartição constitucional. III deveria ser V. Art. 21, XIII."
      ],
      "explanation": "I: falsa — Deve respeitar repartição constitucional. II: verdadeira — Art. 125. III: verdadeira — Art. 21, XIII. Fundamento: CF, arts. 92, VII, 125, 126 e 21, XIII.",
      "concept": "Justiça estadual comum aprecia causas não atribuídas a outros ramos, salvo competências específicas da CF.",
      "trap": "Confundir autonomia organizacional e poder ilimitado.",
      "examTip": "DF tem autonomia política, mas Judiciário é organizado e mantido pela União.",
      "newExample": "Vara estadual não se torna eleitoral por lei estadual.",
      "challenge": "Qual é a natureza residual da Justiça estadual?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 92, VII, 125, 126 e 21, XIII"
    },
    "id": "Q-CONST-18-006-03",
    "optionComments": [
      "Incorreta. I é falsa porque a Constituição estadual não pode deslocar competência constitucional da Justiça Eleitoral; II e III são verdadeiras pelos arts. 125 e 21.",
      "Incorreta. II e III estão corretas, mas I viola a repartição constitucional de competências entre os ramos da Justiça, que não pode ser alterada por Constituição estadual.",
      "Correta. A sequência F, V, V distingue a competência eleitoral constitucional, a organização estadual sujeita aos princípios federais e a manutenção federal do Judiciário distrital.",
      "Incorreta. II é verdadeira, mas I é falsa pela competência eleitoral e III é verdadeira porque a União organiza e mantém o Judiciário distrital e territorial."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-18-006-04",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-006",
      "topic": "Justiça estadual e do DF",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Lei estadual de iniciativa de governador reorganiza diretamente o Judiciário, matéria reservada à iniciativa do TJ. Qual problema constitucional aparece?",
      "options": [
        "Inexistência de autonomia estadual para Judiciário.",
        "Inconstitucionalidade apenas material por abranger servidores.",
        "Vício formal de iniciativa, conforme art. 125, § 1º.",
        "Competência do TCU para sanar iniciativa."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Estados têm autonomia organizacional limitada.",
        "Incorreta: O vício descrito é formal.",
        "Correta: Competência de iniciativa foi desrespeitada.",
        "Incorreta: Controle de contas não corrige processo legislativo."
      ],
      "explanation": "Competência de iniciativa foi desrespeitada. Fundamento: CF, arts. 92, VII, 125, 126 e 21, XIII.",
      "concept": "Justiça estadual comum aprecia causas não atribuídas a outros ramos, salvo competências específicas da CF.",
      "trap": "Confundir organização e iniciativa.",
      "examTip": "DF tem autonomia política, mas Judiciário é organizado e mantido pela União.",
      "newExample": "Projeto do TJ submetido ao Legislativo segue a regra de iniciativa.",
      "challenge": "Qual artigo trata da organização estadual?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 92, VII, 125, 126 e 21, XIII"
    },
    "id": "Q-CONST-18-006-04",
    "optionComments": [
      "Incorreta. O art. 125 assegura organização judiciária estadual observados os princípios federais; a irregularidade do caso é a desconsideração da iniciativa reservada ao Tribunal de Justiça.",
      "Incorreta. O problema antecede o exame material do conteúdo: a apresentação do projeto por autoridade sem iniciativa reservada caracteriza vício formal subjetivo.",
      "Correta. O art. 125, § 1º, reserva ao Tribunal de Justiça a iniciativa da lei de organização judiciária; projeto iniciado pelo Governador viola essa reserva.",
      "Incorreta. O TCU exerce controle externo de recursos federais, sem competência para sanar vício de iniciativa legislativa em matéria de organização judiciária estadual."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-18-007-01",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-007",
      "topic": "Conselho Nacional de Justiça",
      "type": "ce",
      "difficulty": "media",
      "stem": "A competência regulamentar do CNJ é limitada: a EC 142/2026 vedou medidas contrárias às competências do Congresso Nacional.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Art. 103-B, § 4º, I atualizado.",
        "Incorreta: A assertiva é verdadeira: Art. 103-B, § 4º, I atualizado."
      ],
      "explanation": "Art. 103-B, § 4º, I atualizado. Fundamento: CF, arts. 92, 103-B e 49, V-A; EC 142/2026.",
      "concept": "CNJ integra Judiciário, mas não revisa mérito jurisdicional como órgão recursal.",
      "trap": "Interpretar poder regulamentar como poder legislativo geral.",
      "examTip": "Controle administrativo não autoriza anulação do mérito de acórdão judicial.",
      "newExample": "Congresso pode sustar atos exorbitantes nas matérias do art. 49, V-A.",
      "challenge": "A sustação alcança indiscriminadamente todo ato do CNJ?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 92, 103-B e 49, V-A; EC 142/2026"
    },
    "id": "Q-CONST-18-007-01",
    "optionComments": [
      "Correta. A EC 142/2026 incluiu no art. 103-B limitação expressa à atuação do CNJ quanto a medidas contrárias às competências constitucionais do Congresso Nacional.",
      "Incorreta. O poder regulamentar do CNJ permanece vinculado aos limites constitucionais de sua atuação e não autoriza usurpar competências atribuídas ao Congresso."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-18-007-03",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-007",
      "topic": "Conselho Nacional de Justiça",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Avalie os limites do CNJ. I. CNJ julga recurso extraordinário para redefinir interpretação constitucional. II. CNJ controla atuação administrativa e financeira do Judiciário. III. Art. 49, V-A prevê sustação de atos normativos exorbitantes nas matérias delimitadas. Assinale as corretas.",
      "options": [
        "Apenas III.",
        "Apenas I e III.",
        "Apenas II e III.",
        "I, II e III."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II foi excluída indevidamente. Art. 103-B, § 4º.",
        "Incorreta: I foi incluída indevidamente. Competência judicial do STF. II foi excluída indevidamente. Art. 103-B, § 4º.",
        "Correta: I: falsa — Competência judicial do STF. II: verdadeira — Art. 103-B, § 4º. III: verdadeira — EC 142/2026.",
        "Incorreta: I foi incluída indevidamente. Competência judicial do STF."
      ],
      "explanation": "I: falsa — Competência judicial do STF. II: verdadeira — Art. 103-B, § 4º. III: verdadeira — EC 142/2026. Fundamento: CF, arts. 92, 103-B e 49, V-A; EC 142/2026.",
      "concept": "CNJ integra Judiciário, mas não revisa mérito jurisdicional como órgão recursal.",
      "trap": "Confundir controle administrativo e jurisdicional.",
      "examTip": "Controle administrativo não autoriza anulação do mérito de acórdão judicial.",
      "newExample": "CNJ pode examinar legalidade de ato administrativo de tribunal.",
      "challenge": "Qual órgão susta atos nos casos do V-A?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 92, 103-B e 49, V-A; EC 142/2026"
    },
    "id": "Q-CONST-18-007-03",
    "optionComments": [
      "Incorreta. III é verdadeira pela EC 142/2026, mas II também: o CNJ exerce controle administrativo e financeiro do Judiciário nos termos do art. 103-B.",
      "Incorreta. I é falsa porque o julgamento de recurso extraordinário compete ao STF, não ao CNJ; II também é verdadeira pela competência constitucional de controle.",
      "Correta. II decorre do art. 103-B, § 4º, e III do art. 49, V-A; I confunde atribuição administrativa do CNJ com jurisdição constitucional.",
      "Incorreta. II e III são verdadeiras, mas I é falsa porque o CNJ não exerce competência jurisdicional recursal para rever interpretação constitucional do STF."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-18-007-04",
      "moduleId": "CONST-18",
      "subtopicId": "CONST-18-007",
      "topic": "Conselho Nacional de Justiça",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "CNJ edita ato normativo que extrapola sua competência regulamentar em direito processual penal. Qual mecanismo expresso foi acrescentado em dezembro de 2026?",
      "options": [
        "Presidente pode eliminar o CNJ por decreto.",
        "Congresso pode sustar o ato nos termos do art. 49, V-A.",
        "CNMP assume competência recursal do STF.",
        "Senado deve revogar toda decisão judicial relacionada."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Órgão constitucional não pode ser extinto por decreto.",
        "Correta: EC 142 e limite do § 4º do art. 103-B.",
        "Incorreta: Não é mecanismo previsto.",
        "Incorreta: Não é o alcance da regra."
      ],
      "explanation": "EC 142 e limite do § 4º do art. 103-B. Fundamento: CF, arts. 92, 103-B e 49, V-A; EC 142/2026.",
      "concept": "CNJ integra Judiciário, mas não revisa mérito jurisdicional como órgão recursal.",
      "trap": "Confundir sustação normativa delimitada com revisão jurisdicional ampla.",
      "examTip": "Controle administrativo não autoriza anulação do mérito de acórdão judicial.",
      "newExample": "A norma não autoriza Congresso a rever o mérito de sentença.",
      "challenge": "Qual é o alcance material do inciso V-A?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 92, 103-B e 49, V-A; EC 142/2026"
    },
    "id": "Q-CONST-18-007-04",
    "optionComments": [
      "Incorreta. O CNJ integra expressamente a estrutura constitucional do Judiciário e não pode ser extinto por simples decreto do Presidente da República.",
      "Correta. O art. 49, V-A, acrescentado pela EC 142/2026, permite ao Congresso sustar ato normativo do CNJ exorbitante do poder regulamentar em matéria processual penal.",
      "Incorreta. O CNMP controla a atuação administrativa e financeira do Ministério Público, sem assumir competência recursal constitucionalmente atribuída ao STF.",
      "Incorreta. O mecanismo acrescido incide sobre atos normativos exorbitantes nas matérias delimitadas, não autoriza o Senado a revogar indiscriminadamente decisões judiciais."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-19-001-03",
      "moduleId": "CONST-19",
      "subtopicId": "CONST-19-001",
      "topic": "Ministério Público: princípios e funções",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Avalie a atuação institucional do MP. I. Promove inquérito civil e ação civil pública para proteção de interesses difusos e coletivos. II. Exerce controle externo da atividade policial conforme LC. III. Exerce consultoria jurídica ordinária de entidade pública. Assinale as corretas.",
      "options": [
        "Apenas II e III.",
        "Apenas I e II.",
        "Apenas II.",
        "Apenas I e III."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: I foi excluída indevidamente. Art. 129, III. III foi incluída indevidamente. Expressamente vedada pelo inciso IX.",
        "Correta: I: verdadeira — Art. 129, III. II: verdadeira — Inciso VII. III: falsa — Expressamente vedada pelo inciso IX.",
        "Incorreta: I foi excluída indevidamente. Art. 129, III.",
        "Incorreta: II foi excluída indevidamente. Inciso VII. III foi incluída indevidamente. Expressamente vedada pelo inciso IX."
      ],
      "explanation": "I: verdadeira — Art. 129, III. II: verdadeira — Inciso VII. III: falsa — Expressamente vedada pelo inciso IX. Fundamento: CF, arts. 127 e 129.",
      "concept": "MP é instituição permanente essencial à função jurisdicional do Estado, não órgão de representação judicial do governo.",
      "trap": "Confundir defesa da ordem jurídica e defesa de governo.",
      "examTip": "Não confundir independência funcional com atuação sem limites legais.",
      "newExample": "MP pode fiscalizar respeito aos direitos constitucionais por serviços públicos.",
      "challenge": "Qual inciso veda consultoria a entidade pública?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 127 e 129"
    },
    "id": "Q-CONST-19-001-03",
    "optionComments": [
      "Incorreta. II é verdadeira pelo controle externo da atividade policial, mas III é falsa porque o art. 129, IX, veda consultoria jurídica de entidades públicas; I também é verdadeira.",
      "Correta. I corresponde ao art. 129, III, e II ao inciso VII; III é falsa porque a representação judicial e consultoria jurídica de entidades públicas são vedadas ao MP.",
      "Incorreta. II está correta, porém I também: o inquérito civil e a ação civil pública integram expressamente as funções institucionais do Ministério Público.",
      "Incorreta. I é verdadeira, mas III contraria vedação constitucional expressa à consultoria jurídica de entidades públicas; II também constitui função institucional."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-19-001-04",
      "moduleId": "CONST-19",
      "subtopicId": "CONST-19-001",
      "topic": "Ministério Público: princípios e funções",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Prefeitura pede ao promotor que represente o Município em disputa contratual patrimonial exclusivamente administrativa. Qual resposta institucional é adequada?",
      "options": [
        "MP somente pode atuar em processos penais.",
        "A representação jurídica do ente não é função do MP, expressamente vedada pelo art. 129, IX.",
        "MP deve assumir a advocacia municipal por autonomia funcional.",
        "MP representa necessariamente todo ente público."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Também possui funções cíveis.",
        "Correta: A função é distinta da defesa de interesses indisponíveis.",
        "Incorreta: Autonomia não supera vedação.",
        "Incorreta: A CF proíbe essa atribuição."
      ],
      "explanation": "A função é distinta da defesa de interesses indisponíveis. Fundamento: CF, arts. 127 e 129.",
      "concept": "MP é instituição permanente essencial à função jurisdicional do Estado, não órgão de representação judicial do governo.",
      "trap": "Confundir interesse público e representação do ente.",
      "examTip": "Não confundir independência funcional com atuação sem limites legais.",
      "newExample": "MP fiscaliza legalidade sem ser advogado do governo.",
      "challenge": "Qual função essencial representa o ente público?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 127 e 129"
    },
    "id": "Q-CONST-19-001-04",
    "optionComments": [
      "Incorreta. A atuação do MP não se restringe à esfera penal, abrangendo, entre outras funções, tutela coletiva e proteção do patrimônio público.",
      "Correta. O art. 129, IX, veda representação judicial e consultoria jurídica de entidades públicas pelo Ministério Público, cuja missão não substitui a advocacia municipal.",
      "Incorreta. A autonomia funcional protege o desempenho das atribuições institucionais, mas não permite assumir função constitucionalmente vedada de representação jurídica municipal.",
      "Incorreta. A representação judicial ordinária de entes públicos pertence à respectiva advocacia pública, e não constitui atribuição necessária do Ministério Público."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-CONST-19-002-01",
      "moduleId": "CONST-19",
      "subtopicId": "CONST-19-002",
      "topic": "Organização, garantias e vedações do MP",
      "type": "ce",
      "difficulty": "media",
      "stem": "O Ministério Público do Distrito Federal e Territórios é ramo do MPU.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Art. 128, I, d.",
        "Incorreta: A assertiva é verdadeira: Art. 128, I, d."
      ],
      "explanation": "Art. 128, I, d. A nomeação do procurador-geral de Justiça do MPDFT compete ao Presidente da República, a partir da lista tríplice. Fundamento: CF, arts. 128–129; LC 75/1993, art. 156.",
      "concept": "MPU reúne quatro ramos distintos; MPs estaduais têm organização própria nos limites constitucionais.",
      "trap": "Tomar DF como MP estadual.",
      "examTip": "PGR permite recondução sem limite numérico expresso na CF; chefias estaduais têm uma recondução.",
      "newExample": "MPDFT tem disciplina própria apesar de integrar MPU.",
      "challenge": "Quais outros ramos compõem MPU?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 128–129; LC 75/1993, art. 156"
    },
    "id": "Q-CONST-19-002-01",
    "optionComments": [
      "Correta. O art. 128, I, d, inclui expressamente o Ministério Público do Distrito Federal e Territórios entre os ramos do Ministério Público da União.",
      "Incorreta. A localização distrital não o torna Ministério Público estadual: o MPDFT integra constitucionalmente a estrutura do MPU, conforme art. 128."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; gabarito, fundamento geral e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT054_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut054(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-054 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-054 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-054 contém IDs órfãos');return result;}
