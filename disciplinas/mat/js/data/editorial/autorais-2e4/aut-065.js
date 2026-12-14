// AUT-065: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-03-003-04",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-003",
      "topic": "Potências de dez e notação científica",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um sistema registra 1,5×10⁵ bytes por minuto durante 4×10² minutos. Qual é o total de bytes em notação científica?",
      "options": [
        "6×10⁷",
        "6×10³",
        "5,5×10⁷",
        "6×10⁶"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 1,5×4=6 e 10⁵×10²=10⁷; total=6×10⁷ bytes.",
        "O expoente deve somar 5+2, não subtrair 5−2.",
        "Os coeficientes devem ser multiplicados, não somados.",
        "6×10⁶ é dez vezes menor que o produto correto."
      ],
      "explanation": "(1,5×10⁵)(4×10²)=(1,5×4)×10^(5+2)=6×10⁷ bytes. A regra utilizada é: Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta.",
      "trap": "Somar coeficientes em vez de multiplicá-los ou subtrair expoentes no produto.",
      "examTip": "Verifique primeiro se o número é muito grande (expoente positivo) ou pequeno, entre zero e um (expoente negativo).",
      "newExample": "(2×10³)(3×10⁴)=6×10⁷. O caso ilustra: Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta.",
      "challenge": "Qual seria o total se o registro fosse 2,5×10⁵ bytes/min por 6×10² min?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-003-04",
    "optionComments": [
      "Correta. Multiplicam-se os coeficientes 1,5×4=6 e somam-se expoentes 5+2=7; o total é 6×10⁷ bytes.",
      "Incorreta. O expoente 3 resultaria de subtrair 2 de 5, regra da divisão de potências, não da multiplicação.",
      "Incorreta. Os coeficientes devem ser multiplicados, não somados: 1,5×4=6, não 5,5.",
      "Incorreta. O expoente correto é 7, pois 10⁵×10²=10⁷; usar 10⁶ reduz o resultado dez vezes."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-003-06",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-003",
      "topic": "Potências de dez e notação científica",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um arquivo digital usa 3,6×10⁷ bytes para relatórios e 8,5×10⁶ bytes para anexos. Após compressão, os relatórios ficam com um quarto do tamanho inicial e os anexos mantêm o tamanho. Qual o tamanho final em notação científica normalizada?",
      "options": [
        "1,75×10⁷ bytes",
        "4,45×10⁷ bytes",
        "1,1125×10⁷ bytes",
        "9,85×10⁶ bytes"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Relatórios: 3,6×10⁷/4=9×10⁶. Total=9×10⁶+8,5×10⁶=17,5×10⁶=1,75×10⁷ bytes.",
        "Incorreta: É o tamanho inicial total, sem compressão.",
        "Incorreta: Divide o total por 4, comprimindo também os anexos.",
        "Incorreta: Confunde 8,5×10⁶ com 0,85×10⁶."
      ],
      "explanation": "Relatórios: 3,6×10⁷/4=9×10⁶. Total=9×10⁶+8,5×10⁶=17,5×10⁶=1,75×10⁷ bytes.",
      "concept": "Para somar potências de dez, iguale os expoentes e normalize o resultado.",
      "trap": "Somar coeficientes de expoentes diferentes ou comprimir a parcela errada.",
      "examTip": "Transforme cada parcela na mesma potência de dez antes de adicionar.",
      "newExample": "2×10⁵+3×10⁴=2,3×10⁵.",
      "challenge": "Some 7,2×10⁶ e 4,8×10⁶ na forma normalizada.",
      "desafioResposta": "12×10⁶=1,2×10⁷.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-03-003-06",
    "optionComments": [
      "Correta. Os relatórios comprimidos ocupam 9×10⁶ bytes; somando 8,5×10⁶, obtêm-se 17,5×10⁶=1,75×10⁷ bytes.",
      "Incorreta. 4,45×10⁷ é o total original sem compressão, pois soma 36 milhões a 8,5 milhões.",
      "Incorreta. 1,1125×10⁷ corresponde a dividir todo o total original por quatro, mas os anexos mantêm o tamanho.",
      "Incorreta. 9,85×10⁶ não é a soma de 9 milhões e 8,5 milhões; os coeficientes, com expoente comum, devem somar 17,5."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-003-07",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-003",
      "topic": "Potências de dez e notação científica",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe cada cálculo à sua forma normalizada.\n1. (6×10⁴)×(3×10⁻⁶)\n2. (8×10⁻²)÷(2×10⁵)\n3. (9×10⁶)+(4×10⁵)\nA. 9,4×10⁶\nB. 1,8×10⁻¹\nC. 4×10⁻⁷\nQual associação?",
      "options": [
        "1–C; 2–B; 3–A",
        "1–B; 2–A; 3–C",
        "1–A; 2–C; 3–B",
        "1–B; 2–C; 3–A"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Troca produto e quociente; seus expoentes são diferentes.",
        "Incorreta: A soma de milhões não pode produzir expoente negativo.",
        "Incorreta: O produto de 10⁴ por 10⁻⁶ não permanece na ordem de milhões.",
        "Correta: 1: 18×10⁻²=1,8×10⁻¹. 2: 4×10^(−2−5)=4×10⁻⁷. 3: 9×10⁶+0,4×10⁶=9,4×10⁶."
      ],
      "explanation": "1: 18×10⁻²=1,8×10⁻¹. 2: 4×10^(−2−5)=4×10⁻⁷. 3: 9×10⁶+0,4×10⁶=9,4×10⁶.",
      "concept": "Produto soma expoentes; quociente subtrai; soma requer igualá-los.",
      "trap": "Aplicar a mesma regra às três operações.",
      "examTip": "Identifique a operação antes de mexer nos expoentes.",
      "newExample": "(2×10³)/(4×10⁵)=0,5×10⁻²=5×10⁻³.",
      "challenge": "Normalize (5×10⁻³)×(4×10²).",
      "desafioResposta": "20×10⁻¹=2×10⁰.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-03-003-07",
    "optionComments": [
      "Incorreta. A terceira associação está correta, mas o produto é 1,8×10⁻¹ (B) e o quociente 4×10⁻⁷ (C).",
      "Incorreta. O produto corresponde a B, porém o quociente é C, e a soma, após ajustar os expoentes, é A.",
      "Incorreta. O quociente está correto, mas o produto é B e a soma é A, não o contrário.",
      "Correta. 1: 18×10⁻²=1,8×10⁻¹ (B); 2: 4×10⁻⁷ (C); 3: 9,4×10⁶ (A)."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-004-02",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-004",
      "topic": "Operações com expressões de potências e raízes",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual o resultado exato de (3²+√64) ÷ (2²+1)?",
      "options": [
        "17/5",
        "5",
        "17/4",
        "4"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: (9+8)/(4+1)=17/5.",
        "O denominador é 5, mas o numerador é 17, não 25.",
        "O denominador inclui +1; por isso deve ser 5, não 4.",
        "O resultado não é inteiro; 17 não é múltiplo de 5."
      ],
      "explanation": "Potências e raízes: 3²=9, √64=8, 2²=4. Assim a divisão é 17/5.",
      "concept": "Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
      "trap": "Ignorar a unidade somada ao denominador ou fazer cálculos antes dos agrupamentos.",
      "examTip": "Antes de marcar a alternativa, substitua todos os valores das potências e raízes e confira sinais, parênteses e divisões.",
      "newExample": "(√25+2²)/(3²−6)=(5+4)/3=3. O caso ilustra: Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
      "challenge": "Calcule (√121−3²)/(2³−6).",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-004-02",
    "optionComments": [
      "Correta. O numerador é 9+8=17 e o denominador 4+1=5; o quociente exato é 17/5.",
      "Incorreta. 5 é apenas o denominador calculado; falta dividir o numerador 17 por esse valor.",
      "Incorreta. 17/4 omite o +1 do denominador, que eleva seu valor de 4 para 5.",
      "Incorreta. 4 é apenas 2², não o resultado da expressão, cujo numerador é 17 e denominador é 5."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-004-03",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-004",
      "topic": "Operações com expressões de potências e raízes",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. 2³×2⁻¹=4. II. √(9+16)=√9+√16. III. (−3)²−3²=0. Quais estão corretas?",
      "options": [
        "Somente II e III.",
        "Somente I e III.",
        "Somente I e II.",
        "I, II e III."
      ],
      "answer": 1,
      "optionComments": [
        "A afirmativa II é falsa: √25=5, mas 3+4=7.",
        "Correta: I=2²=4, II é falsa, III=9−9=0.",
        "II é falsa; III é verdadeira.",
        "Não se pode distribuir raiz sobre soma como proposto em II."
      ],
      "explanation": "I: subtraia expoentes: 2^(3−1)=4. II: 5≠7. III: bases com parênteses: 9−9=0.",
      "concept": "Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
      "trap": "Aplicar propriedades de produtos indevidamente a somas ou esquecer parênteses.",
      "examTip": "Antes de marcar a alternativa, substitua todos os valores das potências e raízes e confira sinais, parênteses e divisões.",
      "newExample": "√(16×9)=√16×√9=12, quando os fatores são não negativos.",
      "challenge": "Que valor assume (−2)³−(−2)²?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-004-03",
    "optionComments": [
      "Incorreta. II é falsa porque √25=5, enquanto √9+√16=7; I e III são verdadeiras.",
      "Correta. I: 2^(3−1)=4; III: (−3)²−3²=9−9=0. II é falsa, pois 5≠7.",
      "Incorreta. I é verdadeira, mas II é falsa porque raiz não se distribui sobre soma; III também é verdadeira.",
      "Incorreta. I e III estão corretas, mas II contradiz os valores numéricos de ambos os lados."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-004-04",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-004",
      "topic": "Operações com expressões de potências e raízes",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Em uma planilha, um indicador é calculado pela expressão [√144+2⁴]÷7. Qual valor deve ser registrado?",
      "options": [
        "2",
        "3",
        "4",
        "8"
      ],
      "answer": 2,
      "optionComments": [
        "2 é metade do valor correto e não resulta de 28÷7.",
        "3 não corresponde ao quociente 28÷7.",
        "Correta: √144=12, 2⁴=16, soma=28 e divisão por 7=4.",
        "8 resultaria de dividir 28 por 3,5, o que não aparece no cálculo."
      ],
      "explanation": "Resolva os termos do colchete: √144+2⁴=12+16=28. Depois calcule 28÷7=4.",
      "concept": "Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
      "trap": "Fazer a divisão antes de concluir a soma dentro dos colchetes.",
      "examTip": "Antes de marcar a alternativa, substitua todos os valores das potências e raízes e confira sinais, parênteses e divisões.",
      "newExample": "[√81+3²]÷6=(9+9)÷6=3. O caso ilustra: Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
      "challenge": "Qual será o indicador se o denominador passar de 7 para 4?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-004-04",
    "optionComments": [
      "Incorreta. 2 não corresponde ao quociente: a raiz é 12 e a potência 16, cuja soma é 28.",
      "Incorreta. 3 não resulta da divisão de 28 por 7; o quociente é inteiro e vale 4.",
      "Correta. √144=12 e 2⁴=16. Somando dentro do colchete, 28; dividindo por 7, obtém-se 4.",
      "Incorreta. 8 duplicaria o quociente correto: o numerador é 28, não 56."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-004-06",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-004",
      "topic": "Operações com expressões de potências e raízes",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere E=(√9+2⁻¹)² e F=∛64+3². Analise:\nI. E=49/4.\nII. F=13.\nIII. E−F=3/4.\nQuais são verdadeiras?",
      "options": [
        "I e III, apenas",
        "II e III, apenas",
        "I e II, apenas",
        "I, II e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é verdadeira, e a diferença é negativa.",
        "Incorreta: I vale: (7/2)²=49/4; III é falsa.",
        "Correta: E=(3+1/2)²=(7/2)²=49/4. F=4+9=13=52/4. A diferença é −3/4.",
        "Incorreta: E−F=49/4−52/4=−3/4."
      ],
      "explanation": "E=(3+1/2)²=(7/2)²=49/4. F=4+9=13=52/4. A diferença é −3/4.",
      "concept": "A raiz e a potência devem ser calculadas antes de combinar seus resultados; a comparação exige preservar sinais.",
      "trap": "Elevar apenas a primeira parcela ao quadrado ou trocar a ordem da diferença.",
      "examTip": "Resolva E e F separadamente e use denominador comum.",
      "newExample": "(√16+1/2)²=81/4.",
      "challenge": "Calcule (√25−2⁻¹)².",
      "desafioResposta": "(9/2)²=81/4.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-03-004-06",
    "optionComments": [
      "Incorreta. I é verdadeira, mas III é falsa: 49/4−13=−3/4. II também é verdadeira.",
      "Incorreta. II é verdadeira, mas III é falsa pelo sinal da diferença; I é verdadeira, pois (7/2)²=49/4.",
      "Correta. E=(3+1/2)²=49/4; F=4+9=13. E−F=−3/4, logo somente I e II.",
      "Incorreta. I e II são verdadeiras, mas III troca o sinal da diferença, pois E é menor que F."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-004-07",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-004",
      "topic": "Operações com expressões de potências e raízes",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Qual a forma exata de (√50+√8)/√2 − 3⁻²?",
      "options": [
        "64/9",
        "62/9",
        "6",
        "16"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Soma 1/9 a 7, em vez de subtrair.",
        "Correta: √50=5√2, √8=2√2. A fração vale 7. Como 3⁻²=1/9, 7−1/9=62/9.",
        "Incorreta: Subtrai 1 em vez de 1/9.",
        "Incorreta: Confunde 3⁻² com −9, produzindo 7−(−9)=16."
      ],
      "explanation": "√50=5√2, √8=2√2. A fração vale 7. Como 3⁻²=1/9, 7−1/9=62/9.",
      "concept": "A simplificação de radicais pode cancelar fatores comuns não nulos.",
      "trap": "Tratar expoente negativo como valor negativo ou cancelar parcelas sem fatorar.",
      "examTip": "Extraia o fator comum do numerador antes de dividir.",
      "newExample": "(√18+√32)/√2=3+4=7.",
      "challenge": "Calcule (√27+√12)/√3−2⁻².",
      "desafioResposta": "5−1/4=19/4.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-03-004-07",
    "optionComments": [
      "Incorreta. 64/9 equivale a 7+1/9, porém a expressão exige subtrair 3⁻²=1/9.",
      "Correta. √50=5√2 e √8=2√2, então o quociente vale 7; subtraindo 1/9, obtém-se 62/9.",
      "Incorreta. 6 corresponderia a subtrair 1 de 7; a potência de expoente −2 vale 1/9, não 1.",
      "Incorreta. 16 não corresponde à simplificação dos radicais: o numerador é 7√2, que dividido por √2 resulta 7 antes da subtração."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-005-02",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-005",
      "topic": "Ordens de grandeza e estimativas numéricas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual dos números apresenta o maior valor?",
      "options": [
        "9,1×10⁵",
        "1,2×10⁶",
        "8,5×10⁵",
        "3,0×10⁴"
      ],
      "answer": 1,
      "optionComments": [
        "Corresponde a 910.000, menos que 1.200.000.",
        "Correta: 1,2×10⁶=1.200.000, maior que os demais.",
        "Corresponde a 850.000, menos que 1.200.000.",
        "Corresponde a 30.000, muito abaixo de um milhão."
      ],
      "explanation": "Normalize: 9,1×10⁵=0,91×10⁶; 8,5×10⁵=0,85×10⁶; 3×10⁴=0,03×10⁶; maior=1,2×10⁶.",
      "concept": "Uma estimativa usa arredondamentos controlados e limites conhecidos. Em notação científica, o expoente organiza comparações de escala.",
      "trap": "Considerar 9,1 o maior sem observar a potência de dez.",
      "examTip": "Atenção à expressão “aproximadamente”: use arredondamento e compare resultados, mas se a banca pedir valor exato, calcule o valor exato.",
      "newExample": "3,2×10⁵ > 9,7×10⁴. O caso ilustra: Uma estimativa usa arredondamentos controlados e limites conhecidos. Em notação científica, o expoente organiza comparações de escala.",
      "challenge": "Ordene 7,5×10⁴, 1,1×10⁵ e 8,0×10³.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-005-02",
    "optionComments": [
      "Incorreta. 9,1×10⁵=910000, inferior a 1200000, apesar do coeficiente 9,1 ser maior.",
      "Correta. 1,2×10⁶=1200000; os demais valores são 910000, 850000 e 30000, todos menores.",
      "Incorreta. 8,5×10⁵=850000, menor que 910000 e que 1200000.",
      "Incorreta. 3,0×10⁴=30000; o expoente menor reduz a ordem de grandeza e torna o valor o menor do conjunto."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-005-04",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-005",
      "topic": "Ordens de grandeza e estimativas numéricas",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. 0,008=8×10⁻³. II. 3,2×10⁷<9×10⁶. III. √50 está entre 7 e 8. A sequência é:",
      "options": [
        "V, F, V",
        "V, V, F",
        "F, F, V",
        "F, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I=0,008; II é falsa pois 32 milhões>9 milhões; III vale pois 49<50<64.",
        "II é falsa: o expoente maior prevalece nesta comparação.",
        "I é verdadeira, então a terceira opção não serve.",
        "I é verdadeira e II falsa, ao contrário da sequência dada."
      ],
      "explanation": "I: 8×0,001=0,008. II: 3,2×10⁷=32.000.000>9.000.000. III: 7²=49<50<64=8².",
      "concept": "Uma estimativa usa arredondamentos controlados e limites conhecidos. Em notação científica, o expoente organiza comparações de escala.",
      "trap": "Trocar o sentido da desigualdade por causa dos coeficientes ou não verificar os quadrados dos limites.",
      "examTip": "Atenção à expressão “aproximadamente”: use arredondamento e compare resultados, mas se a banca pedir valor exato, calcule o valor exato.",
      "newExample": "Como 100<110<121, temos 10<√110<11.",
      "challenge": "Entre quais inteiros está √130?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-005-04",
    "optionComments": [
      "Correta. I é verdadeira: 8×0,001=0,008; II é falsa pois 32 milhões superam 9 milhões; III é verdadeira, pois 49<50<64.",
      "Incorreta. I é verdadeira, mas II é falsa pela comparação das ordens de grandeza, e III é verdadeira pela comparação de quadrados.",
      "Incorreta. II é falsa e III verdadeira, mas I também é verdadeira: três casas decimais correspondem ao expoente −3.",
      "Incorreta. III é verdadeira, porém I também é verdadeira e II falsa, porque 3,2×10⁷ é maior que 9×10⁶."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-005-06",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-005",
      "topic": "Ordens de grandeza e estimativas numéricas",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "O setor prevê digitalizar entre 1,9×10³ e 2,1×10³ páginas por dia, durante 48 a 52 dias, inclusive. Cada página ocupa 4×10⁴ bytes. Sem compressão, qual intervalo contém necessariamente o volume total, seja qual for a combinação dos limites?",
      "options": [
        "3,8×10⁹ a 4,2×10⁹ bytes",
        "3,84×10⁹ a 4,16×10⁹ bytes",
        "3,6×10⁹ a 4,4×10⁹ bytes",
        "3,6×10⁸ a 4,4×10⁸ bytes"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Usa exatamente 50 dias, ignorando a variação da duração.",
        "Incorreta: Usa exatamente 2.000 páginas/dia, ignorando a outra variação.",
        "Correta: Mínimo=1900×48×40000=3,648×10⁹; máximo=2100×52×40000=4,368×10⁹. Ambos ficam dentro de [3,6×10⁹;4,4×10⁹].",
        "Incorreta: Erra a ordem de grandeza por fator 10."
      ],
      "explanation": "Mínimo=1900×48×40000=3,648×10⁹; máximo=2100×52×40000=4,368×10⁹. Ambos ficam dentro de [3,6×10⁹;4,4×10⁹].",
      "concept": "Para produtos de grandezas positivas, extremos ocorrem nos extremos simultâneos.",
      "trap": "Usar um valor central em uma das variáveis e perder a garantia.",
      "examTip": "Para um limite seguro, use mínimo×mínimo e máximo×máximo.",
      "newExample": "Se 10–12 caixas têm 20–25 itens, total entre 200 e 300.",
      "challenge": "Com 90–110 páginas e 20–30 kB por página, calcule os extremos.",
      "desafioResposta": "1.800 kB e 3.300 kB.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-03-005-06",
    "optionComments": [
      "Incorreta. O mínimo 3,648×10⁹ é inferior a 3,8×10⁹ e o máximo 4,368×10⁹ é superior a 4,2×10⁹; o intervalo não cobre todos os casos.",
      "Incorreta. Os extremos 3,648×10⁹ e 4,368×10⁹ ultrapassam os limites propostos de 3,84×10⁹ e 4,16×10⁹.",
      "Correta. Como todos os fatores são positivos, os extremos são 1900×48×40000=3,648×10⁹ e 2100×52×40000=4,368×10⁹; ambos ficam no intervalo indicado.",
      "Incorreta. O intervalo tem ordem de grandeza 10⁸, enquanto até o menor volume é superior a 3,6×10⁹ bytes."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-001-02",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-001",
      "topic": "Tabelas de frequências e totais",
      "type": "vfseq",
      "difficulty": "media",
      "stem": "Uma tabela registra A=8, B=12, C=20 ocorrências, nessa ordem. I. Total=40. II. B representa 30% do total. III. A frequência acumulada até a categoria B é 30. Qual sequência V/F?",
      "options": [
        "V, F, V",
        "V, V, V",
        "V, V, F",
        "F, V, F"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é verdadeira porque 12/40=0,30.",
        "Incorreta: III é falsa: acumulada até B é apenas A+B=20.",
        "Correta: Total=8+12+20=40; B=12/40=30%; acumulada até B=8+12=20, não 30.",
        "Incorreta: I é verdadeira: os três valores somam 40."
      ],
      "explanation": "Total=8+12+20=40; B=12/40=30%; acumulada até B=8+12=20, não 30.",
      "trap": "Confundir frequência acumulada com total geral ou soma incluindo categorias posteriores.",
      "newExample": "Uma tabela de 3, 7 e 10 ocorrências tem acumuladas 3, 10, 20.",
      "challenge": "Se a ordem mudar para C, A, B, qual a frequência acumulada até A?",
      "concept": "Frequência absoluta é contagem; relativa é contagem/total; acumulada soma classes anteriores.",
      "examTip": "Confira se os valores representam pessoas, ocorrências ou percentuais; o denominador da frequência relativa é sempre o total pertinente.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-22-001-02",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II também: 12/40=30%; III é falsa, pois a frequência acumulada até B é 8+12=20.",
      "Incorreta. I e II são verdadeiras, mas III confunde frequência acumulada absoluta com outro valor; a soma até B é 20.",
      "Correta. Total=40, frequência relativa de B=12/40=30% e acumulada até B=20, não 30. Logo V,V,F.",
      "Incorreta. II é verdadeira e III falsa, mas I também é verdadeira: 8+12+20=40."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-001-04",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-001",
      "topic": "Tabelas de frequências e totais",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Em uma tabela de 40 registros, A=12, B=18 e C=10. Qual é a diferença, em pontos percentuais, entre as frequências relativas de B e C?",
      "options": [
        "8 pontos percentuais",
        "15 pontos percentuais",
        "20 pontos percentuais",
        "45 pontos percentuais"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 8 é a diferença entre contagens absolutas, não percentuais.",
        "Incorreta: 15 não corresponde a (18−10)/40×100.",
        "Correta: B=18/40=45%; C=10/40=25%; diferença=45−25=20 pontos percentuais.",
        "Incorreta: 45% é a frequência de B, não a diferença entre B e C."
      ],
      "explanation": "B=18/40=45%; C=10/40=25%; diferença=45−25=20 pontos percentuais.",
      "trap": "Responder diferença de contagens como se fossem pontos percentuais.",
      "newExample": "Se X tem 50% e Y tem 30%, a diferença é 20 pontos percentuais.",
      "challenge": "Que percentual dos 40 registros corresponde a A?",
      "concept": "Frequência absoluta é contagem; relativa é contagem/total; acumulada soma classes anteriores.",
      "examTip": "Confira se os valores representam pessoas, ocorrências ou percentuais; o denominador da frequência relativa é sempre o total pertinente.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-22-001-04",
    "optionComments": [
      "Incorreta. 8 é a diferença absoluta de registros, 18−10; em pontos percentuais, divide-se essa diferença pelo total 40 e multiplica-se por 100.",
      "Incorreta. 15 pontos percentuais não correspondem às frequências de 45% e 25%; a diferença entre elas é 20.",
      "Correta. B representa 45% e C 25%, portanto a diferença é 20 pontos percentuais, não uma variação percentual relativa.",
      "Incorreta. 45% é a frequência relativa de B isoladamente; falta descontar os 25% de C."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-001-07",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-001",
      "topic": "Tabelas de frequências e totais",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Um setor registrou tempos de atendimento em uma tabela acumulada: até 2 min, 40; até 4 min, 104; até 6 min, 144; até 8 min, 160 (todos os registros). O intervalo acima de 2 e até 6 min contém ___ atendimentos, equivalentes a ___ do total.",
      "options": [
        "144; 90%",
        "104; 65%",
        "64; 40%",
        "104; 72,22%"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 144 inclui também os 40 atendimentos de até 2 min.",
        "Correta: 144 − 40 = 104; 104/160 = 65%.",
        "Incorreta: 64 corresponde apenas à faixa acima de 2 e até 4 min.",
        "Incorreta: A contagem é correta, mas 104/144 usa um subtotal indevido."
      ],
      "explanation": "F(6) − F(2) = 144 − 40 = 104. O total é F(8) = 160. Portanto 104/160 = 0,65.",
      "concept": "Frequências acumuladas incluem todas as classes anteriores; diferenças entre acumuladas isolam faixas.",
      "trap": "Somar acumuladas ou considerar a acumulada até o limite superior como total geral.",
      "examTip": "Escreva a faixa como diferença de duas acumuladas.",
      "newExample": "Se F(5)=18 e F(10)=50, então 32 observações estão acima de 5 e até 10.",
      "challenge": "Com F(3)=12, F(7)=42 e total=60, qual a participação da faixa (3,7]?",
      "desafioResposta": "(42−12)/60 = 50%.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G01"
    },
    "id": "Q-MAT-22-001-07",
    "optionComments": [
      "Incorreta. 144 é a frequência acumulada até seis minutos e inclui os 40 atendimentos de até dois minutos, que devem ser excluídos.",
      "Correta. A frequência do intervalo é 144−40=104; dividida pelo total 160, equivale a 65%.",
      "Incorreta. 64=104−40 corresponde apenas ao intervalo acima de dois e até quatro minutos; falta incluir a classe seguinte.",
      "Incorreta. 104 é a frequência correta, mas 72,22% resulta de dividir por 144, que não é o total da base. O denominador correto é 160."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-001-08",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-001",
      "topic": "Tabelas de frequências e totais",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma auditoria encontrou 36 protocolos classificados como urgentes. Foram excluídos 10 registros duplicados, dos quais 6 eram urgentes. Após a limpeza, os urgentes representam 40% da base. Quantos registros havia antes da limpeza?",
      "options": [
        "75",
        "90",
        "85",
        "100"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 75 é o total depois da limpeza.",
        "Incorreta: Divide os 36 urgentes iniciais por 40%, embora a taxa se refira à base limpa.",
        "Correta: Restam 30 urgentes; 30/0,40=75, e 75+10=85.",
        "Incorreta: Usa os 36 iniciais no numerador e adiciona 10 ao resultado."
      ],
      "explanation": "Dos 36 urgentes, restam 30. Seja N o total original: 30/(N−10)=0,40. Logo N−10=75 e N=85.",
      "concept": "Quando registros são excluídos, tanto o numerador quanto o denominador precisam ser atualizados.",
      "trap": "Aplicar uma taxa posterior a uma contagem anterior.",
      "examTip": "Monte uma pequena coluna “antes/depois” com contagens e totais.",
      "newExample": "Em uma lista com 24 válidos, eliminam-se 4 válidos e 8 registros ao todo. Se restam 50% válidos, o total inicial era 20/0,50+8=48.",
      "challenge": "Restam 18 habilitados após remover 2 habilitados e 5 registros no total. A taxa final é 60%. Qual era o total inicial?",
      "desafioResposta": "18/0,60 + 5 = 35.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G01"
    },
    "id": "Q-MAT-22-001-08",
    "optionComments": [
      "Incorreta. 75 é o total após limpeza, pois 30/0,4=75; faltam os dez registros removidos para reconstruir o original.",
      "Incorreta. 90 resultaria de usar os 36 urgentes anteriores à limpeza como numerador da frequência posterior, ignorando seis duplicatas urgentes.",
      "Correta. Restam 36−6=30 urgentes. Se N é o total inicial, 30/(N−10)=0,4, então N−10=75 e N=85.",
      "Incorreta. 100 não é compatível com a proporção: se o total original fosse 100, a base limpa teria 90 e 30/90 seria cerca de 33,33%, não 40%."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT065_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut065(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-065 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-065 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-065 contém IDs órfãos');return result;}
