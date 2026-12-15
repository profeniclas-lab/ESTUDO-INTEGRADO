// AUT-104: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-INF-24-001-02",
      "moduleId": "INF-24",
      "subtopicId": "INF-24-001",
      "topic": "Microsoft PowerPoint: slides, layouts e temas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma equipe quer manter o mesmo padrão de título e logotipo em trinta slides. Qual recurso tende a ser mais apropriado?",
      "options": [
        "Alterar o texto do primeiro slide e esperar replicação automática.",
        "Configurar o Slide Mestre e os layouts associados.",
        "Colar manualmente o mesmo logotipo em cada slide e ajustar um a um.",
        "Exportar PDF antes de criar o modelo."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Editar o conteúdo de um slide não padroniza os demais.",
        "Correta: Elementos comuns podem ser mantidos em estrutura compartilhada.",
        "Incorreta: Isso aumenta retrabalho e o risco de desalinhamento.",
        "Incorreta: PDF não fornece o mecanismo de padronização de slides editáveis."
      ],
      "explanation": "Padronização recorrente se beneficia do mestre/layout, não de repetição manual. Tema define conjunto visual; layout dispõe espaços reservados; slide contém conteúdo; Slide Mestre ajuda a padronizar.",
      "concept": "Tema define conjunto visual; layout dispõe espaços reservados; slide contém conteúdo; Slide Mestre ajuda a padronizar.",
      "trap": "Armadilha conceitual: Editar o conteúdo de um slide não padroniza os demais.",
      "examTip": "Tema = identidade; layout = arranjo; mestre = padronização; notas não são obrigatoriamente exibidas no slide.",
      "newExample": "O logotipo de uma instituição deve aparecer no canto de cinquenta slides; o administrador configura o padrão no Slide Mestre.",
      "challenge": "Se os títulos de todos os slides precisam manter fonte e posição uniformes, que recurso escolheria em vez de corrigir cada slide isoladamente?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-24-001-02",
    "optionComments": [
      "Incorreta. Alterar o primeiro slide muda seu conteúdo particular; o logotipo não é propagado automaticamente aos demais slides.",
      "Correta. O mestre concentra elementos comuns e os layouts controlam a disposição dos espaços reservados, permitindo aplicar um padrão reutilizável.",
      "Incorreta. Colar manualmente cria objetos independentes, aumentando o retrabalho e a possibilidade de divergências entre slides.",
      "Incorreta. Exportar em PDF produz uma saída para distribuição, não um modelo de edição compartilhado entre slides."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-24-001-04",
      "moduleId": "INF-24",
      "subtopicId": "INF-24-001",
      "topic": "Microsoft PowerPoint: slides, layouts e temas",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Quais afirmações são adequadas ao planejar slides institucionais, EXCETO:",
      "options": [
        "Usar modelo ou mestre para elementos comuns.",
        "Escolher tema com contraste e identidade consistentes.",
        "Usar layouts adequados ao conteúdo de cada slide.",
        "Afirmar que mudar o tema modifica automaticamente todos os valores das tabelas."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Facilita manutenção centralizada de elementos repetidos.",
        "Incorreta: Tema apoia uniformidade visual do material. Isso favorece a consistência visual em todos os slides.",
        "Incorreta: A disposição de títulos e gráficos pode variar. Os layouts permitem distribuir elementos de modos diferentes.",
        "Correta: Tema regula aspectos visuais, não os dados tabulares."
      ],
      "explanation": "Temas atuam em apresentação visual, sem reescrever dados. Tema define conjunto visual; layout dispõe espaços reservados; slide contém conteúdo; Slide Mestre ajuda a padronizar.",
      "concept": "Tema define conjunto visual; layout dispõe espaços reservados; slide contém conteúdo; Slide Mestre ajuda a padronizar.",
      "trap": "Armadilha conceitual: Facilita manutenção centralizada de elementos repetidos.",
      "examTip": "Tema = identidade; layout = arranjo; mestre = padronização; notas não são obrigatoriamente exibidas no slide.",
      "newExample": "Após aplicar um tema, os gráficos mantêm seus valores de origem; a equipe precisa revisar a apresentação para verificar legibilidade.",
      "challenge": "Por que não se deve supor que alterar a aparência do slide recalcula automaticamente os números de uma tabela inserida?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-24-001-04",
    "optionComments": [
      "Incorreta. Como orientação válida, um mestre ou modelo permite reutilizar elementos comuns e diminuir ajustes repetitivos.",
      "Incorreta. Escolher contraste e identidade visual coerentes favorece legibilidade e consistência; não exige mudar os valores apresentados.",
      "Incorreta. Layouts adequados organizam títulos, textos e objetos conforme a finalidade de cada slide institucional.",
      "Correta. É a exceção: o tema altera aspectos visuais como fontes e cores, não os valores numéricos das células."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-24-002-02",
      "moduleId": "INF-24",
      "subtopicId": "INF-24-002",
      "topic": "Inserção de tabelas, imagens e gráficos",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Complete: um ______ apresenta comparação visual entre valores; uma ______ organiza dados exatos em linhas e colunas.",
      "options": [
        "gráfico; tabela.",
        "rodapé; animação.",
        "vídeo; tema.",
        "tabela; transição."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Gráfico enfatiza relações, enquanto tabela conserva dados em estrutura tabular.",
        "Incorreta: Rodapé é região de informação, e animação movimenta objetos.",
        "Incorreta: Vídeo e tema não correspondem ao conjunto da definição.",
        "Incorreta: Transição atua entre slides, não organiza dados exatos."
      ],
      "explanation": "Gráficos e tabelas atendem a finalidades diferentes ao apresentar dados. Tabela organiza dados; gráfico mostra relações; imagem ilustra; objetos inseridos têm formatação e posicionamento próprios.",
      "concept": "Tabela organiza dados; gráfico mostra relações; imagem ilustra; objetos inseridos têm formatação e posicionamento próprios.",
      "trap": "Armadilha conceitual: Rodapé é região de informação, e animação movimenta objetos.",
      "examTip": "Gráfico compara padrões; tabela fornece valores exatos; agrupamento muda a manipulação visual, não a estrutura dos dados.",
      "newExample": "A equipe usa gráfico de barras para comparar atendimentos por setor e tabela para mostrar os valores exatos de cada mês.",
      "challenge": "Em que situação escolheria uma tabela e em qual preferiria um gráfico para comunicar cinco categorias de despesas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-24-002-02",
    "optionComments": [
      "Correta. O gráfico evidencia tendências ou diferenças de magnitude; a tabela mantém os valores precisos organizados em células.",
      "Incorreta. Rodapé contém informações auxiliares, enquanto animação controla efeitos em objetos; nenhum par cumpre as duas funções propostas.",
      "Incorreta. Vídeo apresenta conteúdo audiovisual e tema estabelece aparência; não correspondem respectivamente à comparação e à organização tabular.",
      "Incorreta. Tabela organiza dados exatos, mas uma transição controla a passagem entre slides e não estrutura valores em células."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-24-002-03",
      "moduleId": "INF-24",
      "subtopicId": "INF-24-002",
      "topic": "Inserção de tabelas, imagens e gráficos",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Sobre objetos de um slide: I. Agrupar objetos facilita manipulá-los como conjunto visual. II. Recortar uma imagem é idêntico a reduzir sua escala total. III. Texto alternativo pode descrever imagem informativa para acessibilidade. Quais assertivas estão corretas?",
      "options": [
        "Apenas I.",
        "Apenas III.",
        "Apenas I e III.",
        "I, II e III."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A assertiva III foi classificada incorretamente: Descrição pode transmitir o significado do visual a leitores de tela.",
        "Incorreta: A assertiva I foi classificada incorretamente: O agrupamento atua em edição e posicionamento.",
        "Correta: Posicionamento, corte, escala e acessibilidade são operações diferentes.",
        "Incorreta: A assertiva II foi classificada incorretamente: Corte altera a região exibida; redução muda dimensões."
      ],
      "explanation": "Posicionamento, corte, escala e acessibilidade são operações diferentes. Tabela organiza dados; gráfico mostra relações; imagem ilustra; objetos inseridos têm formatação e posicionamento próprios.",
      "concept": "Tabela organiza dados; gráfico mostra relações; imagem ilustra; objetos inseridos têm formatação e posicionamento próprios.",
      "trap": "Armadilha conceitual: A assertiva III foi classificada incorretamente: Descrição pode transmitir o significado do visual a leitores de tela.",
      "examTip": "Gráfico compara padrões; tabela fornece valores exatos; agrupamento muda a manipulação visual, não a estrutura dos dados.",
      "newExample": "Um conjunto de ícones é agrupado para mover-se em bloco; uma fotografia é recortada sem distorcer necessariamente sua escala.",
      "challenge": "Explique a diferença entre agrupar, redimensionar e recortar objetos e como o texto alternativo pode apoiar leitores de tela.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-24-002-03",
    "optionComments": [
      "Incorreta. I é verdadeira porque agrupar permite mover elementos juntos, mas III também é verdadeira pela função descritiva do texto alternativo.",
      "Incorreta. III é verdadeira, porém I não pode ser omitida: objetos agrupados podem ser manipulados coletivamente.",
      "Correta. I e III são verdadeiras. II é falsa: recortar oculta parte da imagem, enquanto redimensionar altera suas dimensões aparentes.",
      "Incorreta. II é falsa porque recortar modifica a área visível, sem equivaler necessariamente à redução proporcional da imagem inteira."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-24-002-04",
      "moduleId": "INF-24",
      "subtopicId": "INF-24-002",
      "topic": "Inserção de tabelas, imagens e gráficos",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe cada objeto de apresentação à função predominante: Coluna I: 1. Tabela; 2. Gráfico; 3. Texto alternativo; 4. Agrupamento de objetos. Coluna II: A. Exibir comparação de grandezas; B. Manipular vários objetos em conjunto; C. Organizar campos exatos em células; D. Descrever elemento visual significativo. Selecione a associação correta.",
      "options": [
        "1–C; 2–D; 3–A; 4–B.",
        "1–A; 2–C; 3–D; 4–B.",
        "1–C; 2–A; 3–B; 4–D.",
        "1–C; 2–A; 3–D; 4–B."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: “Gráfico” corresponde à definição “Exibir comparação de grandezas”, não à letra D.",
        "Incorreta: “Tabela” corresponde à definição “Organizar campos exatos em células”, não à letra A.",
        "Incorreta: “Texto alternativo” corresponde à definição “Descrever elemento visual significativo”, não à letra B.",
        "Correta: Tabela, gráfico, acessibilidade e agrupamento têm objetivos próprios."
      ],
      "explanation": "Tabela, gráfico, acessibilidade e agrupamento têm objetivos próprios. Tabela organiza dados; gráfico mostra relações; imagem ilustra; objetos inseridos têm formatação e posicionamento próprios.",
      "concept": "Tabela organiza dados; gráfico mostra relações; imagem ilustra; objetos inseridos têm formatação e posicionamento próprios.",
      "trap": "Armadilha conceitual: “Gráfico” corresponde à definição “Exibir comparação de grandezas”, não à letra D.",
      "examTip": "Gráfico compara padrões; tabela fornece valores exatos; agrupamento muda a manipulação visual, não a estrutura dos dados.",
      "newExample": "Uma apresentação contém tabela de prazos, gráfico de evolução, descrições alternativas das imagens e grupos de elementos de navegação.",
      "challenge": "Associe a quatro objetivos distintos — comparação, exatidão, acessibilidade e manipulação conjunta — os objetos que devem ser usados.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-24-002-04",
    "optionComments": [
      "Incorreta. A tabela organiza células e o agrupamento manipula objetos juntos, mas gráfico compara grandezas e texto alternativo descreve o visual.",
      "Incorreta. Troca tabela e gráfico: a primeira dispõe campos em células, enquanto o segundo representa comparações visualmente.",
      "Incorreta. Os dois últimos vínculos estão invertidos: texto alternativo descreve o elemento e agrupamento permite manipulação conjunta.",
      "Correta. Tabela corresponde a C, gráfico a A, texto alternativo a D e agrupamento a B, atendendo às quatro funções."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-24-003-04",
      "moduleId": "INF-24",
      "subtopicId": "INF-24-003",
      "topic": "Transições, animações e apresentação",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre efeitos e modos de apresentação, todas as afirmações abaixo são corretas, EXCETO:",
      "options": [
        "Uma transição é sempre o movimento de um objeto dentro do mesmo slide.",
        "Uma animação pode ser aplicada ao texto de um slide.",
        "Modo do apresentador pode ajudar a acompanhar notas, conforme equipamento.",
        "Uma transição pode ter duração configurada."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Isso descreve animação, não troca entre slides. Transição é o efeito na mudança entre slides.",
        "Incorreta: Objetos de texto podem receber efeitos. Esse movimento dentro do slide é uma animação de objeto.",
        "Incorreta: Algumas configurações permitem apoio em tela diferente.",
        "Incorreta: A passagem entre slides pode usar propriedades de tempo."
      ],
      "explanation": "Transição opera na mudança entre slides, enquanto animação age em objetos internos. Transição atua na passagem entre slides; animação atua em elementos dentro do slide; modo de apresentação exibe a sequência ao público.",
      "concept": "Transição atua na passagem entre slides; animação atua em elementos dentro do slide; modo de apresentação exibe a sequência ao público.",
      "trap": "Armadilha conceitual: Objetos de texto podem receber efeitos. Esse movimento dentro do slide é uma animação de objeto.",
      "examTip": "Transição = entre slides; animação = dentro do slide; PDF não reproduz normalmente os efeitos interativos.",
      "newExample": "Um relatório tem animações individuais para caixas de texto e transições entre páginas; os dois recursos precisam ser avaliados separadamente.",
      "challenge": "Descreva um caso em que o efeito de aparecer um objeto seria inadequadamente chamado de transição.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-24-003-04",
    "optionComments": [
      "Correta. É a exceção: transição ocorre entre slides; movimento aplicado a um objeto dentro do slide é normalmente uma animação.",
      "Incorreta. A animação pode atuar sobre uma caixa de texto ou seus parágrafos, conforme os efeitos disponíveis no editor.",
      "Incorreta. A exibição do apresentador pode mostrar notas privadas em uma tela, dependendo da configuração dos dispositivos de exibição.",
      "Incorreta. A duração de uma transição pode ser ajustada para controlar o tempo do efeito durante a mudança de slide."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-24-004-02",
      "moduleId": "INF-24",
      "subtopicId": "INF-24-004",
      "topic": "LibreOffice Impress e compatibilidade de arquivos",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe formato e finalidade no contexto de apresentações: Coluna I: 1. ODP; 2. PPTX; 3. PDF de slides; 4. LibreOffice Impress. Coluna II: A. Formato de apresentação comum do PowerPoint; B. Aplicativo editor de apresentações da suíte LibreOffice; C. Formato OpenDocument de apresentação; D. Saída estática adequada à distribuição revisada. Selecione a associação correta.",
      "options": [
        "1–A; 2–C; 3–D; 4–B.",
        "1–C; 2–A; 3–D; 4–B.",
        "1–C; 2–A; 3–B; 4–D.",
        "1–C; 2–D; 3–A; 4–B."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: “ODP” corresponde à definição “Formato OpenDocument de apresentação”, não à letra A.",
        "Correta: Identifique extensão, finalidade do arquivo e software utilizado.",
        "Incorreta: “PDF de slides” corresponde à definição “Saída estática adequada à distribuição revisada”, não à letra B.",
        "Incorreta: “PPTX” corresponde à definição “Formato de apresentação comum do PowerPoint”, não à letra D."
      ],
      "explanation": "Identifique extensão, finalidade do arquivo e software utilizado. PowerPoint costuma usar PPTX; Impress prefere ODP; formatos diferentes podem manter dados mas alterar layout ou efeitos.",
      "concept": "PowerPoint costuma usar PPTX; Impress prefere ODP; formatos diferentes podem manter dados mas alterar layout ou efeitos.",
      "trap": "Armadilha conceitual: “ODP” corresponde à definição “Formato OpenDocument de apresentação”, não à letra A.",
      "examTip": "ODP = apresentação OpenDocument; PPTX = PowerPoint; abrir arquivo é diferente de garantir fidelidade de efeitos.",
      "newExample": "Um setor edita arquivos ODP no Impress, PPTX no PowerPoint e distribui PDF quando a finalidade é leitura dos slides.",
      "challenge": "Explique a diferença entre o formato editável da apresentação e uma versão PDF destinada somente à consulta.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-24-004-02",
    "optionComments": [
      "Incorreta. Inverte ODP e PPTX: ODP pertence ao padrão OpenDocument, enquanto PPTX é um formato usual do PowerPoint.",
      "Correta. ODP é apresentação OpenDocument, PPTX é formato de apresentação do PowerPoint, PDF serve à distribuição estática e Impress é editor.",
      "Incorreta. PDF não é o aplicativo Impress; confunde um formato de saída com o programa que permite editar apresentações.",
      "Incorreta. PPTX é formato de apresentação editável e PDF é saída de distribuição; os vínculos de ambos foram trocados."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-24-004-03",
      "moduleId": "INF-24",
      "subtopicId": "INF-24-004",
      "topic": "LibreOffice Impress e compatibilidade de arquivos",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Uma escola precisa abrir um arquivo PPTX no Impress. Todas as orientações estão corretas, EXCETO:",
      "options": [
        "Revisar efeitos e objetos antes de projetar o material.",
        "Assumir que todos os efeitos serão preservados sem testes porque o arquivo abriu.",
        "Conferir fontes e quebras de linha após a abertura.",
        "Guardar uma versão editável apropriada à equipe."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Recursos podem ter compatibilidade parcial. Fontes, transições e animações devem ser conferidas.",
        "Correta: Abertura não comprova fidelidade completa. Um documento pode abrir e ainda exibir efeitos diferentes.",
        "Incorreta: Sistemas podem usar fontes diferentes e alterar layout.",
        "Incorreta: A manutenção futura exige arquivo de trabalho. Preserve também uma versão editável no formato de trabalho."
      ],
      "explanation": "A interoperabilidade exige inspeção do resultado em vez de presunção de equivalência. PowerPoint costuma usar PPTX; Impress prefere ODP; formatos diferentes podem manter dados mas alterar layout ou efeitos.",
      "concept": "PowerPoint costuma usar PPTX; Impress prefere ODP; formatos diferentes podem manter dados mas alterar layout ou efeitos.",
      "trap": "Armadilha conceitual: Recursos podem ter compatibilidade parcial. Fontes, transições e animações devem ser conferidas.",
      "examTip": "ODP = apresentação OpenDocument; PPTX = PowerPoint; abrir arquivo é diferente de garantir fidelidade de efeitos.",
      "newExample": "Um PPTX aberto no Impress pode manter o conteúdo principal, mas exibir fontes ou efeitos de maneira diferente; a equipe compara com o arquivo original.",
      "challenge": "Uma escola recebe slides PPTX e usa Impress. Qual procedimento evita descobrir incompatibilidades apenas durante a apresentação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-24-004-03",
    "optionComments": [
      "Incorreta. Revisar efeitos e objetos é adequado, pois implementações de formatos podem apresentar diferenças de renderização entre os programas.",
      "Correta. É a exceção: conseguir abrir um PPTX não garante compatibilidade integral de fontes, objetos incorporados, animações e demais efeitos.",
      "Incorreta. Conferir fontes e quebras é necessário, pois substituições tipográficas podem mudar a posição e o espaçamento do conteúdo.",
      "Incorreta. Manter uma versão editável adequada à equipe permite corrigir incompatibilidades e continuar trabalhando sem depender da saída estática."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-24-005-02",
      "moduleId": "INF-24",
      "subtopicId": "INF-24-005",
      "topic": "Compartilhamento, exportação e acessibilidade básica",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma apresentação tem gráfico importante sem descrição textual. Qual medida apoia acessibilidade?",
      "options": [
        "Acrescentar texto alternativo significativo e descrever a conclusão essencial.",
        "Compartilhar a senha de toda a equipe no slide.",
        "Converter a imagem em ícone decorativo sem revisar os dados.",
        "Apagar o título e usar apenas cores diferentes."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Leitores de tela e outros públicos precisam de equivalente informacional.",
        "Incorreta: Credenciais não são recurso de acessibilidade e criam risco.",
        "Incorreta: O conteúdo informativo continua sem alternativa acessível.",
        "Incorreta: Apenas a cor não fornece descrição suficiente do conteúdo."
      ],
      "explanation": "Acessibilidade exige tornar informações visuais relevantes compreensíveis também por outras formas. Compartilhamento regula acesso e edição; acessibilidade exige estrutura legível e equivalentes textuais para informação visual.",
      "concept": "Compartilhamento regula acesso e edição; acessibilidade exige estrutura legível e equivalentes textuais para informação visual.",
      "trap": "Armadilha conceitual: Credenciais não são recurso de acessibilidade e criam risco.",
      "examTip": "Link não determina por si só permissão; PDF exige conferência; contraste, título e texto alternativo apoiam acessibilidade.",
      "newExample": "Um gráfico de matrículas recebe texto alternativo que resume sua informação principal, para atender quem não visualiza a imagem.",
      "challenge": "Escreva uma descrição alternativa curta para um gráfico que mostra crescimento de 10 para 15 atendimentos entre janeiro e fevereiro.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-24-005-02",
    "optionComments": [
      "Correta. Texto alternativo informa o significado visual a tecnologias assistivas; descrever também a conclusão ajuda a transmitir a informação principal.",
      "Incorreta. Divulgar uma senha no slide expõe credenciais e não fornece uma descrição acessível dos dados do gráfico.",
      "Incorreta. Classificar um gráfico informativo como decorativo pode fazer leitores de tela ignorarem informação essencial; é necessário preservar seu significado.",
      "Incorreta. Remover títulos e depender exclusivamente de cores prejudica orientação e leitura por pessoas com dificuldades de percepção cromática."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-24-005-03",
      "moduleId": "INF-24",
      "subtopicId": "INF-24-005",
      "topic": "Compartilhamento, exportação e acessibilidade básica",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Sobre compartilhar e publicar slides: I. Um link não dispensa conferência de permissão de acesso. II. Exportar PDF assegura automaticamente acessibilidade perfeita. III. Contraste adequado e ordem de leitura podem facilitar compreensão. Quais assertivas estão corretas?",
      "options": [
        "I, II e III.",
        "Apenas I.",
        "Apenas I e III.",
        "Apenas III."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A assertiva II foi classificada incorretamente: A saída precisa ser testada quanto a leitura, estrutura e imagens.",
        "Incorreta: A assertiva III foi classificada incorretamente: Legibilidade e navegação contribuem para acesso ao conteúdo.",
        "Correta: Permissões e acessibilidade exigem verificações independentes.",
        "Incorreta: A assertiva I foi classificada incorretamente: A autorização é configurada no serviço ou arquivo."
      ],
      "explanation": "Permissões e acessibilidade exigem verificações independentes. Compartilhamento regula acesso e edição; acessibilidade exige estrutura legível e equivalentes textuais para informação visual.",
      "concept": "Compartilhamento regula acesso e edição; acessibilidade exige estrutura legível e equivalentes textuais para informação visual.",
      "trap": "Armadilha conceitual: A assertiva II foi classificada incorretamente: A saída precisa ser testada quanto a leitura, estrutura e imagens.",
      "examTip": "Link não determina por si só permissão; PDF exige conferência; contraste, título e texto alternativo apoiam acessibilidade.",
      "newExample": "Ao exportar uma apresentação para PDF, uma escola confere ordem de leitura, contraste, descrições e permissões antes de publicar.",
      "challenge": "Por que disponibilizar um PDF não garante, sozinho, que ele seja acessível ou que a distribuição do documento seja restrita?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-24-005-03",
    "optionComments": [
      "Incorreta. II é falsa: exportar PDF não assegura marcação, ordem de leitura ou descrições adequadas sem revisão de acessibilidade.",
      "Incorreta. I é verdadeira, mas III também: contraste legível e sequência lógica de leitura ajudam diferentes usuários a compreender os slides.",
      "Correta. I e III são verdadeiras; II é falsa porque a acessibilidade do PDF depende de estrutura, conteúdo e verificações específicas.",
      "Incorreta. III está correta, porém I também: possuir um endereço de compartilhamento não comprova que seu destinatário tem acesso autorizado."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-24-005-04",
      "moduleId": "INF-24",
      "subtopicId": "INF-24-005",
      "topic": "Compartilhamento, exportação e acessibilidade básica",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Ao distribuir slides institucionais, todas as práticas abaixo são adequadas, EXCETO:",
      "options": [
        "Garantir que informações de gráficos tenham descrição compreensível.",
        "Revisar quem pode visualizar ou editar o material.",
        "Conferir conteúdo do PDF após exportação.",
        "Presumir que anexar PDF torna impossíveis cópias ou acesso indevido."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Informações não textuais precisam de equivalentes quando pertinentes.",
        "Incorreta: As permissões devem refletir a finalidade. Permissão de visualização não deve ser confundida com edição.",
        "Incorreta: A versão final pode apresentar diferenças de layout.",
        "Correta: PDF por si só não é controle de segurança suficiente."
      ],
      "explanation": "Formato de distribuição não substitui política de acesso e revisão dos dados. Compartilhamento regula acesso e edição; acessibilidade exige estrutura legível e equivalentes textuais para informação visual.",
      "concept": "Compartilhamento regula acesso e edição; acessibilidade exige estrutura legível e equivalentes textuais para informação visual.",
      "trap": "Armadilha conceitual: Informações não textuais precisam de equivalentes quando pertinentes.",
      "examTip": "Link não determina por si só permissão; PDF exige conferência; contraste, título e texto alternativo apoiam acessibilidade.",
      "newExample": "Um órgão prepara apresentação com dados anonimizados e restringe o link à equipe. Ainda confere o PDF anexado antes de encaminhar.",
      "challenge": "Quais riscos permanecem se alguém presumir que um PDF anexado impede cópia, compartilhamento ou acesso não autorizado?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-24-005-04",
    "optionComments": [
      "Incorreta. Descrever informação visual importante permite que o conteúdo seja compreendido sem depender exclusivamente da percepção do gráfico.",
      "Incorreta. Revisar permissões reduz exposição indevida e ajuda a separar pessoas autorizadas a visualizar daquelas que podem editar.",
      "Incorreta. Conferir o PDF exportado permite detectar cortes, substituições de fonte ou elementos ausentes antes de distribuí-lo.",
      "Correta. É a exceção: PDF não impede por si só cópias, captura ou acesso indevido; autorização e controles de distribuição continuam necessários."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-03-001-02",
      "moduleId": "INF-03",
      "subtopicId": "INF-03-001",
      "topic": "Área de trabalho, janelas, barra de tarefas e menu Iniciar",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um servidor deseja manter o editor e o navegador visíveis, lado a lado. Qual recurso do Windows 11 foi projetado para facilitar essa disposição?",
      "options": [
        "Gerenciador de Dispositivos",
        "Lixeira",
        "Layouts de Ajuste (Snap)",
        "Histórico de Arquivos"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: o Gerenciador de Dispositivos administra hardware, não organiza janelas lado a lado.",
        "Incorreta: Lixeira trata de itens excluídos, não de arranjo de janelas.",
        "Correta: Snap organiza janelas simultaneamente em regiões da tela.",
        "Incorreta: Histórico de Arquivos é recurso de backup de dados pessoais."
      ],
      "explanation": "Os Layouts de Ajuste do Windows 11 auxiliam no posicionamento simultâneo de várias janelas. Os Layouts de Ajuste ajudam a distribuir janelas na tela para consulta simultânea. Gerenciador de Dispositivos, Lixeira e Histórico de Arquivos têm funções diferentes e não fazem a organização visual solicitada.",
      "concept": "O Windows 11 oferece área de trabalho, barra de tarefas, menu Iniciar, janelas e áreas de trabalho virtuais como elementos diferentes da navegação.",
      "trap": "Marcar o distrator “Gerenciador de Dispositivos” sem perceber o erro: o Gerenciador de Dispositivos administra hardware, não organiza janelas lado a lado.",
      "examTip": "Em provas, associe cada elemento visual à sua função; atalhos e nomes podem mudar com a versão, mas os conceitos permanecem.",
      "newExample": "Uma servidora compara duas minutas abertas simultaneamente ao lado do sistema de protocolo.",
      "challenge": "Qual vantagem a organização de janelas tem sobre alternar repetidamente entre elas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-03-001-02",
    "optionComments": [
      "Incorreta. Gerenciador de Dispositivos administra componentes e seus drivers, não distribui visualmente as janelas de aplicativos abertos.",
      "Incorreta. Lixeira reúne determinados itens excluídos para eventual recuperação; não configura a disposição das janelas na área de trabalho.",
      "Correta. Os Layouts de Ajuste organizam janelas em posições predefinidas da tela, permitindo acompanhar editor e navegador simultaneamente.",
      "Incorreta. Histórico de Arquivos está relacionado à proteção e recuperação de versões de arquivos, não à organização das janelas abertas."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-03-001-04",
      "moduleId": "INF-03",
      "subtopicId": "INF-03-001",
      "topic": "Área de trabalho, janelas, barra de tarefas e menu Iniciar",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Quanto aos elementos visuais do Windows 11, todas as afirmações são compatíveis com seu funcionamento, EXCETO:",
      "options": [
        "O menu Iniciar pode ser usado para localizar e abrir aplicativos.",
        "A barra de tarefas pode mostrar aplicativos fixados e em execução.",
        "Minimizar a janela não significa apagar o arquivo em edição.",
        "Criar outra área virtual duplica o disco e isola os arquivos de outras áreas."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada: Iniciar oferece acesso a programas e a recursos do sistema.",
        "Adequada: a barra de tarefas apresenta aplicativos e facilita alternância.",
        "Adequada: minimizar não realiza exclusão de documentos.",
        "Correta para EXCETO: áreas virtuais organizam janelas dentro da mesma sessão, sem duplicar arquivos nem permissões."
      ],
      "explanation": "Áreas de trabalho virtuais não são máquinas virtuais independentes nem cópias isoladas do computador. O menu Iniciar, a barra de tarefas e a minimização têm os efeitos descritos. Uma área virtual não é outra instalação do Windows nem um disco separado, razão pela qual a última alternativa é a exceção.",
      "concept": "O Windows 11 oferece área de trabalho, barra de tarefas, menu Iniciar, janelas e áreas de trabalho virtuais como elementos diferentes da navegação.",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: O menu Iniciar pode ser usado para localizar e abrir aplicativos.",
      "examTip": "Em provas, associe cada elemento visual à sua função; atalhos e nomes podem mudar com a versão, mas os conceitos permanecem. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Dois grupos de janelas são mantidos em áreas virtuais para separar tarefas visuais.",
      "challenge": "Que recurso seria necessário para separar permissões de usuários, em vez de janelas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-03-001-04",
    "optionComments": [
      "Incorreta. O menu Iniciar permite pesquisar e iniciar aplicativos instalados, sem exigir que seus ícones estejam na área de trabalho.",
      "Incorreta. A barra de tarefas reúne ícones fixados e aplicativos em execução, facilitando iniciar programas e alternar entre janelas.",
      "Incorreta. Minimizar apenas retira a janela da visão imediata; não apaga o documento nem equivale a encerrar sua edição.",
      "Correta. É a exceção: áreas de trabalho virtuais organizam janelas na mesma sessão, sem criar discos independentes ou isolamento de arquivos."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-03-002-04",
      "moduleId": "INF-03",
      "subtopicId": "INF-03-002",
      "topic": "Pesquisa, atalhos, área de transferência e janelas",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe 1. Win+D; 2. Win+L; 3. Alt+Tab a A. alternar janelas; B. bloquear sessão; C. mostrar/restaurar área de trabalho.",
      "options": [
        "1-A, 2-B, 3-C",
        "1-C, 2-B, 3-A",
        "1-C, 2-A, 3-B",
        "1-B, 2-C, 3-A"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Win+D não alterna janelas como faz Alt+Tab.",
        "Correta: Win+D mostra área de trabalho, Win+L bloqueia e Alt+Tab alterna janelas.",
        "Incorreta: Win+L não equivale ao alternador de janelas.",
        "Incorreta: Win+D mostra a área de trabalho, enquanto o bloqueio exige Win+L no Windows 11."
      ],
      "explanation": "Diferenciar objetivo de cada atalho evita confundir gerenciamento visual com segurança de sessão. Win+D mostra ou restaura a área de trabalho, Win+L bloqueia a sessão e Alt+Tab alterna janelas abertas. Reconhecer a finalidade evita confundir navegação visual com controle de acesso.",
      "concept": "Atalhos de teclado acionam comandos; a área de transferência guarda temporariamente conteúdos copiados ou recortados até sua utilização.",
      "trap": "Marcar o distrator “1-A, 2-B, 3-C” sem perceber o erro: win+D não alterna janelas como faz Alt+Tab.",
      "examTip": "Atalhos de prova só devem ser aplicados no contexto indicado; identifique seleção, origem e destino da ação.",
      "newExample": "No fim do atendimento, uma servidora bloqueia a tela com Win+L sem desligar o equipamento.",
      "challenge": "Qual atalho escolheria para mostrar a área de trabalho sem bloquear a sessão?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-03-002-04",
    "optionComments": [
      "Incorreta. Win+D mostra a área de trabalho e Alt+Tab alterna janelas; a alternativa inverte a primeira e a terceira funções.",
      "Correta. Win+D mostra ou restaura a área de trabalho, Win+L bloqueia a sessão e Alt+Tab permite alternar entre janelas abertas.",
      "Incorreta. Win+D está associado corretamente, porém Win+L bloqueia a sessão; Alt+Tab alterna janelas, sem bloquear o computador.",
      "Incorreta. Win+L não mostra a área de trabalho, e Win+D não é mecanismo de bloqueio; apenas a associação de Alt+Tab está correta."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-03-003-02",
      "moduleId": "INF-03",
      "subtopicId": "INF-03-003",
      "topic": "Configurações, contas de usuário e acessibilidade",
      "type": "classica",
      "difficulty": "media",
      "stem": "Em um órgão, um funcionário precisa ampliar o tamanho do texto para ler melhor a interface. Qual conjunto de recursos do Windows 11 está mais relacionado a isso?",
      "options": [
        "Configurações de Acessibilidade",
        "Ferramentas de desfragmentação",
        "Políticas de exclusão permanente",
        "Particionamento de discos"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: acessibilidade inclui opções para ajustar leitura e interação com o sistema.",
        "Incorreta: desfragmentação trata armazenamento e não modifica diretamente o tamanho de texto da interface.",
        "Incorreta: exclusão permanente não ajuda a ler a interface.",
        "Incorreta: particionar disco não corresponde a ajustar texto e recursos visuais."
      ],
      "explanation": "Recursos de acessibilidade atendem diferentes necessidades de leitura e uso. Ajustes de tamanho de texto, contraste, Lupa e Narrador estão associados à acessibilidade. Desfragmentação e particionamento administram armazenamento e não solucionam diretamente a necessidade visual apresentada.",
      "concept": "O aplicativo Configurações centraliza preferências; contas determinam identidade e permissões; recursos de acessibilidade facilitam o uso sem exigir privilégios administrativos para todas as ações.",
      "trap": "Marcar o distrator “Ferramentas de desfragmentação” sem perceber o erro: desfragmentação trata armazenamento e não modifica diretamente o tamanho de texto da interface.",
      "examTip": "Observe se o enunciado descreve uma preferência pessoal, uma permissão do sistema ou uma política institucional.",
      "newExample": "Um atendente utiliza Lupa para conferir pequenos campos de um sistema sem alterar seu banco de dados.",
      "challenge": "Que outra função de acessibilidade pode auxiliar uma pessoa com dificuldade visual?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-03-003-02",
    "optionComments": [
      "Correta. As Configurações de Acessibilidade oferecem ajuste de tamanho do texto e outros recursos para atender necessidades visuais do usuário.",
      "Incorreta. A desfragmentação ou otimização de unidades cuida da organização do armazenamento, não do tamanho das letras exibidas na interface.",
      "Incorreta. Políticas de exclusão tratam da remoção de informações e não alteram o tamanho dos textos utilizados no sistema operacional.",
      "Incorreta. Particionamento divide o espaço lógico de armazenamento em volumes; não é recurso destinado à ampliação do texto na interface."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT104_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut104(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-104 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-104 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-104 contém IDs órfãos');return result;}
