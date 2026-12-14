// AUT-074: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-RAC-11-003-02",
      "moduleId": "RAC-11",
      "subtopicId": "RAC-11-003",
      "topic": "Problemas de proporções e repartições",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Uma verba de 180 unidades será repartida diretamente na razão 1:2:3. A segunda parcela corresponde a ____ unidades.",
      "options": [
        "30",
        "45",
        "60",
        "90"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 30 corresponde à primeira parcela, de peso 1.",
        "Incorreta: 45 resulta de dividir o total por 4, não pela soma 6 dos pesos.",
        "Correta: Há seis pesos unitários, cada um valendo 180/6=30. A segunda parcela tem dois pesos: 60.",
        "Incorreta: 90 corresponde à terceira parcela, de peso 3."
      ],
      "explanation": "Há seis pesos unitários, cada um valendo 180/6=30. A segunda parcela tem dois pesos: 60.",
      "trap": "Esquecer que a soma dos pesos é 1+2+3=6.",
      "newExample": "Divida 45 pontos na razão 2:3: são 18 e 27 pontos.",
      "challenge": "Reparta 60 na razão 1:4.",
      "concept": "Na repartição direta, cada cota tem a mesma razão para seu peso; na inversa, os pesos são recíprocos das grandezas dadas.",
      "examTip": "Escreva a soma dos pesos antes de calcular. Para proporcionalidade inversa, inverta primeiro os números.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-11-003-02",
    "optionComments": [
      "Incorreta. 30 representa um dos seis pesos da divisão: 180/(1+2+3)=30. É a primeira parcela, enquanto a segunda exige dois pesos.",
      "Incorreta. 45 equivale a um quarto do total, mas os pesos somam 6, não 4. A segunda parcela deve representar 2/6 do total.",
      "Correta. A soma dos pesos é 1+2+3=6. Cada peso vale 180/6=30 unidades; a segunda parcela é 2×30=60. As três parcelas 30, 60 e 90 somam 180.",
      "Incorreta. 90 corresponde a 3/6 do total, portanto à terceira parcela. A segunda corresponde a 2/6, ou 60."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-11-003-03",
      "moduleId": "RAC-11",
      "subtopicId": "RAC-11-003",
      "topic": "Problemas de proporções e repartições",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma gratificação de 240 unidades deve ser repartida de modo inversamente proporcional aos tempos de 2, 3 e 6 horas de três equipes. Qual é a maior parcela?",
      "options": [
        "40",
        "80",
        "100",
        "120"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: 40 é a parcela da equipe que levou 6 horas.",
        "Incorreta: 80 é a parcela da equipe que levou 3 horas.",
        "Incorreta: 100 não corresponde a nenhum dos pesos inversos.",
        "Correta: Os pesos inversos são 1/2:1/3:1/6 = 3:2:1. São seis pesos, de modo que a maior parcela é 240×3/6=120."
      ],
      "explanation": "Os pesos inversos são 1/2:1/3:1/6 = 3:2:1. São seis pesos, de modo que a maior parcela é 240×3/6=120.",
      "trap": "Dividir diretamente pelos tempos em uma questão de proporcionalidade inversa.",
      "newExample": "Duas equipes recebem R$ 600 na razão 1:2, totalizando R$ 200 e R$ 400.",
      "challenge": "Se A:B=3:2 e A+B=50, qual é A?",
      "concept": "Na repartição direta, cada cota tem a mesma razão para seu peso; na inversa, os pesos são recíprocos das grandezas dadas.",
      "examTip": "Escreva a soma dos pesos antes de calcular. Para proporcionalidade inversa, inverta primeiro os números.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-11-003-03",
    "optionComments": [
      "Incorreta. A equipe de seis horas tem peso inverso 1/6, equivalente a um dos seis pesos inteiros. Recebe 40 unidades, a menor parcela.",
      "Incorreta. 80 corresponde ao peso 2 da equipe de três horas. A equipe de duas horas tem peso 3 e recebe a maior parcela.",
      "Incorreta. 100 não preserva a proporcionalidade inversa: se a equipe de duas horas recebesse 100, o produto parcela×tempo seria 200, o que exigiria parcelas 200/3 e 200/6, cuja soma com 100 seria 200, não 240.",
      "Correta. Multiplicando os pesos inversos 1/2, 1/3, 1/6 por 6, obtém-se 3:2:1. A equipe mais rápida recebe 240×3/6=120; as demais recebem 80 e 40. Os produtos parcela×tempo são todos 240."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-11-004-02",
      "moduleId": "RAC-11",
      "subtopicId": "RAC-11-004",
      "topic": "Raciocínio reverso e operações inversas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Ao triplicar um número natural e somar 7, obtém-se 34. Qual é esse número?",
      "options": [
        "7",
        "8",
        "9",
        "11"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 3×7+7=28, não 34.",
        "Incorreta: 3×8+7=31, não 34.",
        "Correta: Desfaça a última operação: 34−7=27. Depois divida por 3: 27/3=9.",
        "Incorreta: 3×11+7=40, não 34."
      ],
      "explanation": "Desfaça a última operação: 34−7=27. Depois divida por 3: 27/3=9.",
      "trap": "Dividir 34 por 3 antes de subtrair 7.",
      "newExample": "Pensei em 7, multipliquei por 3 e somei 2, obtendo 23; para voltar, faça (23−2)/3=7.",
      "challenge": "Um número aumentado em 11 tornou-se 36: qual era ele?",
      "concept": "Raciocínio reverso recupera o valor inicial desfazendo a última operação primeiro.",
      "examTip": "Use uma seta de ida e outra de volta. Parênteses e ordem das etapas são decisivos.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-11-004-02",
    "optionComments": [
      "Incorreta. Substituir 7 em 3x+7 produz 21+7=28. A diferença para 34 é 6, portanto esse candidato não satisfaz a equação.",
      "Incorreta. Substituindo 8, resulta 24+7=31, três unidades abaixo de 34. O termo somado deve ser desfeito antes da divisão.",
      "Correta. A sentença se traduz por 3x+7=34. Subtrair 7 de ambos os membros dá 3x=27; dividir por 3 dá x=9. A conferência 27+7=34 valida a solução.",
      "Incorreta. Com 11, o triplo é 33 e a soma com 7 é 40, seis unidades acima do resultado exigido."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-11-004-03",
      "moduleId": "RAC-11",
      "subtopicId": "RAC-11-004",
      "topic": "Raciocínio reverso e operações inversas",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Um número x foi aumentado em 5, multiplicado por 4 e reduzido em 8, resultando em 60. Julgue: I. x=12. II. A sequência inversa é somar 8, dividir por 4 e subtrair 5. III. Multiplicar x por 4 antes de somar 5 produziria o mesmo resultado.",
      "options": [
        "V, V, F",
        "V, F, V",
        "F, V, F",
        "V, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A expressão é 4(x+5)−8=60; logo x=12. A inversão proposta em II está correta; a ordem em III troca 4x+20 por 4x+5.",
        "Incorreta: A ordem inversa da II está correta e a III é falsa.",
        "Incorreta: x=12, portanto a I é verdadeira.",
        "Incorreta: A distributividade mostra que 4(x+5) é diferente de 4x+5."
      ],
      "explanation": "A expressão é 4(x+5)−8=60; logo x=12. A inversão proposta em II está correta; a ordem em III troca 4x+20 por 4x+5.",
      "trap": "Achar que adição e multiplicação podem trocar livremente de ordem.",
      "newExample": "O dobro de um número mais 5 resulta 19; operação inversa dá (19−5)/2=7.",
      "challenge": "Uma operação faz x→4x−3; como recuperar x a partir da saída y?",
      "concept": "Raciocínio reverso recupera o valor inicial desfazendo a última operação primeiro.",
      "examTip": "Use uma seta de ida e outra de volta. Parênteses e ordem das etapas são decisivos.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-11-004-03",
    "optionComments": [
      "Correta. I: 4(x+5)−8=60 implica x+5=17 e x=12. II: desfazer as operações em ordem inversa dá (60+8)/4−5=12. III: 4(x+5)=4x+20 não é 4x+5; logo V,V,F.",
      "Incorreta. II é verdadeira: a última subtração é desfeita primeiro por uma adição; depois vêm a divisão por 4 e a subtração de 5. III é falsa porque mudar a ordem altera o termo constante.",
      "Incorreta. I é verdadeira: 4(12+5)−8=68−8=60. Logo não se pode iniciar a sequência com F; II é verdadeira e III falsa.",
      "Incorreta. III é falsa: para x=12, multiplicar antes de somar 5 e depois retirar 8 gera 48+5−8=45, e não 60. As operações não são intercambiáveis."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-11-004-04",
      "moduleId": "RAC-11",
      "subtopicId": "RAC-11-004",
      "topic": "Raciocínio reverso e operações inversas",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma pessoa pensou em um número, subtraiu 3, dividiu o resultado por 2 e adicionou 7. O resultado final foi 16. Qual era o número inicial?",
      "options": [
        "19",
        "21",
        "23",
        "25"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: (19−3)/2+7=15, não 16.",
        "Correta: Parta de 16: subtraia 7, multiplique por 2 e some 3. Assim (16−7)×2+3=21.",
        "Incorreta: (23−3)/2+7=17, não 16.",
        "Incorreta: (25−3)/2+7=18, não 16."
      ],
      "explanation": "Parta de 16: subtraia 7, multiplique por 2 e some 3. Assim (16−7)×2+3=21.",
      "trap": "Reverter as operações na mesma ordem da ida, em vez da ordem contrária.",
      "newExample": "Se n foi reduzido de 8 e o resultado foi 12, então n=20.",
      "challenge": "Por que inverter a ordem das operações pode dar resultado incorreto?",
      "concept": "Raciocínio reverso recupera o valor inicial desfazendo a última operação primeiro.",
      "examTip": "Use uma seta de ida e outra de volta. Parênteses e ordem das etapas são decisivos.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-11-004-04",
    "optionComments": [
      "Incorreta. Com x=19, subtrair 3 dá 16, dividir por 2 dá 8 e somar 7 dá 15, não 16.",
      "Correta. O modelo é (x−3)/2+7=16. Desfazendo as operações, 16−7=9, 9×2=18 e 18+3=21. Substituição: (21−3)/2+7=16.",
      "Incorreta. Com x=23, resulta (23−3)/2+7=10+7=17, uma unidade acima do valor informado.",
      "Incorreta. Com x=25, o resultado seria (25−3)/2+7=11+7=18. Essa sequência não recupera 16."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-11-005-02",
      "moduleId": "RAC-11",
      "subtopicId": "RAC-11-005",
      "topic": "Estratégias de casos e eliminação de alternativas",
      "type": "afirmacoes",
      "difficulty": "media",
      "stem": "Considere um número inteiro par n com 2≤n≤5. Analise: I. n=2 é possível. II. n=4 é possível. III. n=5 é possível.",
      "options": [
        "Somente I",
        "Somente I e II",
        "Somente II e III",
        "I, II e III"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: O valor 4 também satisfaz as condições, então II é verdadeira.",
        "Correta: Os inteiros pares no intervalo fechado [2,5] são 2 e 4. O número 5 não é par.",
        "Incorreta: I também é verdadeira e III é falsa.",
        "Incorreta: III não é possível, pois 5 é ímpar."
      ],
      "explanation": "Os inteiros pares no intervalo fechado [2,5] são 2 e 4. O número 5 não é par.",
      "trap": "Confundir estar no intervalo com satisfazer também a condição de paridade.",
      "newExample": "Se quatro alternativas dão valores 7,8,9,10 e a condição exige número par maior que 8, só 10 serve.",
      "challenge": "Para alternativas 5,6,7,8 e condição “par e maior que 6”, qual sobra?",
      "concept": "A busca exaustiva examina casos possíveis sem omissões nem repetições; a eliminação descarta candidatos incompatíveis com uma condição.",
      "examTip": "Organize casos com uma tabela de pistas. Se houver duas soluções, confira se a pergunta admite conclusão parcial.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-11-005-02",
    "optionComments": [
      "Incorreta. II também é verdadeira: 4 pertence ao intervalo fechado de 2 a 5 e é divisível por 2, assim como 2.",
      "Correta. O intervalo fechado admite os inteiros 2, 3, 4 e 5; a condição de paridade seleciona apenas 2 e 4. I e II são verdadeiras e III é falsa.",
      "Incorreta. I é verdadeira porque o extremo inferior 2 está incluído e é par. III é falsa porque 5, embora esteja no intervalo, é ímpar.",
      "Incorreta. A inclusão do extremo 5 não elimina a exigência de paridade: 5 deixa resto 1 na divisão por 2. Logo III invalida o conjunto."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-11-005-04",
      "moduleId": "RAC-11",
      "subtopicId": "RAC-11-005",
      "topic": "Estratégias de casos e eliminação de alternativas",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Dois inteiros positivos x e y somam 20. Sabe-se que x>y, x é múltiplo de 3, 4<x<15 e y é par. Qual é a dupla possível?",
      "options": [
        "x=9, y=11",
        "x=12, y=8",
        "x=6, y=14",
        "x=15, y=5"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Embora a soma seja 20, x=9 não é maior que y=11.",
        "Correta: De x+y=20 e x>y vem x>10. Entre 11 e 14, o único múltiplo de 3 é 12; y=8 é par. Todas as pistas valem.",
        "Incorreta: x=6 não é maior que y=14.",
        "Incorreta: x=15 viola o limite estrito x<15, além de y ser ímpar."
      ],
      "explanation": "De x+y=20 e x>y vem x>10. Entre 11 e 14, o único múltiplo de 3 é 12; y=8 é par. Todas as pistas valem.",
      "trap": "Considerar uma opção válida por satisfazer só soma e divisibilidade.",
      "newExample": "Se três hipóteses geram resultados 12,15,18 e a resposta precisa ser múltipla de 6, permanecem 12 e 18: falta uma pista.",
      "challenge": "Quando a eliminação deixa duas respostas, o que é necessário fazer?",
      "concept": "A busca exaustiva examina casos possíveis sem omissões nem repetições; a eliminação descarta candidatos incompatíveis com uma condição.",
      "examTip": "Organize casos com uma tabela de pistas. Se houver duas soluções, confira se a pergunta admite conclusão parcial.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-11-005-04",
    "optionComments": [
      "Incorreta. 9+11=20 e 9 é múltiplo de 3, mas 9 não é maior que 11 e y=11 não é par. Duas restrições são violadas.",
      "Correta. Como y=20−x e x>y, tem-se 2x>20, isto é, x>10. Entre 11 e 14, apenas 12 é múltiplo de 3. Então y=8, par, e todas as condições se verificam.",
      "Incorreta. 6+14=20, 6 é múltiplo de 3 e 14 é par, mas x=6 é menor que y=14. A condição de ordem elimina a dupla.",
      "Incorreta. 15 é múltiplo de 3 e maior que 5, porém viola x<15, pois a desigualdade é estrita. Além disso, y=5 é ímpar."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-13-001-02",
      "moduleId": "MAT-13",
      "subtopicId": "MAT-13-001",
      "topic": "Princípio da igualdade e operações equivalentes",
      "type": "classica",
      "difficulty": "media",
      "stem": "Em 5x−7=18, qual é o valor de x?",
      "options": [
        "3",
        "5",
        "11/5",
        "25"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 3 surge ao dividir 18 por 6 sem considerar o termo independente.",
        "Correta: Somando 7 aos dois lados: 5x=25. Dividindo por 5, obtemos x=5 e verificamos 25−7=18.",
        "Incorreta: 11/5 surge da subtração errada 18−7.",
        "Incorreta: 25 é o valor de 5x, não de x."
      ],
      "explanation": "Somando 7 aos dois lados: 5x=25. Dividindo por 5, obtemos x=5 e verificamos 25−7=18.",
      "concept": "Equações equivalentes possuem as mesmas soluções; adicionar ou subtrair uma expressão igual nos dois lados conserva a igualdade; multiplicar ou dividir por constante não nula também.",
      "trap": "Confundir o valor de 5x com o valor de x.",
      "examTip": "Escreva uma transformação por linha, mantendo a igualdade e evitando mudança indevida de sinal.",
      "newExample": "Para 3x+4=16, x=4 após subtrair 4 e dividir por 3.",
      "challenge": "Encontre x em 7x+2=44 e confira substituindo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-13-001-02",
    "optionComments": [
      "Incorreta. Para x=3, o membro esquerdo é 15−7=8, não 18. O isolamento de x exige primeiro somar 7 aos dois membros.",
      "Correta. Somar 7 em ambos os membros conserva a igualdade: 5x=25. Dividir ambos por 5, não nulo, dá x=5. A substituição 5×5−7=18 confirma.",
      "Incorreta. 11/5 vem de usar 18−7 no lugar de 18+7. Na equação original, 5×(11/5)−7=4, não 18.",
      "Incorreta. 25 é o valor de 5x após somar 7, não o de x. Se x fosse 25, o membro esquerdo seria 125−7=118."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-13-001-04",
      "moduleId": "MAT-13",
      "subtopicId": "MAT-13-001",
      "topic": "Princípio da igualdade e operações equivalentes",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um candidato parte de x−4=9 e multiplica os dois membros por um mesmo número a, obtendo ax−4a=9a. Para que essa transformação seja reversível, qual condição é necessária?",
      "options": [
        "a=0",
        "a≠0",
        "a>1",
        "a<0"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: a=0 elimina a informação sobre x.",
        "Correta: Se a é não nulo, dividir depois por a recupera a equação original. Se a=0, a igualdade se reduz a 0=0 e deixa de determinar x.",
        "Incorreta: a>1 é uma restrição desnecessária: a=1 ou a=−1 também servem.",
        "Incorreta: a<0 não é obrigatório; qualquer a não nulo serve."
      ],
      "explanation": "Se a é não nulo, dividir depois por a recupera a equação original. Se a=0, a igualdade se reduz a 0=0 e deixa de determinar x.",
      "concept": "Equações equivalentes possuem as mesmas soluções; adicionar ou subtrair uma expressão igual nos dois lados conserva a igualdade; multiplicar ou dividir por constante não nula também.",
      "trap": "Assumir que o multiplicador deve ser positivo, como ocorre em algumas transformações de inequações.",
      "examTip": "Escreva uma transformação por linha, mantendo a igualdade e evitando mudança indevida de sinal.",
      "newExample": "Com a=−3, a equação −3x+12=−27 é equivalente a x−4=9.",
      "challenge": "Dê um exemplo em que multiplicar por zero introduza soluções falsas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-13-001-04",
    "optionComments": [
      "Incorreta. Multiplicar por zero transforma a equação em 0=0, satisfeita por qualquer x. Perde-se a informação original de que x=13.",
      "Correta. Se a≠0, pode-se dividir ambos os membros de ax−4a=9a pelo mesmo a e recuperar x−4=9. Se a=0, a transformação não é reversível.",
      "Incorreta. a>1 é suficiente, mas não necessário: a=1, a=1/2 e a=−1 também permitem divisão e recuperação da equação original.",
      "Incorreta. Um multiplicador negativo não nulo permite reversão, mas multiplicadores positivos também. A condição necessária é somente a≠0."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-13-002-02",
      "moduleId": "MAT-13",
      "subtopicId": "MAT-13-002",
      "topic": "Equações lineares e resolução passo a passo",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Ao resolver 3(x−2)+4=2x+7, obtemos 3x−2=2x+7 e, portanto, x=____. Assinale o valor correto.",
      "options": [
        "5",
        "7",
        "9",
        "11"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 5 é resultado de mover constantes com sinal incorreto.",
        "Incorreta: 7 omite a constante −2 no lado esquerdo.",
        "Correta: Da igualdade 3x−2=2x+7, subtraia 2x e some 2: x=9.",
        "Incorreta: 11 aparece ao somar 2 duas vezes na etapa final."
      ],
      "explanation": "Da igualdade 3x−2=2x+7, subtraia 2x e some 2: x=9. A regra utilizada é: Equação de primeiro grau reduz-se a ax+b=cx+d; se a≠c, x=(d−b)/(a−c). Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "Equação de primeiro grau reduz-se a ax+b=cx+d; se a≠c, x=(d−b)/(a−c).",
      "trap": "Esquecer que 3(x−2) é 3x−6, não 3x−2.",
      "examTip": "Atenção ao sinal negativo antes dos parênteses e à diferença entre eliminar denominadores e cancelamentos indevidos.",
      "newExample": "Em 4(x−1)+3=3x+5, temos 4x−1=3x+5 e x=6.",
      "challenge": "Resolva 5(x−1)+2=3x+11.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-13-002-02",
    "optionComments": [
      "Incorreta. x=5 produz 3(5−2)+4=13, enquanto 2×5+7=17. A diferença mostra que o candidato não satisfaz a igualdade.",
      "Incorreta. x=7 dá 3(7−2)+4=19 e 2×7+7=21. Ignorar o −2 resultante da distribuição deixa a equação desequilibrada.",
      "Correta. Distribuindo 3, obtém-se 3x−6+4=3x−2. Subtrair 2x dos dois membros e somar 2 dá x=9. A conferência fornece 25 em ambos.",
      "Incorreta. x=11 dá 3(11−2)+4=31 e 2×11+7=29. Somar a constante de maneira duplicada altera a solução."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-13-003-03",
      "moduleId": "MAT-13",
      "subtopicId": "MAT-13-003",
      "topic": "Problemas de idades, preços e quantidades",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe as descrições às expressões: 1. O triplo da soma de x com 2; 2. A soma do triplo de x com 2; 3. A metade da diferença entre x e 2. A) 3x+2; B) (x−2)/2; C) 3(x+2). Qual associação está correta?",
      "options": [
        "1-A, 2-C, 3-B",
        "1-C, 2-A, 3-B",
        "1-C, 2-B, 3-A",
        "1-B, 2-A, 3-C"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 1-A distribui mal o triplo, pois faltaria multiplicar a constante por três.",
        "Correta: 1-C porque o triplo atua na soma; 2-A porque só x é triplicado; 3-B porque a diferença inteira é dividida por 2.",
        "Incorreta: 2-B confunde soma com metade de diferença.",
        "Incorreta: 1-B e 3-C trocam completamente as operações pedidas."
      ],
      "explanation": "1-C porque o triplo atua na soma; 2-A porque só x é triplicado; 3-B porque a diferença inteira é dividida por 2.",
      "concept": "Modelagem algébrica: escolha uma incógnita, expresse as demais quantidades em função dela e escreva uma igualdade a partir do enunciado.",
      "trap": "Ignorar parênteses em expressões verbais com “da soma” e “da diferença”.",
      "examTip": "Não confunda “o dobro de x mais cinco” com “o dobro de x+5”: use parênteses para preservar o sentido.",
      "newExample": "“Dobro de x menos 3” é 2x−3; “dobro de (x menos 3)” é 2(x−3).",
      "challenge": "Traduza “a terça parte da soma de n e 6”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-13-003-03",
    "optionComments": [
      "Incorreta. 1-A representa 3x+2, não o triplo da soma, que é 3x+6. 2-C triplica também o 2, embora a descrição 2 triplique somente x. 3-B está correto.",
      "Correta. 1-C: primeiro soma-se x+2 e depois multiplica-se tudo por 3. 2-A: multiplica-se apenas x por 3 e soma-se 2. 3-B: divide-se por 2 a diferença inteira x−2.",
      "Incorreta. 1-C está correto. Porém 2 exige 3x+2, não (x−2)/2; 3 exige (x−2)/2, não 3x+2. As duas últimas associações estão trocadas.",
      "Incorreta. 1-B descreve metade de uma diferença, não triplo de soma. 2-A está correto, mas 3-C descreve o triplo da soma e não a metade da diferença."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-13-003-04",
      "moduleId": "MAT-13",
      "subtopicId": "MAT-13-003",
      "topic": "Problemas de idades, preços e quantidades",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "A soma das idades atuais de dois irmãos é 38 anos, e o mais velho tem 8 anos a mais que o mais novo. Daqui a quatro anos, qual será a idade do mais velho?",
      "options": [
        "19 anos",
        "23 anos",
        "27 anos",
        "29 anos"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 19 confunde metade da soma com a idade do mais velho.",
        "Incorreta: 23 é a idade atual do mais velho, sem o avanço de quatro anos.",
        "Correta: O mais novo tem x; o mais velho x+8. 2x+8=38 → x=15; o mais velho tem 23 hoje e terá 27 em quatro anos.",
        "Incorreta: 29 adiciona seis anos em vez de quatro."
      ],
      "explanation": "O mais novo tem x; o mais velho x+8. 2x+8=38 → x=15; o mais velho tem 23 hoje e terá 27 em quatro anos.",
      "concept": "Modelagem algébrica: escolha uma incógnita, expresse as demais quantidades em função dela e escreva uma igualdade a partir do enunciado.",
      "trap": "Esquecer de avançar no tempo depois de encontrar as idades atuais.",
      "examTip": "Não confunda “o dobro de x mais cinco” com “o dobro de x+5”: use parênteses para preservar o sentido.",
      "newExample": "Se a soma atual é 30 e a diferença é 6, as idades são 12 e 18.",
      "challenge": "Calcule as idades daqui a seis anos se hoje a soma for 42 e a diferença 10.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-13-003-04",
    "optionComments": [
      "Incorreta. 19 é a média aritmética das idades atuais, 38/2. Como há diferença de oito anos, o mais velho tem 23 agora, e a pergunta ainda exige somar quatro.",
      "Incorreta. 23 é a idade atual do mais velho: (38+8)/2. A idade futura solicitada é 23+4=27.",
      "Correta. Se o mais novo tem x, o mais velho tem x+8. Da soma 2x+8=38, resulta x=15. O mais velho tem 23 e, em quatro anos, terá 27; a diferença permanece oito.",
      "Incorreta. 29 corresponderia a acrescentar seis anos à idade atual de 23, mas o intervalo indicado é de quatro anos."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-13-004-02",
      "moduleId": "MAT-13",
      "subtopicId": "MAT-13-004",
      "topic": "Inequações de primeiro grau",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual é o conjunto-solução de 2x+5≤17 nos reais?",
      "options": [
        "x≤6",
        "x≥6",
        "x<6",
        "x≤11"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Subtraindo 5: 2x≤12. Dividindo por 2 positivo, x≤6, incluindo o extremo.",
        "Incorreta: x≥6 inverte a desigualdade sem motivo.",
        "Incorreta: x<6 exclui indevidamente o extremo 6.",
        "Incorreta: x≤11 esquece de dividir pelo coeficiente 2."
      ],
      "explanation": "Subtraindo 5: 2x≤12. Dividindo por 2 positivo, x≤6, incluindo o extremo.",
      "concept": "Somar ou subtrair mesmo número conserva a ordem; multiplicar ou dividir por número negativo inverte <, >, ≤ ou ≥.",
      "trap": "Trocar ≤ por < e eliminar indevidamente o extremo.",
      "examTip": "Marque com atenção se o extremo é incluído e destaque toda divisão por coeficiente negativo.",
      "newExample": "Em 3x+2<11, obtemos x<3, com extremo excluído.",
      "challenge": "Qual o intervalo real que resolve 4x−1>7?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-13-004-02",
    "optionComments": [
      "Correta. Subtrair 5 preserva a desigualdade: 2x≤12. Dividir por 2 positivo mantém o sentido e dá x≤6, incluindo a igualdade em x=6.",
      "Incorreta. O sentido só se inverte na multiplicação ou divisão por número negativo. Como 2 é positivo, x≥6 é incorreto: por exemplo x=7 gera 19>17.",
      "Incorreta. O símbolo ≤ admite igualdade. Com x=6, 2×6+5=17, portanto excluir o extremo 6 é incorreto.",
      "Incorreta. x=11 produziria 27>17, embora pertença à alternativa proposta. Depois de subtrair 5, ainda é necessário dividir 12 por 2."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-13-004-03",
      "moduleId": "MAT-13",
      "subtopicId": "MAT-13-004",
      "topic": "Inequações de primeiro grau",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. −2x≤8 implica x≥−4. II. 3x−6>0 implica x>2. III. x+5≥5 implica x≥5. Qual a sequência V/F?",
      "options": [
        "V, V, F",
        "F, V, V",
        "V, F, V",
        "V, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I é verdadeira pela inversão ao dividir por −2; II equivale a x>2; III equivale a x≥0, não x≥5.",
        "Incorreta: I é verdadeira, pois o coeficiente negativo exige inversão.",
        "Incorreta: II é verdadeira: 3x>6 produz x>2.",
        "Incorreta: III é falsa: x+5≥5 significa x≥0."
      ],
      "explanation": "I é verdadeira pela inversão ao dividir por −2; II equivale a x>2; III equivale a x≥0, não x≥5.",
      "concept": "Somar ou subtrair mesmo número conserva a ordem; multiplicar ou dividir por número negativo inverte <, >, ≤ ou ≥.",
      "trap": "Não subtrair o termo constante antes de comparar a variável.",
      "examTip": "Marque com atenção se o extremo é incluído e destaque toda divisão por coeficiente negativo.",
      "newExample": "Em −x≥3, dividindo por −1, encontramos x≤−3.",
      "challenge": "Classifique 4−2x>10 e descreva a solução em intervalo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-13-004-03",
    "optionComments": [
      "Correta. I: dividir −2x≤8 por −2 inverte o sinal, dando x≥−4. II: 3x>6 implica x>2. III: subtrair 5 dos dois lados dá x≥0, não x≥5. V,V,F.",
      "Incorreta. I é verdadeira: dividir por −2 inverte a ordem. III é falsa, pois x=0 satisfaz x+5≥5, mas não x≥5.",
      "Incorreta. II é verdadeira porque 3 é positivo e 3x−6>0 equivale a 3x>6, isto é, x>2. III é falsa por resultar em x≥0.",
      "Incorreta. III invalida a sequência: x+5≥5 equivale a x≥0. Por exemplo x=1 satisfaz a desigualdade original, embora não satisfaça x≥5."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-13-005-02",
      "moduleId": "MAT-13",
      "subtopicId": "MAT-13-005",
      "topic": "Verificação e interpretação das soluções",
      "type": "afirmacoes",
      "difficulty": "media",
      "stem": "Considere x=3 como candidato da equação 4x−2=10. I. A substituição produz 10=10. II. x é solução. III. A equação admite x=−3 como segunda solução. Quais afirmações estão corretas?",
      "options": [
        "Somente I",
        "Somente II e III",
        "Somente I e II",
        "I, II e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é verdadeira, já que a conferência foi bem-sucedida.",
        "Incorreta: III é falsa: −3 não satisfaz a igualdade.",
        "Correta: 4×3−2=10; logo I e II são verdadeiras. Para x=−3, 4×(−3)−2=−14, não 10; III é falsa.",
        "Incorreta: III é falsa: equação linear com coeficiente de x não nulo tem uma única solução."
      ],
      "explanation": "4×3−2=10; logo I e II são verdadeiras. Para x=−3, 4×(−3)−2=−14, não 10; III é falsa.",
      "concept": "Solução algébrica deve satisfazer a igualdade original e o domínio definido pelo enunciado.",
      "trap": "Confundir equações de primeiro grau com algumas equações de segundo grau que podem ter duas raízes.",
      "examTip": "Após calcular, releia o que foi perguntado: idade, diferença, total, número de unidades ou intervalo.",
      "newExample": "Na equação 2x+1=9, x=4 satisfaz; x=−4 não.",
      "challenge": "Verifique se x=2 satisfaz 3(x+1)=10.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-13-005-02",
    "optionComments": [
      "Incorreta. II também é verdadeira: substituir x=3 produz 4×3−2=10. Satisfazer a igualdade é exatamente a condição para ser solução.",
      "Incorreta. III é falsa: x=−3 dá −12−2=−14, não 10. I também é verdadeira, pois o candidato 3 produz uma igualdade numérica válida.",
      "Correta. Com x=3, 4×3−2=10, confirmando I e II. Com x=−3, obtém-se −14. Como o coeficiente 4 é não nulo, a equação tem uma única solução.",
      "Incorreta. III é falsa: resolver 4x=12 dá unicamente x=3. Uma equação linear de coeficiente não nulo não admite uma segunda solução distinta."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT074_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut074(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-074 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-074 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-074 contém IDs órfãos');return result;}
