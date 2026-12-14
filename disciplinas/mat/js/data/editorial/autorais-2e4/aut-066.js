// AUT-066: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-22-002-06",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-002",
      "topic": "Gráficos de barras, colunas e linhas",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise as afirmações a respeito do gráfico.\nI. A maior diferença absoluta entre as unidades ocorre em março.\nII. De janeiro a março, a participação da unidade Norte no total aumenta.\nIII. Em fevereiro, a unidade Sul representa 5/11 do total do mês.\nQuais estão corretas?",
      "options": [
        "I e II, apenas",
        "II e III, apenas",
        "I e III, apenas",
        "I, II e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é falsa: 70/130 é maior que 80/180.",
        "Incorreta: II é falsa e I é verdadeira: diferenças 10, 15 e 20.",
        "Correta: I e III são verdadeiras; II é falsa.",
        "Incorreta: Inclui II, que confunde ampliação da contagem com ampliação da participação."
      ],
      "explanation": "I: diferenças |70−60|=10, |90−75|=15, |80−100|=20. II: Norte passa de 70/130≈53,85% a 80/180≈44,44%, queda. III: 75/165=5/11.",
      "concept": "Diferença absoluta e participação relativa respondem a perguntas distintas.",
      "trap": "Uma unidade pode ter mais pedidos e menor participação no total.",
      "examTip": "Avalie cada proposição isoladamente antes de ler as combinações.",
      "newExample": "Um grupo passa de 40 em 80 para 45 em 100: a contagem aumenta, mas a participação cai de 50% para 45%.",
      "challenge": "Uma unidade passa de 60/150 para 72/200. A participação cresceu?",
      "desafioResposta": "Não: 40% passa a 36%.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G01",
      "textoBaseId": "TXT-AUT-MAT-G01-0002"
    },
    "id": "Q-MAT-22-002-06",
    "optionComments": [
      "Incorreta. I é verdadeira: as diferenças são 10, 15 e 20; II é falsa, porque 70/130 supera 80/180, mesmo com aumento da contagem.",
      "Incorreta. II é falsa: Norte cai de 53,85% para 44,44%; III é verdadeira, pois 75/165=5/11. A alternativa exclui I, que é verdadeira.",
      "Correta. Março tem a maior diferença, 20 contra 10 e 15; em fevereiro Sul representa 75/165=5/11. A participação de Norte cai de 53,85% para 44,44%, tornando II falsa.",
      "Incorreta. Inclui II indevidamente: Norte cresce em quantidade, mas sua participação no total diminui; I e III são verdadeiras."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-002-07",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-002",
      "topic": "Gráficos de barras, colunas e linhas",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "No gráfico de linhas, a meta para maio é reduzir o estoque de abril em 25%. A administração prevê receber 50 novos processos em maio. Quantos processos deverão ser encerrados no mês para atingir exatamente a meta, supondo que essas são as únicas entradas e saídas?",
      "options": [
        "40",
        "90",
        "120",
        "50"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 40 é somente a redução desejada, ignorando as entradas.",
        "Correta: Estoque desejado=120; 160+50−120=90 encerramentos.",
        "Incorreta: 120 é o estoque final pretendido, não o fluxo encerrado.",
        "Incorreta: Encerrar apenas o volume recebido em maio manteria o estoque de abril (160), sem a redução desejada."
      ],
      "explanation": "Abril termina com 160 pendências. Meta de maio: 160×0,75=120. Balanço: 160+50−E=120; E=90.",
      "concept": "Um gráfico de estoque mostra saldos em instantes; entradas e saídas são fluxos do período.",
      "trap": "Aplicar o percentual à entrada do mês ou tratar saldo como fluxo.",
      "examTip": "Use estoque final = estoque inicial + entradas − saídas.",
      "newExample": "Com 80 pendências e 30 entradas, para terminar com 60, devem sair 50.",
      "challenge": "Com 100 pendências, 45 entradas e meta de queda de 10%, quantas saídas?",
      "desafioResposta": "100+45−90=55.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G01",
      "textoBaseId": "TXT-AUT-MAT-G01-0003"
    },
    "id": "Q-MAT-22-002-07",
    "optionComments": [
      "Incorreta. 40 é somente a redução líquida de 25% de 160; ignorar as 50 entradas deixaria 170 processos.",
      "Correta. A meta é 160×0,75=120; pelo balanço 160+50−x=120, são necessários 90 encerramentos.",
      "Incorreta. 120 é o estoque final pretendido, não as saídas. Encerrar 120 deixaria 90 processos.",
      "Incorreta. Encerrar 50 somente compensa as entradas e mantém o estoque em 160, sem a redução exigida."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-003-02",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-003",
      "topic": "Gráficos de setores e percentuais",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Em gráfico de setores com 150 ocorrências, um setor de 144° representa __ do total e contém __ ocorrências.",
      "options": [
        "20% e 30",
        "40% e 60",
        "45% e 45",
        "60% e 90"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 144° não é um quinto do círculo: corresponde a 40%.",
        "Correta: 144/360=0,40=40%; 0,40×150=60 ocorrências.",
        "Incorreta: 45% não decorre da razão 144/360.",
        "Incorreta: 60% corresponderia a 216°, e não a 144°."
      ],
      "explanation": "144/360=0,40=40%; 0,40×150=60 ocorrências. A regra utilizada é: Um setor de θ graus representa θ/360 do todo; o ângulo correspondente a p% é 360×p/100. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Dividir o ângulo por 100 em vez de por 360.",
      "newExample": "Setor de 72° num total de 200 representa 20% e contém 40 registros.",
      "challenge": "Qual ângulo representaria 60% do mesmo círculo?",
      "concept": "Um setor de θ graus representa θ/360 do todo; o ângulo correspondente a p% é 360×p/100.",
      "examTip": "Para contagens por setor, confirme o total antes de aplicar o percentual. Graus do ângulo não são unidades percentuais.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-22-003-02",
    "optionComments": [
      "Incorreta. 20% corresponde a 72°, não 144°; seriam 30 ocorrências em um total de 150.",
      "Correta. 144/360=0,4=40%; multiplicar 150 por 0,4 resulta em 60 ocorrências.",
      "Incorreta. 45% exigiria 162° e corresponderia a 67,5 de 150; nenhum desses valores corresponde ao setor informado.",
      "Incorreta. 60% equivale a 216°; embora 90 seja 60% de 150, o ângulo dado corresponde a 40%."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-003-04",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-003",
      "topic": "Gráficos de setores e percentuais",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Em gráfico de setores com 500 casos, A tem ângulo de 72°, B de 108° e C de 180°. I. A reúne 100 casos. II. B reúne 150 casos. III. C reúne 200 casos. Assinale V/F.",
      "options": [
        "F, V, V",
        "V, F, V",
        "V, V, V",
        "V, V, F"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: I é verdadeira: 72° representa 20% dos 500 casos.",
        "Incorreta: II é verdadeira: 108° representa 30% dos casos.",
        "Incorreta: III é falsa: 180° corresponde à metade dos 500 casos, isto é, 250.",
        "Correta: A=72/360×500=100; B=108/360×500=150; C=180/360×500=250, não 200."
      ],
      "explanation": "A=72/360×500=100; B=108/360×500=150; C=180/360×500=250, não 200.",
      "trap": "Multiplicar graus pelo total sem normalizar por 360°.",
      "newExample": "Setor de 36° em 500 casos reúne 50 casos.",
      "challenge": "Quantos casos há juntos em A e C?",
      "concept": "Um setor de θ graus representa θ/360 do todo; o ângulo correspondente a p% é 360×p/100.",
      "examTip": "Para contagens por setor, confirme o total antes de aplicar o percentual. Graus do ângulo não são unidades percentuais.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-22-003-04",
    "optionComments": [
      "Incorreta. I é verdadeira, pois 72/360×500=100; III é falsa, porque 180° representa metade, ou 250.",
      "Incorreta. II é verdadeira: 108/360×500=150; III é falsa, pois metade de 500 vale 250.",
      "Incorreta. Os dois primeiros setores reúnem 100 e 150 casos, mas o terceiro reúne 250, não 200.",
      "Correta. A=72/360×500=100; B=108/360×500=150; C=180/360×500=250. Logo I e II verdadeiras e III falsa."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-003-06",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-003",
      "topic": "Gráficos de setores e percentuais",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "O gráfico corresponde a 400 registros. Na revisão, foram incluídos 40 novos registros de Arquivo, sem alteração nas demais categorias. Qual será a participação de Arquivo no total revisado?",
      "options": [
        "30%",
        "27,27% (aproximadamente)",
        "18,18% (aproximadamente)",
        "20%"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 120/400 usa a base antiga.",
        "Correta: 80+40=120 e o total passa a 440; 120/440≈27,27%.",
        "Incorreta: 80/440 atualiza o total, mas esquece que todos os 40 novos registros são de Arquivo.",
        "Incorreta: 20% era a participação anterior, não a revisada."
      ],
      "explanation": "Arquivo: 20% de 400=80. Após inclusão, 120 registros em 440. 120/440=3/11≈27,27%.",
      "concept": "Setores são recalculados quando muda o total da população.",
      "trap": "Somar 10 pontos percentuais à participação anterior mantendo denominador fixo.",
      "examTip": "Reconstrua contagens antes de recalcular a distribuição.",
      "newExample": "Em 100 documentos, 30 são físicos. Entram 20 físicos; agora 50/120≈41,67%.",
      "challenge": "60 de 300 registros têm uma marca. Entram 20 marcados; qual a nova participação?",
      "desafioResposta": "80/320 = 25%.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G01",
      "textoBaseId": "TXT-AUT-MAT-G01-0004"
    },
    "id": "Q-MAT-22-003-06",
    "optionComments": [
      "Incorreta. 30% vem de 120/400, usando o total anterior; o novo denominador inclui os 40 registros adicionais.",
      "Correta. Arquivo tinha 0,2×400=80; agora são 120 de 440 registros, ou 120/440×100≈27,27%.",
      "Incorreta. 18,18% vem de 80/440, atualizando o total sem acrescentar os 40 registros ao numerador.",
      "Incorreta. 20% é a proporção anterior; acrescentar registros exclusivamente a Arquivo eleva sua participação para 120/440."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-003-07",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-003",
      "topic": "Gráficos de setores e percentuais",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Em outro levantamento, uma prefeitura obteve a mesma distribuição percentual do gráfico para um total de 600 registros. Julgue:\nI. O setor Arquivo tem 120 registros.\nII. A diferença entre Atendimento e Protocolo é de 30 registros.\nIII. O ângulo de Protocolo aumenta 50% em relação ao gráfico original.\nQual é a sequência?",
      "options": [
        "V, F, V",
        "F, V, F",
        "V, V, V",
        "V, V, F"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: II é verdadeira, e III falsa: a diferença é 5% de 600; a geometria não muda.",
        "Incorreta: I é verdadeira: 20% de 600=120.",
        "Incorreta: III é falsa, pois a proporção não mudou.",
        "Correta: I e II corretas; a fatia de 25% continua com 90°."
      ],
      "explanation": "I: 0,20×600=120. II: (0,30−0,25)×600=30. III: o ângulo depende da proporção, não da quantidade absoluta; continua 90°.",
      "concept": "Gráficos de setores com o mesmo perfil percentual podem representar totais diferentes.",
      "trap": "Confundir crescimento da população com crescimento angular.",
      "examTip": "Compare ângulos por porcentagem e volumes por porcentagem vezes total.",
      "newExample": "Dois eventos têm 40% de inscrições de servidores: em 50 e 200 inscritos, as contagens são 20 e 80, mas os ângulos são 144°.",
      "challenge": "Se uma categoria tem 15% em duas amostras de 200 e 500, quais as contagens e o ângulo?",
      "desafioResposta": "30 e 75; em ambas 54°.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G01",
      "textoBaseId": "TXT-AUT-MAT-G01-0004"
    },
    "id": "Q-MAT-22-003-07",
    "optionComments": [
      "Incorreta. II também é verdadeira: (30%−25%)×600=30; III é falsa, pois o ângulo depende da proporção, não da contagem.",
      "Incorreta. I é verdadeira: 20% de 600 equivale a 120; II é verdadeira e III falsa.",
      "Incorreta. III é falsa: Protocolo continua representando 25% do círculo, isto é, 90°, ainda que a contagem cresça.",
      "Correta. I: 0,2×600=120; II: 0,05×600=30; III: 0,25×360°=90°, sem mudança. Sequência V,V,F."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-003-08",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-003",
      "topic": "Gráficos de setores e percentuais",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Em uma distribuição circular de 720 processos, um setor tem 126° e outro, 90°. Um lote de 36 processos é transferido do primeiro para o segundo, sem mudar o total. Os setores ficam, respectivamente, com ___ e ___.",
      "options": [
        "108° e 108°",
        "90° e 126°",
        "119,7° e 96,3°",
        "126° e 108°"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 36/720×360°=18°; 126−18=108 e 90+18=108.",
        "Incorreta: Usa 36 processos como 36 graus.",
        "Incorreta: Calcula 5% de 126° (6,3°), em vez de 5% do círculo completo (18°).",
        "Incorreta: Acrescenta ao segundo sem retirar do primeiro."
      ],
      "explanation": "Cada processo corresponde a 360/720=0,5°. Transferir 36 desloca 18°. Os novos ângulos são 108° e 108°.",
      "concept": "Transferência interna conserva o total de 360°.",
      "trap": "Usar a contagem transferida diretamente em graus.",
      "examTip": "Encontre o valor angular de uma unidade ou converta a fração do total.",
      "newExample": "Em 180 itens, 9 itens equivalem a 18°. Uma transferência de 9 desloca 18° entre setores.",
      "challenge": "Em 900 itens, qual o deslocamento angular ao transferir 25?",
      "desafioResposta": "25/900×360°=10°.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G01"
    },
    "id": "Q-MAT-22-003-08",
    "optionComments": [
      "Correta. Cada processo vale 360°/720=0,5°; transferir 36 desloca 18°. Os setores passam a 126−18=108° e 90+18=108°.",
      "Incorreta. Confunde 36 processos com 36 graus; são dois processos por grau, então o deslocamento é de 18°.",
      "Incorreta. 6,3° corresponde a 5% de 126°, mas os 36 processos representam 5% do círculo inteiro, ou 18°.",
      "Incorreta. Aumenta corretamente o segundo setor em 18°, mas o primeiro deve perder os mesmos 18° para manter o total."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-004-02",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-004",
      "topic": "Taxas de crescimento e comparação temporal",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um setor registrou 80 atendimentos em abril e 92 em maio. Qual foi o crescimento percentual sobre abril?",
      "options": [
        "12%",
        "15%",
        "20%",
        "25%"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 12 é a variação absoluta, não a porcentagem sobre a base 80.",
        "Correta: Aumento absoluto=92−80=12; relativo=12/80=0,15=15%.",
        "Incorreta: 20% de 80 seria acréscimo de 16 atendimentos.",
        "Incorreta: 25% de 80 seria acréscimo de 20 atendimentos."
      ],
      "explanation": "Aumento absoluto=92−80=12; relativo=12/80=0,15=15%. A regra utilizada é: Variação absoluta=final−inicial; variação percentual=(final−inicial)/inicial×100%, se inicial ≠0. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Confundir diferença em unidades com taxa percentual.",
      "newExample": "De 60 para 72, crescimento=12/60=20%.",
      "challenge": "Quantos atendimentos equivalem a 10% de 80?",
      "concept": "Variação absoluta=final−inicial; variação percentual=(final−inicial)/inicial×100%, se inicial ≠0.",
      "examTip": "A base percentual muda a cada comparação; +20% seguido de −20% não anula exatamente a mudança.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-22-004-02",
    "optionComments": [
      "Incorreta. 12 é o aumento em unidades, não em porcentagem; deve-se dividir 92−80 pela base inicial de 80.",
      "Correta. O crescimento sobre abril é (92−80)/80×100=15%; maio equivale a 115% de abril.",
      "Incorreta. 20% de 80 corresponde a 16 atendimentos extras e levaria a 96, não 92.",
      "Incorreta. 25% de 80 equivale a 20 atendimentos extras, levando a 100, não 92."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-004-03",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-004",
      "topic": "Taxas de crescimento e comparação temporal",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Uma série mensal apresenta 200, 250 e 225 registros. I. Do primeiro ao segundo mês, houve alta de 25%. II. Do segundo ao terceiro, queda de 10%. III. Do primeiro ao terceiro, aumento de 25%. Quais são verdadeiras?",
      "options": [
        "Apenas I e II",
        "Apenas I e III",
        "Apenas II e III",
        "I, II e III"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: (250−200)/200=25%; (225−250)/250=−10%; (225−200)/200=12,5%, não 25%.",
        "Incorreta: III é falsa: a variação total é 12,5%, mas II é verdadeira.",
        "Incorreta: I também é verdadeira, porque 50/200=25%.",
        "Incorreta: III é falsa: o indicador final é 225, não 250."
      ],
      "explanation": "(250−200)/200=25%; (225−250)/250=−10%; (225−200)/200=12,5%, não 25%.",
      "trap": "Usar o crescimento do primeiro salto como crescimento total de todo o período.",
      "newExample": "Fatores 1,25×0,9=1,125 representam alta líquida de 12,5%.",
      "challenge": "Qual a variação absoluta do primeiro ao terceiro mês?",
      "concept": "Variação absoluta=final−inicial; variação percentual=(final−inicial)/inicial×100%, se inicial ≠0.",
      "examTip": "A base percentual muda a cada comparação; +20% seguido de −20% não anula exatamente a mudança.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-22-004-03",
    "optionComments": [
      "Correta. I: 50/200=25%; II: −25/250=−10%; III: 25/200=12,5%, não 25%. Somente I e II.",
      "Incorreta. I é verdadeira, mas III é falsa, pois o crescimento total é 12,5%; exclui II, que é verdadeira.",
      "Incorreta. II é verdadeira, mas III é falsa; I é verdadeira porque o acréscimo inicial de 50 equivale a 25% de 200.",
      "Incorreta. III invalida o conjunto: os fatores sucessivos 1,25×0,9=1,125 representam aumento líquido de 12,5%."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-004-04",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-004",
      "topic": "Taxas de crescimento e comparação temporal",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Um indicador assume os valores 100, 120 e 108 nos períodos 1, 2 e 3. Associe 1. Variação absoluta 1→2; 2. Variação percentual 2→3; 3. Variação percentual 1→3. A) +20; B) +8%; C) −10%. Qual a associação correta?",
      "options": [
        "1-A, 2-C, 3-B",
        "1-B, 2-C, 3-A",
        "1-A, 2-B, 3-C",
        "1-C, 2-A, 3-B"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 1→2: 120−100=+20 (A). 2→3: −12/120=−10% (C). 1→3: +8/100=+8% (B).",
        "Incorreta: O primeiro item é diferença absoluta +20, não taxa de +8%.",
        "Incorreta: A passagem 2→3 é queda de 10%, não aumento de 8%.",
        "Incorreta: O primeiro item é +20 unidades, não −10%."
      ],
      "explanation": "1→2: 120−100=+20 (A). 2→3: −12/120=−10% (C). 1→3: +8/100=+8% (B).",
      "trap": "Misturar diferença absoluta, porcentagem e diferentes bases de comparação.",
      "newExample": "Para 50, 60, 54: diferença 1→2=+10, taxa 2→3=−10%, taxa 1→3=+8%.",
      "challenge": "Qual a variação percentual do período 1 ao período 2?",
      "concept": "Variação absoluta=final−inicial; variação percentual=(final−inicial)/inicial×100%, se inicial ≠0.",
      "examTip": "A base percentual muda a cada comparação; +20% seguido de −20% não anula exatamente a mudança.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-22-004-04",
    "optionComments": [
      "Correta. 1=120−100=20 unidades (A); 2=(108−120)/120=−10% (C); 3=(108−100)/100=8% (B).",
      "Incorreta. Troca 1 e 3: +8% é a taxa total, enquanto a primeira diferença absoluta vale +20 unidades.",
      "Incorreta. O item 2 é queda de 12 sobre 120, ou −10%; o item 3 é aumento de 8 sobre 100, ou +8%.",
      "Incorreta. O item 1 é +20 unidades e o item 2 é −10%; apenas o item 3 está associado corretamente."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-005-03",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-005",
      "topic": "Questões com múltiplas fontes de dados",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um relatório informa estoque inicial de 40 processos, 70 novos recebidos e 50 concluídos. A tabela das equipes informa 30 conclusões da equipe A e 20 da B, já incluídas nas 50 do relatório. Qual é o estoque final?",
      "options": [
        "10 processos",
        "40 processos",
        "60 processos",
        "110 processos"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 10 resulta de descontar 50 duas vezes (40+70−50−50).",
        "Incorreta: 40 ignora a diferença entre entradas e conclusões.",
        "Correta: As 30+20 conclusões detalham o total 50, não são saídas adicionais. Saldo=40+70−50=60.",
        "Incorreta: 110 soma estoque inicial e entradas sem descontar as 50 saídas."
      ],
      "explanation": "As 30+20 conclusões detalham o total 50, não são saídas adicionais. Saldo=40+70−50=60.",
      "trap": "Dupla contagem dos mesmos registros porque aparecem em fontes diferentes.",
      "newExample": "Saldo inicial 20, entradas 40, conclusões 30 já desagregadas por equipes deixam 30.",
      "challenge": "Se o setor concluísse mais 10 processos após o relatório, qual seria o saldo?",
      "concept": "Conferência de dados exige identificar unidade, período, denominador, categorias sobrepostas e a relação saldo final=saldo inicial+entradas−saídas.",
      "examTip": "Antes de somar dados de fontes distintas, verifique se são parcelas novas ou detalhamentos do mesmo total.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-22-005-03",
    "optionComments": [
      "Incorreta. 10 resulta de descontar as mesmas 50 conclusões duas vezes; os subtotais por equipe não são saídas adicionais.",
      "Incorreta. 40 é o saldo inicial; as entradas superam as conclusões em 20, logo o estoque aumenta para 60.",
      "Correta. Saldo=40+70−50=60. As 30 e 20 conclusões são componentes das 50 já descontadas.",
      "Incorreta. 110 é o estoque antes das conclusões, pois 40+70=110; falta descontar 50 saídas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-005-04",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-005",
      "topic": "Questões com múltiplas fontes de dados",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Um setor tinha 15 processos pendentes, recebeu 85 novos e concluiu 60. A tabela de equipes detalha as 60 conclusões como 35 e 25. I. O saldo final é 40. II. As conclusões das equipes somam 60. III. O relatório e a tabela representam juntos 120 conclusões distintas. Qual sequência V/F?",
      "options": [
        "V, V, V",
        "V, F, F",
        "V, V, F",
        "F, V, F"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: III é falsa porque a tabela desagrega o total do relatório.",
        "Incorreta: II é verdadeira: 35+25=60.",
        "Correta: Saldo=15+85−60=40. As equipes têm 35+25=60, mas são as mesmas 60 do relatório, não outras 60.",
        "Incorreta: I é verdadeira: 15+85−60=40."
      ],
      "explanation": "Saldo=15+85−60=40. As equipes têm 35+25=60, mas são as mesmas 60 do relatório, não outras 60.",
      "trap": "Tratar subtotal detalhado em outra fonte como observação adicional.",
      "newExample": "Se 80 registros totais são divididos em grupos de 45 e 35, não existem 160 registros.",
      "challenge": "Se a entrada caísse para 65, mantendo as conclusões, qual seria o saldo final?",
      "concept": "Conferência de dados exige identificar unidade, período, denominador, categorias sobrepostas e a relação saldo final=saldo inicial+entradas−saídas.",
      "examTip": "Antes de somar dados de fontes distintas, verifique se são parcelas novas ou detalhamentos do mesmo total.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-22-005-04",
    "optionComments": [
      "Incorreta. III é falsa: a tabela discrimina as mesmas 60 conclusões, e não outras 60; I e II são verdadeiras.",
      "Incorreta. II é verdadeira: 35+25=60, exatamente o total informado. I é verdadeira e III falsa.",
      "Correta. 15+85−60=40; 35+25=60; relatório e tabela contam as mesmas conclusões, não 120 distintas. V,V,F.",
      "Incorreta. I é verdadeira: das 100 pendências após entradas retiram-se 60, restando 40; II é verdadeira e III falsa."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-005-05",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-005",
      "topic": "Questões com múltiplas fontes de dados",
      "type": "ce",
      "difficulty": "media",
      "stem": "Considerando as duas tabelas, a unidade com maior proporção de atendimentos no prazo é a unidade Norte.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Norte: 180/240=75%; Sul: 112/140=80%. Contagem maior não garante taxa maior.",
        "Correta: Sul apresenta 80%, superior aos 75% de Norte."
      ],
      "explanation": "Cruzando os dados pelo nome da unidade, divide-se o número no prazo pelo volume de cada uma: Norte 75%, Sul 80%.",
      "concept": "Indicadores de desempenho combinam numerador e denominador referentes ao mesmo universo.",
      "trap": "Escolher a maior contagem de atendimentos no prazo em vez da maior proporção.",
      "examTip": "Junte fontes pela mesma chave (unidade, período e definição).",
      "newExample": "A atende 90 de 100 no prazo; B atende 120 de 150. A tem 90%, B 80%.",
      "challenge": "X realiza 45 de 60 no prazo; Y, 56 de 80. Quem tem a maior taxa?",
      "desafioResposta": "X: 75% contra 70%.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G01",
      "textoBaseId": "TXT-AUT-MAT-G01-0005"
    },
    "id": "Q-MAT-22-005-05",
    "optionComments": [
      "Incorreta. Norte tem mais atendimentos no prazo em números absolutos, mas 180/240=75%, inferior aos 112/140=80% de Sul.",
      "Correta. A taxa de Sul é 80%, contra 75% de Norte. É necessário usar o total de cada unidade como denominador."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-005-06",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-005",
      "topic": "Questões com múltiplas fontes de dados",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "As tabelas referem-se ao mesmo mês e os grupos das duas unidades não se sobrepõem. Qual a taxa global de atendimentos no prazo, arredondada a uma casa decimal?",
      "options": [
        "76,8%",
        "77,5%",
        "75,0%",
        "80,0%"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: (180+112)/(240+140)=292/380≈76,8%.",
        "Incorreta: 77,5% é a média simples de 75% e 80%, sem ponderação pelos volumes.",
        "Incorreta: 75% é apenas a taxa Norte.",
        "Incorreta: 80% é apenas a taxa Sul."
      ],
      "explanation": "Total no prazo=180+112=292. Total atendido=240+140=380. Taxa global=292/380×100≈76,8%.",
      "concept": "Taxas globais de grupos disjuntos são médias ponderadas pelos respectivos denominadores.",
      "trap": "Dar peso igual a unidades com volumes diferentes.",
      "examTip": "Some numeradores e denominadores; não some nem tire média simples das taxas.",
      "newExample": "A atende 20/25 e B 9/15; juntos 29/40=72,5%, não 70%.",
      "challenge": "Setor A: 18/20; B: 28/40. Qual a taxa conjunta?",
      "desafioResposta": "46/60≈76,67%.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G01",
      "textoBaseId": "TXT-AUT-MAT-G01-0005"
    },
    "id": "Q-MAT-22-005-06",
    "optionComments": [
      "Correta. Os grupos são disjuntos: (180+112)/(240+140)=292/380≈76,842%, arredondados a 76,8%.",
      "Incorreta. 77,5% é a média simples de 75% e 80%; os volumes 240 e 140 são distintos, exigindo ponderação.",
      "Incorreta. 75% é somente a taxa de Norte; omite o numerador e o denominador da unidade Sul.",
      "Incorreta. 80% é somente a taxa de Sul; a inclusão dos 240 atendimentos de Norte reduz a taxa conjunta."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-005-07",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-005",
      "topic": "Questões com múltiplas fontes de dados",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Um relatório de fiscalização informa 96 estabelecimentos visitados. Um painel registra 64 visitas por equipe A e 52 por equipe B, sem repetição interna, cobrindo todos os estabelecimentos. Outro relatório informa que 18 estabelecimentos apresentaram pendências. Julgue:\nI. As duas equipes visitaram 20 estabelecimentos em comum.\nII. A proporção de estabelecimentos com pendências é 18/116.\nIII. Exatamente 76 estabelecimentos foram visitados por uma única equipe.\nQual é a sequência?",
      "options": [
        "V, F, V",
        "V, V, F",
        "F, F, V",
        "V, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Interseção=20; taxa=18/96; exclusivos=76.",
        "Incorreta: II é falsa: 116 soma visitas, não estabelecimentos; III é verdadeira.",
        "Incorreta: I é verdadeira: 64+52−96=20.",
        "Incorreta: II é falsa; deve-se usar a população única."
      ],
      "explanation": "Pela inclusão-exclusão, A∩B=64+52−96=20. Pendências incidem sobre 96 estabelecimentos, portanto 18/96. Visitados exclusivamente por uma equipe: 96−20=76.",
      "concept": "Fontes podem contar eventos e entidades distintas; a união elimina duplicidade.",
      "trap": "Confundir o total de visitas de duas equipes com a quantidade de estabelecimentos.",
      "examTip": "Desenhe dois conjuntos e identifique a unidade de contagem de cada fonte.",
      "newExample": "Em 70 usuários únicos, 45 usam serviço A e 40 usam B: 15 usam ambos e 55 exatamente um.",
      "challenge": "Em 110 pessoas únicas, 70 estão em A e 65 em B. Quantas estão exatamente em um dos grupos?",
      "desafioResposta": "Interseção=25; exclusivos=110−25=85.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G01"
    },
    "id": "Q-MAT-22-005-07",
    "optionComments": [
      "Correta. I: 64+52−96=20 comuns; II: 18/96, não 18/116; III: 96−20=76 exclusivos. V,F,V.",
      "Incorreta. II é falsa porque 116 inclui duas vezes os 20 estabelecimentos comuns; III é verdadeira, pois há 76 exclusivos.",
      "Incorreta. I é verdadeira pela inclusão-exclusão: 64+52−96=20; II é falsa e III verdadeira.",
      "Incorreta. II é falsa: a população de estabelecimentos distintos é 96; 116 é a soma de visitas, com duplicidade."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT066_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut066(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-066 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-066 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-066 contém IDs órfãos');return result;}
