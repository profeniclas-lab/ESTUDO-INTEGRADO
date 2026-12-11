/** Fase 2E.2 — RAC 06/07. */
export const EDITORIAL_06 = {
  "Q-REAL-RAC-L06-0001": {
    "expected": {
      "id": "Q-REAL-RAC-L06-0001",
      "moduleId": "RAC-10",
      "subtopicId": "RAC-10-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Associação por restrições",
      "stem": "Em um laboratório do IFSP, três técnicos — “A”, “B” e “C” — trabalham em turnos distintos – manhã, tarde e noite – e são responsáveis por setores diferentes – Química, Física e Biologia. Sabe-se que: I. “A” não trabalha à tarde. II. O responsável pelo setor de Física trabalha no turno da noite. III. “C” não trabalha à noite e não atua na Química. Com base apenas nessas informações, assinale a única alternativa que mostra uma possível associação correta de cada técnico ao seu turno e setor.",
      "options": [
        "A – noite – Química; B – tarde – Física; C – manhã – Biologia.",
        "A – manhã – Química; B – noite – Física; C – tarde – Biologia.",
        "A – tarde – Biologia; B – manhã – Física; C – noite – Química.",
        "A – manhã – Biologia; B – tarde – Química; C – noite – Física."
      ],
      "answer": 1,
      "optionComments": [
        "Física está à tarde, violando II.",
        "Satisfaz I, II e III.",
        "A está à tarde, Física de manhã e C à noite/Química.",
        "C trabalha à noite, violando III."
      ],
      "explanation": "Teste as três pistas em cada alternativa. A não pode estar à tarde; Física deve estar à noite; C não pode estar à noite nem em Química. Em B, A está manhã/Química, B noite/Física e C tarde/Biologia: todas são satisfeitas. A questão pede uma associação possível entre as alternativas, não prova de unicidade global.",
      "concept": "Restrições simultâneas devem ser satisfeitas juntas.",
      "trap": "Escolher opção que satisfaz apenas uma pista.",
      "examTip": "Elimine uma alternativa assim que violar uma condição.",
      "newExample": "Se A não usa azul e B usa verde, A vermelho e B verde é possível.",
      "challenge": "A não trabalha à tarde; B trabalha à noite. Em turnos distintos manhã/tarde/noite, onde está A?",
      "desafioResposta": "Manhã.",
      "banca": "IFSP",
      "orgao": "Instituto Federal de São Paulo",
      "ano": 2025,
      "prova": "Edital 229/2025; versão não informada",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 18,
      "fonte": {
        "arquivo": "if-sp-2025-if-sp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote9_IFSP_questoes.txt",
        "pagina": "6, 7",
        "anoTXT": "Não confirmado (edital 2025; gabarito de 20/01/2026)",
        "disciplinaOriginal": "Não informado; classificação para o repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "if-sp-2025-if-sp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/142299/if-sp-2025-if-sp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "Gabarito definitivo IFSP de 20/01/2026, cargo Assistente em Administração, conferido no PDF público."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      }
    },
    "optionComments": [
      "A está à noite e C respeita suas restrições, mas B atua em Física durante a tarde. Isso viola a pista II, que reserva Física ao turno noturno.",
      "A trabalha de manhã em Química, B à noite em Física e C à tarde em Biologia. As três restrições são satisfeitas; basta uma associação possível entre as opções.",
      "A trabalha à tarde, contrariando I; Física está de manhã, contrariando II; C trabalha à noite e em Química, contrariando simultaneamente as duas partes de III.",
      "A não está à tarde e Física está à noite, porém C é colocado no turno noturno. Essa atribuição viola a pista III."
    ]
  },
  "Q-REAL-RAC-L06-0002": {
    "expected": {
      "id": "Q-REAL-RAC-L06-0002",
      "moduleId": "RAC-05",
      "subtopicId": "RAC-05-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Negação da conjunção",
      "stem": "A proposição “O campus atualizou o sistema e enviou os dados à Reitoria” é negada corretamente por:",
      "options": [
        "O campus atualizou o sistema ou não enviou os dados à Reitoria.",
        "O campus enviou os dados à Reitoria, mas não atualizou o sistema.",
        "O campus não atualizou o sistema e não enviou os dados à Reitoria.",
        "O campus não atualizou o sistema ou não enviou os dados à Reitoria."
      ],
      "answer": 3,
      "optionComments": [
        "P∨¬Q não nega a conjunção: é verdadeira quando P e Q são verdadeiras.",
        "Q∧¬P é só um dos casos de falha.",
        "¬P∧¬Q exige falha nas duas ações, restrição indevida.",
        "¬P∨¬Q é a negação exata."
      ],
      "explanation": "P=atualizou o sistema; Q=enviou os dados. A frase é P∧Q. Pela lei de De Morgan, ¬(P∧Q)=¬P∨¬Q. Basta que ao menos uma ação não tenha sido feita.",
      "concept": "Negar E produz OU entre as negações.",
      "trap": "Negar os termos mantendo E.",
      "examTip": "Lembre que a conjunção só é verdadeira com duas parcelas verdadeiras.",
      "newExample": "Negação de “leu e assinou”: não leu ou não assinou.",
      "challenge": "Negue “Ana chegou e telefonou”.",
      "desafioResposta": "Ana não chegou ou não telefonou.",
      "banca": "IFSP",
      "orgao": "Instituto Federal de São Paulo",
      "ano": 2025,
      "prova": "Edital 229/2025; versão não informada",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 20,
      "fonte": {
        "arquivo": "if-sp-2025-if-sp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote9_IFSP_questoes.txt",
        "pagina": "7",
        "anoTXT": "Não confirmado (edital 2025; gabarito de 20/01/2026)",
        "disciplinaOriginal": "Não informado; classificação para o repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "D",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "if-sp-2025-if-sp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/142299/if-sp-2025-if-sp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "Gabarito definitivo IFSP de 20/01/2026, cargo Assistente em Administração, conferido no PDF público."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      }
    },
    "optionComments": [
      "P∨¬Q não nega corretamente P∧Q: se P e Q forem verdadeiras, P∨¬Q será verdadeira, mas a negação da conjunção deve ser falsa.",
      "Q∧¬P cobre apenas a situação em que os dados foram enviados sem atualização. A negação também é verdadeira quando somente o envio falha ou quando ambas as ações falham.",
      "¬P∧¬Q exige que atualização e envio tenham falhado simultaneamente. Basta uma das duas ações não ocorrer para que a conjunção original seja falsa.",
      "Pela lei de De Morgan, ¬(P∧Q)=¬P∨¬Q. A negação é verdadeira se faltar atualização, envio ou ambos; o OU é inclusivo."
    ]
  },
  "Q-REAL-RAC-L06-0003": {
    "expected": {
      "id": "Q-REAL-RAC-L06-0003",
      "moduleId": "RAC-07",
      "subtopicId": "RAC-07-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Exatamente um dos dois conjuntos",
      "stem": "A Secretaria de Administração abriu reembolso da taxa de inscrição de um curso de aprimoramento. Para deferimento, cada solicitante deve anexar a nota fiscal do curso e/ou o comprovante de pagamento. Os solicitantes podem anexar um ou ambos os documentos. No fechamento do mês, registrou-se o seguinte cenário: • 180 anexaram nota fiscal; • 160 anexaram o comprovante de pagamento; e • 100 anexaram os dois documentos. De acordo com essas informações, quantos solicitantes apresentaram exatamente um dos dois documentos?",
      "options": [
        "140.",
        "160.",
        "240.",
        "260."
      ],
      "answer": 0,
      "optionComments": [
        "140 soma somente os dois grupos exclusivos.",
        "160 inclui pessoas com ambos no conjunto dos comprovantes.",
        "240 conta a união (inclui quem anexou ambos).",
        "260 não é o número exclusivo nem a união."
      ],
      "explanation": "Somente nota: 180−100=80. Somente comprovante: 160−100=60. Total exatamente um: 80+60=140. Equivalentemente, 180+160−2×100=140.",
      "concept": "Para exatamente um, subtraia a interseção duas vezes da soma.",
      "trap": "Confundir união com diferença simétrica.",
      "examTip": "Separe as regiões do diagrama de Venn.",
      "newExample": "A=30, B=20, ambos=10: exatamente um=30.",
      "challenge": "A=25, B=15, ambos=5: exatamente um?",
      "desafioResposta": "30.",
      "banca": "Instituto Consulplan",
      "orgao": "Prefeitura de Manaus — SEMED",
      "ano": 2025,
      "prova": "Tipo 1 — Branca — manhã",
      "cargo": "Técnico Municipal – Assistente de Administração",
      "numeroQuestao": 15,
      "fonte": {
        "arquivo": "instituto-consulplan-2025-prefeitura-de-manaus-am-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote9_MANAUS_questoes.txt",
        "pagina": "6",
        "anoTXT": "Não confirmado (edital 1/2025)",
        "disciplinaOriginal": "Não informado; classificação para o repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "instituto-consulplan-2025-prefeitura-de-manaus-am-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/146118/instituto-consulplan-2025-prefeitura-de-manaus-am-professor-nivel-superior-lingua-inglesa-gabarito.pdf#page=51",
        "conferencia": "Gabarito pós-recurso, tipo 1 branca, cargo Técnico Municipal – Assistente de Administração, conferido no PDF público."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      }
    },
    "optionComments": [
      "Somente nota fiscal: 180−100=80. Somente comprovante: 160−100=60. Somando as regiões exclusivas, 80+60=140 solicitantes apresentaram exatamente um documento.",
      "160 é o total que anexou comprovante, incluindo cem que também anexaram nota fiscal. A pergunta exclui os que entregaram ambos.",
      "240 é o tamanho da união: 180+160−100. Inclui os cem solicitantes com ambos os documentos, que devem ser retirados para obter 140.",
      "260 não resulta das regiões exclusivas, que são 80 e 60. A soma bruta de 340 conta a interseção duas vezes; subtraindo 200, restam 140."
    ]
  },
  "Q-REAL-RAC-L06-0004": {
    "expected": {
      "id": "Q-REAL-RAC-L06-0004",
      "moduleId": "RAC-07",
      "subtopicId": "RAC-07-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Complementar da união",
      "stem": "Em uma escola, 60 servidores foram convidados a participar de dois cursos de capacitação. Destes, 40 fizeram o curso de Excel e 30 fizeram o curso de primeiros-socorros. Sabe-se que 12 servidores fizeram ambos os cursos. Tendo em vista que as capacitações não eram obrigatórias, a quantidade de servidores que não fizeram nenhum dos dois cursos é:",
      "options": [
        "2.",
        "3.",
        "4.",
        "5."
      ],
      "answer": 0,
      "optionComments": [
        "2 é o total fora da união.",
        "3 deixaria somente 57 participantes.",
        "4 deixaria 56 participantes.",
        "5 deixaria 55 participantes."
      ],
      "explanation": "A união vale 40+30−12=58. Como são 60 convidados, nenhum =60−58=2. Conferência: só Excel 28, só primeiros-socorros 18, ambos 12; soma 58.",
      "concept": "Inclusão-exclusão corrige dupla contagem da interseção.",
      "trap": "Somar 40+30 sem descontar quem fez ambos.",
      "examTip": "Calcule união antes do complementar.",
      "newExample": "Em 50 pessoas, A=30,B=20, ambos=10: nenhum=10.",
      "challenge": "Em 80, A=40,B=35, ambos=15: nenhum?",
      "desafioResposta": "20.",
      "banca": "Instituto Consulplan",
      "orgao": "Prefeitura de Manaus — SEMED",
      "ano": 2025,
      "prova": "Tipo 1 — Branca — manhã",
      "cargo": "Técnico Municipal – Assistente de Administração",
      "numeroQuestao": 17,
      "fonte": {
        "arquivo": "instituto-consulplan-2025-prefeitura-de-manaus-am-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote9_MANAUS_questoes.txt",
        "pagina": "6",
        "anoTXT": "Não confirmado (edital 1/2025)",
        "disciplinaOriginal": "Não informado; classificação para o repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "instituto-consulplan-2025-prefeitura-de-manaus-am-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/146118/instituto-consulplan-2025-prefeitura-de-manaus-am-professor-nivel-superior-lingua-inglesa-gabarito.pdf#page=51",
        "conferencia": "Gabarito pós-recurso, tipo 1 branca, cargo Técnico Municipal – Assistente de Administração, conferido no PDF público."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      }
    },
    "optionComments": [
      "Pela inclusão-exclusão, 40+30−12=58 servidores fizeram ao menos um curso. Como foram convidados 60, o complemento é 60−58=2.",
      "Três ausentes implicariam 57 participantes em pelo menos um curso. A união calculada a partir das duas turmas e sua interseção é 58.",
      "Quatro ausentes significariam 56 na união. Entretanto, 28 fizeram somente Excel, 18 somente primeiros-socorros e 12 ambos, totalizando 58.",
      "Cinco ausentes implicariam 55 participantes. A interseção de doze deve ser descontada uma vez da soma de setenta, deixando 58 participantes e dois ausentes."
    ]
  },
  "Q-REAL-RAC-L06-0005": {
    "expected": {
      "id": "Q-REAL-RAC-L06-0005",
      "moduleId": "RAC-14",
      "subtopicId": "RAC-14-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Preenchimento de matriz por índices",
      "stem": "Certa escola está organizando uma feira de ciências que durará 3 dias e pretende construir uma tabela que represente a quantidade esperada de visitantes em cada turno (manhã, tarde e noite) durante todo o evento. Para estimar o número de visitantes, a coordenação decidiu utilizar a seguinte lei de formação para preencher uma matriz A₃×₃: aᵢⱼ = 2i + j em que: • i representa o dia (1°, 2° e 3°); • j representa o turno (1 = manhã; 2 = tarde; e 3 = noite); e • aᵢⱼ representa a estimativa de pessoas no dia i no turno j. Pode-se afirmar que a matriz que indica a estimativa de pessoas nesses três dias de evento será:",
      "options": [
        "[[3, 4, 2], [7, 8, 7], [7, 6, 9]]",
        "[[3, 4, 5], [5, 6, 7], [7, 8, 9]]",
        "[[3, 4, 3], [5, 5, 7], [7, 2, 9]]",
        "[[3, 4, 1], [5, 2, 7], [7, 5, 9]]"
      ],
      "answer": 1,
      "optionComments": [
        "A erra a(1,3), que deve ser 5.",
        "B satisfaz a regra em todas as posições.",
        "C erra a(1,3), cujo valor é 5.",
        "D erra a(1,3), cujo valor é 5."
      ],
      "explanation": "Para i=1, j=1,2,3: 2+j produz 3,4,5. Para i=2, 4+j dá 5,6,7. Para i=3, 6+j dá 7,8,9. Em cada linha, os valores crescem 1; ao descer uma linha, crescem 2. Apenas B tem as nove entradas corretas.",
      "concept": "Índice i indica linha e j coluna; substitua ambos na expressão.",
      "trap": "Inverter os índices.",
      "examTip": "Preencha cada linha mantendo i fixo.",
      "newExample": "Com a(i,j)=3i+j, linha i=2 e colunas 1,2: 7,8.",
      "challenge": "Calcule a(3,2) para a(i,j)=4i−j.",
      "desafioResposta": "10.",
      "banca": "Instituto Consulplan",
      "orgao": "Prefeitura de Manaus — SEMED",
      "ano": 2025,
      "prova": "Tipo 1 — Branca — manhã",
      "cargo": "Técnico Municipal – Assistente de Administração",
      "numeroQuestao": 18,
      "fonte": {
        "arquivo": "instituto-consulplan-2025-prefeitura-de-manaus-am-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote9_MANAUS_questoes.txt",
        "pagina": "7",
        "anoTXT": "Não confirmado (edital 1/2025)",
        "disciplinaOriginal": "Não informado; classificação para o repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "instituto-consulplan-2025-prefeitura-de-manaus-am-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/146118/instituto-consulplan-2025-prefeitura-de-manaus-am-professor-nivel-superior-lingua-inglesa-gabarito.pdf#page=51",
        "conferencia": "Gabarito pós-recurso, tipo 1 branca, cargo Técnico Municipal – Assistente de Administração, conferido no PDF público."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      }
    },
    "optionComments": [
      "A posição (1,3) deveria ser 2×1+3=5, não 2. Também há erros em outras entradas, como (2,1), que deveria valer 5 em vez de 7.",
      "Substitua i e j na expressão 2i+j. As linhas são (3,4,5), (5,6,7) e (7,8,9). Cada avanço de coluna soma um e cada avanço de linha soma dois.",
      "A entrada (1,3) é 5, não 3; (2,2) é 6, não 5; (3,2) é 8, não 2. A matriz viola a lei de formação.",
      "A entrada (1,3) deveria ser 5, (2,2) deveria ser 6 e (3,2) deveria ser 8. Os valores 1, 2 e 5 nessas posições estão incorretos."
    ]
  },
  "Q-REAL-RAC-L07-0001": {
    "expected": {
      "id": "Q-REAL-RAC-L07-0001",
      "moduleId": "RAC-05",
      "subtopicId": "RAC-05-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Negação de condicional",
      "stem": "Assinale a alternativa que apresenta uma negação lógica da seguinte proposição: Se o meu estudo foi eficiente, então não há motivo de preocupação.",
      "options": [
        "Se há motivo de preocupação, então o meu estudo não foi eficiente.",
        "O meu estudo não foi eficiente e há motivo de preocupação.",
        "Se o meu estudo não foi eficiente, então há motivo de preocupação.",
        "O meu estudo foi eficiente ou não há motivo de preocupação.",
        "O meu estudo foi eficiente e há motivo de preocupação."
      ],
      "answer": 4,
      "optionComments": [
        "É a contrapositiva, equivalente à original.",
        "Nega o antecedente indevidamente.",
        "É a inversa, não a negação.",
        "Disjunção não é a negação.",
        "P∧¬Q é a negação correta."
      ],
      "explanation": "Se P=estudo eficiente e Q=não há preocupação, a negação de P→Q é P∧¬Q: estudo eficiente e há preocupação.",
      "concept": "A implicação é falsa somente em V→F.",
      "trap": "Negar simultaneamente antecedente e consequente.",
      "examTip": "Mantenha P e negue Q, com e.",
      "newExample": "Negar se chove, então levo guarda-chuva: chove e não levo.",
      "challenge": "Negue se treino, então melhoro.",
      "desafioResposta": "Treino e não melhoro.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 21,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "10",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "E",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 4,
        "resolucaoIndex": 4
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
    },
    "optionComments": [
      "Se P significa estudo eficiente e R preocupação, a original é P→¬R. A alternativa R→¬P é sua contrapositiva, portanto equivalente, não sua negação.",
      "¬P∧R afirma ineficiência e preocupação. A condicional original é falsa justamente quando P é verdadeira e ¬R falsa; negar o antecedente não produz essa situação.",
      "¬P→R é a inversa de P→¬R. Com P verdadeira e R falsa, a inversa é verdadeira por antecedente falso, mas a negação pretendida é falsa.",
      "P∨¬R não exige simultaneamente estudo eficiente e preocupação. Se P e ¬R forem verdadeiras, a disjunção é verdadeira, mas a condicional original também é verdadeira.",
      "A negação de P→¬R é P∧¬(¬R)=P∧R. Afirma estudo eficiente e existência de preocupação, exatamente a única situação em que a original é falsa."
    ]
  },
  "Q-REAL-RAC-L07-0002": {
    "expected": {
      "id": "Q-REAL-RAC-L07-0002",
      "moduleId": "RAC-07",
      "subtopicId": "RAC-07-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Inclusão e interseção de conjuntos",
      "stem": "Considere verdadeiras as proposições: • Alguns encanadores são pedreiros. • Todos os pedreiros são pintores. A partir dessas proposições, é necessariamente verdadeiro que",
      "options": [
        "todos os encanadores são pedreiros.",
        "os pedreiros que não são encanadores não são pintores.",
        "existe algum pintor que é encanador.",
        "qualquer pintor que é pedreiro, é encanador.",
        "os encanadores que não são pedreiros não são pintores."
      ],
      "answer": 2,
      "optionComments": [
        "Alguns não significa todos.",
        "Todo pedreiro é pintor, inclusive os não encanadores.",
        "O indivíduo comum garante a existência.",
        "Não se conclui que todo pedreiro seja encanador.",
        "Não se sabe se os outros encanadores são pintores."
      ],
      "explanation": "Existe um encanador pedreiro. Como todo pedreiro é pintor, esse mesmo indivíduo é pintor e encanador.",
      "concept": "Interseção não vazia com subconjunto de uma terceira classe garante interseção com ela.",
      "trap": "Converter alguns em todos.",
      "examTip": "Use um indivíduo testemunha.",
      "newExample": "Alguns músicos são professores; todo professor é graduado: alguns músicos são graduados.",
      "challenge": "Alguns A são B; todo B é C. Existe A que é C?",
      "desafioResposta": "Sim.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 22,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "10",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
    },
    "optionComments": [
      "Alguns encanadores são pedreiros significa existência de pelo menos um indivíduo comum. Não significa que o conjunto inteiro dos encanadores esteja contido no dos pedreiros.",
      "Todos os pedreiros são pintores, inclusive aqueles que não são encanadores. A alternativa contradiz a inclusão dos pedreiros no conjunto de pintores se houver tais indivíduos.",
      "Existe pelo menos um encanador que é pedreiro. Como todo pedreiro é pintor, esse mesmo indivíduo pertence também ao conjunto de pintores. Logo existe pintor encanador.",
      "Um pintor pedreiro não precisa ser encanador: a primeira premissa só assegura que alguns encanadores são pedreiros. Pode haver pedreiros pintores fora do conjunto de encanadores.",
      "Um encanador não pedreiro pode ser pintor sem contrariar as premissas. A inclusão dos pedreiros entre pintores não determina a situação de quem não é pedreiro."
    ]
  },
  "Q-REAL-RAC-L07-0003": {
    "expected": {
      "id": "Q-REAL-RAC-L07-0003",
      "moduleId": "RAC-10",
      "subtopicId": "RAC-10-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Dedução por disjunções e hipótese",
      "stem": "Considere como verdadeiras as afirmações: • Aline é advogada ou Bernardo é bombeiro. • Bernardo não é bombeiro ou Davi é desenhista. • Aline não é advogada ou Cleide é contadora. • Davi não é desenhista. A partir dessas informações, é logicamente correto afirmar que",
      "options": [
        "se Davi não é desenhista, então Bernardo é bombeiro.",
        "Aline é advogada se, e somente se, Bernardo é bombeiro.",
        "Cleide não é contadora ou Davi é desenhista.",
        "se Bernardo é bombeiro, então Aline não é advogada.",
        "se Davi não é desenhista, então Aline é advogada e Cleide não é contadora."
      ],
      "answer": 3,
      "optionComments": [
        "Antecedente V e consequente F: falsa.",
        "A e B têm valores diferentes.",
        "¬C e D são ambos falsos.",
        "Antecedente falso torna a condicional verdadeira.",
        "A∧¬C é falso e ¬D é verdadeiro."
      ],
      "explanation": "Davi é falso; ¬B∨D implica B falso. A∨B implica A verdadeiro; ¬A∨C implica C verdadeiro. Assim A=V,B=F,C=V,D=F. A condicional B→¬A é verdadeira por antecedente falso.",
      "concept": "Uma condicional com antecedente falso é verdadeira.",
      "trap": "Tratar implicação como afirmação de seu antecedente.",
      "examTip": "Propague valores a partir do dado explícito.",
      "newExample": "P∨Q e ¬Q implicam P.",
      "challenge": "Se P=F e Q=V, P→¬Q é V ou F?",
      "desafioResposta": "V.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 23,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "10",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "D",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
    },
    "optionComments": [
      "Davi é falso; ¬B∨D obriga B falso. A condicional ¬D→B fica V→F, portanto é falsa, e não conclusão das premissas.",
      "Como D=F, obtemos B=F; de A∨B segue A=V. A bicondicional A↔B tem valores diferentes nos dois lados e é falsa.",
      "De B=F segue A=V e então C=V por ¬A∨C. A expressão ¬C∨D fica F∨F, portanto é falsa.",
      "Das premissas: D=F, B=F, A=V e C=V. A condicional B→¬A é F→F, verdadeira na lógica material, pois antecedente falso não torna implicação falsa.",
      "Com D=F, ¬D é verdadeira. A=V e C=V, então A∧¬C é falsa; a condicional V→F é falsa."
    ]
  },
  "Q-REAL-RAC-L07-0004": {
    "expected": {
      "id": "Q-REAL-RAC-L07-0004",
      "moduleId": "RAC-08",
      "subtopicId": "RAC-08-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Posições em blocos numéricos",
      "stem": "Na sequência de números, criada com um padrão lógico aritmético: 21, 7, 14, 24, 8, 16, 27, 9, 18, 30, 10, 20, 33, 11, …, o número 30 aparece três vezes: na posição 10, na posição i e na posição j. A soma i + j é igual a",
      "options": [
        "65.",
        "76.",
        "89.",
        "98.",
        "102."
      ],
      "answer": 3,
      "optionComments": [
        "65 não soma 27 e 71.",
        "76 não é a soma.",
        "89 não é a soma.",
        "98=27+71.",
        "102 não é a soma."
      ],
      "explanation": "Os blocos são (3k,k,2k), k=7,8,... . As posições são 3(k−7)+1, +2, +3. O 30 ocorre em 3k com k=10 (posição 10), em 2k com k=15 (27) e em k=30 (71); soma=98.",
      "concept": "Identifique padrões por blocos e associe índice ao termo.",
      "trap": "Contar a posição inicial como zero.",
      "examTip": "Escreva a posição de cada elemento do bloco.",
      "newExample": "Blocos (k,2k), k=1,...: 6 aparece nas posições 6 e 11.",
      "challenge": "Em (k,3k), k=1,..., onde ocorre 9?",
      "desafioResposta": "Posições 6 e 17.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 24,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "10",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "D",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
    },
    "optionComments": [
      "Agrupe a sequência em (3k,k,2k) para k≥7. O 30 surge em k=10, k=15 e k=30, nas posições 10, 27 e 71; 65 não é a soma pedida.",
      "As duas ocorrências posteriores são a terceira posição do bloco k=15 e a segunda posição do bloco k=30. Calculando 3×8+3=27 e 3×23+2=71, a soma é 98, não 76.",
      "A posição de 2k=30 é 27, e a posição de k=30 é 71. Somar 89 implicaria deslocar incorretamente os índices dos blocos ou posições internas.",
      "Cada bloco (3k,k,2k) começa em 3(k−7)+1. Para 2k=30, a posição é 3(15−7)+3=27; para k=30, é 3(30−7)+2=71. Soma=98.",
      "102 excede em quatro a soma correta. O bloco k=15 fornece 30 na terceira posição, e k=30 na segunda, produzindo 27+71=98."
    ]
  },
  "Q-REAL-RAC-L07-0005": {
    "expected": {
      "id": "Q-REAL-RAC-L07-0005",
      "moduleId": "RAC-05",
      "subtopicId": "RAC-05-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Negação de conjunção quantificada",
      "stem": "Assinale a alternativa que apresenta uma negação lógica da seguinte proposição: Todos os cães são amigáveis e alguns gatos são ariscos.",
      "options": [
        "Não há cão amigável e alguns gatos não são ariscos.",
        "Há pelo menos um cão que não é amigável ou nenhum gato é arisco.",
        "Qualquer cão não é amigável ou todos os gatos são ariscos.",
        "Todos os cães não são amigáveis ou há pelo menos um gato que não é arisco.",
        "Se não há cão amigável, então os gatos são ariscos."
      ],
      "answer": 1,
      "optionComments": [
        "Negações fortes/fracas incorretas e mantém e.",
        "É a negação por De Morgan e quantificadores.",
        "Troca os quantificadores de forma incorreta.",
        "Todos não não equivale a nem todos.",
        "Condicional não corresponde à negação."
      ],
      "explanation": "Negue cada componente e troque e por ou: não todo cão amigável = existe cão não amigável; não algum gato arisco = nenhum gato arisco.",
      "concept": "¬(P∧Q)=¬P∨¬Q e ¬∀=∃¬, ¬∃=∀¬.",
      "trap": "Confundir nenhum com nem todos.",
      "examTip": "Negue cada quantificador separadamente.",
      "newExample": "Negar todos estudam: alguém não estuda.",
      "challenge": "Negue alguns livros são novos.",
      "desafioResposta": "Nenhum livro é novo.",
      "banca": "VUNESP",
      "orgao": "Universidade Federal de São Paulo (UNIFESP)",
      "ano": 2026,
      "prova": "001 — opção 001 — UFSP2501",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 25,
      "fonte": {
        "arquivo": "vunesp-2026-unifesp-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIFESP_questoes.txt",
        "pagina": "10",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "desconhecido (etapa não explicitada)",
        "arquivoGabarito": "vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/147010/vunesp-2026-unifesp-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "observacaoTecnicaGabarito": "PDF VUNESP UFSP2501, opção 001, prova 01/03/2026, letras conferidas; etapa do gabarito não identificada."
    },
    "optionComments": [
      "Negar todos os cães são amigáveis exige apenas um cão não amigável, não ausência total de cães amigáveis. A negação da conjunção deve usar OU, não E.",
      "Negue os quantificadores e aplique De Morgan: ¬∀ cão amigável equivale a existir cão não amigável; ¬∃ gato arisco equivale a nenhum gato arisco. Una as duas negações por OU.",
      "Qualquer cão não amigável é afirmação universal mais forte que a existência de um contraexemplo. Além disso, negar alguns gatos ariscos produz nenhum gato arisco, não todos ariscos.",
      "Todos os cães não amigáveis é mais forte que não todos amigáveis. Pelo menos um gato não arisco também não nega a existência de algum gato arisco, pois ambos podem coexistir.",
      "A alternativa usa condicional e não a disjunção exigida por De Morgan. É possível haver cães amigáveis e gatos ariscos, situação em que a condicional proposta pode ser verdadeira embora a negação original seja falsa."
    ]
  },
  "Q-REAL-RAC-L07-0006": {
    "expected": {
      "id": "Q-REAL-RAC-L07-0006",
      "moduleId": "RAC-07",
      "subtopicId": "RAC-07-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "União de dois conjuntos",
      "stem": "O setor de assistência estudantil da UNIRIO realizou um levantamento sobre os benefícios recebidos por 120 discentes. Verificou-se que 65 recebem auxílio-alimentação, 45 recebem auxílio-transporte e 20 recebem ambos os auxílios. Considerando apenas os dados listados, quantos desses discentes não recebem nenhum dos dois auxílios citados?",
      "options": [
        "10.",
        "20.",
        "30.",
        "40.",
        "50."
      ],
      "answer": 2,
      "optionComments": [
        "10 resulta de subtrair os grupos sem corrigir sobreposição.",
        "20 é a interseção.",
        "30 é o complemento da união.",
        "40 não satisfaz os totais.",
        "50 não satisfaz os totais."
      ],
      "explanation": "Recebem pelo menos um auxílio=65+45−20=90. Nenhum=120−90=30.",
      "concept": "Inclusão-exclusão impede contar a interseção duas vezes.",
      "trap": "Subtrair 65 e 45 diretamente.",
      "examTip": "Monte quatro regiões do diagrama.",
      "newExample": "Em 40, A=20, B=15, ambos=5: nenhum=10.",
      "challenge": "Em 50, A=25, B=20, ambos=10: nenhum?",
      "desafioResposta": "15.",
      "banca": "Instituto AOCP",
      "orgao": "Universidade Federal do Estado do Rio de Janeiro (UNIRIO)",
      "ano": 2026,
      "prova": "Tipo 01 — M1972001N",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 21,
      "fonte": {
        "arquivo": "instituto-aocp-2026-unirio-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIRIO_questoes.txt",
        "pagina": "9",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/152927/instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF de gabarito definitivo AOCP, 23/02/2026, página 1, letras e anulação conferidas."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      }
    },
    "optionComments": [
      "Dez seria o complemento de 110, que é a soma 65+45 sem descontar a interseção. Os vinte estudantes com ambos os benefícios foram contados duas vezes.",
      "Vinte é o número que recebe ambos os auxílios, ou seja, a interseção. A questão pede o complemento da união, não a interseção.",
      "Pelo princípio da inclusão-exclusão, 65+45−20=90 recebem pelo menos um auxílio. Dos 120 estudantes, 120−90=30 não recebem nenhum.",
      "Quarenta sem auxílio implicariam somente oitenta na união. Porém há 45 somente alimentação, 25 somente transporte e 20 ambos, totalizando noventa.",
      "Cinquenta sem auxílio significariam setenta na união. As duas contagens, descontada a interseção uma vez, resultam em noventa, logo o complemento é trinta."
    ]
  },
  "Q-REAL-RAC-L07-0008": {
    "expected": {
      "id": "Q-REAL-RAC-L07-0008",
      "moduleId": "RAC-08",
      "subtopicId": "RAC-08-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Diferenças crescentes de dois em dois",
      "stem": "Observe a seguinte sequência numérica: 2, 6, 12, 20, 30, 42, ... O próximo termo dessa sequência representa o número de processos analisados em um dia em determinado departamento da UNIRIO. Qual é esse número?",
      "options": [
        "56.",
        "54.",
        "52.",
        "50.",
        "48."
      ],
      "answer": 0,
      "optionComments": [
        "56 segue a diferença 14.",
        "54 repete a diferença 12.",
        "52 usa diferença 10.",
        "50 usa diferença 8.",
        "48 usa diferença 6."
      ],
      "explanation": "Diferenças: 4,6,8,10,12; seguinte=14. Próximo=42+14=56. Equivale a n(n+1).",
      "concept": "Diferenças de primeira ordem podem formar uma PA.",
      "trap": "Repetir o último incremento.",
      "examTip": "Calcule diferenças antes de extrapolar.",
      "newExample": "1,4,9,16: diferenças 3,5,7; próximo 25.",
      "challenge": "3,8,15,24,35: próximo?",
      "desafioResposta": "48.",
      "banca": "Instituto AOCP",
      "orgao": "Universidade Federal do Estado do Rio de Janeiro (UNIRIO)",
      "ano": 2026,
      "prova": "Tipo 01 — M1972001N",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 29,
      "fonte": {
        "arquivo": "instituto-aocp-2026-unirio-assistente-em-administracao-prova.pdf",
        "arquivoTranscricao": "Lote10_UNIRIO_questoes.txt",
        "pagina": "10",
        "anoTXT": "2026",
        "disciplinaOriginal": "Não informado; classificação para repositório: Matemática e raciocínio lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "definitivo",
        "arquivoGabarito": "instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf (anexo)",
        "urlConferencia": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/152927/instituto-aocp-2026-unirio-assistente-em-administracao-gabarito.pdf",
        "conferencia": "PDF de gabarito definitivo AOCP, 23/02/2026, página 1, letras e anulação conferidas."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      }
    },
    "optionComments": [
      "As diferenças sucessivas são 4,6,8,10,12 e a próxima é 14. Portanto 42+14=56, também obtido pelo sétimo termo 7×8.",
      "54 resulta de repetir o último incremento de 12. A sequência aumenta o incremento de dois em dois, logo o próximo é 14.",
      "52 acrescentaria apenas dez ao termo 42. Os incrementos anteriores são crescentes: após 12 deve vir 14, não um incremento já usado.",
      "50 acrescentaria oito, contrariando o crescimento das diferenças. Os termos podem ser escritos n(n+1); após 6×7 vem 7×8=56.",
      "48 acrescentaria seis ao último termo. A lei n(n+1) exige passar de 6×7 para 7×8, gerando incremento de quatorze."
    ]
  }
};
