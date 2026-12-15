// AUT-105: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-INF-03-003-04",
      "moduleId": "INF-03",
      "subtopicId": "INF-03-003",
      "topic": "Configurações, contas de usuário e acessibilidade",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "No gerenciamento de uma estação Windows 11, todas as afirmações são razoáveis, EXCETO:",
      "options": [
        "Uma política institucional pode limitar o acesso a determinadas configurações.",
        "A opção sair da sessão tem efeito distinto de bloquear a sessão.",
        "Recursos como Narrador e Lupa podem apoiar acessibilidade.",
        "Autenticação de usuário elimina a necessidade de verificar permissões de arquivos."
      ],
      "answer": 3,
      "optionComments": [
        "Verdadeira: configurações podem ser administradas centralmente pela organização.",
        "Verdadeira: bloquear preserva a sessão, enquanto sair a encerra para a conta.",
        "Verdadeira: Narrador e Lupa são recursos de acessibilidade.",
        "Correta para EXCETO: acesso a arquivos pode continuar restrito por permissões específicas."
      ],
      "explanation": "Autenticar identifica quem utiliza o sistema; autorizar define o que pode fazer. A senha identifica o usuário, mas a autorização é determinada pelas permissões e políticas aplicáveis. Uma pessoa autenticada ainda pode não ter direito de abrir dados restritos de outra unidade administrativa.",
      "concept": "O aplicativo Configurações centraliza preferências; contas determinam identidade e permissões; recursos de acessibilidade facilitam o uso sem exigir privilégios administrativos para todas as ações.",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Uma política institucional pode limitar o acesso a determinadas configurações.",
      "examTip": "Observe se o enunciado descreve uma preferência pessoal, uma permissão do sistema ou uma política institucional. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Uma pessoa com senha válida não consegue abrir um diretório de RH sem a devida autorização.",
      "challenge": "Que princípio determina conceder apenas as permissões necessárias a cada função?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-03-003-04",
    "optionComments": [
      "Incorreta. Políticas administrativas podem restringir configurações conforme permissões, finalidade do equipamento e diretrizes de segurança da organização.",
      "Incorreta. Bloquear mantém a sessão aberta sob proteção de acesso; sair encerra a sessão e pode fechar aplicativos em execução.",
      "Incorreta. Narrador disponibiliza leitura de tela e Lupa amplia regiões da interface, apoiando usuários com diferentes necessidades de acessibilidade.",
      "Correta. É a exceção: autenticar comprova a identidade, mas permissões de arquivos continuam determinando quais operações essa identidade pode realizar."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-03-004-04",
      "moduleId": "INF-03",
      "subtopicId": "INF-03-004",
      "topic": "Instalação, aplicativos, processos e Gerenciador de Tarefas",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre o Gerenciador de Tarefas no Windows 11, todas as afirmações são corretas, EXCETO:",
      "options": [
        "É possível observar o consumo de CPU de processos em execução.",
        "Aplicativos podem utilizar vários processos diferentes.",
        "Encerrar uma tarefa pode causar perda de trabalho ainda não salvo.",
        "Encerrar um processo libera automaticamente o espaço ocupado pela instalação do programa."
      ],
      "answer": 3,
      "optionComments": [
        "Verdadeira: exibe informações de CPU conforme atividade e permissões.",
        "Verdadeira: navegadores e outros apps podem dividir tarefas em múltiplos processos.",
        "Verdadeira: finalizar interrompe execução e pode perder conteúdo da sessão.",
        "Correta para EXCETO: arquivos de instalação não são apagados apenas porque um processo terminou."
      ],
      "explanation": "Processos consomem recursos em execução; os arquivos instalados permanecem até eventual desinstalação. O Gerenciador de Tarefas monitora recursos e permite encerrar execuções; ele não executa desinstalação ao terminar um processo. Arquivos do aplicativo permanecem até uma operação própria de remoção.",
      "concept": "Instalar disponibiliza um programa; executar cria atividades/processos. O Gerenciador de Tarefas mostra recursos e permite ações de diagnóstico conforme permissões.",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: É possível observar o consumo de CPU de processos em execução.",
      "examTip": "Em questões, diferencie executar, instalar, desinstalar e encerrar. O verbo é decisivo para a resposta. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Um editor é fechado, mas seu pacote permanece instalado ocupando espaço de armazenamento.",
      "challenge": "Que procedimento seria apropriado quando o objetivo é remover um programa do sistema?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-03-004-04",
    "optionComments": [
      "Incorreta. O Gerenciador de Tarefas mostra atividade de processos e uso de recursos como CPU, auxiliando diagnóstico de desempenho.",
      "Incorreta. Um aplicativo pode utilizar processos separados para tarefas distintas, por exemplo componentes de interface e serviços auxiliares.",
      "Incorreta. Encerrar uma tarefa interrompe sua execução e pode descartar alterações em memória que ainda não foram gravadas.",
      "Correta. É a exceção: encerrar um processo libera recursos de execução, mas não remove os arquivos instalados nem equivale a desinstalar."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-03-005-02",
      "moduleId": "INF-03",
      "subtopicId": "INF-03-005",
      "topic": "Atualizações, notificações e recursos de segurança do Windows 11",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe 1. Windows Update; 2. Microsoft Defender Antivirus; 3. firewall a A. aplicação de regras para tráfego de rede; B. correções e atualizações do sistema; C. detecção de ameaças por mecanismo antimalware.",
      "options": [
        "1-B, 2-C, 3-A",
        "1-C, 2-B, 3-A",
        "1-B, 2-A, 3-C",
        "1-A, 2-C, 3-B"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Update cuida de atualizações, Defender de ameaças e firewall de comunicações de rede.",
        "Incorreta: Microsoft Defender não substitui a atualização do sistema.",
        "Incorreta: Defender e firewall têm escopos distintos e foram invertidos.",
        "Incorreta: Windows Update não é o próprio conjunto de regras do firewall."
      ],
      "explanation": "Atualização, antimalware e firewall atendem riscos diferentes e se complementam. Windows Update distribui atualizações, o Defender Antivirus procura ameaças e o firewall aplica regras ao tráfego. São controles complementares: nenhum deles, isoladamente, elimina todos os riscos de segurança.",
      "concept": "Windows Update distribui correções e melhorias; notificações comunicam eventos; mecanismos de proteção podem incluir Microsoft Defender, firewall e contas protegidas.",
      "trap": "Marcar o distrator “1-C, 2-B, 3-A” sem perceber o erro: microsoft Defender não substitui a atualização do sistema.",
      "examTip": "Em provas de Windows, separe propósito de atualização, antivírus, firewall e mecanismo de aviso; evite respostas absolutas.",
      "newExample": "Uma unidade instala correções, verifica arquivos suspeitos e mantém regras de rede restritas.",
      "challenge": "Que risco permanece se a equipe clicar em um link fraudulento sem verificar o destinatário?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-03-005-02",
    "optionComments": [
      "Correta. Windows Update distribui correções, Defender Antivirus atua contra ameaças por análise antimalware e firewall controla conexões conforme regras.",
      "Incorreta. Windows Update não é o mecanismo antimalware principal; a alternativa troca sua função com a do Defender Antivirus.",
      "Incorreta. Defender Antivirus identifica ameaças, enquanto o firewall aplica regras de tráfego; a alternativa inverte as duas funções.",
      "Incorreta. O firewall controla tráfego de rede, não distribui atualizações do sistema; Windows Update não substitui suas regras."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-03-005-03",
      "moduleId": "INF-03",
      "subtopicId": "INF-03-005",
      "topic": "Atualizações, notificações e recursos de segurança do Windows 11",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "No Windows 11: I. Uma atualização pode exigir reinicialização dependendo da alteração. II. Notificação de segurança é prova conclusiva de que backup foi feito. III. Um firewall pode controlar tráfego conforme regras configuradas. Quais estão corretas?",
      "options": [
        "Apenas II e III",
        "Apenas I e II",
        "Apenas I e III",
        "Todas"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é falsa, pois aviso não comprova execução e integridade de backup.",
        "Incorreta: II é falsa, ainda que atualizações possam exigir reinício.",
        "Correta: I descreve atualizações, III trata de regras de tráfego, e II não demonstra backup.",
        "Incorreta: II impede considerar todas as afirmações verdadeiras."
      ],
      "explanation": "Atualização, notificação e mecanismo de backup são funções distintas; firewall trabalha com regras de tráfego. A atualização pode requerer reinício, e um firewall pode aplicar regras a conexões; isso sustenta I e III. A proposição II erra porque notificação de proteção não demonstra a existência ou recuperabilidade de cópias de backup.",
      "concept": "Windows Update distribui correções e melhorias; notificações comunicam eventos; mecanismos de proteção podem incluir Microsoft Defender, firewall e contas protegidas.",
      "trap": "Marcar o distrator “Apenas II e III” sem perceber o erro: iI é falsa, pois aviso não comprova execução e integridade de backup.",
      "examTip": "Em provas de Windows, separe propósito de atualização, antivírus, firewall e mecanismo de aviso; evite respostas absolutas.",
      "newExample": "Um alerta recomenda reiniciar para concluir correção, mas os arquivos continuam sem cópia externa.",
      "challenge": "Que evidência comprovaria a existência de backup recuperável, além do alerta?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-03-005-03",
    "optionComments": [
      "Incorreta. II é falsa: uma notificação de segurança não comprova que cópias recuperáveis existem; I também deveria ser incluída.",
      "Incorreta. I é verdadeira, porém II não comprova backup e III descreve corretamente o funcionamento do firewall por regras.",
      "Correta. I e III são verdadeiras; II confunde alerta de segurança com evidência de backup concluído e recuperável.",
      "Incorreta. A proposição II invalida a seleção de todas, pois a confirmação de backup exige evidências próprias da rotina de cópia."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-03-005-04",
      "moduleId": "INF-03",
      "subtopicId": "INF-03-005",
      "topic": "Atualizações, notificações e recursos de segurança do Windows 11",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Uma rotina prudente de atualização e segurança do Windows inclui os procedimentos abaixo, EXCETO:",
      "options": [
        "Salvar documentos antes de reinício planejado.",
        "Verificar se a proteção antimalware está ativa conforme política.",
        "Observar orientações da TI para horários de atualização.",
        "Desativar permanentemente todas as proteções porque o sistema recebeu atualizações."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada: salvar reduz perda de modificações durante reinício.",
        "Adequada: conferir proteção ajuda a manter defesa prevista.",
        "Adequada: setor de TI pode coordenar implantação para minimizar impacto.",
        "Correta para EXCETO: atualização não torna desnecessárias as outras camadas de proteção."
      ],
      "explanation": "A atualização integra defesa em profundidade e não justifica desabilitar antivírus ou firewall. Salvar o trabalho, manter controles conforme a política e respeitar a TI são cuidados compatíveis com atualização. Desligar todas as proteções de forma permanente amplia riscos e não decorre do sucesso do Windows Update.",
      "concept": "Windows Update distribui correções e melhorias; notificações comunicam eventos; mecanismos de proteção podem incluir Microsoft Defender, firewall e contas protegidas.",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Salvar documentos antes de reinício planejado.",
      "examTip": "Em provas de Windows, separe propósito de atualização, antivírus, firewall e mecanismo de aviso; evite respostas absolutas. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Uma atualização é instalada sem alterar as políticas de proteção que já eram necessárias ao laboratório.",
      "challenge": "Por que defender em camadas é melhor do que confiar em uma única ferramenta?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-03-005-04",
    "optionComments": [
      "Incorreta. Salvar documentos antes do reinício reduz a possibilidade de perder alterações ainda não gravadas durante o fechamento de aplicativos.",
      "Incorreta. Verificar a proteção antimalware conforme a política institucional ajuda a manter as camadas de defesa após a atualização.",
      "Incorreta. Planejar atualizações conforme orientações da TI reduz interrupções inesperadas e permite administrar riscos de compatibilidade e manutenção.",
      "Correta. É a exceção: instalar atualizações corrige vulnerabilidades conhecidas, mas não elimina ameaças nem justifica desligar permanentemente as proteções."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-04-001-02",
      "moduleId": "INF-04",
      "subtopicId": "INF-04-001",
      "topic": "Explorador de Arquivos: navegação, caminhos e pastas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Para abrir o Explorador de Arquivos no Windows 11 usando um atalho de sistema, qual combinação é apropriada?",
      "options": [
        "Win+E",
        "Ctrl+P",
        "Alt+F4",
        "Win+L"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Win+E abre o Explorador de Arquivos sem encerrar outras janelas.",
        "Incorreta: Ctrl+P normalmente aciona impressão no aplicativo atual.",
        "Incorreta: Alt+F4 costuma fechar a janela ativa ou acionar encerramento em contextos específicos.",
        "Incorreta: Win+L bloqueia a sessão em vez de abrir pastas."
      ],
      "explanation": "Win+E é o atalho do Windows para abrir o Explorador de Arquivos. Win+E abre o Explorador de Arquivos. Ctrl+P é associado à impressão em vários aplicativos, Alt+F4 fecha a janela ativa e Win+L bloqueia a sessão; são ações distintas e não substituem o atalho perguntado.",
      "concept": "O Explorador permite localizar arquivos e pastas; um caminho expressa a localização dentro de uma unidade e da hierarquia de diretórios.",
      "trap": "Marcar o distrator “Ctrl+P” sem perceber o erro: ctrl+P normalmente aciona impressão no aplicativo atual.",
      "examTip": "A banca pode fornecer caminho textual; leia os separadores e identifique pasta, subpasta, nome e extensão.",
      "newExample": "Um usuário abre o Explorador com Win+E para anexar um PDF ao processo eletrônico.",
      "challenge": "Qual é a diferença entre abrir o Explorador e abrir diretamente um arquivo PDF?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-04-001-02",
    "optionComments": [
      "Correta. Win+E abre o Explorador de Arquivos, permitindo acessar unidades, pastas e documentos diretamente a partir do sistema.",
      "Incorreta. Ctrl+P costuma abrir comandos de impressão no aplicativo ativo, e não inicia o Explorador de Arquivos.",
      "Incorreta. Alt+F4 normalmente encerra a janela ativa ou apresenta uma ação de encerramento, não abre o gerenciador de arquivos.",
      "Incorreta. Win+L bloqueia o acesso à sessão atual; é um atalho de segurança e não de navegação por arquivos."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-04-001-03",
      "moduleId": "INF-04",
      "subtopicId": "INF-04-001",
      "topic": "Explorador de Arquivos: navegação, caminhos e pastas",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere a navegação: I. Uma unidade mapeada pode apontar para um local remoto. II. Mostrar pasta em Acesso Rápido necessariamente duplica os arquivos fisicamente. III. Um caminho absoluto identifica um local a partir de referência definida. Estão corretas:",
      "options": [
        "Apenas I e III",
        "Apenas I e II",
        "Apenas II e III",
        "Todas"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I e III são verdadeiras; Acesso Rápido pode apenas referenciar destinos.",
        "Incorreta: II confunde referência de navegação com cópia física.",
        "Incorreta: II é falsa, e unidades mapeadas podem ser remotas.",
        "Incorreta: II impede considerar as três afirmativas corretas."
      ],
      "explanation": "Letra de unidade pode representar recurso de rede; itens recentes não são necessariamente duplicações. Uma unidade mapeada pode indicar um compartilhamento remoto, e um caminho absoluto especifica a localização a partir de uma raiz. O Acesso Rápido organiza referências para navegação; não cria automaticamente uma segunda cópia física dos documentos.",
      "concept": "O Explorador permite localizar arquivos e pastas; um caminho expressa a localização dentro de uma unidade e da hierarquia de diretórios.",
      "trap": "Marcar o distrator “Apenas I e II” sem perceber o erro: iI confunde referência de navegação com cópia física.",
      "examTip": "A banca pode fornecer caminho textual; leia os separadores e identifique pasta, subpasta, nome e extensão.",
      "newExample": "Um atalho de rede mostra pasta institucional na navegação sem armazenar os documentos duas vezes.",
      "challenge": "Qual evidência distinguiria uma cópia real de um simples apontamento no Explorador?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-04-001-03",
    "optionComments": [
      "Correta. I e III são verdadeiras: uma unidade mapeada pode referenciar compartilhamento remoto e o caminho absoluto parte de uma raiz definida.",
      "Incorreta. II é falsa: fixar ou mostrar uma pasta no Acesso Rápido cria referência de navegação, sem duplicar seus arquivos.",
      "Incorreta. II permanece falsa e I é verdadeira, pois uma letra de unidade pode representar um recurso de rede mapeado.",
      "Incorreta. Nem todas são verdadeiras: a apresentação de uma pasta no Acesso Rápido não implica criação física de outra cópia."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-04-002-03",
      "moduleId": "INF-04",
      "subtopicId": "INF-04-002",
      "topic": "Criar, renomear, selecionar, copiar, mover e excluir",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Avalie: I. F2 pode renomear o item selecionado no Explorador. II. Selecionar vários itens com Ctrl costuma permitir escolha não contígua. III. Ctrl+X seguido de Ctrl+V é sempre sinônimo de cópia que mantém todos os originais.",
      "options": [
        "V – V – F",
        "V – F – V",
        "F – V – V",
        "V – V – V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: F2 renomeia, Ctrl seleciona itens separados e recortar/colar tende a mover.",
        "Incorreta: Ctrl permite seleção de itens não contíguos nas listagens usuais.",
        "Incorreta: F2 é atalho de renomear e III não descreve a movimentação.",
        "Incorreta: recortar não assegura conservar a origem como cópia."
      ],
      "explanation": "O atalho F2 e as teclas de seleção são distintos das operações de copiar e recortar. F2 normalmente inicia renomeação, e Ctrl auxilia a seleção descontínua. Recortar com Ctrl+X e colar com Ctrl+V tem propósito de movimentação, não a simples duplicação de um arquivo na origem.",
      "concept": "Copiar preserva a origem; mover altera a localização lógica; renomear muda o nome; excluir pode encaminhar à Lixeira conforme contexto.",
      "trap": "Marcar o distrator “V – F – V” sem perceber o erro: ctrl permite seleção de itens não contíguos nas listagens usuais.",
      "examTip": "Dê atenção à sequência de comandos e ao destino; em provas contextualizadas, origem e destino determinam o efeito.",
      "newExample": "A responsável seleciona dois PDFs não adjacentes e renomeia um arquivo individual com F2.",
      "challenge": "Qual é o risco de não verificar a pasta de destino antes de colar?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-04-002-03",
    "optionComments": [
      "Correta. F2 renomeia o item selecionado e Ctrl permite seleção descontínua; recortar e colar normalmente movimenta o item, portanto III é falsa.",
      "Incorreta. II é verdadeira porque Ctrl permite escolher itens separados; III é falsa porque recortar não equivale a copiar.",
      "Incorreta. I é verdadeira pelo atalho F2; III é falsa, já que o recorte seguido de colagem normalmente transfere o item.",
      "Incorreta. III não é verdadeira: recortar e colar tem finalidade de mover, ao contrário de copiar e manter o original."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-04-003-02",
      "moduleId": "INF-04",
      "subtopicId": "INF-04-003",
      "topic": "Extensões, formatos, propriedades e associações de arquivos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um usuário recebeu `comprovante.pdf.exe` por e-mail. Qual interpretação mais adequada para o nome do anexo no Windows?",
      "options": [
        "É necessariamente PDF porque contém “.pdf” no meio.",
        "Não há indicação de tipo porque possui dois pontos.",
        "A extensão final .exe sugere executável e exige cautela especial.",
        "Basta mudar a extensão para .pdf para eliminar qualquer risco."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: a extensão final importa para associação; “.pdf” no meio pode ser enganoso.",
        "Incorreta: o nome contém extensão identificável após o último ponto.",
        "Correta: .exe pode indicar programa executável, não PDF seguro.",
        "Incorreta: renomear não remove códigos potencialmente perigosos nem converte o arquivo."
      ],
      "explanation": "Extensões duplas podem disfarçar executáveis; a extensão final é importante, sem constituir garantia de segurança. Em comprovante.pdf.exe, o último sufixo sugere um executável no Windows; uma sequência anterior com .pdf não transforma o conteúdo em PDF. Ícone e extensão são pistas, não provas de autenticidade.",
      "concept": "A extensão ajuda a identificar o formato e o aplicativo associado, mas não prova, por si só, que o conteúdo ou a origem do arquivo sejam legítimos.",
      "trap": "Marcar o distrator “É necessariamente PDF porque contém “.pdf” no meio.” sem perceber o erro: a extensão final importa para associação; “.pdf” no meio pode ser enganoso.",
      "examTip": "Questões sobre extensões exigem distinguir estrutura real, associação de programa e alteração cosmética do nome.",
      "newExample": "Um setor mantém as extensões de arquivos visíveis para identificar anexos com nomes enganosos.",
      "challenge": "Por que o ícone de um arquivo não é prova conclusiva de legitimidade?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-04-003-02",
    "optionComments": [
      "Incorreta. O trecho intermediário .pdf pode servir de disfarce; o último sufixo é .exe e não comprova formato PDF.",
      "Incorreta. O nome possui pontos e extensão final identificável, e não a ausência de indicação alegada pela alternativa.",
      "Correta. A extensão final .exe é associada a executáveis no Windows; não abra o anexo sem verificar origem e segurança.",
      "Incorreta. Renomear a extensão não transforma os bytes nem neutraliza possível código executável; a origem precisa ser verificada."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-04-003-03",
      "moduleId": "INF-04",
      "subtopicId": "INF-04-003",
      "topic": "Extensões, formatos, propriedades e associações de arquivos",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise: I. A extensão participa da associação com aplicativo padrão. II. Um ícone de documento garante que o conteúdo foi examinado e é seguro. III. Um arquivo pode ser aberto por mais de um programa compatível. Estão corretas:",
      "options": [
        "Apenas II e III",
        "Apenas I e III",
        "Apenas I e II",
        "Todas"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II é falsa porque o ícone pode depender de associação e não atesta segurança.",
        "Correta: extensão participa da associação e múltiplos programas podem suportar o mesmo formato.",
        "Incorreta: II continua falsa e III também pode ser verdadeira.",
        "Incorreta: II não é fundamento de segurança de conteúdo."
      ],
      "explanation": "Formato, extensão, associação e legitimidade do conteúdo são dimensões diferentes. A extensão influencia associações de abertura, e diferentes programas podem aceitar o mesmo formato; I e III são verdadeiras. Um ícone familiar pode ser escolhido ou falsificado, portanto não assegura análise do conteúdo nem segurança.",
      "concept": "A extensão ajuda a identificar o formato e o aplicativo associado, mas não prova, por si só, que o conteúdo ou a origem do arquivo sejam legítimos.",
      "trap": "Marcar o distrator “Apenas II e III” sem perceber o erro: iI é falsa porque o ícone pode depender de associação e não atesta segurança.",
      "examTip": "Questões sobre extensões exigem distinguir estrutura real, associação de programa e alteração cosmética do nome.",
      "newExample": "Uma planilha .xlsx pode abrir em programas compatíveis, sem que seu ícone prove autenticidade.",
      "challenge": "Qual teste é necessário para verificar formato real em vez de apenas olhar o nome?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-04-003-03",
    "optionComments": [
      "Incorreta. II é falsa: ícones podem ser manipulados ou escolhidos por associação, enquanto I também é verdadeira.",
      "Correta. I e III são verdadeiras: extensões influenciam associações e formatos podem ter vários programas compatíveis; ícone não garante segurança.",
      "Incorreta. II não é verdadeira, e III também deve ser incluída porque aplicativos diferentes podem interpretar um mesmo formato.",
      "Incorreta. A aparência do ícone não comprova a segurança ou inspeção do conteúdo, invalidando a proposição II e a seleção total."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-04-004-03",
      "moduleId": "INF-04",
      "subtopicId": "INF-04-004",
      "topic": "Pesquisa, classificação, visualização e organização",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Julgue: I. Resultados de pesquisa podem depender da pasta de origem e das permissões. II. Filtrar por extensão exclui automaticamente os itens não correspondentes. III. Busca por conteúdo em todo tipo de arquivo é garantida mesmo sem indexação ou suporte ao formato. Estão corretas:",
      "options": [
        "Apenas I",
        "Apenas II",
        "Apenas I e III",
        "I, II e III"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: só I é defensável; escopo e permissões afetam pesquisa, sem garantir busca em todo formato.",
        "Incorreta: filtro não executa exclusão física dos outros itens.",
        "Incorreta: III generaliza capacidade de busca que depende de indexação e formato.",
        "Incorreta: II e III são falsas e invalidam a opção ampla."
      ],
      "explanation": "Localização, indexação e permissões condicionam busca; filtro não remove itens não exibidos. A busca pode variar pelo local consultado, por permissões, indexação e capacidade de ler o formato. Filtrar não exclui os arquivos ocultados; pesquisar conteúdo não é universalmente garantido para imagens ou formatos não suportados.",
      "concept": "Pesquisa localiza itens conforme critérios e permissões; ordenação reorganiza a apresentação; filtragem restringe os itens exibidos.",
      "trap": "Marcar o distrator “Apenas II” sem perceber o erro: filtro não executa exclusão física dos outros itens.",
      "examTip": "Observe exatamente se o comando altera a visualização ou o conteúdo persistente dos arquivos.",
      "newExample": "Um usuário procura palavra interna de um PDF digitalizado por imagem, sem OCR, e não encontra o trecho.",
      "challenge": "Que diferença há entre pesquisar nome de arquivo e pesquisar seu conteúdo textual?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-04-004-03",
    "optionComments": [
      "Correta. I é verdadeira: escopo, permissões e indexação podem influenciar resultados. II e III são falsas: filtros não apagam arquivos e nem todo formato é pesquisável.",
      "Incorreta. II confunde ocultar resultados não correspondentes com excluir os arquivos; o filtro modifica a visualização, não o armazenamento.",
      "Incorreta. III é falsa porque a pesquisa de conteúdo depende do formato, suporte e configuração; não é garantida universalmente.",
      "Incorreta. II e III são falsas: filtro não elimina arquivos e a pesquisa de conteúdo pode depender da indexação e do suporte ao formato."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-04-004-04",
      "moduleId": "INF-04",
      "subtopicId": "INF-04-004",
      "topic": "Pesquisa, classificação, visualização e organização",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Em uma auditoria documental, as ações abaixo não precisam alterar o conteúdo dos arquivos, EXCETO:",
      "options": [
        "Ordenar a pasta por tamanho.",
        "Filtrar a lista para mostrar somente PDFs.",
        "Alterar o modo de exibição para detalhes.",
        "Abrir e sobrescrever uma planilha com novos valores de dados."
      ],
      "answer": 3,
      "optionComments": [
        "Adequada: ordenar modifica posição visual dos itens.",
        "Adequada: filtro esconde temporariamente itens fora do critério.",
        "Adequada: visualização em detalhes muda colunas e exibição.",
        "Correta para EXCETO: salvar novos valores sobrescreve dados e altera o conteúdo da planilha."
      ],
      "explanation": "Operações de apresentação são distintas da edição e gravação efetiva do arquivo. Ordenar, filtrar e escolher a visualização são operações de interface. Abrir, alterar células e sobrescrever uma planilha modifica os dados persistidos, caracterizando a exceção solicitada.",
      "concept": "Pesquisa localiza itens conforme critérios e permissões; ordenação reorganiza a apresentação; filtragem restringe os itens exibidos.",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Ordenar a pasta por tamanho.",
      "examTip": "Observe exatamente se o comando altera a visualização ou o conteúdo persistente dos arquivos. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Uma unidade reorganiza visualmente arquivos por data sem modificar seus conteúdos.",
      "challenge": "Como distinguir mudança de metadado ou conteúdo de mudança apenas na interface?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-04-004-04",
    "optionComments": [
      "Incorreta. Ordenar por tamanho apenas reorganiza a sequência de apresentação dos itens, sem exigir gravação no conteúdo de cada arquivo.",
      "Incorreta. Filtrar PDFs limita quais itens aparecem na lista, mas os documentos não correspondentes permanecem armazenados na pasta.",
      "Incorreta. O modo detalhes muda a apresentação dos metadados, como nome e tamanho, sem precisar reescrever o conteúdo dos documentos.",
      "Correta. É a exceção: gravar novos valores e sobrescrever a planilha modifica os dados persistidos, diferentemente das operações de visualização."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-04-005-02",
      "moduleId": "INF-04",
      "subtopicId": "INF-04-005",
      "topic": "Lixeira, atalhos, compactação e restauração de arquivos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um usuário apaga somente o atalho de um relatório na área de trabalho. Em situação usual, qual é o efeito sobre o arquivo de destino?",
      "options": [
        "O arquivo original é automaticamente destruído.",
        "O aplicativo associado ao documento é desinstalado.",
        "A referência é removida, mas o original pode permanecer no local de destino.",
        "Todos os atalhos do mesmo programa são removidos."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: excluir atalho não realiza exclusão necessária do alvo.",
        "Incorreta: a remoção de atalho não é o desinstalador do programa.",
        "Correta: o atalho é referência, e o objeto original em geral permanece disponível.",
        "Incorreta: o efeito não deve ser generalizado a outros atalhos."
      ],
      "explanation": "Atalhos são referências: apagar a referência não é o mesmo que excluir o alvo. Um atalho é uma referência que aponta para arquivo, pasta ou aplicativo. Excluir somente esse apontamento não desinstala um programa nem determina a exclusão do alvo situado em outra pasta.",
      "concept": "A Lixeira pode permitir restaurar certos itens excluídos; atalhos apontam para alvos; arquivos compactados agrupam conteúdos e podem reduzir tamanho.",
      "trap": "Marcar o distrator “O arquivo original é automaticamente destruído.” sem perceber o erro: excluir atalho não realiza exclusão necessária do alvo.",
      "examTip": "Quando o enunciado disser Lixeira, verifique dispositivo e método de exclusão; ao dizer atalho, separe referência do alvo.",
      "newExample": "Um atalho para a pasta Atas é removido da área de trabalho, mas o diretório continua no servidor.",
      "challenge": "Como um usuário pode reencontrar a pasta original após apagar o atalho?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-04-005-02",
    "optionComments": [
      "Incorreta. Apagar apenas um atalho remove a referência, não necessariamente o arquivo que está armazenado no caminho de destino.",
      "Incorreta. Excluir o atalho de um documento não executa o desinstalador nem remove os arquivos do aplicativo associado.",
      "Correta. Um atalho aponta para um destino; removê-lo elimina esse acesso rápido, enquanto o relatório original pode permanecer intacto.",
      "Incorreta. Outros atalhos são referências independentes; remover um deles não obriga o Windows a excluir os demais atalhos existentes."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-04-005-04",
      "moduleId": "INF-04",
      "subtopicId": "INF-04-005",
      "topic": "Lixeira, atalhos, compactação e restauração de arquivos",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe 1. Lixeira; 2. atalho; 3. ZIP a A. contêiner de agrupamento/compressão; B. recuperação de certos itens excluídos; C. referência a arquivo ou programa.",
      "options": [
        "1-A, 2-B, 3-C",
        "1-B, 2-C, 3-A",
        "1-C, 2-B, 3-A",
        "1-B, 2-A, 3-C"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Lixeira não é formato de arquivo compactado.",
        "Correta: Lixeira guarda itens elegíveis, atalho aponta para alvo e ZIP agrupa conteúdos.",
        "Incorreta: Lixeira não atua como referência simbólica típica de atalho.",
        "Incorreta: atalho não compacta automaticamente os documentos do destino."
      ],
      "explanation": "Cada recurso tem propósito distinto na organização e recuperação de arquivos. A Lixeira guarda certos itens eliminados para possível restauração, o atalho aponta para um destino e ZIP organiza/comprime um conjunto. Uma recuperação confiável de desastre ainda depende de cópias independentes, não desses dois últimos recursos.",
      "concept": "A Lixeira pode permitir restaurar certos itens excluídos; atalhos apontam para alvos; arquivos compactados agrupam conteúdos e podem reduzir tamanho.",
      "trap": "Marcar o distrator “1-A, 2-B, 3-C” sem perceber o erro: lixeira não é formato de arquivo compactado.",
      "examTip": "Quando o enunciado disser Lixeira, verifique dispositivo e método de exclusão; ao dizer atalho, separe referência do alvo.",
      "newExample": "O departamento cria um ZIP de anexos para enviar pacote, mantendo um atalho à pasta de origem.",
      "challenge": "Qual desses recursos ajuda a recuperar exclusão local e em quais condições isso pode falhar?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-04-005-04",
    "optionComments": [
      "Incorreta. A Lixeira permite recuperar certos itens excluídos e o atalho é uma referência; os primeiros dois vínculos estão trocados.",
      "Correta. Lixeira corresponde à recuperação de certos itens, atalho à referência de destino e ZIP ao contêiner de arquivos agrupados ou comprimidos.",
      "Incorreta. Lixeira não é referência para programa e atalho não é área de recuperação de itens; apenas ZIP está associado corretamente.",
      "Incorreta. O primeiro vínculo é válido, mas atalho referencia um destino e ZIP agrupa arquivos; as duas últimas funções foram invertidas."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-05-001-03",
      "moduleId": "INF-05",
      "subtopicId": "INF-05-001",
      "topic": "Armazenamento local, removível e virtual",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Avalie: I. Uma unidade de rede pode parecer unidade local na interface. II. Uma pasta compartilhada significa necessariamente backup independente do conteúdo. III. Dispositivos removíveis podem exigir políticas específicas de uso e proteção. Estão corretas:",
      "options": [
        "Apenas I e III",
        "Apenas I e II",
        "Apenas II e III",
        "Todas"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: mapeamento de rede é possível e mídias removíveis exigem controle; II confunde compartilhamento com backup.",
        "Incorreta: II é falsa, pois vários acessos podem apontar para o mesmo exemplar do arquivo.",
        "Incorreta: II confunde compartilhamento com backup independente, além de ignorar que I é verdadeira.",
        "Incorreta: II impede considerar todas as opções como verdadeiras."
      ],
      "explanation": "Acesso coletivo ao mesmo arquivo não cria automaticamente exemplares independentes recuperáveis. Unidade de rede mapeada pode parecer local, e mídias removíveis merecem controles próprios de proteção: I e III são verdadeiras. A II falha porque compartilhamento não gera automaticamente uma cópia independente ou recuperável.",
      "concept": "Dados podem residir em dispositivo local, mídia externa, unidade compartilhada ou serviço remoto; cada meio combina vantagens e riscos próprios.",
      "trap": "Marcar o distrator “Apenas I e II” sem perceber o erro: iI é falsa, pois vários acessos podem apontar para o mesmo exemplar do arquivo.",
      "examTip": "Quando a questão falar em local, rede ou nuvem, diferencie onde o dado está, como é acessado e qual proteção existe.",
      "newExample": "Dois computadores editam o mesmo documento do servidor; uma falha única no servidor pode afetar os dois.",
      "challenge": "Como diferenciar redundância de acesso e backup verdadeiramente independente?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-05-001-03",
    "optionComments": [
      "Correta. I e III são verdadeiras: mapeamento apresenta recursos remotos como unidades e mídias removíveis podem exigir controles; compartilhamento não garante backup.",
      "Incorreta. II é falsa, pois vários usuários acessando o mesmo arquivo não significa que exista outra cópia recuperável e independente.",
      "Incorreta. II confunde disponibilização coletiva com backup; I também é verdadeira porque o mapeamento integra recursos remotos à interface.",
      "Incorreta. A proposição II invalida a seleção total: compartilhamento e estratégia de cópias independentes têm finalidades e garantias diferentes."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT105_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut105(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-105 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-105 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-105 contém IDs órfãos');return result;}
