// AUT-107: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-INF-20-001-02",
      "moduleId": "INF-20",
      "subtopicId": "INF-20-001",
      "topic": "Controles de acesso e bloqueio de sessão",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma atendente se afasta por cinco minutos, mas quer manter abertos os aplicativos autorizados. Que operação é adequada?",
      "options": [
        "Enviar senha por mensagem a colega para que acompanhe a estação.",
        "Apenas reduzir o brilho do monitor ao mínimo.",
        "Bloquear a sessão do usuário segundo a política do órgão.",
        "Conceder permissão de administrador para que todos possam retomar tarefas."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Compartilhar credenciais reduz responsabilização e eleva risco de acesso indevido.",
        "Incorreta: Alterar brilho não restringe acesso às aplicações abertas.",
        "Correta: Bloquear impede uso normal por terceiros e preserva o contexto de trabalho.",
        "Incorreta: Privilégio elevado não é necessário para proteger sessão temporariamente ausente."
      ],
      "explanation": "Bloqueio de sessão protege o posto sem exigir encerramento dos programas em uso. Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
      "concept": "Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
      "trap": "Evite o erro conceitual: Compartilhar credenciais reduz responsabilização e eleva risco de acesso indevido.",
      "examTip": "Tela escura não implica sessão bloqueada; bloquear, sair e desligar possuem efeitos distintos sobre os processos do usuário.",
      "newExample": "Uma atendente bloqueou o computador durante uma pausa e retomou suas tarefas após desbloquear a sessão. Não precisou encerrar os aplicativos.",
      "challenge": "Um servidor precisa ausentar-se por poucos minutos sem perder rascunhos abertos. Qual ação preserva o trabalho e reduz acesso indevido?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-20-001-02",
    "optionComments": [
      "Incorreta. Compartilhar a senha transfere indevidamente uma credencial individual e prejudica a atribuição de responsabilidade pelas ações realizadas na estação.",
      "Incorreta. Reduzir o brilho limita a visualização imediata, mas não impede que outra pessoa opere aplicativos ainda disponíveis na sessão.",
      "Correta. Bloquear a sessão exige nova autenticação para retomá-la e mantém os programas em execução, atendendo ao afastamento temporário descrito.",
      "Incorreta. Conceder privilégios administrativos a todos amplia permissões sem necessidade e não é controle destinado a proteger uma sessão momentaneamente ociosa."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-20-001-04",
      "moduleId": "INF-20",
      "subtopicId": "INF-20-001",
      "topic": "Controles de acesso e bloqueio de sessão",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São práticas adequadas em computador de atendimento compartilhado, EXCETO:",
      "options": [
        "Sair dos sistemas ao encerrar o turno, conforme instruções.",
        "Bloquear a sessão ao afastar-se temporariamente.",
        "Utilizar credenciais individuais em vez de conta coletiva.",
        "Deixar o monitor desligado e a sessão aberta como proteção suficiente."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Encerramento apropriado evita uso posterior de sessão aberta.",
        "Incorreta: A medida reduz exposição de cadastros abertos.",
        "Incorreta: Acesso individual ajuda rastrear responsabilidade e limitar permissões.",
        "Correta: Tela desligada não impede necessariamente o uso da sessão por outra pessoa."
      ],
      "explanation": "Exibição apagada não é substituta de mecanismo de bloqueio ou encerramento de sessão. Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
      "concept": "Bloquear uma sessão reduz a exposição quando a pessoa se afasta; encerrar sessão e administrar permissões são controles complementares.",
      "trap": "Evite o erro conceitual: Encerramento apropriado evita uso posterior de sessão aberta.",
      "examTip": "Tela escura não implica sessão bloqueada; bloquear, sair e desligar possuem efeitos distintos sobre os processos do usuário.",
      "newExample": "Em um balcão de atendimento, cada funcionário usou uma conta própria e bloqueou a sessão ao se afastar; apagar apenas a tela não foi considerado proteção suficiente.",
      "challenge": "Um computador é revezado entre turnos. Como reduzir a chance de o próximo usuário encontrar a sessão anterior ainda aberta?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-20-001-04",
    "optionComments": [
      "Incorreta. Encerrar a sessão dos sistemas no fim do turno evita que o próximo usuário utilize a identidade e permissões do anterior.",
      "Incorreta. Bloquear a estação durante uma ausência temporária limita o acesso à sessão sem precisar fechar todos os aplicativos em uso.",
      "Incorreta. Credenciais individuais permitem controlar permissões por função e atribuir ações registradas à identidade que efetivamente utilizou o sistema.",
      "Correta. É a exceção: desligar a tela não bloqueia a sessão; outra pessoa pode reativar o monitor e acessar os aplicativos."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-20-002-04",
      "moduleId": "INF-20",
      "subtopicId": "INF-20-002",
      "topic": "Atualizações, instalação confiável e permissões",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Um setor organiza a manutenção de software. São condutas adequadas para atualizar programas, EXCETO:",
      "options": [
        "Examinar permissões extras solicitadas por extensão nova.",
        "Instalar qualquer pop-up de atualização sem consultar procedência.",
        "Conferir se o programa é autorizado pela política interna.",
        "Atualizar por meio de procedimento oficialmente divulgado."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Permissões excessivas precisam ser justificadas.",
        "Correta: A aparência de atualização não comprova legitimidade do programa.",
        "Incorreta: A autorização ajuda proteger ambiente e suporte.",
        "Incorreta: Canal reconhecido reduz risco de instaladores suspeitos."
      ],
      "explanation": "Instaladores não verificados não se tornam confiáveis por alegarem ser uma atualização. Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
      "concept": "Atualizações reduzem vulnerabilidades conhecidas, e instalação confiável deve considerar origem, autorização e permissões necessárias.",
      "trap": "Evite o erro conceitual: Permissões excessivas precisam ser justificadas.",
      "examTip": "Na prova, atualização, instalação e concessão de permissões são decisões diferentes; a procedência e o menor privilégio valem nas três.",
      "newExample": "O departamento utilizou o catálogo oficial de programas para atualizações e não aceitou instaladores de janelas inesperadas. Essa escolha reduz risco de origem não verificada.",
      "challenge": "Se o computador mostrar um aviso solicitando instalação imediata fora do canal oficial, como você confirma a necessidade com a TI?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-20-002-04",
    "optionComments": [
      "Incorreta. Extensões podem solicitar acesso a dados ou páginas além do necessário; revisar permissões ajuda a identificar ampliações injustificadas de privilégios.",
      "Correta. É a exceção: pop-ups podem imitar avisos legítimos; a atualização deve ser obtida por fonte ou procedimento oficial verificado.",
      "Incorreta. Verificar a autorização institucional evita introduzir programas incompatíveis com a política de segurança, licenciamento ou suporte técnico da organização.",
      "Incorreta. Utilizar o canal divulgado oficialmente reduz o risco de instalação de arquivos adulterados e permite aplicar atualizações de forma controlada."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-20-003-04",
      "moduleId": "INF-20",
      "subtopicId": "INF-20-003",
      "topic": "Criptografia, HTTPS e armazenamento protegido",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Ao compartilhar documentos institucionais, são afirmações tecnicamente corretas, EXCETO:",
      "options": [
        "HTTPS pode proteger o trânsito dos dados entre cliente e servidor.",
        "Um link em HTTPS ainda deve ter o domínio e finalidade conferidos.",
        "Criptografia do armazenamento pode reduzir exposição em caso de perda de dispositivo.",
        "Criptografia do disco dispensa revisar quem tem acesso ao link."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: O protocolo utiliza TLS para proteger a comunicação.",
        "Incorreta: Conexão segura não prova conteúdo verdadeiro.",
        "Incorreta: A proteção depende de chaves e do estado do equipamento.",
        "Correta: Um usuário com acesso autorizado ainda pode compartilhar indevidamente dados."
      ],
      "explanation": "Proteção de dados em repouso não substitui restrições de acesso ao arquivo compartilhado. Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
      "concept": "Criptografia protege confidencialidade conforme chaves e implementação; HTTPS protege a conexão; permissões definem quem pode acessar recursos.",
      "trap": "Evite o erro conceitual: O protocolo utiliza TLS para proteger a comunicação.",
      "examTip": "HTTPS protege propriedades da conexão com o domínio; não garante que o conteúdo seja legítimo nem que o sistema jamais sofra falhas.",
      "newExample": "O setor revisou destinatários de um arquivo e as permissões do link, mesmo sabendo que os computadores tinham criptografia de disco. Os controles atuam em camadas distintas.",
      "challenge": "Se todos os laptops da equipe tiverem disco criptografado, é correto abrir acesso de edição irrestrito aos relatórios compartilhados? Por quê?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-20-003-04",
    "optionComments": [
      "Incorreta. HTTPS utiliza TLS para proteger a conexão entre cliente e servidor, reduzindo exposição e alterações do conteúdo durante o trânsito.",
      "Incorreta. A conexão HTTPS não garante que o site seja legítimo para a finalidade pretendida; conferir domínio e contexto continua necessário.",
      "Incorreta. Criptografia de armazenamento pode dificultar leitura dos dados sem a chave adequada quando um dispositivo desligado é perdido ou furtado.",
      "Correta. É a exceção: criptografia do disco protege dados em repouso, mas não controla quais usuários recebem acesso ao documento compartilhado."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-20-004-02",
      "moduleId": "INF-20",
      "subtopicId": "INF-20-004",
      "topic": "Backup, restauração e continuidade do trabalho",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma pasta sincronizada remove a versão local assim que o arquivo é apagado na nuvem. Qual controle ajuda a recuperar exclusões acidentais?",
      "options": [
        "Apenas ativar sincronização mais rápida entre dispositivos.",
        "Backup independente com retenção e possibilidade de restauração de versão anterior.",
        "Trocar automaticamente todos os documentos para extensão .txt.",
        "Alterar a cor da pasta no Explorador de Arquivos."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A propagação mais rápida pode replicar a exclusão sem preservar histórico.",
        "Correta: Uma cópia histórica protegida permite voltar a ponto adequado antes da exclusão.",
        "Incorreta: Mudar formatos não garante cópia histórica nem recuperação.",
        "Incorreta: A apresentação visual não cria versões recuperáveis."
      ],
      "explanation": "Recuperação depende de cópias e versões, não somente do espelhamento entre dispositivos. Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
      "concept": "Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
      "trap": "Evite o erro conceitual: A propagação mais rápida pode replicar a exclusão sem preservar histórico.",
      "examTip": "Backup, recuperação e continuidade se relacionam, mas cópia existente sem teste ou procedimento de retorno não garante atendimento ao público.",
      "newExample": "A sincronização removeu um arquivo de todos os dispositivos. A equipe recorreu a versões retidas por uma solução de backup separada, segundo a política de continuidade.",
      "challenge": "Uma planilha foi substituída por engano e sincronizada. Como uma versão de recuperação independente poderia resolver a perda?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-20-004-02",
    "optionComments": [
      "Incorreta. Acelerar a replicação pode propagar a exclusão mais rapidamente, sem criar necessariamente uma versão independente que permita recuperar o arquivo.",
      "Correta. Backup separado com retenção de versões permite recuperar um estado anterior ao incidente, mesmo quando a exclusão foi sincronizada.",
      "Incorreta. Trocar extensões não recupera os bytes apagados e pode prejudicar a associação dos arquivos remanescentes com aplicativos compatíveis.",
      "Incorreta. Alterar a aparência de uma pasta modifica a apresentação visual e não cria cópias nem recupera conteúdo previamente excluído."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-20-004-03",
      "moduleId": "INF-20",
      "subtopicId": "INF-20-004",
      "topic": "Backup, restauração e continuidade do trabalho",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Analise continuidade de atividades: I. Restauração é operação diferente da criação de backup. II. Uma cópia desatualizada atende automaticamente qualquer necessidade de negócio. III. Prioridades de retorno dependem da criticidade dos serviços do órgão. Assinale a sequência V/F correta.",
      "options": [
        "V – V – V.",
        "F – F – V.",
        "V – F – F.",
        "V – F – V."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: A combinação erra ao avaliar II é F, pois Ponto recuperável pode não incluir alterações recentes importantes.",
        "Incorreta: A combinação erra ao avaliar I é V, pois Criar cópia e recuperar dados a partir dela são etapas distintas.",
        "Incorreta: A combinação erra ao avaliar III é V, pois Plano de continuidade deve considerar necessidades e riscos institucionais.",
        "Correta: Cópias, testes e prioridades operacionais se complementam."
      ],
      "explanation": "Sequência V – F – V. Cópias, testes e prioridades operacionais se complementam. Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
      "concept": "Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
      "trap": "Evite o erro conceitual: A combinação erra ao avaliar II é F, pois Ponto recuperável pode não incluir alterações recentes importantes.",
      "examTip": "Backup, recuperação e continuidade se relacionam, mas cópia existente sem teste ou procedimento de retorno não garante atendimento ao público.",
      "newExample": "Um setor definiu que seus registros mais críticos deveriam poder ser recuperados em prazo compatível com o atendimento. Um backup antigo ou inacessível poderia não atender à necessidade.",
      "challenge": "Dois departamentos possuem cópias, mas só um testou o tempo de restauração. Que aspecto do plano de continuidade ainda deve ser verificado no outro?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-20-004-03",
    "optionComments": [
      "Incorreta. II é falsa: uma cópia antiga pode exceder a perda de dados tolerada, mesmo quando restauração e prioridades estão corretamente reconhecidas.",
      "Incorreta. I é verdadeira porque criar uma cópia e recuperar dados dela são operações distintas; III também é verdadeira pela criticidade.",
      "Incorreta. III é verdadeira porque serviços críticos devem orientar a ordem de retorno, mesmo quando I é verdadeira e II falsa.",
      "Correta. I e III são verdadeiras: restaurar difere de copiar e criticidade orienta prioridades; II ignora requisitos de atualização dos dados."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-20-004-04",
      "moduleId": "INF-20",
      "subtopicId": "INF-20-004",
      "topic": "Backup, restauração e continuidade do trabalho",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São medidas adequadas para continuidade administrativa, EXCETO:",
      "options": [
        "Supor que um único diretório sincronizado é sempre backup independente.",
        "Verificar periodicamente a restauração de arquivos importantes.",
        "Definir atividades prioritárias para momentos de indisponibilidade.",
        "Manter política de cópias coerente com a frequência das alterações."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Sincronização pode espelhar erros ou exclusões sem retenção suficiente.",
        "Incorreta: Testes mostram se a cópia pode ser utilizada.",
        "Incorreta: Continuidade também envolve processos e pessoas.",
        "Incorreta: A atualização dos dados influencia periodicidade e retenção."
      ],
      "explanation": "Espelhamento simples não garante cópia separada para recuperação histórica. Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
      "concept": "Backup é cópia destinada à recuperação; restauração recupera dados utilizáveis; continuidade considera processos e tempo de indisponibilidade.",
      "trap": "Evite o erro conceitual: Testes mostram se a cópia pode ser utilizada.",
      "examTip": "Backup, recuperação e continuidade se relacionam, mas cópia existente sem teste ou procedimento de retorno não garante atendimento ao público.",
      "newExample": "Uma coordenação tratou sincronização como conveniência de acesso, não como garantia universal de recuperação de exclusões. A política incluiu retenção e testes.",
      "challenge": "Um gestor diz que a nuvem elimina a necessidade de planejar restauração. Que riscos de exclusão e versionamento você apresentaria?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-20-004-04",
    "optionComments": [
      "Correta. É a exceção: um diretório sincronizado pode refletir exclusões e alterações, sem oferecer necessariamente retenção independente de versões recuperáveis.",
      "Incorreta. Testar a recuperação regularmente permite verificar integridade, procedimentos e tempo necessário para restabelecer os documentos essenciais às atividades do órgão.",
      "Incorreta. Identificar atividades prioritárias permite direcionar recursos limitados de recuperação aos serviços mais críticos durante uma interrupção operacional.",
      "Incorreta. A frequência das cópias deve acompanhar alterações relevantes e perda temporal tolerável, evitando que versões disponíveis sejam excessivamente antigas."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-20-005-04",
      "moduleId": "INF-20",
      "subtopicId": "INF-20-005",
      "topic": "Dados pessoais, compartilhamento e boas práticas",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Uma comissão compartilha uma planilha com dados do público. As medidas seguintes são apropriadas, EXCETO:",
      "options": [
        "Verificar destinatários e política de compartilhamento do órgão.",
        "Apenas ocultar abas sensíveis e publicar o arquivo em link aberto.",
        "Avaliar campos desnecessários antes de distribuir uma cópia.",
        "Conceder leitura quando não é necessário modificar dados."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Público autorizado deve ser compatível com finalidade institucional.",
        "Correta: Abas ocultas normalmente permanecem no arquivo e link aberto amplia acesso.",
        "Incorreta: A minimização reduz exposição sem finalidade.",
        "Incorreta: Restringir poderes atende ao princípio do menor privilégio."
      ],
      "explanation": "Ocultar não equivale a retirar dados do arquivo nem define público autorizado. Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
      "concept": "Compartilhamento de dados pessoais exige finalidade legítima, necessidade, permissões compatíveis e cuidado com destinatários.",
      "trap": "Evite o erro conceitual: Público autorizado deve ser compatível com finalidade institucional.",
      "examTip": "Avalie sempre finalidade, dados necessários, destinatários e nível de permissão — não confunda link restrito com link acessível a qualquer pessoa.",
      "newExample": "Para uma publicação de estatísticas, o departamento separou os totais agregados das fichas individuais e restringiu o acesso ao arquivo original.",
      "challenge": "Um relatório será publicado na página pública do órgão. Como decidir se nomes e telefones devem estar nesse arquivo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-20-005-04",
    "optionComments": [
      "Incorreta. Conferir destinatários e regras do órgão ajuda a evitar divulgação fora da finalidade autorizada e limita acesso às pessoas pertinentes.",
      "Correta. É a exceção: ocultar abas não remove os dados e pode permitir sua recuperação por quem obtiver o arquivo completo.",
      "Incorreta. Avaliar campos dispensáveis antes de distribuir permite produzir uma cópia minimizada, coerente com o princípio da necessidade da LGPD.",
      "Incorreta. Permissão de leitura restringe alterações quando edição não é necessária, aplicando o menor privilégio sem impedir a consulta autorizada."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-01-001-02",
      "moduleId": "INF-01",
      "subtopicId": "INF-01-001",
      "topic": "Dados, informação e processamento",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um sistema recebe pedidos digitais, verifica duplicidades e produz uma relação de pendências. Qual operação representa o processamento?",
      "options": [
        "Receber os formulários submetidos pelo público.",
        "Conferir e eliminar registros duplicados segundo critérios definidos.",
        "Exibir ao servidor a relação final de pendências.",
        "Imprimir o relatório já produzido."
      ],
      "answer": 1,
      "optionComments": [
        "A recepção corresponde à entrada; ainda não realiza a transformação dos registros.",
        "Correta: validar e eliminar duplicações transforma os dados recebidos.",
        "Exibir o resultado é uma saída, posterior ao tratamento dos dados.",
        "A impressão materializa uma saída; não descreve a etapa de tratamento."
      ],
      "explanation": "No modelo entrada–processamento–saída, conferir registros duplicados é processamento. A duplicidade deve ser detectada com uma chave ou regra de identificação: dois pedidos do mesmo cidadão podem ser legítimos, enquanto dois registros com o mesmo protocolo podem ser redundantes. A regra de validação precisa estar explícita.",
      "concept": "Dados, informação e processamento",
      "trap": "Marcar o distrator “Receber os formulários submetidos pelo público.” sem perceber o erro: a recepção corresponde à entrada; ainda não realiza a transformação dos registros.",
      "examTip": "Considere separadamente origem e significado do dado, operação de tratamento e confiabilidade da informação produzida. Na múltipla escolha, identifique a função específica pedida antes de comparar alternativas relacionadas.",
      "newExample": "Uma planilha calcula quantos pedidos estão atrasados a partir de datas recebidas.",
      "challenge": "Se o sistema não validar datas, qual risco existe para o relatório de atrasos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-01-001-02",
    "optionComments": [
      "Incorreta. Receber formulários incorpora dados ao sistema e caracteriza a entrada, ainda que validações posteriores sejam feitas sobre os registros recebidos.",
      "Correta. Detectar e tratar duplicidades segundo regras explícitas transforma os dados recebidos em registros consistentes e caracteriza a etapa de processamento.",
      "Incorreta. Exibir a relação final comunica resultados já produzidos ao servidor, constituindo saída em vez da transformação interna dos registros.",
      "Incorreta. Imprimir um relatório concluído apresenta resultados em suporte físico; é operação de saída, não a verificação de duplicidades pedida."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-01-001-03",
      "moduleId": "INF-01",
      "subtopicId": "INF-01-001",
      "topic": "Dados, informação e processamento",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Em um sistema de protocolos, avalie: I. Um relatório pode estar visualmente correto e conter informação enganosa. II. A existência de processamento assegura a veracidade dos dados de entrada. III. Classificar demandas por prazo pode transformar registros em informação útil. Quais assertivas são corretas?",
      "options": [
        "Apenas I e II.",
        "Apenas II e III.",
        "Apenas I e III.",
        "I, II e III."
      ],
      "answer": 2,
      "optionComments": [
        "I é correta, mas II é incorreta: processar entradas equivocadas não as torna verdadeiras.",
        "III é correta, mas II é incorreta pelo mesmo problema de qualidade da entrada.",
        "Correta: I e III reconhecem qualidade da informação e uso de contexto; II é falsa.",
        "Inclui II, que atribui ao processamento uma garantia inexistente."
      ],
      "explanation": "I e III são verdadeiras. II é falsa porque a saída pode herdar erros da entrada. A proposição II confunde transformação dos dados com verificação de sua qualidade. O processamento pode ordenar, totalizar e classificar registros falsos; por isso, conferir origem e consistência continua indispensável.",
      "concept": "Dados, informação e processamento",
      "trap": "Marcar o distrator “Apenas I e II.” sem perceber o erro: i é correta, mas II é incorreta: processar entradas equivocadas não as torna verdadeiras.",
      "examTip": "Considere separadamente origem e significado do dado, operação de tratamento e confiabilidade da informação produzida. Nas assertivas I/II/III, separe cada verdade de cada erro antes de selecionar a combinação.",
      "newExample": "Um mapa de filas construído com registros duplicados pode indicar demanda artificialmente alta.",
      "challenge": "Como verificar se um gráfico não está amplificando erros da base?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-01-001-03",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II é falsa porque dados incorretos podem gerar relatórios igualmente incorretos, ainda que bem formatados.",
      "Incorreta. III é verdadeira, porém II é falsa: ordenar ou transformar registros não demonstra por si só sua autenticidade ou exatidão.",
      "Correta. I e III são verdadeiras: aparência não garante qualidade e classificação por prazos agrega utilidade; II confunde processamento com validação.",
      "Incorreta. II impede aceitar todas: o processamento executa regras sobre entradas e pode reproduzir informações falsas quando não há validação adequada."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-01-001-04",
      "moduleId": "INF-01",
      "subtopicId": "INF-01-001",
      "topic": "Dados, informação e processamento",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Uma equipe quer elevar a qualidade de um relatório público. Todas as medidas abaixo ajudam a atingir esse objetivo, EXCETO:",
      "options": [
        "Identificar a data de atualização dos dados.",
        "Definir claramente o período e a unidade de medida do indicador.",
        "Conferir a consistência e a origem dos registros.",
        "Retirar deliberadamente as ressalvas que contradizem a conclusão desejada."
      ],
      "answer": 3,
      "optionComments": [
        "Informar a data ajuda o leitor a avaliar a atualidade dos dados.",
        "Período e unidade evitam interpretação errada do indicador.",
        "Verificar origem e consistência aumenta a confiabilidade das conclusões.",
        "Correta para EXCETO: omitir ressalvas distorce a informação e prejudica sua qualidade."
      ],
      "explanation": "A questão pede a conduta que NÃO melhora a confiabilidade; a omissão deliberada distorce o resultado. As três primeiras medidas tornam a informação auditável: data, definição do indicador e conferência da fonte. A quarta suprime uma limitação conhecida e cria uma conclusão enviesada, razão pela qual é a exceção pedida.",
      "concept": "Dados, informação e processamento",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Identificar a data de atualização dos dados.",
      "examTip": "Considere separadamente origem e significado do dado, operação de tratamento e confiabilidade da informação produzida. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Ao informar uma queda de atrasos, incluir também a alteração do método de contagem mantém transparência.",
      "challenge": "Por que omitir uma mudança metodológica pode comprometer séries históricas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-01-001-04",
    "optionComments": [
      "Incorreta. A data de atualização informa a atualidade dos registros e permite avaliar se os indicadores ainda refletem o período de interesse.",
      "Incorreta. Definir período e unidade de medida permite interpretar os indicadores de maneira consistente e evita comparações entre grandezas incompatíveis.",
      "Incorreta. Conferir procedência e consistência dos registros auxilia a detectar inconsistências e documentar as fontes usadas na elaboração do relatório.",
      "Correta. É a exceção: retirar ressalvas conhecidas distorce a interpretação e reduz a transparência, favorecendo uma conclusão previamente desejada sem sustentação."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-01-002-03",
      "moduleId": "INF-01",
      "subtopicId": "INF-01-002",
      "topic": "Hardware, software, firmware e drivers",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Após trocar de impressora, um computador não consegue imprimir, embora o cabo e o papel estejam corretos. Qual hipótese envolve diretamente software de comunicação com o dispositivo?",
      "options": [
        "O driver instalado pode ser incompatível com o modelo da impressora.",
        "O cartucho de tinta pode estar vazio.",
        "A bandeja pode estar sem papel.",
        "O cabo pode estar fisicamente danificado."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: o driver conecta as instruções do sistema às capacidades do periférico.",
        "Tinta é suprimento físico; não representa software de comunicação.",
        "Ausência de papel é condição de hardware/suprimento, não de driver.",
        "Cabo danificado é falha física, além de contrariar a condição dada."
      ],
      "explanation": "Driver é software que viabiliza comunicação; problemas de driver podem impedir impressão mesmo com equipamento funcional. O driver comunica ao sistema como usar o modelo do dispositivo. O cartucho e o papel são falhas de insumos, e o cabo é questão física; nenhuma dessas hipóteses descreve o software de integração solicitado no comando.",
      "concept": "Hardware, software, firmware e drivers",
      "trap": "Marcar o distrator “O cartucho de tinta pode estar vazio.” sem perceber o erro: tinta é suprimento físico; não representa software de comunicação.",
      "examTip": "Observe se a questão pede componente físico, driver intermediário ou firmware que controla o equipamento. Na múltipla escolha, identifique a função específica pedida antes de comparar alternativas relacionadas.",
      "newExample": "Um scanner novo só passa a funcionar após instalar pacote compatível fornecido pelo fabricante.",
      "challenge": "Que evidência ajudaria a diferenciar erro do driver e papel atolado?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-01-002-03",
    "optionComments": [
      "Correta. O driver oferece a interface de comunicação entre o sistema operacional e o modelo de impressora; incompatibilidade pode impedir o funcionamento.",
      "Incorreta. Cartucho vazio é problema de suprimento físico da impressora, não do componente de software que traduz as operações do sistema.",
      "Incorreta. Ausência de papel caracteriza falta de insumo ou problema físico da bandeja, e não incompatibilidade do software de comunicação.",
      "Incorreta. Cabo danificado é falha do meio físico de transmissão; a hipótese de software solicitada diz respeito ao driver instalado."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-01-003-03",
      "moduleId": "INF-01",
      "subtopicId": "INF-01-003",
      "topic": "Sistema operacional, aplicativo, arquivo e processo",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São responsabilidades típicas de um sistema operacional, EXCETO:",
      "options": [
        "Gerenciar a alocação de memória para processos.",
        "Controlar acesso a arquivos conforme permissões.",
        "Coordenar o uso de dispositivos por aplicativos.",
        "Definir o conteúdo argumentativo e a conclusão de uma redação oficial."
      ],
      "answer": 3,
      "optionComments": [
        "Gerenciar memória é função comum de sistemas operacionais.",
        "O SO participa do controle de acesso ao sistema de arquivos.",
        "O SO oferece mecanismos de controle de dispositivos e serviços.",
        "Correta para EXCETO: redigir conteúdo argumentativo é atividade do usuário ou do aplicativo, não função nuclear do SO."
      ],
      "explanation": "A questão busca a tarefa que não pertence ao gerenciamento de recursos do sistema operacional. Gerenciar memória, permissões e dispositivos são atividades técnicas do sistema. A argumentação de uma redação oficial é decisão editorial do redator; ferramentas podem auxiliar a escrita, mas não determinam a correção do conteúdo por si mesmas.",
      "concept": "Sistema operacional, aplicativo, arquivo e processo",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Gerenciar a alocação de memória para processos.",
      "examTip": "Separe os conceitos de arquivo gravado, programa instalado e processo em execução; o sistema gerencia os recursos. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "O Windows permite salvar uma nota; a escolha das palavras da nota pertence a quem a escreve.",
      "challenge": "Qual é a diferença entre o sistema gravar um arquivo e o usuário determinar seu conteúdo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-01-003-03",
    "optionComments": [
      "Incorreta. O sistema operacional organiza memória virtual e física para processos, administrando o uso desse recurso por aplicações em execução.",
      "Incorreta. O controle de acesso a arquivos pode ser implementado pelo sistema operacional com permissões associadas às identidades e aos grupos.",
      "Incorreta. O sistema coordena entrada e saída de dispositivos, oferecendo interfaces e drivers pelos quais os aplicativos solicitam operações de hardware.",
      "Correta. É a exceção: definir argumentos e conclusões de uma redação é atividade intelectual e editorial, não gerenciamento de recursos computacionais."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-01-005-02",
      "moduleId": "INF-01",
      "subtopicId": "INF-01-005",
      "topic": "Gargalos e desempenho do computador",
      "type": "afirmacoes",
      "difficulty": "media",
      "stem": "Considere: I. RAM insuficiente pode prejudicar muitas tarefas simultâneas. II. Espaço livre em disco é igual à capacidade da memória RAM. III. Uma conexão de rede lenta pode afetar a abertura de serviços online. Quais são verdadeiras?",
      "options": [
        "Apenas I e III.",
        "Apenas I e II.",
        "Apenas II e III.",
        "I, II e III."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: RAM e rede podem limitar atividades; espaço em disco não é RAM.",
        "II confunde capacidade de armazenamento persistente com memória operacional.",
        "II é falsa: espaço livre de armazenamento não corresponde à memória RAM; I também é verdadeira e foi omitida.",
        "Inclui II, que define incorretamente dois recursos diferentes."
      ],
      "explanation": "I e III verdadeiras, II falsa; gargalos são dependentes da tarefa executada. A primeira proposição considera pressão de memória; a terceira considera latência e largura de banda da rede. A segunda confunde dois recursos distintos: RAM armazena dados de trabalho temporários e disco conserva arquivos de forma persistente.",
      "concept": "Gargalos e desempenho do computador",
      "trap": "Marcar o distrator “Apenas I e II.” sem perceber o erro: iI confunde capacidade de armazenamento persistente com memória operacional.",
      "examTip": "Não confunda armazenamento disponível, processamento, RAM e rede: identifique primeiro o recurso que limita a tarefa. Nas assertivas I/II/III, separe cada verdade de cada erro antes de selecionar a combinação.",
      "newExample": "Um sistema de protocolos remoto responde lentamente quando a internet da unidade está instável.",
      "challenge": "Por que trocar a CPU não resolveria necessariamente a instabilidade do serviço remoto?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-01-005-02",
    "optionComments": [
      "Correta. I e III são verdadeiras: pressão de memória pode limitar multitarefa e rede lenta afeta serviços remotos; disco não equivale a RAM.",
      "Incorreta. II é falsa porque capacidade de RAM e espaço livre em armazenamento persistente representam recursos independentes com funções distintas.",
      "Incorreta. III é verdadeira, mas II confunde armazenamento e memória; I também é verdadeira quando a demanda excede a RAM disponível.",
      "Incorreta. II invalida a seleção total, pois arquivos persistentes em disco e dados de trabalho em memória têm capacidades e finalidades distintas."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-01-005-04",
      "moduleId": "INF-01",
      "subtopicId": "INF-01-005",
      "topic": "Gargalos e desempenho do computador",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Uma equipe investiga lentidão ao recalcular uma planilha complexa. Todas as ações abaixo são diagnósticos coerentes, EXCETO:",
      "options": [
        "Verificar uso de CPU durante o recálculo.",
        "Observar consumo de RAM e processos simultâneos.",
        "Revisar fórmulas excessivamente complexas ou repetidas.",
        "Concluir, sem qualquer teste, que o problema será resolvido por aumentar apenas o espaço livre em disco."
      ],
      "answer": 3,
      "optionComments": [
        "Observar CPU ajuda a identificar carga de processamento.",
        "Uso de RAM e concorrência influenciam desempenho e estabilidade.",
        "Simplificar fórmulas pode reduzir trabalho desnecessário de cálculo.",
        "Correta para EXCETO: a conclusão não avalia o gargalo e confunde espaço disponível com desempenho."
      ],
      "explanation": "A hipótese de SSD com pouco espaço é possível, mas não pode ser elevada a solução garantida sem evidência. CPU e RAM podem ser monitoradas durante o recálculo, e fórmulas complexas podem ser perfiladas. Concluir que basta aumentar espaço livre sem medir a causa mistura diagnóstico com suposição e é a exceção incorreta.",
      "concept": "Gargalos e desempenho do computador",
      "trap": "Desconsiderar o comando EXCETO e selecionar uma afirmação verdadeira, como: Verificar uso de CPU durante o recálculo.",
      "examTip": "Não confunda armazenamento disponível, processamento, RAM e rede: identifique primeiro o recurso que limita a tarefa. Em EXCETO, marque a única afirmação que contraria a regra; as demais são exemplos adequados.",
      "newExample": "Ao investigar um relatório lento, a equipe compara desempenho local e tempo de download antes de agir.",
      "challenge": "Que sintomas distinguem lentidão de cálculo local de lentidão da rede?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-01-005-04",
    "optionComments": [
      "Incorreta. Monitorar CPU durante o recálculo ajuda a identificar se a execução de fórmulas está saturando recursos de processamento disponíveis.",
      "Incorreta. Observar memória e processos simultâneos ajuda a verificar pressão de RAM, paginação e competição por recursos durante a operação.",
      "Incorreta. Analisar fórmulas repetitivas ou complexas permite investigar trabalho computacional redundante e dependências que podem aumentar o tempo de recálculo.",
      "Correta. É a exceção: aumentar espaço livre pode ajudar em certas condições, mas não há evidência de que seja a solução exclusiva."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT107_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut107(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-107 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-107 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-107 contém IDs órfãos');return result;}
