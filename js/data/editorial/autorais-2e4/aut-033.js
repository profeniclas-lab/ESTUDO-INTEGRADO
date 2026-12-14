// AUT-033: revisão de campos sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-ADM-01-002-03",
      "moduleId": "ADM-01",
      "subtopicId": "ADM-01-002",
      "topic": "Recursos organizacionais",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe os itens da Coluna II aos conceitos numerados da Coluna I e assinale a sequência correta.\n1. Recursos humanos\n2. Recursos financeiros\n3. Recursos informacionais\n4. Recursos materiais\n( ) Dados de demanda\n( ) Equipamentos\n( ) Servidores\n( ) Dotação orçamentária",
      "options": [
        "3 – 4 – 1 – 2",
        "4 – 3 – 1 – 2",
        "3 – 1 – 4 – 2",
        "2 – 4 – 1 – 3",
        "3 – 4 – 2 – 1"
      ],
      "answer": 0,
      "explanation": "A sequência correta é informacionais, materiais, humanos e financeiros.",
      "concept": "Recursos organizacionais",
      "trap": "Não confunda recursos informacionais com recursos materiais: relatórios são informações, computadores são equipamentos.",
      "examTip": "Observe o comando da questão e identifique se exige definição, comparação ou aplicação em situação concreta.",
      "newExample": "No almoxarifado, inventário é informação; prateleiras são materiais; equipe é recurso humano; verba é financeira.",
      "challenge": "Qual elemento da situação permitiria distinguir esse conceito de outro próximo?",
      "optionComments": [
        "Correta: Dados, equipamentos, servidores e dotação correspondem, nessa ordem, a informações, materiais, pessoas e finanças.",
        "Incorreta: A primeira posição equivoca dados com equipamentos e a segunda confunde equipamentos com informações.",
        "Incorreta: A segunda posição atribui equipamentos ao grupo humano, quando se trata de recursos materiais.",
        "Incorreta: Dotação orçamentária não é recurso informacional; tampouco dados de demanda são financeiros.",
        "Incorreta: A sequência troca os responsáveis humanos pela dotação orçamentária, que é recurso financeiro."
      ],
      "pedagogicalRevision": "F23-L02",
      "revisionNote": "Enunciado e índice da resposta preservados; distratores e justificativas revisados.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-ADM-01-002-03",
    "optionComments": [
      "Correta. Dados são recursos informacionais; equipamentos são materiais; servidores são humanos; dotação corresponde aos recursos financeiros.",
      "Incorreta. Troca as duas primeiras categorias: dados representam informação, enquanto equipamentos são bens materiais usados nas atividades.",
      "Incorreta. Classifica equipamentos como pessoas e servidores como bens materiais, confundindo os meios físicos com os agentes humanos.",
      "Incorreta. Dados de demanda são informação, não disponibilidade financeira; a dotação orçamentária é recurso financeiro, não informacional.",
      "Incorreta. Servidores constituem o recurso humano; dotação é a disponibilidade orçamentária, de natureza financeira. As duas últimas posições estão trocadas."
    ],
    "explanation": "Recursos organizacionais são os meios mobilizados para alcançar objetivos. Dados subsidiam decisões (3), equipamentos oferecem suporte físico (4), servidores executam o trabalho (1) e a dotação financia ações (2). O critério de classificação é a natureza do recurso, não o setor que o utiliza.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-ADM-01-003-02",
      "moduleId": "ADM-01",
      "subtopicId": "ADM-01-003",
      "topic": "Eficiência, eficácia, efetividade e produtividade",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um setor atingiu a meta de atendimentos, mas consumiu recursos acima do necessário. Ele foi:",
      "options": [
        "Efetivo, porque reduzir a diferença entre custos e resultados demonstra impacto social.",
        "Produtivo, pois superar a previsão de gasto comprova expansão do atendimento.",
        "Eficaz quanto à meta de atendimentos, mas não eficiente no uso dos recursos disponíveis.",
        "Eficiente no uso dos recursos, embora sem comprovar o alcance da meta."
      ],
      "answer": 2,
      "explanation": "A meta alcançada demonstra eficácia; o desperdício impede afirmar eficiência.",
      "concept": "Eficiência, eficácia, efetividade e produtividade",
      "trap": "Eficácia é atingir metas; eficiência é usar bem recursos; efetividade é produzir impacto concreto.",
      "examTip": "Observe o comando da questão e identifique se exige definição, comparação ou aplicação em situação concreta.",
      "newExample": "Um mutirão conclui todos os cadastros, porém com horas extras evitáveis: separe resultado de uso de recursos.",
      "challenge": "Qual elemento da situação permitiria distinguir esse conceito de outro próximo?",
      "optionComments": [
        "Incorreta: Efetividade se refere ao impacto concreto; o enunciado informa alcance da meta e excesso de recursos, não impacto.",
        "Incorreta: Produtividade exige relação entre produtos e recursos; gastar acima do necessário não prova produtividade.",
        "Correta: A meta foi alcançada (eficácia), mas o consumo excessivo impede afirmar eficiência.",
        "Incorreta: Eficiência exige uso adequado de recursos, enquanto o caso relata desperdício; a eficácia, sim, foi demonstrada."
      ],
      "pedagogicalRevision": "F23-L02",
      "revisionNote": "Enunciado e índice da resposta preservados; distratores e justificativas revisados.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-ADM-01-003-02",
    "optionComments": [
      "Incorreta. Efetividade mede a transformação produzida na realidade atendida; atingir uma quantidade de atendimentos não comprova esse impacto.",
      "Incorreta. Produtividade relaciona a produção aos insumos utilizados; gastar mais não demonstra por si só melhoria dessa relação.",
      "Correta. O alcance da meta caracteriza eficácia; o uso de insumos acima do necessário compromete a eficiência operacional.",
      "Incorreta. A utilização excessiva de recursos contraria a eficiência, e o enunciado informa expressamente que a meta foi atingida."
    ],
    "explanation": "Eficácia diz respeito ao alcance dos objetivos previstos; eficiência considera a relação entre resultados e recursos consumidos. O setor cumpriu a meta de atendimentos, mas desperdiçou recursos. Não há dados sobre impacto social para concluir efetividade, nem comparação suficiente para medir produtividade.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-ADM-01-004-03",
      "moduleId": "ADM-01",
      "subtopicId": "ADM-01-004",
      "topic": "Funções administrativas (PODC)",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe os itens da Coluna II aos conceitos numerados da Coluna I e assinale a sequência correta.\n1. Planejamento\n2. Organização\n3. Direção\n4. Controle\n( ) Distribuir responsabilidades\n( ) Comparar resultados com metas\n( ) Motivar e orientar equipes\n( ) Definir objetivos",
      "options": [
        "2 – 4 – 1 – 3",
        "2 – 4 – 3 – 1",
        "1 – 2 – 4 – 3",
        "2 – 3 – 4 – 1",
        "4 – 2 – 3 – 1"
      ],
      "answer": 1,
      "explanation": "Organizar distribui trabalho; controlar compara; dirigir orienta; planejar define objetivos.",
      "concept": "Funções administrativas (PODC)",
      "trap": "Planejar define objetivos; organizar distribui responsabilidades; dirigir mobiliza pessoas; controlar acompanha resultados.",
      "examTip": "Observe o comando da questão e identifique se exige definição, comparação ou aplicação em situação concreta.",
      "newExample": "Ao criar um serviço digital, a chefia primeiro define meta, depois distribui tarefas, orienta a equipe e verifica resultados.",
      "challenge": "Qual elemento da situação permitiria distinguir esse conceito de outro próximo?",
      "optionComments": [
        "Incorreta: A terceira posição deveria ser direção, mas o código 1 foi usado em lugar do código 3.",
        "Correta: Organização distribui responsabilidades; controle compara resultados; direção orienta; planejamento estabelece objetivos.",
        "Incorreta: A primeira posição corresponde à organização (2), não ao planejamento (1).",
        "Incorreta: A segunda posição descreve controle (4), e não direção (3).",
        "Incorreta: Distribuir responsabilidades não é controlar; a primeira e outras posições foram permutadas."
      ],
      "pedagogicalRevision": "F23-L02",
      "revisionNote": "Enunciado e índice da resposta preservados; distratores e justificativas revisados.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-ADM-01-004-03",
    "optionComments": [
      "Incorreta. As duas primeiras posições são adequadas, mas motivar pertence à direção e definir objetivos pertence ao planejamento.",
      "Correta. Distribuir responsabilidades é organização; comparar resultados é controle; motivar equipes é direção; definir objetivos é planejamento.",
      "Incorreta. Distribuir responsabilidades não é planejamento, comparar resultados não é organização, e motivar não é controle.",
      "Incorreta. A comparação de resultados com metas pertence ao controle; motivação e orientação pertencem à direção, não ao controle.",
      "Incorreta. A primeira posição é organização e a segunda é controle; a sequência inverte essas duas funções distintas."
    ],
    "explanation": "O processo administrativo integra planejamento (1), organização (2), direção (3) e controle (4). Planejar estabelece objetivos; organizar estrutura os meios; dirigir mobiliza pessoas; controlar compara desempenho e padrões para orientar ajustes. Na ordem das atividades propostas, obtém-se 2–4–3–1.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-ADM-01-006-02",
      "moduleId": "ADM-01",
      "subtopicId": "ADM-01-006",
      "topic": "Habilidades do administrador",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma chefia medeia conflitos e facilita cooperação entre servidores. A habilidade mais diretamente mobilizada é:",
      "options": [
        "Técnica, pela aplicação de instrumentos estruturados de mediação e de negociação.",
        "Humana, pela interação, escuta e mediação voltadas à cooperação entre pessoas.",
        "Conceitual, pela compreensão do impacto das relações interpessoais nos objetivos do setor.",
        "Administrativa, por coordenar recursos orçamentários durante conflitos de equipe."
      ],
      "answer": 1,
      "explanation": "A habilidade humana envolve comunicação, cooperação, liderança e relacionamento com pessoas.",
      "concept": "Habilidades do administrador",
      "trap": "Habilidade técnica envolve métodos, humana envolve pessoas e conceitual envolve visão sistêmica.",
      "examTip": "Observe o comando da questão e identifique se exige definição, comparação ou aplicação em situação concreta.",
      "newExample": "Uma coordenadora ouve duas equipes e negocia um fluxo comum de trabalho.",
      "challenge": "Qual elemento da situação permitiria distinguir esse conceito de outro próximo?",
      "optionComments": [
        "Incorreta: Técnicas de mediação podem ser usadas, mas a capacidade central exigida é interpessoal, própria da habilidade humana.",
        "Correta: A habilidade humana envolve comunicação, cooperação e mediação de conflitos entre pessoas.",
        "Incorreta: Habilidade conceitual privilegia visão sistêmica, não a interação interpessoal que predomina no exemplo.",
        "Incorreta: Controle de recursos orçamentários não define a habilidade predominante no caso de mediação."
      ],
      "pedagogicalRevision": "F23-L02",
      "revisionNote": "Enunciado e índice da resposta preservados; distratores e justificativas revisados.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-ADM-01-006-02",
    "optionComments": [
      "Incorreta. Instrumentos de negociação podem auxiliar a mediação, mas sua aplicação instrumental não é o aspecto predominante da situação.",
      "Correta. A escuta, a comunicação e a gestão de conflitos mobilizam a capacidade de trabalhar com pessoas e promover cooperação.",
      "Incorreta. A habilidade conceitual envolve compreensão sistêmica da organização; o caso destaca a atuação direta nas relações entre servidores.",
      "Incorreta. Coordenação orçamentária não é descrita na situação; a chefia está tratando conflitos interpessoais, não distribuindo verbas."
    ],
    "explanation": "Na classificação tradicional das habilidades gerenciais, a técnica envolve métodos e conhecimentos especializados; a humana envolve relacionamento e cooperação; a conceitual permite compreender o conjunto organizacional. Mediar conflitos e facilitar a cooperação são manifestações predominantes da habilidade humana, ainda que outras habilidades possam auxiliar.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-F25-L09-LISTA2-027",
      "moduleId": "ADM-08",
      "subtopicId": "ADM-08-002",
      "topic": "Comunicação responsável e transparência",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma instituição divulga ações socioambientais e descobre divergência entre a campanha e os indicadores reais. Qual resposta é compatível com uma comunicação institucional responsável?",
      "options": [
        "Corrigir a divulgação, apresentar dados verificáveis e explicar os limites dos resultados alcançados.",
        "Manter os resultados estimados sem revisão, desde que a campanha gere boa percepção pública.",
        "Substituir as métricas por depoimentos favoráveis, pois impressões positivas equivalem a evidências.",
        "Restringir os relatórios apenas às iniciativas bem-sucedidas, omitindo limitações conhecidas."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Transparência exige comunicação coerente com evidências, inclusive limites e erros identificados.",
        "Incorreta: Percepção pública não legitima informação incompatível com resultados observados.",
        "Incorreta: Depoimentos não substituem indicadores auditáveis quando se afirmam resultados mensuráveis.",
        "Incorreta: Omissão seletiva de dados relevantes pode induzir destinatários ao erro."
      ],
      "explanation": "Comunicação institucional ética evita greenwashing e apresenta informações verificáveis sobre resultados.",
      "concept": "Comunicação responsável e transparência",
      "trap": "Analise o requisito específico que diferencia conceitos próximos; desconfie de equivalências e generalizações sem fundamento.",
      "examTip": "Resolva pelo conteúdo e, na correção, explique por que cada distrator parece plausível, mas é incorreto.",
      "newExample": "Em uma unidade pública diferente, a aplicação do conceito de comunicação responsável e transparência exige examinar as mesmas condições do caso apresentado.",
      "challenge": "Justifique a opção correta e refute tecnicamente o distrator que considera mais próximo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_REFERENCIADA",
      "pedagogicalRevision": "F25-L09",
      "banca": "Questão autoral",
      "bancaReferencia": "Instituto Quadrix - Quadrix",
      "fonte": {
        "natureza": "referencia_tematica",
        "arquivoOriginal": "questões 2.txt",
        "numeroItemLista": 27,
        "anoReferencia": 2026,
        "bancaReferencia": "Instituto Quadrix - Quadrix",
        "provaReferencia": "Quadrix - CRMV RN - Agente Administrativo - 2026",
        "idOriginal": "LISTA2-ITEM-27",
        "statusGabaritoOriginal": "Sem gabarito oficial anexado; questão autoral tem resposta independente",
        "nota": "Exercício novo: não reproduz o enunciado ou as alternativas da prova de referência."
      }
    },
    "id": "Q-F25-L09-LISTA2-027",
    "optionComments": [
      "Correta. Corrigir dados incompatíveis com os indicadores e explicitar limitações torna a comunicação verificável e reduz o risco de induzir o público ao erro.",
      "Incorreta. Uma imagem favorável não transforma estimativas divergentes em evidência; manter a campanha pode perpetuar informação enganosa.",
      "Incorreta. Depoimentos podem complementar uma avaliação, mas não substituem indicadores quando a organização afirma resultados ambientais mensuráveis.",
      "Incorreta. Selecionar somente resultados positivos pode distorcer a compreensão do desempenho, especialmente quando limitações conhecidas são relevantes."
    ],
    "explanation": "A comunicação socioambiental responsável deve manter correspondência entre as alegações e os resultados verificáveis. O greenwashing ocorre quando a apresentação ambiental cria impressão favorável sem sustentação suficiente. Corrigir divergências, explicar métodos e limitações e divulgar evidências permite avaliação informada, ao contrário da omissão seletiva.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-F25-L06-IFPI-045",
      "moduleId": "ADM-08",
      "subtopicId": "ADM-08-004",
      "topic": "Desenvolvimento de equipes e colaboração",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma equipe formada por pessoas de diferentes áreas precisa melhorar cooperação e resolver tarefas interdependentes. Que iniciativa é mais consistente com o desenvolvimento de equipes?",
      "options": [
        "Estabelecer metas individuais concorrentes como principal incentivo à execução de tarefas compartilhadas.",
        "Centralizar a decisão técnica e restringir a comunicação entre áreas para preservar responsabilidades.",
        "Evitar debates sobre diferenças de abordagem, interpretando discordâncias como desvio da meta comum.",
        "Estabelecer objetivos compartilhados, papéis claros e momentos periódicos de feedback sobre o trabalho."
      ],
      "answer": 3,
      "explanation": "Trabalho colaborativo exige objetivos coletivos, papéis e canais de comunicação adequados.",
      "concept": "Desenvolvimento de equipes",
      "trap": "Avalie o alcance de cada alternativa; erros sutis costumam confundir conceitos relacionados.",
      "examTip": "Encontre o fundamento conceitual ou legal e explique por que as demais alternativas falham.",
      "newExample": "Equipe de matrícula define responsabilidades e revisa o fluxo em reuniões curtas.",
      "challenge": "Qual diferença conceitual permite eliminar a alternativa incorreta mais plausível?",
      "optionComments": [
        "Incorreta: Competição de metas incompatíveis tende a prejudicar colaboração interdependente.",
        "Incorreta: Fluxo de informações e participação ajudam a integrar conhecimentos especializados.",
        "Incorreta: Equipes eficazes podem discordar e administrar o conflito de modo construtivo.",
        "Correta: Propósito comum, coordenação e feedback promovem cooperação e aprendizagem."
      ],
      "tipo": "AUTORAL",
      "origem": "AUTORAL_REFERENCIADA",
      "pedagogicalRevision": "F25-L06",
      "banca": "Questão autoral",
      "bancaReferencia": "CSEP/IFPI",
      "fonte": {
        "natureza": "referencia_tematica",
        "idOriginal": "IFPI-2026-Q45",
        "instituicao": "Instituto Federal do Piauí",
        "banca": "CSEP/IFPI",
        "cargo": "Assistente em Administração",
        "anoEditalOuProvaReferencia": 2026,
        "numeroQuestaoOriginal": 45,
        "paginaPdfOriginal": 19,
        "arquivoOriginal": "if-pi-2026-if-pi-assistente-em-administracao-prova.pdf",
        "gabaritoDocumentoOriginal": "E",
        "situacaoGabaritoOriginal": "Gabarito publicado no PDF enviado; versão definitiva não indicada",
        "observacao": "Exercício novo e autoral sobre o conteúdo cobrado. Não transcreve enunciado nem alternativas oficiais."
      }
    },
    "id": "Q-F25-L06-IFPI-045",
    "optionComments": [
      "Incorreta. Metas concorrentes podem incentivar a otimização individual em prejuízo das tarefas compartilhadas e da coordenação entre especialistas.",
      "Incorreta. Restringir comunicação dificulta a troca de conhecimento necessária à resolução de tarefas que dependem de diferentes áreas.",
      "Incorreta. Divergências técnicas podem revelar riscos e gerar soluções melhores quando discutidas construtivamente, sem ataques pessoais.",
      "Correta. Objetivos comuns, responsabilidades definidas e feedback regular permitem coordenar contribuições, identificar obstáculos e aprender em conjunto."
    ],
    "explanation": "Equipes interdependentes precisam alinhar seus objetivos, distribuir papéis complementares e manter comunicação que permita ajustar o trabalho. O feedback oferece informações sobre desempenho e cooperação, favorecendo aprendizagem. Metas individuais podem existir, desde que não prejudiquem o resultado coletivo; centralização excessiva e supressão de divergências comprometem a integração.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-F25-L09-LISTA2-051",
      "moduleId": "ADM-08",
      "subtopicId": "ADM-08-004",
      "topic": "Grupos de trabalho e equipes",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma organização reúne técnicos de áreas distintas para executar atividades interdependentes, com metas comuns e responsabilidades definidas. Qual elemento torna o conjunto uma equipe integrada?",
      "options": [
        "Coordenação dos esforços e responsabilidade compartilhada pelo resultado coletivo.",
        "Soma de contribuições individuais, mesmo sem integração regular entre responsáveis por etapas.",
        "Distribuição dos membros pela mesma unidade, com metas próprias e resultados apenas individuais.",
        "Definição de cargos e níveis de autoridade, sem vínculos de interdependência entre as tarefas."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Interdependência, objetivos comuns e cooperação caracterizam trabalho em equipe.",
        "Incorreta: A contribuição isolada pode produzir um grupo, mas não garante sinergia e meta compartilhada.",
        "Incorreta: A proximidade institucional não é suficiente quando cada atuação permanece desconectada.",
        "Incorreta: Hierarquia ajuda a organizar, mas não estabelece por si só cooperação integrada."
      ],
      "explanation": "Equipes distinguem-se por interdependência e comprometimento com objetivos compartilhados.",
      "concept": "Grupos de trabalho e equipes",
      "trap": "Analise o requisito específico que diferencia conceitos próximos; desconfie de equivalências e generalizações sem fundamento.",
      "examTip": "Resolva pelo conteúdo e, na correção, explique por que cada distrator parece plausível, mas é incorreto.",
      "newExample": "Em uma unidade pública diferente, a aplicação do conceito de grupos de trabalho e equipes exige examinar as mesmas condições do caso apresentado.",
      "challenge": "Justifique a opção correta e refute tecnicamente o distrator que considera mais próximo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_REFERENCIADA",
      "pedagogicalRevision": "F25-L09",
      "banca": "Questão autoral",
      "bancaReferencia": "Universidade de Blumenau - FURB",
      "fonte": {
        "natureza": "referencia_tematica",
        "arquivoOriginal": "questões 2.txt",
        "numeroItemLista": 51,
        "anoReferencia": 2024,
        "bancaReferencia": "Universidade de Blumenau - FURB",
        "provaReferencia": "FURB - SAAE Blumenau - Técnico em Laboratório - Área: Análise de Água e Esgoto - 2024",
        "idOriginal": "Q3244705",
        "statusGabaritoOriginal": "Sem gabarito oficial anexado; questão autoral tem resposta independente",
        "nota": "Exercício novo: não reproduz o enunciado ou as alternativas da prova de referência."
      }
    },
    "id": "Q-F25-L09-LISTA2-051",
    "optionComments": [
      "Correta. A coordenação das tarefas interdependentes e o compromisso com o resultado comum distinguem uma equipe integrada de contribuições isoladas.",
      "Incorreta. Somar entregas independentes não garante que as interfaces entre as tarefas sejam planejadas nem que exista responsabilidade coletiva.",
      "Incorreta. Compartilhar uma unidade física ou administrativa não basta quando os objetivos e resultados permanecem exclusivamente individuais.",
      "Incorreta. A definição de hierarquia esclarece autoridade, mas não cria necessariamente cooperação ou dependência recíproca entre atividades."
    ],
    "explanation": "Uma equipe integrada articula competências complementares para alcançar objetivo compartilhado. Como as atividades descritas dependem umas das outras, a coordenação evita lacunas e conflitos entre entregas. Responsabilidades individuais permanecem definidas, mas a responsabilidade pelo resultado coletivo estimula cooperação e ajuste mútuo.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-F25-L09-LISTA2-044",
      "moduleId": "ADM-08",
      "subtopicId": "ADM-08-005",
      "topic": "Inteligência emocional na liderança",
      "type": "classica",
      "difficulty": "media",
      "stem": "Durante uma reunião, um servidor relata falha na execução. Qual reação da chefia tende a favorecer confiança e aprendizado sem deixar de exigir responsabilidade?",
      "options": [
        "Interromper o relato e atribuir culpa publicamente, para sinalizar rigor à equipe.",
        "Ouvir o relato, identificar causas com objetividade e combinar medidas corretivas.",
        "Adiar indefinidamente a conversa, para que o desconforto desapareça naturalmente.",
        "Transferir o problema aos colegas, para não comprometer o relacionamento com o servidor."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Exposição humilhante dificulta aprendizado e a comunicação de futuros problemas.",
        "Correta: Regulação emocional e feedback objetivo podem promover correção sem desrespeito.",
        "Incorreta: Evitar a conversa não resolve a falha nem constrói aprendizagem organizacional.",
        "Incorreta: Responsabilidades precisam ser apuradas com justiça e não repassadas arbitrariamente."
      ],
      "explanation": "Inteligência emocional favorece escuta, autorregulação, feedback e resolução de problemas.",
      "concept": "Inteligência emocional na liderança",
      "trap": "Analise o requisito específico que diferencia conceitos próximos; desconfie de equivalências e generalizações sem fundamento.",
      "examTip": "Resolva pelo conteúdo e, na correção, explique por que cada distrator parece plausível, mas é incorreto.",
      "newExample": "Em uma unidade pública diferente, a aplicação do conceito de inteligência emocional na liderança exige examinar as mesmas condições do caso apresentado.",
      "challenge": "Justifique a opção correta e refute tecnicamente o distrator que considera mais próximo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_REFERENCIADA",
      "pedagogicalRevision": "F25-L09",
      "banca": "Questão autoral",
      "bancaReferencia": "Instituto Quadrix - Quadrix",
      "fonte": {
        "natureza": "referencia_tematica",
        "arquivoOriginal": "questões 2.txt",
        "numeroItemLista": 44,
        "anoReferencia": 2025,
        "bancaReferencia": "Instituto Quadrix - Quadrix",
        "provaReferencia": "Quadrix - CRMV PA - Assistente Administrativo - 2025",
        "idOriginal": "Q4232703",
        "statusGabaritoOriginal": "Sem gabarito oficial anexado; questão autoral tem resposta independente",
        "nota": "Exercício novo: não reproduz o enunciado ou as alternativas da prova de referência."
      }
    },
    "id": "Q-F25-L09-LISTA2-044",
    "optionComments": [
      "Incorreta. A culpabilização pública pode inibir relatos futuros, dificultando a identificação de causas e a prevenção de novos erros.",
      "Correta. Escutar com equilíbrio, investigar causas e pactuar ações corretivas promove aprendizagem sem excluir a responsabilização pertinente.",
      "Incorreta. Adiar indefinidamente impede esclarecer causas e corrigir a falha; evitar desconforto não constitui gestão efetiva do problema.",
      "Incorreta. Transferir arbitrariamente a responsabilidade aos colegas não corrige causas nem garante apuração justa da conduta envolvida."
    ],
    "explanation": "Inteligência emocional aplicada à liderança envolve reconhecer emoções, regular reações e responder com empatia e objetividade. A escuta do relato permite distinguir causas, consequências e responsabilidades; medidas corretivas e acompanhamento preservam a exigência de desempenho sem recorrer à humilhação ou à omissão.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-ADM-02-F25-UFRN-028",
      "moduleId": "ADM-02",
      "subtopicId": "ADM-02-001",
      "topic": "Funções e processo administrativo integrado",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma unidade administrativa estrutura equipes, distribui autoridade e define os recursos para executar um plano. Qual função administrativa é predominante nessa situação?",
      "options": [
        "Planejamento, pois o núcleo da atividade é definir as metas amplas para os próximos exercícios.",
        "Organização, pois o núcleo da atividade é distribuir responsabilidades, autoridade e recursos disponíveis.",
        "Direção, pois a atividade consiste principalmente em influenciar pessoas mediante liderança e motivação.",
        "Controle, pois a atividade consiste em comparar resultados observados com indicadores previamente definidos."
      ],
      "answer": 1,
      "explanation": "Organizar envolve estruturar papéis, hierarquia e recursos necessários à execução.",
      "concept": "Funções e processo administrativo integrado",
      "trap": "A alternativa deve ser analisada por seu conteúdo; atenção às confusões de conceitos próximos.",
      "examTip": "Justifique a resposta escolhida antes de consultar os comentários.",
      "newExample": "Considere como o mesmo princípio se aplicaria a outra unidade administrativa.",
      "challenge": "Identifique um requisito que tornaria cada uma das alternativas incorretas válida em outro contexto.",
      "optionComments": [
        "Incorreta: A situação pressupõe um plano existente e descreve a estruturação dos meios, não a definição de metas.",
        "Correta: Organizar envolve estruturar papéis, hierarquia e recursos necessários à execução.",
        "Incorreta: Direção mobiliza pessoas e coordena esforços durante a execução, mas não é o foco do exemplo.",
        "Incorreta: Controle compara padrões e resultados; não equivale à distribuição inicial de autoridade."
      ],
      "tipo": "AUTORAL",
      "origem": "AUTORAL_REFERENCIADA",
      "pedagogicalRevision": "F25-L04",
      "banca": "Questão autoral",
      "bancaReferencia": "Comperve",
      "fonte": {
        "natureza": "referencia_tematica",
        "idOriginal": "PROVA-2025-UFRN-Q28",
        "banca": "Comperve",
        "instituicao": "UFRN",
        "cargo": "Assistente em Administração",
        "ano": 2025,
        "numeroQuestaoOriginal": 28,
        "paginaPdfOriginal": 14,
        "arquivoOriginal": "comperve-ufrn-2025-ufrn-assistente-em-administracao-prova.pdf",
        "gabaritoDocumentoOriginal": "C",
        "gabaritoTecnicoOriginal": "C",
        "situacaoDocumentoOriginal": "GABARITO_PRELIMINAR",
        "urlGabaritoOriginal": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/132834/comperve-ufrn-2025-ufrn-assistente-em-administracao-gabarito.pdf",
        "definitivoConsultado": false,
        "observacao": "Exercício autoral novo baseado no assunto da prova. Não reproduz enunciado nem alternativas da banca."
      }
    },
    "id": "Q-ADM-02-F25-UFRN-028",
    "optionComments": [
      "Incorreta. Planejamento define objetivos e cursos de ação; o caso já pressupõe um plano e concentra-se na estruturação dos meios.",
      "Correta. Distribuir autoridade, responsabilidades e recursos para executar o plano corresponde à função administrativa de organização.",
      "Incorreta. Direção envolve orientar, liderar e motivar durante a execução, atividades que não constituem o núcleo da situação apresentada.",
      "Incorreta. Controle verifica resultados em relação a padrões e metas; não se confunde com a definição inicial da estrutura de trabalho."
    ],
    "explanation": "As funções administrativas são interligadas, mas podem ser identificadas pelo foco de cada atividade. O planejamento estabelece objetivos; a organização distribui recursos, competências e autoridade; a direção mobiliza pessoas; o controle acompanha resultados. A unidade está organizando os meios necessários à execução de um plano existente.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-ADM-02-F25-UEPB-019",
      "moduleId": "ADM-02",
      "subtopicId": "ADM-02-002",
      "topic": "Etapas do processo de tomada de decisões",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma gestora precisa escolher entre reformar um setor, ampliar horários ou criar atendimento digital. Antes de comparar as propostas, ela estabelece custo, acessibilidade e tempo de implantação como parâmetros. Essa etapa é:",
      "options": [
        "Geração de alternativas, pois formular critérios significa apresentar imediatamente novas soluções possíveis.",
        "Execução da escolha, porque a definição dos parâmetros encerra a comparação entre os cursos de ação.",
        "Avaliação dos resultados, porque parâmetros só podem ser elaborados depois de implementar a opção escolhida.",
        "Identificação de critérios de decisão, pois define fatores que serão usados para avaliar as alternativas."
      ],
      "answer": 3,
      "explanation": "Identificar critérios permite comparar as opções com parâmetros consistentes de decisão.",
      "concept": "Etapas do processo de tomada de decisões",
      "trap": "A alternativa deve ser analisada por seu conteúdo; atenção às confusões de conceitos próximos.",
      "examTip": "Justifique a resposta escolhida antes de consultar os comentários.",
      "newExample": "Considere como o mesmo princípio se aplicaria a outra unidade administrativa.",
      "challenge": "Identifique um requisito que tornaria cada uma das alternativas incorretas válida em outro contexto.",
      "optionComments": [
        "Incorreta: Gerar alternativas significa formular opções; selecionar critérios define como compará-las.",
        "Incorreta: Critérios não equivalem à implementação da decisão nem substituem o exame das alternativas.",
        "Incorreta: Critérios de escolha podem e devem ser formulados antes de selecionar e executar a solução.",
        "Correta: Identificar critérios permite comparar as opções com parâmetros consistentes de decisão."
      ],
      "tipo": "AUTORAL",
      "origem": "AUTORAL_REFERENCIADA",
      "pedagogicalRevision": "F25-L04",
      "banca": "Questão autoral",
      "bancaReferencia": "CPCon",
      "fonte": {
        "natureza": "referencia_tematica",
        "idOriginal": "PROVA-2025-UEPB-Q19",
        "banca": "CPCon",
        "instituicao": "UEPB",
        "cargo": "Assistente Administrativo",
        "ano": 2025,
        "numeroQuestaoOriginal": 19,
        "paginaPdfOriginal": 7,
        "arquivoOriginal": "cpcon-2025-uepb-assistente-administrativo-prova.pdf",
        "gabaritoDocumentoOriginal": "D",
        "gabaritoTecnicoOriginal": "D",
        "situacaoDocumentoOriginal": "GABARITO_OFICIAL_DISPONIVEL",
        "urlGabaritoOriginal": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/131915/cpcon-2025-uepb-arquivista-gabarito.pdf",
        "definitivoConsultado": true,
        "observacao": "Exercício autoral novo baseado no assunto da prova. Não reproduz enunciado nem alternativas da banca."
      }
    },
    "id": "Q-ADM-02-F25-UEPB-019",
    "optionComments": [
      "Incorreta. As alternativas são as soluções possíveis, já mencionadas; custo e acessibilidade são atributos usados para comparar essas soluções.",
      "Incorreta. Definir parâmetros ainda não implica selecionar ou implementar uma alternativa; a comparação permanece por realizar.",
      "Incorreta. Avaliação posterior examina os resultados da decisão executada; os critérios aqui são estabelecidos previamente para orientar a escolha.",
      "Correta. Custo, acessibilidade e tempo de implantação funcionam como critérios que permitem avaliar diferentes propostas de maneira consistente."
    ],
    "explanation": "No processo decisório, a identificação de critérios estabelece dimensões relevantes antes da avaliação das alternativas. A gestora pode comparar cada proposta segundo custo, acessibilidade e prazo, eventualmente ponderando sua importância. Gerar opções, escolher, implementar e avaliar resultados são atividades distintas; o caso descreve a definição dos parâmetros.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-ADM-04-F25-UFRN-044",
      "moduleId": "ADM-04",
      "subtopicId": "ADM-04-005",
      "topic": "Critérios de departamentalização",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma instituição possui diretoria organizada por funções, área de projetos e unidades divididas por regiões geográficas. Qual classificação melhor descreve a combinação desses critérios?",
      "options": [
        "Departamentalização funcional exclusiva, porque a existência de uma diretoria financeira elimina critérios regionais.",
        "Departamentalização territorial exclusiva, porque diferentes regiões tornam irrelevante a divisão por funções.",
        "Departamentalização híbrida, pois combina critérios funcionais, territoriais e por projetos na mesma estrutura.",
        "Departamentalização por clientela exclusivamente, pois toda região representa obrigatoriamente um tipo de usuário."
      ],
      "answer": 2,
      "explanation": "O uso simultâneo de diferentes critérios caracteriza uma estrutura departamental híbrida.",
      "concept": "Critérios de departamentalização",
      "trap": "A alternativa deve ser analisada por seu conteúdo; atenção às confusões de conceitos próximos.",
      "examTip": "Justifique a resposta escolhida antes de consultar os comentários.",
      "newExample": "Considere como o mesmo princípio se aplicaria a outra unidade administrativa.",
      "challenge": "Identifique um requisito que tornaria cada uma das alternativas incorretas válida em outro contexto.",
      "optionComments": [
        "Incorreta: A estrutura também contém divisões regionais e de projetos, logo não é exclusivamente funcional.",
        "Incorreta: O critério territorial não explica as unidades especializadas por função ou por projeto.",
        "Correta: O uso simultâneo de diferentes critérios caracteriza uma estrutura departamental híbrida.",
        "Incorreta: Divisão regional não equivale automaticamente a divisão por tipos de cliente ou público."
      ],
      "tipo": "AUTORAL",
      "origem": "AUTORAL_REFERENCIADA",
      "pedagogicalRevision": "F25-L04",
      "banca": "Questão autoral",
      "bancaReferencia": "Comperve",
      "fonte": {
        "natureza": "referencia_tematica",
        "idOriginal": "PROVA-2025-UFRN-Q44",
        "banca": "Comperve",
        "instituicao": "UFRN",
        "cargo": "Assistente em Administração",
        "ano": 2025,
        "numeroQuestaoOriginal": 44,
        "paginaPdfOriginal": 21,
        "arquivoOriginal": "comperve-ufrn-2025-ufrn-assistente-em-administracao-prova.pdf",
        "gabaritoDocumentoOriginal": "A",
        "gabaritoTecnicoOriginal": "A",
        "situacaoDocumentoOriginal": "GABARITO_PRELIMINAR",
        "urlGabaritoOriginal": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/132834/comperve-ufrn-2025-ufrn-assistente-em-administracao-gabarito.pdf",
        "definitivoConsultado": false,
        "observacao": "Exercício autoral novo baseado no assunto da prova. Não reproduz enunciado nem alternativas da banca."
      }
    },
    "id": "Q-ADM-04-F25-UFRN-044",
    "optionComments": [
      "Incorreta. A existência de departamentos funcionais não elimina a divisão por regiões nem a organização de atividades por projetos.",
      "Incorreta. A presença de unidades geográficas não torna irrelevantes as funções especializadas e os projetos também descritos no enunciado.",
      "Correta. A combinação simultânea de funções, regiões e projetos caracteriza departamentalização híbrida, que utiliza diferentes critérios de agrupamento.",
      "Incorreta. Departamentalização por clientela agrupa atividades por segmentos de usuários; região geográfica não equivale necessariamente a segmento de clientela."
    ],
    "explanation": "Departamentalizar significa agrupar atividades segundo critérios organizacionais. Funções reúnem especialidades; regiões agrupam por área geográfica; projetos organizam atividades em torno de entregas específicas. Como a instituição combina os três critérios, a classificação mais abrangente é híbrida, sem presumir necessariamente dupla subordinação matricial.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-F25-L09-LISTA2-008",
      "moduleId": "ADM-04",
      "subtopicId": "ADM-04-006",
      "topic": "Organogramas e fluxogramas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma equipe quer representar quem responde a quem em uma secretaria e, em outro desenho, a ordem de tramitação de requerimentos. Quais instrumentos atendem, nessa ordem, aos dois objetivos?",
      "options": [
        "Fluxograma para hierarquias e organograma para passos sequenciais de um procedimento.",
        "Mapa de competências para hierarquias e organograma para a sequência das tarefas.",
        "Matriz SWOT para hierarquias e fluxograma para representar relações de autoridade.",
        "Organograma para a estrutura formal e fluxograma para o encadeamento das atividades."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Os instrumentos tiveram suas funções trocadas: fluxogramas descrevem sequências.",
        "Incorreta: Mapas de competências não substituem a representação de linhas de autoridade.",
        "Incorreta: SWOT examina ambientes interno e externo e não representa a estrutura hierárquica.",
        "Correta: Organograma mostra estrutura; fluxograma expõe as etapas de um processo."
      ],
      "explanation": "Organogramas retratam a estrutura; fluxogramas representam processos ou fluxos de trabalho.",
      "concept": "Organogramas e fluxogramas",
      "trap": "Analise o requisito específico que diferencia conceitos próximos; desconfie de equivalências e generalizações sem fundamento.",
      "examTip": "Resolva pelo conteúdo e, na correção, explique por que cada distrator parece plausível, mas é incorreto.",
      "newExample": "Em uma unidade pública diferente, a aplicação do conceito de organogramas e fluxogramas exige examinar as mesmas condições do caso apresentado.",
      "challenge": "Justifique a opção correta e refute tecnicamente o distrator que considera mais próximo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_REFERENCIADA",
      "pedagogicalRevision": "F25-L09",
      "banca": "Questão autoral",
      "bancaReferencia": "Coordenadoria de Processos Seletivos da Universidade Estadual de Londrina - COPS UEL",
      "fonte": {
        "natureza": "referencia_tematica",
        "arquivoOriginal": "questões 2.txt",
        "numeroItemLista": 8,
        "anoReferencia": 2026,
        "bancaReferencia": "Coordenadoria de Processos Seletivos da Universidade Estadual de Londrina - COPS UEL",
        "provaReferencia": "COPS UEL - Câmara de Londrina - Técnico Legislativo - 2026",
        "idOriginal": "LISTA2-ITEM-08",
        "statusGabaritoOriginal": "Sem gabarito oficial anexado; questão autoral tem resposta independente",
        "nota": "Exercício novo: não reproduz o enunciado ou as alternativas da prova de referência."
      }
    },
    "id": "Q-F25-L09-LISTA2-008",
    "optionComments": [
      "Incorreta. O fluxograma descreve etapas e decisões de um processo; o organograma representa unidades e relações hierárquicas, não o contrário.",
      "Incorreta. Mapa de competências identifica capacidades requeridas ou disponíveis; não substitui organograma para autoridade nem fluxograma para tramitação.",
      "Incorreta. SWOT analisa forças, fraquezas, oportunidades e ameaças; fluxograma descreve fluxo de trabalho, não linhas formais de autoridade.",
      "Correta. O organograma mostra relações de subordinação entre unidades; o fluxograma representa a sequência e possíveis decisões na tramitação."
    ],
    "explanation": "O organograma representa a estrutura formal da organização, permitindo visualizar unidades e relações de autoridade. O fluxograma mapeia atividades, decisões e encaminhamentos em um processo. Para identificar quem responde a quem utiliza-se o primeiro; para acompanhar a tramitação de requerimentos utiliza-se o segundo.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-F25-L09-LISTA2-019",
      "moduleId": "DA-16",
      "subtopicId": "DA-16-001",
      "topic": "Administração Direta e autarquias",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma prefeitura mantém uma Secretaria de Saúde e uma autarquia municipal de saneamento. Qual classificação é correta?",
      "options": [
        "Ambas são órgãos da Administração Direta, pois recebem recursos do orçamento público.",
        "A Secretaria é entidade indireta e a autarquia é apenas órgão sem personalidade própria.",
        "Ambas são empresas estatais, porque prestam serviços públicos à população municipal.",
        "A Secretaria pertence à Direta; a autarquia é pessoa jurídica integrante da Indireta."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Receber recursos públicos não determina a classificação de pessoa ou órgão.",
        "Incorreta: A secretaria é órgão, enquanto a autarquia possui personalidade jurídica própria.",
        "Incorreta: Serviço público também pode ser executado por órgãos e autarquias, sem forma empresarial.",
        "Correta: A organização distingue desconcentração em órgãos e descentralização em entidades."
      ],
      "explanation": "A Administração Direta compreende órgãos; autarquias integram a Administração Indireta.",
      "concept": "Administração Direta e autarquias",
      "trap": "Analise o requisito específico que diferencia conceitos próximos; desconfie de equivalências e generalizações sem fundamento.",
      "examTip": "Resolva pelo conteúdo e, na correção, explique por que cada distrator parece plausível, mas é incorreto.",
      "newExample": "Em uma unidade pública diferente, a aplicação do conceito de administração direta e autarquias exige examinar as mesmas condições do caso apresentado.",
      "challenge": "Justifique a opção correta e refute tecnicamente o distrator que considera mais próximo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_REFERENCIADA",
      "pedagogicalRevision": "F25-L09",
      "banca": "Questão autoral",
      "bancaReferencia": "Instituto Verbena",
      "fonte": {
        "natureza": "referencia_tematica",
        "arquivoOriginal": "questões 2.txt",
        "numeroItemLista": 19,
        "anoReferencia": 2026,
        "bancaReferencia": "Instituto Verbena",
        "provaReferencia": "Instituto Verbena - Prefeitura de Senador Canedo - Assistente de Procuradoria - 2026",
        "idOriginal": "LISTA2-ITEM-19",
        "statusGabaritoOriginal": "Sem gabarito oficial anexado; questão autoral tem resposta independente",
        "nota": "Exercício novo: não reproduz o enunciado ou as alternativas da prova de referência."
      }
    },
    "id": "Q-F25-L09-LISTA2-019",
    "optionComments": [
      "Incorreta. A origem orçamentária dos recursos não determina personalidade jurídica; autarquias são entidades da administração indireta, ainda que recebam verbas públicas.",
      "Incorreta. A classificação está invertida: secretaria é órgão da pessoa política, enquanto autarquia tem personalidade jurídica própria.",
      "Incorreta. Prestar serviço público não converte órgãos ou autarquias em empresas estatais; são categorias organizacionais distintas.",
      "Correta. A secretaria integra a estrutura do município, enquanto a autarquia possui personalidade jurídica própria e integra a administração indireta."
    ],
    "explanation": "A administração direta municipal compreende órgãos da pessoa política, como a secretaria. A autarquia é entidade descentralizada com personalidade jurídica própria, criada por lei específica conforme o art. 37, XIX, da Constituição. Os arts. 4º e 5º do Decreto-Lei 200/1967 ilustram essa distinção no âmbito federal, sem substituir a legislação municipal.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  },
  {
    "expected": {
      "id": "Q-F25-L06-UFSC-045",
      "moduleId": "DA-19",
      "subtopicId": "DA-19-004",
      "topic": "Tipos e espécies de atos administrativos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um órgão emite um documento que atesta oficialmente uma situação registrada nos seus arquivos, sem criar obrigação nova. Em classificação tradicional, qual espécie de ato se aproxima do exemplo?",
      "options": [
        "Ato enunciativo, porque certifica fato ou situação já documentada pela Administração.",
        "Ato punitivo, porque o reconhecimento da situação registrada substitui medida disciplinar específica.",
        "Ato negocial, porque o atestado comprova autorização presumida a favor do interessado.",
        "Ato normativo, pois a certidão seria fonte de regras destinadas às situações documentadas."
      ],
      "answer": 0,
      "explanation": "Na classificação tradicional, certidões e atestados são exemplos de atos enunciativos.",
      "concept": "Espécies de atos administrativos",
      "trap": "Avalie o alcance de cada alternativa; erros sutis costumam confundir conceitos relacionados.",
      "examTip": "Encontre o fundamento conceitual ou legal e explique por que as demais alternativas falham.",
      "newExample": "Setor expede certidão de tempo de serviço com base nos registros funcionais.",
      "challenge": "Qual diferença conceitual permite eliminar a alternativa incorreta mais plausível?",
      "optionComments": [
        "Correta: Atos enunciativos certificam ou atestam situações, como certidões e atestados.",
        "Incorreta: Punir pressupõe sancionar uma conduta; a certidão apenas atesta informação.",
        "Incorreta: Ato negocial envolve manifestação relacionada a interesse particular, distinta da certificação.",
        "Incorreta: Normativos definem comandos gerais; um documento certificador não tem essa natureza."
      ],
      "tipo": "AUTORAL",
      "origem": "AUTORAL_REFERENCIADA",
      "pedagogicalRevision": "F25-L06",
      "banca": "Questão autoral",
      "bancaReferencia": "Coperve/UFSC",
      "fonte": {
        "natureza": "referencia_tematica",
        "idOriginal": "UFSC-2026-Q45",
        "instituicao": "Universidade Federal de Santa Catarina",
        "banca": "Coperve/UFSC",
        "cargo": "Assistente em Administração",
        "anoEditalOuProvaReferencia": 2026,
        "numeroQuestaoOriginal": 45,
        "paginaPdfOriginal": 19,
        "arquivoOriginal": "coperve-ufsc-2026-ufsc-assistente-em-administracao-prova.pdf",
        "gabaritoDocumentoOriginal": "C",
        "situacaoGabaritoOriginal": "Gabarito da prova objetiva no PDF enviado",
        "observacao": "Exercício novo e autoral sobre o conteúdo cobrado. Não transcreve enunciado nem alternativas oficiais."
      }
    },
    "id": "Q-F25-L06-UFSC-045",
    "optionComments": [
      "Correta. O ato certifica uma situação preexistente constante dos registros administrativos, função típica dos atos enunciativos na classificação tradicional.",
      "Incorreta. Ato punitivo impõe sanção por infração; certificar uma informação não equivale a aplicar penalidade administrativa.",
      "Incorreta. Ato negocial refere-se à manifestação administrativa em relação a uma pretensão particular, como uma licença, não à mera certificação.",
      "Incorreta. Ato normativo estabelece comandos gerais e abstratos; o documento descrito apenas declara uma informação existente nos arquivos."
    ],
    "explanation": "Na classificação doutrinária tradicional, atos enunciativos exteriorizam informação, fato ou situação reconhecida pela Administração, como certidões e atestados. Não se confundem com atos sancionatórios, negociais ou normativos. A Lei 9.051/1995 disciplina certidões para defesa de direitos e esclarecimento de situações, exemplificando a finalidade certificadora.",
    "notaEditorial": "Revisão individualizada e conferência conceitual; gabarito e campos não sinalizados preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT033_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut033(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-033 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-033 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-033 contém IDs órfãos');return result;}
