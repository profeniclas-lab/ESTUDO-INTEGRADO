// AUT-108: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-INF-02-001-04",
      "moduleId": "INF-02",
      "subtopicId": "INF-02-001",
      "topic": "Processadores, núcleos e execução de instruções",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre CPU e desempenho, todas as afirmações são tecnicamente adequadas, EXCETO:",
      "options": [
        "A cache pode reduzir o tempo de acesso a dados frequentemente reutilizados.",
        "O sistema operacional pode escalonar processos concorrentes.",
        "A eficiência de instruções por ciclo influencia o desempenho.",
        "Qualquer CPU de maior frequência é necessariamente superior em toda carga de trabalho."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada: cache aproxima dados frequentes da CPU e pode reduzir latências.",
        "Adequada: escalonamento distribui tempo de execução entre processos.",
        "Adequada: microarquitetura e trabalho por ciclo variam entre processadores.",
        "Correta para EXCETO: a frequência isolada não garante superioridade em tarefas e arquiteturas distintas."
      ],
      "explanation": "A relação entre clock e trabalho efetivo depende da microarquitetura, paralelização, cache e gargalos do restante do sistema. Comparar somente GHz ignora quantas instruções úteis são executadas por ciclo e os gargalos de memória. A melhor CPU varia conforme a carga medida, e desempenho não pode ser ordenado por uma frequência isolada.",
      "concept": "O processador (CPU) executa instruções; seus núcleos podem executar fluxos de trabalho simultaneamente, mas a velocidade percebida depende de vários recursos do sistema.",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: A cache pode reduzir o tempo de acesso a dados frequentemente reutilizados.",
      "examTip": "Em questões de hardware, compare função e condição de uso antes de concluir que uma especificação isolada garante desempenho. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Um chip com frequência menor termina uma tarefa antes graças à maior eficiência da arquitetura.",
      "challenge": "Que especificações e testes deveriam acompanhar o número de GHz numa comparação séria?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-02-001-04",
    "optionComments": [
      "Incorreta. A cache mantém dados ou instruções próximos ao processador e reduz a latência média quando os acessos apresentam reutilização.",
      "Incorreta. O escalonador distribui tempo de processamento entre tarefas concorrentes, considerando prioridades e recursos disponíveis para executar os processos.",
      "Incorreta. A quantidade de instruções efetivamente concluídas por ciclo depende da microarquitetura e da carga, influenciando o trabalho realizado por segundo.",
      "Correta. É a exceção: frequência não determina sozinha desempenho; IPC, núcleos, cache e gargalos variam conforme a carga de trabalho."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-02-003-03",
      "moduleId": "INF-02",
      "subtopicId": "INF-02-003",
      "topic": "HDD, SSD, armazenamento interno e externo",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Avalie: I. Um HDD tradicional armazena dados em meios magnéticos com partes móveis. II. SATA e NVMe são ambos tipos de memória RAM volátil. III. Um SSD externo continua sendo armazenamento persistente. Estão corretas:",
      "options": [
        "Apenas I e III",
        "Apenas I e II",
        "Apenas II e III",
        "Apenas III"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I descreve HDD, e III classifica adequadamente a persistência do SSD externo.",
        "Incorreta: II confunde interfaces/protocolos com RAM.",
        "Incorreta: II é falsa e I não deve ser descartada.",
        "Incompleta: I também é verdadeira, pois HDDs tradicionais utilizam componentes móveis de leitura."
      ],
      "explanation": "HDD e SSD diferem em tecnologia física, enquanto SATA/NVMe designam aspectos de comunicação e não a volatilidade. I descreve a gravação magnética em HDD, enquanto III trata da persistência de SSD externo. II mistura conceitos: SATA é interface e NVMe é protocolo, não variedades de RAM que perdem dados ao desligar.",
      "concept": "HDD usa discos magnéticos e partes móveis; SSD usa memória de estado sólido. Ambos fornecem armazenamento não volátil, diferentemente da RAM.",
      "trap": "Marcar o distrator “Apenas I e II” sem perceber o erro: iI confunde interfaces/protocolos com RAM.",
      "examTip": "Ao comparar armazenamento, separe persistência de desempenho e diferencie tecnologia do dispositivo, interface e política de cópias.",
      "newExample": "Um servidor arquiva em HDD interno e transporta a cópia autorizada num SSD USB.",
      "challenge": "Que cuidados são necessários para preservar confidencialidade ao transportar uma unidade externa?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-02-003-03",
    "optionComments": [
      "Correta. I e III são verdadeiras: HDD usa gravação magnética e SSD externo conserva dados sem alimentação; SATA e NVMe não são RAM.",
      "Incorreta. II é falsa: SATA é interface de armazenamento e NVMe é protocolo, não tipos de memória volátil de trabalho.",
      "Incorreta. II confunde protocolos com memória volátil; I também deveria ser incluída por descrever corretamente o funcionamento mecânico do HDD.",
      "Incorreta. III é verdadeira, porém I também: discos rígidos tradicionais utilizam pratos magnéticos rotativos e cabeças móveis de leitura e gravação."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-02-003-04",
      "moduleId": "INF-02",
      "subtopicId": "INF-02-003",
      "topic": "HDD, SSD, armazenamento interno e externo",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Um técnico compara opções de armazenamento. Todas as afirmações são corretas, EXCETO:",
      "options": [
        "A ausência de partes móveis pode favorecer a resistência de SSDs a choques mecânicos.",
        "O desempenho depende também da interface e do tipo de operação.",
        "SSDs e HDDs ainda necessitam de estratégia de backup.",
        "Um dispositivo vendido como SSD necessariamente utiliza o protocolo NVMe."
      ],
      "answer": 3,
      "optionComments": [
        "Verdadeira: menor dependência de mecanismos móveis pode reduzir riscos mecânicos específicos.",
        "Verdadeira: interface, arquivos e padrão de acesso influenciam o resultado.",
        "Verdadeira: qualquer mídia pode falhar ou ter arquivos apagados.",
        "Correta para EXCETO: há SSDs SATA, USB e outros, sem uso obrigatório de NVMe."
      ],
      "explanation": "NVMe não é requisito conceitual de um SSD; a tecnologia de memória e a interface devem ser avaliadas separadamente. Um SSD pode utilizar SATA ou NVMe; ambos podem guardar dados de modo persistente. As outras afirmações tratam de resistência, desempenho e backup, que devem ser avaliados separadamente do protocolo adotado.",
      "concept": "HDD usa discos magnéticos e partes móveis; SSD usa memória de estado sólido. Ambos fornecem armazenamento não volátil, diferentemente da RAM.",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: A ausência de partes móveis pode favorecer a resistência de SSDs a choques mecânicos.",
      "examTip": "Ao comparar armazenamento, separe persistência de desempenho e diferencie tecnologia do dispositivo, interface e política de cópias. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Um SSD SATA guarda documentos de trabalho e pode funcionar sem protocolo NVMe.",
      "challenge": "Qual erro é cometido ao usar NVMe como sinônimo de armazenamento em estado sólido?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-02-003-04",
    "optionComments": [
      "Incorreta. SSDs não têm pratos rotativos nem cabeças móveis, o que pode reduzir vulnerabilidade a choques, sem eliminar outros riscos físicos.",
      "Incorreta. Interface, controlador, latência e padrão de leitura ou gravação influenciam a velocidade efetivamente observada em diferentes cargas de trabalho.",
      "Incorreta. HDDs e SSDs podem falhar ou sofrer perda de dados; ambos precisam de cópias recuperáveis adequadas aos requisitos do usuário.",
      "Correta. É a exceção: SSD descreve armazenamento de estado sólido; há modelos SATA e NVMe, entre outras possibilidades de conexão."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-02-004-02",
      "moduleId": "INF-02",
      "subtopicId": "INF-02-004",
      "topic": "Periféricos de entrada, saída e dispositivos híbridos",
      "type": "associacao",
      "difficulty": "media",
      "stem": "No cadastro de protocolos, associe 1. scanner, 2. impressora simples, 3. teclado às funções A. entrada de texto, B. saída em papel, C. captura de imagem de documento.",
      "options": [
        "1-A, 2-B, 3-C",
        "1-C, 2-B, 3-A",
        "1-B, 2-C, 3-A",
        "1-C, 2-A, 3-B"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: scanner não tem como função principal digitar texto.",
        "Correta: scanner captura, impressora emite papel e teclado recebe digitação.",
        "Incorreta: impressão não é captura, e scanner não imprime por si só.",
        "Incorreta: teclado não gera papel, e impressora não é o teclado."
      ],
      "explanation": "Periféricos são classificados pelo sentido do fluxo: captura, entrada textual ou saída material. Scanner digitaliza, impressora produz saída física e teclado recebe entrada textual. Uma multifuncional pode combinar etapas, mas a correspondência do exercício considera a função indicada de cada dispositivo.",
      "concept": "Periféricos de entrada enviam dados ou comandos ao sistema; os de saída apresentam resultados; equipamentos híbridos realizam ambas as funções.",
      "trap": "Marcar o distrator “1-A, 2-B, 3-C” sem perceber o erro: scanner não tem como função principal digitar texto.",
      "examTip": "Procure verbos como capturar, fornecer, mostrar, imprimir e registrar para determinar o sentido do fluxo.",
      "newExample": "Um documento é digitalizado, recebe número digitado e tem comprovante impresso ao final.",
      "challenge": "Qual dispositivo pode substituir scanner e impressora quando reúne ambas as funções?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-02-004-02",
    "optionComments": [
      "Incorreta. Scanner captura imagem e teclado fornece texto; a associação inverte esses dois dispositivos, embora identifique corretamente a saída em papel.",
      "Correta. Scanner digitaliza documentos (C), impressora produz saída em papel (B) e teclado fornece entrada textual (A), respectivamente.",
      "Incorreta. Scanner não produz a saída impressa pedida e impressora simples não captura a imagem; somente o vínculo do teclado está correto.",
      "Incorreta. Scanner corresponde à captura, mas impressora produz saída material e teclado recebe entrada textual; os últimos vínculos estão trocados."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-02-004-03",
      "moduleId": "INF-02",
      "subtopicId": "INF-02-004",
      "topic": "Periféricos de entrada, saída e dispositivos híbridos",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Classifique V/F: I. Scanner de mesa capta documento físico como dado digital. II. Impressora simples é normalmente periférico de entrada. III. Headset com microfone reúne entrada e saída de áudio.",
      "options": [
        "V – F – V",
        "V – V – F",
        "F – V – V",
        "V – F – F"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: scanner capta, a impressora simples emite e o headset com microfone faz ambos.",
        "Incorreta: a impressora simples não é periférico de entrada.",
        "Incorreta: o scanner é periférico de entrada, não de saída.",
        "Incorreta: o microfone do headset também captura áudio."
      ],
      "explanation": "O conjunto de equipamentos pode ter múltiplas funções, enquanto cada função individual determina a classe. O microfone capta áudio, e os fones o reproduzem; por isso o headset reúne entrada e saída. A impressora simples produz saída, enquanto o scanner capta dados físicos para representação digital.",
      "concept": "Periféricos de entrada enviam dados ou comandos ao sistema; os de saída apresentam resultados; equipamentos híbridos realizam ambas as funções.",
      "trap": "Marcar o distrator “V – V – F” sem perceber o erro: a impressora simples não é periférico de entrada.",
      "examTip": "Procure verbos como capturar, fornecer, mostrar, imprimir e registrar para determinar o sentido do fluxo.",
      "newExample": "Um atendente ouve orientação por fones e responde pelo microfone do mesmo dispositivo.",
      "challenge": "Seria correto classificar o headset inteiro como apenas saída? Justifique.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-02-004-03",
    "optionComments": [
      "Correta. I e III são verdadeiras: scanner capta imagem, microfone recebe áudio e fones o reproduzem; impressora simples é saída.",
      "Incorreta. I está correta, porém II é falsa por classificar impressora como entrada e III é verdadeira pela combinação de áudio.",
      "Incorreta. I não é falsa, pois scanner digitaliza documentos; II não é verdadeira, pois impressora simples materializa a saída em papel.",
      "Incorreta. I e a falsidade de II estão corretas, mas III também é verdadeira porque o headset reúne microfone e fones."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-02-004-04",
      "moduleId": "INF-02",
      "subtopicId": "INF-02-004",
      "topic": "Periféricos de entrada, saída e dispositivos híbridos",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre um equipamento multifuncional de escritório, são possíveis operações de entrada ou saída, EXCETO:",
      "options": [
        "Digitalizar imagem de um formulário para o computador.",
        "Imprimir em papel um relatório do sistema.",
        "Copiar uma folha por impressão após leitura do original.",
        "Executar internamente o sistema operacional principal do computador no lugar da CPU."
      ],
      "answer": 3,
      "optionComments": [
        "Possível: o scanner integra a entrada de imagem ao ambiente digital.",
        "Possível: impressão é saída de informação para meio físico.",
        "Possível: a função de cópia combina aquisição e produção de papel.",
        "Correta para EXCETO: o equipamento não substitui a CPU responsável pelo sistema operacional do computador."
      ],
      "explanation": "Multifuncionais oferecem captura e impressão, mas não substituem o componente de processamento do computador hospedeiro. Uma multifuncional pode digitalizar, copiar e imprimir. O processamento principal do sistema operacional do computador permanece no computador; ter controladores próprios não transforma a impressora em substituta universal da CPU hospedeira.",
      "concept": "Periféricos de entrada enviam dados ou comandos ao sistema; os de saída apresentam resultados; equipamentos híbridos realizam ambas as funções.",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Digitalizar imagem de um formulário para o computador.",
      "examTip": "Procure verbos como capturar, fornecer, mostrar, imprimir e registrar para determinar o sentido do fluxo. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Uma multifuncional de rede recebe um trabalho de impressão enviado por um notebook.",
      "challenge": "Que funções de entrada ou saída a multifuncional exerce em uma cópia local?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-02-004-04",
    "optionComments": [
      "Incorreta. A digitalização transforma a imagem do documento físico em dados digitais, caracterizando uma função de entrada da multifuncional.",
      "Incorreta. Imprimir transforma informação digital em representação física sobre papel, caracterizando uma função de saída do equipamento periférico.",
      "Incorreta. Copiar combina captura do original e reprodução impressa, operação que pode ocorrer com os controladores próprios da multifuncional.",
      "Correta. É a exceção: o controlador interno da multifuncional não substitui a CPU que executa o sistema operacional do computador hospedeiro."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-02-005-03",
      "moduleId": "INF-02",
      "subtopicId": "INF-02-005",
      "topic": "Placa-mãe, interfaces, portas USB, HDMI e conexões",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise: I. A placa-mãe interliga processador, memória e interfaces. II. Um conector físico USB-C garante todos os recursos possíveis do padrão. III. O cabo e a porta podem limitar a taxa real de comunicação. Estão corretas:",
      "options": [
        "Apenas II e III",
        "Apenas I e II",
        "Apenas I e III",
        "Todas"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é falsa, pois o formato USB-C não assegura o conjunto de recursos.",
        "Incorreta: II é falsa e III foi indevidamente excluída.",
        "Correta: I descreve a integração, e III contempla limitações técnicas de porta e cabo.",
        "Incorreta: a assertiva II atribui a USB-C capacidades universais inexistentes, invalidando a combinação integral."
      ],
      "explanation": "A especificação de conexão precisa considerar o controlador, as capacidades da porta e o cabo utilizado. I é correta porque a placa-mãe integra componentes; III também é correta, pois cabo e porta podem limitar a velocidade. II falha ao presumir que o formato do conector determina todos os protocolos e potências suportados.",
      "concept": "A placa-mãe interliga componentes; portas e interfaces permitem comunicação e alimentação; conectores semelhantes não garantem necessariamente a mesma função.",
      "trap": "Marcar o distrator “Apenas II e III” sem perceber o erro: iI é falsa, pois o formato USB-C não assegura o conjunto de recursos.",
      "examTip": "Questões sobre portas exigem distinguir função, padrão técnico e formato físico; evite universalizações sobre versões.",
      "newExample": "Um cabo USB-C básico permite transferência de dados, mas não atende à velocidade anunciada por outro cabo certificado.",
      "challenge": "Por que a porta e o cabo precisam ser avaliados juntos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-02-005-03",
    "optionComments": [
      "Incorreta. II é falsa porque o conector USB-C não garante todos os protocolos, velocidades ou potências; I também é verdadeira.",
      "Incorreta. I é verdadeira pela interligação dos componentes, mas II ignora que os recursos USB dependem da implementação e do cabo.",
      "Correta. I e III são verdadeiras: a placa integra componentes e a comunicação é limitada pelas capacidades da porta e do cabo.",
      "Incorreta. II invalida a seleção total, pois a geometria do conector não assegura todos os modos de dados, vídeo ou energia."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-15-001-04",
      "moduleId": "INF-15",
      "subtopicId": "INF-15-001",
      "topic": "Ferramentas do Google Workspace e suas funções",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São combinações pertinentes de aplicativos do Workspace numa rotina administrativa, EXCETO:",
      "options": [
        "Formulários para registrar solicitações com campos padronizados.",
        "Drive como aplicativo especializado em calcular fórmulas de células, dispensando Planilhas.",
        "Documentos para redigir relatório explicativo e solicitar revisão.",
        "Planilhas para totalizar itens e conferir somas."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Forms é adequado à coleta estruturada de respostas.",
        "Correta: Drive é voltado ao armazenamento e compartilhamento, não substitui o editor de planilhas.",
        "Incorreta: Docs oferece edição de textos e colaboração.",
        "Incorreta: Sheets contém recursos de cálculo e organização de tabelas."
      ],
      "explanation": "O uso incorreto é atribuir ao Drive o papel principal de editor de fórmulas. Google Docs edita textos, Planilhas organiza e calcula dados, Apresentações cria slides, Drive guarda/compartilha arquivos e Forms coleta respostas.",
      "concept": "Google Docs edita textos, Planilhas organiza e calcula dados, Apresentações cria slides, Drive guarda/compartilha arquivos e Forms coleta respostas.",
      "trap": "Atenção à armadilha: Forms é adequado à coleta estruturada de respostas.",
      "examTip": "Associe cada ferramenta à finalidade: texto, cálculos, slides, coleta, armazenamento e comunicação; não confunda integração com autorização automática.",
      "newExample": "Uma servidora localiza no Drive um arquivo de despesas, abre-o no Planilhas para calcular percentuais e usa o Documentos para redigir a análise. A plataforma de armazenamento não substitui a ferramenta de cálculo.",
      "challenge": "Um colega sugere executar todas as fórmulas diretamente na interface de armazenamento do Drive. Que diferença entre armazenamento e edição de planilhas ajuda a avaliar essa sugestão?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-15-001-04",
    "optionComments": [
      "Incorreta. Google Forms permite coletar solicitações com perguntas e campos definidos, organizando respostas para tratamento posterior pela equipe administrativa.",
      "Correta. É a exceção: Drive organiza e compartilha arquivos; o aplicativo especializado em fórmulas, células e cálculos é o Google Planilhas.",
      "Incorreta. Google Documentos oferece edição de texto e recursos colaborativos como comentários e sugestões, adequados à revisão de relatórios.",
      "Incorreta. Google Planilhas organiza dados em células e permite utilizar fórmulas para calcular totais, conferir valores e analisar registros."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-15-002-02",
      "moduleId": "INF-15",
      "subtopicId": "INF-15-002",
      "topic": "Permissões, compartilhamento e transferência de propriedade",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma comissão deve consultar a minuta sem poder modificá-la. Que papel de compartilhamento é mais apropriado?",
      "options": [
        "Compartilhamento público sem restrições, para evitar convites.",
        "Proprietário, para permitir apenas download.",
        "Leitor/Visualizador, se bastar consulta ao documento.",
        "Editor com acesso irrestrito, porque ler também exige alterar."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A ausência de restrição extrapola a finalidade e pode divulgar conteúdo indevidamente.",
        "Incorreta: Propriedade envolve poderes de controle adicionais, não é papel de leitura simples.",
        "Correta: Visualização atende a finalidade sem oferecer edição desnecessária.",
        "Incorreta: Edição concede mais poder que a necessidade de consulta."
      ],
      "explanation": "Aplicar o menor nível de acesso suficiente: visualização para consulta, edição apenas quando necessária. Permissões definem o que cada pessoa pode fazer; propriedade e possibilidade de transferência variam com tipo de conta, pasta e política institucional.",
      "concept": "Permissões definem o que cada pessoa pode fazer; propriedade e possibilidade de transferência variam com tipo de conta, pasta e política institucional.",
      "trap": "Atenção à armadilha: A ausência de restrição extrapola a finalidade e pode divulgar conteúdo indevidamente.",
      "examTip": "O acesso pode vir do arquivo, da pasta ou de um grupo; retirar um convite não implica cancelar todos os demais caminhos de acesso.",
      "newExample": "Uma comissão externa precisa apenas examinar um edital em elaboração. O setor concede acesso de leitura ao arquivo específico e mantém a edição restrita aos responsáveis pela minuta.",
      "challenge": "Quando a chefia solicita consulta a um relatório sem autorização para ajustes, qual papel de compartilhamento oferece a permissão necessária com menor alcance?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-15-002-02",
    "optionComments": [
      "Incorreta. Abrir acesso público amplia desnecessariamente a audiência; a comissão pode receber permissão individual restrita apenas para consultar o conteúdo.",
      "Incorreta. Propriedade concede controle amplo conforme as regras do serviço, não se limita ao download e excede a necessidade de consulta.",
      "Correta. Leitor ou visualizador permite consultar sem editar o conteúdo, aplicando o menor nível de acesso suficiente à finalidade apresentada.",
      "Incorreta. Permissão de edição autoriza modificações além da consulta; ler uma minuta não exige acesso irrestrito nem capacidade de alterá-la."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-15-002-04",
      "moduleId": "INF-15",
      "subtopicId": "INF-15-002",
      "topic": "Permissões, compartilhamento e transferência de propriedade",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Antes de compartilhar uma planilha institucional com fornecedor, são cuidados adequados, EXCETO:",
      "options": [
        "Presumir que o link restrito elimina qualquer acesso concedido por grupos ou pastas.",
        "Selecionar o menor papel necessário, como leitura quando não há edição.",
        "Conferir se a política do órgão permite acesso externo ao conteúdo.",
        "Revisar herança de acesso da pasta e de grupos autorizados."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A existência de link restrito não necessariamente revoga outros caminhos autorizados de acesso.",
        "Incorreta: O princípio de acesso mínimo reduz alterações não previstas.",
        "Incorreta: A permissão externa depende de classificação e regras institucionais.",
        "Incorreta: Um arquivo pode ser acessado por permissões indiretas."
      ],
      "explanation": "A alternativa incorreta é ignorar permissões herdadas ao avaliar exposição do arquivo. Permissões definem o que cada pessoa pode fazer; propriedade e possibilidade de transferência variam com tipo de conta, pasta e política institucional.",
      "concept": "Permissões definem o que cada pessoa pode fazer; propriedade e possibilidade de transferência variam com tipo de conta, pasta e política institucional.",
      "trap": "Atenção à armadilha: O princípio de acesso mínimo reduz alterações não previstas.",
      "examTip": "O acesso pode vir do arquivo, da pasta ou de um grupo; retirar um convite não implica cancelar todos os demais caminhos de acesso.",
      "newExample": "Antes de enviar planilha a um prestador, a secretaria verifica se há acesso público por link, permissões de pastas superiores e grupos com autorização. Restringir uma forma de compartilhamento não revoga necessariamente as demais.",
      "challenge": "Um arquivo aparece como restrito, mas um integrante de grupo ainda consegue abri-lo. Descreva como investigar o alcance do acesso sem alterar indiscriminadamente as permissões da equipe.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-15-002-04",
    "optionComments": [
      "Correta. É a exceção: restringir o link não revoga necessariamente acessos individuais, de grupos ou herdados da pasta; revise permissões efetivas.",
      "Incorreta. Conceder somente leitura quando não há necessidade de alteração reduz o alcance de ações autorizadas ao fornecedor sobre a planilha.",
      "Incorreta. Verificar a política de compartilhamento externo evita divulgação incompatível com regras institucionais, classificação da informação ou obrigações de confidencialidade.",
      "Incorreta. Examinar grupos e permissões herdadas identifica usuários que podem acessar o documento mesmo sem receber um novo link individual."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-15-003-04",
      "moduleId": "INF-15",
      "subtopicId": "INF-15-003",
      "topic": "Comentários, sugestões e edição simultânea",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Na revisão colaborativa de um documento, constitui boa prática, EXCETO:",
      "options": [
        "Conferir sugestões pendentes antes de considerar o documento finalizado.",
        "Usar comentário para indicar fonte que precisa ser conferida.",
        "Entender que qualquer comentário resolve automaticamente o problema e já reescreve o texto oficial.",
        "Propor nova redação como sugestão quando há divergência textual."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Pendências precisam de decisão adequada.",
        "Incorreta: Comentários podem registrar dúvidas e solicitações de evidência.",
        "Correta: Comentar não altera automaticamente o trecho e não substitui aprovação responsável.",
        "Incorreta: A sugestão permite revisão antes de incorporar alteração."
      ],
      "explanation": "A exceção é confundir observação com revisão efetiva e homologação do conteúdo. Comentário debate ou solicita revisão; sugestão propõe alteração a aceitar/rejeitar; edição aplica mudanças no conteúdo com permissões apropriadas.",
      "concept": "Comentário debate ou solicita revisão; sugestão propõe alteração a aceitar/rejeitar; edição aplica mudanças no conteúdo com permissões apropriadas.",
      "trap": "Atenção à armadilha: Pendências precisam de decisão adequada.",
      "examTip": "Comentário conversa; sugestão propõe; edição modifica. Permissões determinam quais ações o colaborador consegue realizar.",
      "newExample": "Um comentário avisa que falta o número de um processo, mas o texto ainda permanece incompleto. A equipe só considera a correção encerrada depois de inserir a informação correta e confirmar a revisão.",
      "challenge": "Uma pessoa marca como resolvido o comentário “verificar valor” sem alterar o valor incorreto no documento. Como você avaliaria a suficiência dessa ação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-15-003-04",
    "optionComments": [
      "Incorreta. Revisar sugestões pendentes evita considerar definitiva uma versão que ainda contém propostas de alterações não avaliadas pelos responsáveis.",
      "Incorreta. Comentários permitem sinalizar dúvidas ou fontes que necessitam conferência sem modificar automaticamente a redação oficial do documento compartilhado.",
      "Correta. É a exceção: comentar registra uma observação; resolver a discussão ou alterar o conteúdo depende das ações apropriadas dos colaboradores.",
      "Incorreta. O modo de sugestão registra proposta de redação para avaliação, permitindo aceitar ou rejeitar a mudança antes de consolidá-la."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-15-004-04",
      "moduleId": "INF-15",
      "subtopicId": "INF-15-004",
      "topic": "Organização de equipes e arquivos comuns",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São cuidados coerentes para organizar documentos de uma equipe, EXCETO:",
      "options": [
        "Padronizar nomes por processo e ano sem expor dados pessoais desnecessários.",
        "Compartilhar a pasta inteira com qualquer pessoa quando só um documento precisa ser consultado.",
        "Diferenciar a criação de atalho da duplicação de um documento.",
        "Revisar permissões quando há troca de membros."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Nomes coerentes facilitam pesquisa e minimização de dados.",
        "Correta: Conceder acesso ao conjunto pode expor arquivos além da necessidade.",
        "Incorreta: As operações têm efeitos diferentes sobre versões e organização.",
        "Incorreta: Acessos antigos podem permanecer se não forem revistos."
      ],
      "explanation": "É inadequado ampliar o acesso à pasta sem avaliar o alcance dos demais documentos. Pasta organiza objetos e herança de acesso; unidade compartilhada atende ao trabalho de uma equipe com regras próprias de propriedade e gestão.",
      "concept": "Pasta organiza objetos e herança de acesso; unidade compartilhada atende ao trabalho de uma equipe com regras próprias de propriedade e gestão.",
      "trap": "Atenção à armadilha: Nomes coerentes facilitam pesquisa e minimização de dados.",
      "examTip": "Pasta não é sinônimo de permissão mínima; confirme herança de acessos, tipo de unidade e diferença entre atalho e cópia.",
      "newExample": "Para que uma assessoria leia uma única minuta, o responsável compartilha somente esse documento, em vez de expor a pasta que contém também outros processos e dados restritos.",
      "challenge": "Se um fornecedor precisa consultar apenas o termo de referência, que risco surge ao compartilhar toda a pasta do processo e qual alternativa reduz o escopo da permissão?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-15-004-04",
    "optionComments": [
      "Incorreta. Nomes padronizados facilitam localizar documentos por ano e processo; evitar dados pessoais desnecessários reduz exposição em listas de arquivos.",
      "Correta. É a exceção: compartilhar toda a pasta pode conceder acesso a documentos além do solicitado; deve-se restringir o escopo.",
      "Incorreta. Atalhos apontam para objetos existentes, enquanto duplicação cria outro arquivo; distinguir as operações evita supor existência de uma cópia independente.",
      "Incorreta. Revisar acessos após mudanças na equipe permite revogar autorizações obsoletas e manter apenas as permissões necessárias às funções atuais."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-15-005-02",
      "moduleId": "INF-15",
      "subtopicId": "INF-15-005",
      "topic": "Versionamento, atividades e resolução de conflitos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma equipe quer recuperar um parágrafo antigo sem eliminar melhorias feitas hoje no restante da minuta. Qual atitude é mais cuidadosa?",
      "options": [
        "Restaurar todo o documento sem olhar alterações posteriores.",
        "Apagar a versão atual e confiar apenas na memória dos colaboradores.",
        "Conferir histórico, comparar trechos e recuperar somente o que for necessário, preservando as revisões válidas.",
        "Criar cinco cópias com nomes semelhantes sem comparar conteúdo."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Uma restauração integral pode afetar trabalho recente.",
        "Incorreta: Excluir o arquivo pode comprometer rastreabilidade e continuidade.",
        "Correta: A comparação permite escolher recuperação localizada em vez de restaurar indiscriminadamente todo o estado antigo.",
        "Incorreta: Cópias paralelas não identificam automaticamente a revisão correta."
      ],
      "explanation": "O histórico deve apoiar recuperação controlada, considerando impacto sobre mudanças posteriores. Histórico de versões registra alterações de um mesmo arquivo; cópia separada e exclusão não são sinônimos de restaurar versão.",
      "concept": "Histórico de versões registra alterações de um mesmo arquivo; cópia separada e exclusão não são sinônimos de restaurar versão.",
      "trap": "Atenção à armadilha: Uma restauração integral pode afetar trabalho recente.",
      "examTip": "Histórico, cópia e restauração são ações distintas; confira impacto sobre trabalho mais recente e os acessos disponíveis.",
      "newExample": "O texto de uma ata perdeu uma justificativa importante após revisão. Antes de restaurar todo o documento, a secretária consulta uma versão anterior e recupera apenas o parágrafo necessário na versão atual.",
      "challenge": "Você encontra um trecho correto numa versão antiga, mas o documento já recebeu melhorias em outras seções. Qual abordagem evita descartar inadvertidamente essas melhorias?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-15-005-02",
    "optionComments": [
      "Incorreta. Restaurar a versão inteira sem comparar mudanças pode substituir melhorias posteriores que deveriam permanecer no relatório atualizado da equipe.",
      "Incorreta. Apagar a versão atual elimina uma referência útil para comparar mudanças e não garante a recuperação fiel do parágrafo antigo.",
      "Correta. Examinar o histórico e recuperar apenas o trecho necessário preserva as melhorias válidas feitas depois da versão que contém o parágrafo.",
      "Incorreta. Criar cópias sem comparar o conteúdo não identifica a redação correta e pode ampliar a confusão entre versões do documento."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-15-005-04",
      "moduleId": "INF-15",
      "subtopicId": "INF-15-005",
      "topic": "Versionamento, atividades e resolução de conflitos",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Ao solucionar divergências entre versões de relatório compartilhado, as atitudes são adequadas, EXCETO:",
      "options": [
        "Comunicar colaboradores quando uma restauração afetar conteúdo conjunto.",
        "Identificar qual versão contém a informação aprovada.",
        "Tratar Desfazer, criar cópia e restaurar histórico como operações sempre equivalentes.",
        "Verificar mudanças posteriores antes de restaurar uma versão antiga."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A coordenação reduz conflitos de edição e perda de contexto.",
        "Incorreta: A referência à decisão permite recuperar conteúdo correto.",
        "Correta: Essas ações afetam objetos e escopos de alteração diferentes.",
        "Incorreta: Restaurar pode substituir trabalho mais recente."
      ],
      "explanation": "A exceção é confundir ações distintas de edição, cópia e restauração. Histórico de versões registra alterações de um mesmo arquivo; cópia separada e exclusão não são sinônimos de restaurar versão.",
      "concept": "Histórico de versões registra alterações de um mesmo arquivo; cópia separada e exclusão não são sinônimos de restaurar versão.",
      "trap": "Atenção à armadilha: A coordenação reduz conflitos de edição e perda de contexto.",
      "examTip": "Histórico, cópia e restauração são ações distintas; confira impacto sobre trabalho mais recente e os acessos disponíveis.",
      "newExample": "Dois setores divergem sobre a redação vigente. Em vez de assumir que Desfazer equivale a restaurar uma versão da semana anterior, consultam o histórico e registram a versão validada.",
      "challenge": "Um colega propõe restaurar uma versão antiga sem verificar alterações posteriores. Que riscos devem ser analisados e que informações do histórico ajudariam na decisão?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-15-005-04",
    "optionComments": [
      "Incorreta. Avisar os colaboradores permite coordenar a restauração e reduzir conflitos quando uma mudança de versão pode afetar trabalhos realizados conjuntamente.",
      "Incorreta. Identificar a versão aprovada evita recuperar informação superada ou não homologada e oferece uma referência objetiva para conciliar divergências.",
      "Correta. É a exceção: Desfazer reverte ações, copiar cria outro arquivo e restaurar histórico recupera um estado anterior do mesmo documento.",
      "Incorreta. Comparar alterações posteriores antes de restaurar ajuda a preservar contribuições válidas e evita sobrescrever conteúdo importante produzido depois da versão antiga."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-14-001-03",
      "moduleId": "INF-14",
      "subtopicId": "INF-14-001",
      "topic": "Endereços de e-mail, mensagens e cabeçalhos",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Sobre ações de correio institucional, julgue as proposições: I. Responder normalmente direciona uma resposta ao remetente ou endereço de resposta designado. II. Encaminhar necessariamente preserva os destinatários originais como novos destinatários. III. Assunto descritivo auxilia a localizar mensagens e reconhecer seu contexto. Assinale a sequência V/F correta.",
      "options": [
        "V – F – F.",
        "F – F – V.",
        "V – V – V.",
        "V – F – V."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: O assunto facilita triagem e pesquisa posterior.",
        "Incorreta: A sequência alternativa julga incorretamente a proposição I, cujo valor é V: Responder retorna à origem indicada pela mensagem.",
        "Incorreta: A sequência alternativa julga incorretamente a proposição II, cujo valor é F: Encaminhar prepara envio a novos destinatários, sem essa obrigação.",
        "Correta: Responder, encaminhar e assunto cumprem funções distintas."
      ],
      "explanation": "Sequência V – F – V. Responder, encaminhar e assunto cumprem funções distintas. Um e-mail tem remetente e destinatários, cabeçalhos, assunto, corpo e eventuais anexos; remetente exibido não prova autenticidade.",
      "concept": "Um e-mail tem remetente e destinatários, cabeçalhos, assunto, corpo e eventuais anexos; remetente exibido não prova autenticidade.",
      "trap": "Atenção à armadilha: A sequência alternativa julga incorretamente a proposição III, cujo valor é V: O assunto facilita triagem e pesquisa posterior.",
      "examTip": "Em prova, diferencie a finalidade de Responder, Responder a todos e Encaminhar, e não confunda nome visível do remetente com autenticação técnica.",
      "newExample": "Uma solicitação de compra chega à unidade: a resposta é enviada ao responsável indicado, enquanto o encaminhamento para a comissão inclui um novo destinatário escolhido manualmente e um assunto que identifica o processo.",
      "challenge": "Descreva quando usar Responder, Responder a todos ou Encaminhar em uma troca de mensagens sobre licitação; explique o risco de adicionar destinatários sem revisão.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-14-001-03",
    "optionComments": [
      "Incorreta. III também é verdadeira: assunto descritivo facilita identificação e busca; I é verdadeira e II é falsa porque encaminhamento escolhe destinatários.",
      "Incorreta. I não é falsa: responder normalmente usa o endereço de resposta indicado ou o remetente, conforme os cabeçalhos da mensagem.",
      "Incorreta. II é falsa porque encaminhar não obriga manter destinatários anteriores como novos destinatários; eles podem ser escolhidos pelo usuário.",
      "Correta. I e III são verdadeiras; II é falsa porque encaminhamento permite selecionar destinatários diferentes dos que participaram da mensagem original."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT108_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut108(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-108 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-108 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-108 contém IDs órfãos');return result;}
