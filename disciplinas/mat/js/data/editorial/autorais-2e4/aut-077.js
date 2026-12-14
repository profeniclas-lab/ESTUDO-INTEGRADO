// AUT-077: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-10-004-03",
      "moduleId": "MAT-10",
      "subtopicId": "MAT-10-004",
      "topic": "Juros compostos e capitalização",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe a taxa efetiva composta acumulada: 1. Dois meses de 1% ao mês; 2. Dois meses de 2% ao mês; 3. Dois semestres de 10% ao semestre. Valores: (a) 4,04%; (b) 21%; (c) 2,01%. Assinale a associação correta.",
      "options": [
        "1-a, 2-c, 3-b",
        "1-c, 2-b, 3-a",
        "1-b, 2-a, 3-c",
        "1-c, 2-a, 3-b"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Troca os rendimentos de 1% e 2% mensais.",
        "Incorreta: Atribui 21% a dois meses de 2%, o que não corresponde ao fator.",
        "Incorreta: Atribui 21% a dois meses de 1%, valor muito superior ao correto.",
        "Correta: 1: 1,01²−1=2,01% (c); 2: 1,02²−1=4,04% (a); 3: 1,10²−1=21% (b)."
      ],
      "explanation": "1: 1,01²−1=2,01% (c); 2: 1,02²−1=4,04% (a); 3: 1,10²−1=21% (b).",
      "concept": "Duas taxas i_a e i_b são equivalentes quando (1+i_a)^a=(1+i_b)^b no mesmo intervalo. Para m períodos iguais: i_eq=(1+i)^m−1.",
      "trap": "Use a potência do fator, e não um valor decorado para qualquer período.",
      "examTip": "A alternativa igual à soma das taxas costuma ser a pegadinha; teste multiplicando os fatores.",
      "newExample": "Uma taxa anual efetiva de 44% equivale a 20% por semestre, pois √1,44−1=0,20.",
      "challenge": "Qual taxa semestral equivale a uma taxa anual efetiva de 21%?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-10-004-03",
    "optionComments": [
      "Incorreta. Dois meses a 1% geram 2,01% (c), não 4,04%; dois meses a 2% geram 4,04% (a), não 2,01%. A terceira associação está certa.",
      "Incorreta. 1-c está correto. Contudo dois meses a 2% geram 4,04% (a), não 21%; dois semestres a 10% geram 21% (b), não 4,04%.",
      "Incorreta. 21% não decorre de dois meses a 1%: o fator é 1,0201. O terceiro período acumulado é de 21%, não 2,01%.",
      "Correta. Em cada caso aplica-se (1+i)²−1: 1,01²−1=0,0201 (c); 1,02²−1=0,0404 (a); 1,10²−1=0,21 (b)."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-10-005-02",
      "moduleId": "MAT-10",
      "subtopicId": "MAT-10-005",
      "topic": "Juros compostos e capitalização",
      "type": "caso",
      "difficulty": "media",
      "stem": "Uma compra hipotética de R$ 2.000 é financiada para PAGAMENTO ÚNICO após dois meses, à taxa composta de 5% ao mês, sem tarifas. Qual o valor a pagar?",
      "options": [
        "R$ 2.315,25",
        "R$ 2.205,00",
        "R$ 2.200,00",
        "R$ 2.100,00"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Usa prazo maior que dois meses ou mistura taxas.",
        "Correta: M=2.000×1,05²=2.000×1,1025=R$ 2.205. Os juros acumulados são R$ 205.",
        "Incorreta: Aplica juros simples de 10% sobre o capital inicial.",
        "Incorreta: Conta somente um mês, à taxa de 5%."
      ],
      "explanation": "M=2.000×1,05²=2.000×1,1025=R$ 2.205. Os juros acumulados são R$ 205.",
      "concept": "Um pagamento único M no período n equivale, sob taxa composta i, ao valor presente C=M/(1+i)^n.",
      "trap": "Pagamento único no vencimento usa montante composto, não somatório de prestações mensais.",
      "examTip": "Diferencie “total nominal de parcelas” de “valor presente”, sobretudo se existem pagamentos em datas diferentes.",
      "newExample": "Dívida de R$ 800 com crescimento composto de 5% por dois períodos: valor de referência 800×1,05²=R$ 882.",
      "challenge": "Quanto seria o montante de R$ 800 a 5% em três períodos compostos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-10-005-02",
    "optionComments": [
      "Incorreta. 2.315,25 reais são 2.000×1,05³, correspondentes a três meses compostos. O pagamento único ocorre após apenas dois meses.",
      "Correta. M=2.000×1,05²=2.205 reais. O fator 1,1025 representa acréscimo efetivo de 10,25%, ou 205 reais, sem tarifas.",
      "Incorreta. 2.200 reais resultam de somar dois juros de 100 sobre o principal, como no regime simples. O segundo mês composto rende 105, não 100.",
      "Incorreta. 2.100 reais equivalem ao saldo após o primeiro mês. O segundo mês acrescenta 5% desse saldo, ou 105 reais."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-10-005-04",
      "moduleId": "MAT-10",
      "subtopicId": "MAT-10-005",
      "topic": "Juros compostos e capitalização",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um valor futuro único de R$ 2.662 vence em três meses. Considerando taxa composta hipotética de 10% AO MÊS, qual o valor presente matematicamente equivalente?",
      "options": [
        "R$ 2.100,00",
        "R$ 2.178,00",
        "R$ 2.420,00",
        "R$ 2.000,00"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: O fator que levaria R$ 2.100 ao futuro seria diferente de 1,331.",
        "Incorreta: Desconta incorretamente uma porcentagem linear do futuro.",
        "Incorreta: Trata o pagamento como se estivesse apenas um mês à frente.",
        "Correta: C=2.662/(1,10³)=2.662/1,331=R$ 2.000. O valor presente é o capital que cresce até o futuro informado."
      ],
      "explanation": "C=2.662/(1,10³)=2.662/1,331=R$ 2.000. O valor presente é o capital que cresce até o futuro informado.",
      "concept": "Um pagamento único M no período n equivale, sob taxa composta i, ao valor presente C=M/(1+i)^n.",
      "trap": "Use exatamente três capitalizações mensais para voltar à data inicial.",
      "examTip": "Diferencie “total nominal de parcelas” de “valor presente”, sobretudo se existem pagamentos em datas diferentes.",
      "newExample": "Pagar R$ 300 hoje ou R$ 330 em um período a 10% tem o mesmo valor presente: 330/1,1=300.",
      "challenge": "Qual pagamento futuro em um período equivale a R$ 300 hoje, se a taxa for 20%?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-10-005-04",
    "optionComments": [
      "Incorreta. Se o principal fosse 2.100, três meses a 10% produziriam 2.100×1,331=2.795,10, não os 2.662 informados.",
      "Incorreta. 2.178 reais capitalizados por três meses produziriam 2.178×1,331=2.898,918. O valor presente deve ser obtido dividindo o futuro pelo fator, não por desconto linear.",
      "Incorreta. 2.420 reais são 2.662/1,10, equivalentes à antecipação de somente um mês. A data de vencimento está a três meses.",
      "Correta. VP=2.662/(1,10)³=2.662/1,331=2.000 reais. A verificação 2.000×1,331=2.662 confirma a equivalência."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-14-001-02",
      "moduleId": "MAT-14",
      "subtopicId": "MAT-14-001",
      "topic": "Modelagem de sistemas 2 × 2",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Em um sistema de compras, associe: 1. x+y=10; 2. 3x+2y=26; 3. (x,y)=(6,4). A) Preço total de 3 unidades do primeiro item e 2 do segundo, se x e y forem preços; B) Par de valores candidatos para ambas as equações; C) Soma de duas quantidades vale dez. Qual a associação correta?",
      "options": [
        "1-A, 2-C, 3-B",
        "1-C, 2-A, 3-B",
        "1-B, 2-A, 3-C",
        "1-C, 2-B, 3-A"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 1-A não exprime o custo de quantidades ponderadas.",
        "Correta: A primeira igualdade representa soma, a segunda representa custo com coeficientes e a terceira é um par candidato.",
        "Incorreta: 1-B confunde equação com um par ordenado.",
        "Incorreta: 2-B confunde a expressão ponderada com os valores de duas incógnitas."
      ],
      "explanation": "A primeira igualdade representa soma, a segunda representa custo com coeficientes e a terceira é um par candidato.",
      "concept": "Sistema 2 × 2 reúne duas equações, como ax+by=c e dx+ey=f, que devem ser satisfeitas simultaneamente pelo par (x,y).",
      "trap": "Confundir coeficientes das compras com os próprios valores unitários.",
      "examTip": "Cuidado para não escrever a mesma informação duas vezes: é preciso ter duas relações independentes.",
      "newExample": "Se 2x+3y=19 e x,y são preços, há duas unidades do item x e três do item y.",
      "challenge": "Defina um par ordenado que satisfaz x+y=10 e x−y=2.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-14-001-02",
    "optionComments": [
      "Incorreta. 1-A confunde a soma simples x+y=10 com a soma ponderada de preços 3x+2y=26. A descrição C corresponde à primeira igualdade.",
      "Correta. 1-C: x+y=10 expressa a soma de duas quantidades. 2-A: os coeficientes 3 e 2 ponderam os preços. 3-B: (6,4) é um par candidato, que neste caso satisfaz ambas: 6+4=10 e 18+8=26.",
      "Incorreta. 1-B é inadequada porque x+y=10 é uma equação que admite vários pares, e não um par específico. 3-C também troca um par ordenado por uma relação geral.",
      "Incorreta. 2-B confunde a equação ponderada com um par candidato. 3-A é incorreta porque (6,4) fornece valores, não a expressão de custo de três e duas unidades."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-14-001-03",
      "moduleId": "MAT-14",
      "subtopicId": "MAT-14-001",
      "topic": "Modelagem de sistemas 2 × 2",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma papelaria vende cadernos a R$ 8 e canetas a R$ 2. Um pedido contém cinco itens e custa R$ 22. Quantos cadernos foram comprados?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Um caderno e quatro canetas custam R$ 16, não R$ 22.",
        "Correta: c+p=5, 8c+2p=22. Substituindo p=5−c: 8c+10−2c=22 → 6c=12 → c=2.",
        "Incorreta: Três cadernos e duas canetas custam R$ 28.",
        "Incorreta: Quatro cadernos e uma caneta custam R$ 34."
      ],
      "explanation": "c+p=5, 8c+2p=22. Substituindo p=5−c: 8c+10−2c=22 → 6c=12 → c=2.",
      "concept": "Sistema 2 × 2 reúne duas equações, como ax+by=c e dx+ey=f, que devem ser satisfeitas simultaneamente pelo par (x,y).",
      "trap": "Resolver só o total de itens, sem aplicar a equação de custo.",
      "examTip": "Cuidado para não escrever a mesma informação duas vezes: é preciso ter duas relações independentes.",
      "newExample": "Com 4 itens custando R$ 20, seriam 2 cadernos e 2 canetas.",
      "challenge": "Quantos cadernos há em 6 itens que custam R$ 30?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-14-001-03",
    "optionComments": [
      "Incorreta. Com um caderno e quatro canetas, o custo é 8+4×2=16 reais. Embora sejam cinco itens, não atingem 22 reais.",
      "Correta. Se c é o número de cadernos e p o de canetas, c+p=5 e 8c+2p=22. Substituindo p=5−c, resulta 6c=12, c=2 e p=3; 16+6=22.",
      "Incorreta. Três cadernos e duas canetas custariam 3×8+2×2=28 reais. O total de itens confere, mas o custo excede o informado.",
      "Incorreta. Quatro cadernos e uma caneta custariam 4×8+2=34 reais. A condição monetária não é satisfeita."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-14-002-03",
      "moduleId": "MAT-14",
      "subtopicId": "MAT-14-002",
      "topic": "Método da substituição",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Sobre substituição, julgue: I. Isolar y=10−x em x+y=10 e inseri-lo na outra equação é válido. II. Se x=3 e y=2x+1, então y=7. III. Se as duas equações são a mesma relação, o sistema necessariamente tem uma única solução. Qual sequência está correta?",
      "options": [
        "V, V, V",
        "V, F, V",
        "V, V, F",
        "F, V, F"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: III é falsa: relações coincidentes não determinam um único par.",
        "Incorreta: II é verdadeira: 2×3+1=7.",
        "Correta: I preserva equivalência; II produz y=7; III é falsa porque equações coincidentes admitem infinitos pares reais.",
        "Incorreta: I é verdadeira, pois a isolação foi correta."
      ],
      "explanation": "I preserva equivalência; II produz y=7; III é falsa porque equações coincidentes admitem infinitos pares reais.",
      "concept": "Substituição: isole x ou y em uma equação e substitua a expressão obtida na outra; encontre uma incógnita e depois a segunda.",
      "trap": "Confundir número de equações escritas com número de relações independentes.",
      "examTip": "Escolha para isolar a variável cujo coeficiente é ±1; isso reduz frações e erros.",
      "newExample": "Em x+y=5 e 2x+2y=10, qualquer par da reta x+y=5 resolve ambas.",
      "challenge": "Explique por que duas cópias da mesma equação não fixam dois valores.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-14-002-03",
    "optionComments": [
      "Incorreta. III é falsa: duas equações lineares coincidentes representam a mesma reta e não restringem a solução a um único ponto. I e II são verdadeiras.",
      "Incorreta. II é verdadeira: substituindo x=3 em y=2x+1, resulta y=7. III é falsa porque uma relação repetida não determina um par único.",
      "Correta. I é válida porque y=10−x é equivalente a x+y=10; II resulta de 2×3+1=7. III é falsa: duas equações lineares coincidentes admitem infinitos pares reais. V,V,F.",
      "Incorreta. I é verdadeira: isolar y conserva a igualdade e permite substituir a expressão na outra equação, sem perder soluções."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-14-003-02",
      "moduleId": "MAT-14",
      "subtopicId": "MAT-14-003",
      "topic": "Método da adição ou eliminação",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "No sistema 2x+y=15 e x−y=3, ao somar as equações obtemos ____ e, portanto, x=____.",
      "options": [
        "3x=12; 4",
        "2x=18; 9",
        "3x=18; 6",
        "x=18; 18"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: O lado direito é 18, não 12.",
        "Incorreta: Os coeficientes de x somam três, não dois.",
        "Correta: Somando os membros: 2x+x=3x, y−y=0, 15+3=18; logo x=6.",
        "Incorreta: Faltou considerar que o coeficiente de x é três."
      ],
      "explanation": "Somando os membros: 2x+x=3x, y−y=0, 15+3=18; logo x=6. A regra utilizada é: Método da adição: somar múltiplos não nulos das equações para cancelar o coeficiente de x ou y. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "Método da adição: somar múltiplos não nulos das equações para cancelar o coeficiente de x ou y.",
      "trap": "Cancelar y corretamente mas não somar os coeficientes de x.",
      "examTip": "Verifique se a variável escolhida realmente se anula depois da soma, com sinal oposto.",
      "newExample": "Se x+y=8 e x−y=2, a soma dá 2x=10, então x=5.",
      "challenge": "Resolva 3x+2y=22 e x−2y=2.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-14-003-02",
    "optionComments": [
      "Incorreta. A soma dos segundos membros é 15+3=18, não 12. A eliminação de y produz 3x=18, de onde x=6.",
      "Incorreta. Os coeficientes de x são 2 e 1, cuja soma é 3. Eliminar y por adição não elimina a contribuição x da segunda equação.",
      "Correta. Somando membro a membro, 2x+x=3x, y−y=0 e 15+3=18. Assim 3x=18 e x=6. Substituir em x−y=3 fornece y=3.",
      "Incorreta. O coeficiente de x não é 1 após a soma: é 2+1=3. Dividir 18 por 3 é necessário para obter x."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-14-003-03",
      "moduleId": "MAT-14",
      "subtopicId": "MAT-14-003",
      "topic": "Método da adição ou eliminação",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Qual par resolve o sistema 3x+2y=18 e x+y=7?",
      "options": [
        "(3,4)",
        "(4,3)",
        "(5,2)",
        "(2,5)"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: (3,4) fornece 3×3+2×4=17, não 18.",
        "Correta: Multiplique a segunda por −2: −2x−2y=−14; somando à primeira, x=4. Depois y=3.",
        "Incorreta: (5,2) fornece 3×5+2×2=19, não 18.",
        "Incorreta: (2,5) fornece 6+10=16, não 18."
      ],
      "explanation": "Multiplique a segunda por −2: −2x−2y=−14; somando à primeira, x=4. Depois y=3.",
      "concept": "Método da adição: somar múltiplos não nulos das equações para cancelar o coeficiente de x ou y.",
      "trap": "Confundir o sinal do multiplicador usado para anular uma incógnita.",
      "examTip": "Verifique se a variável escolhida realmente se anula depois da soma, com sinal oposto.",
      "newExample": "Em 2x+y=9 e x+y=5, subtraindo a segunda da primeira x=4 e y=1.",
      "challenge": "Use eliminação em 2x+3y=18 e x+y=7.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-14-003-03",
    "optionComments": [
      "Incorreta. (3,4) satisfaz x+y=7, mas 3×3+2×4=17, não 18. Um sistema exige satisfazer simultaneamente as duas equações.",
      "Correta. Subtraia duas vezes x+y=7 de 3x+2y=18: x=4. Então y=7−4=3. As duas equações são confirmadas: 12+6=18 e 4+3=7.",
      "Incorreta. (5,2) satisfaz a soma 7, porém 3×5+2×2=19. A primeira equação não é satisfeita.",
      "Incorreta. (2,5) produz soma 7, mas 3×2+2×5=16, inferior a 18. Por isso não é solução do sistema."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-14-004-02",
      "moduleId": "MAT-14",
      "subtopicId": "MAT-14-004",
      "topic": "Classificação e consistência de sistemas",
      "type": "afirmacoes",
      "difficulty": "media",
      "stem": "Considere: I. Um sistema possível determinado tem um único par solução. II. Um sistema impossível não possui par solução. III. Um sistema possível indeterminado tem exatamente dois pares solução. Quais afirmações estão corretas?",
      "options": [
        "Somente I",
        "Somente I e II",
        "Somente II e III",
        "I, II e III"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II também é verdadeira: SI não tem solução.",
        "Correta: I e II são definições corretas. III é falsa: SPI possui infinitas soluções reais, não exatamente duas.",
        "Incorreta: III é falsa: SPI admite infinitos pares, não apenas dois.",
        "Incorreta: III é falsa porque sistema indeterminado não se limita a dois pontos."
      ],
      "explanation": "I e II são definições corretas. III é falsa: SPI possui infinitas soluções reais, não exatamente duas.",
      "concept": "SPD: um par solução; SPI: infinitos pares; SI: nenhum par. Retas concorrentes, coincidentes ou paralelas distintas, respectivamente.",
      "trap": "Interpretar “indeterminado” como “dois resultados possíveis”.",
      "examTip": "Se os coeficientes são proporcionais, compare também os termos independentes antes de decidir SPI ou SI.",
      "newExample": "Equações x+y=3 e 2x+2y=6 formam SPI.",
      "challenge": "Classifique x+y=4 e x−y=0 e justifique.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-14-004-02",
    "optionComments": [
      "Incorreta. II também é verdadeira: um sistema impossível possui conjunto-solução vazio. A classificação SPD, por sua vez, indica solução única.",
      "Correta. I e II correspondem às definições de SPD e SI. III é falsa: no contexto de sistemas lineares em duas incógnitas reais, um SPI admite infinitos pares, não exatamente dois.",
      "Incorreta. III é falsa: por exemplo, x+y=4 repetida admite (t,4−t) para qualquer real t. I também é verdadeira, pois SPD significa solução única.",
      "Incorreta. A terceira proposição invalida o conjunto: um sistema linear possível indeterminado admite infinitas soluções reais, e não apenas duas."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-14-004-03",
      "moduleId": "MAT-14",
      "subtopicId": "MAT-14-004",
      "topic": "Classificação e consistência de sistemas",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue as classificações: I. x+y=4 e 2x+2y=8 é SPI. II. x+y=4 e 2x+2y=10 é SI. III. x+y=4 e x−y=2 é SPD. Qual sequência V/F?",
      "options": [
        "V, V, V",
        "V, F, V",
        "F, V, V",
        "V, V, F"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I é SPI porque uma equação é o dobro da outra; II é SI porque 2(x+y) não pode ser 10 se x+y=4; III é SPD com solução (3,1).",
        "Incorreta: II é verdadeira: a segunda exige soma igual a 5, contradizendo soma 4.",
        "Incorreta: I é verdadeira: as duas equações são equivalentes.",
        "Incorreta: III é verdadeira: a solução única é x=3 e y=1."
      ],
      "explanation": "I é SPI porque uma equação é o dobro da outra; II é SI porque 2(x+y) não pode ser 10 se x+y=4; III é SPD com solução (3,1).",
      "concept": "SPD: um par solução; SPI: infinitos pares; SI: nenhum par. Retas concorrentes, coincidentes ou paralelas distintas, respectivamente.",
      "trap": "Aplicar apenas proporcionalidade dos coeficientes e ignorar os termos independentes.",
      "examTip": "Se os coeficientes são proporcionais, compare também os termos independentes antes de decidir SPI ou SI.",
      "newExample": "x+y=4 e x−y=0 tem solução única (2,2).",
      "challenge": "Classifique x+y=6 e 3x+3y=17.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-14-004-03",
    "optionComments": [
      "Correta. I: a segunda equação é o dobro da primeira, logo SPI. II: dividir a segunda por 2 exige x+y=5, incompatível com 4, logo SI. III: somar as equações dá 2x=6, x=3 e y=1, solução única (SPD).",
      "Incorreta. II é verdadeira: x+y=4 implica 2x+2y=8 e não 10. As duas condições são contraditórias, caracterizando sistema impossível.",
      "Incorreta. I é verdadeira: 2x+2y=8 simplifica para x+y=4. Os pares (t,4−t) são soluções para qualquer real t, logo SPI.",
      "Incorreta. III é verdadeira: somando x+y=4 e x−y=2, obtém-se x=3, seguido de y=1. As duas retas se interceptam em um único ponto."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-15-001-03",
      "moduleId": "MAT-15",
      "subtopicId": "MAT-15-001",
      "topic": "Equações completas e incompletas do segundo grau",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. x²−16=0 possui duas soluções reais. II. x²+16=0 não possui raízes reais. III. x(x+4)=0 tem apenas a raiz −4. Qual sequência V/F?",
      "options": [
        "V, V, V",
        "V, V, F",
        "F, V, F",
        "V, F, F"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: III é falsa: o fator x também pode ser zero.",
        "Correta: I: raízes ±4. II: quadrado não pode ser −16 nos reais. III: raízes 0 e −4, portanto a afirmação é falsa.",
        "Incorreta: I é verdadeira: 4 e −4 anulam x²−16.",
        "Incorreta: II é verdadeira: não há quadrado real negativo."
      ],
      "explanation": "I: raízes ±4. II: quadrado não pode ser −16 nos reais. III: raízes 0 e −4, portanto a afirmação é falsa.",
      "trap": "Confundir inexistência de raízes com raízes negativas e omitir a raiz zero.",
      "newExample": "x²−25=0 tem raízes ±5, enquanto x²+25=0 não tem raiz real.",
      "challenge": "Quais raízes reais possui x(x−9)=0?",
      "concept": "Uma equação do segundo grau admite reescrita ax²+bx+c=0, com a≠0. O termo quadrático é indispensável; b e c podem ser zero.",
      "examTip": "Se a pergunta envolver medida ou idade, uma raiz negativa pode ser algébrica mas não admissível no contexto.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-15-001-03",
    "optionComments": [
      "Incorreta. III é falsa: pelo princípio do produto nulo, x(x+4)=0 admite x=0 ou x=−4. Não é permitido dividir por x sem tratar x=0.",
      "Correta. I: x²=16 dá x=±4. II: x²=−16 é impossível nos reais. III: x(x+4)=0 tem raízes 0 e −4; logo a alegação de raiz única é falsa. V,V,F.",
      "Incorreta. I é verdadeira: tanto 4²−16 quanto (−4)²−16 são zero. Há duas raízes reais distintas.",
      "Incorreta. II é verdadeira: para todo x real, x²≥0; portanto x²+16≥16 e não pode ser zero."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-15-001-04",
      "moduleId": "MAT-15",
      "subtopicId": "MAT-15-001",
      "topic": "Equações completas e incompletas do segundo grau",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma placa quadrada tem área de 49 cm². Qual é a medida, em centímetros, de cada lado?",
      "options": [
        "−7",
        "7",
        "±7",
        "49"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Comprimentos físicos não são negativos.",
        "Correta: Se o lado mede x, x²=49 dá soluções algébricas ±7; comprimento deve ser positivo, logo x=7 cm.",
        "Incorreta: As duas raízes existem na equação, mas apenas a positiva é medida admissível.",
        "Incorreta: 49 é a área em cm², não a medida linear em cm."
      ],
      "explanation": "Se o lado mede x, x²=49 dá soluções algébricas ±7; comprimento deve ser positivo, logo x=7 cm.",
      "trap": "Aceitar ambas as raízes algébricas como comprimentos físicos.",
      "newExample": "Um quadrado de 81 m² possui lado 9 m, e não −9 m.",
      "challenge": "Uma sala quadrada tem área 64 m². Calcule seu perímetro.",
      "concept": "Uma equação do segundo grau admite reescrita ax²+bx+c=0, com a≠0. O termo quadrático é indispensável; b e c podem ser zero.",
      "examTip": "Se a pergunta envolver medida ou idade, uma raiz negativa pode ser algébrica mas não admissível no contexto.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-15-001-04",
    "optionComments": [
      "Incorreta. −7 resolve a equação algébrica x²=49, mas não é uma medida de comprimento admissível. O lado da placa é positivo.",
      "Correta. A área do quadrado é lado². A equação x²=49 tem raízes ±7, porém o domínio geométrico exige x>0; o lado mede 7 cm.",
      "Incorreta. ±7 reúne as raízes da equação algébrica, mas a pergunta pede uma medida física, que exclui a raiz negativa.",
      "Incorreta. 49 é a medida de área em cm². Um lado de 49 cm produziria 49²=2.401 cm², não a área informada."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-15-002-02",
      "moduleId": "MAT-15",
      "subtopicId": "MAT-15-002",
      "topic": "Fatoração, raízes e discriminante",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "O discriminante da equação x²−6x+9=0 é Δ=____.",
      "options": [
        "0",
        "9",
        "36",
        "72"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Δ=(−6)²−4×1×9=36−36=0; há uma raiz real dupla, x=3.",
        "Incorreta: 9 é o termo independente, não o discriminante.",
        "Incorreta: 36 corresponde somente a b², sem subtrair 4ac.",
        "Incorreta: 72 resulta de somar os valores absolutos em vez de subtrair 4ac."
      ],
      "explanation": "Δ=(−6)²−4×1×9=36−36=0; há uma raiz real dupla, x=3. A regra utilizada é: Um produto de fatores é zero quando ao menos um fator é zero; o discriminante é Δ=b²−4ac. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Calcular somente b² e ignorar o termo 4ac.",
      "newExample": "Na equação x²−4x+4=0, Δ=16−16=0 e a raiz é 2.",
      "challenge": "Calcule Δ de x²+4x+8=0 e conclua sobre raízes reais.",
      "concept": "Um produto de fatores é zero quando ao menos um fator é zero; o discriminante é Δ=b²−4ac.",
      "examTip": "Não confunda Δ<0 com “equação sem solução”: ela não tem solução real, mas pode ter raízes complexas fora do escopo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-15-002-02",
    "optionComments": [
      "Correta. Com a=1, b=−6, c=9, Δ=b²−4ac=36−36=0. Isso indica raiz real dupla x=−b/(2a)=3, coerente com (x−3)²=0.",
      "Incorreta. 9 é o coeficiente c. O discriminante combina os três coeficientes pela expressão b²−4ac, que neste caso é zero.",
      "Incorreta. 36 é apenas b². Falta subtrair 4×1×9=36, o que resulta em Δ=0.",
      "Incorreta. 72 decorre de somar 36+36. O discriminante exige a subtração de 4ac; como c é positivo, o resultado é 36−36."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-15-002-03",
      "moduleId": "MAT-15",
      "subtopicId": "MAT-15-002",
      "topic": "Fatoração, raízes e discriminante",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere I. x²−5x+6=(x−2)(x−3). II. x²−5x+6 possui discriminante 1. III. x²+4x+4 possui duas raízes reais distintas. Quais estão corretas?",
      "options": [
        "Apenas I e II",
        "Apenas II e III",
        "Apenas I e III",
        "I, II e III"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I está correta pela expansão; II: 25−24=1. III é falsa, pois Δ=16−16=0, raiz dupla −2.",
        "Incorreta: III é falsa; a última equação possui uma raiz dupla.",
        "Incorreta: II é verdadeira, pois 25−24=1.",
        "Incorreta: III é falsa porque discriminante nulo não fornece raízes distintas."
      ],
      "explanation": "I está correta pela expansão; II: 25−24=1. III é falsa, pois Δ=16−16=0, raiz dupla −2.",
      "trap": "Concluir duas raízes distintas quando o discriminante é zero.",
      "newExample": "x²−3x+2=(x−1)(x−2) e possui Δ=1>0.",
      "challenge": "Fatore x²−9x+20 e calcule seu discriminante.",
      "concept": "Um produto de fatores é zero quando ao menos um fator é zero; o discriminante é Δ=b²−4ac.",
      "examTip": "Não confunda Δ<0 com “equação sem solução”: ela não tem solução real, mas pode ter raízes complexas fora do escopo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-15-002-03",
    "optionComments": [
      "Correta. I é verdadeira pela expansão (x−2)(x−3)=x²−5x+6. II: Δ=25−24=1. III é falsa porque x²+4x+4=(x+2)², de discriminante zero e raiz dupla −2.",
      "Incorreta. III é falsa: (x+2)²=0 admite apenas x=−2 como valor distinto. I também é verdadeira, pois a expansão dos fatores reproduz o polinômio.",
      "Incorreta. II é verdadeira: para a=1, b=−5 e c=6, Δ=25−4×1×6=1. III é falsa, já que o outro trinômio é um quadrado perfeito.",
      "Incorreta. III invalida o conjunto: Δ=4²−4×1×4=0 para o último trinômio. Discriminante nulo produz duas raízes coincidentes, não distintas."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-15-003-02",
      "moduleId": "MAT-15",
      "subtopicId": "MAT-15-003",
      "topic": "Fórmula de resolução e verificação",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual conjunto contém todas as raízes reais de x²−4x−5=0?",
      "options": [
        "{5, −1}",
        "{5, 1}",
        "{−5, 1}",
        "{4, −5}"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Δ=16+20=36. x=(4±6)/2, logo x=5 ou x=−1.",
        "Incorreta: O segundo ramo é (4−6)/2=−1, não 1.",
        "Incorreta: O primeiro ramo é 5, não −5.",
        "Incorreta: Os números 4 e −5 são coeficientes, não as duas raízes."
      ],
      "explanation": "Δ=16+20=36. x=(4±6)/2, logo x=5 ou x=−1. A regra utilizada é: Para ax²+bx+c=0, a≠0, calcula-se Δ=b²−4ac; com Δ≥0, x=(−b±√Δ)/(2a). Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Esquecer o sinal negativo de um ramo depois da subtração.",
      "newExample": "x²−3x−4=0 possui raízes 4 e −1.",
      "challenge": "Resolva x²−x−12=0 pela fórmula.",
      "concept": "Para ax²+bx+c=0, a≠0, calcula-se Δ=b²−4ac; com Δ≥0, x=(−b±√Δ)/(2a).",
      "examTip": "Escreva a fórmula com parênteses no denominador: (−b±√Δ)/(2a); usar apenas /2×a pode alterar o resultado.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-15-003-02",
    "optionComments": [
      "Correta. Δ=(−4)²−4×1×(−5)=36. Pela fórmula quadrática, x=(4±6)/2, dando 5 e −1. Ambos anulam o polinômio, cuja fatoração é (x−5)(x+1).",
      "Incorreta. 5 é raiz, mas 1 não é: 1−4−5=−8. A segunda raiz é (4−6)/2=−1.",
      "Incorreta. −5 não anula a equação: 25+20−5=40; 1 também não, pois 1−4−5=−8. Os sinais corretos das raízes são 5 e −1.",
      "Incorreta. 4 e −5 são valores relacionados aos coeficientes, não raízes: x=4 fornece −5, e x=−5 fornece 40. As soluções exigem que o polinômio seja zero."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT077_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut077(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-077 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-077 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-077 contém IDs órfãos');return result;}
