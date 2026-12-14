// AUT-029: preservação de versões e revisão de campos congelados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-01-001-03",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-001",
      "topic": "Números naturais, inteiros, racionais e reais",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma planilha traz quatro medidas: −2; 0,125; √49 e √7. Quantas dessas medidas pertencem ao conjunto dos números racionais?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 2,
      "optionComments": [
        "Subconta: há três racionais.",
        "−2 e 0,125 não são os únicos: √49 = 7 também é racional.",
        "Correta: −2, 0,125 = 1/8 e √49 = 7 são racionais.",
        "√7 não é racional; não são quatro."
      ],
      "explanation": "Três valores podem ser escritos como fração; √7 não admite tal representação.",
      "concept": "N ⊂ Z ⊂ Q ⊂ R; irracionais são reais que não pertencem a Q. A definição de N adotada inclui o zero.",
      "trap": "Esquecer que uma raiz quadrada exata é inteira.",
      "examTip": "Bancas exploram inclusão de conjuntos e a confusão entre raiz exata e irracionalidade. Converta raízes e frações antes de julgar.",
      "newExample": "√64 = 8 e 0,375 = 3/8 são racionais.",
      "challenge": "Se √7 fosse substituída por √81, quantos seriam racionais?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-001-03",
    "optionComments": [
      "Incorreta. Contar apenas um valor racional ignora que −2 é inteiro, 0,125 equivale a 1/8 e √49 é exatamente 7.",
      "Incorreta. Mesmo contando −2 e 0,125, é necessário incluir √49, pois o resultado da raiz é o inteiro 7.",
      "Correta. Os três números −2=−2/1, 0,125=1/8 e √49=7/1 são racionais; √7 é irracional porque 7 não é quadrado perfeito.",
      "Incorreta. Quatro incluiria √7, cuja expansão decimal não é finita nem periódica e que não pode ser expressa como razão de inteiros."
    ],
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-001-05",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-001",
      "topic": "Números naturais, inteiros, racionais e reais",
      "type": "ce",
      "difficulty": "media",
      "stem": "O número −15/5 pertence aos conjuntos dos inteiros e dos racionais, embora não seja natural.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: −15/5=−3; é inteiro negativo, portanto racional e não natural.",
        "Incorreta: A presença da fração não impede que seu valor seja inteiro."
      ],
      "explanation": "−15/5=−3; é inteiro negativo, portanto racional e não natural.",
      "concept": "A classificação é determinada pelo valor simplificado, não pela sua escrita.",
      "trap": "Confundir representação fracionária com número não inteiro.",
      "examTip": "Reduza frações antes de classificar.",
      "newExample": "12/4=3 é natural, inteiro e racional.",
      "challenge": "Classifique −28/7.",
      "desafioResposta": "−4: inteiro e racional, não natural; também real.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-001-05",
    "optionComments": [
      "Correta. A divisão resulta em −3, inteiro negativo e racional por admitir representação −3/1; não é número natural.",
      "Incorreta. O formato fracionário não impede que o valor seja inteiro. −15/5=−3 é negativo, logo não pertence ao conjunto dos naturais."
    ],
    "explanation": "Dividindo −15 por 5, obtém-se −3. Como −3 pertence a Z e pode ser escrito −3/1, também pertence a Q; por ser negativo, não pertence a N.",
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-002-05",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-002",
      "topic": "Ordem, comparação e reta numérica",
      "type": "ce",
      "difficulty": "media",
      "stem": "Se a<0<b e |a|>|b|, então a+b<0.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: a=−|a| e b=|b|; logo a+b=|b|−|a|<0.",
        "Incorreta: O módulo maior é o do termo negativo, que determina o sinal da soma."
      ],
      "explanation": "a=−|a| e b=|b|; logo a+b=|b|−|a|<0.",
      "concept": "Módulo mede distância a zero, sem sinal.",
      "trap": "Confundir maior módulo com maior valor na ordem usual.",
      "examTip": "Em sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
      "newExample": "−9+4=−5, apesar de −9<4.",
      "challenge": "Se a=−3,2 e b=2,7, qual o sinal de a+b?",
      "desafioResposta": "Negativo: −3,2+2,7=−0,5.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-002-05",
    "optionComments": [
      "Correta. Na soma de sinais opostos, o módulo maior determina o sinal: |a|>|b| implica a+b=|b|−|a|<0.",
      "Incorreta. Para a soma ser nula ou positiva seria necessário |b|≥|a|; essa condição contraria a desigualdade estrita do enunciado."
    ],
    "explanation": "Como a é negativo, a=−|a|; como b é positivo, b=|b|. Assim a+b=|b|−|a|. Pela hipótese |a|>|b|, essa diferença é estritamente negativa.",
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-003-05",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-003",
      "topic": "Adição e subtração com sinais",
      "type": "ce",
      "difficulty": "media",
      "stem": "Se a variação de um saldo foi −18 e a variação seguinte foi +18, o saldo final coincide com o inicial, qualquer que seja esse saldo.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Para saldo s, s−18+18=s. As variações são opostas.",
        "Incorreta: O saldo inicial não precisa ser zero para que as variações se anulem."
      ],
      "explanation": "Para saldo s, s−18+18=s. As variações são opostas.",
      "concept": "Um número e seu oposto somam zero.",
      "trap": "Confundir variação zero com saldo final zero.",
      "examTip": "Separe saldo inicial e variação acumulada.",
      "newExample": "Saldo −45, entrada 12 e saída 12: saldo −45.",
      "challenge": "Saldo inicial 13, variações −29 e +29. Qual o final?",
      "desafioResposta": "13, porque as duas variações somam zero.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-003-05",
    "optionComments": [
      "Correta. As variações −18 e +18 se anulam, produzindo alteração líquida zero e preservando qualquer saldo inicial.",
      "Incorreta. Não há dependência do saldo inicial: mesmo que seja negativo, zero ou positivo, a soma das duas variações continua igual a zero."
    ],
    "explanation": "Representando o saldo inicial por s, as variações sucessivas produzem s−18+18=s+0=s. Os números −18 e +18 são inversos aditivos, independentemente do valor de s.",
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-001-01",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-001",
      "topic": "Ângulos e retas paralelas",
      "type": "ce",
      "difficulty": "media",
      "stem": "Em duas retas paralelas cortadas por uma transversal, ângulos alternos internos são congruentes.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: O paralelismo garante a igualdade das medidas de ângulos alternos internos.",
        "Incorreta: A afirmação é verdadeira justamente por se tratar de retas paralelas."
      ],
      "explanation": "O paralelismo garante a igualdade das medidas de ângulos alternos internos.",
      "trap": "Usar a propriedade sem conferir se as retas são paralelas.",
      "newExample": "Se um alterno interno mede 48°, o outro também mede 48°.",
      "challenge": "Se um colateral interno mede 48°, encontre seu par.",
      "concept": "Ângulos complementares somam 90°; suplementares somam 180°; opostos pelo vértice são congruentes.",
      "examTip": "Antes de aplicar a igualdade dos alternos internos, confirme que as retas são paralelas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-19-001-01",
    "optionComments": [
      "Correta. A congruência decorre do paralelismo: se um alterno interno mede x graus, seu par também mede x graus.",
      "Incorreta. A negação seria possível sem paralelismo, mas o enunciado garante retas paralelas; nessas condições a igualdade é teorema geométrico."
    ],
    "explanation": "Quando duas retas paralelas são cortadas por uma transversal, os ângulos alternos internos situam-se entre as retas e em lados opostos da transversal. O teorema dos alternos internos garante igualdade de suas medidas.",
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-001-05",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-001",
      "topic": "Ângulos e retas paralelas",
      "type": "ce",
      "difficulty": "media",
      "stem": "Se duas retas distintas de um mesmo plano cortadas por uma transversal formam um par de ângulos alternos internos congruentes, então as duas retas são paralelas.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Pela recíproca do teorema dos alternos internos, medidas iguais implicam paralelismo.",
        "Incorreta: A congruência dos alternos internos é um critério suficiente de paralelismo no plano."
      ],
      "explanation": "Pela recíproca do teorema dos alternos internos, medidas iguais implicam paralelismo.",
      "concept": "A recíproca permite concluir paralelismo a partir das medidas.",
      "trap": "Confundir condição suficiente com simples coincidência de ângulos quaisquer.",
      "examTip": "Identifique primeiro a posição dos ângulos.",
      "newExample": "Alternos internos de 72° e 72° confirmam paralelismo.",
      "challenge": "Colaterais internos somam 180° em duas retas cortadas por transversal: são paralelas?",
      "desafioResposta": "Sim, pela recíproca do teorema dos colaterais internos.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-19-001-05",
    "optionComments": [
      "Correta. A congruência de alternos internos, com retas distintas e coplanares cortadas por transversal, constitui critério suficiente para demonstrar paralelismo.",
      "Incorreta. Não é necessário supor previamente o paralelismo: a recíproca do teorema permite deduzi-lo precisamente da congruência indicada."
    ],
    "explanation": "Pela recíproca do teorema dos alternos internos, duas retas distintas coplanares cortadas por uma transversal são paralelas quando um par de ângulos alternos internos é congruente. As hipóteses dadas asseguram a aplicação da recíproca.",
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-19-002-05",
      "moduleId": "MAT-19",
      "subtopicId": "MAT-19-002",
      "topic": "Triângulos: tipos e soma dos ângulos",
      "type": "ce",
      "difficulty": "media",
      "stem": "Se um triângulo possui dois ângulos que medem 35° e 55°, ele necessariamente é retângulo.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 180°−35°−55°=90°, logo há um ângulo reto.",
        "Incorreta: A soma dos dois ângulos é 90°; o terceiro não pode ser agudo."
      ],
      "explanation": "180°−35°−55°=90°, logo há um ângulo reto.",
      "concept": "A soma dos ângulos internos de um triângulo plano é 180°.",
      "trap": "Inferir tipo de triângulo apenas pelos ângulos explicitados.",
      "examTip": "Calcule o ângulo restante antes de classificar.",
      "newExample": "20° e 70° implicam um ângulo reto.",
      "challenge": "Ângulos de 40° e 45°: classificação?",
      "desafioResposta": "Obtusângulo, pois o terceiro mede 95°.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-19-002-05",
    "optionComments": [
      "Correta. O terceiro ângulo mede 180°−35°−55°=90°, portanto o triângulo possui um ângulo reto.",
      "Incorreta. Negar a classificação exigiria terceiro ângulo diferente de 90°, incompatível com a soma interna de 180° e os dois valores dados."
    ],
    "explanation": "Em geometria euclidiana, os ângulos internos de um triângulo somam 180°. Subtraindo 35° e 55°, resulta 90°. A presença de um ângulo reto caracteriza necessariamente o triângulo retângulo.",
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-003-06",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-003",
      "topic": "Tempo e conversões de unidades",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma digitalização inicia às 16h42. São 96 páginas, com 18 segundos por página. Há pausa de 7 min ao completar 48 páginas; depois de terminar, uma revisão dura 0,2 h. A que hora tudo termina?",
      "options": [
        "17h22min48s",
        "17h19min48s",
        "17h29min48s",
        "17h29min28s"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Ignora a pausa.",
        "Incorreta: Trata 0,2 h como 2 min em vez de 12.",
        "Correta: 96×18=1.728 s=28min48s. Pausa 7 min; revisão 0,2×60=12 min. Total 47min48s; início 16h42→17h29min48s.",
        "Incorreta: Converte erroneamente 1.728 s em 28min28s; o resto de 1.728−28×60 é 48 s."
      ],
      "explanation": "96×18=1.728 s=28min48s. Pausa 7 min; revisão 0,2×60=12 min. Total 47min48s; início 16h42→17h29min48s.",
      "concept": "Some durações em uma unidade comum antes de avançar no relógio.",
      "trap": "Confundir segundos, minutos e fração decimal.",
      "examTip": "Use segundos para cálculos com várias escalas.",
      "newExample": "Às 10h15, 50 itens a 30s, mais 5 min: 10h45.",
      "challenge": "Início 13h50; 80 itens a 15s e pausa de 6 min: fim?",
      "desafioResposta": "14h16.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-003-06",
    "optionComments": [
      "Incorreta. 17h22min48s equivale a 40min48s após o início: inclui digitalização de 28min48s e revisão de 12 minutos, mas omite a pausa de 7 minutos.",
      "Incorreta. 17h19min48s representa apenas 37min48s: desconta 10 minutos da duração correta, como ocorre ao interpretar 0,2 hora como dois minutos em vez de doze.",
      "Correta. 96×18=1.728 segundos, ou 28min48s. Somando 7 minutos de pausa e 12 minutos de revisão, obtêm-se 47min48s; 16h42 mais esse tempo resulta 17h29min48s.",
      "Incorreta. 17h29min28s apresenta erro de 20 segundos: 1.728−28×60=48 segundos, não 28. A pausa e a revisão não alteram esse resto."
    ],
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-005-05",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-005",
      "topic": "Velocidade e grandezas compostas",
      "type": "ce",
      "difficulty": "media",
      "stem": "Para converter 12 m/s em km/h, divide-se 12 por 3,6.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A mudança de segundos para horas multiplica por 3.600; a de metros para quilômetros divide por 1.000.",
        "Correta: 12 m/s=12×3,6=43,2 km/h."
      ],
      "explanation": "12 m/s=12×3,6=43,2 km/h.",
      "concept": "A conversão de uma razão depende do numerador e denominador.",
      "trap": "Inverter o sentido da conversão.",
      "examTip": "Lembre que 1 m/s=3,6 km/h.",
      "newExample": "5 m/s=18 km/h.",
      "challenge": "90 km/h em m/s?",
      "desafioResposta": "25 m/s.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-005-05",
    "optionComments": [
      "Incorreta. Dividir por 3,6 é o procedimento inverso, de km/h para m/s. A conversão pedida multiplica por 3,6.",
      "Correta. A afirmação é falsa: 12×3.600/1.000=43,2 km/h. A análise das unidades confirma o sentido da conversão."
    ],
    "explanation": "Uma hora possui 3.600 segundos e um quilômetro possui 1.000 metros. Logo, 1 m/s = 3.600/1.000 km/h = 3,6 km/h. Portanto, 12 m/s correspondem a 43,2 km/h, não à divisão por 3,6.",
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-001-08",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-001",
      "topic": "Critérios de divisibilidade",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Para um inteiro positivo n, julgue: I. Se n é divisível por 12 e 18, é divisível por 36. II. Se n é divisível por 4 e 6, é divisível por 24. III. Se 10 divide n, 2 divide n.",
      "options": [
        "V, V, V",
        "V, F, V",
        "F, F, V",
        "V, F, F"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 12 refuta II.",
        "Correta: I: MMC(12,18)=36. II: MMC(4,6)=12, contraexemplo para 24. III: todo múltiplo de 10 é par.",
        "Incorreta: MMC(12,18)=36 confirma I.",
        "Incorreta: 10=2×5; III é verdadeira."
      ],
      "explanation": "I: MMC(12,18)=36. II: MMC(4,6)=12, contraexemplo para 24. III: todo múltiplo de 10 é par.",
      "concept": "Relação de implicação entre divisores.",
      "trap": "Generalizar a multiplicação de divisores.",
      "examTip": "Um contraexemplo derruba uma afirmação universal.",
      "newExample": "Todo múltiplo de 15 é múltiplo de 3, não necessariamente de 6.",
      "challenge": "Se 8 e 14 dividem n, 56 divide n?",
      "desafioResposta": "Sim: MMC=56.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-04-001-08",
    "optionComments": [
      "Incorreta. I e III são verdadeiras, mas II é falsa: n=12 é divisível por 4 e 6, porém não por 24.",
      "Correta. I é verdadeira pois MMC(12,18)=36; II é falsa pelo contraexemplo n=12; III é verdadeira porque 10=2×5. A sequência é V, F, V.",
      "Incorreta. II é falsa e III verdadeira, mas I é verdadeira: múltiplos comuns de 12 e 18 são múltiplos de seu MMC, 36.",
      "Incorreta. I é verdadeira e II falsa, mas III também é verdadeira: se n=10k, então n=2(5k), logo é par."
    ],
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-002-05",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-002",
      "topic": "Operações e redução de termos semelhantes",
      "type": "ce",
      "difficulty": "media",
      "stem": "A diferença entre as expressões 7a²b−3ab² e 2a²b−5ab² é 5a²b+2ab².",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Subtraia cada termo da segunda expressão: 7−2=5 e −3−(−5)=2.",
        "Incorreta: Os sinais do segundo polinômio precisam ser invertidos antes de reduzir."
      ],
      "explanation": "(7a²b−3ab²)−(2a²b−5ab²)=7a²b−3ab²−2a²b+5ab²=5a²b+2ab².",
      "concept": "Termos semelhantes têm exatamente a mesma parte literal, inclusive expoentes.",
      "trap": "Confundir a²b com ab² ou manter o sinal de um termo subtraído.",
      "examTip": "Distribua o sinal de menos antes de agrupar coeficientes.",
      "newExample": "(4x²y+y)−(x²y−2y)=3x²y+3y.",
      "challenge": "Reduza (6mn²−m²n)−(2mn²+3m²n).",
      "desafioResposta": "4mn²−4m²n.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-002-05",
    "optionComments": [
      "Correta. A diferença inverte os sinais do segundo polinômio e combina os termos semelhantes, dando 5a²b+2ab².",
      "Incorreta. Negar a igualdade contraria a distribuição correta do sinal negativo: subtrair −5ab² equivale a adicionar 5ab²."
    ],
    "explanation": "Ao subtrair polinômios, distribui-se o sinal negativo a cada termo do segundo: 7a²b−3ab²−2a²b+5ab². Reduzindo termos semelhantes, os coeficientes ficam 7−2=5 e −3+5=2, resultando 5a²b+2ab².",
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-23-001-01-V2",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-001",
      "topic": "População, amostra e variáveis",
      "type": "ce",
      "difficulty": "media",
      "stem": "Em uma pesquisa sobre 500 servidores, entrevistar 80 deles constitui uma amostragem da população de interesse.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correto: A população tem 500 servidores; os 80 selecionados são uma amostra.",
        "Incorreto: A população tem 500 servidores; os 80 selecionados são uma amostra."
      ],
      "explanation": "A população tem 500 servidores; os 80 selecionados são uma amostra.",
      "trap": "Diferencie o universo estudado do grupo selecionado.",
      "newExample": "Se há 500 processos e apenas 25 são analisados, 500 é população e 25 é amostra.",
      "challenge": "O que muda se todos os 1.200 servidores forem efetivamente pesquisados?",
      "concept": "População é o conjunto-alvo; amostra é parte dele; variável quantitativa representa número e qualitativa representa categoria.",
      "examTip": "Nas provas, identifique o universo definido antes de classificar população, amostra ou variável. Não confunda variável ordinal com quantitativa.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "version": 2,
      "previousId": "Q-MAT-23-001-01"
    },
    "id": "Q-MAT-23-001-01-V2",
    "optionComments": [
      "Correta. Os 80 entrevistados constituem um subconjunto da população de 500 servidores, caracterizando amostragem, sem exigir censo de todos.",
      "Incorreta. Negar a existência de amostra confundiria o universo de interesse com o grupo efetivamente entrevistado: 80 é menor que 500."
    ],
    "explanation": "População é o conjunto completo dos 500 servidores de interesse; amostra é o subconjunto de 80 entrevistados. A fração amostral é 80/500=16%, mas o tamanho da amostra não altera a definição de população.",
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-03-002-02",
      "moduleId": "RAC-03",
      "subtopicId": "RAC-03-002",
      "topic": "Tabelas com três ou mais proposições",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual é o número de linhas de uma tabela-verdade com quatro variáveis proposicionais distintas?",
      "options": [
        "8 linhas",
        "12 linhas",
        "16 linhas",
        "32 linhas"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Oito é o total para três variáveis, não quatro.",
        "Incorreta: Doze não resulta do princípio multiplicativo de duas possibilidades por variável.",
        "Correta: Quatro variáveis independentes possuem duas possibilidades cada, gerando 2⁴=16 linhas.",
        "Incorreta: Trinta e duas linhas correspondem a cinco variáveis independentes."
      ],
      "explanation": "Quatro variáveis independentes possuem duas possibilidades cada, gerando 2⁴=16 linhas.",
      "trap": "Confundir o número de variáveis com a quantidade de linhas.",
      "newExample": "Três proposições p,q,r geram 2³=8 linhas; em p∧q∧r apenas VVV torna a fórmula V.",
      "challenge": "Quantas linhas tem uma tabela com quatro proposições independentes?",
      "concept": "Se n proposições distintas forem independentes, a tabela-verdade completa contém 2^n linhas.",
      "examTip": "Faça a tabela completa em ordem padronizada e confira a quantidade de V/F da coluna final.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-03-002-02",
    "optionComments": [
      "Incorreta. Oito é 2³, quantidade de linhas para três variáveis, deixando de combinar a quarta variável com ambas as possibilidades.",
      "Incorreta. Doze não é a potência de dois correspondente a quatro variáveis; cada nova variável duplica o número de linhas.",
      "Correta. Quatro variáveis distintas admitem 2⁴=16 combinações completas de valores lógicos, uma por linha da tabela-verdade.",
      "Incorreta. Trinta e duas é 2⁵, quantidade referente a cinco variáveis, e não às quatro especificadas."
    ],
    "explanation": "Para n variáveis proposicionais distintas, cada uma pode receber V ou F. O princípio multiplicativo produz 2^n valorações possíveis; para quatro variáveis, 2×2×2×2=16, correspondendo a 16 linhas.",
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-07-002-01-V2",
      "moduleId": "RAC-07",
      "subtopicId": "RAC-07-002",
      "topic": "União, interseção e diferença",
      "type": "ce",
      "difficulty": "media",
      "stem": "Para A={1,3,5} e B={3,5,7}, o conjunto A∩B é {3,5}.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correto: Os elementos comuns aos dois conjuntos são precisamente 3 e 5.",
        "Incorreto: Os elementos comuns aos dois conjuntos são precisamente 3 e 5."
      ],
      "explanation": "Os elementos comuns aos dois conjuntos são precisamente 3 e 5.",
      "trap": "Interseção exige pertinência simultânea.",
      "newExample": "A={1,2,3,5}, B={3,4,5,6}. Então A∩B={3,5}; A∪B={1,2,3,4,5,6}; A−B={1,2}; B−A={4,6}. A união tem seis, e não oito elementos, pois os comuns não são duplicados.",
      "challenge": "Se A={a,b,c} e B={b,d}, determine A−B e A∩B.",
      "concept": "A∩B={x:x∈A E x∈B}; A∪B={x:x∈A OU x∈B}; A−B={x:x∈A E x∉B}.",
      "examTip": "Para contar uma união, some os tamanhos e subtraia uma vez o tamanho da interseção.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "version": 2,
      "previousId": "Q-RAC-07-002-01"
    },
    "id": "Q-RAC-07-002-01-V2",
    "optionComments": [
      "Correta. Apenas 3 e 5 aparecem nos dois conjuntos; 1 pertence somente a A e 7 somente a B, portanto a interseção indicada está correta.",
      "Incorreta. A negação desconsideraria a dupla pertinência de 3 e 5; nem 1 nem 7 devem ser acrescentados, pois pertencem apenas a um conjunto."
    ],
    "explanation": "A interseção A∩B contém os elementos que pertencem simultaneamente aos dois conjuntos. Testando os elementos de A={1,3,5} em B={3,5,7}, somente 3 e 5 aparecem em ambos; logo A∩B={3,5}.",
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-10-001-01-V2",
      "moduleId": "RAC-10",
      "subtopicId": "RAC-10-001",
      "topic": "Quadros de associação entre pessoas e atributos",
      "type": "ce",
      "difficulty": "media",
      "stem": "Em uma associação um a um, atribuir a tarefa X a Ana não impede que Bruno receba a mesma tarefa.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreto: Uma associação um a um proíbe reutilizar X para outra pessoa.",
        "Correto: Uma associação um a um proíbe reutilizar X para outra pessoa."
      ],
      "explanation": "Uma associação um a um proíbe reutilizar X para outra pessoa.",
      "trap": "Aplique a restrição de exclusividade a todas as linhas.",
      "newExample": "Ana, Beto e Carla exercem, sem repetição, funções de caixa, arquivo e protocolo. Ana está no protocolo; Beto não está no arquivo. Sobram caixa e arquivo para Beto e Carla, respectivamente. Logo Beto é caixa e Carla está no arquivo.",
      "challenge": "Se uma pessoa foi confirmada no protocolo, quais células da mesma coluna ficam disponíveis para outras pessoas?",
      "concept": "Em uma correspondência bijetiva, cada pessoa recebe um atributo único e cada atributo pertence a uma só pessoa.",
      "examTip": "Procure \"sem repetição\" e risque linha e coluna somente após confirmar uma associação exclusiva.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "version": 2,
      "previousId": "Q-RAC-10-001-01"
    },
    "id": "Q-RAC-10-001-01-V2",
    "optionComments": [
      "Incorreta. A afirmação permite que duas pessoas recebam X, contrariando a restrição de associação um a um e duplicando a tarefa.",
      "Correta. Atribuir X a Ana exclui X para Bruno, pois a mesma tarefa não pode ser atribuída simultaneamente a duas pessoas."
    ],
    "explanation": "Numa associação um a um, cada tarefa pode ser atribuída a no máximo uma pessoa. Se Ana recebe X, X já está ocupada e deve ser eliminada das possibilidades de Bruno e de qualquer outra pessoa; permitir repetição violaria a exclusividade.",
    "notaEditorial": "Revisão individual com verificação independente dos cálculos e conceitos; versão ativa e gabarito preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT029_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut029(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-029 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-029 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-029 contém IDs órfãos');return result;}
