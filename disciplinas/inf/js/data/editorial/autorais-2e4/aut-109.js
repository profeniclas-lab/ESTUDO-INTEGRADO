// AUT-109: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-INF-14-001-04",
      "moduleId": "INF-14",
      "subtopicId": "INF-14-001",
      "topic": "Endereços de e-mail, mensagens e cabeçalhos",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São cuidados adequados ao responder e encaminhar mensagens administrativas, EXCETO:",
      "options": [
        "Identificar o processo no assunto sempre que isso for necessário e permitido.",
        "Tomar o nome visual do remetente como prova suficiente de autenticidade.",
        "Revisar os destinatários antes de utilizar Responder a todos.",
        "Verificar se o anexo pode ser enviado a todos os novos destinatários."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Referências claras ajudam a organizar a comunicação.",
        "Correta: O nome exibido pode ser configurado ou falsificado; não autentica a solicitação.",
        "Incorreta: Responder a todos pode incluir pessoas que não precisam da informação.",
        "Incorreta: Encaminhar mensagem pode expor anexos, logo é preciso conferir autorização."
      ],
      "explanation": "A exceção é usar nome visível como autenticação suficiente do remetente. Um e-mail tem remetente e destinatários, cabeçalhos, assunto, corpo e eventuais anexos; remetente exibido não prova autenticidade.",
      "concept": "Um e-mail tem remetente e destinatários, cabeçalhos, assunto, corpo e eventuais anexos; remetente exibido não prova autenticidade.",
      "trap": "Atenção à armadilha: Referências claras ajudam a organizar a comunicação.",
      "examTip": "Em prova, diferencie a finalidade de Responder, Responder a todos e Encaminhar, e não confunda nome visível do remetente com autenticação técnica.",
      "newExample": "Antes de encaminhar o parecer de um processo, a assistente confere o endereço completo da pessoa que pediu a informação, revê os integrantes da mensagem e retira um documento confidencial que não pode circular.",
      "challenge": "Um e-mail com nome conhecido solicita a retransmissão integral de uma conversa interna. Quais verificações devem anteceder o envio e por que o nome exibido não é suficiente?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-14-001-04",
    "optionComments": [
      "Incorreta. Identificar o processo no assunto quando autorizado facilita organizar a comunicação e localizar mensagens relacionadas sem expor informações desnecessárias.",
      "Correta. É a exceção: nome de exibição pode ser falsificado; autenticidade exige avaliar endereço, contexto e confirmação independente quando necessário.",
      "Incorreta. Revisar destinatários antes de responder a todos evita enviar informações a participantes que não necessitam receber a nova comunicação.",
      "Incorreta. Verificar autorização dos novos destinatários para o anexo reduz risco de divulgação indevida ao encaminhar documentos institucionais."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-14-003-02",
      "moduleId": "INF-14",
      "subtopicId": "INF-14-003",
      "topic": "Anexos, links e formatos de arquivos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um setor atualiza diariamente a mesma planilha e precisa que revisores autorizados consultem a versão corrente. Qual opção atende melhor à finalidade?",
      "options": [
        "Compartilhar link restrito à planilha, conferindo permissões de visualização ou edição.",
        "Enviar PDF como anexo uma única vez e supor que ele acompanhará mudanças.",
        "Enviar link público irrestrito porque se trata de documento editável.",
        "Renomear o arquivo para .zip e dispensar revisão de acesso."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: O link dá acesso ao mesmo recurso atualizado, sujeito a permissões.",
        "Incorreta: O PDF anexado é uma cópia estática daquela versão.",
        "Incorreta: A edição não justifica divulgação indiscriminada de dados.",
        "Incorreta: A extensão não controla permissões nem garante integridade."
      ],
      "explanation": "Link controlado pode manter acesso à mesma fonte de dados sem multiplicar cópias desatualizadas. Anexo transporta uma cópia/arquivo na mensagem; link aponta para recurso externo e depende de permissões e disponibilidade.",
      "concept": "Anexo transporta uma cópia/arquivo na mensagem; link aponta para recurso externo e depende de permissões e disponibilidade.",
      "trap": "Atenção à armadilha: O PDF anexado é uma cópia estática daquela versão.",
      "examTip": "Questões de anexos e links costumam trocar “cópia” por “mesmo objeto na nuvem”; observe se há atualização sincronizada, limite de tamanho e controle de permissões.",
      "newExample": "O almoxarifado mantém uma única planilha de estoque no Drive, compartilhada com leitura para a chefia. Quando os saldos são atualizados, a chefia consulta o mesmo arquivo pelo link autorizado.",
      "challenge": "Uma equipe precisa consultar a versão vigente de um inventário, mas não editar seus valores. Qual modalidade de entrega você adotaria e como verificaria o nível de acesso concedido?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-14-003-02",
    "optionComments": [
      "Correta. Um link restrito aponta para a planilha corrente e as permissões determinam quem pode consultá-la ou editá-la conforme a necessidade.",
      "Incorreta. Um PDF anexado representa o conteúdo exportado naquele momento e não acompanha automaticamente futuras edições da planilha original.",
      "Incorreta. Publicar link irrestrito amplia a audiência sem necessidade; a natureza editável do documento não justifica abandonar o controle de acesso.",
      "Incorreta. Renomear para ZIP não cria compartilhamento controlado nem assegura atualização dos dados ou autorização dos usuários que receberão o arquivo."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-14-003-04",
      "moduleId": "INF-14",
      "subtopicId": "INF-14-003",
      "topic": "Anexos, links e formatos de arquivos",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Ao enviar arquivos digitais a uma comissão, os cuidados abaixo são adequados, EXCETO:",
      "options": [
        "Confirmar formato, integridade e versão do documento antes do envio.",
        "Verificar o público autorizado para receber os dados.",
        "Distinguir link compartilhado de cópia enviada por anexo.",
        "Presumir que arquivo compactado está livre de riscos apenas por terminar em .zip."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: A conferência evita distribuição de arquivo incompleto ou antigo.",
        "Incorreta: A permissão precisa corresponder à finalidade do compartilhamento.",
        "Incorreta: Links e anexos têm atualização e controle de acesso distintos.",
        "Correta: Compactação não autentica o conteúdo nem substitui verificações de segurança."
      ],
      "explanation": "É incorreto associar compactação ZIP a garantia de segurança. Anexo transporta uma cópia/arquivo na mensagem; link aponta para recurso externo e depende de permissões e disponibilidade.",
      "concept": "Anexo transporta uma cópia/arquivo na mensagem; link aponta para recurso externo e depende de permissões e disponibilidade.",
      "trap": "Atenção à armadilha: A conferência evita distribuição de arquivo incompleto ou antigo.",
      "examTip": "Questões de anexos e links costumam trocar “cópia” por “mesmo objeto na nuvem”; observe se há atualização sincronizada, limite de tamanho e controle de permissões.",
      "newExample": "Um arquivo ZIP com propostas é enviado à comissão. O responsável verifica procedência, autorização de recebimento e política de segurança, sem presumir que a compressão torna o conteúdo inofensivo.",
      "challenge": "Um colega considera seguro qualquer arquivo compactado recebido de fora. Que critérios você usaria para avaliar o envio sem executar nem abrir conteúdos suspeitos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-14-003-04",
    "optionComments": [
      "Incorreta. Conferir formato, integridade e versão reduz o risco de distribuir arquivo corrompido, incompatível ou diferente daquele aprovado pela comissão.",
      "Incorreta. Verificar destinatários autorizados é necessário para evitar que dados institucionais sejam acessados fora do público e da finalidade estabelecidos.",
      "Incorreta. Anexo transmite uma cópia do arquivo naquele momento; link referencia um recurso cuja disponibilidade e permissões podem variar posteriormente.",
      "Correta. É a exceção: ZIP é um formato de empacotamento ou compactação e pode conter arquivos perigosos; extensão não comprova segurança."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-14-005-02",
      "moduleId": "INF-14",
      "subtopicId": "INF-14-005",
      "topic": "Golpes por e-mail e boas práticas institucionais",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um e-mail pede senha de sistema administrativo em dez minutos por link desconhecido. Que conduta é adequada?",
      "options": [
        "Encaminhar o link a todos para que cada um tente abrir o formulário.",
        "Enviar o código de autenticação multifator por resposta ao e-mail.",
        "Não fornecer credenciais; confirmar a solicitação por canal institucional conhecido e registrar a suspeita.",
        "Digitar a senha apenas porque o site apresenta cadeado HTTPS."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Isso aumenta a exposição e não verifica procedência.",
        "Incorreta: Códigos de MFA não devem ser compartilhados com remetentes.",
        "Correta: A verificação independente evita agir sob pressão de uma mensagem potencialmente fraudulenta.",
        "Incorreta: HTTPS não confirma a legitimidade da solicitação."
      ],
      "explanation": "Uma solicitação suspeita deve ser validada fora da mensagem e sem fornecimento de credenciais. Phishing busca induzir ações indevidas; aparência, urgência e nome exibido não autenticam uma solicitação.",
      "concept": "Phishing busca induzir ações indevidas; aparência, urgência e nome exibido não autenticam uma solicitação.",
      "trap": "Atenção à armadilha: Isso aumenta a exposição e não verifica procedência.",
      "examTip": "Cuidado com associação indevida entre HTTPS e autenticidade: conexão protegida não torna legítimo qualquer formulário que solicite dados.",
      "newExample": "Um e-mail anuncia bloqueio imediato da conta funcional e pede senha em um endereço externo. A servidora interrompe a ação, acessa o serviço pelo endereço já conhecido e comunica a tentativa à equipe responsável.",
      "challenge": "Um colega recebeu ameaça de suspensão da conta caso não responda em cinco minutos. Como orientá-lo a confirmar a autenticidade sem fornecer informações ao remetente?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-14-005-02",
    "optionComments": [
      "Incorreta. Distribuir o link suspeito amplia a exposição de outros usuários e não confirma a legitimidade da solicitação de credenciais recebida.",
      "Incorreta. Códigos de autenticação multifator são informações sensíveis; fornecê-los ao remetente pode permitir que terceiros concluam uma autenticação indevida.",
      "Correta. Recusar credenciais, confirmar por canal institucional conhecido e registrar a suspeita limita a exposição e permite que o suporte avalie o incidente.",
      "Incorreta. HTTPS protege a conexão com o domínio acessado, mas não comprova que esse domínio pertença ao sistema institucional legítimo."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-14-005-04",
      "moduleId": "INF-14",
      "subtopicId": "INF-14-005",
      "topic": "Golpes por e-mail e boas práticas institucionais",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São comportamentos compatíveis com prevenção de phishing em órgão público, EXCETO:",
      "options": [
        "Desconfiar de solicitação inesperada de credenciais ou código MFA.",
        "Conferir domínio real do endereço e o contexto do pedido.",
        "Acionar o suporte definido pelo órgão ao suspeitar de fraude.",
        "Abrir link suspeito para fornecer dados de teste e comprovar se o golpe funciona."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Esses pedidos merecem verificação independente.",
        "Incorreta: O domínio e a finalidade são evidências importantes a considerar.",
        "Incorreta: Comunicar pelos canais previstos facilita tratamento seguro.",
        "Correta: Não é necessário interagir com página suspeita; a tentativa pode provocar exposição desnecessária."
      ],
      "explanation": "A exceção é interagir com conteúdo suspeito para “testá-lo” sem necessidade. Phishing busca induzir ações indevidas; aparência, urgência e nome exibido não autenticam uma solicitação.",
      "concept": "Phishing busca induzir ações indevidas; aparência, urgência e nome exibido não autenticam uma solicitação.",
      "trap": "Atenção à armadilha: Esses pedidos merecem verificação independente.",
      "examTip": "Cuidado com associação indevida entre HTTPS e autenticidade: conexão protegida não torna legítimo qualquer formulário que solicite dados.",
      "newExample": "A unidade recebe suposta cobrança com link inesperado. O servidor registra a suspeita e encaminha ao suporte conforme o procedimento institucional, sem enviar dados de teste nem acessar o destino para experimentação.",
      "challenge": "Uma equipe pretende abrir um endereço suspeito apenas para comprovar se é golpe. Qual alternativa segura preserva as evidências necessárias para o setor de segurança?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-14-005-04",
    "optionComments": [
      "Incorreta. Solicitações inesperadas de senha ou MFA podem explorar engenharia social; desconfiar e validar a origem ajuda a proteger credenciais individuais.",
      "Incorreta. Conferir o domínio efetivo e a coerência do pedido permite identificar divergências entre aparência da mensagem e serviço institucional esperado.",
      "Incorreta. Acionar o suporte previsto no procedimento institucional permite análise por equipe autorizada sem exigir que o usuário interaja com conteúdo suspeito.",
      "Correta. É a exceção: fornecer dados de teste em link suspeito cria exposição desnecessária; análise deve seguir os procedimentos técnicos autorizados."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-19-001-04",
      "moduleId": "INF-19",
      "subtopicId": "INF-19-001",
      "topic": "Malware, vírus, worm, trojan e ransomware",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Em uma situação de organização do trabalho administrativo: São afirmações adequadas sobre ameaças digitais, EXCETO:",
      "options": [
        "Ransomware pode afetar o acesso a arquivos e a continuidade de serviços.",
        "Worm pode apresentar propagação automática.",
        "Trojan costuma ser reconhecido pelo disfarce de software aparentemente útil.",
        "Todo malware é obrigatoriamente vírus que precisa de arquivo hospedeiro."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Essa família é associada à indisponibilização e extorsão.",
        "Incorreta: A propagação autônoma diferencia-o de certos vírus tradicionais.",
        "Incorreta: A aparência enganosa é característica do termo.",
        "Correta: Malware é categoria ampla que inclui ameaças sem esse padrão de replicação."
      ],
      "explanation": "Não se deve reduzir todas as categorias de malware ao modelo de vírus tradicional. Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
      "concept": "Malware é categoria ampla; vírus depende de hospedeiro, worm pode se propagar autonomamente, trojan aparenta legitimidade e ransomware afeta acesso aos dados.",
      "trap": "Evite o erro conceitual: Essa família é associada à indisponibilização e extorsão.",
      "examTip": "Vírus, worm, trojan e ransomware não são sinônimos: identifique forma de propagação, aparência e impacto descritos.",
      "newExample": "Uma comissão registrou a indisponibilidade de documentos associada a extorsão sem concluir que o software dependia de arquivo hospedeiro. A descrição evita confundir efeito e modo de propagação.",
      "challenge": "Ao preencher um chamado, que informações diferenciariam ransomware e um vírus tradicional sem depender somente do nome informado pelo usuário?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-19-001-04",
    "optionComments": [
      "Incorreta. Ransomware pode bloquear acesso a dados ou sistemas, afetando disponibilidade e continuidade mesmo quando outros componentes do ambiente permanecem operacionais.",
      "Incorreta. Worm pode se propagar automaticamente entre sistemas, distinguindo-se de vírus que tipicamente depende de um hospedeiro para sua replicação.",
      "Incorreta. Trojan apresenta aparência de software legítimo ou útil para induzir instalação ou execução, sem exigir autorreplicação como característica definidora.",
      "Correta. É a exceção: malware abrange várias categorias, como worms, trojans e ransomware; nem todo código malicioso é um vírus."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-19-002-04",
      "moduleId": "INF-19",
      "subtopicId": "INF-19-002",
      "topic": "Phishing, engenharia social e mensagens suspeitas",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Ao receber um e-mail supostamente institucional com link de cadastro, são condutas preventivas adequadas, EXCETO:",
      "options": [
        "Communicar ao suporte ao suspeitar de tentativa de fraude.",
        "Conferir o endereço real por canal conhecido.",
        "Fornecer senha para evitar bloqueio anunciado na própria mensagem.",
        "Verificar se o pedido corresponde à rotina administrativa."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: O canal oficial pode orientar tratamento seguro da mensagem.",
        "Incorreta: Domínio e procedência precisam ser avaliados de modo independente.",
        "Correta: A pressão por bloqueio não torna legítimo o pedido de credenciais.",
        "Incorreta: O contexto ajuda a detectar solicitações sem fundamento."
      ],
      "explanation": "Urgência declarada por remetente não autoriza divulgar senha fora do processo de autenticação. Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
      "concept": "Engenharia social explora confiança, urgência e autoridade percebida; phishing é uma forma de induzir ações ou entrega de informações por mensagens falsas.",
      "trap": "Evite o erro conceitual: O canal oficial pode orientar tratamento seguro da mensagem.",
      "examTip": "Pressão por urgência, pedido inesperado de senha/código e desvio do procedimento oficial são sinais que exigem confirmação independente.",
      "newExample": "Uma campanha de recadastramento chegou por e-mail inesperado. O departamento checou a existência da campanha no sistema oficial antes de inserir qualquer dado.",
      "challenge": "Um aviso informa que sua conta será bloqueada em cinco minutos se você não fornecer a senha. Qual é o passo seguro para verificar a informação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-19-002-04",
    "optionComments": [
      "Incorreta. Comunicar a suspeita ao suporte permite registrar e avaliar a mensagem conforme o procedimento institucional sem expor credenciais do usuário.",
      "Incorreta. Confirmar a origem por um canal conhecido evita depender apenas do nome exibido ou dos endereços fornecidos pela própria mensagem suspeita.",
      "Correta. É a exceção: urgência e ameaça de bloqueio não autenticam a mensagem; fornecer senha em formulário desconhecido pode comprometer a conta.",
      "Incorreta. Comparar o pedido com o fluxo administrativo habitual ajuda a detectar solicitações inesperadas que exigem confirmação independente antes de qualquer ação."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-19-003-04",
      "moduleId": "INF-19",
      "subtopicId": "INF-19-003",
      "topic": "Antivírus, antimalware e firewall: funções",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São afirmações tecnicamente adequadas sobre a proteção do posto de trabalho, EXCETO:",
      "options": [
        "Atualizações e menor privilégio continuam importantes mesmo com antivírus.",
        "Instalar firewall elimina necessidade de conferir permissões e backups.",
        "Antimalware pode verificar arquivos e comportamentos suspeitos.",
        "Firewall pode negar conexões que violem regras definidas."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Outros controles reduzem exposições que uma única ferramenta não resolve.",
        "Correta: Controle de tráfego não define todos os direitos nem substitui recuperação de dados.",
        "Incorreta: Essas funções integram soluções modernas conforme características do produto.",
        "Incorreta: Regras de comunicação orientam permitir e bloquear tráfego."
      ],
      "explanation": "Firewall não substitui autorização de usuários ou estratégia de cópias recuperáveis. Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
      "concept": "Antimalware identifica e bloqueia comportamentos ou arquivos suspeitos; firewall controla comunicações segundo regras de rede.",
      "trap": "Evite o erro conceitual: Outros controles reduzem exposições que uma única ferramenta não resolve.",
      "examTip": "Pergunta típica: “que ferramenta inspeciona tráfego segundo regras?” é firewall, não backup nem um editor de documentos.",
      "newExample": "Mesmo com uma política de firewall ativa, o departamento manteve controles de acesso, atualizações e backups. A filtragem de tráfego não torna essas ações redundantes.",
      "challenge": "Um novo equipamento recebeu regras de rede, mas todos os usuários possuem acesso de administrador. Que fragilidade continua existindo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-19-003-04",
    "optionComments": [
      "Incorreta. Atualizações corrigem falhas conhecidas e menor privilégio limita efeitos de comprometimento, complementando a detecção e bloqueio realizados pelo antivírus.",
      "Correta. É a exceção: firewall regula comunicações, mas não substitui permissões de usuários nem garante recuperação de dados após incidentes.",
      "Incorreta. Antimalware pode usar assinaturas, análise heurística ou comportamental para identificar arquivos e atividades suspeitas, conforme as capacidades da solução.",
      "Incorreta. Firewall avalia conexões conforme regras configuradas e pode bloquear tráfego que não atende às condições de comunicação autorizadas."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-19-004-04",
      "moduleId": "INF-19",
      "subtopicId": "INF-19-004",
      "topic": "Links, anexos, downloads e permissões suspeitas",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Uma auxiliar recebe um instalador não solicitado. São boas práticas de avaliação do risco, EXCETO:",
      "options": [
        "Evitar abrir links e anexos desconhecidos para testes pessoais.",
        "Consultar o setor de TI para confirmar necessidade e origem.",
        "Executar o instalador desconhecido para ver se é seguro.",
        "Conferir se as permissões solicitadas são necessárias à finalidade."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Teste improvisado pode ampliar exposição do dispositivo.",
        "Incorreta: O suporte institucional verifica autorização e procedência.",
        "Correta: Rodar conteúdo suspeito não é verificação segura de procedência.",
        "Incorreta: Restringir o acesso reduz impactos indevidos."
      ],
      "explanation": "Executar arquivo de origem não confirmada pode causar risco e não deve ser usado como teste. Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
      "concept": "Origem, contexto, endereço real, extensão e permissões solicitadas devem ser avaliados em conjunto antes de abrir ou instalar conteúdo.",
      "trap": "Evite o erro conceitual: Teste improvisado pode ampliar exposição do dispositivo.",
      "examTip": "Identifique a relação entre finalidade e permissão solicitada; URL com cadeado e extensão de arquivo não substituem verificação de procedência.",
      "newExample": "Um instalador não solicitado foi encaminhado ao suporte conforme procedimento da organização, sem execução experimental pelo destinatário. A análise ocorreu em canal apropriado.",
      "challenge": "Um fornecedor envia um link de instalação sem aviso prévio ao setor. Que passos de verificação podem ser adotados sem executar o arquivo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-19-004-04",
    "optionComments": [
      "Incorreta. Evitar interagir com conteúdo desconhecido reduz o risco de executar código malicioso ou expor informações antes da verificação de origem.",
      "Incorreta. Consultar a TI permite confirmar se o instalador é necessário e se foi distribuído pelo canal autorizado pela organização.",
      "Correta. É a exceção: executar software desconhecido pode produzir efeitos antes de qualquer conclusão sobre segurança; encaminhe a suspeita à equipe técnica.",
      "Incorreta. Revisar permissões solicitadas permite verificar se os privilégios são proporcionais à finalidade declarada antes de aceitar a instalação autorizada."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-19-005-02",
      "moduleId": "INF-19",
      "subtopicId": "INF-19-005",
      "topic": "Resposta inicial e comunicação de incidentes",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um sistema apresenta comportamento inesperado e arquivos importantes estão inacessíveis. O que fazer inicialmente?",
      "options": [
        "Registrar o ocorrido e comunicar ao suporte ou equipe de segurança conforme procedimento local.",
        "Apagar histórico e mensagens de alerta para reiniciar as atividades.",
        "Instalar programas desconhecidos para tentar recuperar arquivos por conta própria.",
        "Divulgar imediatamente todos os documentos afetados a um grupo aberto."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Informações de contexto orientam a triagem sem ações improvisadas.",
        "Incorreta: A eliminação de registros pode prejudicar a avaliação do evento.",
        "Incorreta: Executar ferramentas não autorizadas pode agravar o incidente.",
        "Incorreta: Divulgação pode expor informações e não substitui comunicação formal."
      ],
      "explanation": "O usuário final deve comunicar, registrar fatos relevantes e seguir instruções autorizadas. Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
      "concept": "Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
      "trap": "Evite o erro conceitual: A eliminação de registros pode prejudicar a avaliação do evento.",
      "examTip": "Para usuário final: identificar, registrar informações essenciais, comunicar e seguir o plano. Evite respostas improvisadas que alterem evidências.",
      "newExample": "O sistema deixou de abrir relatórios e apareceu uma mensagem incomum. O funcionário comunicou o ocorrido pelo canal previsto, mantendo a descrição factual do que viu.",
      "challenge": "O suporte pergunta quando o problema começou e quais funções foram afetadas. Que informações objetivas você conseguiria relatar sem investigar por conta própria?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-19-005-02",
    "optionComments": [
      "Correta. Registrar sintomas, horário e serviço afetado e comunicar à equipe responsável permite avaliação e contenção conforme o plano de resposta.",
      "Incorreta. Apagar alertas ou histórico pode destruir informações úteis à investigação e não resolve necessariamente a causa da indisponibilidade dos arquivos.",
      "Incorreta. Instalar recuperadores desconhecidos pode agravar a situação ou alterar evidências; intervenções devem seguir orientação da equipe técnica autorizada.",
      "Incorreta. Divulgar documentos afetados em grupo aberto pode criar novo incidente de confidencialidade e não contribui para recuperar os arquivos originais."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-19-005-04",
      "moduleId": "INF-19",
      "subtopicId": "INF-19-005",
      "topic": "Resposta inicial e comunicação de incidentes",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Um servidor percebe comportamento suspeito em sistema público. São atitudes iniciais seguras, EXCETO:",
      "options": [
        "Informar o horário aproximado e o serviço afetado.",
        "Seguir orientação técnica sobre eventuais medidas de contenção.",
        "Distribuir amostras suspeitas para outros setores tentarem abrir.",
        "Comunicar ao canal de segurança previsto pela instituição."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Esses dados ajudam a contextualizar o problema.",
        "Incorreta: A equipe autorizada decide providências proporcionais.",
        "Correta: Isso expõe outros usuários e não é prática adequada de triagem.",
        "Incorreta: O fluxo oficial ajuda a coordenar tratamento do incidente."
      ],
      "explanation": "Encaminhar conteúdo suspeito para testes improvisados amplia o risco coletivo. Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
      "concept": "Diante de incidente suspeito, deve-se seguir o plano institucional, comunicar rapidamente, preservar informações relevantes e evitar improvisações.",
      "trap": "Evite o erro conceitual: Esses dados ajudam a contextualizar o problema.",
      "examTip": "Para usuário final: identificar, registrar informações essenciais, comunicar e seguir o plano. Evite respostas improvisadas que alterem evidências.",
      "newExample": "O setor recebeu aviso de possível incidente e comunicou os profissionais responsáveis sem encaminhar arquivos suspeitos a outros funcionários. Isso limitou a exposição desnecessária.",
      "challenge": "Uma mensagem anormal aparece em vários computadores. Por que distribuir o anexo suspeito aos colegas para teste é contraproducente?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-19-005-04",
    "optionComments": [
      "Incorreta. Informar horário aproximado e serviço afetado fornece contexto para correlacionar eventos e orientar a avaliação técnica inicial do incidente.",
      "Incorreta. Seguir orientação de contenção evita intervenções improvisadas e permite preservar informações relevantes enquanto se limita a propagação do problema.",
      "Correta. É a exceção: distribuir arquivos suspeitos amplia a exposição; análise de amostras cabe a responsáveis autorizados em ambiente apropriado.",
      "Incorreta. Comunicar pelo canal institucional permite acionar o procedimento de resposta e coordenar as ações com os profissionais responsáveis pela segurança."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-25-001-02",
      "moduleId": "INF-25",
      "subtopicId": "INF-25-001",
      "topic": "LibreOffice Writer: edição, estilos e formatos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um relatório do Writer precisa gerar sumário automático a partir dos capítulos. Qual prática ajuda mais?",
      "options": [
        "Salvar o arquivo em extensão ODS.",
        "Aumentar manualmente a fonte de cada capítulo sem usar estilos.",
        "Atribuir estilos de título apropriados aos capítulos.",
        "Converter todo o texto em imagem antes de criar sumário."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: ODS corresponde a planilhas do Calc, não a texto do Writer.",
        "Incorreta: A aparência não define necessariamente a estrutura reconhecida.",
        "Correta: Estilos estruturais podem ser utilizados para reconhecer hierarquia.",
        "Incorreta: Uma imagem não fornece a hierarquia textual de títulos."
      ],
      "explanation": "O sumário automático usa estrutura de títulos, não apenas aparência visual. Writer é editor de texto do LibreOffice; ODT é formato OpenDocument; estilos organizam estrutura, não apenas aparência.",
      "concept": "Writer é editor de texto do LibreOffice; ODT é formato OpenDocument; estilos organizam estrutura, não apenas aparência.",
      "trap": "Armadilha conceitual: ODS corresponde a planilhas do Calc, não a texto do Writer.",
      "examTip": "Writer/ODT = texto editável; estilos podem estruturar títulos; PDF não substitui o documento original para edição.",
      "newExample": "A equipe usa estilos Título 1 e Título 2 para capítulos e seções, permitindo atualizar o sumário após reorganizar o relatório.",
      "challenge": "Explique por que formatar manualmente todos os títulos em negrito não oferece o mesmo resultado de aplicar estilos estruturais.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-25-001-02",
    "optionComments": [
      "Incorreta. ODS é formato de planilhas OpenDocument e não fornece a estrutura de títulos de um relatório textual no LibreOffice Writer.",
      "Incorreta. Aumentar a fonte altera aparência, mas não atribui por si só o nível estrutural que o sumário automático normalmente utiliza.",
      "Correta. Aplicar estilos de títulos aos capítulos fornece níveis estruturais que o Writer pode utilizar para gerar e atualizar o sumário.",
      "Incorreta. Converter texto em imagem remove sua estrutura textual editável e prejudica o reconhecimento automático dos títulos e a acessibilidade do documento."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-25-001-04",
      "moduleId": "INF-25",
      "subtopicId": "INF-25-001",
      "topic": "LibreOffice Writer: edição, estilos e formatos",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre Writer, quais afirmações são tecnicamente adequadas, EXCETO:",
      "options": [
        "É possível produzir saída PDF para consulta.",
        "Todo trecho em negrito recebe obrigatoriamente o estilo Título 1.",
        "Writer dispõe de estilos de parágrafo.",
        "ODT é formato comum de documentos editáveis do Writer."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Exportação gera uma representação para distribuição.",
        "Correta: Negrito é apenas formatação direta e não define automaticamente o estilo.",
        "Incorreta: Estilos podem manter formatação e estrutura consistentes.",
        "Incorreta: Corresponde ao OpenDocument Text. A extensão ODT identifica documento textual editável."
      ],
      "explanation": "Aparência visual e estilo estrutural não são equivalentes. Writer é editor de texto do LibreOffice; ODT é formato OpenDocument; estilos organizam estrutura, não apenas aparência.",
      "concept": "Writer é editor de texto do LibreOffice; ODT é formato OpenDocument; estilos organizam estrutura, não apenas aparência.",
      "trap": "Armadilha conceitual: Exportação gera uma representação para distribuição.",
      "examTip": "Writer/ODT = texto editável; estilos podem estruturar títulos; PDF não substitui o documento original para edição.",
      "newExample": "Uma portaria editada no Writer mantém estilos de títulos identificáveis; o uso de negrito isolado não cria automaticamente um nível de sumário.",
      "challenge": "Por que é incorreto afirmar que todo texto em negrito foi marcado como Título 1? Indique um modo de verificar o estilo aplicado.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-25-001-04",
    "optionComments": [
      "Incorreta. Writer oferece exportação em PDF para distribuição e consulta, mantendo separada a possibilidade de conservar uma versão editável do documento.",
      "Correta. É a exceção: negrito é formatação visual, não atribui automaticamente o estilo de parágrafo Título 1 nem seu nível estrutural.",
      "Incorreta. Estilos de parágrafo permitem padronizar propriedades e estrutura de títulos, corpo do texto e outros elementos ao longo do documento.",
      "Incorreta. ODT é o formato OpenDocument de texto utilizado habitualmente para documentos editáveis no Writer, distinto dos formatos de planilha e apresentação."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-25-003-04",
      "moduleId": "INF-25",
      "subtopicId": "INF-25-003",
      "topic": "Compatibilidade ODF, DOCX, XLSX e PDF",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre salvar ou converter documentos entre suítes, todas as afirmações são adequadas, EXCETO:",
      "options": [
        "Trocar a extensão do nome é suficiente para converter qualquer documento.",
        "Verificar estilos e paginação após abrir DOCX no Writer.",
        "Conferir fórmulas após levar ODS para XLSX.",
        "Manter uma cópia editável além do PDF final quando necessário."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Uma mudança no nome não altera o conteúdo interno do formato.",
        "Incorreta: A importação pode alterar apresentação do documento.",
        "Incorreta: Funções e recursos podem divergir em conversão. A conferência deve incluir estilos, fórmulas e objetos.",
        "Incorreta: Arquivos de trabalho e de distribuição cumprem propósitos diferentes."
      ],
      "explanation": "Conversão real requer operação suportada, não simples renomeação. ODT/ODS/ODP são formatos OpenDocument; DOCX/XLSX/PPTX são formatos Office; PDF costuma visar distribuição com layout.",
      "concept": "ODT/ODS/ODP são formatos OpenDocument; DOCX/XLSX/PPTX são formatos Office; PDF costuma visar distribuição com layout.",
      "trap": "Armadilha conceitual: A importação pode alterar apresentação do documento.",
      "examTip": "ODT texto; ODS planilha; ODP slides; DOCX/XLSX/PPTX Office; PDF para saída; conversão exige conferência.",
      "newExample": "Um relatório é convertido de ODT para DOCX por uma função de salvar como, seguido de revisão de estilos e paginação.",
      "challenge": "Quais elementos precisam de conferência após converter um documento com tabelas e sumário para outro formato editável?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-25-003-04",
    "optionComments": [
      "Correta. É a exceção: renomear modifica o nome e a associação, não converte a estrutura interna; use salvar como ou exportação compatível.",
      "Incorreta. Abrir DOCX no Writer pode produzir diferenças de estilos ou paginação; conferir o resultado permite identificar incompatibilidades de apresentação.",
      "Incorreta. Converter planilhas entre ODS e XLSX pode afetar funções ou referências específicas; conferir fórmulas e resultados reduz erros de interoperabilidade.",
      "Incorreta. Manter a versão editável permite futuras alterações, enquanto PDF atende à distribuição com apresentação mais estável, conforme as necessidades do trabalho."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-25-004-03",
      "moduleId": "INF-25",
      "subtopicId": "INF-25-004",
      "topic": "Linux: arquivos, diretórios, permissões e interface",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre arquivos e diretórios em Linux, todas as afirmações abaixo são corretas, EXCETO:",
      "options": [
        "A permissão x de diretório significa executar o diretório como aplicativo.",
        "O caminho /home/ana pode representar pasta pessoal de usuária.",
        "Um sistema de arquivos pode distinguir Relatorio.txt de relatorio.txt.",
        "A raiz de caminhos absolutos é representada por /."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Em diretórios, x se relaciona à travessia/acesso por caminho.",
        "Incorreta: É uma convenção comum, embora exista variação. O significado do caminho depende da estrutura de diretórios.",
        "Incorreta: Sensibilidade a maiúsculas é comum em sistemas de arquivos Linux.",
        "Incorreta: A hierarquia Linux normalmente parte desse diretório."
      ],
      "explanation": "O significado de x depende se a permissão é de arquivo ou diretório. Linux organiza caminhos a partir de /; diretórios contêm entradas; permissões básicas r, w e x são atribuídas a usuário, grupo e outros.",
      "concept": "Linux organiza caminhos a partir de /; diretórios contêm entradas; permissões básicas r, w e x são atribuídas a usuário, grupo e outros.",
      "trap": "Armadilha conceitual: É uma convenção comum, embora exista variação. O significado do caminho depende da estrutura de diretórios.",
      "examTip": "Raiz = /; r lê, w escreve, x em arquivo pode executar e em diretório permite travessia, conforme demais permissões.",
      "newExample": "Num sistema Linux, arquivos de usuários costumam ficar sob /home e programas não são identificados unicamente por extensão .exe.",
      "challenge": "Uma equipe move documentos entre /home/ana e /home/bia. Como a barra inicial ajuda a reconhecer um caminho absoluto?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-25-004-03",
    "optionComments": [
      "Correta. É a exceção: em diretórios, x permite atravessar ou pesquisar entradas pelo nome, sujeito às demais permissões; não executa a pasta.",
      "Incorreta. O caminho absoluto /home/ana pode representar a pasta pessoal da usuária Ana em instalações Linux que adotam essa organização.",
      "Incorreta. Sistemas de arquivos Linux frequentemente diferenciam maiúsculas e minúsculas, permitindo que os dois nomes designem entradas distintas no mesmo diretório.",
      "Incorreta. A barra inicial / identifica a raiz da hierarquia de caminhos absolutos; caminhos relativos partem do diretório de referência."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT109_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut109(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-109 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-109 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-109 contém IDs órfãos');return result;}
