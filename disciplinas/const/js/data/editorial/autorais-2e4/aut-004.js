/** Fase 2E.4 — AUT-004. Fotografias imutáveis dos originais e novos campos. */
const records = [
  {
    "expected": {
      "id": "Q-CONST-15-004-04",
      "moduleId": "CONST-15",
      "subtopicId": "CONST-15-004",
      "topic": "Sanção, veto, promulgação e publicação",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Presidente não sanciona nem veta no prazo; não promulga em 48 horas posteriores e o Presidente do Senado também deixa de promulgar em igual prazo. A quem cabe promulgar na sequência do art. 66, § 7º?",
      "options": [
        "Presidente do STF.",
        "Vice-Presidente da República.",
        "Presidente da Câmara.",
        "Vice-Presidente do Senado Federal."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Não integra essa sequência.",
        "Incorreta: Não é a autoridade prevista no § 7º.",
        "Incorreta: Não é o substituto indicado.",
        "Correta: É a terceira autoridade prevista."
      ],
      "explanation": "É a terceira autoridade prevista. Fundamento: CF, art. 66.",
      "concept": "Sanção é concordância expressa ou tácita; veto é discordância jurídica por inconstitucionalidade ou política por interesse público.",
      "trap": "Trocar os vice-presidentes das instituições.",
      "examTip": "Silêncio não é veto tácito; prazo presidencial é em dias úteis.",
      "newExample": "Sanção tácita não elimina necessidade de promulgação.",
      "challenge": "Qual a diferença de promulgação para publicação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 66"
    },
    "id": "Q-CONST-15-004-04",
    "optionComments": [
      "Incorreta. O STF exerce a jurisdição constitucional, mas seu Presidente não integra a ordem de autoridades prevista para a promulgação de lei diante das omissões descritas no art. 66, § 7º.",
      "Incorreta. O Vice-Presidente da República pode substituir o Presidente nas hipóteses constitucionais próprias, mas não é a autoridade especificamente indicada para suprir a omissão sucessiva na promulgação de lei.",
      "Incorreta. A Câmara participa do processo legislativo, mas seu Presidente não recebe a competência subsidiária de promulgação prevista no art. 66, § 7º, que se dirige à direção do Senado.",
      "Correta. Depois da omissão do Presidente da República por quarenta e oito horas e da omissão do Presidente do Senado por igual prazo, compete ao Vice-Presidente do Senado realizar a promulgação."
    ],
    "explanation": "O silêncio presidencial após o prazo de veto produz sanção tácita (art. 66, § 3º). Nos casos de sanção tácita ou rejeição do veto, se não houver promulgação pelo Presidente da República em quarenta e oito horas, a competência passa ao Presidente do Senado; persistindo a omissão por igual prazo, passa ao Vice-Presidente do Senado, conforme o § 7º. Promulgação não se confunde com publicação.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, art. 66"
  },
  {
    "expected": {
      "id": "Q-CONST-15-005-02",
      "moduleId": "CONST-15",
      "subtopicId": "CONST-15-005",
      "topic": "Leis ordinárias, complementares e delegadas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual ato formaliza a delegação ao Presidente prevista no art. 68?",
      "options": [
        "Emenda à Constituição a cada caso.",
        "Medida provisória presidencial unilateral.",
        "Resolução do Congresso Nacional.",
        "Portaria ministerial."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Não corresponde ao rito do art. 68.",
        "Incorreta: Não é a forma de delegar.",
        "Correta: § 2º.",
        "Incorreta: Não é ato congressional válido para delegação."
      ],
      "explanation": "§ 2º. Fundamento: CF, arts. 47, 68 e 69.",
      "concept": "Lei complementar distingue-se da ordinária formalmente pelo quórum e materialmente pela reserva constitucional. Não há hierarquia geral entre as duas apenas pelo nome.",
      "trap": "Confundir ato de delegação e norma elaborada.",
      "examTip": "Delegação é resolução, não medida provisória; quórum de LC não transforma toda matéria em complementar.",
      "newExample": "Resolução deve delimitar conteúdo e termos do exercício.",
      "challenge": "Quem elabora lei delegada?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 47, 68 e 69"
    },
    "id": "Q-CONST-15-005-02",
    "optionComments": [
      "Incorreta. A emenda constitucional modifica o texto da Constituição e segue o procedimento do art. 60. A autorização para elaborar lei delegada já possui instrumento próprio no art. 68, dispensando alteração constitucional.",
      "Incorreta. Medida provisória é ato normativo presidencial com força de lei, submetido ao Congresso posteriormente. A delegação legislativa exige manifestação autorizadora do Congresso, não uma decisão unilateral do Presidente.",
      "Correta. A resolução do Congresso Nacional formaliza a delegação e delimita o conteúdo autorizado e as condições de seu exercício, conforme o art. 68, § 2º.",
      "Incorreta. Portaria ministerial é ato administrativo expedido por autoridade do Executivo. Ela não pode transferir ao Presidente competência legislativa que depende de resolução do Congresso Nacional."
    ],
    "explanation": "A lei delegada é elaborada pelo Presidente após solicitação de delegação ao Congresso Nacional. O art. 68, § 2º, prevê resolução congressional que delimita o conteúdo e os termos da autorização. A resolução não é a própria lei delegada; a elaboração posterior deve respeitar seus limites e as matérias constitucionalmente indelegáveis.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, arts. 47, 68 e 69"
  },
  {
    "expected": {
      "id": "Q-CONST-15-006-02",
      "moduleId": "CONST-15",
      "subtopicId": "CONST-15-006",
      "topic": "Medidas provisórias",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual tema é vedado à MP expressamente pelo art. 62, § 1º?",
      "options": [
        "Crédito extraordinário nas hipóteses do art. 167, § 3º.",
        "Matéria administrativa sem reserva ou proibição específica.",
        "Relevância econômica em matéria não reservada e sem vedação material.",
        "Direito processual civil."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: É ressalva orçamentária expressa.",
        "Incorreta: Pode ser analisada à luz dos pressupostos.",
        "Incorreta: Não está vedada por esse motivo isolado.",
        "Correta: Inciso I, b."
      ],
      "explanation": "Inciso I, b. Fundamento: CF, art. 62; EC 32/2001.",
      "concept": "MP é ato normativo presidencial com força de lei sujeito a exame congressional, em caso de relevância e urgência.",
      "trap": "Confundir direito civil e processual civil.",
      "examTip": "Prazo de vigência não é 45 dias; 45 é marco de urgência, não caducidade.",
      "newExample": "MP não pode modificar regras processuais penais.",
      "challenge": "Qual a ressalva orçamentária constitucional?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 62; EC 32/2001"
    },
    "id": "Q-CONST-15-006-02",
    "optionComments": [
      "Incorreta. Embora medidas provisórias sofram restrições em matéria orçamentária, o art. 62, § 1º, I, d, ressalva os créditos extraordinários nas hipóteses constitucionais de despesas urgentes e imprevisíveis do art. 167, § 3º.",
      "Incorreta. Matéria administrativa não é genericamente proibida para medida provisória. É preciso verificar relevância, urgência, competência e ausência de impedimentos específicos, inclusive eventual reserva de lei complementar.",
      "Incorreta. A relevância econômica não constitui vedação material por si só. O Presidente deve demonstrar também urgência e respeitar as demais condições e proibições constitucionais para editar a medida.",
      "Correta. O art. 62, § 1º, I, b, proíbe medidas provisórias sobre direito penal, processual penal e processual civil. A urgência não autoriza afastar essa vedação expressa."
    ],
    "explanation": "A medida provisória exige relevância e urgência e está sujeita aos limites materiais do art. 62, § 1º. A proibição relativa ao processo civil não significa proibição genérica de todo direito civil. Também há limites orçamentários, com exceção expressa para créditos extraordinários nas condições do art. 167, § 3º. O gabarito identifica matéria diretamente vedada pela Constituição.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, art. 62; EC 32/2001"
  },
  {
    "expected": {
      "id": "Q-CONST-19-001-01",
      "moduleId": "CONST-19",
      "subtopicId": "CONST-19-001",
      "topic": "Ministério Público: princípios e funções",
      "type": "ce",
      "difficulty": "media",
      "stem": "A promoção da ação penal pública é função institucional privativa do MP, na forma da lei.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Art. 129, I.",
        "Incorreta: A assertiva é verdadeira: Art. 129, I."
      ],
      "explanation": "Art. 129, I. Fundamento: CF, arts. 127 e 129.",
      "concept": "MP é instituição permanente essencial à função jurisdicional do Estado, não órgão de representação judicial do governo.",
      "trap": "Confundir ação pública e qualquer ação penal.",
      "examTip": "Não confundir independência funcional com atuação sem limites legais.",
      "newExample": "Existe ação privada subsidiária nos termos do art. 5º, LIX, em caso de inércia no prazo legal.",
      "challenge": "Quem exerce o controle externo da atividade policial?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 127 e 129"
    },
    "id": "Q-CONST-19-001-01",
    "optionComments": [
      "Correta. O art. 129, I, atribui privativamente ao Ministério Público a promoção da ação penal pública, nos termos legais, como parte de sua missão de defesa da ordem jurídica.",
      "Incorreta. Negar a assertiva desconsidera a titularidade constitucional da ação penal pública pelo Ministério Público. A eventual ação privada subsidiária por inércia no prazo legal não transforma essa atribuição institucional em competência ordinariamente compartilhada."
    ],
    "explanation": "A ação penal pública é de titularidade privativa do Ministério Público, conforme o art. 129, I. Isso não significa que toda ação penal seja pública: a legislação prevê hipóteses de ação privada, e o art. 5º, LIX, garante ação privada subsidiária quando a pública não for proposta no prazo legal. O comando trata especificamente da função institucional do MP.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, arts. 127 e 129"
  },
  {
    "expected": {
      "id": "Q-CONST-19-001-02",
      "moduleId": "CONST-19",
      "subtopicId": "CONST-19-001",
      "topic": "Ministério Público: princípios e funções",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual alternativa reúne os três princípios institucionais expressos do MP?",
      "options": [
        "Hierarquia, unidade e dependência funcional.",
        "Legalidade, moralidade e continuidade.",
        "Unidade, indivisibilidade e independência funcional.",
        "Indivisibilidade, vitaliciedade e inamovibilidade."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Contraria independência.",
        "Incorreta: Não são o trio do § 1º.",
        "Correta: Art. 127, § 1º.",
        "Incorreta: As duas últimas são garantias de membros."
      ],
      "explanation": "Art. 127, § 1º. Fundamento: CF, arts. 127 e 129.",
      "concept": "MP é instituição permanente essencial à função jurisdicional do Estado, não órgão de representação judicial do governo.",
      "trap": "Trocar princípios institucionais e garantias.",
      "examTip": "Não confundir independência funcional com atuação sem limites legais.",
      "newExample": "Substituição regular de integrante não extingue atuação institucional.",
      "challenge": "Qual artigo contém o trio?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 127 e 129"
    },
    "id": "Q-CONST-19-001-02",
    "optionComments": [
      "Incorreta. Unidade é princípio institucional, mas hierarquia e dependência funcional não compõem o trio do art. 127, § 1º. A atuação funcional de cada membro não se subordina a ordens sobre sua convicção jurídica.",
      "Incorreta. Legalidade e moralidade orientam a atuação administrativa, e continuidade é associada aos serviços públicos. Esses conceitos não correspondem à enumeração específica dos princípios institucionais do Ministério Público.",
      "Correta. Unidade, indivisibilidade e independência funcional são os princípios expressos do art. 127, § 1º. Eles conciliam atuação institucional, substituição regular dos membros e autonomia no exercício das atribuições jurídicas.",
      "Incorreta. Indivisibilidade integra o trio, mas vitaliciedade e inamovibilidade são garantias dos membros, previstas no art. 128, § 5º. A alternativa mistura princípios da instituição com garantias individuais da carreira."
    ],
    "explanation": "O art. 127, § 1º, estabelece unidade, indivisibilidade e independência funcional. A unidade exprime atuação institucional dentro do respectivo Ministério Público; a indivisibilidade permite substituições regulares sem ruptura da atuação; a independência funcional protege a convicção jurídica dos membros dentro da lei. As garantias de vitaliciedade, inamovibilidade e irredutibilidade de subsídio possuem previsão distinta.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, arts. 127 e 129"
  },
  {
    "expected": {
      "id": "Q-CONST-19-002-02",
      "moduleId": "CONST-19",
      "subtopicId": "CONST-19-002",
      "topic": "Organização, garantias e vedações do MP",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "O mandato do Procurador-Geral da República dura ______ anos, com ______.",
      "options": [
        "dois; recondução permitida.",
        "dois; proibição absoluta de recondução.",
        "quatro; uma única recondução.",
        "três; nomeação exclusivamente pelo STF."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Art. 128, § 1º.",
        "Incorreta: Recondução é permitida.",
        "Incorreta: Não corresponde ao texto.",
        "Incorreta: PGR é nomeado pelo Presidente com aprovação do Senado."
      ],
      "explanation": "Art. 128, § 1º. Fundamento: CF, arts. 128–129.",
      "concept": "MPU reúne quatro ramos distintos; MPs estaduais têm organização própria nos limites constitucionais.",
      "trap": "Confundir PGR com mandato presidencial.",
      "examTip": "PGR permite recondução sem limite numérico expresso na CF; chefias estaduais têm uma recondução.",
      "newExample": "Nova nomeação para recondução depende do procedimento constitucional.",
      "challenge": "Qual quórum do Senado?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 128–129"
    },
    "id": "Q-CONST-19-002-02",
    "optionComments": [
      "Correta. O art. 128, § 1º, prevê mandato de dois anos para o Procurador-Geral da República e admite recondução, mediante observância do procedimento constitucional de nomeação e aprovação pelo Senado.",
      "Incorreta. Dois anos correspondem à duração do mandato, mas não existe proibição absoluta de recondução. O próprio dispositivo constitucional admite novo mandato quando cumprido o procedimento exigido.",
      "Incorreta. O mandato do PGR não coincide com o mandato presidencial de quatro anos. Além disso, a Constituição não estabelece para o PGR um limite expresso de apenas uma recondução.",
      "Incorreta. O PGR não possui mandato de três anos nem é nomeado pelo Supremo Tribunal Federal. A nomeação compete ao Presidente da República, após aprovação pela maioria absoluta dos integrantes do Senado."
    ],
    "explanation": "O Procurador-Geral da República chefia o Ministério Público da União. Pelo art. 128, § 1º, é nomeado pelo Presidente entre integrantes da carreira maiores de trinta e cinco anos, após aprovação da maioria absoluta do Senado, para mandato de dois anos, admitida recondução. Diferentemente das chefias estaduais e do MPDFT, a norma do PGR não fixa limite numérico expresso de reconduções.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, arts. 128–129"
  },
  {
    "expected": {
      "id": "Q-CONST-19-002-04",
      "moduleId": "CONST-19",
      "subtopicId": "CONST-19-002",
      "topic": "Organização, garantias e vedações do MP",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Presidente decide destituir o PGR no meio do mandato sem ouvir o Senado. Qual exigência foi desrespeitada?",
      "options": [
        "Autorização de dois terços da Câmara.",
        "Sentença judicial condenatória obrigatória para destituir da chefia.",
        "Autorização prévia da maioria absoluta do Senado, art. 128, § 2º.",
        "Lista tríplice formada pelo STF para destituição."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Quórum e Casa incorretos.",
        "Incorreta: Destituição da chefia não se confunde com perda do cargo vitalício.",
        "Correta: A destituição não é unilateral.",
        "Incorreta: Não há essa regra."
      ],
      "explanation": "A destituição não é unilateral. Fundamento: CF, arts. 128–129.",
      "concept": "MPU reúne quatro ramos distintos; MPs estaduais têm organização própria nos limites constitucionais.",
      "trap": "Confundir mandato de chefia e vínculo na carreira.",
      "examTip": "PGR permite recondução sem limite numérico expresso na CF; chefias estaduais têm uma recondução.",
      "newExample": "Término do mandato de PGR não implica perda automática do cargo de carreira.",
      "challenge": "Qual regra de aprovação para nomeação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 128–129"
    },
    "id": "Q-CONST-19-002-04",
    "optionComments": [
      "Incorreta. A autorização por dois terços da Câmara está relacionada a outras competências constitucionais, não à destituição do PGR. A Constituição atribui esse controle prévio ao Senado por maioria absoluta.",
      "Incorreta. A destituição da função temporária de chefia não equivale necessariamente à perda do cargo efetivo de membro vitalício. O art. 128, § 2º, estabelece procedimento político-constitucional próprio para a destituição.",
      "Correta. A iniciativa presidencial de destituir o PGR antes do término do mandato depende de autorização prévia da maioria absoluta do Senado. Sem essa deliberação, não se atende ao art. 128, § 2º.",
      "Incorreta. O STF não elabora lista tríplice para autorizar a destituição do PGR. A exigência constitucional é a autorização senatorial, que não pode ser substituída por seleção de nomes."
    ],
    "explanation": "O mandato de chefia do PGR é protegido contra destituição unilateral. O art. 128, § 2º, exige autorização prévia da maioria absoluta do Senado para a destituição por iniciativa presidencial, complementado pelo art. 52, XI, que prevê votação secreta. A medida não se confunde com a perda do cargo de carreira, submetida às garantias constitucionais dos membros do Ministério Público.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, arts. 128–129"
  },
  {
    "expected": {
      "id": "Q-CONST-19-004-01",
      "moduleId": "CONST-19",
      "subtopicId": "CONST-19-004",
      "topic": "Advocacia Pública",
      "type": "ce",
      "difficulty": "media",
      "stem": "O ingresso nas classes iniciais das carreiras da AGU se dá mediante concurso público de provas e títulos.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Art. 131, § 2º.",
        "Incorreta: A assertiva é verdadeira: Art. 131, § 2º."
      ],
      "explanation": "Art. 131, § 2º. Fundamento: CF, arts. 131–132.",
      "concept": "Advocacia pública representa os entes públicos e fornece consultoria jurídica; não é instituição de acusação penal pública.",
      "trap": "Confundir nomeação do chefe e carreira.",
      "examTip": "Não confundir livre nomeação do chefe da AGU com ingresso na carreira.",
      "newExample": "Advogado-Geral é livremente nomeado dentro dos requisitos; integrantes de carreira ingressam por concurso.",
      "challenge": "Qual idade exigida do chefe da AGU segundo redação constitucional?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 131–132"
    },
    "id": "Q-CONST-19-004-01",
    "optionComments": [
      "Correta. O art. 131, § 2º, exige concurso público que avalie provas e títulos para ingresso nas classes iniciais das carreiras da Advocacia-Geral da União.",
      "Incorreta. A livre nomeação do Advogado-Geral da União não elimina a exigência de concurso para ingresso nas carreiras. A Constituição distingue expressamente o cargo de chefia da forma de investidura nos cargos iniciais."
    ],
    "explanation": "O art. 131 estabelece o regime da AGU. Seu § 1º disciplina a livre nomeação do Advogado-Geral da União, observados os requisitos constitucionais; o § 2º exige concurso público de provas e títulos para ingresso nas classes iniciais das carreiras. A escolha política da chefia não torna os cargos efetivos de carreira de livre provimento.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, arts. 131–132"
  },
  {
    "expected": {
      "id": "Q-CONST-19-004-02",
      "moduleId": "CONST-19",
      "subtopicId": "CONST-19-004",
      "topic": "Advocacia Pública",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual atribuição do art. 131 é própria da AGU?",
      "options": [
        "Promoção privativa da ação penal pública.",
        "Representação judicial e extrajudicial da União e consultoria jurídica ao Executivo federal.",
        "Controle administrativo e disciplinar dos magistrados.",
        "Defesa judicial gratuita de necessitados como finalidade institucional precípua."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Função do MP.",
        "Correta: Funções constitucionais.",
        "Incorreta: Competência do CNJ.",
        "Incorreta: Função da Defensoria."
      ],
      "explanation": "Funções constitucionais. Fundamento: CF, arts. 131–132.",
      "concept": "Advocacia pública representa os entes públicos e fornece consultoria jurídica; não é instituição de acusação penal pública.",
      "trap": "Trocar as funções essenciais à Justiça.",
      "examTip": "Não confundir livre nomeação do chefe da AGU com ingresso na carreira.",
      "newExample": "Parecer de consultoria de órgão do Executivo federal pode integrar atuação da AGU.",
      "challenge": "Quem representa Estados e DF?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 131–132"
    },
    "id": "Q-CONST-19-004-02",
    "optionComments": [
      "Incorreta. A promoção da ação penal pública pertence privativamente ao Ministério Público, nos termos do art. 129, I. A AGU representa juridicamente a União e não exerce essa titularidade acusatória.",
      "Correta. O art. 131 atribui à AGU a representação judicial e extrajudicial da União, diretamente ou por órgão vinculado, e as atividades de consultoria e assessoramento jurídico do Poder Executivo federal.",
      "Incorreta. O controle administrativo e financeiro do Judiciário e a fiscalização dos deveres funcionais dos magistrados integram as competências do CNJ, nos termos do art. 103-B, não as atribuições institucionais da AGU.",
      "Incorreta. A orientação jurídica e a defesa gratuita dos necessitados constituem missão constitucional da Defensoria Pública. A AGU atua na representação da União e no assessoramento jurídico do Executivo, com finalidade institucional diferente."
    ],
    "explanation": "O art. 131 distingue a representação judicial e extrajudicial da União das atividades de consultoria e assessoramento jurídico do Executivo federal. A advocacia pública não se confunde com o Ministério Público, o controle exercido pelo CNJ ou a assistência jurídica integral da Defensoria Pública. Na execução da dívida ativa tributária da União, observa-se ainda a regra específica do § 3º.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, arts. 131–132"
  },
  {
    "expected": {
      "id": "Q-CONST-19-004-04",
      "moduleId": "CONST-19",
      "subtopicId": "CONST-19-004",
      "topic": "Advocacia Pública",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um Estado deseja que o procurador de carreira assuma a consultoria jurídica de órgão estadual. A qual função constitucional corresponde?",
      "options": [
        "Defensoria pública por ser serviço estatal.",
        "Advocacia pública estadual do art. 132.",
        "Ministério Público estadual, em razão de interesse administrativo.",
        "CNMP por se tratar de questão disciplinar."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Sua missão é assistência e defesa de necessitados.",
        "Correta: Consultoria jurídica do próprio ente.",
        "Incorreta: MP não presta consultoria a entidades públicas.",
        "Incorreta: Não é consultoria."
      ],
      "explanation": "Consultoria jurídica do próprio ente. Fundamento: CF, arts. 131–132.",
      "concept": "Advocacia pública representa os entes públicos e fornece consultoria jurídica; não é instituição de acusação penal pública.",
      "trap": "Confundir defesa institucional de direitos e assessoramento público.",
      "examTip": "Não confundir livre nomeação do chefe da AGU com ingresso na carreira.",
      "newExample": "Procuradoria pode representar Estado em demanda judicial de sua competência.",
      "challenge": "Qual dispositivo rege a AGU?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, arts. 131–132"
    },
    "id": "Q-CONST-19-004-04",
    "optionComments": [
      "Incorreta. A Defensoria Pública presta orientação e defesa jurídica aos necessitados, conforme o art. 134. O fato de integrar a estrutura estatal não a torna órgão de assessoramento jurídico geral do governo estadual.",
      "Correta. O art. 132 atribui aos procuradores dos Estados e do Distrito Federal a representação judicial e a consultoria jurídica das respectivas unidades federadas. O assessoramento descrito corresponde à advocacia pública estadual.",
      "Incorreta. O Ministério Público defende a ordem jurídica e os interesses constitucionalmente protegidos, não representa juridicamente o governo estadual. O art. 129, IX, veda a representação judicial e a consultoria jurídica de entidades públicas pelo MP.",
      "Incorreta. O CNMP exerce controle administrativo e financeiro do Ministério Público e fiscaliza deveres funcionais de seus membros, nos termos do art. 130-A. Não é órgão geral de consultoria jurídica dos Estados."
    ],
    "explanation": "A advocacia pública estadual, regulada pelo art. 132, tem como funções a representação judicial e a consultoria jurídica do respectivo Estado ou Distrito Federal, desempenhadas por procuradores de carreira. Elaborar parecer sobre questão administrativa estadual é atividade compatível com essa atribuição. A atuação fiscalizatória do Ministério Público e a assistência da Defensoria possuem finalidades diversas.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, arts. 131–132"
  },
  {
    "expected": {
      "id": "Q-CONST-19-005-02",
      "moduleId": "CONST-19",
      "subtopicId": "CONST-19-005",
      "topic": "Advocacia",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "O advogado é indispensável à administração da justiça e inviolável por atos e manifestações no exercício da profissão, nos limites ______.",
      "options": [
        "do decreto municipal exclusivamente.",
        "de qualquer decisão administrativa sem fundamento.",
        "da lei.",
        "definidos por ele próprio."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A CF remete à lei.",
        "Incorreta: Não elimina a exigência legal.",
        "Correta: Art. 133.",
        "Incorreta: Não há autonomia para definir imunidade."
      ],
      "explanation": "Art. 133. Fundamento: CF, art. 133; Lei 8.906/1994.",
      "concept": "A advocacia desempenha função essencial à Justiça e protege a defesa técnica; inviolabilidade funcional não é imunidade absoluta.",
      "trap": "Omitir a cláusula limitadora.",
      "examTip": "Inviolabilidade não equivale a irresponsabilidade ilimitada.",
      "newExample": "Defesa profissional não autoriza ilícitos desconectados da função.",
      "challenge": "A proteção é absoluta ou funcional?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 133; Lei 8.906/1994"
    },
    "id": "Q-CONST-19-005-02",
    "optionComments": [
      "Incorreta. Um decreto municipal não define exclusivamente o alcance da inviolabilidade profissional do advogado. O art. 133 remete à lei, e a disciplina profissional é estabelecida no ordenamento federal.",
      "Incorreta. Uma decisão administrativa desprovida de fundamento não substitui a delimitação legal da prerrogativa. Seu exercício e suas restrições devem respeitar a Constituição e as normas aplicáveis.",
      "Correta. O art. 133 protege atos e manifestações profissionais dentro dos limites legais. O Estatuto da Advocacia complementa essa proteção, que visa assegurar a defesa técnica e não uma imunidade pessoal ilimitada.",
      "Incorreta. O advogado não pode determinar unilateralmente a extensão de sua própria inviolabilidade. A garantia é funcional e seus limites decorrem da Constituição, da lei e da interpretação jurídica aplicável."
    ],
    "explanation": "A indispensabilidade da advocacia à administração da justiça é acompanhada de inviolabilidade funcional, nos termos do art. 133 da Constituição e do art. 2º, § 3º, da Lei 8.906/1994. A proteção alcança atos e manifestações no exercício profissional, dentro dos limites legais; não autoriza qualquer conduta ilícita nem impede toda responsabilização. Sua finalidade é garantir independência e efetividade da defesa.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, art. 133; Lei 8.906/1994; Estatuto da Advocacia: https://planalto.gov.br/ccivil_03/leis/l8906.htm"
  },
  {
    "expected": {
      "id": "Q-CONST-16-001-01",
      "moduleId": "CONST-16",
      "subtopicId": "CONST-16-001",
      "topic": "Fiscalização contábil, financeira, orçamentária, operacional e patrimonial",
      "type": "ce",
      "difficulty": "media",
      "stem": "A fiscalização prevista no art. 70 alcança a aplicação de subvenções e renúncias de receitas.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: São objetos expressos do caput.",
        "Incorreta: A assertiva é verdadeira: São objetos expressos do caput."
      ],
      "explanation": "São objetos expressos do caput. Fundamento: CF, art. 70.",
      "concept": "Fiscalização constitucional examina registros, finanças, execução do orçamento, desempenho operacional e patrimônio, não apenas saldos contábeis.",
      "trap": "Achar que só despesas pagas são fiscalizáveis.",
      "examTip": "Não reduza fiscalização à legalidade nem exclua renúncias de receitas, que também afetam recursos públicos.",
      "newExample": "Benefício fiscal concedido pode ser avaliado pelos controles constitucionais.",
      "challenge": "Quais são os três critérios clássicos do caput?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 70"
    },
    "id": "Q-CONST-16-001-01",
    "optionComments": [
      "Correta. O art. 70 inclui expressamente subvenções e renúncias de receitas no objeto da fiscalização. Tanto a aplicação de recursos transferidos quanto os benefícios que reduzem arrecadação possuem repercussão sobre as contas públicas.",
      "Incorreta. A fiscalização constitucional não se limita a despesas diretamente pagas pela Administração. A concessão de benefícios fiscais e a utilização de subvenções também se submetem ao controle da gestão dos recursos públicos."
    ],
    "explanation": "O art. 70 estabelece fiscalização contábil, financeira, orçamentária, operacional e patrimonial, considerando legalidade, legitimidade, economicidade, aplicação de subvenções e renúncia de receitas. A concessão de incentivo tributário, por exemplo, pode afetar a arrecadação mesmo sem pagamento direto. O controle externo do Congresso e os sistemas de controle interno alcançam essas dimensões.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, art. 70"
  },
  {
    "expected": {
      "id": "Q-CONST-16-001-02",
      "moduleId": "CONST-16",
      "subtopicId": "CONST-16-001",
      "topic": "Fiscalização contábil, financeira, orçamentária, operacional e patrimonial",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe 1. Legalidade; 2. Economicidade; 3. Fiscalização operacional a (a) uso racional de recursos; (b) desempenho e resultados; (c) conformidade com normas.",
      "options": [
        "1-c, 2-b, 3-a.",
        "1-c, 2-a, 3-b.",
        "1-a, 2-c, 3-b.",
        "1-b, 2-a, 3-c."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Troca economicidade e operacional.",
        "Correta: Distingue critério, desempenho e conformidade.",
        "Incorreta: Inverte legalidade e economicidade.",
        "Incorreta: Troca conformidade e desempenho."
      ],
      "explanation": "Distingue critério, desempenho e conformidade. Fundamento: CF, art. 70.",
      "concept": "Fiscalização constitucional examina registros, finanças, execução do orçamento, desempenho operacional e patrimônio, não apenas saldos contábeis.",
      "trap": "Confundir análise de custo com controle exclusivo de legalidade.",
      "examTip": "Não reduza fiscalização à legalidade nem exclua renúncias de receitas, que também afetam recursos públicos.",
      "newExample": "Auditoria operacional verifica resultados de política pública, inclusive qualidade.",
      "challenge": "Que dimensão fiscaliza bens públicos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 70"
    },
    "id": "Q-CONST-16-001-02",
    "optionComments": [
      "Incorreta. A legalidade foi corretamente ligada à conformidade normativa, mas a alternativa inverte os demais conceitos: economicidade examina o emprego racional dos recursos, enquanto fiscalização operacional avalia desempenho e resultados.",
      "Correta. Legalidade verifica conformidade com as normas; economicidade examina custos e uso racional de recursos sem sacrificar a qualidade necessária; fiscalização operacional avalia o funcionamento, o desempenho e os resultados da gestão.",
      "Incorreta. A avaliação de resultados está corretamente associada à fiscalização operacional, mas legalidade não significa essencialmente reduzir custos. A conformidade normativa corresponde à legalidade, e o uso racional dos recursos à economicidade.",
      "Incorreta. A economicidade foi corretamente relacionada ao uso racional dos recursos, porém a alternativa confunde legalidade com desempenho e fiscalização operacional com mera conformidade normativa."
    ],
    "explanation": "O art. 70 permite distinguir critérios e dimensões de controle. A legalidade examina a observância das normas; a economicidade analisa o uso racional dos recursos, considerando custos e qualidade adequada; a fiscalização operacional investiga aspectos do desempenho de programas e organizações, como eficiência, eficácia e efetividade. Esses enfoques são complementares, não excludentes.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, art. 70"
  },
  {
    "expected": {
      "id": "Q-CONST-16-004-01",
      "moduleId": "CONST-16",
      "subtopicId": "CONST-16-004",
      "topic": "Controle interno",
      "type": "ce",
      "difficulty": "media",
      "stem": "O art. 74 exige que somente o Executivo mantenha sistema de controle interno.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A assertiva é falsa: Inclui Legislativo, Executivo e Judiciário.",
        "Correta: Inclui Legislativo, Executivo e Judiciário."
      ],
      "explanation": "Inclui Legislativo, Executivo e Judiciário. Fundamento: CF, art. 74.",
      "concept": "Controle interno acompanha gestão de cada Poder, integrado aos demais sistemas, sem substituir controle externo.",
      "trap": "Excluir outros Poderes da fiscalização interna.",
      "examTip": "Não atribua controle interno exclusivamente ao Executivo nem confunda responsabilidade solidária por omissão e autoria material.",
      "newExample": "Tribunal deve contar com controle interno de sua gestão administrativa.",
      "challenge": "O controle interno substitui o externo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 74"
    },
    "id": "Q-CONST-16-004-01",
    "optionComments": [
      "Incorreta. O termo somente restringe indevidamente o art. 74: a Constituição determina que Legislativo, Executivo e Judiciário mantenham sistema de controle interno de forma integrada, e não apenas o Executivo.",
      "Correta. O dever constitucional de controle interno abrange os três Poderes. Cada um acompanha sua gestão e coopera com o controle externo, sem que a separação funcional elimine a fiscalização de seus próprios atos."
    ],
    "explanation": "O art. 74 exige que os Poderes Legislativo, Executivo e Judiciário mantenham sistema de controle interno de forma integrada. Entre suas finalidades estão avaliar metas e programas, verificar legalidade e resultados da gestão, controlar operações de crédito e apoiar o controle externo. A existência de fiscalização pelo Tribunal de Contas não dispensa a estrutura de controle interno de cada Poder.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, art. 74"
  },
  {
    "expected": {
      "id": "Q-CONST-16-004-02",
      "moduleId": "CONST-16",
      "subtopicId": "CONST-16-004",
      "topic": "Controle interno",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual dever constitucional tem o responsável pelo controle interno ao conhecer irregularidade?",
      "options": [
        "Dar ciência ao TCU, sob pena de responsabilidade solidária.",
        "Omitir informação até condenação criminal definitiva.",
        "Encaminhar apenas ao próprio setor, vedada comunicação externa.",
        "Declarar automaticamente perda de cargo de todos os agentes."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Art. 74, § 1º.",
        "Incorreta: Dever nasce com conhecimento da irregularidade.",
        "Incorreta: CF determina ciência ao TCU.",
        "Incorreta: Controle interno não determina sanção automática."
      ],
      "explanation": "Art. 74, § 1º. Fundamento: CF, art. 74.",
      "concept": "Controle interno acompanha gestão de cada Poder, integrado aos demais sistemas, sem substituir controle externo.",
      "trap": "Confundir comunicação e julgamento final.",
      "examTip": "Não atribua controle interno exclusivamente ao Executivo nem confunda responsabilidade solidária por omissão e autoria material.",
      "newExample": "Controle interno pode comunicar irregularidade sem presumir culpa de todos os envolvidos.",
      "challenge": "Qual consequência constitucional de omissão?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "legalBasis": "CF, art. 74"
    },
    "id": "Q-CONST-16-004-02",
    "optionComments": [
      "Correta. O art. 74, § 1º, determina que os responsáveis pelo controle interno comuniquem ao TCU a irregularidade ou ilegalidade de que tenham conhecimento, sob pena de responsabilidade solidária pela omissão.",
      "Incorreta. A obrigação de comunicar surge com o conhecimento da irregularidade ou ilegalidade, não depende de condenação criminal definitiva. Aguardar esse resultado pode comprometer a atuação tempestiva do controle externo.",
      "Incorreta. A comunicação ao setor interno pode integrar providências administrativas, mas não substitui o dever constitucional de informar o TCU. A Constituição não estabelece sigilo obrigatório perante o controle externo nessa situação.",
      "Incorreta. O conhecimento de irregularidade gera dever de comunicação e adoção das providências cabíveis, não perda automática do cargo. Eventuais sanções dependem da competência da autoridade e do procedimento de responsabilização aplicável."
    ],
    "explanation": "O art. 74, § 1º, estabelece dever específico dos responsáveis pelo controle interno: ao conhecer irregularidade ou ilegalidade, devem dar ciência ao Tribunal de Contas da União, sob pena de responsabilidade solidária. A omissão no dever de comunicar não se confunde com autoria material do ilícito, e a apuração da responsabilidade deve observar os pressupostos legais e o devido processo.",
    "notaEditorial": "Revisão individual; gabarito preservado. CF/1988, texto compilado: https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm; CF, art. 74"
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export function applyAut004(questions){
 const patches=new Map();for(const r of records){if(patches.has(r.id))throw new Error('AUT-004 duplicado: '+r.id);patches.set(r.id,r);}
 const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw new Error('AUT-004 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],explanation:r.explanation};});
 if(seen.size!==patches.size)throw new Error('AUT-004 contém IDs órfãos');return result;
}
