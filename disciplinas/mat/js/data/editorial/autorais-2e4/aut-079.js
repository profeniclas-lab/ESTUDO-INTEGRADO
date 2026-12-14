// AUT-079: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-RAC-02-005-04",
      "moduleId": "RAC-02",
      "subtopicId": "RAC-02-005",
      "topic": "Tradução entre linguagem natural e símbolos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Se p=“A inscrição foi confirmada” e q=“O pagamento foi registrado”, qual fórmula traduz “A inscrição só é confirmada se o pagamento foi registrado”?",
      "options": [
        "q→p",
        "p↔q",
        "p→q",
        "¬p→q"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: q→p significaria que todo pagamento garante confirmação, o que não é afirmado.",
        "Incorreta: A bicondicional acrescentaria uma condição recíproca não mencionada.",
        "Correta: “p somente se q” expressa que q é condição necessária de p: se a inscrição foi confirmada, o pagamento foi registrado.",
        "Incorreta: ¬p→q exigiria pagamento em caso de inscrição não confirmada."
      ],
      "explanation": "“p somente se q” expressa que q é condição necessária de p: se a inscrição foi confirmada, o pagamento foi registrado.",
      "trap": "Ler “só se” como “se” e inverter a condicional.",
      "newExample": "“B é suficiente para A” corresponde a q→p, com a seta partindo da condição suficiente.",
      "challenge": "Qual fórmula simboliza “exatamente uma de p e q”?",
      "concept": "“A se B” representa B→A; “A somente se B” representa A→B; “A se e somente se B” representa A↔B.",
      "examTip": "“Somente se” indica a condição necessária depois da expressão; “se” isolado introduz a condição suficiente.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-02-005-04",
    "optionComments": [
      "Incorreta. q→p tornaria o pagamento suficiente para confirmação. O enunciado afirma apenas que pagamento é necessário, não que sozinho confirma a inscrição.",
      "Incorreta. p↔q acrescentaria q→p, a recíproca não informada. 'Só se' indica necessidade, não equivalência.",
      "Correta. Em 'p somente se q', q é condição necessária para p: p→q. Se a inscrição está confirmada, o pagamento deve estar registrado.",
      "Incorreta. ¬p→q exigiria pagamento até quando a inscrição não está confirmada. Isso não é afirmado pela regra, que trata de p verdadeiro."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-21-001-04",
      "moduleId": "MAT-21",
      "subtopicId": "MAT-21-001",
      "topic": "Prismas e paralelepípedos",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Um prisma reto tem base de área 30 cm² e altura 6 cm. I. Seu volume é 180 cm³. II. Se só a altura duplicar, o volume será 360 cm³. III. Se só a área da base triplicar, o volume será 600 cm³. Quais estão corretas?",
      "options": [
        "Apenas I",
        "Apenas I e II",
        "Apenas II e III",
        "I, II e III"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II também é verdadeira: duplicar a altura duplica o volume.",
        "Correta: V=30×6=180 cm³; altura dupla gera 360 cm³. Base três vezes maior gera 540 cm³, não 600.",
        "Incorreta: III é falsa, porque 90×6=540 cm³.",
        "Incorreta: III é falsa: o valor 600 não corresponde a 3×180."
      ],
      "explanation": "V=30×6=180 cm³; altura dupla gera 360 cm³. Base três vezes maior gera 540 cm³, não 600.",
      "trap": "Aplicar fator de escala incorreto a uma única dimensão.",
      "newExample": "Uma base de 12 cm² e altura 4 cm gera 48 cm³; triplicar apenas a base gera 144 cm³.",
      "challenge": "Qual seria o volume se altura e área da base duplicassem simultaneamente?",
      "concept": "Para um prisma reto, V=A_base×h; para paralelepípedo retângulo, V=comprimento×largura×altura.",
      "examTip": "Multiplicar as três dimensões funciona apenas para bases retangulares. Para outros prismas, calcule a área da base correta.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-21-001-04",
    "optionComments": [
      "Incorreta. II também é verdadeira: o volume do prisma é diretamente proporcional à altura com área da base fixa; 30·12=360 cm³.",
      "Correta. V=Aᵦh=30·6=180 cm³. Dobrar a altura dá 360 cm³. Triplicar apenas a área da base dá 90·6=540 cm³, não 600. Somente I e II.",
      "Incorreta. III é falsa: a área triplicada vale 90 cm², e 90·6=540 cm³. I é verdadeira porque o volume original é 180 cm³.",
      "Incorreta. III invalida o conjunto: o fator de escala do volume ao triplicar apenas a área da base é 3, logo 3·180=540 cm³."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-21-002-03",
      "moduleId": "MAT-21",
      "subtopicId": "MAT-21-002",
      "topic": "Cubo, cilindro e volume",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um cilindro circular reto possui diâmetro de 10 cm e altura de 8 cm. Qual é seu volume exato?",
      "options": [
        "800π cm³",
        "400π cm³",
        "200π cm³",
        "80π cm³"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 800π usa o diâmetro 10 no lugar do raio 5.",
        "Incorreta: 400π é o dobro do cálculo correto, sem motivo.",
        "Correta: Diâmetro 10 significa raio 5: V=π×5²×8=200π cm³.",
        "Incorreta: 80π não eleva o raio corretamente ao quadrado."
      ],
      "explanation": "Diâmetro 10 significa raio 5: V=π×5²×8=200π cm³. A regra utilizada é: V_cubo=a³; V_cilindro=πr²h. O diâmetro é igual a duas vezes o raio. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Elevar o diâmetro ao quadrado no lugar do raio.",
      "newExample": "Com diâmetro 4 e altura 5, V=π×2²×5=20π cm³.",
      "challenge": "Se a altura desse cilindro passar para 12 cm, qual será o volume?",
      "concept": "V_cubo=a³; V_cilindro=πr²h. O diâmetro é igual a duas vezes o raio.",
      "examTip": "Se aparecer diâmetro, converta para raio antes de aplicar πr²h; dobrar raio quadruplica o volume.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-21-002-03",
    "optionComments": [
      "Incorreta. 800π resulta de usar o diâmetro 10 como raio: π·10²·8. O raio é metade do diâmetro, e usar o dobro quadruplica o volume.",
      "Incorreta. 400π duplica indevidamente a base ou a altura; a área da única base circular é π·5²=25π e a altura é 8.",
      "Correta. O raio é 10/2=5 cm. V=πr²h=π·25·8=200π cm³. O produto da área da base pela altura fornece unidade cúbica.",
      "Incorreta. 80π não corresponde a πr²h: com raio 5, o quadrado é 25, não 10. A área correta da base é 25π."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-21-003-04",
      "moduleId": "MAT-21",
      "subtopicId": "MAT-21-003",
      "topic": "Pirâmide, cone e esfera: noções",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe sólidos a volumes: 1. Cilindro de raio 2 e altura 6; 2. Cone de raio 2 e altura 6; 3. Esfera de raio 3. A) 36π; B) 8π; C) 24π (todos em cm³). Qual associação correta?",
      "options": [
        "1-A, 2-B, 3-C",
        "1-C, 2-B, 3-A",
        "1-C, 2-A, 3-B",
        "1-B, 2-C, 3-A"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A esfera tem volume 36π e não 24π; já cilindro vale 24π.",
        "Correta: Cilindro=π×4×6=24π (C); cone=24π/3=8π (B); esfera=4π×27/3=36π (A).",
        "Incorreta: O cone mede 8π, não 36π, pela divisão por três.",
        "Incorreta: O cilindro mede 24π, não 8π."
      ],
      "explanation": "Cilindro=π×4×6=24π (C); cone=24π/3=8π (B); esfera=4π×27/3=36π (A).",
      "trap": "Trocar as fórmulas de volume de cone e cilindro.",
      "newExample": "Cilindro com r=3, h=3 possui 27π; cone correspondente, 9π.",
      "challenge": "Compare o volume da esfera com o do cilindro desse enunciado.",
      "concept": "Pirâmide V=A_base×h/3; cone V=πr²h/3; esfera V=4πr³/3.",
      "examTip": "O divisor 3 é obrigatório para pirâmide e cone; não o aplique à esfera. A altura é perpendicular à base.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-21-003-04",
    "optionComments": [
      "Incorreta. 1-A está errado: o cilindro vale π·2²·6=24π, C. 3-C também está errado: a esfera vale (4/3)π·3³=36π, A.",
      "Correta. Cilindro: π·2²·6=24π (C). Cone de mesma base e altura: 24π/3=8π (B). Esfera: (4/3)π·3³=36π (A).",
      "Incorreta. 1-C é correto, mas o cone tem um terço do volume do cilindro, 8π, e a esfera vale 36π. Os dois últimos resultados foram trocados.",
      "Incorreta. A esfera está corretamente associada a A. Porém o cilindro vale 24π e o cone 8π, e não o contrário; a divisão por três pertence ao cone."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-21-004-03",
      "moduleId": "MAT-21",
      "subtopicId": "MAT-21-004",
      "topic": "Área superficial e planificações simples",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Uma caixa retangular mede 5×4×3 cm. I. Fechada, a área superficial é 94 cm². II. Sem tampa de 5×4 cm, são 74 cm². III. Seu volume interno é 120 cm³. Assinale a sequência V/F.",
      "options": [
        "V, F, V",
        "V, V, F",
        "V, V, V",
        "F, V, F"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II é verdadeira: uma única tampa de 20 cm² foi retirada.",
        "Correta: Fechada: 2(20+15+12)=94. Sem tampa: 94−20=74. Volume: 5×4×3=60 cm³, não 120.",
        "Incorreta: III é falsa: o volume é 60 cm³.",
        "Incorreta: I é verdadeira: a soma das seis faces vale 94 cm²."
      ],
      "explanation": "Fechada: 2(20+15+12)=94. Sem tampa: 94−20=74. Volume: 5×4×3=60 cm³, não 120.",
      "trap": "Confundir a quantidade de faces retiradas e área com volume.",
      "newExample": "Caixa 3×2×1 fechada: área=22 cm² e volume=6 cm³.",
      "challenge": "Qual seria a área sem fundo e sem tampa da caixa 5×4×3?",
      "concept": "Caixa fechada: A_total=2(ab+ac+bc). Cubo fechado: 6a². Cilindro fechado: 2πrh+2πr².",
      "examTip": "Uma caixa sem tampa não perde as paredes: retira-se uma única face superior. Área é quadrada, volume é cúbico.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-21-004-03",
    "optionComments": [
      "Incorreta. II é verdadeira: retirar apenas a face de 5×4 subtrai 20 cm² de 94, deixando 74. III é falsa, pois o volume é 60 cm³.",
      "Correta. A superfície fechada vale 2(5·4+5·3+4·3)=94 cm². Sem a tampa de 20 cm², restam 74. O volume é 5·4·3=60 cm³; V,V,F.",
      "Incorreta. III é falsa: a multiplicação das três dimensões produz 60 cm³. O fator 2 da área superficial não se aplica ao volume.",
      "Incorreta. I é verdadeira: existem duas faces de cada área 20,15,12, somando 94 cm². Retirar uma tampa dá 74; o volume é 60."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-21-004-04",
      "moduleId": "MAT-21",
      "subtopicId": "MAT-21-004",
      "topic": "Área superficial e planificações simples",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um cilindro circular reto de raio 3 cm e altura 4 cm será revestido externamente na lateral e no fundo, mas ficará sem tampa. Qual é a área exata a revestir?",
      "options": [
        "24π cm²",
        "33π cm²",
        "42π cm²",
        "48π cm²"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 24π inclui apenas a lateral, deixando de fora o fundo.",
        "Correta: Área lateral=2π×3×4=24π; fundo=π×3²=9π; total sem tampa=33π cm².",
        "Incorreta: 42π adiciona as duas bases, mas o recipiente está sem tampa.",
        "Incorreta: 48π dobra indevidamente a área lateral."
      ],
      "explanation": "Área lateral=2π×3×4=24π; fundo=π×3²=9π; total sem tampa=33π cm².",
      "trap": "Somar duas bases mesmo com a tampa explicitamente ausente.",
      "newExample": "Com raio 2 e altura 3, lateral=12π, fundo=4π, total sem tampa=16π.",
      "challenge": "Como ficaria a área se também fosse retirada a base inferior?",
      "concept": "Caixa fechada: A_total=2(ab+ac+bc). Cubo fechado: 6a². Cilindro fechado: 2πrh+2πr².",
      "examTip": "Uma caixa sem tampa não perde as paredes: retira-se uma única face superior. Área é quadrada, volume é cúbico.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-21-004-04",
    "optionComments": [
      "Incorreta. 24π=2πrh é somente a área lateral do cilindro. Falta revestir o fundo circular, de área 9π.",
      "Correta. A área lateral é 2π·3·4=24π cm². O fundo vale π·3²=9π cm². Sem tampa, a soma é 33π cm².",
      "Incorreta. 42π=24π+2·9π corresponde à superfície fechada, incluindo também a tampa, que não será revestida.",
      "Incorreta. 48π é o dobro da área lateral, mas há uma única superfície lateral e uma base circular. O cálculo correto é 24π+9π."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-21-005-04",
      "moduleId": "MAT-21",
      "subtopicId": "MAT-21-005",
      "topic": "Problemas com caixas, reservatórios e capacidade",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Um tanque retangular de dimensões internas 2×1×0,5 m começa vazio e recebe 50 L/min. I. Sua capacidade é 1.000 L. II. Após 12 minutos conterá 600 L. III. Nesse instante faltam 300 L para completar. Quais proposições estão corretas?",
      "options": [
        "Apenas I",
        "Apenas I e II",
        "Apenas II e III",
        "I, II e III"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II é verdadeira porque 12×50=600 L.",
        "Correta: Volume=1 m³=1.000 L. Em 12 min entram 12×50=600 L. Faltam 400 L, não 300.",
        "Incorreta: I é verdadeira; III é falsa porque restam 400 L.",
        "Incorreta: III é falsa: 1.000−600=400 L, não 300."
      ],
      "explanation": "Volume=1 m³=1.000 L. Em 12 min entram 12×50=600 L. Faltam 400 L, não 300.",
      "trap": "Subtrair o volume já recebido de um total incorreto ou confundir minutos com litros.",
      "newExample": "A 25 L/min, preencher 500 L exige 20 minutos.",
      "challenge": "Quanto tempo adicional a 50 L/min será preciso para encher o tanque?",
      "concept": "1 m³=1.000 litros; 1 dm³=1 litro; 1 cm³=1 mL. Volume útil depende do nível preenchido.",
      "examTip": "Converta m³ para litros multiplicando por mil; não multiplique medidas em metros por mil antes de calcular o volume.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-21-005-04",
    "optionComments": [
      "Incorreta. II também é verdadeira: a vazão constante durante 12 minutos acrescenta 50·12=600 L ao tanque inicialmente vazio.",
      "Correta. A capacidade é 2·1·0,5=1 m³=1000 L. Em 12 minutos entram 600 L. Restam 1000−600=400 L, portanto I e II verdadeiras.",
      "Incorreta. III é falsa porque faltam 400 L, não 300. I também é verdadeira: as dimensões internas fornecem 1 m³ de capacidade.",
      "Incorreta. III invalida a alternativa: com capacidade de 1000 L e volume atual de 600 L, a diferença é 400 L."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-05-001-04",
      "moduleId": "MAT-05",
      "subtopicId": "MAT-05-001",
      "topic": "Hierarquia das operações e agrupamentos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um almoxarifado tinha 120 caixas. Enviou 3 lotes com (8+4) caixas cada e recebeu 2 lotes com 9 caixas. Quantas caixas restaram?",
      "options": [
        "66",
        "102",
        "138",
        "84"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 66 subtrai lotes que deveriam ser recebidos.",
        "Correta: Os três lotes enviados totalizam 3×(8+4)=36 caixas; os dois recebidos somam 18. Saldo: 120−36+18=102.",
        "Incorreta: 138 considera apenas os envios ou confunde sinais no saldo.",
        "Incorreta: 84 subtrai os 36 enviados e não incorpora as 18 recebidas."
      ],
      "explanation": "Os três lotes enviados totalizam 3×(8+4)=36 caixas; os dois recebidos somam 18. Saldo: 120−36+18=102.",
      "concept": "Parênteses, colchetes e chaves determinam agrupamentos. Dentro de cada um, potências e raízes precedem multiplicação/divisão, que precedem adição/subtração.",
      "trap": "Não respeitar a diferença entre saída e entrada nos dados narrados.",
      "examTip": "Questões costumam explorar multiplicação e divisão no mesmo nível e a remoção prematura de parênteses.",
      "newExample": "Com 50 itens, saída de 2×8 e entrada de 5, o saldo é 39.",
      "challenge": "E se fossem enviados mais dois lotes de 6 caixas, qual seria o saldo final?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-05-001-04",
    "optionComments": [
      "Incorreta. 66 resulta de 120−36−18, tratando o recebimento como saída. Os 18 recebidos aumentam o estoque.",
      "Correta. Cada lote enviado tem 8+4=12 caixas, total de 3·12=36. As entradas são 2·9=18. Saldo=120−36+18=102 caixas.",
      "Incorreta. 138=120+18 considera apenas os recebimentos e omite as 36 caixas enviadas. O saldo precisa incluir ambas as movimentações.",
      "Incorreta. 84=120−36 é o saldo após os envios, mas antes de incorporar os dois lotes recebidos, que totalizam 18 caixas."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-05-002-03",
      "moduleId": "MAT-05",
      "subtopicId": "MAT-05-002",
      "topic": "Uso de sinais e valores absolutos",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. |−4−3|=7. II. −|2−8|=6. III. 5−(−3+1)=7. Quais estão corretas?",
      "options": [
        "Somente I e II",
        "Somente II e III",
        "Somente I e III",
        "Todas"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é falsa porque o sinal negativo fora das barras permanece.",
        "Incorreta: II é falsa e I é verdadeira.",
        "Correta: I é verdadeira: |−7|=7. II é falsa: −|−6|=−6. III é verdadeira: −3+1=−2 e 5−(−2)=7.",
        "Incorreta: II é falsa e, portanto, não podem ser todas verdadeiras."
      ],
      "explanation": "I é verdadeira: |−7|=7. II é falsa: −|−6|=−6. III é verdadeira: −3+1=−2 e 5−(−2)=7.",
      "concept": "O valor absoluto |a| é a distância de a até zero, sempre não negativa; −|a| pode ser negativo. Subtração de negativo equivale a soma do oposto.",
      "trap": "Assumir que módulo torna positiva toda a expressão, inclusive sinais externos.",
      "examTip": "Localize o sinal que está fora do módulo; subtrações sucessivas exigem atenção à mudança de sinais.",
      "newExample": "−|1−5|=−4 e 3−(−4)=7. O caso ilustra: O valor absoluto |a| é a distância de a até zero, sempre não negativa; −|a| pode ser negativo. Subtração de negativo equivale a soma do oposto.",
      "challenge": "Avalie 8−|−2−5|−(−3) e identifique os sinais externos.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-05-002-03",
    "optionComments": [
      "Incorreta. II é falsa: |2−8|=6, porém o sinal externo permanece e −|2−8|=−6. III também é verdadeira.",
      "Incorreta. II é falsa porque o módulo não elimina o sinal que está fora das barras. I é verdadeira: |−4−3|=|−7|=7.",
      "Correta. I: |−7|=7. II: −|−6|=−6, não 6. III: 5−(−3+1)=5−(−2)=7. Somente I e III.",
      "Incorreta. II invalida o conjunto: o valor absoluto é não negativo, mas o operador de negação externo torna o resultado −6."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-05-002-04",
      "moduleId": "MAT-05",
      "subtopicId": "MAT-05-002",
      "topic": "Uso de sinais e valores absolutos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um marcador começou em −8 pontos. Ganhou |−5| pontos, perdeu |3−9| pontos e depois recebeu 4 pontos. Qual foi a pontuação final?",
      "options": [
        "−5",
        "−1",
        "7",
        "−17"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: O ganho foi de 5 pontos, a perda de 6 e o acréscimo final de 4. Assim, −8+5−6+4=−5.",
        "Incorreta: −1 ignora parte das perdas ou o saldo inicial.",
        "Incorreta: 7 trata um saldo negativo como positivo no início.",
        "Incorreta: −17 soma perdas sem considerar os pontos ganhos."
      ],
      "explanation": "O ganho foi de 5 pontos, a perda de 6 e o acréscimo final de 4. Assim, −8+5−6+4=−5.",
      "concept": "O valor absoluto |a| é a distância de a até zero, sempre não negativa; −|a| pode ser negativo. Subtração de negativo equivale a soma do oposto.",
      "trap": "Tratar o módulo de uma diferença como operação de ganho, independentemente do verbo.",
      "examTip": "Localize o sinal que está fora do módulo; subtrações sucessivas exigem atenção à mudança de sinais.",
      "newExample": "Partindo de −2, ganhando |−3| e perdendo |1−5|, termina em −3.",
      "challenge": "Se o marcador ganhar mais |−7| pontos, qual será a nova pontuação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-05-002-04",
    "optionComments": [
      "Correta. O saldo inicial é −8, o ganho é |−5|=5, a perda é |3−9|=6, e o último ganho é 4. Logo −8+5−6+4=−5 pontos.",
      "Incorreta. −1 não representa o saldo de todas as etapas: após os dois primeiros movimentos, −8+5−6=−9; somar 4 resulta −5.",
      "Incorreta. 7 é incompatível com o saldo inicial negativo e com a perda de seis pontos. Ganhos e perdas líquidos são 5−6+4=3, não 15.",
      "Incorreta. −17 não incorpora corretamente os ganhos de 5 e 4. O módulo informa a magnitude; ganhar soma essa magnitude e perder a subtrai."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-05-004-03",
      "moduleId": "MAT-05",
      "subtopicId": "MAT-05-004",
      "topic": "Tradução de enunciados em operações",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Com n=12, julgue: I. A metade do restante após retirar 4 é (n−4)/2=4. II. O triplo da diferença n−2 vale 3n−2=34. III. n−(3+2)=7. Quais estão corretas?",
      "options": [
        "Somente I",
        "Somente II e III",
        "Somente I e III",
        "I, II e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A afirmativa III também é verdadeira.",
        "Incorreta: A II erra por não distribuir o fator 3 sobre a diferença.",
        "Correta: I é verdadeira: (12−4)/2=4. II é falsa: o triplo de (12−2) é 30, não 34. III é verdadeira: 12−5=7.",
        "Incorreta: A II é falsa porque 3(n−2)=30."
      ],
      "explanation": "I é verdadeira: (12−4)/2=4. II é falsa: o triplo de (12−2) é 30, não 34. III é verdadeira: 12−5=7.",
      "concept": "Expressões como dobro, metade, diferença e restante indicam operações; parênteses delimitam a parte do enunciado sobre a qual a operação age.",
      "trap": "Escrever 3(n−2) como 3n−2, sem distribuir o fator 3.",
      "examTip": "Sublinhe o alvo de “dobro”, “metade” e “restante” e use parênteses quando a operação envolve uma expressão inteira.",
      "newExample": "Com n=8, 2(n+1)=18, enquanto 2n+1=17.",
      "challenge": "Explique por que metade do restante não equivale ao restante da metade.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-05-004-03",
    "optionComments": [
      "Incorreta. III também é verdadeira: 3+2=5 e 12−5=7. I é verdadeira, mas a alternativa omite outra proposição válida.",
      "Incorreta. II é falsa: o triplo da diferença é 3(n−2)=3n−6=30 para n=12. I também é verdadeira.",
      "Correta. I: (12−4)/2=4. II: 3(12−2)=30, não 34. III: 12−(3+2)=7. A distributividade exige multiplicar ambos os termos da diferença.",
      "Incorreta. II invalida o conjunto: 3n−2=34 não é igual a 3(n−2)=30. Os parênteses delimitam toda a diferença que deve ser triplicada."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-05-005-03",
      "moduleId": "MAT-05",
      "subtopicId": "MAT-05-005",
      "topic": "Problemas aritméticos contextualizados",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe os movimentos ao cálculo: 1. Receber 3 pacotes de 12. 2. Retirar 40 do estoque de 95. 3. Distribuir igualmente 84 itens entre 7 setores. Cálculos: (a) 95−40; (b) 84÷7; (c) 3×12.",
      "options": [
        "1-a, 2-c, 3-b",
        "1-c, 2-a, 3-b",
        "1-b, 2-a, 3-c",
        "1-c, 2-b, 3-a"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Recebimento não é subtração, e retirada não multiplica pacotes.",
        "Correta: Receber pacotes iguais corresponde a 3×12; retirar itens usa 95−40; distribuir igualmente exige 84÷7. A associação é 1-c, 2-a, 3-b.",
        "Incorreta: A distribuição igual usa divisão, não multiplicação.",
        "Incorreta: Retirar 40 de 95 é uma subtração; distribuir 84 por 7 requer divisão."
      ],
      "explanation": "Receber pacotes iguais corresponde a 3×12; retirar itens usa 95−40; distribuir igualmente exige 84÷7. A associação é 1-c, 2-a, 3-b.",
      "concept": "Operações aritméticas representam adição de entradas, subtração de saídas, multiplicação de grupos iguais e divisão de repartições.",
      "trap": "Reconhecer verbos isolados sem interpretar as quantidades a que se referem.",
      "examTip": "A banca pode misturar unidades e movimentos; traduza cada verbo e teste a consistência do saldo final.",
      "newExample": "Quatro caixas com seis itens totalizam 4×6=24.",
      "challenge": "Escreva uma situação diferente que exija exatamente 72÷9.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-05-005-03",
    "optionComments": [
      "Incorreta. 1-a não representa receber três grupos iguais: isso exige 3·12. 2-c também erra, pois retirar 40 de 95 exige subtração.",
      "Correta. 1-c: receber 3 pacotes de 12 equivale a 36 itens. 2-a: 95−40=55 restantes. 3-b: 84÷7=12 por setor. A operação decorre de cada movimento.",
      "Incorreta. 1-b divide um total entre setores, não calcula a entrada de pacotes. 3-c multiplica quantidades, mas a distribuição equitativa exige divisão.",
      "Incorreta. 1-c está correto; porém retirar exige 95−40, e distribuir igualmente exige 84÷7. As duas últimas operações foram trocadas."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-06-002-03",
      "moduleId": "MAT-06",
      "subtopicId": "MAT-06-002",
      "topic": "Proporções e propriedade fundamental",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. 9/12=3/4. II. Se 3/7=x/28, então x=12. III. 6/10=8/15. Qual sequência?",
      "options": [
        "V, F, V",
        "F, V, F",
        "V, V, F",
        "V, V, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é verdadeira, pois 28=7×4 e x=3×4=12; III é falsa.",
        "Incorreta: I também é verdadeira, e III permanece falsa.",
        "Correta: I é verdadeira: 9/12 simplifica para 3/4. II é verdadeira: 3×28=7x, x=12. III é falsa: 6×15=90, mas 10×8=80.",
        "Incorreta: III é falsa: os produtos cruzados são 90 e 80."
      ],
      "explanation": "I é verdadeira: 9/12 simplifica para 3/4. II é verdadeira: 3×28=7x, x=12. III é falsa: 6×15=90, mas 10×8=80.",
      "concept": "Se a/b=c/d, com b e d não nulos, então a×d=b×c. A igualdade cruzada permite encontrar o termo desconhecido.",
      "trap": "Declarar proporção apenas porque as frações possuem números parecidos.",
      "examTip": "Em provas, uma proporção escrita com razões invertidas pode parecer semelhante: confira que cada linha compara as mesmas grandezas.",
      "newExample": "4/9=12/27 porque a segunda fração é o triplo da primeira em numerador e denominador.",
      "challenge": "Determine y em 7/12=y/36, verificando os produtos cruzados.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-06-002-03",
    "optionComments": [
      "Incorreta. II é verdadeira: o denominador 7 foi multiplicado por 4 para chegar a 28, então x=3·4=12. III é falsa: os produtos cruzados são distintos.",
      "Incorreta. I é verdadeira: dividir 9 e 12 por 3 fornece 3/4. II também é verdadeira; III é falsa, pois 90≠80.",
      "Correta. I: 9/12=3/4. II: 3·28=7x, logo x=12. III: 6·15=90 e 10·8=80, portanto as razões não são iguais. V,V,F.",
      "Incorreta. III invalida a sequência: 6/10=0,6 e 8/15≈0,5333. Os produtos cruzados não coincidem."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-06-003-02",
      "moduleId": "MAT-06",
      "subtopicId": "MAT-06-003",
      "topic": "Grandezas diretamente proporcionais",
      "type": "classica",
      "difficulty": "media",
      "stem": "Quatro cadernos custam R$ 28. Quanto custam sete cadernos ao mesmo preço unitário?",
      "options": [
        "R$ 42",
        "R$ 49",
        "R$ 56",
        "R$ 196"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: R$ 42 equivale a seis cadernos, não sete.",
        "Correta: O valor por caderno é 28÷4=R$ 7. Logo, sete cadernos custam 7×7=R$ 49.",
        "Incorreta: R$ 56 corresponde a oito cadernos nesse preço unitário.",
        "Incorreta: R$ 196 multiplica totais sem encontrar o custo por unidade."
      ],
      "explanation": "O valor por caderno é 28÷4=R$ 7. Logo, sete cadernos custam 7×7=R$ 49.",
      "concept": "Grandezas diretamente proporcionais satisfazem y=kx, com k constante. Ao multiplicar x por c, y é multiplicado pelo mesmo c.",
      "trap": "Multiplicar valores totais sem identificar a taxa unitária.",
      "examTip": "Procure expressões como “mesmo preço unitário”, “ritmo constante”, “sem taxa fixa” ou “sem desconto” antes de assumir proporcionalidade.",
      "newExample": "Três unidades a R$ 9 cada custam R$ 27.",
      "challenge": "Quanto custariam 11 cadernos na mesma condição?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-06-003-02",
    "optionComments": [
      "Incorreta. 42 reais correspondem a seis cadernos de 7 reais. A quantidade solicitada é sete, acrescentando mais 7 reais.",
      "Correta. O preço unitário constante é 28÷4=7 reais. Sete cadernos custam 7·7=49 reais; a relação custo/quantidade permanece 7.",
      "Incorreta. 56 reais correspondem a oito cadernos a 7 reais cada, uma unidade a mais que o pedido.",
      "Incorreta. 196 resulta de multiplicar 28 por 7 como se 28 fosse o preço unitário. É o preço de quatro cadernos, devendo primeiro ser dividido por 4."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-06-003-04",
      "moduleId": "MAT-06",
      "subtopicId": "MAT-06-003",
      "topic": "Grandezas diretamente proporcionais",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma equipe arquiva 96 documentos em 4 horas, com produtividade constante. Outra tarefa exige 210 documentos no mesmo ritmo. Quantas horas e minutos serão necessários?",
      "options": [
        "8 h 15 min",
        "8 h 30 min",
        "8 h 45 min",
        "9 h"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 8 h 15 min corresponderiam a 198 documentos, com taxa de 24 por hora.",
        "Incorreta: 8 h 30 min corresponderiam a 204 documentos.",
        "Correta: A taxa é 96÷4=24 documentos/h. Para 210 documentos: 210÷24=8,75 h, isto é, 8 horas e 45 minutos.",
        "Incorreta: 9 h corresponderiam a 216 documentos, mais do que a tarefa exige."
      ],
      "explanation": "A taxa é 96÷4=24 documentos/h. Para 210 documentos: 210÷24=8,75 h, isto é, 8 horas e 45 minutos.",
      "concept": "Grandezas diretamente proporcionais satisfazem y=kx, com k constante. Ao multiplicar x por c, y é multiplicado pelo mesmo c.",
      "trap": "Interpretar 0,75 hora como 75 minutos; uma hora contém 60 minutos.",
      "examTip": "Procure expressões como “mesmo preço unitário”, “ritmo constante”, “sem taxa fixa” ou “sem desconto” antes de assumir proporcionalidade.",
      "newExample": "A taxa de 30 páginas/h exige 2,5 horas para 75 páginas.",
      "challenge": "Quantos documentos seriam arquivados em 7h30min mantendo o mesmo ritmo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-06-003-04",
    "optionComments": [
      "Incorreta. A taxa é 24 documentos por hora. Em 8h15min, ou 8,25h, seriam arquivados 198 documentos, faltando 12.",
      "Incorreta. 8h30min equivalem a 8,5h; a produção seria 24·8,5=204 documentos, seis abaixo da meta.",
      "Correta. A produtividade é 96/4=24 documentos/h. O tempo é 210/24=8,75h; a fração 0,75h equivale a 45 min. Resultado: 8h45min.",
      "Incorreta. Nove horas a 24 documentos/h produziriam 216 documentos. O tempo exato para 210 é menor, 8h45min."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT079_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut079(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-079 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-079 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-079 contém IDs órfãos');return result;}
