// Correções residuais autorizadas; não reescrevem nenhum lote AUT.
const records=[
  {
    "id": "Q-INF-04-004-03",
    "disciplina": "inf",
    "lote": "AUT-105",
    "answer": 0,
    "reason": "Ambiguidade entre excluir da exibição e apagar o arquivo.",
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
        "Correta. I é verdadeira: escopo, permissões e indexação podem influenciar resultados. II e III são falsas: filtros não apagam arquivos e nem todo formato é pesquisável.",
        "Incorreta. II confunde ocultar resultados não correspondentes com excluir os arquivos; o filtro modifica a visualização, não o armazenamento.",
        "Incorreta. III é falsa porque a pesquisa de conteúdo depende do formato, suporte e configuração; não é garantida universalmente.",
        "Incorreta. II e III são falsas: filtro não elimina arquivos e a pesquisa de conteúdo pode depender da indexação e do suporte ao formato."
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
    "patch": {
      "stem": "Julgue: I. Resultados de pesquisa podem depender da pasta de origem e das permissões. II. Filtrar por extensão apaga automaticamente do armazenamento os arquivos não correspondentes. III. Busca por conteúdo em todo tipo de arquivo é garantida mesmo sem indexação ou suporte ao formato. Estão corretas:"
    }
  },
  {
    "id": "Q-INF-19-002-04",
    "disciplina": "inf",
    "lote": "AUT-109",
    "answer": 2,
    "reason": "Erro ortográfico e armadilha original que trata uma conduta segura como erro.",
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
        "Incorreta. Comunicar a suspeita ao suporte permite registrar e avaliar a mensagem conforme o procedimento institucional sem expor credenciais do usuário.",
        "Incorreta. Confirmar a origem por um canal conhecido evita depender apenas do nome exibido ou dos endereços fornecidos pela própria mensagem suspeita.",
        "Correta. É a exceção: urgência e ameaça de bloqueio não autenticam a mensagem; fornecer senha em formulário desconhecido pode comprometer a conta.",
        "Incorreta. Comparar o pedido com o fluxo administrativo habitual ajuda a detectar solicitações inesperadas que exigem confirmação independente antes de qualquer ação."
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
    "patch": {
      "options": [
        "Comunicar ao suporte ao suspeitar de tentativa de fraude.",
        "Conferir o endereço real por canal conhecido.",
        "Fornecer senha para evitar bloqueio anunciado na própria mensagem.",
        "Verificar se o pedido corresponde à rotina administrativa."
      ],
      "trap": "Não confunda urgência anunciada em mensagem suspeita com autorização para fornecer senha: confirme a solicitação por canal institucional."
    }
  },
  {
    "id": "Q-INF-17-001-04",
    "disciplina": "inf",
    "lote": "AUT-111",
    "answer": 3,
    "reason": "Fundamento menciona modem em vez de switch; armadilha aponta associação correta.",
    "expected": {
      "id": "Q-INF-17-001-04",
      "moduleId": "INF-17",
      "subtopicId": "INF-17-001",
      "topic": "Modem, roteador, switch e ponto de acesso",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre funções de equipamentos, está correta a associação, EXCETO:",
      "options": [
        "Switch típico — comunicação entre dispositivos da LAN.",
        "Ponto de acesso — associação de clientes por Wi-Fi.",
        "Roteador — encaminhamento entre redes IP.",
        "Switch comum — roteia obrigatoriamente pacotes entre sub-redes IP sem qualquer função adicional."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta. Um switch típico de camada dois encaminha quadros entre dispositivos da LAN conforme endereços MAC e configuração de portas ou VLANs.",
        "Incorreta. Um ponto de acesso permite associação de clientes sem fio e conexão à rede local, segundo as configurações e controles aplicáveis.",
        "Incorreta. Um roteador encaminha pacotes entre redes IP segundo sua tabela de roteamento e políticas, permitindo comunicação entre sub-redes distintas.",
        "Correta. É a exceção: switch comum de camada dois encaminha quadros na LAN; roteamento entre sub-redes exige função de camada três apropriada."
      ],
      "explanation": "É incorreto atribuir funções de aplicação e gestão documental a um modem. Modem adapta sinais ao acesso contratado; roteador interliga redes; switch conecta dispositivos de uma LAN; ponto de acesso oferece associação Wi-Fi.",
      "concept": "Modem adapta sinais ao acesso contratado; roteador interliga redes; switch conecta dispositivos de uma LAN; ponto de acesso oferece associação Wi-Fi.",
      "trap": "Atenção à armadilha: O switch oferece comutação local de quadros.",
      "examTip": "As bancas trocam dispositivo e função: roteador entre redes; switch na LAN; AP para Wi-Fi; modem/terminal para o acesso do provedor.",
      "newExample": "Uma sala dispõe de switch Ethernet convencional para conectar estações da mesma LAN e de roteador para encaminhar pacotes entre redes. O switch comum não assume obrigatoriamente o roteamento de camada 3.",
      "challenge": "Ao desenhar a rede, qual equívoco pode ocorrer se alguém atribuir a todo switch a função de gateway, sem verificar as capacidades específicas do equipamento?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "patch": {
      "explanation": "A exceção é atribuir obrigatoriamente roteamento IP a um switch comum. Um switch típico de camada 2 encaminha quadros na LAN com base em endereços MAC; o roteamento entre sub-redes exige uma função de camada 3, disponível em roteadores ou switches multicamadas adequados. O ponto de acesso permite associação Wi-Fi, e o modem ou terminal adapta o acesso contratado.",
      "trap": "Não atribua automaticamente ao switch comum de camada 2 o roteamento entre sub-redes IP; verifique se existe função de camada 3."
    }
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
const same=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
export const RESIDUAL_RECORDS=Object.freeze(records.map(r=>Object.freeze(structuredClone(r))));
export const RESIDUAL_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyResidual(questions){const map=new Map(records.map(r=>[r.id,r]));const seen=new Set();const result=questions.map(q=>{const r=map.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||q.answer!==r.answer||!same(q,r.expected))throw Error('Encerramento divergência: '+q.id);seen.add(q.id);return {...q,...structuredClone(r.patch)};});if(seen.size!==map.size)throw Error('Encerramento IDs órfãos');return result;}
// Aceita somente snapshots com a identidade e campos não editoriais do registro anterior exato.
// O gabarito, número e ordem das opções não mudam; a comparação do digest continua no gerador.
export function isResidualCompatible(prior,active){const r=records.find(r=>r.id===active.id);if(!r||prior.id!==active.id||prior.tipo!=='AUTORAL'||prior.answer!==r.answer||active.answer!==r.answer)return false;const withoutFeedback=({optionComments,explanation,...rest})=>rest;return same(withoutFeedback(prior),withoutFeedback(r.expected))&&same(active,{...r.expected,...r.patch});}
