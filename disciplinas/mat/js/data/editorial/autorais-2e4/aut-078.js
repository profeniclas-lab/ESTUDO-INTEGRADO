// AUT-078: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-15-003-03",
      "moduleId": "MAT-15",
      "subtopicId": "MAT-15-003",
      "topic": "Fórmula de resolução e verificação",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. Em 2x²−3x−2=0, Δ=25. II. Suas raízes são 2 e −1/2. III. A escrita (−b+√Δ)/2×a sempre equivale a (−b+√Δ)/(2a). Qual a sequência?",
      "options": [
        "V, V, F",
        "V, F, V",
        "F, V, F",
        "V, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I: 9+16=25; II: (3±5)/4 produz 2 e −1/2; III: a escrita sem parênteses é ambígua e pode mudar a ordem das operações.",
        "Incorreta: II é verdadeira, pois (3−5)/4=−1/2.",
        "Incorreta: I é verdadeira, pois 9+16=25.",
        "Incorreta: III é falsa: deve-se usar o denominador (2a) para ambos os termos."
      ],
      "explanation": "I: 9+16=25; II: (3±5)/4 produz 2 e −1/2; III: a escrita sem parênteses é ambígua e pode mudar a ordem das operações.",
      "trap": "Transformar (−b±√Δ)/(2a) em uma operação de esquerda para direita.",
      "newExample": "Em 3x²−10x+3, Δ=100−36=64 e a fórmula divide por 6.",
      "challenge": "Calcule as raízes de 3x²−10x+3=0 sem perder os parênteses.",
      "concept": "Para ax²+bx+c=0, a≠0, calcula-se Δ=b²−4ac; com Δ≥0, x=(−b±√Δ)/(2a).",
      "examTip": "Escreva a fórmula com parênteses no denominador: (−b±√Δ)/(2a); usar apenas /2×a pode alterar o resultado.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-15-003-03",
    "optionComments": [
      "Correta. I: Δ=(−3)²−4·2·(−2)=25. II: x=(3±5)/4, produzindo 2 e −1/2. III é falsa: dividir por 2 e multiplicar por a difere de dividir por 2a; para o ramo positivo resulta 8 em vez de 2.",
      "Incorreta. II é verdadeira: o ramo negativo dá (3−5)/4=−1/2 e o positivo dá 2. III é falsa, pois a multiplicação por a fora do denominador altera o cálculo.",
      "Incorreta. I é verdadeira: b²=9 e 4ac=−16, portanto Δ=9−(−16)=25. II também é verdadeira; a fórmula exige o denominador inteiro 2a.",
      "Incorreta. III não é identidade: tomando a=2, o ramo positivo escrito como (3+5)/2×2 vale 8, ao passo que (3+5)/(2×2) vale 2. I e II permanecem verdadeiras."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-15-003-04",
      "moduleId": "MAT-15",
      "subtopicId": "MAT-15-003",
      "topic": "Fórmula de resolução e verificação",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Ao resolver 2x²−5x−3=0, um candidato encontra duas raízes. Qual é o conjunto correto?",
      "options": [
        "{3, 1/2}",
        "{−3, −1/2}",
        "{3, −1/2}",
        "{−3, 1/2}"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: O ramo menor é −2/4=−1/2, não positivo.",
        "Incorreta: O ramo maior é 3, não −3.",
        "Correta: Δ=25+24=49. x=(5±7)/4 fornece 12/4=3 e −2/4=−1/2.",
        "Incorreta: Os sinais das duas raízes foram invertidos ao aplicar −b±√Δ."
      ],
      "explanation": "Δ=25+24=49. x=(5±7)/4 fornece 12/4=3 e −2/4=−1/2. A regra utilizada é: Para ax²+bx+c=0, a≠0, calcula-se Δ=b²−4ac; com Δ≥0, x=(−b±√Δ)/(2a). Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Perder o sinal do ramo que resulta em numerador negativo.",
      "newExample": "Para x²−5x−6=0, as raízes são 6 e −1, porque (x−6)(x+1)=0.",
      "challenge": "Resolva 2x²−x−6=0 e confira cada raiz.",
      "concept": "Para ax²+bx+c=0, a≠0, calcula-se Δ=b²−4ac; com Δ≥0, x=(−b±√Δ)/(2a).",
      "examTip": "Escreva a fórmula com parênteses no denominador: (−b±√Δ)/(2a); usar apenas /2×a pode alterar o resultado.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-15-003-04",
    "optionComments": [
      "Incorreta. 3 é raiz, mas 1/2 não: 2(1/2)²−5(1/2)−3=−5. O ramo com sinal negativo fornece −1/2.",
      "Incorreta. −1/2 é raiz; −3 não, pois 2·9+15−3=30. O ramo positivo de (5±7)/4 fornece 3.",
      "Correta. Δ=25−4·2·(−3)=49. Aplicando x=(5±7)/4, obtêm-se 3 e −1/2. A fatoração (2x+1)(x−3) confirma ambas.",
      "Incorreta. Os sinais estão invertidos: −3 produz 30 e 1/2 produz −5 no polinômio. O numerador usa −b=5, não −5."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-17-001-03",
      "moduleId": "MAT-17",
      "subtopicId": "MAT-17-001",
      "topic": "Padrões de sequências numéricas",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um sistema distribui senhas segundo a regra 4, 9, 14, ...: cada senha aumenta cinco unidades. Qual será a 12ª senha?",
      "options": [
        "54",
        "64",
        "59",
        "49"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 54 corresponde à 11ª posição, pois 4+10×5=54.",
        "Incorreta: 64 aplica doze aumentos em vez de onze.",
        "Correta: Da primeira à 12ª posição há 11 aumentos: 4+11×5=59.",
        "Incorreta: 49 é o décimo termo, pois 4+9×5=49."
      ],
      "explanation": "Da primeira à 12ª posição há 11 aumentos: 4+11×5=59. A regra utilizada é: Uma sequência é uma lista ordenada de números; uma regra pode ser explícita (fórmula do termo) ou recursiva (relação com termos anteriores). Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Usar n aumentos para calcular o n-ésimo termo, esquecendo n−1.",
      "newExample": "Começando em 7 e somando 4, a 6ª posição contém 7+5×4=27.",
      "challenge": "Se a primeira senha fosse 6 e o passo fosse 7, qual seria a oitava?",
      "concept": "Uma sequência é uma lista ordenada de números; uma regra pode ser explícita (fórmula do termo) ou recursiva (relação com termos anteriores).",
      "examTip": "Teste diferenças, razões e alternâncias; não confunda o número da posição com o valor do termo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-17-001-03",
    "optionComments": [
      "Incorreta. 54=4+10·5 corresponde à 11ª posição. A 12ª exige mais um incremento de 5.",
      "Incorreta. 64=4+12·5 corresponde à 13ª posição, pois o primeiro termo já ocupa uma posição antes de qualquer incremento.",
      "Correta. A sequência é PA de razão 5. Entre o primeiro e o 12º termo há 11 intervalos: a₁₂=4+(12−1)·5=59.",
      "Incorreta. 49=4+9·5 é o décimo termo. Faltam dois passos de 5 para chegar à posição 12."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-17-002-02",
      "moduleId": "MAT-17",
      "subtopicId": "MAT-17-002",
      "topic": "Progressão aritmética e termo geral",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual é o oitavo termo da PA com primeiro termo 6 e razão 4?",
      "options": [
        "34",
        "38",
        "30",
        "26"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: a₈=6+(8−1)×4=6+28=34.",
        "Incorreta: 38 usa oito passos de razão quatro, mas há apenas sete.",
        "Incorreta: 30 corresponde ao sétimo termo: 6+6×4.",
        "Incorreta: 26 corresponde ao sexto termo, não ao oitavo."
      ],
      "explanation": "O oitavo termo de uma PA está a sete intervalos de distância do primeiro. Assim, a₈ = a₁ + (8−1)r = 6 + 7×4 = 6 + 28 = 34. O fator é 7, e não 8, porque o primeiro termo corresponde a zero avanços.",
      "trap": "Esquecer a distinção entre número de termos e intervalos.",
      "newExample": "PA a₁=9, r=2 tem a₆=9+5×2=19. O caso ilustra: Progressão aritmética (PA) é sequência em que a diferença entre termos consecutivos é constante: r=aₙ₊₁−aₙ.",
      "challenge": "Calcule a₁₀ quando a₁=−3 e r=5.",
      "concept": "Progressão aritmética (PA) é sequência em que a diferença entre termos consecutivos é constante: r=aₙ₊₁−aₙ.",
      "examTip": "Em aₙ=a₁+(n−1)r, esquecer o −1 desloca o resultado por uma razão inteira.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-17-002-02",
    "optionComments": [
      "Correta. A fórmula aₙ=a₁+(n−1)r dá a₈=6+7·4=34. A contagem começa no termo 6, antes de somar a razão pela primeira vez.",
      "Incorreta. 38=6+8·4 é o nono termo; para a oitava posição são necessários sete incrementos.",
      "Incorreta. 30=6+6·4 corresponde ao sétimo termo, um intervalo de razão abaixo do solicitado.",
      "Incorreta. 26=6+5·4 é o sexto termo. Para obter o oitavo, somam-se ainda dois incrementos de 4."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-17-003-02",
      "moduleId": "MAT-17",
      "subtopicId": "MAT-17-003",
      "topic": "Soma de termos de uma PA",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Uma PA tem 10 termos, primeiro termo 1 e último termo 19. A soma de todos os termos é ____.",
      "options": [
        "90",
        "95",
        "100",
        "190"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 90 resulta de somar nove vezes a média, mas existem dez termos.",
        "Incorreta: 95 não corresponde ao produto 10×10.",
        "Correta: S=10(1+19)/2=100, pois a média dos extremos vale 10.",
        "Incorreta: 190 resulta de não dividir por 2 o produto 10×20."
      ],
      "explanation": "S=10(1+19)/2=100, pois a média dos extremos vale 10. A regra utilizada é: A soma dos n primeiros termos de uma PA é Sₙ=n(a₁+aₙ)/2; alternativamente, Sₙ=n[2a₁+(n−1)r]/2. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Não dividir por dois ao aplicar a média dos extremos.",
      "newExample": "Na PA 3, 6, 9, 12, 15, a soma é 5(3+15)/2=45.",
      "challenge": "Some a PA de cinco termos 2, 5, 8, 11, 14.",
      "concept": "A soma dos n primeiros termos de uma PA é Sₙ=n(a₁+aₙ)/2; alternativamente, Sₙ=n[2a₁+(n−1)r]/2.",
      "examTip": "Nunca use n sem contar quantas parcelas existem; aₙ e Sₙ representam coisas diferentes.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-17-003-02",
    "optionComments": [
      "Incorreta. 90 resulta de multiplicar a média dos extremos, 10, por nove; há dez termos, embora existam nove intervalos.",
      "Incorreta. 95 não corresponde à soma por pares: cinco pares de extremos somam 20 cada, totalizando 100.",
      "Correta. A soma de PA é Sₙ=n(a₁+aₙ)/2. Assim S₁₀=10(1+19)/2=100. Os cinco pares simétricos valem 20 cada.",
      "Incorreta. 190 não corresponde à fórmula de soma: o último termo 19 não é a média dos dez termos. A média correta é (1+19)/2=10."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-17-004-02",
      "moduleId": "MAT-17",
      "subtopicId": "MAT-17-004",
      "topic": "Progressão geométrica e termo geral",
      "type": "classica",
      "difficulty": "media",
      "stem": "Numa PG com primeiro termo 2 e razão 3, qual é o quinto termo?",
      "options": [
        "54",
        "81",
        "162",
        "486"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 54 é o quarto termo, pois 2×3³=54.",
        "Incorreta: 81 ignora o primeiro termo 2 e conserva só 3⁴.",
        "Correta: a₅=2×3^(5−1)=2×81=162.",
        "Incorreta: 486 aplica potência 3⁵, um passo a mais que o necessário."
      ],
      "explanation": "Em uma progressão geométrica, cada termo é o anterior multiplicado pela razão. Do primeiro ao quinto ocorrem quatro multiplicações por 3. Logo, a₅ = a₁×q⁴ = 2×3⁴ = 2×81 = 162.",
      "trap": "Elevar a razão a n em vez de n−1.",
      "newExample": "Se a₁=5 e q=2, o quinto termo é 5×16=80.",
      "challenge": "Calcule o quarto termo da PG com a₁=−3 e q=2.",
      "concept": "Progressão geométrica (PG) é sequência em que cada termo se obtém multiplicando o anterior por razão q: aₙ=a₁q^(n−1).",
      "examTip": "A razão de PG multiplica; não confunda a potência q^(n−1) com o produto (n−1)q.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-17-004-02",
    "optionComments": [
      "Incorreta. 54=2·3³ é o quarto termo, porque a potência conta o número de multiplicações após a primeira posição.",
      "Incorreta. 81=3⁴ é apenas o fator de crescimento. O termo inicial 2 também multiplica esse fator.",
      "Correta. Em PG, aₙ=a₁qⁿ⁻¹. Logo a₅=2·3⁴=162, após quatro multiplicações por 3.",
      "Incorreta. 486=2·3⁵ é o sexto termo, pois utiliza cinco multiplicações em vez de quatro."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-17-004-03",
      "moduleId": "MAT-17",
      "subtopicId": "MAT-17-004",
      "topic": "Progressão geométrica e termo geral",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Para a PG de primeiro termo −2 e razão −3, julgue: I. O segundo termo é 6. II. O terceiro termo é 18. III. O quarto termo é 54. Qual sequência V/F?",
      "options": [
        "F, V, V",
        "V, V, F",
        "V, F, V",
        "F, F, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: I é verdadeira, pois (−2)×(−3)=6.",
        "Incorreta: II é falsa porque 6×(−3)=−18.",
        "Correta: Os termos são −2, 6, −18, 54: I e III são verdadeiras e II é falsa por erro de sinal.",
        "Incorreta: I é verdadeira, já que o primeiro produto de dois negativos é positivo."
      ],
      "explanation": "Os termos são −2, 6, −18, 54: I e III são verdadeiras e II é falsa por erro de sinal.",
      "trap": "Ao elevar razão negativa, o sinal depende da paridade do expoente.",
      "newExample": "PG com a₁=3 e q=−2: 3, −6, 12, −24.",
      "challenge": "Encontre o quinto termo para a₁=−1 e q=−2.",
      "concept": "Progressão geométrica (PG) é sequência em que cada termo se obtém multiplicando o anterior por razão q: aₙ=a₁q^(n−1).",
      "examTip": "A razão de PG multiplica; não confunda a potência q^(n−1) com o produto (n−1)q.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-17-004-03",
    "optionComments": [
      "Incorreta. I é verdadeira: (−2)(−3)=6. II é falsa, porque 6(−3)=−18; III é verdadeira.",
      "Incorreta. II é falsa: multiplicar 6 por razão negativa produz −18. III é verdadeira, pois (−18)(−3)=54.",
      "Correta. Os termos sucessivos são −2, 6, −18, 54. A razão negativa alterna os sinais; I e III verdadeiras, II falsa.",
      "Incorreta. I é verdadeira, pois o produto de dois números negativos é positivo. O terceiro termo é −18 e o quarto é 54."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-17-004-04",
      "moduleId": "MAT-17",
      "subtopicId": "MAT-17-004",
      "topic": "Progressão geométrica e termo geral",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma equipe arquiva 64 documentos na primeira rodada, e em cada rodada seguinte arquiva metade da anterior. Quantos documentos arquivará na quarta rodada?",
      "options": [
        "16",
        "8",
        "4",
        "32"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 16 é a terceira rodada, não a quarta.",
        "Correta: A PG é 64, 32, 16, 8. Pelo termo geral, a₄=64(1/2)³=8.",
        "Incorreta: 4 seria o valor da quinta rodada.",
        "Incorreta: 32 é o total da segunda rodada."
      ],
      "explanation": "A PG é 64, 32, 16, 8. Pelo termo geral, a₄=64(1/2)³=8. A regra utilizada é: Progressão geométrica (PG) é sequência em que cada termo se obtém multiplicando o anterior por razão q: aₙ=a₁q^(n−1). Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Confundir a quantidade da quarta rodada com o acumulado de todas as rodadas.",
      "newExample": "Uma PG 80, 40, 20, 10 tem quarto termo 10.",
      "challenge": "Qual é a soma de documentos das quatro primeiras rodadas do exemplo?",
      "concept": "Progressão geométrica (PG) é sequência em que cada termo se obtém multiplicando o anterior por razão q: aₙ=a₁q^(n−1).",
      "examTip": "A razão de PG multiplica; não confunda a potência q^(n−1) com o produto (n−1)q.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-17-004-04",
    "optionComments": [
      "Incorreta. 16=64(1/2)² corresponde à terceira rodada; a quarta exige mais uma divisão por 2.",
      "Correta. Cada rodada multiplica a anterior por 1/2, formando PG: 64, 32, 16, 8. Assim a₄=64(1/2)³=8.",
      "Incorreta. 4=64(1/2)⁴ é o valor da quinta rodada, não da quarta.",
      "Incorreta. 32=64/2 corresponde à segunda rodada, antes de outras duas reduções pela metade."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-17-005-03",
      "moduleId": "MAT-17",
      "subtopicId": "MAT-17-005",
      "topic": "Somas e problemas contextualizados de progressões",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma campanha distribui, ao longo de cinco dias, 5, 10, 20, 40 e 80 materiais por dia. Quantos materiais foram distribuídos no total?",
      "options": [
        "150",
        "160",
        "155",
        "80"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 150 omite parte do primeiro dia ou soma incorretamente a sequência.",
        "Incorreta: 160 é o dobro do último valor, não a soma dos cinco dias.",
        "Correta: Os valores formam PG de razão 2; S₅=5(2⁵−1)/(2−1)=5×31=155.",
        "Incorreta: 80 é somente a distribuição do último dia."
      ],
      "explanation": "Os valores formam PG de razão 2; S₅=5(2⁵−1)/(2−1)=5×31=155. A regra utilizada é: Para q≠1, a soma finita dos n primeiros termos da PG é Sₙ=a₁(qⁿ−1)/(q−1); se q=1, Sₙ=na₁. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Responder o último termo da sequência em lugar do total acumulado.",
      "newExample": "A distribuição 2,4,8,16 totaliza 30 unidades em quatro períodos.",
      "challenge": "Se houver um sexto dia dobrando 80, qual será o total acumulado?",
      "concept": "Para q≠1, a soma finita dos n primeiros termos da PG é Sₙ=a₁(qⁿ−1)/(q−1); se q=1, Sₙ=na₁.",
      "examTip": "Distinguir o valor do último período do valor acumulado e conferir a condição q≠1.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-17-005-03",
    "optionComments": [
      "Incorreta. 150 é a soma dos dias 2 a 5 (10+20+40+80); omite os cinco materiais do primeiro dia.",
      "Incorreta. 160 é o próximo termo da PG, ou o dobro de 80, não o total dos cinco dias.",
      "Correta. A PG tem a₁=5, q=2 e n=5. S₅=5(2⁵−1)/(2−1)=155, conferindo com 5+10+20+40+80.",
      "Incorreta. 80 é somente a quantidade do quinto dia; o total precisa incorporar as quatro distribuições anteriores."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-02-002-02",
      "moduleId": "RAC-02",
      "subtopicId": "RAC-02-002",
      "topic": "Disjunção inclusiva e exclusiva",
      "type": "classica",
      "difficulty": "media",
      "stem": "Se p=V e q=V, qual é o valor da disjunção exclusiva p⊕q?",
      "options": [
        "V, porque ambas são verdadeiras.",
        "V, porque basta uma ser verdadeira.",
        "F, porque a exclusiva exige valores diferentes.",
        "Indeterminado, porque duas verdadeiras anulam a tabela."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: V,V não satisfaz a exclusividade exigida.",
        "Incorreta: “Basta uma” é a regra da inclusiva; a exclusiva exige uma única verdadeira.",
        "Correta: Na disjunção exclusiva, exatamente uma das proposições deve ser verdadeira; com V,V o valor é F.",
        "Incorreta: A tabela-verdade determina F na linha V,V, não indeterminação."
      ],
      "explanation": "Na disjunção exclusiva, exatamente uma das proposições deve ser verdadeira; com V,V o valor é F.",
      "trap": "Confundir “ao menos uma” com “exatamente uma”.",
      "newExample": "Se p=V e q=V, p∨q=V e p⊕q=F: a exclusiva rejeita a simultaneidade.",
      "challenge": "Quais pares (p,q) tornam p⊕q verdadeira?",
      "concept": "p∨q (inclusiva) é F somente com (F,F); p⊕q (exclusiva) é V quando os valores são diferentes.",
      "examTip": "A banca costuma colocar V,V nas alternativas: inclusiva dá V; exclusiva dá F.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-02-002-02",
    "optionComments": [
      "Incorreta. Duas proposições verdadeiras satisfazem a disjunção inclusiva, mas não a exclusiva, que exige exatamente uma verdade.",
      "Incorreta. A expressão 'basta uma' corresponde à disjunção inclusiva quando admite ambas verdadeiras. A exclusiva rejeita V,V.",
      "Correta. Por definição, p⊕q é verdadeira exatamente quando p e q diferem. Na linha V,V há duas verdades, portanto o resultado é falso.",
      "Incorreta. A tabela-verdade é determinada em todas as quatro linhas: V,V resulta F; não há indeterminação."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-02-002-03",
      "moduleId": "RAC-02",
      "subtopicId": "RAC-02-002",
      "topic": "Disjunção inclusiva e exclusiva",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Com p=F e q=F, julgue: I. p∨q=F. II. p⊕q=F. III. ¬(p∨q)=V. Indique V/F.",
      "options": [
        "V, V, F",
        "V, V, V",
        "F, V, V",
        "V, F, V"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: III também é verdadeira, pois ¬F=V.",
        "Correta: F∨F=F e F⊕F=F; negar a disjunção falsa produz V. Todas as igualdades estão corretas.",
        "Incorreta: I é verdadeira, já que ambas as parcelas são falsas.",
        "Incorreta: II é verdadeira, pois a exclusiva não tem exatamente uma verdadeira."
      ],
      "explanation": "F∨F=F e F⊕F=F; negar a disjunção falsa produz V. Todas as igualdades estão corretas.",
      "trap": "Confundir a veracidade das igualdades apresentadas com o valor de cada expressão.",
      "newExample": "Com p=V e q=F, tanto p∨q quanto p⊕q são V.",
      "challenge": "Se ambos os eventos ocorrerem, “p ou q” inclusivo será falso?",
      "concept": "p∨q (inclusiva) é F somente com (F,F); p⊕q (exclusiva) é V quando os valores são diferentes.",
      "examTip": "A banca costuma colocar V,V nas alternativas: inclusiva dá V; exclusiva dá F.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-02-002-03",
    "optionComments": [
      "Incorreta. III também é verdadeira: p∨q=F para F,F e sua negação ¬F=V. Não se pode marcar a terceira igualdade como falsa.",
      "Correta. Na linha F,F, a disjunção inclusiva e a exclusiva são ambas falsas; negando a primeira, obtém-se V. As três igualdades são verdadeiras.",
      "Incorreta. I é verdadeira porque nenhuma das proposições é verdadeira, então F∨F=F. II e III também são verdadeiras.",
      "Incorreta. II é verdadeira: F⊕F=F porque não existe exatamente uma proposição verdadeira. Logo a segunda afirmação não é falsa."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-02-003-02",
      "moduleId": "RAC-02",
      "subtopicId": "RAC-02-003",
      "topic": "Condicional: se... então",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual combinação de valores torna falsa a condicional p→q?",
      "options": [
        "p=F, q=F",
        "p=F, q=V",
        "p=V, q=V",
        "p=V, q=F"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Se p=F, a implicação material vale V mesmo quando q=F.",
        "Incorreta: Com p=F, a implicação material vale V.",
        "Incorreta: Com ambas V, a implicação é verdadeira.",
        "Correta: A implicação é falsa apenas quando o antecedente é verdadeiro e o consequente falso."
      ],
      "explanation": "A implicação é falsa apenas quando o antecedente é verdadeiro e o consequente falso.",
      "trap": "Julgar que antecedente falso falsifica a condicional.",
      "newExample": "A implicação p→q é F somente se p=V e q=F; uma promessa cumprida parcialmente pode violar a regra.",
      "challenge": "Avalie p→q quando p=F e q=V.",
      "concept": "A condicional p→q equivale a ¬p∨q. Única linha falsa: p=V e q=F.",
      "examTip": "Memorize a única linha falsa e a equivalência ¬p∨q; a troca entre recíproca e contrapositiva é pegadinha clássica.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-02-003-02",
    "optionComments": [
      "Incorreta. Com antecedente falso, ¬p∨q é V∨F=V. Assim F,F não torna a condicional material falsa.",
      "Incorreta. Com p=F e q=V, ¬p∨q=V∨V=V. A condição de falsidade exige antecedente verdadeiro.",
      "Incorreta. Com p=V e q=V, a promessa expressa pela condicional é satisfeita: ¬p∨q=F∨V=V.",
      "Correta. A única linha falsa da condicional material é V,F, pois ¬p∨q=F∨F=F: o antecedente ocorre e o consequente não."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-02-003-04",
      "moduleId": "RAC-02",
      "subtopicId": "RAC-02-003",
      "topic": "Condicional: se... então",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Considere p=“O cadastro está aprovado” e q=“A documentação está completa”. Uma regra afirma p→q. Qual situação CONTRADIZ essa regra?",
      "options": [
        "Cadastro reprovado, documentação incompleta.",
        "Cadastro reprovado, documentação completa.",
        "Cadastro aprovado, documentação completa.",
        "Cadastro aprovado, documentação incompleta."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Com p falso, não há violação da condicional material.",
        "Incorreta: Com p falso, a condicional permanece verdadeira.",
        "Incorreta: Quando p e q ocorrem, a regra é cumprida.",
        "Correta: O antecedente p ocorreu e o consequente q falhou, a única linha que torna p→q falsa."
      ],
      "explanation": "O antecedente p ocorreu e o consequente q falhou, a única linha que torna p→q falsa.",
      "trap": "Confundir um cadastro reprovado com violação da regra condicional.",
      "newExample": "“Se há senha válida, o acesso abre” não afirma que o acesso somente abre com senha: a recíproca é distinta.",
      "challenge": "Qual é o único par de valores que falsifica a condicional?",
      "concept": "A condicional p→q equivale a ¬p∨q. Única linha falsa: p=V e q=F.",
      "examTip": "Memorize a única linha falsa e a equivalência ¬p∨q; a troca entre recíproca e contrapositiva é pegadinha clássica.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-02-003-04",
    "optionComments": [
      "Incorreta. Com cadastro reprovado, p=F. A regra p→q não impõe documentação completa quando o antecedente é falso; a linha F,F satisfaz a implicação.",
      "Incorreta. Cadastro reprovado e documentação completa correspondem a F,V, linha verdadeira da condicional. A regra não garante aprovação quando q ocorre.",
      "Incorreta. Cadastro aprovado com documentação completa corresponde a V,V; o consequente exigido pelo antecedente está satisfeito.",
      "Correta. Cadastro aprovado e documentação incompleta dão p=V,q=F, única linha falsa de p→q. A documentação necessária não está presente."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-02-004-02",
      "moduleId": "RAC-02",
      "subtopicId": "RAC-02-004",
      "topic": "Bicondicional: se e somente se",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Complete: p↔q é verdadeira se p e q possuem valores __; ela equivale à conjunção __.",
      "options": [
        "diferentes; (p→q)∧(q→p)",
        "iguais; (p→q)∧(q→p)",
        "iguais; (p→q)∨(q→p)",
        "diferentes; p∨q"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Valores diferentes produzem F na bicondicional.",
        "Correta: A bicondicional é dupla implicação e vale V quando as duas proposições têm o mesmo valor.",
        "Incorreta: A disjunção das implicações é insuficiente: fica verdadeira mesmo com valores diferentes.",
        "Incorreta: A disjunção inclusiva não modela a equivalência de verdade."
      ],
      "explanation": "A bicondicional é dupla implicação e vale V quando as duas proposições têm o mesmo valor.",
      "trap": "Trocar a dupla implicação por apenas uma ou por uma disjunção de condicionais.",
      "newExample": "p↔q é V quando p e q são ambas V; também é V quando ambas são F.",
      "challenge": "Calcule p↔q para (F,F).",
      "concept": "p↔q equivale a (p→q)∧(q→p) e é V quando p e q têm valores iguais.",
      "examTip": "“Se e somente se” exige ida e volta. Linhas com valores diferentes tornam a bicondicional falsa.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-02-004-02",
    "optionComments": [
      "Incorreta. A conjunção das duas implicações está correta, mas a bicondicional é falsa quando os valores diferem; exige igualdade de valores.",
      "Correta. p↔q vale V nas linhas V,V e F,F. Equivale a (p→q)∧(q→p), pois ambas as direções devem ser verdadeiras.",
      "Incorreta. Valores iguais estão corretos, mas a disjunção das implicações é sempre verdadeira: em V,F, uma direção é falsa e a outra verdadeira. É necessária a conjunção.",
      "Incorreta. p∨q é verdadeira em V,F e F,V e falsa em F,F, contrariando a tabela da bicondicional, que exige valores iguais."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-02-004-04",
      "moduleId": "RAC-02",
      "subtopicId": "RAC-02-004",
      "topic": "Bicondicional: se e somente se",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um regulamento declara “A senha é válida se e somente se o token está ativo”. Qual formalização expressa exatamente essa exigência?",
      "options": [
        "p→q apenas",
        "q→p apenas",
        "(p→q)∧(q→p)",
        "p∨q"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Apenas p→q expressa só uma das direções e é insuficiente.",
        "Incorreta: Apenas q→p também omite uma direção exigida.",
        "Correta: “Se e somente se” requer as duas implicações: senha válida exige token e token ativo implica senha válida.",
        "Incorreta: p∨q permite que somente um esteja verdadeiro, o que viola a equivalência."
      ],
      "explanation": "“Se e somente se” requer as duas implicações: senha válida exige token e token ativo implica senha válida.",
      "trap": "Ler “se e somente se” como uma condicional de sentido único.",
      "newExample": "Se p=V e q=F, p↔q=F porque a equivalência exige valores iguais.",
      "challenge": "A bicondicional continua verdadeira se ambas as partes forem falsas?",
      "concept": "p↔q equivale a (p→q)∧(q→p) e é V quando p e q têm valores iguais.",
      "examTip": "“Se e somente se” exige ida e volta. Linhas com valores diferentes tornam a bicondicional falsa.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-02-004-04",
    "optionComments": [
      "Incorreta. Com p para senha válida e q para token ativo, p→q exige token quando há senha válida, mas não garante senha válida quando o token está ativo.",
      "Incorreta. q→p garante senha válida a partir do token, porém admite p=V,q=F. Essa situação viola a outra direção exigida pelo 'se e somente se'.",
      "Correta. A expressão 'se e somente se' é bicondicional: (p→q)∧(q→p), exigindo que senha e token tenham o mesmo valor lógico.",
      "Incorreta. A disjunção p∨q permite uma verdade isolada e exclui F,F; a bicondicional rejeita as linhas diferentes e admite ambas falsas."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT078_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut078(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-078 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-078 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-078 contém IDs órfãos');return result;}
