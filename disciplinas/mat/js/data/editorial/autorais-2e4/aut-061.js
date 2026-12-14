// AUT-061: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-11-005-03",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-005",
      "topic": "Custos e orçamento em problemas administrativos",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe: 1. Custo fixo; 2. Custo variável total; 3. Saldo orçamentário. Valores: (a) Teto de despesas menos gastos previstos; (b) Gasto que se mantém no intervalo independentemente da quantidade; (c) Custo variável por unidade multiplicado pela quantidade. Qual associação?",
      "options": [
        "1-a, 2-c, 3-b",
        "1-b, 2-c, 3-a",
        "1-c, 2-b, 3-a",
        "1-b, 2-a, 3-c"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Trata saldo de orçamento como custo fixo.",
        "Correta: Custo fixo corresponde a b; custo variável total a c; saldo restante do orçamento a a.",
        "Incorreta: Troca as definições de custos fixos e variáveis.",
        "Incorreta: Troca a fórmula do saldo com a do custo variável."
      ],
      "explanation": "Custo fixo corresponde a b; custo variável total a c; saldo restante do orçamento a a.",
      "concept": "Custo total CT=CF+CVu×q; saldo orçamentário nominal=limite−gastos previstos, sob hipóteses declaradas.",
      "trap": "Não confundir custo total e saldo restante da verba.",
      "examTip": "Identifique se a pergunta pede custo total, custo adicional por unidade, saldo disponível ou preço médio.",
      "newExample": "Orçamento de R$ 2.500 com gastos previstos de R$ 1.700 e R$ 450 deixa reserva de R$ 350.",
      "challenge": "Se dos R$ 2.500 planejados surgir outra despesa de R$ 100, quanto restará de reserva?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-11-005-03",
    "optionComments": [
      "Incorreta. O custo variável total está associado corretamente a c, mas custo fixo corresponde a b e saldo orçamentário a a.",
      "Correta. O custo fixo independe da quantidade dentro do intervalo relevante (b); CV=v×q (c); saldo=teto−gastos (a).",
      "Incorreta. O saldo corresponde a a, mas custo fixo e variável total foram invertidos: fixo é b, variável total é c.",
      "Incorreta. O custo fixo está corretamente associado a b, porém o saldo é a e o custo variável total é c."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-005-04",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-005",
      "topic": "Custos e orçamento em problemas administrativos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um setor possui orçamento de R$ 2.400 para um serviço, com custo fixo de R$ 1.500 e custo variável de R$ 20 por pacote. Se produzir 30 pacotes, quanto do orçamento ficará disponível?",
      "options": [
        "R$ 900,00",
        "R$ 2.100,00",
        "R$ 300,00",
        "R$ 600,00"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Subtrai só o custo fixo, esquecendo os pacotes.",
        "Incorreta: É o custo total previsto, não o saldo do orçamento.",
        "Correta: CT=1.500+20×30=R$ 2.100. Saldo do orçamento=2.400−2.100=R$ 300.",
        "Incorreta: É apenas o custo variável total, não o saldo restante."
      ],
      "explanation": "CT=1.500+20×30=R$ 2.100. Saldo do orçamento=2.400−2.100=R$ 300.",
      "concept": "Custo total CT=CF+CVu×q; saldo orçamentário nominal=limite−gastos previstos, sob hipóteses declaradas.",
      "trap": "O problema pede saldo disponível, não despesa total.",
      "examTip": "Identifique se a pergunta pede custo total, custo adicional por unidade, saldo disponível ou preço médio.",
      "newExample": "Uma meta de 100 unidades a R$ 12 cada custa R$ 1.200; a verba de R$ 1.500 permite comprar até 125 unidades.",
      "challenge": "A R$ 12 por unidade, quantas unidades podem ser adquiridas com R$ 720?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-11-005-04",
    "optionComments": [
      "Incorreta. 900 é a diferença entre orçamento e custo fixo antes de considerar os 600 de custo variável; não é o saldo final.",
      "Incorreta. 2100 é o custo total de 1500+20×30, não a parcela do orçamento que permanece disponível.",
      "Correta. O custo total é 1500+600=2100; descontando-o dos 2400 previstos, permanecem 300 reais.",
      "Incorreta. 600 é o custo variável total dos 30 pacotes, e não o saldo restante após todos os custos."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-005-05",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-005",
      "topic": "Custos e orçamento em problemas administrativos",
      "type": "ce",
      "difficulty": "media",
      "stem": "Com custo fixo positivo e custo variável unitário constante, o custo médio por unidade aumenta quando a quantidade produzida aumenta.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: O custo fixo é diluído por mais unidades.",
        "Correta: Custo médio=F/q+v, para q>0. Se F>0, F/q diminui quando q aumenta."
      ],
      "explanation": "Custo médio=F/q+v, para q>0. Se F>0, F/q diminui quando q aumenta.",
      "concept": "Custo médio é custo total dividido pela quantidade.",
      "trap": "Confundir custo total crescente com custo médio decrescente.",
      "examTip": "Identifique se o enunciado pede custo total ou médio.",
      "newExample": "F=100, v=5: média com 10 unidades=15; com 20=10.",
      "challenge": "F=240, v=4: custo médio de 30 unidades?",
      "desafioResposta": "R$ 12.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-005-05",
    "optionComments": [
      "Incorreta. Para q positivo, o custo médio é F/q+v; quando q cresce, a parcela F/q diminui, portanto o custo médio não aumenta nessas condições.",
      "Correta. Com F positivo e v constante, ampliar q dilui o custo fixo por unidade; por exemplo, dobrar q reduz F/q à metade."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-005-06",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-005",
      "topic": "Custos e orçamento em problemas administrativos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um setor dispõe de orçamento de R$ 4.000, do qual deve preservar R$ 350 de reserva. Um contrato fictício tem custo fixo de R$ 1.150 e custo variável de R$ 32 por unidade. Qual o maior número inteiro de unidades permitido?",
      "options": [
        "78",
        "89",
        "79",
        "114"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Teto utilizável=3.650; para as unidades restam 2.500. q≤2.500/32=78,125. Máximo inteiro: 78; 79 custariam 3.678.",
        "Incorreta: Ignora a reserva e usa (4.000−1.150)/32.",
        "Incorreta: Arredonda 78,125 para cima, ultrapassando o teto.",
        "Incorreta: Desconta a reserva, mas ignora o custo fixo."
      ],
      "explanation": "Teto utilizável=3.650; para as unidades restam 2.500. q≤2.500/32=78,125. Máximo inteiro: 78; 79 custariam 3.678.",
      "concept": "Restrições de orçamento com variável inteira.",
      "trap": "Arredondar para o mais próximo em vez de usar o piso.",
      "examTip": "Verifique se a unidade adicional ultrapassa o teto.",
      "newExample": "Teto 500, fixo 120, unitário 35: máximo 10.",
      "challenge": "Teto 1.000, reserva 100, fixo 220 e unitário 17: máximo?",
      "desafioResposta": "40 unidades.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-005-06",
    "optionComments": [
      "Correta. O teto utilizável é 4000−350=3650; descontando 1150, restam 2500 para unidades. Como 2500/32=78,125, o máximo inteiro é 78.",
      "Incorreta. 89 unidades custariam 1150+89×32=3998, consumindo a reserva de 350 exigida pelo problema.",
      "Incorreta. 79 unidades custam 1150+2528=3678, ultrapassando o limite utilizável de 3650 em 28 reais.",
      "Incorreta. 114 unidades já custariam 3648 apenas em custos variáveis; acrescentar 1150 excederia tanto o teto utilizável quanto o orçamento integral."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-005-07",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-005",
      "topic": "Custos e orçamento em problemas administrativos",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Uma oficina pública hipotética tem custos F=R$ 900 e v=R$ 15 por unidade. Para 60 unidades e teto de R$ 2.100, associe 1. total; 2. custo variável total; 3. custo médio unitário; 4. saldo do teto. A. R$ 30; B. R$ 300; C. R$ 1.800; D. R$ 900.",
      "options": [
        "1–C; 2–D; 3–B; 4–A",
        "1–C; 2–D; 3–A; 4–B",
        "1–D; 2–C; 3–A; 4–B",
        "1–C; 2–B; 3–A; 4–D"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: O custo médio é 1.800/60=30; saldo 300.",
        "Correta: CV=15×60=900; CT=900+900=1.800; CM=1.800/60=30; saldo=2.100−1.800=300.",
        "Incorreta: O custo de 900 é variável, não total; some o fixo.",
        "Incorreta: 900 é o variável; 300 é o saldo."
      ],
      "explanation": "CV=15×60=900; CT=900+900=1.800; CM=1.800/60=30; saldo=2.100−1.800=300.",
      "concept": "Distinguir medidas de custo por unidade e agregadas.",
      "trap": "Trocar grandezas com unidades diferentes.",
      "examTip": "Escreva a fórmula de cada coluna.",
      "newExample": "F=600, v=10, q=30: CT=900; CM=30.",
      "challenge": "F=800, v=12, q=50, teto 1.500: saldo e média?",
      "desafioResposta": "R$ 100 e R$ 28.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-005-07",
    "optionComments": [
      "Incorreta. Total e variável estão corretos, mas custo médio é 1800/60=30 (A) e saldo é 2100−1800=300 (B).",
      "Correta. CV=15×60=900 (D); CT=1800 (C); CM=30 (A); saldo=300 (B). Assim, C, D, A, B.",
      "Incorreta. As duas primeiras associações estão invertidas: o custo total inclui o fixo e vale 1800, enquanto o variável vale 900.",
      "Incorreta. O total e o custo médio estão corretos, mas 300 é saldo do teto e 900 é custo variável total."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-11-005-08",
      "moduleId": "MAT-11",
      "subtopicId": "MAT-11-005",
      "topic": "Custos e orçamento em problemas administrativos",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Dois fornecedores hipotéticos cobram A: R$ 360 fixos + R$ 18 por unidade; B: R$ 600 fixos + R$ 12 por unidade. Para quantidades inteiras, a partir de quantas unidades B fica estritamente mais barato?",
      "options": [
        "40",
        "39",
        "41",
        "60"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Há igualdade em 40; não é estritamente menor.",
        "Incorreta: A ainda tem menor custo em 39.",
        "Correta: 600+12q<360+18q equivale a 240<6q, ou q>40. Menor inteiro=41.",
        "Incorreta: B já é mais barato antes de 60."
      ],
      "explanation": "600+12q<360+18q equivale a 240<6q, ou q>40. Menor inteiro=41.",
      "concept": "A diferença de custos fixos é compensada pela economia unitária.",
      "trap": "Incluir a quantidade de empate em desigualdade estrita.",
      "examTip": "Resolva a desigualdade e teste os inteiros vizinhos.",
      "newExample": "A=100+8q, B=160+5q: B é menor a partir de 21.",
      "challenge": "A=200+10q, B=350+5q: B menor a partir de?",
      "desafioResposta": "31 unidades.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-11-005-08",
    "optionComments": [
      "Incorreta. Em q=40, A=360+720=1080 e B=600+480=1080. A igualdade não satisfaz a condição estritamente mais barato.",
      "Incorreta. Em q=39, A=1062 e B=1068; B ainda custa seis reais a mais, não é a opção mais barata.",
      "Correta. B<A implica 600+12q<360+18q, ou 240<6q, portanto q>40. O menor inteiro é 41.",
      "Incorreta. Em 60 unidades B é mais barato, mas não é o primeiro inteiro a satisfazer a desigualdade; isso ocorre já em 41."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-001-02",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-001",
      "topic": "Variáveis e tradução algébrica de problemas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma caixa contém x lápis. Há três caixas idênticas e mais 7 lápis avulsos. Qual expressão representa o total?",
      "options": [
        "3(x+7)",
        "x+21",
        "7x+3",
        "3x+7"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Multiplica também os sete lápis avulsos por três indevidamente.",
        "Incorreta: Confunde quantidade de caixas com valor a somar após x.",
        "Incorreta: Troca os papéis dos coeficientes e das parcelas.",
        "Correta: Três caixas com x lápis cada geram 3x unidades; os 7 avulsos entram como soma: 3x+7."
      ],
      "explanation": "Três caixas com x lápis cada geram 3x unidades; os 7 avulsos entram como soma: 3x+7.",
      "concept": "Uma variável representa um valor desconhecido ou que pode mudar. “O triplo de x menos 4” é 3x−4; “o triplo de (x menos 4)” é 3(x−4).",
      "trap": "Identifique quais quantidades se repetem e quais são acrescentadas uma única vez.",
      "examTip": "Parênteses são decisivos: “a soma, multiplicada por três” é 3(x+5), não 3x+5.",
      "newExample": "Se x é o número de caixas, e cada caixa tem 6 livros, há 6x livros no total.",
      "challenge": "Se há x caixas com 6 livros cada e mais três livros avulsos, qual expressão representa o total?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-12-001-02",
    "optionComments": [
      "Incorreta. 3(x+7)=3x+21, contando os sete lápis avulsos três vezes, embora sejam acrescentados uma única vez ao total.",
      "Incorreta. x+21 considera apenas uma caixa com x lápis e triplica os avulsos; as três caixas deveriam contribuir com 3x.",
      "Incorreta. 7x+3 troca o número de caixas e a quantidade avulsa: há três grupos de x, não sete grupos.",
      "Correta. Três caixas idênticas contêm x+x+x=3x lápis; acrescentando sete avulsos, obtém-se 3x+7."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-001-03",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-001",
      "topic": "Variáveis e tradução algébrica de problemas",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Se x é o preço de um caderno, o custo de quatro cadernos e duas canetas de R$ 3 cada é ____. Para x=R$ 7, o valor total é ____.",
      "options": [
        "4x+6; R$ 34",
        "4(x+6); R$ 52",
        "x+12; R$ 19",
        "4x+3; R$ 31"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Quatro cadernos custam 4x; duas canetas custam 2×3=R$ 6. Logo 4x+6 e, para x=7, 28+6=R$ 34.",
        "Incorreta: Multiplica todo o gasto com canetas por quatro indevidamente.",
        "Incorreta: Não multiplica o preço do caderno pela quantidade de quatro.",
        "Incorreta: Conta apenas uma caneta, quando foram compradas duas."
      ],
      "explanation": "Quatro cadernos custam 4x; duas canetas custam 2×3=R$ 6. Logo 4x+6 e, para x=7, 28+6=R$ 34.",
      "concept": "Uma variável representa um valor desconhecido ou que pode mudar. “O triplo de x menos 4” é 3x−4; “o triplo de (x menos 4)” é 3(x−4).",
      "trap": "A quantidade multiplica o preço correspondente, não o total de itens diferentes.",
      "examTip": "Parênteses são decisivos: “a soma, multiplicada por três” é 3(x+5), não 3x+5.",
      "newExample": "Se a idade atual é a, daqui a três anos será a+3; três anos atrás era a−3.",
      "challenge": "Se a pessoa tem a anos, qual será sua idade daqui a dez anos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-12-001-03",
    "optionComments": [
      "Correta. Quatro cadernos custam 4x e duas canetas custam 6; para x=7, 4×7+6=34 reais.",
      "Incorreta. 4(x+6) multiplica também o custo das duas canetas por quatro, contando oito canetas em vez de duas.",
      "Incorreta. x+12 não representa quatro cadernos nem o custo de duas canetas; o termo do caderno deve ser 4x e a constante 6.",
      "Incorreta. 4x+3 contabiliza quatro cadernos e somente uma caneta, omitindo os três reais da segunda."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-001-04",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-001",
      "topic": "Variáveis e tradução algébrica de problemas",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um depósito guarda 5 caixas com a mesma quantidade x de envelopes e mais 12 envelopes soltos. Depois de distribuir 17 envelopes, quantos restam, em função de x?",
      "options": [
        "5(x−5)",
        "5x−5",
        "5x+29",
        "5x−17"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Multiplica por cinco a redução de cinco, distorcendo a quantidade inicial.",
        "Correta: Quantidade inicial=5x+12. Após distribuir 17, o restante é 5x+12−17=5x−5.",
        "Incorreta: Soma indevidamente os 17 envelopes distribuídos aos do depósito.",
        "Incorreta: Desconsidera os 12 envelopes soltos que existiam inicialmente."
      ],
      "explanation": "Quantidade inicial=5x+12. Após distribuir 17, o restante é 5x+12−17=5x−5.",
      "concept": "Uma variável representa um valor desconhecido ou que pode mudar. “O triplo de x menos 4” é 3x−4; “o triplo de (x menos 4)” é 3(x−4).",
      "trap": "Some os envelopes soltos antes de subtrair o que foi distribuído.",
      "examTip": "Parênteses são decisivos: “a soma, multiplicada por três” é 3(x+5), não 3x+5.",
      "newExample": "Uma tarifa fixa de R$ 12 mais R$ 4 por uso gera a expressão C(n)=12+4n.",
      "challenge": "Na tarifa C(n)=12+4n, quanto se paga por 6 utilizações?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-12-001-04",
    "optionComments": [
      "Incorreta. 5(x−5)=5x−25 subtrai cinco unidades de cada caixa, mas a variação líquida total de envelopes é −5.",
      "Correta. O estoque inicial é 5x+12; retirando 17, obtém-se 5x+12−17=5x−5.",
      "Incorreta. 5x+29 soma 12 e 17, mas a distribuição é uma retirada de 17, não uma entrada.",
      "Incorreta. 5x−17 ignora os doze envelopes soltos que integravam o estoque inicial."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-001-06",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-001",
      "topic": "Variáveis e tradução algébrica de problemas",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma gráfica cobra taxa única de R$ f por pedido e R$ p por página. Uma secretaria fará dois pedidos iguais, cada um com n páginas. O fornecedor oferece reduzir em 10% apenas o valor das páginas em ambos. Qual expressão é o custo total?",
      "options": [
        "1,8(f+np)",
        "2f+1,8np",
        "f+1,8np",
        "2(f+np)−0,1np"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Desconta 10% também das duas taxas fixas.",
        "Correta: São duas taxas inteiras e 90% do valor das 2n páginas.",
        "Incorreta: Cobra apenas uma taxa, embora haja dois pedidos.",
        "Incorreta: Subtrai desconto sobre um único pedido de páginas."
      ],
      "explanation": "Cada pedido custa f+0,9np. Somando os dois, 2(f+0,9np)=2f+1,8np.",
      "concept": "O preço variável e a taxa fixa são parcelas distintas; o desconto incide apenas na parcela indicada.",
      "trap": "Aplicar o percentual ao total ou esquecer a repetição da taxa.",
      "examTip": "Separe parcelas fixas e variáveis antes de aplicar percentuais.",
      "newExample": "Três serviços com taxa de 20 e custo variável 50, desconto de 20% apenas no variável: 3(20+40)=180.",
      "challenge": "Dois pedidos com f=15, p=2, n=20. Qual o custo com a oferta?",
      "desafioResposta": "2×15+1,8×2×20=102.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-001-06",
    "optionComments": [
      "Incorreta. 1,8(f+np) aplica o desconto também às duas taxas fixas, mas apenas o componente das páginas pode ser reduzido.",
      "Correta. Cada pedido custa f+0,9np; dois pedidos totalizam 2f+1,8np, preservando integralmente as duas taxas fixas.",
      "Incorreta. f+1,8np desconta corretamente as páginas, mas inclui apenas uma taxa fixa apesar dos dois pedidos independentes.",
      "Incorreta. 2(f+np)−0,1np desconta 10% das páginas de apenas um pedido; o desconto total é 0,2np."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-001-08",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-001",
      "topic": "Variáveis e tradução algébrica de problemas",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Em um concurso de produtividade, A digitaliza x documentos; B digitaliza 25% a mais que A; C digitaliza 20 documentos a menos que B. Considere x≥16, múltiplo de 4. Analise:\nI. O total é 3,5x−20.\nII. C digitaliza mais que A se x>80.\nIII. B digitaliza 25% a mais que C para todo x admissível.\nQuais estão corretas?",
      "options": [
        "I e III, apenas",
        "II e III, apenas",
        "I, II e III",
        "I e II, apenas"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: III não é geral: a diferença B−C é fixa em 20.",
        "Incorreta: I é correta e III é falsa.",
        "Incorreta: III transforma uma diferença fixa em razão fixa.",
        "Correta: B=1,25x; C=1,25x−20; soma=3,5x−20 e C>A quando 0,25x>20."
      ],
      "explanation": "I: x+1,25x+1,25x−20=3,5x−20. II: 1,25x−20>x equivale a x>80. III: para x=80, B=100 e C=80, mas x=100 dá B=125 e C=105, cuja diferença relativa é 20/105, não 25%.",
      "concept": "Comparar expressões requer observar o domínio e distinguir diferenças fixas de percentuais.",
      "trap": "Generalizar uma relação percentual que vale apenas em uma situação.",
      "examTip": "Para refutar uma afirmação universal, basta um contraexemplo admissível.",
      "newExample": "Se P=2y+3 e Q=y+8, P>Q quando y>5.",
      "challenge": "Para x=120, quanto C excede A?",
      "desafioResposta": "C−A=0,25×120−20=10.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-001-08",
    "optionComments": [
      "Incorreta. I é verdadeira, mas III é falsa em geral: para x=100, B=125 e C=105, diferença relativa de 20/105. II também é verdadeira.",
      "Incorreta. II é verdadeira, pois 1,25x−20>x equivale a x>80, mas III é falsa e I também é verdadeira.",
      "Incorreta. I e II são verdadeiras, mas III não vale para todo x admissível: a diferença fixa de 20 não representa sempre 25% de C.",
      "Correta. A=x, B=1,25x, C=1,25x−20; a soma é 3,5x−20 e C>A se x>80. III é falsa pelo contraexemplo x=100."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-002-02",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-002",
      "topic": "Operações e redução de termos semelhantes",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual a forma reduzida da expressão 8x−3+2x+7−5x?",
      "options": [
        "5x+4",
        "5x−10",
        "15x+4",
        "5x+10"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Agrupe coeficientes de x: 8+2−5=5. Agrupe constantes: −3+7=4. Resultado 5x+4.",
        "Incorreta: Subtrai constantes incorretamente ou troca seus sinais.",
        "Incorreta: Soma todos os coeficientes ignorando o termo −5x.",
        "Incorreta: Calcula constantes como se ambas fossem positivas."
      ],
      "explanation": "Agrupe coeficientes de x: 8+2−5=5. Agrupe constantes: −3+7=4. Resultado 5x+4.",
      "concept": "Termos semelhantes possuem a mesma parte literal com os mesmos expoentes; 3x−5x=−2x, mas x e x² não são semelhantes.",
      "trap": "Conserve os sinais próprios de cada termo durante a redução.",
      "examTip": "Organize os termos por parte literal e expoente. Não misture constantes com coeficientes ou x com x².",
      "newExample": "Somando 7x−3x+5, obtemos 4x+5; a constante não é somada aos coeficientes de x.",
      "challenge": "Simplifique 6x−2x+9.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-12-002-02",
    "optionComments": [
      "Correta. Os coeficientes lineares somam 8+2−5=5 e as constantes −3+7=4; a forma reduzida é 5x+4.",
      "Incorreta. O coeficiente de x é 5, mas −3+7=4, não −10; a constante resulta de adição de números com sinais opostos.",
      "Incorreta. 15x resulta de somar o módulo de −5 em vez de subtraí-lo; o coeficiente correto é 5.",
      "Incorreta. O coeficiente de x está correto, mas 10 seria a soma dos módulos de 3 e 7; com sinais, o resultado é 4."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-002-03",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-002",
      "topic": "Operações e redução de termos semelhantes",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. 2a+5a=7a. II. 4x²−x²=3x². III. 3x+2x²=5x³. Qual sequência?",
      "options": [
        "V, V, V",
        "V, V, F",
        "V, F, V",
        "F, V, V"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: III é falsa: a soma não gera x³.",
        "Correta: I e II apenas somam coeficientes de termos semelhantes. III é falsa porque x e x² não são semelhantes e seus expoentes não se somam na adição.",
        "Incorreta: II é verdadeira e III é falsa; não há multiplicação.",
        "Incorreta: I é verdadeira, pois ambos os termos têm a mesma variável a."
      ],
      "explanation": "I e II apenas somam coeficientes de termos semelhantes. III é falsa porque x e x² não são semelhantes e seus expoentes não se somam na adição.",
      "concept": "Termos semelhantes possuem a mesma parte literal com os mesmos expoentes; 3x−5x=−2x, mas x e x² não são semelhantes.",
      "trap": "Expoentes somam em multiplicação de potências de mesma base, não em soma de termos.",
      "examTip": "Organize os termos por parte literal e expoente. Não misture constantes com coeficientes ou x com x².",
      "newExample": "Em 2a+3b−a+4b, reduza somente semelhantes: a+7b.",
      "challenge": "Em 4a+5b−a−2b, qual resultado após reduzir termos semelhantes?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-12-002-03",
    "optionComments": [
      "Incorreta. I e II são verdadeiras, mas III é falsa: a soma de 3x e 2x² não produz 5x³ porque os termos não são semelhantes.",
      "Correta. I soma coeficientes de a; II subtrai coeficientes de x²; III é falsa porque adição de termos de graus diferentes não soma expoentes.",
      "Incorreta. I é verdadeira, porém II também: 4x²−x²=3x². III é falsa pela diferença entre as partes literais.",
      "Incorreta. II é verdadeira, mas I também, pois 2a+5a=7a; III não é válida porque x e x² são termos não semelhantes."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-002-04",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-002",
      "topic": "Operações e redução de termos semelhantes",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma fórmula de estoque usa a expressão 3x²+5x−2x²+7−3x+1. Qual é sua forma reduzida?",
      "options": [
        "x²+2x+6",
        "5x²+8x+8",
        "x²+2x+8",
        "x²+8x+8"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Ignora uma unidade na soma das constantes.",
        "Incorreta: Ignora a subtração de 2x² no agrupamento.",
        "Correta: Termos quadráticos: 3x²−2x²=x²; lineares: 5x−3x=2x; constantes: 7+1=8.",
        "Incorreta: Soma coeficientes lineares sem considerar o sinal negativo."
      ],
      "explanation": "Termos quadráticos: 3x²−2x²=x²; lineares: 5x−3x=2x; constantes: 7+1=8.",
      "concept": "Termos semelhantes possuem a mesma parte literal com os mesmos expoentes; 3x−5x=−2x, mas x e x² não são semelhantes.",
      "trap": "Trate x², x e constantes como três grupos distintos.",
      "examTip": "Organize os termos por parte literal e expoente. Não misture constantes com coeficientes ou x com x².",
      "newExample": "5x²+2x−3x²+7x=2x²+9x; x² e x não são semelhantes.",
      "challenge": "Simplifique 8x²−3x²+4x−x.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-12-002-04",
    "optionComments": [
      "Incorreta. Os coeficientes de x² e x estão corretos, mas as constantes são 7+1=8, não 6.",
      "Incorreta. Somar módulos dos coeficientes negativos produz 5x² e 8x incorretamente; é necessário respeitar as subtrações.",
      "Correta. Agrupando termos semelhantes: (3−2)x²+(5−3)x+(7+1)=x²+2x+8.",
      "Incorreta. O termo quadrático e a constante estão corretos, mas 5x−3x=2x, e não 8x."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-002-06",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-002",
      "topic": "Operações e redução de termos semelhantes",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma planilha calcula o saldo S=(5x²−2xy+3y²)−[2x²−(4xy−y²)]+(−3x²+xy). Qual é a forma reduzida?",
      "options": [
        "3xy+2y²",
        "−5xy+4y²",
        "3xy+4y²",
        "6x²+3xy+2y²"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Os termos x² se anulam; xy tem coeficiente −2+4+1=3; y² tem 3−1=2.",
        "Incorreta: Inverte o sinal dos termos internos de forma incorreta.",
        "Incorreta: Mantém +y² ao retirar o colchete; ele passa a −y².",
        "Incorreta: Soma 3x² finais como positivo, quando são negativos."
      ],
      "explanation": "Colchete=2x²−4xy+y². Ao subtraí-lo: −2x²+4xy−y². Somando −3x²+xy, os coeficientes são 5−2−3=0, −2+4+1=3 e 3−1=2.",
      "concept": "Mais de um nível de agrupamento exige tratar os sinais de dentro para fora.",
      "trap": "A dupla negação interna não muda todos os sinais da mesma maneira.",
      "examTip": "Reescreva cada bloco em uma linha; confira cada monômio separadamente.",
      "newExample": "4a−[2a−(a−3)]=4a−(a+3)=3a−3.",
      "challenge": "Reduza 6u−[3u−(2u−4)]−u.",
      "desafioResposta": "6u−(u+4)−u=4u−4.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-002-06",
    "optionComments": [
      "Correta. O colchete é 2x²−4xy+y²; subtraindo-o e somando o último parêntese, os coeficientes são 0, 3 e 2: 3xy+2y².",
      "Incorreta. −5xy+4y² decorre de não inverter adequadamente os sinais do colchete: −2xy+4xy+xy=3xy e 3y²−y²=2y².",
      "Incorreta. O coeficiente de xy está correto, mas o termo +y² dentro do colchete é subtraído, produzindo 3y²−y²=2y².",
      "Incorreta. Os termos quadráticos se anulam: 5x²−2x²−3x²=0, não 6x²; restam 3xy+2y²."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT061_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut061(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-061 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-061 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-061 contém IDs órfãos');return result;}
