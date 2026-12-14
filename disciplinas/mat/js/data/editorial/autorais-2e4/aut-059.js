// AUT-059: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-01-004-03",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-004",
      "topic": "Multiplicação e divisão e regras de sinais",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. (−2)×(−3)×(−4) < 0. II. (−45)÷(−9) = 5. III. 0÷(−7) é indefinido. Qual sequência correta?",
      "options": [
        "V, V, F",
        "V, F, V",
        "F, V, F",
        "F, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: −24 é negativo, divisão de dois negativos é 5 e zero dividido por −7 é zero.",
        "II é verdadeira; III é falsa.",
        "I é verdadeira, portanto esta opção não serve.",
        "I é verdadeira e III é falsa."
      ],
      "explanation": "Três sinais negativos deixam produto negativo; 0 dividido por número não nulo é 0.",
      "concept": "Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida.",
      "trap": "Confundir zero como dividendo com zero como divisor.",
      "examTip": "Provas usam vários fatores para induzir erro: conte quantos são negativos, depois faça os módulos.",
      "newExample": "0÷5 = 0, mas 5÷0 não é definido.",
      "challenge": "Troque III por (−7)÷0: qual a nova sequência?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-004-03",
    "optionComments": [
      "Correta. I é verdadeira porque o produto é −24; II é verdadeira porque −45÷(−9)=5; III é falsa porque 0÷(−7)=0.",
      "Incorreta. I é verdadeira, mas II também: a divisão de dois negativos é positiva. III é falsa porque o divisor não é zero.",
      "Incorreta. II é verdadeira e III falsa, mas I também é verdadeira: três fatores negativos produzem −24, que é menor que zero.",
      "Incorreta. II é verdadeira, mas I também, e III é falsa: apenas divisão com denominador zero é indefinida neste contexto."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-004-04",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-004",
      "topic": "Multiplicação e divisão e regras de sinais",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma pontuação sofre três multiplicadores sucessivos: −2, −3 e −1. Partindo de 5 pontos, qual valor final?",
      "options": [
        "30",
        "−30",
        "−15",
        "15"
      ],
      "answer": 1,
      "optionComments": [
        "Ignora que há três fatores negativos.",
        "Correta: 5×(−2)×(−3)×(−1) = −30.",
        "Confunde produto com soma e magnitude.",
        "Não considera todos os multiplicadores."
      ],
      "explanation": "O módulo é 5×2×3×1 = 30 e o sinal é negativo por três fatores negativos.",
      "concept": "Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida.",
      "trap": "Contar dois negativos e esquecer o terceiro.",
      "examTip": "Provas usam vários fatores para induzir erro: conte quantos são negativos, depois faça os módulos.",
      "newExample": "2×(−4)×(−5)×(−1) = −40. O caso ilustra: Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida.",
      "challenge": "Se o terceiro multiplicador fosse +1, qual seria o resultado?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-004-04",
    "optionComments": [
      "Incorreta. O módulo 30 está correto, mas três multiplicadores negativos invertem o sinal três vezes e produzem resultado negativo.",
      "Correta. Calculando sucessivamente, 5×(−2)=−10, depois −10×(−3)=30 e 30×(−1)=−30.",
      "Incorreta. −15 ignora o fator de módulo dois: o módulo final é 5×2×3×1=30, com sinal negativo.",
      "Incorreta. O módulo 15 não incorpora todos os fatores e o sinal positivo ignora a quantidade ímpar de multiplicadores negativos."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-004-06",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-004",
      "topic": "Multiplicação e divisão e regras de sinais",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Em uma rotina de cálculo, x e y são inteiros não nulos e x/y=−3. Qual é o valor de (−2x)/(3y) − (x/y)²?",
      "options": [
        "−11",
        "11",
        "−7",
        "−1"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Obtém −2 na primeira parcela em vez de +2.",
        "Incorreta: Soma o quadrado em vez de subtraí-lo.",
        "Correta: (−2x)/(3y)=(−2/3)(−3)=2. (x/y)²=(−3)²=9. Resultado 2−9=−7.",
        "Incorreta: Subtrai apenas 3, o módulo do quociente, em vez do quadrado 9."
      ],
      "explanation": "(−2x)/(3y)=(−2/3)(−3)=2. (x/y)²=(−3)²=9. Resultado 2−9=−7.",
      "concept": "Um quociente pode ser tratado como fator algébrico, preservando sinais e ordem.",
      "trap": "Perder o sinal de um fator ou da subtração do quadrado.",
      "examTip": "Substitua a razão dada diretamente, sem inventar x e y.",
      "newExample": "Se a/b=−4, 3a/(2b)=−6.",
      "challenge": "Se x/y=−5, calcule −x/y+2x/y.",
      "desafioResposta": "5−10=−5.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-004-06",
    "optionComments": [
      "Incorreta. A expressão −11 não procede: −2x/(3y)=−2/3×(−3)=2, e não −2; o quadrado vale 9.",
      "Incorreta. O valor 11 resulta de somar 2 e 9, mas a expressão exige subtrair o quadrado de x/y.",
      "Correta. Substituindo x/y=−3, a primeira parcela vale 2 e a segunda 9, logo 2−9=−7.",
      "Incorreta. −1 não corresponde à diferença entre 2 e 9; o quadrado de −3 é 9, não 3."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-004-07",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-004",
      "topic": "Multiplicação e divisão e regras de sinais",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe cada expressão ao resultado.\n1. (−24)÷[−2×(−3)]\n2. [−24÷(−2)]×(−3)\n3. (−24)÷(−2)÷3\nA. −36\nB. −4\nC. 4\nQual associação?",
      "options": [
        "1–C; 2–A; 3–B",
        "1–B; 2–A; 3–C",
        "1–A; 2–B; 3–C",
        "1–B; 2–C; 3–A"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: em 1 o quociente é negativo, em 3 é positivo.",
        "Correta: 1=−4; 2=−36; 3=4.",
        "Incorreta: troca os resultados de 1 e 2, cujos agrupamentos diferem.",
        "Incorreta: 2=12×(−3)=−36, não 4."
      ],
      "explanation": "1: −24/6=−4. 2: 12×(−3)=−36. 3: 12/3=4.",
      "concept": "Multiplicação e divisão têm igual precedência; sem agrupamento, operam da esquerda para a direita.",
      "trap": "Ignorar parênteses na composição do denominador.",
      "examTip": "Resolva os agrupamentos antes de realizar produtos e divisões.",
      "newExample": "18÷3×2=12, mas 18÷(3×2)=3.",
      "challenge": "Calcule −48÷(−4)×(−2).",
      "desafioResposta": "12×(−2)=−24.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-004-07",
    "optionComments": [
      "Incorreta. A segunda associação está correta, porém a primeira expressão resulta em −4 (B) e a terceira em 4 (C).",
      "Correta. 1 vale −24/6=−4 (B), 2 vale 12×(−3)=−36 (A), e 3 vale 12/3=4 (C).",
      "Incorreta. A terceira associação está correta, mas a primeira é −4 (B) e a segunda é −36 (A).",
      "Incorreta. A primeira associação está correta, porém a segunda vale −36 (A) e a terceira vale 4 (C)."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-004-08",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-004",
      "topic": "Multiplicação e divisão e regras de sinais",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um índice assinado começa em −18. Uma rotina multiplica por −4, divide por 3 e, por fim, divide por um inteiro k não nulo. O resultado é −6. Qual é k?",
      "options": [
        "4",
        "−12",
        "−6",
        "−4"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: 24÷4=6, positivo.",
        "Incorreta: 24÷(−12)=−2; confunde divisor com resultado.",
        "Incorreta: Usa o resultado final como divisor: 24÷(−6)=−4.",
        "Correta: −18×(−4)=72; 72÷3=24; 24/k=−6 implica k=24/(−6)=−4."
      ],
      "explanation": "−18×(−4)=72; 72÷3=24; 24/k=−6 implica k=24/(−6)=−4.",
      "concept": "Para recuperar um divisor, divida o dividendo pelo quociente.",
      "trap": "Trocar o papel do quociente e do divisor ou ignorar o sinal.",
      "examTip": "Reconstrua o cálculo em ordem e use a operação inversa.",
      "newExample": "20/k=−5 dá k=−4.",
      "challenge": "Se −30/k=6, quanto vale k?",
      "desafioResposta": "−30÷6=−5.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-004-08",
    "optionComments": [
      "Incorreta. Após as duas primeiras operações, o índice vale 24. Dividir por 4 gera 6 positivo, não o resultado −6 solicitado.",
      "Incorreta. Substituir k por −12 produz 24/(−12)=−2, portanto não reproduz o resultado final informado.",
      "Incorreta. Se k fosse −6, a divisão 24/(−6) produziria −4; o divisor não deve ser confundido com o quociente desejado.",
      "Correta. −18×(−4)÷3=24. Como 24/k=−6, multiplicando por k e dividindo por −6 resulta k=−4."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-005-01",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-005",
      "topic": "Problemas com operações combinadas",
      "type": "ce",
      "difficulty": "media",
      "stem": "Na expressão 16 − 3×(2+2), primeiro calcula-se o parêntese.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: agrupamentos vêm antes da multiplicação e da subtração.",
        "Incorreta: (2+2) é resolvido primeiro."
      ],
      "explanation": "Na ordem das operações, resolvemos os agrupamentos antes de produtos e somas. Assim, 2 + 2 = 4; em seguida, 3 × 4 = 12; finalmente, 16 − 12 = 4. Portanto, é correto afirmar que o primeiro cálculo é o do parêntese.",
      "concept": "Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
      "trap": "Fazer a subtração antes da multiplicação.",
      "examTip": "É comum aparecerem expressões com duas operações de mesma prioridade e parênteses cujo valor muda o gabarito.",
      "newExample": "20 − 2×(3+2) = 10. O caso ilustra: Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
      "challenge": "Quanto seria 16−3×2+2, sem parênteses?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-005-01",
    "optionComments": [
      "Correta. Os parênteses têm prioridade: 2+2=4, depois 3×4=12 e, por fim, 16−12=4.",
      "Incorreta. Não se inicia pela subtração ou multiplicação externa, pois o agrupamento entre parênteses deve ser resolvido antes dessas operações."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-005-02",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-005",
      "topic": "Problemas com operações combinadas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Calcule 30 − 18 ÷ 3 × 2.",
      "options": [
        "18",
        "24",
        "8",
        "−6"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 18÷3×2 = 12, e 30−12 = 18.",
        "Executa 3×2 antes da divisão: 30−3 = 27, não 24; não respeita a ordem.",
        "Subtrai 18 primeiro e depois mistura as operações.",
        "Erra a prioridade ou os sinais do cálculo."
      ],
      "explanation": "Divisão e multiplicação têm a mesma prioridade e são executadas da esquerda para a direita.",
      "concept": "Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
      "trap": "Fazer multiplicação antes da divisão indiscriminadamente.",
      "examTip": "É comum aparecerem expressões com duas operações de mesma prioridade e parênteses cujo valor muda o gabarito.",
      "newExample": "48÷8×3 = 18. O caso ilustra: Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
      "challenge": "Resolva 42−24÷6×3.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-005-02",
    "optionComments": [
      "Correta. A divisão e a multiplicação têm igual prioridade: 18÷3=6, depois 6×2=12 e 30−12=18.",
      "Incorreta. 24 resulta de subtrair apenas 18÷3=6, desconsiderando a multiplicação por dois que integra a parcela subtraída.",
      "Incorreta. O resultado 8 não respeita a hierarquia: a parcela 18÷3×2 vale 12 e deve ser integralmente subtraída de 30.",
      "Incorreta. −6 não corresponde à avaliação da parcela, pois 18÷3×2=12, não 36; a subtração final vale 18."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-005-03",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-005",
      "topic": "Problemas com operações combinadas",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma equipe comprou 4 kits com (3 canetas a R$ 2 e 1 caderno a R$ 9) cada. Pagou R$ 100. Qual foi o troco?",
      "options": [
        "R$ 24",
        "R$ 40",
        "R$ 60",
        "R$ 64"
      ],
      "answer": 1,
      "optionComments": [
        "Custo de R$ 76 não corresponde aos kits.",
        "Correta: cada kit custa 3×2+9 = 15; quatro kits custam 60; troco 40.",
        "É o total gasto, não o troco.",
        "Considera de forma incompleta o custo dos cadernos."
      ],
      "explanation": "Custo = 4×(3×2+9) = 4×15 = 60; troco = 100−60 = 40. A regra utilizada é: Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
      "trap": "Multiplicar só as canetas ou esquecer os quatro cadernos.",
      "examTip": "É comum aparecerem expressões com duas operações de mesma prioridade e parênteses cujo valor muda o gabarito.",
      "newExample": "2 kits de (2 lápis a 3 + 1 bloco a 5) custam 22.",
      "challenge": "Se cada caderno custasse R$ 10, qual seria o troco?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-005-03",
    "optionComments": [
      "Incorreta. R$ 24 é o custo das doze canetas, sem considerar os quatro cadernos nem calcular a diferença em relação ao pagamento.",
      "Correta. Cada kit custa 3×2+9=15 reais. Quatro kits custam 60 reais; o troco de 100 é 40 reais.",
      "Incorreta. R$ 60 é o custo total da compra, não o troco; deve-se subtraí-lo dos 100 reais pagos.",
      "Incorreta. R$ 64 não é o troco: o custo dos cadernos é 36 e o das canetas é 24, totalizando 60."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-005-04",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-005",
      "topic": "Problemas com operações combinadas",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise I. 36÷6×3 = 18. II. 36÷(6×3) = 2. III. 4+2×5 = 30. Quais são verdadeiras?",
      "options": [
        "Somente I.",
        "Somente I e II.",
        "Somente II e III.",
        "I, II e III."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II também é verdadeira: 36÷(6×3)=36÷18=2. A alternativa deixa de considerar a expressão com parênteses.",
        "Correta: I = 18; II = 2; III = 14, e não 30.",
        "III é falsa e I verdadeira.",
        "III viola a prioridade da multiplicação."
      ],
      "explanation": "Os parênteses tornam a II diferente da I; na III, 2×5 = 10 antes da soma.",
      "concept": "Prioridade: (1) agrupamentos; (2) potências e raízes, quando presentes; (3) multiplicação/divisão, na ordem; (4) adição/subtração, na ordem.",
      "trap": "Presumir que expressões visualmente parecidas têm mesmo resultado.",
      "examTip": "É comum aparecerem expressões com duas operações de mesma prioridade e parênteses cujo valor muda o gabarito.",
      "newExample": "24÷4×2 = 12, mas 24÷(4×2) = 3.",
      "challenge": "Qual seria III se tivéssemos (4+2)×5?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-005-04",
    "optionComments": [
      "Incorreta. I é verdadeira porque 36÷6×3=18, mas II também: o denominador entre parênteses vale 18, resultando em 2.",
      "Correta. I e II são verdadeiras, com resultados 18 e 2; III é falsa porque 4+2×5=4+10=14.",
      "Incorreta. II é verdadeira, mas III é falsa pela precedência da multiplicação sobre a soma; I também é verdadeira.",
      "Incorreta. I e II estão corretas, porém III não: o produto 2×5 deve ser calculado antes da adição de 4."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-005-07",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-005",
      "topic": "Problemas com operações combinadas",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Um ônibus de serviço tem 32 lugares. Cada viagem leva 4 equipes de 6 pessoas e 3 responsáveis. Em 5 viagens completas com essa composição, os lugares ocupados acumulados são ___; os lugares vazios acumulados são ___.",
      "options": [
        "135; 25",
        "120; 40",
        "123; 37",
        "135; 5"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Por viagem, 4×6+3=27 ocupados e 32−27=5 vazios. Multiplicando por 5, 135 e 25.",
        "Incorreta: Ignora os 3 responsáveis em cada viagem.",
        "Incorreta: Conta os 3 responsáveis uma única vez.",
        "Incorreta: Calcula vazios de uma viagem, não de cinco."
      ],
      "explanation": "Por viagem, 4×6+3=27 ocupados e 32−27=5 vazios. Multiplicando por 5, 135 e 25.",
      "concept": "O fator de repetição aplica-se a todas as parcelas que ocorrem em cada ciclo.",
      "trap": "Somar a parcela fixa por viagem apenas uma vez.",
      "examTip": "Calcule uma unidade de repetição completa antes de multiplicar.",
      "newExample": "3 viagens com 12 passageiros e 2 monitores: 42 lugares ocupados.",
      "challenge": "Em 7 viagens com 25 lugares e 22 passageiros por viagem, quantos ficam vazios no total?",
      "desafioResposta": "7×(25−22)=21.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-005-07",
    "optionComments": [
      "Correta. Cada viagem ocupa 4×6+3=27 lugares e deixa 32−27=5 vazios. Em cinco viagens: 135 ocupados e 25 vazios.",
      "Incorreta. 120 ocupados e 40 vazios correspondem a contar apenas 24 integrantes das equipes por viagem, omitindo os três responsáveis.",
      "Incorreta. 123 e 37 não resultam da composição fixa de 27 ocupados por viagem; os totais devem ser cinco vezes 27 e 5.",
      "Incorreta. 135 ocupados está correto, mas 5 vazios é o número por viagem, que deve ser multiplicado por cinco."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-005-08",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-005",
      "topic": "Problemas com operações combinadas",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Um setor adota o cálculo de pontuação semanal S=2(15−8)+3×(−4)+18÷3×2. Julgue:\nI. A parcela 2(15−8) vale 14.\nII. A última parcela vale 3.\nIII. S=14.\nQual sequência?",
      "options": [
        "V, V, F",
        "V, F, V",
        "F, F, V",
        "V, F, F"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 18÷3×2=12; o total é 14.",
        "Correta: 2×7=14; 3×(−4)=−12; 18÷3×2=6×2=12. S=14−12+12=14.",
        "Incorreta: I é verdadeira: 2×7=14.",
        "Incorreta: III é verdadeira: 14−12+12=14."
      ],
      "explanation": "2×7=14; 3×(−4)=−12; 18÷3×2=6×2=12. S=14−12+12=14.",
      "concept": "Em uma expressão com operações combinadas, calcule blocos e produtos antes das somas.",
      "trap": "Tratar 18÷3×2 como 18÷(3×2).",
      "examTip": "Escreva resultados intermediários e preserve a precedência.",
      "newExample": "5+12÷3×2=5+8=13.",
      "challenge": "Calcule 3(9−5)−24÷4×2.",
      "desafioResposta": "12−12=0.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-005-08",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II é falsa: 18÷3×2=12 pela ordem da esquerda para a direita. III é verdadeira.",
      "Correta. I vale 14; a última parcela vale 12, não 3; S=14−12+12=14. Portanto V, F, V.",
      "Incorreta. II é falsa e III verdadeira, mas I também é verdadeira: 15−8=7 e 2×7=14.",
      "Incorreta. I é verdadeira e II falsa, porém III também é verdadeira porque as parcelas −12 e +12 se cancelam."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-001-03",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-001",
      "topic": "Valor presente e valor futuro",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Complete: Para trazer R$ 2.420 de daqui a dois períodos para hoje, à taxa composta de 10% por período, usamos ____ e obtemos ____.",
      "options": [
        "divisão por 1,10; R$ 2.200",
        "divisão por 1,21; R$ 2.000",
        "multiplicação por 1,21; R$ 2.928,20",
        "subtração de 20%; R$ 1.936"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Conta somente um período quando são dois.",
        "Correta: O fator de dois períodos é 1,10²=1,21. Trazer ao presente exige dividir 2.420 por 1,21, resultando em R$ 2.000.",
        "Incorreta: Multiplica para a data futura, operação inversa à solicitada.",
        "Incorreta: Aplica redução percentual linear à quantia futura, não o desconto composto."
      ],
      "explanation": "O fator de dois períodos é 1,10²=1,21. Trazer ao presente exige dividir 2.420 por 1,21, resultando em R$ 2.000.",
      "concept": "VF=VP×(1+i)^n; VP=VF/(1+i)^n; a taxa i e o prazo n devem ter unidades compatíveis.",
      "trap": "Valor presente não é desconto percentual aplicado diretamente ao valor futuro.",
      "examTip": "Observe a data solicitada e identifique o sentido da conversão. Para data futura, multiplique; para data anterior, divida pelo fator acumulado.",
      "newExample": "R$ 729 em três períodos a 10% correspondem hoje a 729/1,1³≈R$ 547,71.",
      "challenge": "Qual o valor presente de R$ 1.331 em três períodos a 10%?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-11-001-03",
    "optionComments": [
      "Incorreta. Dividir por 1,10 desconta apenas um período, produzindo 2.200 reais, mas o fluxo está situado dois períodos no futuro.",
      "Correta. O fator composto de dois períodos é 1,10²=1,21; o valor presente é 2.420/1,21=2.000 reais.",
      "Incorreta. Multiplicar por 1,21 deslocaria o valor para dois períodos ainda mais à frente, em vez de calcular sua equivalência presente.",
      "Incorreta. Subtrair 20% do valor futuro utiliza desconto proporcional sobre outra base; o desconto composto correto é a divisão por 1,21."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-001-04",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-001",
      "topic": "Valor presente e valor futuro",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma organização possui R$ 4.000 para um compromisso daqui a dois anos. A comparação matemática considera capitalização composta de 5% ao ano. Qual é o valor futuro equivalente, sem outros fluxos?",
      "options": [
        "R$ 4.200,00",
        "R$ 4.630,50",
        "R$ 4.410,00",
        "R$ 4.400,00"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Conta apenas o primeiro ano da equivalência.",
        "Incorreta: Aplica um terceiro período à taxa indicada.",
        "Correta: O fator composto é 1,05²=1,1025. Multiplicando 4.000×1,1025, obtemos R$ 4.410 de valor futuro.",
        "Incorreta: Usa juros simples de 10% em vez de capitalização composta."
      ],
      "explanation": "O fator composto é 1,05²=1,1025. Multiplicando 4.000×1,1025, obtemos R$ 4.410 de valor futuro.",
      "concept": "VF=VP×(1+i)^n; VP=VF/(1+i)^n; a taxa i e o prazo n devem ter unidades compatíveis.",
      "trap": "Fator composto de dois anos é 1,1025, não 1,10.",
      "examTip": "Observe a data solicitada e identifique o sentido da conversão. Para data futura, multiplique; para data anterior, divida pelo fator acumulado.",
      "newExample": "R$ 1.000 hoje a 10% por dois períodos resultam em R$ 1.210 futuros, pela capitalização composta.",
      "challenge": "Qual seria o valor futuro de R$ 1.000 a 10% em três períodos compostos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-11-001-04",
    "optionComments": [
      "Incorreta. R$ 4.200 correspondem a apenas um ano de capitalização a 5%, sem incorporar os juros do segundo período.",
      "Incorreta. R$ 4.630,50 correspondem à capitalização por três anos, pois 4.000×1,05³=4.630,50; foram solicitados dois anos.",
      "Correta. O fator composto é 1,05²=1,1025; multiplicando o capital de 4.000 por esse fator, obtêm-se R$ 4.410.",
      "Incorreta. R$ 4.400 resultam de juros simples de 10% sobre o capital inicial, mas a capitalização composta inclui juros sobre juros."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-001-06",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-001",
      "topic": "Valor presente e valor futuro",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Em uma simulação de orçamento, serão reservados hoje valores para dois pagamentos: R$ 1.260 daqui a um ano e R$ 2.205 daqui a dois anos. Adote taxa composta de referência de 5% ao ano. Qual a reserva equivalente hoje?",
      "options": [
        "R$ 3.465",
        "R$ 3.300",
        "R$ 3.200",
        "R$ 3.142,86"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Soma valores nominais de datas diferentes.",
        "Incorreta: Desconta os dois valores por apenas um ano.",
        "Correta: VP=1.260/1,05+2.205/1,05²=1.200+2.000=3.200.",
        "Incorreta: Desconta os dois valores por dois anos."
      ],
      "explanation": "VP=1.260/1,05+2.205/1,05²=1.200+2.000=3.200.",
      "concept": "Fluxos em datas distintas devem ser convertidos à mesma data focal.",
      "trap": "Aplicar um único prazo aos dois pagamentos.",
      "examTip": "Desconte cada parcela individualmente.",
      "newExample": "R$ 220 em um período e R$ 363 em dois, a 10%: VP=200+300=500.",
      "challenge": "VP de R$ 550 no mês 1 e R$ 605 no mês 2, a 10%?",
      "desafioResposta": "R$ 1.000.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-001-06",
    "optionComments": [
      "Incorreta. R$ 3.465 é a soma nominal dos pagamentos futuros, ignorando que ambos devem ser descontados até a data presente.",
      "Incorreta. R$ 3.300 não corresponde ao desconto separado de cada fluxo; os fatores pertinentes são 1,05 e 1,1025, respectivamente.",
      "Correta. O primeiro fluxo tem VP=1.260/1,05=1.200; o segundo tem VP=2.205/1,1025=2.000. A reserva total é 3.200 reais.",
      "Incorreta. R$ 3.142,86 não é a soma dos valores presentes; cada pagamento requer o fator correspondente ao seu próprio prazo."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-001-07",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-001",
      "topic": "Valor presente e valor futuro",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Uma quantia de R$ 2.000 é capitalizada durante um período a 10% e, no período seguinte, a 5%, no regime composto. O valor final é ___ e a taxa acumulada dos dois períodos é ___.",
      "options": [
        "R$ 2.310; 15,5%",
        "R$ 2.300; 15%",
        "R$ 2.200; 10%",
        "R$ 2.315; 15,75%"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 2.000×1,10×1,05=2.310. Taxa acumulada=1,155−1=15,5%.",
        "Incorreta: Soma taxas sem capitalizar a base já aumentada.",
        "Incorreta: Desconsidera o segundo período.",
        "Incorreta: Usa um fator acumulado maior que 1,10×1,05."
      ],
      "explanation": "2.000×1,10×1,05=2.310. Taxa acumulada=1,155−1=15,5%.",
      "concept": "Taxas sucessivas são combinadas pelo produto dos fatores.",
      "trap": "Somar porcentagens com bases diferentes.",
      "examTip": "Use (1+i1)(1+i2)−1.",
      "newExample": "20% e depois 10%: fator 1,32, taxa de 32%.",
      "challenge": "R$ 800 a 5% e depois 20%: VF?",
      "desafioResposta": "R$ 1.008.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-001-07",
    "optionComments": [
      "Correta. Os fatores se multiplicam: 1,10×1,05=1,155. Logo 2.000×1,155=2.310 reais e a taxa acumulada é 15,5%.",
      "Incorreta. Somar diretamente 10% e 5% ignora a capitalização sobre os juros do primeiro período; o fator correto é 1,155.",
      "Incorreta. R$ 2.200 correspondem apenas ao primeiro período, desconsiderando a segunda aplicação de 5% sobre esse montante.",
      "Incorreta. O fator 1,1575 não corresponde ao produto 1,10×1,05; o rendimento acumulado é 15,5%, resultando em R$ 2.310."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT059_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut059(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-059 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-059 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-059 contém IDs órfãos');return result;}
