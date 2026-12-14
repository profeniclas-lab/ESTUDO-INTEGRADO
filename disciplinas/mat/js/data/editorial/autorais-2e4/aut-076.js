// AUT-076: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-RAC-14-004-02",
      "moduleId": "RAC-14",
      "subtopicId": "RAC-14-004",
      "topic": "Grades, matrizes e posições",
      "type": "classica",
      "difficulty": "media",
      "stem": "Em uma matriz de três linhas e quatro colunas, o elemento na linha 2 e coluna 3 segue a regra a(i,j)=2i+j. Qual é seu valor?",
      "options": [
        "5",
        "6",
        "7",
        "8"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 5 corresponde a somar 2+3 sem multiplicar i por 2.",
        "Incorreta: 6 corresponde a multiplicar os índices 2×3.",
        "Correta: Substituindo os índices, a(2,3)=2×2+3=7.",
        "Incorreta: 8 não resulta da expressão 2i+j com i=2 e j=3."
      ],
      "explanation": "Substituindo os índices, a(2,3)=2×2+3=7. A regra utilizada é: Em grades, (i,j) indica linha i e coluna j quando essa é a convenção explícita; a posição não é o mesmo que o valor. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Confundir endereço (2,3) com conteúdo a(2,3) da célula.",
      "newExample": "Em grade 3×3, posição (linha 2,coluna 3) é a célula mais à direita da linha central.",
      "challenge": "Qual é a célula da segunda linha e primeira coluna numa matriz 3×3?",
      "concept": "Em grades, (i,j) indica linha i e coluna j quando essa é a convenção explícita; a posição não é o mesmo que o valor.",
      "examTip": "Anote (linha,coluna) e a regra de índices. Diferencie mover para baixo de mover para a direita.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-14-004-02",
    "optionComments": [
      "Incorreta. 5 resulta da soma dos índices 2+3, mas a regra atribui peso 2 à linha. É preciso calcular 2×2+3.",
      "Incorreta. 6 é o produto dos índices 2×3; a regra não multiplica linha por coluna, e sim soma a coluna ao dobro da linha.",
      "Correta. O primeiro índice indica a linha i=2 e o segundo a coluna j=3. Logo a(2,3)=2×2+3=7, posição válida na matriz 3×4.",
      "Incorreta. 8 corresponderia, por exemplo, a(2,4)=2×2+4. A coluna indicada é 3, de modo que o valor é 7."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-14-004-03",
      "moduleId": "RAC-14",
      "subtopicId": "RAC-14-004",
      "topic": "Grades, matrizes e posições",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Numa matriz 3×3, associe: 1. célula um passo abaixo de (1,2); 2. célula uma coluna à esquerda de (3,3); 3. célula uma linha acima de (2,1). Resultados: A. (1,1); B. (2,2); C. (3,2).",
      "options": [
        "1-B, 2-C, 3-A",
        "1-A, 2-C, 3-B",
        "1-C, 2-B, 3-A",
        "1-B, 2-A, 3-C"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Abaixo de (1,2) é (2,2); esquerda de (3,3) é (3,2); acima de (2,1) é (1,1).",
        "Incorreta: O movimento abaixo não reduz o índice da linha.",
        "Incorreta: Esquerda altera a coluna, não a linha.",
        "Incorreta: Acima de (2,1) resulta em (1,1), e não (3,2)."
      ],
      "explanation": "Abaixo de (1,2) é (2,2); esquerda de (3,3) é (3,2); acima de (2,1) é (1,1).",
      "trap": "Trocar linha com coluna em movimentos relativos.",
      "newExample": "Uma matriz 2×2 com linhas [1,2] e [3,4] possui elemento a₂₁=3.",
      "challenge": "Quantas células há numa grade 6×7?",
      "concept": "Em grades, (i,j) indica linha i e coluna j quando essa é a convenção explícita; a posição não é o mesmo que o valor.",
      "examTip": "Anote (linha,coluna) e a regra de índices. Diferencie mover para baixo de mover para a direita.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-14-004-03",
    "optionComments": [
      "Correta. Descer aumenta a linha: (1,2)→(2,2), B. Ir à esquerda diminui a coluna: (3,3)→(3,2), C. Subir diminui a linha: (2,1)→(1,1), A.",
      "Incorreta. O primeiro movimento conserva a coluna 2 e aumenta a linha para 2, portanto é B, não A. O terceiro conserva a coluna 1 e reduz a linha para 1, portanto A.",
      "Incorreta. 1-C mudaria a linha em dois passos, não um. 2-B mudaria tanto linha quanto coluna; andar à esquerda conserva a linha 3, dando C. 3-A está correto.",
      "Incorreta. 1-B está correto. O segundo movimento conserva a linha 3 e reduz a coluna para 2, dando C; o terceiro reduz a linha 2 para 1, conservando a coluna 1, dando A."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-14-004-04",
      "moduleId": "RAC-14",
      "subtopicId": "RAC-14-004",
      "topic": "Grades, matrizes e posições",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma tabela 4×4 tem regra a(i,j)=3i−2j. Qual é a soma dos valores nas posições (2,3), (3,2) e (4,1)?",
      "options": [
        "10",
        "12",
        "15",
        "16"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 10 omite as duas primeiras células.",
        "Incorreta: 12 não soma 0+5+10 corretamente.",
        "Correta: a(2,3)=6−6=0, a(3,2)=9−4=5 e a(4,1)=12−2=10. A soma é 0+5+10=15.",
        "Incorreta: 16 excede a soma correta em uma unidade."
      ],
      "explanation": "a(2,3)=6−6=0, a(3,2)=9−4=5 e a(4,1)=12−2=10. A soma é 0+5+10=15.",
      "trap": "Aplicar a expressão por índice sem conferir a soma final.",
      "newExample": "Numa grade com 4 linhas e 5 colunas, existem 4×5=20 células.",
      "challenge": "Se a matriz é lida por linhas, qual elemento vem após a₁₃ de uma grade 2×3?",
      "concept": "Em grades, (i,j) indica linha i e coluna j quando essa é a convenção explícita; a posição não é o mesmo que o valor.",
      "examTip": "Anote (linha,coluna) e a regra de índices. Diferencie mover para baixo de mover para a direita.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-14-004-04",
    "optionComments": [
      "Incorreta. 10 é somente a contribuição de (4,1). A posição (3,2) acrescenta 5 e (2,3) acrescenta zero; a soma não pode omitir o 5.",
      "Incorreta. 12 não é a soma dos valores calculados: 3×2−2×3=0, 3×3−2×2=5 e 3×4−2×1=10.",
      "Correta. Aplicando a regra a cada par na ordem linha, coluna: a(2,3)=0, a(3,2)=5 e a(4,1)=10. A soma solicitada é 0+5+10=15.",
      "Incorreta. 16 excede a soma em uma unidade. O termo 3i−2j deve ser avaliado em cada posição antes da adição, produzindo 0, 5 e 10."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-14-005-03",
      "moduleId": "RAC-14",
      "subtopicId": "RAC-14-005",
      "topic": "Interpretação de esquemas e fluxogramas",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Fluxograma: entrada x=8. Se x≥8, faça x←x−3; senão, x←2x. Depois, se x é ímpar, faça x←x+4; senão, x←x/2. Analise: I. Após o primeiro teste, x=5. II. Após o segundo, x=9. III. A saída é 4.",
      "options": [
        "V, V, F",
        "V, F, V",
        "F, V, F",
        "V, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Como 8≥8, x=5. Sendo 5 ímpar, x=5+4=9. Logo I e II verdadeiras e III falsa.",
        "Incorreta: II é verdadeira, pois 5 é ímpar e recebe acréscimo 4.",
        "Incorreta: I é verdadeira, pois x começa em 8 e subtrai 3.",
        "Incorreta: A saída não é 4, e sim 9."
      ],
      "explanation": "Como 8≥8, x=5. Sendo 5 ímpar, x=5+4=9. Logo I e II verdadeiras e III falsa.",
      "trap": "Não usar o valor atualizado no segundo teste.",
      "newExample": "Em uma sequência de comandos x=3→x×2→x−1, a saída é 5.",
      "challenge": "Um ciclo “enquanto x<10” para em x=10 ou executa outra vez?",
      "concept": "Fluxogramas descrevem operações e decisões em ordem; cada condição determina qual ramo executar.",
      "examTip": "Anote o valor atualizado ao lado de cada bloco. Atenção a > versus ≥ e ao ramo verdadeiro/falso.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-14-005-03",
    "optionComments": [
      "Correta. O símbolo ≥ inclui a igualdade: com entrada 8, escolhe-se x−3, obtendo 5. O segundo teste usa o valor atualizado, ímpar, e soma 4, obtendo 9. I e II verdadeiras; III falsa.",
      "Incorreta. II é verdadeira: o resultado 5 do primeiro teste é ímpar, logo segue-se o ramo x+4, que produz 9. A saída não é 4.",
      "Incorreta. I é verdadeira porque 8 satisfaz x≥8, inclusive na fronteira; aplica-se 8−3=5, não o ramo 2x.",
      "Incorreta. III é falsa: após obter 5, o teste de paridade encaminha ao ramo de adição, não ao de divisão. O valor final é 9."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-09-002-02",
      "moduleId": "MAT-09",
      "subtopicId": "MAT-09-002",
      "topic": "Juros simples e descontos",
      "type": "vfseq",
      "difficulty": "media",
      "stem": "Julgue as proposições sobre juros simples de taxa constante: I. Dobrar o prazo dobra os juros, mantendo capital e taxa. II. O juro de cada mês aumenta porque é incorporado ao capital para o mês seguinte. III. Dobrar o capital dobra os juros, mantendo taxa e prazo. Qual a sequência?",
      "options": [
        "V, F, F",
        "V, F, V",
        "V, V, F",
        "F, F, V"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: III é verdadeira: J é proporcional a C.",
        "Correta: I e III decorrem da proporcionalidade de J=C×i×n. II descreve juros compostos, não simples.",
        "Incorreta: II é falsa e III verdadeira; juros simples não geram juro sobre juro.",
        "Incorreta: I é verdadeira: J é proporcional a n."
      ],
      "explanation": "I e III decorrem da proporcionalidade de J=C×i×n. II descreve juros compostos, não simples.",
      "concept": "No regime simples, J(n)=C×i×n é linear em n: cada período rende exatamente C×i, sem juros sobre juros.",
      "trap": "Distinguir linearidade de capitalização periódica.",
      "examTip": "Em problemas inversos, isole a incógnita na equação antes de inserir os números.",
      "newExample": "Juros de R$ 150 sobre R$ 1.000 por 5 meses implicam taxa simples de 150/(1000×5)=3% ao mês.",
      "challenge": "Se juros são R$ 150, capital R$ 1.000 e prazo cinco meses, qual taxa mensal?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-09-002-02",
    "optionComments": [
      "Incorreta. III é verdadeira: em J=C·i·n, dobrar C com i e n fixos duplica J. A taxa constante incide sempre sobre o capital inicial.",
      "Correta. I e III são verdadeiras porque J=C·i·n é linear no prazo n e no capital C, mantendo os demais fatores fixos. II é falsa: incorporar juros ao capital caracteriza capitalização composta.",
      "Incorreta. II é falsa: o juro por período é C·i, constante nos juros simples. III é verdadeira porque o capital inicial é fator multiplicativo de J.",
      "Incorreta. I é verdadeira: J(2n)=C·i·2n=2J(n). Sem capitalização dos juros, o crescimento em relação ao prazo é linear."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-09-002-04",
      "moduleId": "MAT-09",
      "subtopicId": "MAT-09-002",
      "topic": "Juros simples e descontos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma operação hipotética rendeu R$ 720 de juros simples em nove meses, à taxa de 2% ao mês. Determine o capital inicialmente aplicado.",
      "options": [
        "R$ 3.600,00",
        "R$ 4.320,00",
        "R$ 8.000,00",
        "R$ 4.000,00"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: É uma tentativa de dividir por 20%, mas a taxa acumulada correta é 18%.",
        "Incorreta: Confunde capital com um múltiplo do montante ou do juro.",
        "Incorreta: Duplica o principal calculado corretamente.",
        "Correta: C=J/(i×n)=720/(0,02×9)=720/0,18=R$ 4.000. O montante seria R$ 4.720."
      ],
      "explanation": "C=J/(i×n)=720/(0,02×9)=720/0,18=R$ 4.000. O montante seria R$ 4.720.",
      "concept": "No regime simples, J(n)=C×i×n é linear em n: cada período rende exatamente C×i, sem juros sobre juros.",
      "trap": "Use o juro total e a taxa acumulada de 18%, não a taxa de um único mês.",
      "examTip": "Em problemas inversos, isole a incógnita na equação antes de inserir os números.",
      "newExample": "Se R$ 2.000 rendem R$ 240 a 4% por período, são necessários 240/(2000×0,04)=3 períodos.",
      "challenge": "Com taxa simples de 4% por período e três períodos, quanto rendem R$ 500?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-09-002-04",
    "optionComments": [
      "Incorreta. Com capital de 3.600, os juros seriam 3.600×0,02×9=648 reais. A taxa acumulada simples é 18%, não 20%.",
      "Incorreta. Aplicar 18% a 4.320 resultaria em 777,60 reais de juros, acima dos 720 informados; capital e juros são grandezas diferentes.",
      "Incorreta. 8.000 a 2% ao mês por nove meses geraria 1.440 reais de juros simples, o dobro do rendimento informado.",
      "Correta. Em J=C·i·n, prazo e taxa estão em meses. Assim C=720/(0,02×9)=720/0,18=4.000 reais. O montante é 4.720 reais."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-09-003-03",
      "moduleId": "MAT-09",
      "subtopicId": "MAT-09-003",
      "topic": "Juros simples e descontos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um capital de R$ 5.000 fica sujeito a juros simples de 3% ao bimestre durante um ano completo de doze meses. Qual o valor total dos juros?",
      "options": [
        "R$ 1.800,00",
        "R$ 900,00",
        "R$ 150,00",
        "R$ 600,00"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Conta doze períodos bimestrais no lugar de seis.",
        "Correta: Doze meses são seis bimestres. Juros simples: J=5.000×0,03×6=R$ 900.",
        "Incorreta: Aplica a taxa de apenas um bimestre.",
        "Incorreta: Confunde seis bimestres com quatro trimestres."
      ],
      "explanation": "Doze meses são seis bimestres. Juros simples: J=5.000×0,03×6=R$ 900.",
      "concept": "Em juros simples, taxas proporcionais para períodos de mesma convenção: 24% ao ano = 2% ao mês (12 meses/ano); n sempre na unidade de i.",
      "trap": "É necessário transformar o prazo para bimestres, unidade da taxa.",
      "examTip": "Cheque se o período da taxa coincide com o período n; documente convenções de dias quando houver.",
      "newExample": "Uma taxa simples de 0,5% ao mês durante 8 meses equivale a 4% no período.",
      "challenge": "Em juros simples, qual a taxa acumulada em 10 meses a 0,5% por mês?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-09-003-03",
    "optionComments": [
      "Incorreta. 1.800 reais resultariam de contar doze bimestres, equivalentes a 24 meses. O prazo de um ano contém apenas seis bimestres.",
      "Correta. A taxa de 3% é bimestral; doze meses correspondem a 12/2=6 períodos. J=5.000×0,03×6=900 reais, sem juros sobre juros.",
      "Incorreta. 150 reais são os juros de um único bimestre: 5.000×0,03. O capital permanece aplicado durante seis bimestres.",
      "Incorreta. 600 reais equivalem a quatro períodos de 3%, mas um ano contém seis bimestres, e não quatro."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-09-004-02",
      "moduleId": "MAT-09",
      "subtopicId": "MAT-09-004",
      "topic": "Juros simples e descontos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um título de valor nominal R$ 2.000 é antecipado em dois meses sob desconto comercial simples de 3% ao mês, sem tarifas. Qual valor é recebido?",
      "options": [
        "R$ 1.886,79",
        "R$ 1.940,00",
        "R$ 2.120,00",
        "R$ 1.880,00"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Emprega uma fórmula de desconto racional não pedida no enunciado.",
        "Incorreta: Desconta apenas um mês (R$ 60).",
        "Incorreta: Acrescenta os juros em vez de descontá-los do nominal.",
        "Correta: O desconto comercial simples é D=2.000×0,03×2=R$ 120; valor atual=2.000−120=R$ 1.880."
      ],
      "explanation": "O desconto comercial simples é D=2.000×0,03×2=R$ 120; valor atual=2.000−120=R$ 1.880.",
      "concept": "Desconto comercial simples: D_c=N×i×n; valor atual A_c=N−D_c. Desconto racional simples: A_r=N/(1+i×n); D_r=N−A_r.",
      "trap": "Valor recebido é valor nominal menos desconto, não valor nominal mais desconto.",
      "examTip": "Procure a expressão “por fora/comercial” ou “por dentro/racional” e identifique se a taxa incide em N ou A.",
      "newExample": "Desconto comercial simples: título de R$ 1.000, 2 meses antes, a 3% ao mês: desconto=R$ 60, valor líquido=R$ 940.",
      "challenge": "No desconto comercial de R$ 1.000 a 3% por dois meses, quanto seria recebido se faltasse apenas um mês?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-09-004-02",
    "optionComments": [
      "Incorreta. 1.886,79 reais aproximam 2.000/(1+0,03×2), fórmula do valor atual racional simples. O enunciado exige desconto comercial, calculado sobre o nominal.",
      "Incorreta. 1.940 reais descontam somente 60 reais, relativos a um mês. Dois meses à mesma taxa comercial geram 120 reais de desconto.",
      "Incorreta. 2.120 reais somam 120 ao nominal. Na antecipação por desconto comercial, o valor recebido é o nominal menos o desconto, não mais.",
      "Correta. No desconto comercial simples, D=N·d·n=2.000×0,03×2=120. O valor líquido sem tarifas é N−D=1.880 reais."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-09-004-03",
      "moduleId": "MAT-09",
      "subtopicId": "MAT-09-004",
      "topic": "Juros simples e descontos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um título de valor nominal R$ 5.000 é antecipado três meses pelo desconto comercial simples de 2% ao mês. Além do desconto, há tarifa fixa de R$ 40 deduzida no ato. Quanto o titular recebe?",
      "options": [
        "R$ 4.900,00",
        "R$ 4.600,00",
        "R$ 4.660,00",
        "R$ 4.700,00"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Aplica um desconto de apenas 2% e desconsidera prazo e tarifa.",
        "Incorreta: Superestima a dedução além do desconto de R$ 300 e da tarifa de R$ 40.",
        "Correta: O desconto é 5.000×0,02×3=R$ 300; valor após desconto, R$ 4.700. Deduzindo tarifa de R$ 40, recebe R$ 4.660.",
        "Incorreta: Ignora a tarifa adicional expressamente prevista."
      ],
      "explanation": "O desconto é 5.000×0,02×3=R$ 300; valor após desconto, R$ 4.700. Deduzindo tarifa de R$ 40, recebe R$ 4.660.",
      "concept": "Desconto comercial simples: D_c=N×i×n; valor atual A_c=N−D_c. Desconto racional simples: A_r=N/(1+i×n); D_r=N−A_r.",
      "trap": "Tarifa expressa é custo adicional ao desconto; não entra no cálculo percentual do título.",
      "examTip": "Procure a expressão “por fora/comercial” ou “por dentro/racional” e identifique se a taxa incide em N ou A.",
      "newExample": "Desconto racional simples de R$ 1.100 por 1 período a 10%: valor atual=1100/1,10=R$ 1.000.",
      "challenge": "No desconto racional de R$ 1.100 a 10% por período, qual é a diferença entre valor nominal e atual?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-09-004-03",
    "optionComments": [
      "Incorreta. 4.900 reais descontam apenas 100, equivalentes a 2% do nominal por um mês. Faltam dois meses de desconto e a tarifa de 40.",
      "Incorreta. 4.600 reais implicariam dedução total de 400. O desconto é 300 e a tarifa 40, totalizando apenas 340 reais.",
      "Correta. D=5.000×0,02×3=300 reais, calculado sobre o nominal. Após o desconto, restam 4.700; deduzindo a tarifa fixa de 40, recebe-se 4.660 reais.",
      "Incorreta. 4.700 reais correspondem ao nominal menos o desconto de 300. A tarifa de 40 também é deduzida no ato, reduzindo o crédito líquido."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-09-005-02",
      "moduleId": "MAT-09",
      "subtopicId": "MAT-09-005",
      "topic": "Juros simples e descontos",
      "type": "caso",
      "difficulty": "media",
      "stem": "Uma compra custa R$ 1.200 à vista. Na condição parcelada, exige entrada de R$ 300 e quatro parcelas de R$ 250. Qual o acréscimo NOMINAL do total parcelado frente ao preço à vista?",
      "options": [
        "R$ 100,00",
        "R$ 1.300,00",
        "R$ 300,00",
        "R$ 50,00"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Total a prazo=300+4×250=R$ 1.300. Diferença nominal sobre R$ 1.200 à vista: R$ 100.",
        "Incorreta: É o total parcelado, e não a diferença nominal solicitada.",
        "Incorreta: É o valor da entrada, que já faz parte do total pago.",
        "Incorreta: Subestima a diferença entre os dois totais."
      ],
      "explanation": "Total a prazo=300+4×250=R$ 1.300. Diferença nominal sobre R$ 1.200 à vista: R$ 100.",
      "concept": "Preço parcelado nominal = entrada + soma das parcelas. Acréscimo nominal = total parcelado − preço à vista.",
      "trap": "A pergunta solicita a diferença, não o total parcelado.",
      "examTip": "Não chame automaticamente a diferença dividida pelo preço de taxa de juros mensal; datas de parcelas importam.",
      "newExample": "À vista R$ 400 ou quatro parcelas de R$ 110: pagamento nominal parcelado R$ 440, diferença R$ 40.",
      "challenge": "Quanto se pagaria ao todo se as quatro parcelas fossem R$ 115?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-09-005-02",
    "optionComments": [
      "Correta. O desembolso nominal parcelado é 300+4×250=1.300 reais. Subtraindo o preço à vista de 1.200, o acréscimo nominal é 100 reais; não se descontam fluxos a valor presente.",
      "Incorreta. 1.300 reais é a soma dos pagamentos, não o acréscimo em relação ao preço à vista. A pergunta exige a diferença 1.300−1.200.",
      "Incorreta. 300 reais é a entrada, já incluída nos 1.300 pagos. Não representa, isoladamente, o custo adicional sobre o preço à vista.",
      "Incorreta. 50 reais implicariam total parcelado de 1.250, incompatível com entrada de 300 mais quatro parcelas de 250."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-09-005-03",
      "moduleId": "MAT-09",
      "subtopicId": "MAT-09-005",
      "topic": "Juros simples e descontos",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um capital de R$ 1.800 corresponde ao valor principal de uma operação a juros SIMPLES de 2% ao mês, com pagamento único em seis meses. Qual o valor nominal devido no vencimento?",
      "options": [
        "R$ 2.027,09",
        "R$ 2.160,00",
        "R$ 1.908,00",
        "R$ 2.016,00"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Usa capitalização composta, contrariando o regime especificado.",
        "Incorreta: Trata seis meses de 2% como um acréscimo total de 20%.",
        "Incorreta: Considera apenas três meses de juros.",
        "Correta: Juros simples J=1.800×0,02×6=R$ 216; total devido M=1.800+216=R$ 2.016."
      ],
      "explanation": "Juros simples J=1.800×0,02×6=R$ 216; total devido M=1.800+216=R$ 2.016.",
      "concept": "Preço parcelado nominal = entrada + soma das parcelas. Acréscimo nominal = total parcelado − preço à vista.",
      "trap": "Se o problema diz juros simples, o fator é 1+i×n e não (1+i)^n.",
      "examTip": "Não chame automaticamente a diferença dividida pelo preço de taxa de juros mensal; datas de parcelas importam.",
      "newExample": "Compra de R$ 600 com entrada de R$ 120 e duas parcelas de R$ 260 totaliza R$ 640; excede o preço à vista em R$ 40.",
      "challenge": "Se a entrada fosse R$ 120 e as duas parcelas R$ 240, haveria diferença nominal em relação aos R$ 600 à vista?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-09-005-03",
    "optionComments": [
      "Incorreta. O valor aproximado de 2.027,09 não corresponde à fórmula simples. Capitalizar mensalmente seria usar 1.800×1,02⁶, regime distinto do solicitado.",
      "Incorreta. 2.160 reais representam aumento de 360, ou 20% do principal. Em seis meses a 2% simples, a taxa acumulada é 12%.",
      "Incorreta. 1.908 reais incluem 108 de juros, equivalentes a três meses de 36 reais por mês. O prazo é seis meses.",
      "Correta. Em juros simples, J=1.800×0,02×6=216 reais. O pagamento único no vencimento é o montante M=C+J=2.016 reais."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-10-002-03",
      "moduleId": "MAT-10",
      "subtopicId": "MAT-10-002",
      "topic": "Juros compostos e capitalização",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um pagamento único de R$ 2.420 vence em dois anos, com taxa hipotética composta de 10% ao ano. Qual é o valor presente desse pagamento?",
      "options": [
        "R$ 2.200,00",
        "R$ 2.000,00",
        "R$ 1.936,00",
        "R$ 2.178,00"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Obtém valor que não recompõe R$ 2.420 após dois períodos a 10%.",
        "Correta: O fator acumulado é 1,10²=1,21. O valor presente é 2.420/1,21=R$ 2.000.",
        "Incorreta: Desconta 20% diretamente do valor futuro em vez de dividir por 1,21.",
        "Incorreta: Desconta 10% somente uma vez do valor futuro."
      ],
      "explanation": "O fator acumulado é 1,10²=1,21. O valor presente é 2.420/1,21=R$ 2.000.",
      "concept": "Montante M=C×(1+i)^n; valor presente C=M/(1+i)^n, assumindo taxa i por período e capitalização ao fim de cada período.",
      "trap": "Descapitalizar é dividir pelo fator acumulado, não descontar 20% do valor futuro.",
      "examTip": "Montante futuro conhecido: divida pelo fator acumulado. Capital inicial conhecido: multiplique por esse fator.",
      "newExample": "Um recebimento futuro de R$ 1.728 após três anos, a 20% anuais, equivale hoje a 1728/1,2³=R$ 1.000.",
      "challenge": "Qual o valor futuro de R$ 1.000 a 20% durante três períodos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-10-002-03",
    "optionComments": [
      "Incorreta. 2.200 reais são o valor presente de 2.420 a apenas um ano, pois 2.200×1,10=2.420. Para dois anos é preciso dividir pelo fator ao quadrado.",
      "Correta. O valor futuro é VP×(1+i)². Logo VP=2.420/1,10²=2.420/1,21=2.000 reais. A capitalização de dois anos recompõe exatamente 2.420.",
      "Incorreta. 1.936 reais resultam de 2.420×0,80, desconto linear de 20% sobre o futuro. A operação inversa da capitalização é a divisão por 1,21.",
      "Incorreta. 2.178 reais equivalem a 90% de 2.420. Descontar 10% do futuro não equivale sequer a dividir por 1,10, muito menos por 1,10²."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-10-002-04",
      "moduleId": "MAT-10",
      "subtopicId": "MAT-10-002",
      "topic": "Juros compostos e capitalização",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um capital hipotético de R$ 1.200 rende juros compostos de 5% ao mês durante três meses, sem retiradas nem taxas adicionais. Qual o montante ao término?",
      "options": [
        "R$ 1.389,15",
        "R$ 1.380,00",
        "R$ 1.386,00",
        "R$ 1.400,00"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: M=1.200×1,05³. Como 1,05³=1,157625, o montante é 1.200×1,157625=R$ 1.389,15.",
        "Incorreta: Calcula juros simples de 15% sobre o capital inicial.",
        "Incorreta: Arredonda indevidamente o fator acumulado antes do fim.",
        "Incorreta: Usa acréscimo aproximado de 16,67% sem justificativa."
      ],
      "explanation": "M=1.200×1,05³. Como 1,05³=1,157625, o montante é 1.200×1,157625=R$ 1.389,15.",
      "concept": "Montante M=C×(1+i)^n; valor presente C=M/(1+i)^n, assumindo taxa i por período e capitalização ao fim de cada período.",
      "trap": "Três meses de 5% geram 15,7625% em juros compostos, e não 15%.",
      "examTip": "Montante futuro conhecido: divida pelo fator acumulado. Capital inicial conhecido: multiplique por esse fator.",
      "newExample": "R$ 400 hoje, capitalizados a 5% por um período, tornam-se R$ 420; dividir por 1,05 recupera os R$ 400.",
      "challenge": "Se R$ 400 viram R$ 420 em um período, qual fator de capitalização foi utilizado?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-10-002-04",
    "optionComments": [
      "Correta. Em três meses, M=1.200×(1,05)³=1.200×1,157625=1.389,15 reais. Os juros de cada mês incidem sobre o saldo atualizado.",
      "Incorreta. 1.380 reais resultam de 1.200×(1+0,05×3), isto é, juros simples. O regime composto incorpora os juros a cada período.",
      "Incorreta. 1.386 reais implicariam fator 1,155, inferior ao fator exato 1,157625. Não se deve arredondar o fator acumulado antes de calcular o montante.",
      "Incorreta. 1.400 reais implicariam ganho de 200/1.200≈16,67%. A taxa efetiva acumulada exata é 15,7625%, sem justificativa para esse arredondamento."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-10-003-04",
      "moduleId": "MAT-10",
      "subtopicId": "MAT-10-003",
      "topic": "Juros compostos e capitalização",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um depósito hipotético de R$ 5.000 rende 2% AO TRIMESTRE em capitalização composta durante nove meses, sem aportes. Qual o total de juros ao término?",
      "options": [
        "R$ 612,08",
        "R$ 306,04",
        "R$ 300,00",
        "R$ 200,00"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Duplica os juros acumulados em três trimestres.",
        "Correta: Nove meses são três trimestres: juros=5.000×(1,02³−1)=5.000×0,061208=R$ 306,04.",
        "Incorreta: Usa taxa simples de 2% por três períodos: 6%.",
        "Incorreta: Conta somente dois trimestres ou usa taxa incorreta."
      ],
      "explanation": "Nove meses são três trimestres: juros=5.000×(1,02³−1)=5.000×0,061208=R$ 306,04.",
      "concept": "O expoente n é a quantidade de períodos de capitalização compatíveis com a taxa efetiva informada.",
      "trap": "O prazo trimestral é três períodos e a capitalização exige potência.",
      "examTip": "Escreva uma linha de tempo com os vencimentos da capitalização e conte os períodos antes de substituir na fórmula.",
      "newExample": "Se o período da taxa é trimestral, dois anos correspondem a oito capitalizações, não a duas.",
      "challenge": "Quantos períodos trimestrais existem em 18 meses?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-10-003-04",
    "optionComments": [
      "Incorreta. 612,08 reais são o dobro dos juros corretos. Nove meses contêm três trimestres; o fator acumulado é 1,02³ e não uma duplicação da remuneração.",
      "Correta. Nove meses equivalem a três trimestres. J=M−C=5.000×(1,02³−1)=5.000×0,061208=306,04 reais.",
      "Incorreta. 300 reais resultam de 5.000×0,02×3, fórmula simples. Os 6,04 adicionais decorrem da capitalização dos juros intermediários.",
      "Incorreta. 200 reais correspondem a 4% do principal, como dois períodos simples de 2%. O prazo correto são três trimestres compostos."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-10-004-02",
      "moduleId": "MAT-10",
      "subtopicId": "MAT-10-004",
      "topic": "Juros compostos e capitalização",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma taxa efetiva composta de 5% ao mês corresponde, em dois meses completos, a qual taxa bimestral equivalente?",
      "options": [
        "10,25%",
        "10%",
        "5,25%",
        "11%"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: O fator bimestral é 1,05²=1,1025; subtraia 1 e converta em porcentagem: 10,25%.",
        "Incorreta: Soma 5% duas vezes e ignora juros sobre juros.",
        "Incorreta: Acrescenta apenas 0,25 ponto percentual à taxa de um mês.",
        "Incorreta: Superestima o fator de dois períodos."
      ],
      "explanation": "O fator bimestral é 1,05²=1,1025; subtraia 1 e converta em porcentagem: 10,25%.",
      "concept": "Duas taxas i_a e i_b são equivalentes quando (1+i_a)^a=(1+i_b)^b no mesmo intervalo. Para m períodos iguais: i_eq=(1+i)^m−1.",
      "trap": "O segundo mês incide também sobre os juros incorporados do primeiro.",
      "examTip": "A alternativa igual à soma das taxas costuma ser a pegadinha; teste multiplicando os fatores.",
      "newExample": "Taxa composta de 10% por semestre gera taxa anual equivalente de 1,1²−1=21%.",
      "challenge": "Dois semestres consecutivos a 5% equivalem a qual taxa anual?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-10-004-02",
    "optionComments": [
      "Correta. Taxas efetivas equivalentes produzem o mesmo fator acumulado. Dois meses a 5% dão (1,05)²=1,1025; a taxa bimestral é 1,1025−1=10,25%.",
      "Incorreta. 10% é a soma aritmética das taxas mensais, aplicável ao modelo simples. Em capitalização composta há mais 0,25 ponto percentual pelo produto 0,05².",
      "Incorreta. 5,25% não incorpora os dois juros mensais de 5%. O fator acumulado inclui 0,05+0,05+0,0025, totalizando 10,25%.",
      "Incorreta. 11% exigiria fator 1,11. A composição exata de dois fatores 1,05 gera 1,1025, não 1,11."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT076_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut076(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-076 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-076 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-076 contém IDs órfãos');return result;}
