// AUT-080: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-06-004-03",
      "moduleId": "MAT-06",
      "subtopicId": "MAT-06-004",
      "topic": "Grandezas inversamente proporcionais",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue, com tarefas fixas e produtividades constantes: I. 4 máquinas em 9 h equivalem a 6 máquinas em 6 h. II. 5 pessoas em 8 dias equivalem a 10 pessoas em 16 dias. III. Dobrar a velocidade num trajeto fixo reduz o tempo pela metade. Sequência?",
      "options": [
        "F, F, V",
        "V, V, F",
        "V, F, V",
        "F, V, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: I é verdadeira porque ambos os produtos valem 36.",
        "Incorreta: II é falsa e III é verdadeira.",
        "Correta: I é verdadeira: 4×9=6×6=36. II é falsa: 5×8=40, mas 10×16=160. III é verdadeira, pois tempo=distância/velocidade.",
        "Incorreta: I é verdadeira e II é falsa."
      ],
      "explanation": "I é verdadeira: 4×9=6×6=36. II é falsa: 5×8=40, mas 10×16=160. III é verdadeira, pois tempo=distância/velocidade.",
      "concept": "Em uma tarefa fixa com mesmo rendimento por pessoa, n×t=k. Se o número de trabalhadores aumenta por fator c, o tempo diminui por esse fator.",
      "trap": "Aplicar igualdade de razões onde o correto é manter o produto constante.",
      "examTip": "Verifique se o produto das grandezas é constante e se o total de trabalho permanece fixo.",
      "newExample": "A 60 km/h, 120 km levam 2 h; a 120 km/h, levam 1 h.",
      "challenge": "Quanto tempo a mesma tarefa exigiria com 12 máquinas, se 4 máquinas usam 9 horas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-06-004-03",
    "optionComments": [
      "Incorreta. I é verdadeira: ambos os arranjos fornecem 36 máquina-horas (4·9=6·6). Com produtividade individual constante, representam o mesmo trabalho. II é falsa e III verdadeira.",
      "Incorreta. II é falsa: 5·8=40 pessoa-dias, mas 10·16=160, quatro vezes o trabalho. III é verdadeira porque, a distância fixa, t=d/v.",
      "Correta. I: 4·9=6·6=36. II: 5·8=40, diferente de 10·16=160. III: t=d/v e t'=d/(2v)=t/2. A sequência é V,F,V.",
      "Incorreta. I é verdadeira pela igualdade dos produtos máquina-horas. II é falsa porque duplicar a equipe, para trabalho fixo, reduz o prazo à metade: seriam 4 dias, não 16."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-06-004-04",
      "moduleId": "MAT-06",
      "subtopicId": "MAT-06-004",
      "topic": "Grandezas inversamente proporcionais",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um lote é produzido por 8 máquinas idênticas em 15 horas. Após um reforço, 12 máquinas idênticas ficam disponíveis desde o início da tarefa. Qual será o tempo estimado?",
      "options": [
        "7 h 30 min",
        "10 h",
        "18 h",
        "22 h 30 min"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 7h30min forneceriam apenas 90 máquina-horas, insuficientes.",
        "Correta: A quantidade de trabalho é 8×15=120 máquina-horas. Com 12 máquinas, tempo=120÷12=10 horas.",
        "Incorreta: 18 horas representariam 216 máquina-horas, trabalho excessivo.",
        "Incorreta: 22h30min aumentaria o prazo apesar do reforço de máquinas."
      ],
      "explanation": "A quantidade de trabalho é 8×15=120 máquina-horas. Com 12 máquinas, tempo=120÷12=10 horas.",
      "concept": "Em uma tarefa fixa com mesmo rendimento por pessoa, n×t=k. Se o número de trabalhadores aumenta por fator c, o tempo diminui por esse fator.",
      "trap": "Calcular sobre o prazo original sem preservar a quantidade total de trabalho.",
      "examTip": "Verifique se o produto das grandezas é constante e se o total de trabalho permanece fixo.",
      "newExample": "Se seis máquinas levam 8 horas, doze levam 4 horas na mesma tarefa.",
      "challenge": "E se apenas 10 máquinas estivessem disponíveis desde o início: qual seria o prazo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-06-004-04",
    "optionComments": [
      "Incorreta. 7h30min equivalem a 7,5 h; 12·7,5=90 máquina-horas. Faltariam 30 das 120 necessárias ao lote.",
      "Correta. A tarefa requer 8·15=120 máquina-horas. Dispondo de 12 máquinas iguais desde o início, 12t=120, então t=10 h. Quantidade de máquinas e tempo são inversamente proporcionais.",
      "Incorreta. 18 h com 12 máquinas forneceriam 216 máquina-horas, ultrapassando em 96 a exigência. O reforço diminui o prazo, não aumenta.",
      "Incorreta. 22,5 h decorrem de multiplicar 15 por 12/8, tratando a relação como direta. O correto é 15·8/12=10 h, pois o trabalho é fixo."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-23-002-02",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-002",
      "topic": "Média aritmética simples e ponderada",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Duas avaliações receberam notas 6 e 9, com pesos 2 e 3, respectivamente. Complete: a média ponderada é __ e a soma dos pesos é __.",
      "options": [
        "7,5 e 2",
        "7,8 e 5",
        "8,0 e 5",
        "7,8 e 3"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 7,5 é média simples das duas notas e a soma dos pesos não é 2.",
        "Correta: Média=(6×2+9×3)/(2+3)=(12+27)/5=39/5=7,8; a soma dos pesos vale 5.",
        "Incorreta: 8,0 não corresponde a 39/5.",
        "Incorreta: A média está correta, mas a soma dos pesos é 5, não 3."
      ],
      "explanation": "Média=(6×2+9×3)/(2+3)=(12+27)/5=39/5=7,8; a soma dos pesos vale 5.",
      "trap": "Esquecer de multiplicar cada nota por seu peso ou dividir pela quantidade de notas.",
      "newExample": "Notas 4 e 10 com pesos 1 e 2 têm média ponderada 24/3=8.",
      "challenge": "Se o peso da nota 6 fosse 3 e o da nota 9 fosse 2, qual seria a média?",
      "concept": "Média simples = soma dos valores / quantidade; ponderada = soma(valor×peso) / soma dos pesos.",
      "examTip": "Se o enunciado fornece quantidades de observações por categoria, use a média ponderada: pesos não são valores adicionais.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-23-002-02",
    "optionComments": [
      "Incorreta. 7,5 é a média simples (6+9)/2, que ignora o peso maior da nota 9. A soma dos pesos é 2+3=5, não 2.",
      "Correta. Multiplique cada nota pelo peso correspondente: 6·2+9·3=39. Divida pela soma dos pesos, 2+3=5. A média ponderada é 39/5=7,8 e o peso total é 5.",
      "Incorreta. 8,0 exigiria numerador 40 com denominador 5. O numerador verdadeiro é 12+27=39, logo a média exata é 7,8.",
      "Incorreta. 7,8 é a média correta, mas 3 é apenas o peso da segunda avaliação. O denominador inclui ambos os pesos: 5."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-23-002-04",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-002",
      "topic": "Média aritmética simples e ponderada",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "A média de cinco números é 12. Quatro deles são 8, 9, 10 e 13. Qual é o quinto número?",
      "options": [
        "15",
        "18",
        "20",
        "22"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 15 produziria soma total 55 e média 11.",
        "Incorreta: 18 produziria soma 58 e média 11,6.",
        "Correta: Soma necessária=5×12=60. Soma conhecida=8+9+10+13=40. O quinto número deve ser 60−40=20.",
        "Incorreta: 22 produziria soma 62 e média 12,4."
      ],
      "explanation": "Soma necessária=5×12=60. Soma conhecida=8+9+10+13=40. O quinto número deve ser 60−40=20.",
      "trap": "Confundir média com total, sem reconstruir a soma dos valores.",
      "newExample": "Três valores com média 10 somam 30; se dois são 7 e 8, o terceiro é 15.",
      "challenge": "Se a média dos mesmos cinco valores fosse 13, qual deveria ser o quinto?",
      "concept": "Média simples = soma dos valores / quantidade; ponderada = soma(valor×peso) / soma dos pesos.",
      "examTip": "Se o enunciado fornece quantidades de observações por categoria, use a média ponderada: pesos não são valores adicionais.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-23-002-04",
    "optionComments": [
      "Incorreta. As quatro parcelas conhecidas somam 40. Com 15, a soma seria 55 e a média 55/5=11, inferior a 12.",
      "Incorreta. 18 faria a soma 58 e a média 58/5=11,6. A média solicitada exige soma 60.",
      "Correta. Para média 12 em cinco observações, a soma é 5·12=60. As quatro conhecidas somam 40; a quinta é 60−40=20. A conferência 60/5=12 confirma.",
      "Incorreta. 22 faria a soma 62 e a média 62/5=12,4, acima do valor informado."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-23-003-02",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-003",
      "topic": "Mediana e moda",
      "type": "vfseq",
      "difficulty": "media",
      "stem": "Na lista ordenada 2, 4, 4, 6 e 10: I. A mediana é 4. II. A moda é 4. III. A média é 6. Indique a sequência V/F.",
      "options": [
        "V, V, F",
        "V, F, V",
        "F, V, F",
        "V, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A mediana é o terceiro valor (4), e a moda é 4. A média vale 26/5=5,2, não 6.",
        "Incorreta: A moda também é 4, pois se repete.",
        "Incorreta: A mediana é 4, pois ocupa a posição central.",
        "Incorreta: A terceira afirmação é falsa; a soma é 26 e não 30."
      ],
      "explanation": "A mediana é o terceiro valor (4), e a moda é 4. A média vale 26/5=5,2, não 6.",
      "trap": "Usar o maior número como base da média ou ignorar a soma das cinco observações.",
      "newExample": "Na lista 1,3,3,8, mediana=(3+3)/2=3, e moda=3.",
      "challenge": "Se o último valor 10 virar 20, o que ocorre com mediana, moda e média?",
      "concept": "Mediana é o centro da lista ordenada; com n par é a média dos dois centrais. Moda é o valor mais frequente.",
      "examTip": "Ordene os dados antes de calcular mediana; uma mediana de conjunto par pode não ser um dos valores observados.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-23-003-02",
    "optionComments": [
      "Correta. A lista tem cinco elementos, então a mediana é o terceiro, 4. A moda é 4, com duas ocorrências. A média é (2+4+4+6+10)/5=26/5=5,2; V,V,F.",
      "Incorreta. II é verdadeira: 4 ocorre duas vezes, mais que qualquer outro valor. III é falsa, pois a média é 5,2 e não 6.",
      "Incorreta. I é verdadeira: numa lista ordenada com cinco valores, a posição central é (5+1)/2=3, ocupada por 4.",
      "Incorreta. III é falsa: uma média de 6 exigiria soma 30; a soma observada é 26. Mediana e moda são ambas 4."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-23-004-02",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-004",
      "topic": "Amplitude e noções de dispersão",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma sequência contém os tempos 12, 12, 15, 25 e 30 minutos. Qual é a amplitude?",
      "options": [
        "12 minutos",
        "15 minutos",
        "18 minutos",
        "30 minutos"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 12 é o menor tempo, não a amplitude.",
        "Incorreta: 15 é um valor observado, não a diferença entre máximo e mínimo.",
        "Correta: A amplitude é 30−12=18 minutos. Repetições não alteram mínimo e máximo.",
        "Incorreta: 30 é o maior tempo isolado, não a amplitude."
      ],
      "explanation": "A amplitude é 30−12=18 minutos. Repetições não alteram mínimo e máximo.",
      "trap": "Tomar o maior elemento ou a média como se fosse a amplitude.",
      "newExample": "Nos valores 6,9,15, a amplitude é 15−6=9.",
      "challenge": "Se o tempo máximo passasse a 36, quanto seria a amplitude?",
      "concept": "Amplitude = valor máximo − valor mínimo. Desvio padrão e variância avaliam afastamento dos dados em relação à média.",
      "examTip": "Amplitude depende apenas do menor e maior elemento; séries com a mesma média podem ter dispersões bem diferentes.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-23-004-02",
    "optionComments": [
      "Incorreta. 12 minutos é o mínimo observado. A amplitude mede a extensão dos valores, obtida subtraindo o mínimo do máximo.",
      "Incorreta. 15 minutos é o terceiro valor ordenado (mediana), não a amplitude. A medida pedida depende dos extremos 12 e 30.",
      "Correta. A amplitude total é máximo menos mínimo: 30−12=18 minutos. Repetir o mínimo não altera os extremos nem a amplitude.",
      "Incorreta. 30 minutos é o máximo da lista. Como o mínimo não é zero, o máximo sozinho não expressa a amplitude; é necessário subtrair 12."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-23-004-03",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-004",
      "topic": "Amplitude e noções de dispersão",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Considere A=(8,10,12) e B=(2,10,18). I. As médias são iguais a 10. II. A amplitude de B é 16 e é maior que a de A. III. A igualdade das médias implica mesma dispersão. Assinale a sequência V/F.",
      "options": [
        "V, F, F",
        "V, V, V",
        "F, V, F",
        "V, V, F"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: II é verdadeira: 18−2=16 contra 12−8=4.",
        "Incorreta: III é falsa: as amplitudes são diferentes.",
        "Incorreta: I é verdadeira: (8+10+12)/3=(2+10+18)/3=10.",
        "Correta: Ambas as médias são 10; amplitudes A=4 e B=16. A mesma média não implica dispersões iguais."
      ],
      "explanation": "Ambas as médias são 10; amplitudes A=4 e B=16. A mesma média não implica dispersões iguais.",
      "trap": "Supor que média igual determina toda a distribuição dos dados.",
      "newExample": "Séries 9,10,11 e 0,10,20 têm a mesma média e amplitudes 2 e 20.",
      "challenge": "Quais seriam as amplitudes se somássemos 5 a cada valor das duas séries?",
      "concept": "Amplitude = valor máximo − valor mínimo. Desvio padrão e variância avaliam afastamento dos dados em relação à média.",
      "examTip": "Amplitude depende apenas do menor e maior elemento; séries com a mesma média podem ter dispersões bem diferentes.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-23-004-03",
    "optionComments": [
      "Incorreta. II é verdadeira: A tem amplitude 12−8=4 e B tem 18−2=16. A distribuição B possui maior extensão apesar de médias iguais.",
      "Incorreta. III é falsa: média igual não implica dispersão igual. Aqui os afastamentos em relação a 10 são ±2 em A e ±8 em B, evidenciando dispersões distintas.",
      "Incorreta. I é verdadeira: as somas de ambas as trincas são 30 e ambas têm três valores, então as médias são 10.",
      "Correta. I: as médias são 30/3=10. II: as amplitudes são 4 e 16, respectivamente. III é falsa: as medidas de tendência central não determinam a dispersão. V,V,F."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-16-002-03",
      "moduleId": "MAT-16",
      "subtopicId": "MAT-16-002",
      "topic": "Função afim e coeficientes",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Para f(x)=−3x+9, julgue: I. A função é decrescente. II. Seu zero é x=3. III. f(−1)=6. Qual a sequência V/F?",
      "options": [
        "V, V, F",
        "V, F, V",
        "F, V, V",
        "V, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Coeficiente −3 dá decrescimento; −3×3+9=0; mas f(−1)=3+9=12, não 6.",
        "Incorreta: O zero realmente é 3 porque −9+9=0.",
        "Incorreta: A função é decrescente, não crescente, pois a=−3.",
        "Incorreta: A terceira afirmação é falsa: f(−1)=12."
      ],
      "explanation": "Coeficiente −3 dá decrescimento; −3×3+9=0; mas f(−1)=3+9=12, não 6.",
      "trap": "Errar o produto de dois números negativos ao avaliar a função.",
      "newExample": "Para g(x)=−2x+8, g(−1)=10 e seu zero é 4.",
      "challenge": "Determine o sinal e o zero de h(x)=−5x+15.",
      "concept": "Função afim: f(x)=ax+b. O número a é a inclinação (taxa de variação por unidade de x), e b é f(0).",
      "examTip": "O zero de f(x) não é o termo independente b; é a solução da equação ax+b=0.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-16-002-03",
    "optionComments": [
      "Correta. O coeficiente angular −3 torna f decrescente. Resolver −3x+9=0 dá x=3. Ao substituir −1, f(−1)=−3·(−1)+9=12, não 6; V,V,F.",
      "Incorreta. II é verdadeira porque f(3)=−9+9=0. III é falsa: o produto de dois negativos vale +3, seguido da adição de 9.",
      "Incorreta. I é verdadeira: para cada aumento de uma unidade em x, f diminui 3 unidades. III também é falsa, pois f(−1)=12.",
      "Incorreta. III invalida a sequência: 6 seria f(1)=−3+9, não f(−1). As duas primeiras afirmações são verdadeiras."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-16-002-04",
      "moduleId": "MAT-16",
      "subtopicId": "MAT-16-002",
      "topic": "Função afim e coeficientes",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "A reta de uma função afim passa pelos pontos (0,4) e (2,10). Qual é o valor de f(5)?",
      "options": [
        "15",
        "17",
        "19",
        "21"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 15 considera só a parte variável 3×5, sem somar 4.",
        "Incorreta: 17 resulta de taxa inferior à variação observada.",
        "Correta: A inclinação é (10−4)/(2−0)=3 e f(0)=4; logo f(x)=3x+4 e f(5)=19.",
        "Incorreta: 21 corresponde a uma taxa ou intercepto incompatível com os pontos dados."
      ],
      "explanation": "A inclinação é (10−4)/(2−0)=3 e f(0)=4; logo f(x)=3x+4 e f(5)=19.",
      "trap": "Ignorar a interceptação vertical obtida em x=0.",
      "newExample": "Para (0,2) e (3,11), temos f(x)=3x+2, logo f(4)=14.",
      "challenge": "Encontre f(6) para a reta que passa por (0,5) e (2,9).",
      "concept": "Função afim: f(x)=ax+b. O número a é a inclinação (taxa de variação por unidade de x), e b é f(0).",
      "examTip": "O zero de f(x) não é o termo independente b; é a solução da equação ax+b=0.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-16-002-04",
    "optionComments": [
      "Incorreta. 15=3·5 considera apenas o termo variável. A reta tem intercepto 4, pois passa por (0,4). Falta somá-lo.",
      "Incorreta. 17 não satisfaz a regra determinada pelos dois pontos: com intercepto 4, exigiria inclinação 13/5=2,6, distinta de (10−4)/2=3.",
      "Correta. A inclinação é (10−4)/(2−0)=3 e o intercepto é f(0)=4. Assim f(x)=3x+4 e f(5)=15+4=19.",
      "Incorreta. 21 exigiria, mantendo o intercepto 4, inclinação 17/5=3,4. Essa reta produziria f(2)=10,8 e não 10."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-16-003-02",
      "moduleId": "MAT-16",
      "subtopicId": "MAT-16-003",
      "topic": "Gráficos, zeros e taxa de variação",
      "type": "classica",
      "difficulty": "media",
      "stem": "Em qual valor de x a reta y=2x−6 cruza o eixo horizontal?",
      "options": [
        "−3",
        "0",
        "3",
        "6"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: x=−3 produziria y=−12, não zero.",
        "Incorreta: x=0 corresponde ao intercepto vertical y=−6.",
        "Correta: No eixo horizontal, y=0: 2x−6=0 implica x=3.",
        "Incorreta: x=6 produz y=6, e não zero."
      ],
      "explanation": "No eixo horizontal, y=0: 2x−6=0 implica x=3. A regra utilizada é: Em uma reta não vertical, a taxa de variação é Δy/Δx=(y₂−y₁)/(x₂−x₁), com x₂≠x₁. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Confundir o zero da função com a interceptação vertical.",
      "newExample": "A reta y=3x−12 cruza o eixo horizontal em x=4.",
      "challenge": "Calcule o ponto em que y=−4x+8 cruza o eixo horizontal.",
      "concept": "Em uma reta não vertical, a taxa de variação é Δy/Δx=(y₂−y₁)/(x₂−x₁), com x₂≠x₁.",
      "examTip": "Duas alturas visuais semelhantes no gráfico não dispensam ler a escala numérica dos eixos.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-16-003-02",
    "optionComments": [
      "Incorreta. Em x=−3, y=2·(−3)−6=−12, diferente de zero. O cruzamento horizontal exige ordenada zero.",
      "Incorreta. x=0 corresponde ao encontro com o eixo vertical, no ponto (0,−6). O eixo horizontal é caracterizado por y=0.",
      "Correta. No eixo x, a ordenada vale zero. Portanto 2x−6=0, 2x=6 e x=3; o ponto de interseção é (3,0).",
      "Incorreta. Em x=6, y=12−6=6. O ponto (6,6) não pertence ao eixo horizontal."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-16-005-04",
      "moduleId": "MAT-16",
      "subtopicId": "MAT-16-005",
      "topic": "Interpretação de funções em tabelas e situações reais",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma tarifa afim custa R$ 17 para 2 unidades e R$ 27 para 6 unidades. Mantida a regra, qual será o valor para 10 unidades?",
      "options": [
        "R$ 32",
        "R$ 35",
        "R$ 37",
        "R$ 42"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 32 ignora parte do custo fixo ao extrapolar.",
        "Incorreta: 35 aplica só o valor variável de modo inadequado.",
        "Correta: A variação é 10 reais para 4 unidades: taxa 2,50. Com 17=2,50×2+b, b=12. Então C(10)=12+25=37 reais.",
        "Incorreta: 42 adiciona 5 reais a mais, embora a taxa seja 2,50 por unidade."
      ],
      "explanation": "A variação é 10 reais para 4 unidades: taxa 2,50. Com 17=2,50×2+b, b=12. Então C(10)=12+25=37 reais.",
      "trap": "Confundir diferença total entre observações com taxa por unidade.",
      "newExample": "Se C(1)=15 e C(3)=21, a taxa é 3 e o custo fixo é 12.",
      "challenge": "No mesmo modelo, encontre C(0) e interprete o resultado.",
      "concept": "Uma tabela pode sugerir relação afim quando as diferenças de saída são proporcionais às diferenças de entrada.",
      "examTip": "A expressão “se o padrão continuar” importa: valores extrapolados não são observações da tabela.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-16-005-04",
    "optionComments": [
      "Incorreta. 32 representa acréscimo de apenas 5 reais em relação a C(6)=27. De seis a dez unidades há quatro incrementos de 2,50, totalizando 10 reais.",
      "Incorreta. 35 implica acréscimo de 8 reais sobre 27, isto é, 2 reais por unidade adicional, incompatível com a inclinação observada de 2,50.",
      "Correta. A taxa marginal é (27−17)/(6−2)=2,50. De C(2)=17 resulta b=17−5=12. Logo C(x)=2,50x+12 e C(10)=37 reais.",
      "Incorreta. 42 acrescentaria 15 reais aos 27 cobrados por seis unidades, exigindo taxa de 3,75 por unidade nas quatro adicionais. A regra afim tem inclinação constante de 2,50."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-08-001-02",
      "moduleId": "RAC-08",
      "subtopicId": "RAC-08-001",
      "topic": "Sequências aritméticas e relações alternadas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Complete 4, 21, 8, 18, 12, 15, 16, __, sabendo que as posições ímpares somam 4 e as pares diminuem 3.",
      "options": [
        "9",
        "12",
        "19",
        "24"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Nove seria um termo posterior da subsequência dos pares.",
        "Correta: Os termos pares são 21,18,15,12; o oitavo termo deve ser 12, mantendo a diminuição de três.",
        "Incorreta: Dezenove mistura indevidamente as duas regras alternadas.",
        "Incorreta: Vinte e quatro prolonga a progressão dos ímpares em posição par."
      ],
      "explanation": "Os termos pares são 21,18,15,12; o oitavo termo deve ser 12, mantendo a diminuição de três.",
      "trap": "Aplicar o padrão da posição errada.",
      "newExample": "Uma sequência soma alternadamente 2 e 5: 1,3,8,10,15; o próximo termo é 17.",
      "challenge": "Complete 5,8,13,16,21, ... seguindo +3,+5 alternados.",
      "concept": "Sequência alternada utiliza regras distintas nas posições ímpares e nas pares.",
      "examTip": "Se diferenças sucessivas parecem incoerentes, investigue duas sequências intercaladas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-08-001-02",
    "optionComments": [
      "Incorreta. 9 seria o quinto termo da subsequência par: 21,18,15,12,9. A lacuna está na quarta posição dessa subsequência.",
      "Correta. Separe os índices: ímpares 4,8,12,16; pares 21,18,15,12. O oitavo termo é o quarto par, obtido por 15−3=12.",
      "Incorreta. 19 não respeita a regra dos índices pares: o sexto termo é 15 e o oitavo deve ser 3 unidades menor.",
      "Incorreta. 24 pertence à continuação da subsequência crescente de múltiplos de 4, não à subsequência das posições pares, que decresce de 3 em 3."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-08-001-04",
      "moduleId": "RAC-08",
      "subtopicId": "RAC-08-001",
      "topic": "Sequências aritméticas e relações alternadas",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "A fila de senhas intercala uma sequência crescente de múltiplos de 5 e uma decrescente de dezenas: 5,90,10,80,15,70,20,60. Quais são os próximos dois termos?",
      "options": [
        "25,50",
        "30,50",
        "25,70",
        "50,25"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: As posições ímpares seguem 5,10,15,20,25 e as pares seguem 90,80,70,60,50.",
        "Incorreta: Trinta pula o próximo múltiplo de cinco esperado.",
        "Incorreta: Setenta volta ao valor da posição par anterior.",
        "Incorreta: A ordem de alternância é crescente ímpar, depois decrescente par."
      ],
      "explanation": "As posições ímpares seguem 5,10,15,20,25 e as pares seguem 90,80,70,60,50.",
      "trap": "Acertar os valores mas inverter sua ordem.",
      "newExample": "Uma sequência de pares cresce em 4: 6,10,14,18; o próximo é 22.",
      "challenge": "Qual é o termo após 19 na sequência que aumenta sempre 6 unidades?",
      "concept": "Sequência alternada utiliza regras distintas nas posições ímpares e nas pares.",
      "examTip": "Se diferenças sucessivas parecem incoerentes, investigue duas sequências intercaladas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-08-001-04",
    "optionComments": [
      "Correta. Os ímpares são 5,10,15,20,25; os pares 90,80,70,60,50. Os índices 9 e 10 correspondem, respectivamente, a 25 e 50.",
      "Incorreta. 30 saltaria o quinto múltiplo de 5, que é 25. Embora 50 seja o próximo par, a primeira lacuna está errada.",
      "Incorreta. 25 prolonga corretamente os índices ímpares, mas 70 já apareceu no sexto índice. Após 60, a subsequência par deve diminuir para 50.",
      "Incorreta. 50 é o próximo valor par e 25 o próximo ímpar. As lacunas estão nos índices 9 e 10, nessa ordem, portanto não se pode inverter os dois valores."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-08-002-03",
      "moduleId": "RAC-08",
      "subtopicId": "RAC-08-002",
      "topic": "Sequências por diferenças e razões",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Se uma sequência começa 1,4,9,16,25 e o incremento seguinte é 11, complete: sexto termo=__; sétimo termo, com incremento seguinte 13=__.",
      "options": [
        "36; 47",
        "36; 49",
        "35; 48",
        "49; 64"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Depois de 36, o próximo acréscimo é 13, e não 11.",
        "Correta: Somamos 11 a 25, obtendo 36; depois somamos 13, obtendo 49, como os quadrados 6² e 7².",
        "Incorreta: Vinte e cinco mais onze não é 35.",
        "Incorreta: Quarenta e nove é o sétimo termo, não o sexto."
      ],
      "explanation": "Somamos 11 a 25, obtendo 36; depois somamos 13, obtendo 49, como os quadrados 6² e 7².",
      "trap": "Reutilizar o incremento anterior quando os incrementos crescem.",
      "newExample": "Em 1,4,9,16,25, os termos são quadrados de 1 a 5; o próximo é 36.",
      "challenge": "Explique por que 2,6,12,20,30 segue a regra n(n+1).",
      "concept": "Diferença a(n+1)−a(n) e razão a(n+1)/a(n) são testes diferentes de regularidade.",
      "examTip": "Calcule diferenças; depois razões; em seguida, diferenças das diferenças, sempre verificando tudo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-08-002-03",
    "optionComments": [
      "Incorreta. 36 é o sexto termo correto (25+11), mas o sétimo exige somar 13. 47 repetiria indevidamente o incremento anterior de 11.",
      "Correta. O sexto termo é 25+11=36 e o sétimo é 36+13=49. São 6² e 7², coerentes com a sequência dos quadrados naturais.",
      "Incorreta. 25+11=36, não 35. Mesmo aplicando o segundo incremento 13 a 35, o resultado 48 propagaria o erro inicial.",
      "Incorreta. 49 e 64 são 7² e 8². A pergunta exige as posições 6 e 7, que são 36 e 49."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-08-005-04",
      "moduleId": "RAC-08",
      "subtopicId": "RAC-08-005",
      "topic": "Seleção da continuação logicamente consistente",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma sequência inicia em 5 e repete o ciclo “somar 2, depois multiplicar por 2”. Os termos são 5,7,14,16,32. Qual é o sexto termo?",
      "options": [
        "34",
        "36",
        "64",
        "30"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: O quinto termo 32 foi obtido por multiplicação; o próximo passo do ciclo é somar 2, chegando a 34.",
        "Incorreta: Trinta e seis somaria quatro, operação inexistente na regra.",
        "Incorreta: Sessenta e quatro repete a multiplicação em vez de alternar.",
        "Incorreta: Trinta corresponderia a subtrair dois, contrariando a regra."
      ],
      "explanation": "O quinto termo 32 foi obtido por multiplicação; o próximo passo do ciclo é somar 2, chegando a 34.",
      "trap": "Inverter as operações ou pular uma etapa do ciclo.",
      "newExample": "Para A,C,E,G, o próximo símbolo é I, mantendo saltos de duas posições.",
      "challenge": "Qual informação adicional tornaria inequívoca a escolha entre duas continuações?",
      "concept": "Uma hipótese de padrão precisa ser coerente com todos os dados, não apenas com o último par.",
      "examTip": "Identifique a regra, confira todos os passos e verifique se a alternativa mantém a mesma operação na posição correta.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-08-005-04",
    "optionComments": [
      "Correta. O ciclo possui duas operações alternadas: 5+2=7; 7·2=14; 14+2=16; 16·2=32. Após multiplicar, volta-se à adição: 32+2=34.",
      "Incorreta. 36 corresponderia a duas adições consecutivas de 2. A regra não prevê duas adições seguidas e exige somente uma operação para o sexto termo.",
      "Incorreta. 64=32·2 repetiria a multiplicação que já produziu o quinto termo. A próxima operação do ciclo é adicionar 2.",
      "Incorreta. 30=32−2 utiliza subtração, operação ausente da regra. A adição de 2 aumenta o valor para 34."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT080_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut080(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-080 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-080 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-080 contém IDs órfãos');return result;}
