// AUT-111: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-INF-23-005-02",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-005",
      "topic": "Mensagens de erro e auditoria básica de fórmulas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Após excluir uma coluna, uma fórmula mostra #REF!. O que é mais adequado verificar primeiro?",
      "options": [
        "Se a fórmula perdeu uma célula ou intervalo de referência.",
        "Se a senha da conta Excel está errada.",
        "Se o tema visual da planilha foi alterado.",
        "Se o teclado usa layout brasileiro."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A exclusão pode invalidar endereços usados no cálculo.",
        "Incorreta: #REF! não é diagnóstico de autenticação de conta.",
        "Incorreta: Tema ou cor não resolve uma referência inválida. É necessário recompor ou corrigir o endereço da fórmula.",
        "Incorreta: A origem descrita foi exclusão de coluna, não digitação de senha."
      ],
      "explanation": "O código #REF! aponta para referência inválida no cálculo. #DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
      "concept": "#DIV/0! indica divisão por zero; #REF! referência inválida; #NOME? nome não reconhecido; #VALOR! tipo incompatível em cálculo.",
      "trap": "Armadilha conceitual: #REF! não é diagnóstico de autenticação de conta.",
      "examTip": "#DIV/0! = divisor zero; #REF! = endereço inválido; #NOME? = nome não reconhecido; #VALOR! = tipo inadequado.",
      "newExample": "Após excluir a coluna D de uma tabela, um total mostra #REF!; a equipe confere os endereços da fórmula e restaura o intervalo adequado.",
      "challenge": "Descreva uma sequência de diagnóstico que preserve o histórico de alterações ao corrigir uma referência quebrada por exclusão de coluna.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-23-005-02",
    "optionComments": [
      "Correta. O erro #REF! indica referência inválida; após excluir uma coluna, deve-se conferir se a fórmula aponta para uma célula removida.",
      "Incorreta. Senha de conta diz respeito à autenticação e não explica diretamente uma referência de célula que se tornou inválida após exclusão.",
      "Incorreta. Tema visual modifica aspectos de apresentação da planilha; não é a causa típica de uma referência removida que impede o cálculo.",
      "Incorreta. Layout do teclado influencia digitação de caracteres, mas não explica por si só uma referência inválida produzida pela exclusão da coluna."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-16-001-04",
      "moduleId": "INF-16",
      "subtopicId": "INF-16-001",
      "topic": "Redes LAN, WAN, WLAN e internet",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre classificação e funcionamento de redes, as afirmações são corretas, EXCETO:",
      "options": [
        "Wi-Fi conectado comprova que qualquer serviço da internet está acessível.",
        "LAN pode atender computadores no mesmo prédio.",
        "WLAN oferece conexão local sem fio.",
        "WAN pode interligar unidades em cidades distintas."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A associação Wi-Fi pode existir sem saída externa ou sem disponibilidade do serviço remoto.",
        "Incorreta: É um exemplo frequente de abrangência local.",
        "Incorreta: O termo identifica uma LAN baseada em tecnologia sem fio.",
        "Incorreta: Redes de longa distância atendem áreas geográficas maiores."
      ],
      "explanation": "É incorreto igualar associação Wi-Fi à disponibilidade da internet. LAN conecta dispositivos em área local; WLAN é LAN sem fio; WAN interliga áreas distantes; internet é a rede global de redes.",
      "concept": "LAN conecta dispositivos em área local; WLAN é LAN sem fio; WAN interliga áreas distantes; internet é a rede global de redes.",
      "trap": "Atenção à armadilha: É um exemplo frequente de abrangência local.",
      "examTip": "LAN/WLAN/WAN indicam escopo e meio de conexão; internet é interligação global, não qualquer conexão por Wi-Fi.",
      "newExample": "O notebook mostra que está associado ao Wi-Fi do prédio, mas o site de matrícula permanece fora do ar. A associação à rede sem fio não informa se o DNS, a rota externa ou o serviço de destino funcionam.",
      "challenge": "Que testes conceituais ajudariam a distinguir estar conectado ao ponto de acesso de conseguir utilizar um serviço externo específico?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-16-001-04",
    "optionComments": [
      "Correta. É a exceção: estar associado ao Wi-Fi comprova conexão local, não disponibilidade de todos os serviços externos, DNS ou acesso à internet.",
      "Incorreta. LAN conecta dispositivos em área geográfica limitada, podendo abranger estações de trabalho, impressoras e servidores dentro de um mesmo prédio.",
      "Incorreta. WLAN é uma rede local que utiliza comunicação sem fio, permitindo associação de dispositivos compatíveis sem conexão física por cabo.",
      "Incorreta. WAN interliga redes ou localidades geograficamente distantes, podendo conectar unidades administrativas situadas em diferentes cidades por enlaces apropriados."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-16-002-04",
      "moduleId": "INF-16",
      "subtopicId": "INF-16-002",
      "topic": "Modelos cliente-servidor e ponto a ponto",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre modelos de rede, são descrições conceitualmente corretas, EXCETO:",
      "options": [
        "Cliente pode ser aplicativo que solicita uma página.",
        "Servidor pode disponibilizar arquivos a usuários autorizados.",
        "Todo cliente é obrigatoriamente computador incapaz de fornecer qualquer serviço.",
        "P2P pode permitir compartilhamento direto entre computadores."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: O papel de cliente depende da operação solicitada.",
        "Incorreta: Servir recursos a clientes é função típica de servidor.",
        "Correta: Um equipamento pode desempenhar diferentes papéis conforme o aplicativo e a operação.",
        "Incorreta: Os pares podem oferecer e consumir recursos."
      ],
      "explanation": "A exceção fixa papel de cliente à máquina de forma absoluta, o que não é correto. No modelo cliente-servidor, clientes requisitam serviços centralizados; ponto a ponto admite compartilhamento direto entre participantes.",
      "concept": "No modelo cliente-servidor, clientes requisitam serviços centralizados; ponto a ponto admite compartilhamento direto entre participantes.",
      "trap": "Atenção à armadilha: O papel de cliente depende da operação solicitada.",
      "examTip": "Cliente é papel na comunicação, não necessariamente tipo físico; P2P permite papéis distribuídos e cliente-servidor reúne serviços em componentes definidos.",
      "newExample": "Um computador solicita relatórios a um servidor e também disponibiliza uma impressora compartilhada para a equipe. A mesma máquina alterna papéis de acordo com a aplicação usada.",
      "challenge": "Se uma estação de trabalho disponibilizar uma pasta com permissão de leitura, como isso afeta a afirmação de que clientes nunca oferecem serviços?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-16-002-04",
    "optionComments": [
      "Incorreta. Cliente é o componente que solicita um serviço, como um navegador que requisita uma página ao servidor que a disponibiliza.",
      "Incorreta. Um servidor de arquivos disponibiliza recursos a clientes, aplicando as regras de autenticação e autorização estabelecidas para os usuários pertinentes.",
      "Correta. É a exceção: cliente e servidor são papéis em uma interação; uma máquina pode solicitar serviços e também fornecer outros recursos.",
      "Incorreta. Em uma arquitetura ponto a ponto, participantes podem compartilhar recursos diretamente e desempenhar papéis de cliente e servidor em interações distintas."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-16-004-04",
      "moduleId": "INF-16",
      "subtopicId": "INF-16-004",
      "topic": "Taxas de transferência, latência e estabilidade",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São interpretações corretas sobre indicadores de rede, EXCETO:",
      "options": [
        "Alta latência pode prejudicar chamada mesmo em enlace de boa capacidade.",
        "Perda de pacotes pode gerar interrupções em aplicações.",
        "Mb/s e MB/s representam grandezas por tempo com unidades diferentes.",
        "Latência é o número total de bytes armazenados no disco do servidor."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Atraso afeta interatividade independentemente de parte da capacidade nominal.",
        "Incorreta: Perda e retransmissão podem degradar serviços.",
        "Incorreta: Megabit e megabyte não são equivalentes; 8 bits compõem 1 byte.",
        "Correta: Latência representa atraso de comunicação, não capacidade de armazenamento."
      ],
      "explanation": "A exceção define latência erroneamente como capacidade de armazenamento. Taxa mede dados por tempo, latência mede atraso de comunicação e estabilidade considera variações, perdas e continuidade.",
      "concept": "Taxa mede dados por tempo, latência mede atraso de comunicação e estabilidade considera variações, perdas e continuidade.",
      "trap": "Atenção à armadilha: Atraso afeta interatividade independentemente de parte da capacidade nominal.",
      "examTip": "Questões costumam cobrar 8 bits por byte e diferenciação entre taxa, latência, perda e instabilidade; declare as unidades usadas.",
      "newExample": "Um painel de monitoramento mostra latência de 35 ms; isso indica atraso de comunicação, não a quantidade de arquivos gravados no disco do servidor.",
      "challenge": "Um relatório informa 150 ms de latência e 500 GB de armazenamento. Como distinguir as unidades e a função de cada indicador antes de avaliar o desempenho da rede?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-16-004-04",
    "optionComments": [
      "Incorreta. Latência elevada acrescenta atraso à comunicação interativa, podendo prejudicar conversação em tempo real mesmo quando há largura de banda suficiente.",
      "Incorreta. Pacotes perdidos podem exigir retransmissão ou resultar em lacunas na mídia, causando interrupções ou redução de qualidade conforme o protocolo.",
      "Incorreta. Mb/s mede megabits por segundo e MB/s megabytes por segundo; um byte corresponde a oito bits, desconsiderando sobrecargas na conversão.",
      "Correta. É a exceção: latência mede atraso de comunicação, normalmente em unidades de tempo, e não a capacidade de armazenamento do servidor."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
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
        "Incorreta: O switch oferece comutação local de quadros.",
        "Incorreta: AP oferece infraestrutura de conexão sem fio.",
        "Incorreta: Roteadores conectam redes ou sub-redes diferentes.",
        "Correta: Switch de camada 2 encaminha quadros locais; roteamento entre sub-redes depende de dispositivo ou função de camada 3."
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
    "id": "Q-INF-17-001-04",
    "optionComments": [
      "Incorreta. Um switch típico de camada dois encaminha quadros entre dispositivos da LAN conforme endereços MAC e configuração de portas ou VLANs.",
      "Incorreta. Um ponto de acesso permite associação de clientes sem fio e conexão à rede local, segundo as configurações e controles aplicáveis.",
      "Incorreta. Um roteador encaminha pacotes entre redes IP segundo sua tabela de roteamento e políticas, permitindo comunicação entre sub-redes distintas.",
      "Correta. É a exceção: switch comum de camada dois encaminha quadros na LAN; roteamento entre sub-redes exige função de camada três apropriada."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-17-004-04",
      "moduleId": "INF-17",
      "subtopicId": "INF-17-004",
      "topic": "Protocolos e serviços: SMTP, IMAP, FTP, HTTPS",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Ao relacionar protocolos às suas funções, as correspondências a seguir são corretas, EXCETO:",
      "options": [
        "SFTP — o mesmo protocolo que FTP tradicional, bastando adicionar prefixo HTTP.",
        "SMTP — envio ou retransmissão de mensagens de correio.",
        "HTTPS — acesso a recursos HTTP com proteção da conexão via TLS.",
        "IMAP — acesso e sincronização de e-mail mantido no servidor."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: SFTP é protocolo distinto associado a SSH; não é FTP com HTTP ou HTTPS.",
        "Incorreta: SMTP participa do transporte de e-mail.",
        "Incorreta: A sigla indica HTTP transportado sob TLS.",
        "Incorreta: IMAP permite consultar e organizar mensagens do servidor."
      ],
      "explanation": "A exceção confunde SFTP com FTP/HTTPS; SFTP tem arquitetura distinta. SMTP é usado para envio/transporte de e-mail; IMAP para acesso a mensagens no servidor; FTP transfere arquivos sem criptografia nativa; HTTPS usa HTTP sobre TLS.",
      "concept": "SMTP é usado para envio/transporte de e-mail; IMAP para acesso a mensagens no servidor; FTP transfere arquivos sem criptografia nativa; HTTPS usa HTTP sobre TLS.",
      "trap": "Atenção à armadilha: SMTP participa do transporte de e-mail.",
      "examTip": "Questões pedem função: SMTP envia, IMAP acessa/sincroniza, FTP transfere, HTTPS protege HTTP com TLS; segurança depende da configuração real.",
      "newExample": "Ao escolher tecnologia para mover arquivos, a equipe diferencia FTP tradicional de SFTP, que opera sobre SSH. Acrescentar a sigla HTTP ao nome de um protocolo não transforma seu funcionamento.",
      "challenge": "Um fornecedor afirma que SFTP é simplesmente FTP com um prefixo de nome diferente. Qual diferença conceitual e de protocolo permite contestar a afirmação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-17-004-04",
    "optionComments": [
      "Correta. É a exceção: SFTP é o protocolo de transferência de arquivos sobre SSH, distinto do FTP tradicional e de HTTP ou HTTPS.",
      "Incorreta. SMTP é utilizado no envio e retransmissão de mensagens eletrônicas entre componentes de correio, diferentemente dos protocolos de consulta à caixa postal.",
      "Incorreta. HTTPS emprega HTTP com proteção criptográfica da conexão por TLS, oferecendo confidencialidade e integridade em trânsito conforme a implementação.",
      "Incorreta. IMAP permite consultar e gerenciar mensagens mantidas no servidor, sincronizando estados de pastas e mensagens entre clientes compatíveis."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-17-005-04",
      "moduleId": "INF-17",
      "subtopicId": "INF-17-005",
      "topic": "Diagnóstico básico e situações de conectividade",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "São etapas prudentes de um diagnóstico básico em órgão público, EXCETO:",
      "options": [
        "Registrar mensagem de erro, horário e alcance da falha.",
        "Alterar simultaneamente roteador, firewall e DNS sem autorização para acelerar testes.",
        "Comparar funcionamento de rede local e serviços externos.",
        "Consultar avisos da TI antes de modificar configurações."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Evidências permitem diferenciar problema local de incidente abrangente.",
        "Correta: Mudanças indiscriminadas podem causar novos problemas e violar políticas institucionais.",
        "Incorreta: A comparação ajuda a localizar a dependência afetada.",
        "Incorreta: Políticas e comunicados podem explicar indisponibilidade temporária."
      ],
      "explanation": "A exceção é mudar vários componentes críticos sem análise, autorização e registro. Um diagnóstico eficiente compara sintomas e testa hipóteses por camadas, sem atribuir toda falha ao provedor de internet.",
      "concept": "Um diagnóstico eficiente compara sintomas e testa hipóteses por camadas, sem atribuir toda falha ao provedor de internet.",
      "trap": "Atenção à armadilha: Evidências permitem diferenciar problema local de incidente abrangente.",
      "examTip": "Diagnostique por escopo: enlace, IP/gateway, DNS, aplicação e autorização; um único teste raramente confirma causa definitiva.",
      "newExample": "Diante de queda intermitente de um sistema, a equipe registra horários, verifica o alcance da falha e encaminha informações ao suporte. Evita modificar roteador, DNS e firewall ao mesmo tempo sem autorização.",
      "challenge": "Uma pessoa propõe mudar três configurações críticas simultaneamente para descobrir a causa de uma instabilidade. Por que a prática prejudica a rastreabilidade e qual procedimento institucional é mais seguro?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-17-005-04",
    "optionComments": [
      "Incorreta. Registrar horário, erro e alcance fornece evidências para localizar a falha e permite comparar sintomas sem modificar imediatamente a infraestrutura.",
      "Correta. É a exceção: mudanças simultâneas e não autorizadas dificultam isolar causas, podem ampliar a indisponibilidade e violar procedimentos de controle.",
      "Incorreta. Comparar acesso a recursos locais e serviços externos ajuda a distinguir problemas da LAN, resolução de nomes ou conectividade externa.",
      "Incorreta. Consultar avisos da TI permite identificar manutenção ou falha conhecida e confirmar quais intervenções são autorizadas antes de modificar configurações."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-12-005-03",
      "moduleId": "INF-12",
      "subtopicId": "INF-12-005",
      "topic": "Recursos e diferenças por navegador e versão",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um portal do órgão funciona em Chrome e Firefox compatíveis. Qual conclusão reflete corretamente os navegadores modernos?",
      "options": [
        "Serviços web podem funcionar em navegadores de diferentes fabricantes, conforme compatibilidade.",
        "O Microsoft Edge não permite abrir serviços hospedados fora da Microsoft.",
        "Serviços do Google só podem abrir no Google Chrome.",
        "O Firefox não possui abas, histórico ou recursos de privacidade."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: O padrão web permite acesso cruzado, embora alguns recursos possam variar conforme versão.",
        "Incorreta: Navegadores acessam muitos domínios e serviços de provedores diferentes.",
        "Incorreta: A vinculação do fabricante não impede uso de serviços web em outros navegadores compatíveis.",
        "Incorreta: Firefox dispõe dessas funcionalidades comuns a navegadores modernos."
      ],
      "explanation": "Um serviço web pode funcionar em navegadores de fabricantes diferentes quando utiliza recursos compatíveis e as permissões necessárias estão disponíveis. Isso não obriga que as interfaces dos navegadores sejam iguais nem garante funcionamento sem testar a aplicação.",
      "concept": "Os três navegadores compartilham funções essenciais, mas mudam nomenclatura, integração e interface de acordo com versão, plataforma e políticas.",
      "trap": "Navegadores acessam muitos domínios e serviços de provedores diferentes.",
      "examTip": "A compatibilidade depende de padrões web, versões e políticas, não da coincidência entre marcas de navegador e sistema.",
      "newExample": "O servidor consulta o mesmo edital nos navegadores Chrome e Firefox instalados em equipamentos distintos.",
      "challenge": "Que teste faria antes de afirmar que determinada funcionalidade específica funciona em todos os navegadores?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-12-005-03",
    "optionComments": [
      "Correta. Serviços baseados em tecnologias web compatíveis podem funcionar em navegadores de diferentes fabricantes, dependendo dos requisitos da aplicação e permissões.",
      "Incorreta. Microsoft Edge é navegador de uso geral e pode acessar serviços de outros fornecedores, sujeito à disponibilidade, compatibilidade e políticas aplicáveis.",
      "Incorreta. Serviços web do Google não dependem necessariamente do Chrome; outros navegadores compatíveis podem oferecer acesso conforme os requisitos de cada serviço.",
      "Incorreta. Firefox oferece recursos como abas, histórico e controles de privacidade; sua existência não depende de utilizar o mesmo fabricante do portal."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT111_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut111(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-111 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-111 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-111 contém IDs órfãos');return result;}
