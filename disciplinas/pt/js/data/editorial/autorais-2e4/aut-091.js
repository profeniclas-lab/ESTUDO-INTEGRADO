// AUT-091: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-POR-12-003-02",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-003",
      "topic": "Voz ativa, passiva e reflexiva",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual alternativa apresenta índice de indeterminação do sujeito, e não voz passiva sintética?",
      "options": [
        "Vendem-se salas comerciais.",
        "Publicaram-se as listas.",
        "Precisa-se de assistentes.",
        "Arquivaram-se os pedidos."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: “salas comerciais” é sujeito paciente plural de vendem-se.",
        "Incorreta: “as listas” é sujeito paciente plural de publicaram-se.",
        "Correta: precisar de é transitivo indireto; se indetermina o sujeito e verbo fica singular.",
        "Incorreta: “os pedidos” é sujeito paciente de arquivaram-se."
      ],
      "explanation": "Em “precisa-se de assistentes”, o verbo é transitivo indireto e o se indetermina o sujeito.",
      "concept": "Na voz ativa, o sujeito pode praticar ação; na passiva, o sujeito é paciente da ação; na reflexiva, o referente do sujeito participa também como alvo.",
      "trap": "Considerar qualquer se pós-verbal apassivador.",
      "examTip": "Verifique a preposição regida pelo verbo e teste a paráfrase passiva.",
      "newExample": "“Alugam-se salas” pode ser passiva sintética; “necessita-se de apoio” tem se indeterminador porque o verbo exige de.",
      "challenge": "Em “tratou-se de vários assuntos”, explique por que o verbo fica no singular.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-003-02",
    "optionComments": [
      "Incorreta. Vendem-se salas comerciais admite a transformação salas comerciais são vendidas; salas é sujeito paciente plural, responsável pela flexão verbal, e se é apassivador.",
      "Incorreta. Publicaram-se as listas corresponde a as listas foram publicadas; listas é sujeito paciente e determina a concordância do verbo no plural.",
      "Correta. Precisar de é transitivo indireto; de assistentes é complemento preposicionado, não sujeito paciente. Se indetermina o sujeito e precisa fica na terceira pessoa singular.",
      "Incorreta. Arquivaram-se os pedidos admite os pedidos foram arquivados; o verbo transitivo direto permite voz passiva sintética e concorda com o sujeito paciente."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-003-03",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-003",
      "topic": "Voz ativa, passiva e reflexiva",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe: 1. ativa; 2. passiva analítica; 3. passiva sintética; 4. reflexiva. Na ordem: ( ) A equipe avaliou os dados; ( ) Os dados foram avaliados; ( ) Avaliaram-se os dados; ( ) A pesquisadora se avaliou.",
      "options": [
        "1 – 2 – 3 – 4",
        "2 – 1 – 4 – 3",
        "1 – 3 – 2 – 4",
        "4 – 2 – 3 – 1"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: sujeito agente; ser+particípio; se apassivador; ação voltada ao próprio sujeito.",
        "Incorreta: confunde a primeira oração ativa com passiva.",
        "Incorreta: inverte as formas passiva analítica e sintética.",
        "Incorreta: a primeira é ativa, não reflexiva."
      ],
      "explanation": "As vozes se distinguem pela relação agente/paciente e pelo mecanismo verbal.",
      "concept": "Na voz ativa, o sujeito pode praticar ação; na passiva, o sujeito é paciente da ação; na reflexiva, o referente do sujeito participa também como alvo.",
      "trap": "Decidir apenas pela presença de se sem examinar quem pratica ou recebe a ação.",
      "examTip": "Procure ser + particípio, concordância da passiva sintética e coincidência entre agente e paciente.",
      "newExample": "“Os dados foram revisados” é passiva analítica e “revisaram-se os dados” passiva sintética.",
      "challenge": "Transforme “A comissão corrigiu as notas” para as duas formas passivas, mantendo o paciente.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-003-03",
    "optionComments": [
      "Correta. A equipe pratica a ação na ativa; foram avaliados forma passiva analítica; avaliaram-se forma passiva sintética; a pesquisadora se avalia a si própria na reflexiva.",
      "Incorreta. A primeira oração tem sujeito agente e objeto direto, não sujeito paciente; a segunda apresenta ser e particípio, não voz ativa; a última tem reflexividade.",
      "Incorreta. Foram avaliados emprega auxiliar ser e particípio, logo é passiva analítica; avaliaram-se emprega partícula apassivadora e concordância, logo é passiva sintética.",
      "Incorreta. Na primeira, a equipe e os dados são referentes distintos, sem reflexividade; na última, a pesquisadora pratica e recebe a ação, não se tratando da ativa não reflexiva indicada."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-003-04",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-003",
      "topic": "Voz ativa, passiva e reflexiva",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Nas frases abaixo, há estrutura de voz passiva em todas, EXCETO:",
      "options": [
        "Os certificados foram emitidos ontem.",
        "Emitiram-se os certificados ontem.",
        "A ata foi assinada pelos membros.",
        "A coordenadora se arrependeu do atraso."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada como passiva: ser + particípio, sujeito certificados paciente.",
        "Adequada como passiva sintética: certificados é sujeito paciente e o verbo está no plural.",
        "Adequada como passiva analítica: ata é sujeito paciente, membros agentes.",
        "É a EXCEÇÃO: arrepender-se é verbo pronominal; a frase não apresenta sujeito paciente da passiva."
      ],
      "explanation": "“Arrepender-se” é verbo pronominal e não forma voz passiva. Na passiva, há sujeito paciente e, em casos típicos, estrutura correspondente com ser e particípio.",
      "concept": "Na voz ativa, o sujeito pode praticar ação; na passiva, o sujeito é paciente da ação; na reflexiva, o referente do sujeito participa também como alvo.",
      "trap": "Supor que toda ocorrência de se cria uma voz passiva.",
      "examTip": "Avalie se há paciente distinto de agente e se a paráfrase passiva mantém o sentido.",
      "newExample": "“A assistente se queixou do prazo” contém verbo pronominal, não passiva; “foram aprovadas as atas” é passiva analítica.",
      "challenge": "Por que “se arrependeu” não corresponde a “foi arrependida por alguém”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-003-04",
    "optionComments": [
      "Incorreta. Foram emitidos é formado pelo auxiliar ser no pretérito perfeito e pelo particípio emitidos; os certificados constituem sujeito paciente, caracterizando passiva analítica.",
      "Incorreta. Emitiram-se os certificados equivale a os certificados foram emitidos; se é partícula apassivadora, e o verbo concorda com o sujeito paciente plural.",
      "Incorreta. Foi assinada contém ser e particípio; a ata é sujeito paciente, e pelos membros expressa o agente da passiva, confirmando sua estrutura.",
      "Correta. É a exceção: arrepender-se é verbo pronominal, com se integrante da construção. A coordenadora não é sujeito paciente de uma passiva correspondente a essa oração."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-004-02",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-004",
      "topic": "Locuções verbais e formas nominais",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual construção utiliza locução de tempo composto ativo, e não voz passiva?",
      "options": [
        "Os autos foram analisados.",
        "As cartas são enviadas.",
        "A equipe havia analisado os autos.",
        "O edital foi divulgado."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: foram analisados é passiva analítica.",
        "Incorreta: são enviadas é passiva analítica no presente.",
        "Correta: havia + particípio de analisar constrói tempo composto em voz ativa.",
        "Incorreta: foi divulgado é passiva analítica."
      ],
      "explanation": "Haver/ter auxiliares + particípio podem marcar anterioridade; ser + particípio marca passiva nas frases dadas.",
      "concept": "Locução verbal reúne auxiliar e verbo principal em forma nominal; infinitivo, gerúndio e particípio também aparecem em outras construções.",
      "trap": "Tomar qualquer particípio como marca obrigatória de voz passiva.",
      "examTip": "Verifique quem é sujeito: em “A equipe havia analisado”, ela pratica a ação.",
      "newExample": "“A analista tinha lido as mensagens” é tempo composto ativo; “as mensagens tinham sido lidas” é passiva.",
      "challenge": "Diferencie “tem escrito pareceres” de “tem sido elogiado” quanto à voz verbal.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-004-02",
    "optionComments": [
      "Incorreta. Foram analisados combina o auxiliar ser e o particípio; os autos recebem a ação de analisar, configurando passiva analítica, não tempo composto ativo.",
      "Incorreta. São enviadas emprega ser e particípio com cartas como sujeito paciente. O particípio concorda em gênero e número com esse sujeito feminino plural.",
      "Correta. Havia analisado usa haver como auxiliar e particípio invariável para formar tempo composto ativo; a equipe é sujeito agente, e os autos são objeto direto.",
      "Incorreta. Foi divulgado é passiva analítica com ser e particípio. O edital é sujeito paciente da divulgação, diferentemente da construção ativa com haver auxiliar."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-004-03",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-004",
      "topic": "Locuções verbais e formas nominais",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue V/F: I. “Estão analisando” associa auxiliar e gerúndio. II. “Foram analisados” associa ser e particípio em passiva. III. “Deve haver vagas” é inadequada porque “vagas” obriga o auxiliar ao plural.",
      "options": [
        "V – V – F",
        "V – F – V",
        "F – V – V",
        "V – V – V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I e II são verdadeiras; haver existencial é impessoal, e o auxiliar permanece singular.",
        "Incorreta: II é verdadeira e III falsa.",
        "Incorreta: I é verdadeira e III falsa.",
        "Incorreta: III é falsa, pois a forma normativa é “deve haver vagas”."
      ],
      "explanation": "A perífrase “estão analisando” traz gerúndio com valor aspectual; “foram analisados” é passiva com particípio; haver existencial mantém o auxiliar no singular em “deve haver vagas”.",
      "concept": "Locução verbal reúne auxiliar e verbo principal em forma nominal; infinitivo, gerúndio e particípio também aparecem em outras construções.",
      "trap": "Flexionar o auxiliar de haver pela presença de nome plural que não é sujeito.",
      "examTip": "Diferencie ter/ser/estar e verifique se o verbo principal é impessoal.",
      "newExample": "“Podem existir vagas” pluraliza existir; “pode haver vagas” mantém haver impessoal singular e também o auxiliar.",
      "challenge": "Identifique por que “vai haver pedidos” não varia como “vão existir pedidos”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-004-03",
    "optionComments": [
      "Correta. Estão analisando usa estar e gerúndio; foram analisados usa ser e particípio na passiva; haver existencial transmite a impessoalidade ao auxiliar deve. Sequência V, V, F.",
      "Incorreta. II é verdadeira porque foram analisados apresenta a estrutura de passiva analítica; III é falsa, pois vagas não é sujeito de haver existencial.",
      "Incorreta. I é verdadeira: estão atua como auxiliar e analisando é gerúndio. III é falsa porque deve permanece singular na locução com haver existencial.",
      "Incorreta. III é falsa: em deve haver vagas, haver é impessoal, e a locução permanece na terceira pessoa do singular, independentemente do plural de vagas."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-004-04",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-004",
      "topic": "Locuções verbais e formas nominais",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Considerando a norma-padrão em enunciados impessoais, as frases estão adequadas, EXCETO:",
      "options": [
        "Deve haver orientações no mural.",
        "Pode haver novas datas.",
        "Devem existir orientações no mural.",
        "Devem haver orientações no mural."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada: haver existencial é impessoal e mantém deve no singular.",
        "Adequada: pode permanece singular porque haver é impessoal.",
        "Adequada: existir tem sujeito plural orientações; devem concorda com ele.",
        "É a EXCEÇÃO: com haver existencial, deve haver orientações, no singular."
      ],
      "explanation": "O auxiliar vinculado ao haver impessoal permanece singular, ao contrário do auxiliar de existir com sujeito plural.",
      "concept": "Locução verbal reúne auxiliar e verbo principal em forma nominal; infinitivo, gerúndio e particípio também aparecem em outras construções.",
      "trap": "Transferir automaticamente o plural de existir para haver.",
      "examTip": "Substitua haver por existir apenas para entender o sentido, não para copiar a concordância.",
      "newExample": "“Vai haver mudanças” é adequado; “vão existir mudanças” também, com existir concordando com o sujeito plural.",
      "challenge": "Reescreva “Devem haver reuniões” segundo a norma-padrão, sem alterar o significado.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-004-04",
    "optionComments": [
      "Incorreta. Deve haver é adequado: o verbo haver com sentido de existir não tem sujeito, de modo que o auxiliar modal deve permanece no singular.",
      "Incorreta. Pode haver novas datas é construção impessoal; novas datas não é sujeito de haver, e a flexão singular de pode respeita essa propriedade.",
      "Incorreta. Existir é verbo pessoal e orientações funciona como sujeito plural posposto; o auxiliar devem concorda com esse sujeito, diferentemente da locução com haver.",
      "Correta. É a exceção: haver existencial é impessoal e exige auxiliar singular. A forma normativa é deve haver orientações no mural, sem pluralizar o auxiliar."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-12-005-03",
      "moduleId": "POR-12",
      "subtopicId": "POR-12-005",
      "topic": "Correlação verbal e sentido no texto",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Leia: I. “Quando ela concluir, avisará” usa futuro do subjuntivo. II. “Se ela concluísse, avisaria” combina hipótese e consequência. III. “Ela disse que entregaria no dia seguinte” pode transpor fala anterior “Entregarei amanhã”, conforme a referência temporal. Assinale:",
      "options": [
        "Apenas I e II",
        "Apenas II e III",
        "I, II e III",
        "Apenas I e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incompleta: III também é válida em transposição para discurso indireto.",
        "Incompleta: I também é verdadeira.",
        "Correta: os três enunciados apresentam correlações coerentes em seus contextos.",
        "Incompleta: II também é verdadeira na oração condicional."
      ],
      "explanation": "Futuro do subjuntivo, hipótese distanciada e relato indireto exigem correlação com a situação de referência.",
      "concept": "Correlação verbal é articulação coerente de formas verbais segundo relações de anterioridade, hipótese, condição e consequência.",
      "trap": "Achar que a passagem para discurso indireto obriga manter “amanhã” e “entregarei” literalmente.",
      "examTip": "Marque o ponto temporal de quem narra para conferir a transposição.",
      "newExample": "“Ela afirmou que retornaria no dia seguinte” pode converter fala anterior “Retornarei amanhã”, dependendo do momento narrativo.",
      "challenge": "Indique qual marco temporal permite substituir “amanhã” por “no dia seguinte” no discurso indireto.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-12-005-03",
    "optionComments": [
      "Incorreta. III também é verdadeira: em discurso indireto com referência passada, entregarei pode passar a entregaria e amanhã a no dia seguinte, conforme o contexto temporal.",
      "Incorreta. I também é verdadeira: concluir, depois de quando, tem função de futuro do subjuntivo, ainda que a forma coincida com o infinitivo.",
      "Correta. Quando concluir estabelece condição temporal futura; se concluísse combina imperfeito do subjuntivo e futuro do pretérito; entregaria pode transpor fala prospectiva para referência passada.",
      "Incorreta. II também é verdadeira: se concluísse apresenta hipótese, e avisaria indica a consequência condicionada, com correlação entre os tempos e modos verbais."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-05-001-04",
      "moduleId": "POR-05",
      "subtopicId": "POR-05-001",
      "topic": "Denotação, conotação e polissemia",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Em relação à interpretação contextual de “O acordo foi a ponte entre as duas instituições”, todas são análises adequadas, EXCETO:",
      "options": [
        "A expressão pode ser reescrita como “O acordo aproximou as instituições”.",
        "A expressão “ponte” só pode designar obra física, já que são duas instituições diferentes.",
        "O contexto favorece leitura figurada em vez de estrutura física.",
        "“Ponte” pode representar ligação ou aproximação institucional."
      ],
      "answer": 1,
      "optionComments": [
        "Adequada: “aproximar” recupera a função mediadora atribuída ao acordo.",
        "Inadequada: um acordo entre instituições é vínculo abstrato, não prova de construção material.",
        "Adequada: o verbo “ser” associa acordo e ponte por metáfora.",
        "Adequada: o vocábulo passa a representar aproximação, não necessariamente engenharia."
      ],
      "explanation": "“Ponte” figura uma relação entre instituições; nada no enunciado afirma construção de obra física.",
      "concept": "Denotação é uso literal convencional; conotação agrega sentido figurado e expressivo; polissemia é a pluralidade de acepções relacionadas de um mesmo vocábulo.",
      "trap": "Tratar metáfora relacional como relato de infraestrutura.",
      "examTip": "Em questões EXCETO, localize apenas a proposição incompatível: “Ponte” compara o acordo a uma ligação; a leitura como obra física não é sustentada pela construção.",
      "newExample": "“A parceria tornou-se um elo entre universidades.” Não se afirma existência de corrente física.",
      "challenge": "Que fato adicional autorizaria leitura de ponte material?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-05-001-04",
    "optionComments": [
      "Incorreta. A paráfrase aproximou as instituições explicita o efeito relacional atribuído figuradamente à ponte, sem introduzir uma construção física inexistente no enunciado.",
      "Correta. É a exceção: o contexto de acordo institucional permite interpretar ponte como vínculo de aproximação. A existência de duas instituições não exige obra física.",
      "Incorreta. A leitura figurada é adequada porque acordo não é literalmente uma estrutura de engenharia; ponte representa a função de conectar as instituições.",
      "Incorreta. A palavra ponte pode evocar ligação, mediação ou aproximação entre entidades; esse sentido decorre da analogia funcional com a ligação entre dois pontos."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-05-002-03",
      "moduleId": "POR-05",
      "subtopicId": "POR-05-002",
      "topic": "Sinonímia, antonímia e gradação",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise: I. Em “sala clara”, “clara” pode opor-se a “escura”. II. Em “orientação clara”, “confusa” pode funcionar como antônimo contextual. III. Em “melhoria modesta”, substituir “modesta” por “extraordinária” preserva a intensidade. Qual alternativa é correta?",
      "options": [
        "Apenas I e II.",
        "Apenas II e III.",
        "Apenas I e III.",
        "I, II e III."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: as oposições dependem do sentido; III altera a intensidade.",
        "Incorreta: I também é verdadeira e III é falsa.",
        "Incorreta: III é falsa e II é verdadeira.",
        "Incorreta: III é falsa, pois “extraordinária” intensifica fortemente a avaliação."
      ],
      "explanation": "I correta: luminosidade. II correta: inteligibilidade. III incorreta: “modesta” e “extraordinária” não expressam o mesmo grau de melhoria.",
      "concept": "Sinonímia é proximidade contextual de sentido; antonímia é relação de oposição semântica; gradação ordena intensidades em uma escala.",
      "trap": "Supor que um mesmo adjetivo mantém sempre o mesmo antônimo.",
      "examTip": "Em assertivas I, II e III, identifique a combinação: “Clara” na sala indica luminosidade; em orientação, inteligibilidade; “modesta” e “extraordinária” não mantêm intensidade.",
      "newExample": "“Um resultado expressivo” não equivale a “um resultado discreto”.",
      "challenge": "Por que o antônimo depende do contexto do adjetivo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-05-002-03",
    "optionComments": [
      "Correta. Clara opõe-se a escura no domínio da luminosidade; em orientação, pode opor-se a confusa no domínio da inteligibilidade. Modesta e extraordinária exprimem graus distintos.",
      "Incorreta. II é verdadeira, mas III é falsa: extraordinária intensifica a avaliação de melhoria, não preservando o grau relativamente limitado indicado por modesta.",
      "Incorreta. I é verdadeira por se referir à iluminação da sala; III é falsa porque a troca de modesta por extraordinária amplia a intensidade da avaliação.",
      "Incorreta. III impede aceitar todas: melhoria modesta indica avanço limitado, enquanto melhoria extraordinária sugere avanço excepcional, alterando a escala semântica."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-05-002-04",
      "moduleId": "POR-05",
      "subtopicId": "POR-05-002",
      "topic": "Sinonímia, antonímia e gradação",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre a paráfrase “O parecer identificou indícios de irregularidade”, assinale a reescrita que NÃO preserva a cautela expressa.",
      "options": [
        "“O documento demonstrou a ocorrência das irregularidades investigadas.”",
        "“O parecer apontou sinais de possível irregularidade.”",
        "“O documento registrou elementos indicativos de irregularidade.”",
        "“A análise observou indícios de que poderia haver irregularidade.”"
      ],
      "answer": 0,
      "optionComments": [
        "Inadequada: “demonstrou a ocorrência” afirma constatação, enquanto “indícios” comunica evidência insuficiente para conclusão definitiva.",
        "Adequada: “sinais” e “possível” preservam o caráter não conclusivo.",
        "Adequada: “indicativos” sinaliza possibilidade, não prova acabada.",
        "Adequada: “poderia haver” deixa explícita a hipótese sugerida pelos indícios."
      ],
      "explanation": "“Indícios” não equivalem a prova definitiva de todas as condutas; a última opção altera certeza e extensão.",
      "concept": "Sinonímia é proximidade contextual de sentido; antonímia é relação de oposição semântica; gradação ordena intensidades em uma escala.",
      "trap": "Transformar indício em comprovação absoluta por escolha lexical.",
      "examTip": "Em questões EXCETO, localize apenas a proposição incompatível: “Indícios” mantêm conclusão cautelosa; “demonstrou a ocorrência” afirma fato mais forte que o texto.",
      "newExample": "“Foram encontrados sinais de falha” não comprova automaticamente culpa de alguém.",
      "challenge": "Qual verbo indica conclusão mais forte que “sugerir”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-05-002-04",
    "optionComments": [
      "Correta. É a resposta ao NÃO: demonstrou a ocorrência converte indícios em comprovação categórica e amplia a certeza sobre as irregularidades investigadas, eliminando a cautela original.",
      "Incorreta. Sinais de possível irregularidade conserva o caráter não conclusivo dos indícios; possível explicita que a hipótese ainda não está demonstrada definitivamente.",
      "Incorreta. Elementos indicativos preserva a natureza evidencial preliminar do parecer; registrar tais elementos não equivale a afirmar a ocorrência comprovada da irregularidade.",
      "Incorreta. Indícios de que poderia haver irregularidade mantém a modalidade de possibilidade e a ausência de conclusão definitiva, preservando a cautela exigida pelo enunciado."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-05-003-03",
      "moduleId": "POR-05",
      "subtopicId": "POR-05-003",
      "topic": "Homonímia, paronímia e distinções de sentido",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe as palavras aos sentidos: 1. ratificar; 2. retificar; 3. descrição; 4. discrição. ( ) confirmar uma decisão; ( ) corrigir um dado; ( ) apresentar características; ( ) agir com reserva.",
      "options": [
        "3 – 2 – 1 – 4",
        "2 – 1 – 3 – 4",
        "1 – 2 – 3 – 4",
        "1 – 2 – 4 – 3"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: descrição não confirma decisões.",
        "Incorreta: confirmação e correção ficam invertidas.",
        "Correta: confirmação, correção, caracterização e reserva.",
        "Incorreta: descrição não significa reserva e discrição não significa caracterização."
      ],
      "explanation": "Ratificar confirma, retificar corrige, descrição caracteriza, discrição é reserva no agir ou no falar.",
      "concept": "Homônimos coincidem na pronúncia e/ou grafia com sentidos distintos; parônimos têm formas semelhantes, mas significado e emprego diferentes.",
      "trap": "Inferir sinonímia só porque dois vocábulos têm estrutura semelhante.",
      "examTip": "Na associação, resolva cada par por seu conceito: Ratificar=confirmar; retificar=corrigir; descrição=caracterização; discrição=reserva.",
      "newExample": "“A descrição foi detalhada, mas a testemunha agiu com discrição.”",
      "challenge": "Qual par contém diferença de sentido apesar de som próximo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-05-003-03",
    "optionComments": [
      "Incorreta. Ratificar significa confirmar, não descrever; descrição apresenta características, sem equivaler à confirmação de decisão. As posições primeira e terceira foram trocadas.",
      "Incorreta. Retificar significa corrigir, enquanto ratificar significa confirmar ou validar. A sequência inverte os dois primeiros sentidos, embora preserve os últimos.",
      "Correta. Ratificar é confirmar; retificar é corrigir; descrição apresenta características; discrição designa reserva no comportamento ou na fala. Os quatro sentidos correspondem à ordem 1, 2, 3, 4.",
      "Incorreta. Descrição refere-se à apresentação de características; discrição indica reserva e cautela. A sequência inverte essas duas palavras de grafia e sonoridade semelhantes."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-05-003-04",
      "moduleId": "POR-05",
      "subtopicId": "POR-05-003",
      "topic": "Homonímia, paronímia e distinções de sentido",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Todas as associações entre vocábulo e contexto estão adequadas, EXCETO:",
      "options": [
        "“Sessão de direitos de uso” — transferência temporária desses direitos para outra pessoa.",
        "“Cessão de uso” — ato de ceder o uso de um bem.",
        "“Sessão plenária” — reunião de membros de um colegiado.",
        "“Seção de protocolo” — divisão administrativa responsável por registros."
      ],
      "answer": 0,
      "optionComments": [
        "Inadequada: o ato de transferir direitos é “cessão”; “sessão” se refere a reunião ou atividade delimitada.",
        "Adequada: “cessão” deriva de ceder e pode indicar transferência de uso.",
        "Adequada: “sessão” é a reunião formal.",
        "Adequada: “seção” indica parte ou setor de organização."
      ],
      "explanation": "Sessão, seção e cessão possuem pronúncias próximas em muitas variedades, mas designam reunião, divisão e ato de ceder.",
      "concept": "Homônimos coincidem na pronúncia e/ou grafia com sentidos distintos; parônimos têm formas semelhantes, mas significado e emprego diferentes.",
      "trap": "Selecionar grafia pelo som e ignorar o sentido jurídico de “ceder”.",
      "examTip": "Em questões EXCETO, localize apenas a proposição incompatível: Transferência de direitos é cessão; “sessão” refere-se a reunião ou período de atividade.",
      "newExample": "“A cessão de uso do prédio foi discutida na sessão do colegiado.”",
      "challenge": "Qual das palavras indica setor administrativo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-05-003-04",
    "optionComments": [
      "Correta. É a exceção: transferir direitos de uso corresponde a cessão, derivada de ceder. Sessão designa reunião, período ou evento, não o ato de transferir direitos.",
      "Incorreta. Cessão de uso designa a concessão ou transferência de uso de um bem a outra pessoa, conforme o instrumento aplicável; a grafia decorre de ceder.",
      "Incorreta. Sessão plenária é reunião ou período de trabalhos de um colegiado; sessão possui esse sentido temporal ou institucional, não o de divisão administrativa.",
      "Incorreta. Seção de protocolo identifica uma divisão ou unidade administrativa. Seção indica parte ou subdivisão de um todo, distinguindo-se de sessão e cessão."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-05-004-03",
      "moduleId": "POR-05",
      "subtopicId": "POR-05-004",
      "topic": "Ambiguidade lexical e sintática",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Examine “O diretor observou o servidor com binóculos”. I. É possível que os binóculos tenham sido instrumento do diretor. II. É possível que o servidor estivesse portando binóculos. III. Só a frase determina que ambas as pessoas tinham binóculos. Assinale a alternativa correta.",
      "options": [
        "I, II e III.",
        "Apenas I e III.",
        "Apenas I e II.",
        "Apenas II e III."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: o período não informa que ambos possuíam binóculos.",
        "Incorreta: III afirma informação não contida no enunciado.",
        "Correta: a posição do adjunto permite as duas primeiras leituras, mas não a terceira.",
        "Incorreta: III é falsa e I também é uma leitura possível."
      ],
      "explanation": "O adjunto “com binóculos” admite vinculação ao ato de observar ou ao servidor observado. Não obriga que os dois estivessem com binóculos.",
      "concept": "Ambiguidade lexical nasce de sentidos possíveis de um termo; ambiguidade sintática decorre de diferentes relações de estrutura ou referência.",
      "trap": "Converter duas possibilidades alternativas em dois fatos simultâneos.",
      "examTip": "Em assertivas I, II e III, identifique a combinação: “Com binóculos” pode funcionar como instrumento do diretor ou caracterização do servidor; não obriga ambos.",
      "newExample": "“O fiscal viu o visitante com uma câmera” não identifica, por si só, quem segurava a câmera.",
      "challenge": "O que é necessário para comprovar que ambos usaram binóculos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-05-004-03",
    "optionComments": [
      "Incorreta. III é falsa: a ambiguidade permite duas interpretações alternativas, mas não demonstra que diretor e servidor portavam binóculos simultaneamente.",
      "Incorreta. I é verdadeira pela leitura instrumental do ato de observar; III é falsa por transformar a possibilidade de leituras distintas em certeza sobre ambas as pessoas.",
      "Correta. Com binóculos pode modificar observou, indicando instrumento do diretor, ou caracterizar o servidor observado. As duas leituras são possíveis, mas nenhuma implica posse simultânea.",
      "Incorreta. II é verdadeira porque o adjunto pode caracterizar o servidor; III é falsa porque a frase não determina que os dois estivessem com binóculos. I também é possível."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-05-004-04",
      "moduleId": "POR-05",
      "subtopicId": "POR-05-004",
      "topic": "Ambiguidade lexical e sintática",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre a frase “Paula viu Ana na biblioteca com um casaco vermelho”, assinale a análise INCORRETA.",
      "options": [
        "Por estar no final do período, “com um casaco vermelho” só pode caracterizar Ana.",
        "A posição de “com um casaco vermelho” pode gerar ambiguidade sobre quem o vestia.",
        "Uma reescrita que nomeie a pessoa com o casaco pode resolver a referência.",
        "O contexto adicional poderia esclarecer a ligação do adjunto."
      ],
      "answer": 0,
      "optionComments": [
        "Incorreta: proximidade linear não impede a leitura em que Paula usava o casaco; o enunciado não fixa o vínculo.",
        "Correta: o grupo preposicionado pode caracterizar Ana ou Paula, dependendo da interpretação.",
        "Correta: explicitar “Ana usava...” ou “Paula usava...” desfaz a incerteza.",
        "Correta: informação contextual pode determinar a pessoa descrita."
      ],
      "explanation": "A existência de diferentes leituras possíveis não equivale à comprovação simultânea de ambas.",
      "concept": "Ambiguidade lexical nasce de sentidos possíveis de um termo; ambiguidade sintática decorre de diferentes relações de estrutura ou referência.",
      "trap": "Interpretar pluralidade de leituras como soma factual de informações.",
      "examTip": "Em questões EXCETO, localize apenas a proposição incompatível: A posição final do adjunto não garante referência exclusiva a Ana; o contexto pode vincular a expressão a Paula.",
      "newExample": "“Tiago encontrou Pedro no parque com um guarda-chuva” pode gerar referência incerta.",
      "challenge": "Como evitar a ambiguidade sem inventar quem tinha o casaco?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-05-004-04",
    "optionComments": [
      "Correta. É a análise incorreta solicitada: a posição final do adjunto não obriga sua ligação a Ana; a construção pode indicar que Paula ou Ana usava o casaco.",
      "Incorreta. A análise é válida: com um casaco vermelho admite ligação a diferentes participantes do evento, produzindo ambiguidade sintática que a posição isolada não resolve.",
      "Incorreta. A análise é válida: explicitar Paula usava um casaco vermelho ou Ana estava de casaco vermelho identifica o referente e elimina a competição entre leituras.",
      "Incorreta. A análise é válida: informação adicional sobre quem vestia o casaco pode resolver a ambiguidade interpretativa sem depender apenas da ordem dos termos."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-05-005-02",
      "moduleId": "POR-05",
      "subtopicId": "POR-05-005",
      "topic": "Pressuposição, subentendido e ironia",
      "type": "afirmacoes",
      "difficulty": "media",
      "stem": "Leia: “O atendimento deixou de ocorrer aos sábados.” Julgue: I. A expressão pressupõe atendimento anterior aos sábados. II. A frase afirma a interrupção dessa prática. III. A frase determina exatamente em qual sábado houve a interrupção. Qual alternativa está correta?",
      "options": [
        "I, II e III.",
        "Apenas I e II.",
        "Apenas II e III.",
        "Apenas I e III."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: o sábado específico não é determinado no enunciado.",
        "Correta: “deixou de” indica prática anterior e seu encerramento, sem informar data exata.",
        "Incorreta: I também é verdadeiro e III é falso.",
        "Incorreta: III é falsa porque a data não aparece."
      ],
      "explanation": "“Deixou de” apresenta existência anterior do hábito e informa interrupção; não data a mudança.",
      "concept": "Pressuposto é conteúdo tomado como dado por certas expressões ou construções; subentendido é sentido inferido contextualmente; ironia pode produzir distância entre formulação literal e avaliação pretendida.",
      "trap": "Transformar pressuposição de fato anterior em cronologia específica não expressa.",
      "examTip": "Em assertivas I, II e III, identifique a combinação: “Deixou de” pressupõe continuidade anterior e declara interrupção, mas não fornece o dia exato.",
      "newExample": "“O curso deixou de ocorrer à noite” pressupõe aulas noturnas anteriores.",
      "challenge": "Qual pressuposto permanece mesmo sem data precisa?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-05-005-02",
    "optionComments": [
      "Incorreta. III é falsa porque deixou de informa a interrupção de uma prática, mas não fornece data, marco cronológico preciso ou indicação do sábado em que ocorreu.",
      "Correta. Deixou de ocorrer pressupõe que havia atendimento aos sábados e afirma sua interrupção; nenhuma expressão da frase especifica exatamente quando aconteceu a mudança.",
      "Incorreta. II é verdadeira pela indicação de cessação, mas III é falsa porque aos sábados identifica a periodicidade anterior, não a data exata da interrupção.",
      "Incorreta. I é verdadeira pelo pressuposto de prática anterior; III é falsa por falta de data, enquanto II também é verdadeira pela afirmação explícita de cessação."
    ],
    "notaEditorial": "Revisão individualizada de pronomes, verbos, referência e semântica contextual; gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT091_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut091(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-091 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-091 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-091 contém IDs órfãos');return result;}
