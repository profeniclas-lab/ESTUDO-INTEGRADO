// AUT-106: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-INF-05-001-04",
      "moduleId": "INF-05",
      "subtopicId": "INF-05-001",
      "topic": "Armazenamento local, removível e virtual",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre meios de armazenamento no ambiente administrativo, são afirmações corretas, EXCETO:",
      "options": [
        "Dados em mídia removível podem exigir proteção contra perda física.",
        "Unidade de rede pode depender de autenticação e disponibilidade.",
        "Um recurso remoto pode ser exibido por unidade mapeada.",
        "Uma unidade mapeada garante que todos os dados residam no SSD interno."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada: a possibilidade de transporte eleva riscos de extravio e exposição.",
        "Adequada: acesso remoto é condicionado por rede e permissões.",
        "Adequada: o mapeamento apresenta recurso remoto como unidade lógica.",
        "Correta para EXCETO: mapeamento não transforma a localização física em armazenamento interno."
      ],
      "explanation": "Interface visual da unidade não define localização real dos dados nem substitui confirmação do caminho. Perda física de mídia, autenticação e dependência de rede são considerações legítimas. A letra da unidade não prova que os dados residem em SSD local; esse é justamente o erro da alternativa de exceção.",
      "concept": "Dados podem residir em dispositivo local, mídia externa, unidade compartilhada ou serviço remoto; cada meio combina vantagens e riscos próprios.",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Dados em mídia removível podem exigir proteção contra perda física.",
      "examTip": "Quando a questão falar em local, rede ou nuvem, diferencie onde o dado está, como é acessado e qual proteção existe. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Uma letra atribuída ao servidor de contratos desaparece quando a rede institucional fica indisponível.",
      "challenge": "Qual pergunta deve ser feita antes de declarar que um arquivo existe apenas no disco local?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-05-001-04",
    "optionComments": [
      "Incorreta. Mídias removíveis podem ser extraviadas ou furtadas; proteção física e criptografia apropriada reduzem a exposição dos dados transportados.",
      "Incorreta. O acesso à unidade de rede pode exigir credenciais válidas e depender da conectividade e do funcionamento do servidor.",
      "Incorreta. O mapeamento atribui uma referência local ao compartilhamento remoto, tornando sua navegação semelhante à de um volume local.",
      "Correta. É a exceção: a letra mapeada identifica um caminho lógico, não comprova que os dados estejam fisicamente no SSD interno."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-05-002-04",
      "moduleId": "INF-05",
      "subtopicId": "INF-05-002",
      "topic": "Cópias de segurança: tipos, periodicidade e retenção",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe 1. completo; 2. incremental; 3. diferencial a A. mudanças desde último backup da cadeia; B. todos os dados do conjunto escolhido; C. mudanças desde último completo.",
      "options": [
        "1-B, 2-C, 3-A",
        "1-A, 2-B, 3-C",
        "1-B, 2-A, 3-C",
        "1-C, 2-A, 3-B"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: confunde as referências das cópias incrementais e diferenciais.",
        "Incorreta: backup completo não é apenas mudança desde uma cópia anterior.",
        "Correta: completo cobre todos, incremental segue a cadeia e diferencial compara com o completo.",
        "Incorreta: completo não é somente a diferença desde outra cópia completa."
      ],
      "explanation": "Distinguir as três modalidades exige reconhecer o conjunto copiado e a dependência na restauração. Completo fornece a base, incremental acrescenta mudanças desde o último backup da cadeia, e diferencial acrescenta mudanças desde o último completo. A correspondência correta deve respeitar a referência temporal de cada modalidade.",
      "concept": "Backup cria cópia recuperável dos dados; completo copia o conjunto selecionado, incremental copia alterações desde o backup anterior e diferencial copia alterações desde o último completo.",
      "trap": "Marcar o distrator “1-B, 2-C, 3-A” sem perceber o erro: confunde as referências das cópias incrementais e diferenciais.",
      "examTip": "Em provas com datas, escreva a referência de cada cópia: último backup de qualquer tipo no incremental, último completo no diferencial.",
      "newExample": "Um plano de backup alterna completo mensal com diferenciais semanais baseados no mesmo completo.",
      "challenge": "Que relação há entre frequência de backup e perda máxima aceitável de alterações?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-05-002-04",
    "optionComments": [
      "Incorreta. O backup completo copia o conjunto escolhido, mas incremental e diferencial foram invertidos quanto ao momento de referência.",
      "Incorreta. Incremental copia mudanças desde o último backup pertinente; completo não se limita às mudanças ocorridas desde uma cópia anterior.",
      "Correta. Completo copia o conjunto escolhido, incremental registra mudanças desde o último backup da cadeia e diferencial desde o último completo.",
      "Incorreta. Incremental está associado corretamente, mas completo copia todo o conjunto escolhido e diferencial toma o último completo como referência."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-05-003-04",
      "moduleId": "INF-05",
      "subtopicId": "INF-05-003",
      "topic": "Restauração, versões, verificação e perda de dados",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Um plano de recuperação bem executado contempla as ações abaixo, EXCETO:",
      "options": [
        "Conferir a possibilidade real de abrir arquivos restaurados.",
        "Verificar se a cópia cobre os documentos necessários.",
        "Considerar prazo de retorno e perda temporal tolerada.",
        "Sobrescrever primeiro e sem teste o único exemplar íntegro dos registros."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada: arquivo restaurado deve ser legível e coerente.",
        "Adequada: seleção incompleta compromete a finalidade do backup.",
        "Adequada: RTO e RPO orientam metas de continuidade.",
        "Correta para EXCETO: sobrescrita sem validação pode destruir o último exemplar bom."
      ],
      "explanation": "Restaurar em ambiente seguro e conferir resultados ajuda a evitar danos adicionais à informação. Um plano de recuperação deve preservar o único exemplar íntegro até conferir a cópia restaurada. Sobrescrever a única versão válida sem teste destrói uma possibilidade essencial de retorno e contradiz o objetivo do plano.",
      "concept": "Backup útil é aquele que pode ser restaurado. Histórico de versões conserva estados anteriores; testes e controles de integridade verificam recuperabilidade.",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Conferir a possibilidade real de abrir arquivos restaurados.",
      "examTip": "Questões costumam comparar RPO (perda temporal tolerada) e RTO (prazo de retorno). Identifique qual grandeza foi perguntada. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Uma unidade recupera um documento em pasta temporária e compara com registros de validação.",
      "challenge": "Como proteger a versão atual durante um exercício de recuperação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-05-003-04",
    "optionComments": [
      "Incorreta. Abrir arquivos recuperados permite verificar sua legibilidade e integridade prática, em vez de presumir sucesso pela existência da cópia.",
      "Incorreta. Conferir a abrangência assegura que documentos essenciais à retomada estejam incluídos no conjunto de dados passível de recuperação.",
      "Incorreta. O prazo de retorno corresponde ao objetivo de tempo de recuperação, e a perda temporal tolerável orienta a frequência das cópias.",
      "Correta. É a exceção: sobrescrever o único exemplar íntegro antes da validação pode eliminar a última possibilidade de recuperação dos registros."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-05-004-02",
      "moduleId": "INF-05",
      "subtopicId": "INF-05-004",
      "topic": "Nuvem: armazenamento, sincronização e disponibilidade",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um usuário tem um documento listado no OneDrive, mas configurado como apenas online. Sem conexão à internet e sem cópia local previamente baixada, qual situação é mais provável?",
      "options": [
        "O documento estará sempre totalmente disponível para edição offline.",
        "O usuário poderá depender da rede para obter o conteúdo do arquivo.",
        "O documento é automaticamente convertido em atalho físico permanente.",
        "O arquivo torna-se cópia de segurança offline mesmo sem download."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: item apenas online pode não ter conteúdo local e exigir conexão.",
        "Correta: o conteúdo remoto precisa estar acessível ou ter sido baixado para uso offline.",
        "Incorreta: o status online não transforma o arquivo em atalho permanente de backup.",
        "Incorreta: sem cópia baixada não há arquivo offline assegurado."
      ],
      "explanation": "Arquivos sob demanda podem ser visíveis localmente sem ocupar espaço de arquivo completo. O recurso Arquivos Sob Demanda pode listar um documento na pasta sem manter seu conteúdo completo em disco. Para edição sem rede, ele precisa estar baixado e acessível localmente antes da desconexão.",
      "concept": "Nuvem armazena dados em infraestrutura remota; sincronização replica alterações entre locais; um arquivo disponível offline tem cópia local acessível sem rede, dependendo da configuração.",
      "trap": "Marcar o distrator “O documento estará sempre totalmente disponível para edição offline.” sem perceber o erro: item apenas online pode não ter conteúdo local e exigir conexão.",
      "examTip": "Em questões de nuvem, procure a condição “offline”, o status de sincronização e as permissões; essas palavras mudam a resposta.",
      "newExample": "Uma pessoa marca relatório importante para permanecer no dispositivo antes de viajar sem rede.",
      "challenge": "Quais verificações devem ser feitas antes de depender do uso offline?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-05-004-02",
    "optionComments": [
      "Incorreta. Um item somente online pode apresentar nome e metadados sem manter os bytes necessários à edição; disponibilidade offline não é garantida.",
      "Correta. Arquivos Sob Demanda podem listar itens remotos no Explorador, mas o conteúdo precisa ser baixado antes de ser usado sem conexão.",
      "Incorreta. O estado somente online é um atributo de disponibilidade gerenciado pelo serviço, não a conversão automática em atalho físico permanente.",
      "Incorreta. Sem baixar o conteúdo, o item não constitui uma cópia offline completa nem demonstra que exista um backup independente recuperável."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-05-004-03",
      "moduleId": "INF-05",
      "subtopicId": "INF-05-004",
      "topic": "Nuvem: armazenamento, sincronização e disponibilidade",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue: I. Sincronização pode propagar alterações de edição e exclusão. II. Arquivos apenas online são sempre utilizáveis sem internet. III. Backup independente pode preservar versões não afetadas pela sincronização.",
      "options": [
        "V – V – F",
        "V – F – V",
        "F – V – V",
        "V – F – F"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II não é verdade e III descreve benefício de cópias independentes.",
        "Correta: I e III são verdadeiras e II falha sem conteúdo local disponível.",
        "Incorreta: I é verdadeira, pois sincronização replica mudanças.",
        "Incorreta: III também é verdadeira na política de backup indicada."
      ],
      "explanation": "Sincronização facilita acesso, mas não garante isolamento contra alterações indevidas nem uso offline. I é verdadeira porque a sincronização propaga alterações; III é verdadeira porque backup separado pode manter uma versão anterior. II ignora que o item somente online depende de acesso para baixar conteúdo ainda ausente do dispositivo.",
      "concept": "Nuvem armazena dados em infraestrutura remota; sincronização replica alterações entre locais; um arquivo disponível offline tem cópia local acessível sem rede, dependendo da configuração.",
      "trap": "Marcar o distrator “V – V – F” sem perceber o erro: iI não é verdade e III descreve benefício de cópias independentes.",
      "examTip": "Em questões de nuvem, procure a condição “offline”, o status de sincronização e as permissões; essas palavras mudam a resposta.",
      "newExample": "Uma equipe recupera uma versão anterior de arquivo após modificação errada sincronizada.",
      "challenge": "Por que o recurso de versões ainda precisa de política de retenção?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-05-004-03",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II é falsa porque um item exclusivamente online depende de rede; III é verdadeira pela independência da cópia.",
      "Correta. I e III são verdadeiras: alterações podem ser replicadas e um backup separado pode conservar versões; II ignora a necessidade de download.",
      "Incorreta. I não é falsa, pois a sincronização pode replicar exclusões; II tampouco é verdadeira quando o conteúdo está somente online.",
      "Incorreta. I e a falsidade de II estão corretas, porém III também é verdadeira: uma cópia independente pode escapar das alterações sincronizadas."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-05-004-04",
      "moduleId": "INF-05",
      "subtopicId": "INF-05-004",
      "topic": "Nuvem: armazenamento, sincronização e disponibilidade",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Na utilização de arquivos sincronizados em nuvem, todas as afirmações podem ser corretas, EXCETO:",
      "options": [
        "Um arquivo listado pode ainda não estar integralmente baixado.",
        "O estado offline depende de conteúdo local disponível.",
        "Conflitos de edição podem exigir reconciliação conforme serviço.",
        "Sincronizar é sinônimo obrigatório de backup independente e imune a exclusões."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada: arquivos sob demanda podem representar itens remotos na listagem local.",
        "Adequada: uso offline requer disponibilidade de dados no dispositivo.",
        "Adequada: alterações concorrentes podem causar conflitos e versões divergentes.",
        "Correta para EXCETO: sincronização propaga mudanças e não garante cópias protegidas de exclusões."
      ],
      "explanation": "Cópia independente com recuperação verificada é diferente da mera replicação de estado corrente. O estado somente online pode exigir rede, e conflitos de sincronização dependem do serviço. Equiparar sincronização a backup independente é incorreto, pois exclusões e alterações erradas podem ser propagadas a todas as cópias sincronizadas.",
      "concept": "Nuvem armazena dados em infraestrutura remota; sincronização replica alterações entre locais; um arquivo disponível offline tem cópia local acessível sem rede, dependendo da configuração.",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Um arquivo listado pode ainda não estar integralmente baixado.",
      "examTip": "Em questões de nuvem, procure a condição “offline”, o status de sincronização e as permissões; essas palavras mudam a resposta. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Dois computadores sincronizam uma pasta, mas mantêm backup independente para preservar arquivos apagados acidentalmente.",
      "challenge": "Qual característica transforma uma cópia em opção confiável de recuperação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-05-004-04",
    "optionComments": [
      "Incorreta. A representação do arquivo na pasta sincronizada pode existir antes do download de seu conteúdo, conforme o estado de disponibilidade.",
      "Incorreta. Para uso offline é necessário que os dados estejam disponíveis localmente, não apenas que o nome apareça no gerenciador de arquivos.",
      "Incorreta. Edições concorrentes podem gerar versões divergentes cuja resolução depende dos recursos e das regras do serviço de sincronização utilizado.",
      "Correta. É a exceção: sincronização replica estados e pode propagar exclusões, enquanto backup independente busca preservar versões recuperáveis separadamente."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-05-005-03",
      "moduleId": "INF-05",
      "subtopicId": "INF-05-005",
      "topic": "Compartilhamento: links, permissões e colaboração segura",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Avalie: I. Link “qualquer pessoa com o link” pode ampliar a audiência do arquivo. II. Permissão de editor é idêntica à de visualizador quanto à alteração do conteúdo. III. Revisar permissões após mudança de equipe é medida de segurança. Estão corretas:",
      "options": [
        "Apenas I e III",
        "Apenas I e II",
        "Apenas II e III",
        "I, II e III"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: acesso por link amplo pode expor dados e permissões precisam ser revisadas; II é falsa.",
        "Incorreta: editor e visualizador não são equivalentes nas capacidades de alteração.",
        "Incorreta: II é falsa e a exposição de link amplo também é relevante.",
        "Incorreta: II invalida a alternativa que considera todas verdadeiras."
      ],
      "explanation": "Permissões distintas produzem capacidades distintas; gestão periódica de acesso reduz riscos. Um link acessível por qualquer pessoa que o possua pode ampliar a audiência; revisar privilégios após mudanças da equipe reduz exposições. Editor e visualizador não têm autorização idêntica, tornando a segunda proposição falsa.",
      "concept": "Compartilhar concede acesso a terceiros conforme identidade, escopo e nível de permissão; link público e convite nominal não oferecem necessariamente a mesma proteção.",
      "trap": "Marcar o distrator “Apenas I e II” sem perceber o erro: editor e visualizador não são equivalentes nas capacidades de alteração.",
      "examTip": "Identifique o destinatário, o dado e a ação permitida; o princípio do menor privilégio costuma definir a opção mais adequada.",
      "newExample": "Um setor retira o acesso de estagiário que concluiu atividades sem apagar os documentos institucionais.",
      "challenge": "Qual efeito de compartilhar link com privilégios maiores do que o necessário?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-05-005-03",
    "optionComments": [
      "Correta. I e III são verdadeiras: links amplos podem aumentar o público e revisões revogam acessos obsoletos; edição e visualização diferem.",
      "Incorreta. II é falsa porque permissão de edição normalmente autoriza modificações que a permissão de simples visualização não concede.",
      "Incorreta. III é válida, mas I também; II confunde dois níveis de autorização com capacidades distintas sobre o conteúdo compartilhado.",
      "Incorreta. A proposição II impede considerar todas verdadeiras, pois visualizar um documento não concede automaticamente a capacidade de modificá-lo."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-18-001-04",
      "moduleId": "INF-18",
      "subtopicId": "INF-18-001",
      "topic": "Confidencialidade, integridade e disponibilidade",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São associações técnicas adequadas entre propriedade de segurança e evento, EXCETO:",
      "options": [
        "Disponibilidade — acesso não autorizado a cadastro que permanece operacional.",
        "Disponibilidade — interrupção de acesso ao sistema durante atendimento.",
        "Confidencialidade — exposição de lista pessoal a pessoa não autorizada.",
        "Integridade — mudança acidental de valor em documento de controle."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: O fato descrito é divulgação indevida; operação normal não demonstra perda de disponibilidade.",
        "Incorreta: Serviço fora do ar impede acesso quando necessário.",
        "Incorreta: Exposição inadequada ameaça sigilo e controle de divulgação.",
        "Incorreta: Mudança indevida compromete fidelidade do registro."
      ],
      "explanation": "Não se deve classificar o acesso indevido como perda de disponibilidade apenas porque há risco de segurança. Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
      "concept": "Confidencialidade limita a divulgação indevida; integridade preserva correção e completude; disponibilidade permite acesso quando necessário.",
      "trap": "Evite o erro conceitual: Serviço fora do ar impede acesso quando necessário.",
      "examTip": "Distingua evento e consequência: divulgação indevida = confidencialidade; alteração não autorizada = integridade; serviço fora do ar = disponibilidade.",
      "newExample": "Um cadastro institucional estava acessível a usuários legítimos, mas uma permissão errada deixou terceiros consultarem seu conteúdo. A disponibilidade continuou normal; o risco principal era de confidencialidade.",
      "challenge": "Ao receber relatório de acesso indevido a registros, como você justificaria que a existência de sessões ativas não prova uma falha de disponibilidade?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-18-001-04",
    "optionComments": [
      "Correta. É a exceção: acesso indevido compromete confidencialidade; se o cadastro continua acessível aos autorizados, não caracteriza necessariamente indisponibilidade.",
      "Incorreta. A interrupção do serviço impede o acesso quando necessário, atingindo diretamente a propriedade de disponibilidade dos recursos informacionais.",
      "Incorreta. Expor informações pessoais a quem não tem autorização viola confidencialidade, ainda que o cadastro permaneça íntegro e acessível.",
      "Incorreta. A alteração acidental de um valor compromete a exatidão do registro e, portanto, sua integridade, mesmo sem intenção maliciosa."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-18-002-02",
      "moduleId": "INF-18",
      "subtopicId": "INF-18-002",
      "topic": "Autenticação, autorização e princípio do menor privilégio",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Complete: a verificação de quem entrou no sistema corresponde à ______; a avaliação do direito de aprovar um processo corresponde à ______.",
      "options": [
        "autenticação; autorização.",
        "autorização; autenticação.",
        "auditoria; backup.",
        "cópia de segurança; criptografia."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Identificar usuário e conceder operações são funções separadas.",
        "Incorreta: Troca conceitos: autorização verifica o que pode fazer, não quem entrou.",
        "Incorreta: Auditoria registra acontecimentos e backup recupera dados, não define acesso.",
        "Incorreta: São medidas de proteção de dados, não substituem identidade e permissão."
      ],
      "explanation": "A autenticação antecede, em geral, a verificação das permissões de operação. Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
      "concept": "Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
      "trap": "Evite o erro conceitual: Troca conceitos: autorização verifica o que pode fazer, não quem entrou.",
      "examTip": "Em prova, “quem é?” indica autenticação; “o que pode fazer?” indica autorização; “o que foi feito?” aponta auditoria.",
      "newExample": "No sistema de diárias, a credencial individual identifica quem iniciou a sessão; uma regra distinta decide quem pode homologar solicitações. O registro de auditoria informa quem efetivamente aprovou.",
      "challenge": "Um gestor quer descobrir se houve acesso a relatório restrito. Diferencie o papel do registro de auditoria e o da autorização para ler o arquivo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-18-002-02",
    "optionComments": [
      "Correta. Autenticação verifica a identidade apresentada; autorização avalia se essa identidade possui permissão para aprovar o processo específico.",
      "Incorreta. A ordem está invertida: saber quem entrou é autenticar, enquanto decidir o que essa pessoa pode executar é autorizar.",
      "Incorreta. Auditoria registra eventos para análise posterior, enquanto backup mantém cópias recuperáveis; nenhum substitui os controles de identidade e permissão.",
      "Incorreta. Cópias preservam dados e criptografia protege informação conforme as chaves usadas, mas não são os conceitos de identidade e direito solicitado."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-18-002-03",
      "moduleId": "INF-18",
      "subtopicId": "INF-18-002",
      "topic": "Autenticação, autorização e princípio do menor privilégio",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Avalie três afirmações sobre permissões e controle: I. Um usuário autenticado ainda pode ter acesso negado a determinada função. II. Uma trilha de auditoria registra eventos conforme configuração do sistema. III. O menor privilégio recomenda conceder toda permissão disponível para evitar chamados. Qual combinação é correta?",
      "options": [
        "Apenas I e II.",
        "I, II e III.",
        "Apenas I.",
        "Apenas II."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Identidade, permissão e registro têm papéis complementares.",
        "Incorreta: A combinação inclui ou exclui indevidamente a assertiva III: A regra recomenda apenas direitos necessários à tarefa.",
        "Incorreta: A combinação inclui ou exclui indevidamente a assertiva II: Auditoria apoia rastreabilidade das ações.",
        "Incorreta: A combinação inclui ou exclui indevidamente a assertiva I: Autorização pode limitar operações por perfil."
      ],
      "explanation": "Identidade, permissão e registro têm papéis complementares. Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
      "concept": "Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
      "trap": "Evite o erro conceitual: A combinação inclui ou exclui indevidamente a assertiva III: A regra recomenda apenas direitos necessários à tarefa.",
      "examTip": "Em prova, “quem é?” indica autenticação; “o que pode fazer?” indica autorização; “o que foi feito?” aponta auditoria.",
      "newExample": "Uma técnica mudou de setor e manteve leitura sobre o histórico necessário, mas perdeu permissão para editar os cadastros antigos. Esse recorte ilustra o menor privilégio.",
      "challenge": "Ao revisar perfis de estagiários, como você equilibraria tarefas cotidianas, autorização para excluir registros e necessidade de rastrear alterações?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-18-002-03",
    "optionComments": [
      "Correta. I e II são verdadeiras: identidade não garante permissão e registros dependem da configuração; III contraria o menor privilégio.",
      "Incorreta. III é falsa porque o menor privilégio limita permissões às necessárias para a função, em vez de conceder todas por conveniência.",
      "Incorreta. I é verdadeira, porém II também: trilhas podem registrar operações, identidades e horários segundo os eventos habilitados para auditoria.",
      "Incorreta. II é verdadeira, mas I também: uma identidade autenticada pode receber acesso negado se não possuir a autorização exigida."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-18-002-04",
      "moduleId": "INF-18",
      "subtopicId": "INF-18-002",
      "topic": "Autenticação, autorização e princípio do menor privilégio",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Um órgão revisa as permissões de contas após mudança de setor. Todas as condutas seguintes respeitam o princípio do menor privilégio, EXCETO:",
      "options": [
        "Retirar a permissão de editar cadastros do setor antigo.",
        "Manter leitura apenas das informações necessárias à nova função.",
        "Atribuir permissão de administrador a todos os usuários por conveniência.",
        "Registrar aprovações sensíveis conforme regras de auditoria."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A mudança de função pode exigir revogação de direito antigo.",
        "Incorreta: Acesso proporcional atende à necessidade institucional.",
        "Correta: Poderes amplos indiscriminados violam a restrição por necessidade.",
        "Incorreta: O registro auxilia rastreabilidade, sem autorizar permissões amplas."
      ],
      "explanation": "Permissões administrativas generalizadas não se justificam por facilidade de atendimento. Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
      "concept": "Autenticação verifica identidade; autorização define ações permitidas; auditoria registra eventos para responsabilização e análise.",
      "trap": "Evite o erro conceitual: A mudança de função pode exigir revogação de direito antigo.",
      "examTip": "Em prova, “quem é?” indica autenticação; “o que pode fazer?” indica autorização; “o que foi feito?” aponta auditoria.",
      "newExample": "A equipe de compras desativou a permissão de aprovação de uma conta transferida e manteve somente as consultas justificadas. Conceder perfil de administrador a todos não seria uma medida equivalente.",
      "challenge": "Um aplicativo oferece somente perfis de leitor e administrador; os usuários precisam apenas cadastrar solicitações. Que risco existe em liberar administração por conveniência?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-18-002-04",
    "optionComments": [
      "Incorreta. Revogar direitos do setor anterior reduz privilégios que deixaram de ser necessários após a mudança das atribuições funcionais.",
      "Incorreta. Restringir leitura às informações necessárias permite realizar o trabalho atual sem ampliar indevidamente o acesso a dados de outros setores.",
      "Correta. É a exceção: privilégios administrativos indiscriminados aumentam a superfície de risco e excedem os direitos necessários às funções comuns.",
      "Incorreta. Registrar aprovações sensíveis favorece responsabilização e revisão dos acessos, complementando a limitação das permissões conforme as regras institucionais."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-18-003-04",
      "moduleId": "INF-18",
      "subtopicId": "INF-18-003",
      "topic": "Senhas, gerenciadores e autenticação multifator",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São recomendações adequadas para proteger credenciais institucionais, EXCETO:",
      "options": [
        "Conceder código temporário a quem afirma ser da TI para provar confiança.",
        "Confirmar solicitações inesperadas de autenticação por canal oficial.",
        "Utilizar gerenciador aprovado pela organização quando permitido.",
        "Usar combinações exclusivas para contas diferentes."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Códigos de autenticação pertencem ao fluxo da conta e não devem ser entregues a solicitantes.",
        "Incorreta: A conferência reduz risco de manipulação por mensagem.",
        "Incorreta: Um gerenciador confiável pode auxiliar a manter senhas fortes e distintas.",
        "Incorreta: Evita que um vazamento exponha outras contas reutilizadas."
      ],
      "explanation": "Compartilhar código temporário é diferente de autenticar-se no serviço legítimo. Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
      "concept": "Uma senha exclusiva reduz o reaproveitamento de credenciais; MFA combina fatores distintos, como conhecimento e posse.",
      "trap": "Evite o erro conceitual: A conferência reduz risco de manipulação por mensagem.",
      "examTip": "MFA exige categorias de fator distintas; duas informações memorizadas são do mesmo grupo e não caracterizam, por si só, autenticação multifator.",
      "newExample": "Ao trocar a senha de acesso institucional, o setor seguiu a política de senhas e não pediu códigos temporários dos funcionários. A validação é feita no canal legítimo.",
      "challenge": "Alguém com crachá institucional solicita, pessoalmente, seu código de verificação de conta. O crachá comprova autorização para receber esse código? Justifique.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-18-003-04",
    "optionComments": [
      "Correta. É a exceção: códigos temporários são credenciais de autenticação e não devem ser entregues a terceiros que aleguem representar a TI.",
      "Incorreta. Verificar pedidos inesperados por canal oficial independente ajuda a distinguir uma solicitação legítima de tentativa de apropriação de credenciais.",
      "Incorreta. Um gerenciador autorizado permite criar e armazenar credenciais distintas com controles adequados, respeitando a política de segurança da organização.",
      "Incorreta. Senhas exclusivas reduzem o impacto do vazamento de uma conta sobre outras contas que poderiam usar a mesma credencial."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-18-004-02",
      "moduleId": "INF-18",
      "subtopicId": "INF-18-004",
      "topic": "Atualizações, cópias de segurança e proteção de dados",
      "type": "classica",
      "difficulty": "media",
      "stem": "A equipe possui cópia de uma planilha, mas não sabe se ela pode ser restaurada. Que medida verifica a utilidade do backup?",
      "options": [
        "Considerar suficiente a existência de ícone de nuvem verde.",
        "Desligar atualizações para impedir qualquer alteração futura.",
        "Renomear o arquivo da cópia para .backup sem abri-lo.",
        "Realizar teste controlado de restauração conforme o plano institucional."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Indicador de sincronização não assegura cópia histórica recuperável.",
        "Incorreta: Suspender correções aumenta exposição e não testa cópias.",
        "Incorreta: Mudar a extensão não demonstra integridade nem recuperabilidade.",
        "Correta: O teste observa se os dados podem ser efetivamente recuperados."
      ],
      "explanation": "Uma cópia só cumpre sua função se os dados necessários forem recuperáveis quando exigidos. Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
      "concept": "Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
      "trap": "Evite o erro conceitual: Indicador de sincronização não assegura cópia histórica recuperável.",
      "examTip": "Compare objetivos: atualizar reduz falhas conhecidas; backup permite recuperar; restauração testada confirma a utilidade efetiva da cópia.",
      "newExample": "Uma unidade realizou uma restauração de teste em ambiente controlado, confirmou a integridade da planilha recuperada e registrou o tempo necessário. A mera existência do arquivo de cópia não bastava.",
      "challenge": "O backup do setor terminou com mensagem de sucesso, mas nunca foi restaurado. Que evidências adicionais sustentariam a confiança na recuperação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-18-004-02",
    "optionComments": [
      "Incorreta. Um indicador de sincronização não comprova que exista uma cópia independente, íntegra e recuperável da planilha em caso de perda.",
      "Incorreta. Desativar atualizações não verifica os dados copiados e pode expor os sistemas a vulnerabilidades conhecidas que correções tratariam.",
      "Incorreta. Renomear a extensão apenas altera o nome do arquivo; não demonstra que seu conteúdo esteja íntegro ou possa ser recuperado.",
      "Correta. Um teste controlado de restauração permite verificar leitura, completude e adequação dos dados recuperados sem colocar a origem em risco."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-18-004-04",
      "moduleId": "INF-18",
      "subtopicId": "INF-18-004",
      "topic": "Atualizações, cópias de segurança e proteção de dados",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Uma unidade organiza sua rotina de proteção de dados. As práticas a seguir contribuem para a segurança, EXCETO:",
      "options": [
        "Limitar quem acessa e altera as cópias de segurança.",
        "Planejar a periodicidade das cópias segundo a frequência das mudanças.",
        "Desativar correções de segurança por possuir backup atualizado.",
        "Testar periodicamente a restauração de arquivos relevantes."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Restringir acesso também protege os arquivos de recuperação.",
        "Incorreta: A periodicidade deve acompanhar o risco e a necessidade operacional.",
        "Correta: Backup não corrige vulnerabilidades e não substitui atualização.",
        "Incorreta: Teste ajuda a comprovar que os arquivos podem voltar a ser usados."
      ],
      "explanation": "Possuir cópia não dispensa correções nem outros controles preventivos. Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
      "concept": "Atualizações tratam falhas conhecidas; backup preserva cópias recuperáveis; testes de restauração demonstram se a recuperação funciona.",
      "trap": "Evite o erro conceitual: Restringir acesso também protege os arquivos de recuperação.",
      "examTip": "Compare objetivos: atualizar reduz falhas conhecidas; backup permite recuperar; restauração testada confirma a utilidade efetiva da cópia.",
      "newExample": "Mesmo dispondo de backup diário, a biblioteca não adiou indefinidamente as correções de segurança aprovadas. Cópias recuperáveis não substituem prevenção.",
      "challenge": "Uma chefia diz que atualizar estações é desnecessário porque haverá restauração em caso de incidente. Que diferença de finalidade você apontaria?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-18-004-04",
    "optionComments": [
      "Incorreta. Restringir quem acessa e modifica backups reduz a possibilidade de exposição, alteração indevida ou eliminação das cópias destinadas à recuperação.",
      "Incorreta. A frequência de cópia deve considerar a taxa de mudança dos dados e a quantidade de trabalho que seria tolerável perder.",
      "Correta. É a exceção: backup apoia recuperação após incidentes, mas não corrige vulnerabilidades; atualizações e demais controles preventivos continuam necessários.",
      "Incorreta. Testes periódicos permitem identificar cópias corrompidas, dependências ausentes e problemas de recuperação antes que ocorra uma indisponibilidade real."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-18-005-04",
      "moduleId": "INF-18",
      "subtopicId": "INF-18-005",
      "topic": "Privacidade e proteção de informações institucionais",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Uma equipe prepara um comunicado público com prazos de atendimento. Todas as escolhas são compatíveis com divulgação responsável, EXCETO:",
      "options": [
        "Informar as datas e os canais úteis ao público.",
        "Conferir autorização e orientação institucional antes de publicar.",
        "Suprimir telefone pessoal sem relação com o aviso.",
        "Publicar toda a base de cidadãos cadastrados por ser órgão público."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Informações necessárias atendem à finalidade do comunicado.",
        "Incorreta: O fluxo formal ajuda a equilibrar transparência e proteção.",
        "Incorreta: Suprimir telefone pessoal não relacionado aos prazos evita divulgar um dado desnecessário; por isso, é uma medida adequada, e não a exceção pedida.",
        "Correta: A natureza pública da instituição não autoriza divulgação irrestrita de dados pessoais."
      ],
      "explanation": "Transparência de atos não equivale à divulgação irrestrita de cadastros pessoais. Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
      "concept": "Dados pessoais referem-se a pessoa natural identificada ou identificável; sua proteção exige finalidade, necessidade e controles de acesso.",
      "trap": "Evite o erro conceitual: Informações necessárias atendem à finalidade do comunicado.",
      "examTip": "Em prova, cuidado: dado de pessoa identificável é dado pessoal; proteção e transparência devem ser conciliadas conforme finalidade e regras legais.",
      "newExample": "A coordenação publicou horários e locais de atendimento, mas não expôs um arquivo completo com telefones e endereços dos cadastrados. A divulgação foi limitada ao objetivo anunciado.",
      "challenge": "Um comunicado institucional precisa informar mudanças no calendário. Qual informação deve permanecer fora do aviso se não contribuir para a finalidade?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-18-005-04",
    "optionComments": [
      "Incorreta. Datas e canais de atendimento relevantes atendem à finalidade informativa do comunicado sem exigir exposição de cadastros pessoais completos.",
      "Incorreta. Conferir autorização e orientações institucionais ajuda a garantir publicação dentro das competências, finalidades e regras de divulgação do órgão.",
      "Incorreta. Retirar telefone pessoal irrelevante atende ao princípio da necessidade, reduzindo o tratamento de dados que não contribuem para o aviso.",
      "Correta. É a exceção: a natureza pública do órgão não autoriza divulgação indiscriminada de cadastros; a LGPD exige finalidade e necessidade."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT106_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut106(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-106 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-106 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-106 contém IDs órfãos');return result;}
