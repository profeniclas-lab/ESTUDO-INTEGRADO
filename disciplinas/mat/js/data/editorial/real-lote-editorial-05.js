/** Fase 2E.2 — RAC 02/03/04/05. */
export const EDITORIAL_05 = {
  "Q-REAL-RAC-L02-0001": {
    "expected": {
      "id": "Q-REAL-RAC-L02-0001",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Recíproca e condição necessária",
      "stem": "Entre as proposições listadas, a única cuja recíproca é necessariamente verdadeira é:",
      "options": [
        "se Joca é um cachorro, então tem quatro patas.",
        "se Carlos nasceu em Belo Horizonte, então é mineiro.",
        "se me chamo Beatriz, então meu nome possui sete letras.",
        "se estamos no mês de agosto, então esse mês tem 31 dias.",
        "se estamos no outono, então a próxima estação é o inverno."
      ],
      "answer": 4,
      "optionComments": [
        "Ter quatro patas não implica ser cachorro: um gato também pode ter quatro patas.",
        "Ser mineiro não implica ter nascido em Belo Horizonte: há outras cidades de Minas Gerais.",
        "Ter sete letras não determina o nome Beatriz: Mariana também tem sete.",
        "Janeiro, entre outros meses, também tem 31 dias.",
        "No ciclo usual das estações, o inverno sucede necessariamente o outono."
      ],
      "explanation": "A recíproca de P → Q é Q → P. No ciclo convencional das quatro estações, se a próxima estação é o inverno, a atual é o outono. As demais recíprocas admitem contraexemplos: um gato tem quatro patas; uma pessoa nascida em Uberlândia é mineira; Mariana tem sete letras; janeiro tem 31 dias. Somente a relação entre as estações satisfaz a exigência.",
      "concept": "Recíproca: trocar antecedente e consequente sem negá-los.",
      "trap": "Supor que uma condicional verdadeira garante sua recíproca.",
      "examTip": "Procure um contraexemplo para cada recíproca.",
      "newExample": "Todo quadrado é retângulo, mas nem todo retângulo é quadrado.",
      "challenge": "A recíproca de “se o número é múltiplo de 4, é par” é necessariamente verdadeira?",
      "desafioResposta": "Não. 6 é par, mas não é múltiplo de 4.",
      "banca": "Fundação CEFETMINAS",
      "orgao": "CEFET-MG",
      "ano": 2026,
      "prova": "CEFET-MG 2026 — Assistente em Administração",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 16,
      "fonte": {
        "arquivo": "cefet-mg-2026-cefet-mg-assistente-em-administracao-prova.pdf",
        "arquivoGabarito": "cefet-mg-2026-cefet-mg-assistente-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote5_CEFET_questoes(3).txt",
        "pagina": "11",
        "versao": "TIPO 1",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "E",
        "situacaoTXT": "SITUAÇÃO NÃO INFORMADA NO PDF",
        "conferencia": "Resolução independente coincide com o TXT e com a lista de respostas do espelho Qconcursos (cinco itens RAC, na ordem original); estágio do gabarito original não confirmado.",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/cefet-mg-2026-cefet-mg-assistente-em-administracao/questoes?discipline_ids%5B%5D=4"
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 4,
        "resolucaoIndex": 4
      },
      "observacaoTecnicaGabarito": "O gabarito informado no TXT e no espelho de respostas consultado coincide com a resolução independente. O estágio preliminar ou definitivo não foi confirmado diretamente no PDF oficial."
    },
    "optionComments": [
      "A recíproca seria: se Joca tem quatro patas, então é cachorro. Um gato também pode ter quatro patas, fornecendo contraexemplo à necessidade dessa implicação.",
      "A recíproca afirma que todo mineiro nasceu em Belo Horizonte. Quem nasceu em Uberlândia também é mineiro, mas não nasceu na capital.",
      "A recíproca seria: se meu nome tem sete letras, então me chamo Beatriz. Mariana também possui sete letras, portanto a implicação não é necessária.",
      "A recíproca afirma que um mês de 31 dias é agosto. Janeiro, março e outros meses também possuem 31 dias, invalidando a exclusividade.",
      "No ciclo convencional outono→inverno→primavera→verão→outono, se a próxima estação é inverno, a estação atual necessariamente é outono. A recíproca preserva a verdade."
    ]
  },
  "Q-REAL-RAC-L02-0002": {
    "expected": {
      "id": "Q-REAL-RAC-L02-0002",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Condições encadeadas e contraposição",
      "stem": "Considere como verdadeiras as sentenças a seguir:\n• Todo advogado é criativo.\n• Todas as pessoas criativas não são ansiosas.\n\nA partir dessas sentenças, é correto afirmar que, se Leonardo",
      "options": [
        "é ansioso, então é criativo.",
        "não é criativo, então é ansioso.",
        "não é advogado, então é ansioso.",
        "é ansioso, então não é advogado.",
        "não é criativo, então não é ansioso."
      ],
      "answer": 3,
      "optionComments": [
        "Ansiedade implica não ser criativo, pelas premissas.",
        "Não ser criativo não obriga a ser ansioso; é possível não ter nenhuma das características.",
        "Não ser advogado não obriga a ser ansioso.",
        "Correta: N → ¬C → ¬A.",
        "Não ser criativo não permite concluir se a pessoa é ansiosa."
      ],
      "explanation": "Se A = advogado, C = criativo, N = ansioso, as premissas são A → C e C → ¬N. Logo A → ¬N. Sua contrapositiva é N → ¬A: se Leonardo é ansioso, não é advogado. Outra forma: N implica ¬C, e ¬C implica ¬A.",
      "concept": "Encadeamento de implicações e contraposição.",
      "trap": "Confundir a negação de uma condição suficiente com a negação da consequência.",
      "examTip": "Desenhe as setas entre os predicados e retroceda quando houver negação.",
      "newExample": "Todo A é B; nenhum B é C. Então nenhum A é C.",
      "challenge": "Todo aprovado recebeu certificado; todo certificado foi registrado. Quem não foi registrado pode ter sido aprovado?",
      "desafioResposta": "Não, pelas contrapositivas das duas implicações.",
      "banca": "Fundação CEFETMINAS",
      "orgao": "CEFET-MG",
      "ano": 2026,
      "prova": "CEFET-MG 2026 — Assistente em Administração",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 17,
      "fonte": {
        "arquivo": "cefet-mg-2026-cefet-mg-assistente-em-administracao-prova.pdf",
        "arquivoGabarito": "cefet-mg-2026-cefet-mg-assistente-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote5_CEFET_questoes(3).txt",
        "pagina": "11",
        "versao": "TIPO 1",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "D",
        "situacaoTXT": "SITUAÇÃO NÃO INFORMADA NO PDF",
        "conferencia": "Resolução independente coincide com o TXT e com a lista de respostas do espelho Qconcursos (cinco itens RAC, na ordem original); estágio do gabarito original não confirmado.",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/cefet-mg-2026-cefet-mg-assistente-em-administracao/questoes?discipline_ids%5B%5D=4"
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      },
      "observacaoTecnicaGabarito": "O gabarito informado no TXT e no espelho de respostas consultado coincide com a resolução independente. O estágio preliminar ou definitivo não foi confirmado diretamente no PDF oficial."
    },
    "optionComments": [
      "Pelas premissas, criativo implica não ansioso. Se Leonardo é ansioso, a contrapositiva dessa regra exige que ele não seja criativo.",
      "Não ser criativo não implica ser ansioso: C→¬N não permite concluir N a partir de ¬C. Uma pessoa pode não ser criativa nem ansiosa.",
      "Não ser advogado não implica ansiedade. A premissa apenas garante que advogados são criativos e, por consequência, não ansiosos; não caracteriza todos os demais.",
      "A→C e C→¬N implicam A→¬N. A contrapositiva é N→¬A: se Leonardo é ansioso, necessariamente não é advogado.",
      "De C→¬N não se pode inferir ¬C→¬N. Uma pessoa não criativa pode ser ansiosa ou não, sem contradizer as premissas."
    ]
  },
  "Q-REAL-RAC-L02-0003": {
    "expected": {
      "id": "Q-REAL-RAC-L02-0003",
      "moduleId": "RAC-14",
      "subtopicId": "RAC-14-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Padrão visual de crescimento em X",
      "stem": "Observe a sequência de figuras.\n\nMantendo-se o padrão de formação dessas figuras e prolongando-se indefinidamente a sequência, qual será a quantidade de bolinhas formando a figura 2026?",
      "options": [
        "2027.",
        "4529.",
        "6413.",
        "7891.",
        "8105."
      ],
      "answer": 4,
      "optionComments": [
        "2027 corresponde a somar apenas 1 por figura, não 4.",
        "4529 não é o resultado de 1 + 4 × 2026.",
        "6413 não corresponde ao crescimento de quatro bolinhas por etapa.",
        "7891 não corresponde à regra; sequer deixa resto 1 na divisão por 4.",
        "8105 resulta de quatro braços com 2026 bolinhas e uma central."
      ],
      "explanation": "As figuras têm 5, 9, 13 e 17 bolinhas. Há uma bolinha central que não muda e quatro braços com n bolinhas cada na figura n. Logo aₙ = 1 + 4n. Para n = 2026: 1 + 4 × 2026 = 1 + 8104 = 8105. Conferência por PA: 5 + (2026 − 1) × 4 = 8105.",
      "concept": "Padrões em figuras: identifique a parte fixa e a contribuição de cada etapa.",
      "trap": "Contar duas vezes o ponto central ou multiplicar o número da figura por 5.",
      "examTip": "Conte as primeiras figuras e confira a fórmula com todas elas.",
      "newExample": "Um desenho com um centro e três braços de n pontos tem 3n + 1 pontos.",
      "challenge": "Para o padrão de quatro braços da prova, quantas bolinhas tem a figura 50?",
      "desafioResposta": "201: 4 × 50 + 1.",
      "banca": "Fundação CEFETMINAS",
      "orgao": "CEFET-MG",
      "ano": 2026,
      "prova": "CEFET-MG 2026 — Assistente em Administração",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 19,
      "fonte": {
        "arquivo": "cefet-mg-2026-cefet-mg-assistente-em-administracao-prova.pdf",
        "arquivoGabarito": "cefet-mg-2026-cefet-mg-assistente-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote5_CEFET_questoes(3).txt",
        "pagina": "12",
        "versao": "TIPO 1",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "E",
        "situacaoTXT": "SITUAÇÃO NÃO INFORMADA NO PDF",
        "conferencia": "Resolução independente coincide com o TXT e com a lista de respostas do espelho Qconcursos (cinco itens RAC, na ordem original); estágio do gabarito original não confirmado.",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/cefet-mg-2026-cefet-mg-assistente-em-administracao/questoes?discipline_ids%5B%5D=4",
        "arquivoImagem": "figura_questao_19_sequencia.png"
      },
      "embaralharAlternativas": false,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 4,
        "resolucaoIndex": 4
      },
      "observacaoTecnicaGabarito": "O gabarito informado no TXT e no espelho de respostas consultado coincide com a resolução independente. O estágio preliminar ou definitivo não foi confirmado diretamente no PDF oficial.",
      "imagemObrigatoria": true,
      "imagens": [
        {
          "src": "assets/questoes-reais/lote-02/cefet-2026-q19-sequencia.png",
          "alt": "Quatro figuras em X: a primeira tem um ponto central e um ponto em cada braço; a segunda tem dois pontos em cada braço, a terceira três e a quarta quatro.",
          "obrigatoria": true,
          "legenda": "Imagem original fornecida pelo usuário; inclui enunciado e alternativas impressas."
        }
      ]
    },
    "optionComments": [
      "2.027 é 2.026+1, como se houvesse somente um braço e um ponto central. Cada figura tem quatro braços de n bolinhas, mais a central.",
      "4.529 não satisfaz o padrão 1+4n: ao subtrair a central, 4.528÷4=1.132, que corresponderia à figura 1.132, não 2.026.",
      "6.413 corresponde a 1+4×1.603, isto é, à figura 1.603. Cada novo elemento da sequência acrescenta quatro bolinhas.",
      "7.891 deixa 7.890 após retirar a bolinha central, quantidade não divisível por quatro. Portanto nem representa uma figura completa desse padrão.",
      "Cada figura tem uma bolinha central e quatro braços com n pontos. Na figura 2.026, 1+4×2.026=8.105. A PA 5,9,13 também confirma o resultado."
    ]
  },
  "Q-REAL-RAC-L02-0005": {
    "expected": {
      "id": "Q-REAL-RAC-L02-0005",
      "moduleId": "RAC-07",
      "subtopicId": "RAC-07-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Quantidade em exatamente um conjunto",
      "stem": "Uma pesquisa de mercado foi realizada com consumidores de uma rede de lojas para analisar seus hábitos de compra. Cada participante pôde marcar uma ou mais das seguintes opções:\n\n( ) Realizo compras pelo aplicativo da rede.\n( ) Realizo compras pelo site da rede.\n\nOs resultados obtidos foram:\n• 160 consumidores realizam compras pelo aplicativo;\n• 110 consumidores realizam compras pelo site;\n• 70 consumidores utilizam as duas modalidades.\n\nCom base nesses dados, assinale quantos entrevistados utilizam apenas uma das modalidades de compra apontadas na pesquisa.",
      "options": [
        "130",
        "170",
        "200",
        "270"
      ],
      "answer": 0,
      "optionComments": [
        "130 soma apenas as duas regiões exclusivas.",
        "170 não equivale à soma dos grupos exclusivos 90 e 40.",
        "200 corresponde à união, que inclui as pessoas que usam as duas modalidades.",
        "270 é a soma bruta que conta duas vezes a interseção."
      ],
      "explanation": "Dos 160 consumidores do aplicativo, 70 também usam o site; só aplicativo = 90. Dos 110 do site, 70 também usam o aplicativo; só site = 40. Total exclusivo = 90 + 40 = 130. Pela diferença simétrica, 160 + 110 − 2 × 70 = 130.",
      "concept": "Diferença simétrica: elementos em exatamente um dos conjuntos.",
      "trap": "Subtrair a interseção uma única vez, obtendo a união.",
      "examTip": "Separe as regiões exclusivas antes de somar.",
      "newExample": "Se 40 usam A e 30 usam B, e 10 usam ambos, 30 + 20 = 50 usam apenas um.",
      "challenge": "80 usam A, 60 usam B e 20 ambos. Quantos usam exatamente um?",
      "desafioResposta": "100: 80 + 60 − 40.",
      "banca": "FUMARC",
      "orgao": "CRA-MG",
      "ano": 2026,
      "prova": "CRA-MG 2026 — Técnico em Administração",
      "cargo": "Técnico em Administração",
      "numeroQuestao": 11,
      "fonte": {
        "arquivo": "fumarc-2026-cra-mg-tecnico-em-administracao-prova.pdf",
        "arquivoGabarito": "fumarc-2026-cra-mg-tecnico-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote5_CRA_questoes(3).txt",
        "pagina": "8",
        "versao": "CADERNO 1",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "OFICIAL (sem indicação de preliminar/definitivo no arquivo)",
        "conferencia": "Resolução independente coincide com o TXT e com a lista de respostas do espelho Qconcursos (cinco itens RAC, na ordem original); estágio do gabarito original não confirmado.",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/fumarc-2026-cra-mg-tecnico-em-administracao/questoes?discipline_ids%5B%5D=4"
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "observacaoTecnicaGabarito": "O gabarito informado no TXT e no espelho de respostas consultado coincide com a resolução independente. O estágio preliminar ou definitivo não foi confirmado diretamente no PDF oficial."
    },
    "optionComments": [
      "Somente aplicativo: 160−70=90. Somente site: 110−70=40. Somando as partes exclusivas, 90+40=130 consumidores usam apenas uma modalidade.",
      "170 implicaria retirar somente 100 da soma 270. A interseção possui 70 e aparece duas vezes nessa soma; para obter exclusivos, é preciso retirar 140.",
      "200 é o número de consumidores que usam pelo menos uma modalidade, obtido por 160+110−70. Ainda inclui os 70 que usam ambas.",
      "270 é a soma bruta das duas contagens, que inclui duas vezes os 70 consumidores comuns. Exclusividade exige excluir ambas as contagens da interseção."
    ]
  },
  "Q-REAL-RAC-L02-0006": {
    "expected": {
      "id": "Q-REAL-RAC-L02-0006",
      "moduleId": "RAC-03",
      "subtopicId": "RAC-03-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Valoração de conectivos",
      "stem": "Na reunião matinal da equipe, foram destacadas duas ações independentes consideradas essenciais para o bom andamento do trabalho naquele dia: entregar o relatório no prazo e verificar se o sistema apresentou falhas. Ao final do dia, o gerente recebeu as seguintes informações:\n• p: O relatório foi entregue no prazo.\n• q: O sistema apresentou falhas.\n\nEntretanto, sabe-se que:\n• p é falsa;\n• q é verdadeira.\n\nCom base nessas informações, assinale a alternativa que apresenta uma proposição composta verdadeira.",
      "options": [
        "O relatório foi entregue no prazo e o sistema não apresentou falhas.",
        "O relatório foi entregue no prazo ou o sistema não apresentou falhas.",
        "O relatório não foi entregue no prazo e o sistema apresentou falhas.",
        "O relatório não foi entregue no prazo e o sistema não apresentou falhas."
      ],
      "answer": 2,
      "optionComments": [
        "F ∧ F = F.",
        "F ∨ F = F.",
        "V ∧ V = V.",
        "V ∧ F = F."
      ],
      "explanation": "P = F e Q = V. Logo ¬P = V e ¬Q = F. Avaliando as quatro expressões na ordem original: P ∧ ¬Q = F; P ∨ ¬Q = F; ¬P ∧ Q = V; ¬P ∧ ¬Q = F. Existe apenas uma expressão verdadeira.",
      "concept": "Conjunção, disjunção inclusiva e negação em uma valoração conhecida.",
      "trap": "Interpretar como verdadeira uma frase que nega Q quando Q é verdadeira.",
      "examTip": "Escreva P, Q, ¬P e ¬Q antes de avaliar as opções.",
      "newExample": "Se P = V e Q = F, então P ∧ ¬Q = V.",
      "challenge": "Se P = F e Q = V, qual o valor de ¬P ∨ ¬Q?",
      "desafioResposta": "V: V ∨ F = V.",
      "banca": "FUMARC",
      "orgao": "CRA-MG",
      "ano": 2026,
      "prova": "CRA-MG 2026 — Técnico em Administração",
      "cargo": "Técnico em Administração",
      "numeroQuestao": 12,
      "fonte": {
        "arquivo": "fumarc-2026-cra-mg-tecnico-em-administracao-prova.pdf",
        "arquivoGabarito": "fumarc-2026-cra-mg-tecnico-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote5_CRA_questoes(3).txt",
        "pagina": "8, 9",
        "versao": "CADERNO 1",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "OFICIAL (sem indicação de preliminar/definitivo no arquivo)",
        "conferencia": "Resolução independente coincide com o TXT e com a lista de respostas do espelho Qconcursos (cinco itens RAC, na ordem original); estágio do gabarito original não confirmado.",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/fumarc-2026-cra-mg-tecnico-em-administracao/questoes?discipline_ids%5B%5D=4"
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "O gabarito informado no TXT e no espelho de respostas consultado coincide com a resolução independente. O estágio preliminar ou definitivo não foi confirmado diretamente no PDF oficial."
    },
    "optionComments": [
      "Com p falsa e q verdadeira, ¬q é falsa. A conjunção p∧¬q resulta F∧F=F, pois não há componente verdadeiro.",
      "A disjunção p∨¬q resulta F∨F=F. Mesmo o OU inclusivo exige que pelo menos um de seus componentes seja verdadeiro.",
      "Como p=F, ¬p=V; como q=V, a conjunção ¬p∧q é V∧V=V. O relatório atrasou e o sistema apresentou falhas.",
      "A conjunção ¬p∧¬q é V∧F=F. Negar q contradiz a informação de que o sistema apresentou falhas, portanto a composição é falsa."
    ]
  },
  "Q-REAL-RAC-L02-0007": {
    "expected": {
      "id": "Q-REAL-RAC-L02-0007",
      "moduleId": "RAC-09",
      "subtopicId": "RAC-09-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Restrições simultâneas de posição",
      "stem": "Quatro caixas — vermelha, azul, cinza e roxa — estão empilhadas verticalmente, uma sobre a outra. Sabe-se que\n• a caixa cinza está imediatamente acima da caixa azul.\n• a caixa vermelha está abaixo da caixa roxa.\n• a caixa roxa não está no topo da pilha.\n• a caixa azul não está na base.\n\nBaseado nas informações acima, a caixa na base da pilha é",
      "options": [
        "azul.",
        "cinza.",
        "roxa.",
        "vermelha."
      ],
      "answer": 3,
      "optionComments": [
        "A premissa expressamente proíbe azul na base.",
        "Cinza precisa estar imediatamente acima de azul, portanto nunca na base.",
        "Roxa precisa ter vermelha abaixo dela, logo não pode estar na base.",
        "Vermelha é a única possível; a ordem é cinza, azul, roxa, vermelha."
      ],
      "explanation": "O bloco cinza–azul ocupa duas posições consecutivas (de cima para baixo). Como azul não está na base, o bloco pode ser 1–2 ou 2–3. Se ocupar 2–3, sobram topo e base para roxa e vermelha; roxa não pode estar no topo nem na base (vermelha precisa estar abaixo). Assim o bloco ocupa 1–2; roxa fica em 3 e vermelha em 4. A base é vermelha.",
      "concept": "Ordenação com restrições de adjacência e precedência.",
      "trap": "Resolver apenas uma condição e ignorar as demais.",
      "examTip": "Trate elementos consecutivos como um bloco e teste as posições possíveis.",
      "newExample": "A acima de B e B acima de C implica A–B–C, de cima para baixo.",
      "challenge": "Quatro livros A, B, C e D. A imediatamente acima de B, B não na base, C abaixo de D e D não no topo. Qual a base?",
      "desafioResposta": "C: a ordem é A, B, D, C.",
      "banca": "FUMARC",
      "orgao": "CRA-MG",
      "ano": 2026,
      "prova": "CRA-MG 2026 — Técnico em Administração",
      "cargo": "Técnico em Administração",
      "numeroQuestao": 13,
      "fonte": {
        "arquivo": "fumarc-2026-cra-mg-tecnico-em-administracao-prova.pdf",
        "arquivoGabarito": "fumarc-2026-cra-mg-tecnico-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote5_CRA_questoes(3).txt",
        "pagina": "9, 10",
        "versao": "CADERNO 1",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "D",
        "situacaoTXT": "OFICIAL (sem indicação de preliminar/definitivo no arquivo)",
        "conferencia": "Resolução independente coincide com o TXT e com a lista de respostas do espelho Qconcursos (cinco itens RAC, na ordem original); estágio do gabarito original não confirmado.",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/fumarc-2026-cra-mg-tecnico-em-administracao/questoes?discipline_ids%5B%5D=4"
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      },
      "observacaoTecnicaGabarito": "O gabarito informado no TXT e no espelho de respostas consultado coincide com a resolução independente. O estágio preliminar ou definitivo não foi confirmado diretamente no PDF oficial."
    },
    "optionComments": [
      "Azul não pode ocupar a base por uma restrição expressa. Como cinza fica imediatamente acima dela, o bloco cinza-azul deve ocupar posições superiores.",
      "Cinza precisa estar imediatamente acima de azul. Se cinza estivesse na base, não haveria posição abaixo dela para acomodar a caixa azul.",
      "Roxa deve ter vermelha abaixo dela, portanto não pode ocupar a base. Além disso, a pista exclui roxa do topo.",
      "O bloco cinza-azul só pode ocupar posições 1–2 ou 2–3. A segunda configuração forçaria roxa ao topo, proibido. Logo cinza, azul, roxa, vermelha é a ordem; vermelha está na base."
    ]
  },
  "Q-REAL-RAC-L02-0008": {
    "expected": {
      "id": "Q-REAL-RAC-L02-0008",
      "moduleId": "RAC-11",
      "subtopicId": "RAC-11-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Comparação de limiares e impossibilidade lógica",
      "stem": "Pedro é praticante de esportes e realiza regularmente treinos de corrida e ciclismo.\n\nSabe-se que:\n• Correr 8 km exige mais condicionamento físico do que pedalar 20 km.\n• Pedro possui condicionamento físico para pedalar no máximo 18 km.\n\nCom base nessas informações, é CORRETO concluir que",
      "options": [
        "Pedro não tem condicionamento físico suficiente para correr 6 km.",
        "Pedro não tem condicionamento físico suficiente para correr 8 km.",
        "Pedro tem condicionamento físico suficiente para correr 8 km.",
        "Pedro tem condicionamento físico suficiente para pedalar 20 km."
      ],
      "answer": 1,
      "optionComments": [
        "Não há relação fornecida entre 6 km de corrida e o limite de Pedro.",
        "Correta: o limiar maior está além daquele que Pedro não alcança.",
        "Contraria a comparação dada de exigência e a limitação de Pedro.",
        "Contraria explicitamente o máximo de 18 km."
      ],
      "explanation": "Pelas premissas do enunciado, o nível exigido para correr 8 km é maior que o exigido para pedalar 20 km. Pedro consegue pedalar no máximo 18 km, portanto não alcança o limiar dos 20 km. Consequentemente não alcança o limiar ainda maior dos 8 km de corrida. Não há informação suficiente a respeito de 6 km. É uma dedução sobre as condições da questão, não recomendação esportiva.",
      "concept": "Comparação transitiva de exigências: impossibilidade de atingir limiar maior quando o menor não é atingido.",
      "trap": "Converter distâncias de modalidades diferentes sem uma relação fornecida.",
      "examTip": "Ordene os limiares em vez de comparar diretamente quilômetros de atividades distintas.",
      "newExample": "Uma máquina suporta 18 unidades de carga; o teste exige mais de 20. Ela não atende ao teste.",
      "challenge": "Um processo exige competência acima do nível B; uma pessoa possui nível inferior a B. Pode atender à exigência?",
      "desafioResposta": "Não, pelas relações de ordem dadas.",
      "banca": "FUMARC",
      "orgao": "CRA-MG",
      "ano": 2026,
      "prova": "CRA-MG 2026 — Técnico em Administração",
      "cargo": "Técnico em Administração",
      "numeroQuestao": 14,
      "fonte": {
        "arquivo": "fumarc-2026-cra-mg-tecnico-em-administracao-prova.pdf",
        "arquivoGabarito": "fumarc-2026-cra-mg-tecnico-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote5_CRA_questoes(3).txt",
        "pagina": "10",
        "versao": "CADERNO 1",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "OFICIAL (sem indicação de preliminar/definitivo no arquivo)",
        "conferencia": "Resolução independente coincide com o TXT e com a lista de respostas do espelho Qconcursos (cinco itens RAC, na ordem original); estágio do gabarito original não confirmado.",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/fumarc-2026-cra-mg-tecnico-em-administracao/questoes?discipline_ids%5B%5D=4"
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "observacaoTecnicaGabarito": "O gabarito informado no TXT e no espelho de respostas consultado coincide com a resolução independente. O estágio preliminar ou definitivo não foi confirmado diretamente no PDF oficial."
    },
    "optionComments": [
      "A premissa compara correr oito quilômetros com pedalar vinte, mas não estabelece o condicionamento exigido para correr seis. Essa distância permanece indeterminada.",
      "Pelas premissas hipotéticas, correr 8 km exige condicionamento maior que pedalar 20 km. Se Pedro não alcança 20 km de bicicleta, não alcança o limiar maior.",
      "A conclusão contradiz a ordem de exigências definida no enunciado: o condicionamento de Pedro é inferior ao necessário para pedalar 20 km e, consequentemente, para correr 8.",
      "O máximo informado para Pedro é 18 km de bicicleta. A afirmação de que consegue pedalar 20 km contraria diretamente essa premissa."
    ]
  },
  "Q-REAL-RAC-L02-0009": {
    "expected": {
      "id": "Q-REAL-RAC-L02-0009",
      "moduleId": "RAC-03",
      "subtopicId": "RAC-03-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Contradição proposicional",
      "stem": "Na lógica proposicional, uma contradição é uma proposição composta cujo valor lógico é sempre falso, independentemente dos valores lógicos das proposições que a compõem.\n\nDadas as proposições simples p e q, assinale a alternativa que apresenta uma contradição.",
      "options": [
        "~ p ∨ ~q",
        "p ∧ ~ p",
        "p ∧ q",
        "p ∨ q"
      ],
      "answer": 1,
      "optionComments": [
        "Pode ser verdadeira, por exemplo se P e Q forem falsas.",
        "Sempre falsa: P e ¬P nunca são ambas verdadeiras.",
        "Verdadeira quando P e Q são verdadeiras.",
        "Verdadeira quando pelo menos uma proposição é verdadeira."
      ],
      "explanation": "Uma contradição é falsa em todas as valorações. Em P ∧ ¬P, se P = V temos V ∧ F = F; se P = F temos F ∧ V = F. As demais opções podem ser verdadeiras: ¬P ∨ ¬Q quando P = Q = F e P ∧ Q ou P ∨ Q quando P = Q = V.",
      "concept": "Contradição: resultado F em todas as linhas da tabela-verdade.",
      "trap": "Confundir falsidade em uma única linha com contradição.",
      "examTip": "Para refutar uma suposta contradição, basta achar uma valoração verdadeira.",
      "newExample": "P ∨ ¬P é tautologia; P ∧ ¬P é contradição.",
      "challenge": "Classifique (P ∨ Q) ∧ ¬(P ∨ Q).",
      "desafioResposta": "Contradição; é da forma X ∧ ¬X.",
      "banca": "FUMARC",
      "orgao": "CRA-MG",
      "ano": 2026,
      "prova": "CRA-MG 2026 — Técnico em Administração",
      "cargo": "Técnico em Administração",
      "numeroQuestao": 15,
      "fonte": {
        "arquivo": "fumarc-2026-cra-mg-tecnico-em-administracao-prova.pdf",
        "arquivoGabarito": "fumarc-2026-cra-mg-tecnico-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote5_CRA_questoes(3).txt",
        "pagina": "10, 11",
        "versao": "CADERNO 1",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "OFICIAL (sem indicação de preliminar/definitivo no arquivo)",
        "conferencia": "Resolução independente coincide com o TXT e com a lista de respostas do espelho Qconcursos (cinco itens RAC, na ordem original); estágio do gabarito original não confirmado.",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/fumarc-2026-cra-mg-tecnico-em-administracao/questoes?discipline_ids%5B%5D=4"
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "observacaoTecnicaGabarito": "O gabarito informado no TXT e no espelho de respostas consultado coincide com a resolução independente. O estágio preliminar ou definitivo não foi confirmado diretamente no PDF oficial."
    },
    "optionComments": [
      "¬p∨¬q é verdadeira quando p e q são falsas, por exemplo. Como existe uma valoração verdadeira, a expressão não constitui contradição.",
      "Se p=V, p∧¬p=V∧F=F; se p=F, resulta F∧V=F. Em toda valoração, a conjunção é falsa, caracterizando contradição.",
      "p∧q é verdadeira quando ambas as proposições são verdadeiras. Uma única linha verdadeira basta para impedir que a expressão seja contradição.",
      "p∨q é verdadeira sempre que ao menos uma das proposições for verdadeira. Por exemplo, V∨F=V, logo não é sempre falsa."
    ]
  },
  "Q-REAL-RAC-L03-0001": {
    "expected": {
      "id": "Q-REAL-RAC-L03-0001",
      "moduleId": "RAC-10",
      "subtopicId": "RAC-10-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Dedução por múltiplas restrições",
      "stem": "Marcos, João e Luís foram a uma loja de roupas e sapatos. Os itens vendidos para eles foram: cinto, calça, camiseta, bermuda, jaqueta e um par de sapatos. Cada um deles comprou dois itens diferentes e nenhum deles comprou itens repetidos ou iguais. Além disso, sabe-se que:\nI. Quem comprou cinto não comprou camiseta.\nII. Quem comprou camiseta comprou também uma bermuda.\nIII. Marcos comprou uma calça.\nIV. Quem comprou sapatos comprou também uma jaqueta.\nV. Luís comprou sapatos.\n\nDiante dessas condições, é correto afirmar que:",
      "options": [
        "João comprou cinto.",
        "Luís comprou calça e jaqueta.",
        "João não comprou bermuda.",
        "Marcos comprou cinto.",
        "Marcos comprou bermuda."
      ],
      "answer": 3,
      "optionComments": [
        "João comprou camiseta e bermuda, não cinto.",
        "Luís comprou sapatos e jaqueta, não calça.",
        "João comprou bermuda pela pista II.",
        "Marcos comprou calça e cinto, os itens restantes.",
        "Bermuda pertence a João, em par com camiseta."
      ],
      "explanation": "Luís comprou sapatos; pela pista IV, também comprou jaqueta. Marcos comprou calça. Camiseta e bermuda devem pertencer à mesma pessoa, que não pode ser Luís nem Marcos, pois já têm sapatos ou calça ocupando vagas. Logo João comprou camiseta e bermuda. Sobra cinto para Marcos, junto à calça. A solução satisfaz todas as cinco pistas.",
      "concept": "Vincular atributos obrigatórios e eliminar possibilidades incompatíveis.",
      "trap": "Usar apenas uma pista e esquecer que cada pessoa tem exatamente dois itens distintos.",
      "examTip": "Preencha primeiro os pares obrigatórios e os itens já atribuídos.",
      "newExample": "Se Ana tem livro e quem tem livro também tem lápis, suas duas vagas estão preenchidas.",
      "challenge": "Três pessoas recebem dois itens exclusivos cada: A tem X, X exige Y; B tem Z, Z exige W. C recebe quais dentre X,Y,Z,W,U,V?",
      "desafioResposta": "U e V, por eliminação.",
      "banca": "FUNDATEC",
      "orgao": "CRT-RS",
      "ano": 2026,
      "prova": "CRT-RS 2026 — Agente Administrativo, código 11",
      "cargo": "Agente Administrativo, código 11",
      "numeroQuestao": 19,
      "fonte": {
        "arquivo": "fundatec-2026-crt-rs-agente-administrativo-prova.pdf",
        "arquivoGabarito": "fundatec-2026-crt-rs-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote6_CRT_questoes(3).txt",
        "pagina": "7",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "D",
        "situacaoTXT": "OFICIAL DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150410/fundatec-2026-crt-rs-tecnico-fiscal-tecnico-em-mecatronica-gabarito.pdf#page=22",
        "conferencia": "Edital 10/2026, Anexo II, código 11, gabarito definitivo (espelho público); resolução independente coincide."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      }
    },
    "optionComments": [
      "Luís ocupa sapatos e jaqueta; Marcos já tem calça. A dupla camiseta e bermuda precisa ser de João, portanto cinto sobra para Marcos.",
      "Luís comprou sapatos pela pista V e jaqueta pela pista IV. Como cada pessoa adquire apenas dois itens, não pode ter comprado calça.",
      "Camiseta e bermuda precisam ficar juntas. Luís já tem dois itens e Marcos tem calça, deixando João como único comprador possível dessa dupla.",
      "Luís tem sapatos e jaqueta. João deve ficar com camiseta e bermuda, pois Marcos já comprou calça. Resta o cinto para Marcos, completando seus dois itens.",
      "Bermuda pertence ao comprador da camiseta pela pista II. Marcos já tem calça e não pode comprar ambos os itens restantes; a dupla pertence a João."
    ]
  },
  "Q-REAL-RAC-L04-0003": {
    "expected": {
      "id": "Q-REAL-RAC-L04-0003",
      "moduleId": "RAC-03",
      "subtopicId": "RAC-03-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "ce",
      "difficulty": "facil",
      "topic": "Condicional falsa",
      "stem": "Fernando é do signo de capricórnio, e Marisa não é do signo de câncer.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Certo: antecedente verdadeiro e consequente falso.",
        "Errado não procede: essa é exatamente a única situação que falsifica a condicional."
      ],
      "explanation": "Defina P: Fernando é de capricórnio; Q: Marisa é de câncer. P→Q é falsa somente quando P é verdadeira e Q é falsa. Portanto P∧¬Q é verdadeira.",
      "concept": "Tabela-verdade da implicação.",
      "trap": "Confundir falsidade da condicional com falsidade do antecedente.",
      "examTip": "Memorize V→F = F.",
      "newExample": "Se “estudo implica aprovação” é falsa, estudo é V e aprovação F.",
      "challenge": "Se A→B é falsa, qual o valor de ¬B?",
      "desafioResposta": "Verdadeiro.",
      "banca": "Quadrix",
      "orgao": "CRMV-RN",
      "ano": 2026,
      "prova": "CRMV-RN 2026 — Agente Administrativo (código 200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 25,
      "fonte": {
        "arquivo": "quadrix-2026-crmv-rn-agente-administrativo-prova.pdf",
        "arquivoGabarito": "quadrix-2026-crmv-rn-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_CRMV_RN_questoes(2).txt",
        "pagina": "2",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "CERTO",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150054/quadrix-2026-crmv-rn-agente-fiscal-gabarito.pdf#page=1",
        "conferencia": "Gabarito definitivo de 13/05/2026, código 200, conferido no espelho público; coincide com resolução independente."
      },
      "embaralharAlternativas": false,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "textoBaseId": "TXT-REAL-RAC-L04-0002"
    },
    "optionComments": [
      "Se P significa Fernando de capricórnio e Q Marisa de câncer, P→Q é falsa somente com P=V e Q=F. Assim P∧¬Q é verdadeira.",
      "Marcar Errado negaria a única valoração que torna a condicional original falsa. Com P verdadeira e Q falsa, afirmar P e negar Q produz conjunção verdadeira."
    ]
  },
  "Q-REAL-RAC-L04-0004": {
    "expected": {
      "id": "Q-REAL-RAC-L04-0004",
      "moduleId": "RAC-04",
      "subtopicId": "RAC-04-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "ce",
      "difficulty": "media",
      "topic": "Contrapositiva da condicional",
      "stem": "A proposição “Se Marisa não é do signo de câncer, então Fernando não é do signo de capricórnio” é verdadeira.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Certo não procede: a contrapositiva é falsa.",
        "Errado: ambas têm o mesmo valor lógico, F."
      ],
      "explanation": "P→Q é falsa, então P=V e Q=F. A contrapositiva ¬Q→¬P tem antecedente V e consequente F; também é falsa. Uma condicional e sua contrapositiva são equivalentes.",
      "concept": "P→Q equivale a ¬Q→¬P.",
      "trap": "Confundir contrapositiva com recíproca.",
      "examTip": "Troque a ordem e negue os dois termos.",
      "newExample": "A→B equivale a ¬B→¬A.",
      "challenge": "Se R→S é V, qual o valor de ¬S→¬R?",
      "desafioResposta": "Verdadeiro.",
      "banca": "Quadrix",
      "orgao": "CRMV-RN",
      "ano": 2026,
      "prova": "CRMV-RN 2026 — Agente Administrativo (código 200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 26,
      "fonte": {
        "arquivo": "quadrix-2026-crmv-rn-agente-administrativo-prova.pdf",
        "arquivoGabarito": "quadrix-2026-crmv-rn-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_CRMV_RN_questoes(2).txt",
        "pagina": "2",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "ERRADO",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150054/quadrix-2026-crmv-rn-agente-fiscal-gabarito.pdf#page=1",
        "conferencia": "Gabarito definitivo de 13/05/2026, código 200, conferido no espelho público; coincide com resolução independente."
      },
      "embaralharAlternativas": false,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "textoBaseId": "TXT-REAL-RAC-L04-0002"
    },
    "optionComments": [
      "A frase é a contrapositiva ¬Q→¬P, equivalente a P→Q. Como a original é falsa, a contrapositiva também é falsa, não verdadeira.",
      "A condicional original falsa estabelece P=V e Q=F. Então ¬Q=V e ¬P=F; a contrapositiva V→F é falsa, confirmando o julgamento Errado."
    ]
  },
  "Q-REAL-RAC-L04-0005": {
    "expected": {
      "id": "Q-REAL-RAC-L04-0005",
      "moduleId": "RAC-03",
      "subtopicId": "RAC-03-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "ce",
      "difficulty": "facil",
      "topic": "Tautologia e terceiro excluído",
      "stem": "A proposição “Ou Fernando é do signo de câncer, ou Fernando não é do signo de câncer” é um paradoxo.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Certo seria incorreto: não há paradoxo.",
        "Errado: R ou ¬R é verdadeira em todas as valorações."
      ],
      "explanation": "Seja R a proposição Fernando é do signo de câncer. R e ¬R têm sempre valores opostos. Tanto a disjunção inclusiva quanto a exclusiva entre elas é sempre verdadeira. Logo a sentença é uma tautologia, não um paradoxo.",
      "concept": "Terceiro excluído e tautologia.",
      "trap": "Confundir uma proposição que menciona sua negação com paradoxo.",
      "examTip": "Teste R=V e R=F.",
      "newExample": "P∨¬P é sempre V, enquanto P∧¬P é sempre F.",
      "challenge": "Classifique X∧¬X.",
      "desafioResposta": "Contradição.",
      "banca": "Quadrix",
      "orgao": "CRMV-RN",
      "ano": 2026,
      "prova": "CRMV-RN 2026 — Agente Administrativo (código 200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 27,
      "fonte": {
        "arquivo": "quadrix-2026-crmv-rn-agente-administrativo-prova.pdf",
        "arquivoGabarito": "quadrix-2026-crmv-rn-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_CRMV_RN_questoes(2).txt",
        "pagina": "2",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "ERRADO",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150054/quadrix-2026-crmv-rn-agente-fiscal-gabarito.pdf#page=1",
        "conferencia": "Gabarito definitivo de 13/05/2026, código 200, conferido no espelho público; coincide com resolução independente."
      },
      "embaralharAlternativas": false,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "textoBaseId": "TXT-REAL-RAC-L04-0002"
    },
    "optionComments": [
      "R e ¬R sempre têm valores opostos. A disjunção inclusiva ou exclusiva entre essas duas proposições é sempre verdadeira, não um paradoxo.",
      "Se R é verdadeira, ¬R é falsa; se R é falsa, ¬R é verdadeira. Em ambos os casos a disjunção é verdadeira, caracterizando tautologia e tornando o item falso."
    ]
  },
  "Q-REAL-RAC-L04-0006": {
    "expected": {
      "id": "Q-REAL-RAC-L04-0006",
      "moduleId": "RAC-08",
      "subtopicId": "RAC-08-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Padrão alfanumérico e cubos",
      "stem": "A sequência a seguir possui um padrão lógico A1, D8, G27, J64, .... A soma dos algarismos presente no próximo elemento da sequência é:",
      "options": [
        "5.",
        "6.",
        "8.",
        "9.",
        "7."
      ],
      "answer": 2,
      "optionComments": [
        "5 não é a soma dos algarismos de 125.",
        "6 não é a soma de 1, 2 e 5.",
        "8 é 1+2+5.",
        "9 excede a soma correta.",
        "7 omite uma unidade da soma correta."
      ],
      "explanation": "As letras avançam três posições: A,D,G,J,M. Os números são cubos: 1³,2³,3³,4³; o próximo é 5³=125. O elemento é M125, cuja soma dos algarismos é 1+2+5=8.",
      "concept": "Reconhecimento de padrões independentes em letras e números.",
      "trap": "Responder com o próximo número em vez da soma dos algarismos.",
      "examTip": "Separe as duas sequências e releia o que foi pedido.",
      "newExample": "B1,D4,F9,H16: próximo J25.",
      "challenge": "A1,C4,E9,G16: soma dos algarismos do próximo número?",
      "desafioResposta": "7, pois I25.",
      "banca": "IDECAN",
      "orgao": "PROCON-RJ",
      "ano": 2026,
      "prova": "PROCON-RJ 2026 — Tipo A (01200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 13,
      "fonte": {
        "arquivo": "idecan-2026-procon-rj-agente-administrativo-prova.pdf",
        "arquivoGabarito": "idecan-2026-procon-rj-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_PROCON_RJ_questoes(3).txt",
        "pagina": "6",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/idecan-2026-procon-rj-agente-administrativo/questoes?discipline_ids%5B%5D=4",
        "conferencia": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
    },
    "optionComments": [
      "A próxima letra é M e o número é 5³=125. O valor 5 seria apenas a base do cubo, não a soma de seus algarismos.",
      "Seis não é a soma de 1, 2 e 5. A sequência numérica segue cubos consecutivos, de modo que o próximo termo numérico é 125.",
      "As letras avançam três posições, A,D,G,J,M. Os números são 1³,2³,3³,4³,5³; o próximo elemento é M125 e 1+2+5=8.",
      "Nove não corresponde à soma dos algarismos do próximo cubo. O quinto número é 125 e a soma é oito, independentemente da letra.",
      "Sete não é a soma de 125. A regra dos cubos exige calcular 5³=125 e somar os três algarismos, chegando a 8."
    ]
  },
  "Q-REAL-RAC-L04-0007": {
    "expected": {
      "id": "Q-REAL-RAC-L04-0007",
      "moduleId": "RAC-10",
      "subtopicId": "RAC-10-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Associação de pessoas e atributos",
      "stem": "Cinco músicos – Felipe, Gabriela, Heitor, Isabel e Jorge – tocam instrumentos diferentes: bateria, flauta, guitarra, piano e violão, e cada um tem uma comida favorita diferente: lasanha, pizza, salada, sopa e sushi, ambos não necessariamente nessa ordem. Sabe-se que:\nFelipe toca piano.\nA pessoa que toca guitarra adora pizza.\nHeitor não gosta de lasanha e toca bateria.\nIsabel adora sushi.\nGabriela toca violão e não gosta de sopa.\n\nO instrumento que a pessoa que adora Sushi toca é:",
      "options": [
        "Bateria.",
        "Guitarra.",
        "Piano.",
        "Violão.",
        "Flauta."
      ],
      "answer": 4,
      "optionComments": [
        "Bateria pertence a Heitor.",
        "Guitarra corresponde a pizza, não sushi.",
        "Piano pertence a Felipe.",
        "Violão pertence a Gabriela.",
        "Flauta é a única opção restante para Isabel."
      ],
      "explanation": "Felipe=piano, Heitor=bateria e Gabriela=violão. Restam flauta e guitarra para Isabel e Jorge. Isabel gosta de sushi, logo não toca guitarra, pois o guitarrista gosta de pizza. Portanto Isabel toca flauta.",
      "concept": "Eliminação de atributos incompatíveis.",
      "trap": "Tentar resolver todos os atributos quando bastam as pistas relevantes.",
      "examTip": "Comece pelos pares fixos e risque os instrumentos já atribuídos.",
      "newExample": "Ana toca piano, Bia não toca violão, restam flauta e violão: Bia toca flauta.",
      "challenge": "A usa azul; B não usa verde; restam verde e amarelo para B/C. Qual cor de B?",
      "desafioResposta": "Amarelo.",
      "banca": "IDECAN",
      "orgao": "PROCON-RJ",
      "ano": 2026,
      "prova": "PROCON-RJ 2026 — Tipo A (01200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 14,
      "fonte": {
        "arquivo": "idecan-2026-procon-rj-agente-administrativo-prova.pdf",
        "arquivoGabarito": "idecan-2026-procon-rj-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_PROCON_RJ_questoes(3).txt",
        "pagina": "6",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "E",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/idecan-2026-procon-rj-agente-administrativo/questoes?discipline_ids%5B%5D=4",
        "conferencia": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 4,
        "resolucaoIndex": 4
      },
      "observacaoTecnicaGabarito": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
    },
    "optionComments": [
      "Heitor toca bateria por uma pista expressa. Isabel é a pessoa que gosta de sushi e possui instrumento diferente do de Heitor.",
      "O guitarrista gosta de pizza. Como Isabel gosta de sushi e cada comida favorita é diferente, ela não pode ser a guitarrista.",
      "Felipe toca piano, conforme a primeira pista. Como cada músico tem instrumento distinto, piano não pode ser o instrumento de Isabel.",
      "Gabriela toca violão por uma pista expressa. Isabel, cuja comida favorita é sushi, precisa tocar um dos instrumentos ainda disponíveis.",
      "Felipe=piano, Heitor=bateria e Gabriela=violão. Sobram guitarra e flauta para Isabel e Jorge. A guitarra exige pizza, mas Isabel gosta de sushi; portanto toca flauta."
    ]
  },
  "Q-REAL-RAC-L04-0008": {
    "expected": {
      "id": "Q-REAL-RAC-L04-0008",
      "moduleId": "RAC-04",
      "subtopicId": "RAC-04-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Lei de De Morgan e dupla negação",
      "stem": "Uma proposição equivalente a “Não é verdade que (uma nação investe pesadamente em energias renováveis e a pegada de carbono da nação não diminui significativamente)” é a proposição:",
      "options": [
        "Se uma nação investe pesadamente em energias renováveis, então a pegada de carbono da nação não diminui significativamente.",
        "Uma nação não investe pesadamente em energias renováveis ou a pegada de carbono da nação diminui significativamente.",
        "A pegada de carbono da nação diminui significativamente e uma nação não investe pesadamente em energias renováveis.",
        "Não é verdade que uma nação não investe pesadamente em energias renováveis e a pegada de carbono da nação não diminui significativamente.",
        "Se a pegada de carbono da nação não diminui significativamente, então uma nação investe pesadamente em energias renováveis."
      ],
      "answer": 1,
      "optionComments": [
        "A representa P→¬Q, isto é, ¬P∨¬Q.",
        "B representa ¬P∨Q, equivalente ao original.",
        "C representa Q∧¬P, mais restritiva.",
        "D representa ¬(¬P∧¬Q)=P∨Q.",
        "E representa ¬Q→P, equivalente a Q∨P."
      ],
      "explanation": "Seja P o investimento em renováveis e Q a diminuição da pegada de carbono. A expressão é ¬(P∧¬Q). Pela lei de De Morgan, equivale a ¬P∨¬¬Q=¬P∨Q.",
      "concept": "Negação de conjunção vira disjunção das negações.",
      "trap": "Negar apenas uma parcela ou manter o conectivo E.",
      "examTip": "Nomeie as proposições, aplique De Morgan e simplifique dupla negação.",
      "newExample": "¬(A∧B)=¬A∨¬B.",
      "challenge": "Simplifique ¬(X∨¬Y).",
      "desafioResposta": "¬X∧Y.",
      "banca": "IDECAN",
      "orgao": "PROCON-RJ",
      "ano": 2026,
      "prova": "PROCON-RJ 2026 — Tipo A (01200)",
      "cargo": "Agente Administrativo",
      "numeroQuestao": 15,
      "fonte": {
        "arquivo": "idecan-2026-procon-rj-agente-administrativo-prova.pdf",
        "arquivoGabarito": "idecan-2026-procon-rj-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote7_PROCON_RJ_questoes(3).txt",
        "pagina": "6",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://www.qconcursos.com/questoes-de-concursos/provas/idecan-2026-procon-rj-agente-administrativo/questoes?discipline_ids%5B%5D=4",
        "conferencia": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "observacaoTecnicaGabarito": "TXT identifica gabarito definitivo; respostas do espelho público coincidem com resolução independente, mas a etapa definitiva não foi confirmada em PDF oficial acessível."
    },
    "optionComments": [
      "A frase é P→¬Q, equivalente a ¬P∨¬Q. Para P=V e Q=F, ela é verdadeira, mas a negação pedida ¬(P∧¬Q) é falsa.",
      "Com P representando investimento e Q redução da pegada, De Morgan dá ¬(P∧¬Q)=¬P∨Q. Nega-se a conjunção e elimina-se a dupla negação de Q.",
      "Q∧¬P exige simultaneamente redução e ausência de investimento. A negação correta usa OU: basta uma dessas condições. Por exemplo, P=F e Q=F satisfaz a negação, não a conjunção.",
      "¬(¬P∧¬Q) equivale a P∨Q. Se P=V e Q=F, essa expressão é verdadeira, mas a negação original é falsa.",
      "¬Q→P equivale a Q∨P. Se P=V e Q=F, a condicional proposta é verdadeira, enquanto ¬(P∧¬Q) é falsa."
    ]
  },
  "Q-REAL-RAC-L05-0001": {
    "expected": {
      "id": "Q-REAL-RAC-L05-0001",
      "moduleId": "RAC-04",
      "subtopicId": "RAC-04-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Contrapositiva de uma afirmação universal",
      "stem": "Considerando verdadeira a proposição “todo alimento natural faz bem à saúde”, pode-se afirmar, baseado exclusivamente nessa afirmação, que:",
      "options": [
        "todo alimento que faz bem à saúde é natural.",
        "todo alimento processado, ou seja, que não é natural, faz mal à saúde.",
        "se um alimento faz mal à saúde, então não é natural.",
        "se um alimento faz bem à saúde, logo é natural.",
        "todas as anteriores estão corretas."
      ],
      "answer": 2,
      "optionComments": [
        "A é a recíproca Q→P, que não é garantida.",
        "B é a inversa ¬P→¬Q, que não é garantida.",
        "C expressa a consequência da contrapositiva: se não faz bem, não é natural, segundo a hipótese.",
        "D repete a recíproca de A.",
        "E é falsa porque A, B e D não são deduções válidas."
      ],
      "explanation": "Trate a frase como premissa hipotética da questão, não como orientação nutricional. Para cada alimento, P significa natural e Q significa faz bem à saúde. A premissa é P→Q. Sua contrapositiva é ¬Q→¬P. Na interpretação da prova, fazer mal implica não fazer bem; assim, quem faz mal não pode pertencer ao grupo P. A recíproca Q→P e a inversa ¬P→¬Q não decorrem da premissa.",
      "concept": "A implicação P→Q é logicamente equivalente a ¬Q→¬P.",
      "trap": "Trocar antecedente e consequente sem negar ambos.",
      "examTip": "Para uma frase do tipo todo P é Q, pense P contido em Q: quem está fora de Q não está em P.",
      "newExample": "Todo quadrado é retângulo; quem não é retângulo não é quadrado.",
      "challenge": "Todo múltiplo de 6 é par. O que se conclui sobre um número ímpar?",
      "desafioResposta": "Não é múltiplo de 6.",
      "banca": "IFES (executora; banca não explicitada no caderno)",
      "orgao": "IFES",
      "ano": 2026,
      "prova": "IFES — Assistente em Administração — Edital nº 01/2025",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 12,
      "fonte": {
        "arquivoTranscricao": "Lote8_IFES_questoes(3).txt",
        "pagina": "7",
        "disciplinaOriginal": "Raciocínio Lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "FINAL/PÓS-RECURSO",
        "fonteGabaritoTXT": "Gabarito após recurso IFES, Assistente em Administração",
        "urlProva": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/caderno-de-prova-assistente-em-administracao.pdf",
        "urlGabaritoConferido": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/gabarito-assistente-em-administracao.pdf",
        "urlGabaritoPosRecurso": "https://drive.google.com/file/d/1bL8akQy-7vRmomewG1DrHFlMU0u68XoM/view?usp=drive_link",
        "conferencia": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_PRELIMINAR",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
    },
    "optionComments": [
      "A frase representa Q→P, a recíproca de P→Q. A premissa hipotética não exclui que alimentos não naturais possam fazer bem, portanto não permite a inversão.",
      "A opção representa a inversa ¬P→¬Q, que não decorre da condicional. Ausência da condição natural não permite concluir efeito negativo sobre a saúde.",
      "No exercício, P=natural e Q=faz bem. A contrapositiva de P→Q é ¬Q→¬P. Interpretando fazer mal como não fazer bem, a conclusão é válida sob a premissa hipotética, não como orientação nutricional.",
      "A afirmação repete a recíproca Q→P, que não é equivalente à premissa. O fato de fazer bem não é apresentado como condição suficiente para ser natural.",
      "As opções A e D são recíprocas e B é a inversa, sem validade necessária. Somente a contrapositiva da premissa hipotética pode ser deduzida."
    ]
  },
  "Q-REAL-RAC-L05-0002": {
    "expected": {
      "id": "Q-REAL-RAC-L05-0002",
      "moduleId": "RAC-07",
      "subtopicId": "RAC-07-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Diagrama de Venn com duas classes",
      "stem": "Em um grupo de 27 amigos que não se viam desde os tempos da escola, descobriu-se que 13 tocam violão, 7 sabem contar piadas e 12 não tocam violão nem sabem contar piadas. É CORRETO concluir que",
      "options": [
        "3 pessoas tocam violão e sabem contar piadas.",
        "6 pessoas tocam violão e não sabem contar piadas.",
        "6 pessoas sabem contar piadas e não tocam violão.",
        "2 pessoas sabem contar piadas e não tocam violão.",
        "11 pessoas tocam violão e não sabem contar piadas."
      ],
      "answer": 3,
      "optionComments": [
        "A interseção contém 5, não 3.",
        "Apenas violão contém 8, não 6.",
        "Apenas piadas contém 2, não 6.",
        "2 amigos contam piadas sem tocar violão.",
        "Apenas violão contém 8, não 11."
      ],
      "explanation": "Se V é o grupo que toca violão e P o que conta piadas, 27−12=15 amigos pertencem à união. Pela fórmula |V∪P|=|V|+|P|−|V∩P|, temos 15=13+7−x, logo x=5. Apenas violão: 13−5=8; apenas piadas: 7−5=2. Conferência: 8+5+2+12=27.",
      "concept": "Inclusão-exclusão: some os conjuntos e subtraia a interseção contada duas vezes.",
      "trap": "Usar o total de 27 como união, ignorando os 12 de fora.",
      "examTip": "Preencha primeiro a interseção, depois as regiões exclusivas e a parte de fora.",
      "newExample": "Em 20 pessoas, 5 não praticam A nem B, 10 praticam A e 8 praticam B: interseção 3.",
      "challenge": "Em 30 pessoas, 8 não praticam A nem B, 15 praticam A e 12 B. Quantas apenas B?",
      "desafioResposta": "7: interseção 15+12−22=5; 12−5=7.",
      "banca": "IFES (executora; banca não explicitada no caderno)",
      "orgao": "IFES",
      "ano": 2026,
      "prova": "IFES — Assistente em Administração — Edital nº 01/2025",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 15,
      "fonte": {
        "arquivoTranscricao": "Lote8_IFES_questoes(3).txt",
        "pagina": "8",
        "disciplinaOriginal": "Raciocínio Lógico",
        "gabaritoTXT": "D",
        "situacaoTXT": "FINAL/PÓS-RECURSO",
        "fonteGabaritoTXT": "Gabarito após recurso IFES, Assistente em Administração",
        "urlProva": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/caderno-de-prova-assistente-em-administracao.pdf",
        "urlGabaritoConferido": "https://www.ifes.edu.br/images/stories/-publicacoes/processos-seletivos/servidores/2025/2025-01/prova/gabarito-assistente-em-administracao.pdf",
        "urlGabaritoPosRecurso": "https://drive.google.com/file/d/1bL8akQy-7vRmomewG1DrHFlMU0u68XoM/view?usp=drive_link",
        "conferencia": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_PRELIMINAR",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      },
      "observacaoTecnicaGabarito": "Gabarito preliminar oficial de 23/02/2026 conferido; coincide com o TXT (identificado como final/pós-recurso) e a resolução independente. O PDF pós-recurso de 17/03/2026 foi localizado, mas seu conteúdo não pôde ser lido para confirmação externa."
    },
    "optionComments": [
      "O total que possui ao menos uma habilidade é 27−12=15. A interseção é 13+7−15=5, não três pessoas.",
      "Somente violão corresponde a 13 menos os cinco que também contam piadas. São oito amigos, e não seis.",
      "Somente piadas corresponde a sete menos os cinco que também tocam violão. O resultado é dois, não seis.",
      "A união contém 15 pessoas. Pela inclusão-exclusão, a interseção é 13+7−15=5; apenas piadas são 7−5=2 pessoas.",
      "Onze pessoas somente no violão deixariam interseção de dois, produzindo união 13+7−2=18. A união informada indiretamente possui apenas quinze."
    ]
  }
};
