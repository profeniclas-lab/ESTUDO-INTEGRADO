// AUT-058: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-01-001-02",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-001",
      "topic": "Números naturais, inteiros, racionais e reais",
      "type": "afirmacoes",
      "difficulty": "media",
      "stem": "Considere I. √25 é natural. II. 0,4 é racional. III. √3 é racional. Assinale a opção correta.",
      "options": [
        "Somente I e II.",
        "Somente II e III.",
        "Somente I e III.",
        "I, II e III."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: √25 = 5 e 0,4 = 2/5; √3 é irracional.",
        "Inclui III, que é falsa, e exclui I, que é verdadeira.",
        "Inclui III, falsa, e exclui II, verdadeira.",
        "Inclui a falsa classificação de √3."
      ],
      "explanation": "Raízes exatas podem ser naturais; decimais finitos são racionais; √3 é irracional.",
      "concept": "N ⊂ Z ⊂ Q ⊂ R; irracionais são reais que não pertencem a Q. A definição de N adotada inclui o zero.",
      "trap": "Tratar qualquer radical como irracional.",
      "examTip": "Bancas exploram inclusão de conjuntos e a confusão entre raiz exata e irracionalidade. Converta raízes e frações antes de julgar.",
      "newExample": "√36 = 6, enquanto √5 é irracional.",
      "challenge": "Dê um exemplo de racional não inteiro e de irracional.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-001-02",
    "optionComments": [
      "Correta. I e II são verdadeiras: √25=5 é natural e 0,4=2/5 é racional. III é falsa porque √3 é irracional.",
      "Incorreta. II é verdadeira pela representação 2/5, mas III é falsa: √3 é irracional. I também é verdadeira, pois √25=5.",
      "Incorreta. I é verdadeira, mas III não: √3 não admite representação como razão de inteiros. II também é verdadeira, pois 0,4=2/5.",
      "Incorreta. I e II são verdadeiras, porém III é falsa: a raiz quadrada de três é irracional, diferentemente da raiz exata de 25."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-001-04",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-001",
      "topic": "Números naturais, inteiros, racionais e reais",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue na ordem: (I) Todo irracional é real. (II) Todo racional é natural. (III) Toda dízima periódica é racional. Qual sequência V/F é correta?",
      "options": [
        "V, V, F",
        "V, F, V",
        "F, F, V",
        "F, V, V"
      ],
      "answer": 1,
      "optionComments": [
        "II é falsa e III é verdadeira, portanto esta opção não serve.",
        "Correta: irracionais são reais, 1/2 é racional não natural, e dízimas periódicas são racionais.",
        "I é verdadeira: irracionais pertencem aos reais.",
        "I é verdadeira e II é falsa."
      ],
      "explanation": "Por definição, irracionais pertencem a R; Q contém frações não naturais; toda dízima periódica é razão de inteiros.",
      "concept": "N ⊂ Z ⊂ Q ⊂ R; irracionais são reais que não pertencem a Q. A definição de N adotada inclui o zero.",
      "trap": "Inverter relações de inclusão entre conjuntos.",
      "examTip": "Bancas exploram inclusão de conjuntos e a confusão entre raiz exata e irracionalidade. Converta raízes e frações antes de julgar.",
      "newExample": "0,333... = 1/3 e √2 pertence a R, mas não a Q.",
      "challenge": "Qual a sequência se III disser “toda dízima não periódica é racional”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-001-04",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II é falsa: 1/2 é racional e não natural. III é verdadeira, pois dízimas periódicas admitem representação fracionária.",
      "Correta. I é verdadeira porque irracionais integram R; II é falsa pelo contraexemplo 1/2; III é verdadeira porque toda dízima periódica admite escrita fracionária.",
      "Incorreta. II é falsa e III verdadeira, mas I também é verdadeira: os irracionais são os reais que não pertencem aos racionais.",
      "Incorreta. I é verdadeira, enquanto II é falsa, por exemplo −2 é racional e não natural. III é verdadeira pela conversão da dízima em fração."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-001-06",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-001",
      "topic": "Números naturais, inteiros, racionais e reais",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere a=−√36, b=0,131313... (período 13) e c=√11. Analise:\nI. a+b é racional não inteiro.\nII. c−c é irracional.\nIII. a×c é irracional.\nQuais são corretas?",
      "options": [
        "I e II, apenas",
        "II e III, apenas",
        "I e III, apenas",
        "I, II e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é falsa: c−c=0.",
        "Incorreta: I é verdadeira e II é falsa.",
        "Correta: a=−6; b=13/99, logo a+b=−581/99, racional não inteiro. c−c=0. Se −6√11 fosse racional, dividindo por −6, √11 seria racional, impossível.",
        "Incorreta: II ignora que números irracionais podem se cancelar."
      ],
      "explanation": "a=−6; b=13/99, logo a+b=−581/99, racional não inteiro. c−c=0. Se −6√11 fosse racional, dividindo por −6, √11 seria racional, impossível.",
      "concept": "Racionais são fechados para soma e produto; irracionais não possuem essa propriedade geral.",
      "trap": "Generalizar que toda operação com irracional gera irracional.",
      "examTip": "Teste cancelamentos e divisões por racional não nulo.",
      "newExample": "√2×√2=2, mas 3√2 é irracional.",
      "challenge": "Classifique √5+2 e √5−√5.",
      "desafioResposta": "O primeiro é irracional; o segundo é zero, inteiro e racional.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-001-06",
    "optionComments": [
      "Incorreta. a+b=−6+13/99=−581/99 é racional não inteiro; II é falsa porque √11−√11=0, e III também é verdadeira.",
      "Incorreta. II é falsa porque a diferença de um número por ele mesmo é zero, racional; III é verdadeira, assim como I.",
      "Correta. I é verdadeira pois −581/99 é racional não inteiro; III é verdadeira pois −6√11 é irracional; II é falsa porque c−c=0.",
      "Incorreta. I e III são verdadeiras, mas II é falsa: a subtração de duas ocorrências de √11 resulta no inteiro zero."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-001-08",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-001",
      "topic": "Números naturais, inteiros, racionais e reais",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma planilha exige que o indicador seja racional não inteiro. Qual expressão satisfaz exatamente esse requisito?",
      "options": [
        "√(3/2)",
        "(√3)²/2",
        "√12/√3",
        "(√5−2)(√5+2)"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A raiz de 3/2 não é racional.",
        "Correta: (√3)²/2=3/2, racional e não inteiro. As demais são, respectivamente, irracional, 2 e 1.",
        "Incorreta: Resulta √4=2, inteiro.",
        "Incorreta: Resulta 5−4=1, inteiro."
      ],
      "explanation": "(√3)²/2=3/2, racional e não inteiro. As demais são, respectivamente, irracional, 2 e 1.",
      "concept": "O quadrado de uma raiz pode eliminar a irracionalidade; nem todo racional pertence a Z.",
      "trap": "Selecionar expressão que parece fracionária sem calcular.",
      "examTip": "Verifique a condição positiva e também a exclusão do conjunto menor.",
      "newExample": "(√7)²/4=7/4 é racional não inteiro.",
      "challenge": "Qual é a classificação de √45/√5?",
      "desafioResposta": "√9=3, natural.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-001-08",
    "optionComments": [
      "Incorreta. √(3/2)=√6/2 é irracional, pois seis não é quadrado perfeito; não atende à exigência de racionalidade.",
      "Correta. O quadrado de √3 é 3; dividindo por 2, obtém-se 3/2, racional e não inteiro, exatamente como solicitado.",
      "Incorreta. √12/√3=√4=2, que pertence aos racionais, mas também aos inteiros, contrariando a segunda condição.",
      "Incorreta. O produto de conjugados é (√5)²−2²=5−4=1, número inteiro, portanto não satisfaz a restrição."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-002-02",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-002",
      "topic": "Ordem, comparação e reta numérica",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Complete corretamente: −0,7 ___ −3/4 e 1/3 ___ 0,30.",
      "options": [
        "> e >",
        "< e >",
        "> e <",
        "< e <"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: −0,7 > −0,75 e 0,333... > 0,30.",
        "A primeira comparação está invertida.",
        "A segunda comparação está invertida.",
        "As duas comparações estão invertidas."
      ],
      "explanation": "Converta as representações para a mesma forma antes de comparar. Temos −3/4 = −0,75; na reta numérica, −0,7 fica à direita de −0,75, portanto −0,7 > −3/4. Além disso, 1/3 = 0,333... é maior que 0,30. As duas lacunas recebem o sinal >.",
      "concept": "a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
      "trap": "Trocar o sentido da desigualdade ao comparar negativos.",
      "examTip": "Questões misturam números negativos, decimais e frações; padronize as representações antes de ordenar.",
      "newExample": "−0,2 > −1/4 e 2/3 > 0,6. O caso ilustra: a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
      "challenge": "Compare −5/8 com −0,6.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-002-02",
    "optionComments": [
      "Correta. −3/4=−0,75 e −0,7=−0,70, logo −0,70>−0,75; 1/3=0,333…>0,30. Ambos os sinais são de maior.",
      "Incorreta. A segunda comparação está correta, mas −0,70 fica à direita de −0,75 na reta numérica, portanto a primeira exige maior.",
      "Incorreta. A primeira comparação está correta, mas 1/3 supera 0,30, como se verifica por 1/3−3/10=1/30.",
      "Incorreta. As duas comparações estão invertidas: −0,7 supera −0,75 e 1/3 supera 0,30, apesar das diferentes representações."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-002-03",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-002",
      "topic": "Ordem, comparação e reta numérica",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Três sensores registraram −1,25 °C, −6/5 °C e −1,3 °C. Qual foi o maior valor e qual foi o menor?",
      "options": [
        "Maior: −1,3; menor: −6/5.",
        "Maior: −6/5; menor: −1,3.",
        "Maior: −1,25; menor: −6/5.",
        "Maior: −6/5; menor: −1,25."
      ],
      "answer": 1,
      "optionComments": [
        "−1,3 é o menor valor, não o maior.",
        "Correta: −6/5 = −1,2 é o maior e −1,3 é o menor.",
        "−1,25 fica entre −1,3 e −1,2.",
        "Incorreta: −1,3 é menor que −1,25, pois fica mais à esquerda na reta numérica; assim não pode ser o segundo valor da comparação proposta."
      ],
      "explanation": "Convertendo −6/5 para −1,2: −1,3 < −1,25 < −1,2. A regra utilizada é: a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
      "trap": "Dar maior valor ao número de maior módulo negativo.",
      "examTip": "Questões misturam números negativos, decimais e frações; padronize as representações antes de ordenar.",
      "newExample": "−0,9 < −0,85 < −0,8. O caso ilustra: a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
      "challenge": "Qual sensor registrou o valor intermediário?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-002-03",
    "optionComments": [
      "Incorreta. −6/5=−1,20; −1,30 é o menor, não o maior. A ordem crescente é −1,30, −1,25, −1,20.",
      "Correta. Como −6/5=−1,20, esse é o maior valor; −1,30 é o menor, e −1,25 fica entre ambos.",
      "Incorreta. −1,25 ocupa posição intermediária; −6/5=−1,20 é maior, não menor, enquanto −1,30 é o extremo inferior.",
      "Incorreta. O maior valor está correto, mas o menor é −1,30, que fica abaixo de −1,25 na reta real."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-002-04",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-002",
      "topic": "Ordem, comparação e reta numérica",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. −3/5 < −0,55. II. |−7| < |−4|. III. Entre −1 e 0 existem números racionais. Qual sequência correta?",
      "options": [
        "V, F, V",
        "F, V, V",
        "V, V, F",
        "F, F, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: −0,6 < −0,55; 7 não é menor que 4; existem infinitos racionais nesse intervalo.",
        "I é verdadeira e II é falsa.",
        "II é falsa e III é verdadeira, portanto esta opção não serve.",
        "I é verdadeira, portanto esta opção não serve."
      ],
      "explanation": "−3/5 = −0,6; módulos são não negativos; −1/2 é racional entre −1 e 0.",
      "concept": "a > b quando a se encontra à direita de b na reta real; o sinal e a distância ao zero têm papéis distintos.",
      "trap": "Misturar ordem dos negativos com comparação de módulos.",
      "examTip": "Questões misturam números negativos, decimais e frações; padronize as representações antes de ordenar.",
      "newExample": "−0,25 pertence ao intervalo (−1, 0).",
      "challenge": "Substitua II por |−7| > |−4|: qual sequência resulta?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-002-04",
    "optionComments": [
      "Correta. I é verdadeira porque −3/5=−0,60<−0,55; II é falsa porque 7>4; III é verdadeira, por exemplo −1/2.",
      "Incorreta. I é verdadeira pela comparação −0,60<−0,55, mas II é falsa porque os módulos são 7 e 4; III é verdadeira.",
      "Incorreta. I é verdadeira, mas II é falsa porque 7 não é menor que 4, e III é verdadeira pelo exemplo −1/2.",
      "Incorreta. II é falsa e III verdadeira, mas I também é verdadeira: −0,60 fica à esquerda de −0,55 na reta real."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-002-07",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-002",
      "topic": "Ordem, comparação e reta numérica",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Na reta real, a=−11/6 e b=−5/4. O ponto médio de a e b é ___ e a distância entre os pontos é ___.",
      "options": [
        "−37/12; 7/12",
        "−37/24; 7/12",
        "−7/24; 37/12",
        "37/24; 7/12"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Somou a e b sem dividir por 2.",
        "Correta: Em denominador 12, a=−22/12 e b=−15/12. Média=(−37/12)/2=−37/24. Distância=b−a=7/12.",
        "Incorreta: Usa a diferença para ponto médio e módulo da soma como distância.",
        "Incorreta: O ponto médio deve ser negativo, pois ambos os pontos são negativos."
      ],
      "explanation": "Em denominador 12, a=−22/12 e b=−15/12. Média=(−37/12)/2=−37/24. Distância=b−a=7/12.",
      "concept": "Ponto médio é (a+b)/2; distância é |b−a|.",
      "trap": "Confundir deslocamento, distância e posição.",
      "examTip": "Se os dois extremos são estritamente negativos, o ponto médio também deve ser negativo.",
      "newExample": "Entre −5 e −1, o ponto médio é −3 e a distância 4.",
      "challenge": "Ache o ponto médio e a distância entre −4 e 2.",
      "desafioResposta": "Ponto médio −1; distância 6.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-002-07",
    "optionComments": [
      "Incorreta. Em denominador 12, a=−22/12 e b=−15/12. A soma −37/12 ainda precisa ser dividida por dois para obter o ponto médio.",
      "Correta. O ponto médio é (−22/12−15/12)/2=−37/24, e a distância é o módulo de −22/12+15/12, igual a 7/12.",
      "Incorreta. −7/24 é metade da diferença com sinal, não a média; 37/12 é o módulo da soma, não a distância.",
      "Incorreta. A distância 7/12 está correta, mas ambos os pontos são negativos, de modo que o ponto médio deve ser −37/24."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-002-08",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-002",
      "topic": "Ordem, comparação e reta numérica",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Considere p=−2/3 e q=−0,7. Julgue:\nI. p>q.\nII. |p|>|q|.\nIII. p−q=1/30.\nQual sequência?",
      "options": [
        "V, V, F",
        "F, F, V",
        "V, F, V",
        "V, V, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é falsa e III resulta em 1/30.",
        "Incorreta: I é verdadeira, pois −2/3≈−0,6667.",
        "Correta: p=−20/30, q=−21/30; p>q, mas |p|=20/30<21/30. p−q=−20/30+21/30=1/30.",
        "Incorreta: II troca a ordem dos valores negativos com a ordem dos módulos."
      ],
      "explanation": "p=−20/30, q=−21/30; p>q, mas |p|=20/30<21/30. p−q=−20/30+21/30=1/30.",
      "concept": "A comparação com denominador comum mantém a ordem; o módulo inverte a ordem entre negativos.",
      "trap": "Trocar o sinal na diferença ou comparar apenas os algarismos.",
      "examTip": "Converta o decimal em fração e iguale denominadores.",
      "newExample": "−3/4>−4/5; a diferença é 1/20.",
      "challenge": "Calcule −7/10−(−2/3).",
      "desafioResposta": "−21/30+20/30=−1/30.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-002-08",
    "optionComments": [
      "Incorreta. I é verdadeira, porém II é falsa porque 2/3<7/10; III é verdadeira, pois −20/30+21/30=1/30.",
      "Incorreta. II é falsa e III verdadeira, mas I também é verdadeira: −20/30 está à direita de −21/30 na reta real.",
      "Correta. p=−20/30 e q=−21/30, então p>q; módulo de p menor que o de q; p−q=1/30. A sequência é V, F, V.",
      "Incorreta. I e III são verdadeiras, mas II é falsa: o módulo de p vale 20/30, menor que o módulo 21/30 de q."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-003-01",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-003",
      "topic": "Adição e subtração com sinais",
      "type": "ce",
      "difficulty": "media",
      "stem": "O resultado de −9 − (−4) é −5.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: subtrair −4 significa somar seu oposto, +4; logo −9−(−4)=−9+4=−5, exatamente como na afirmação.",
        "Incorreta: subtrair −4 é somar 4."
      ],
      "explanation": "Ao subtrair um número negativo, somamos seu oposto: −9 − (−4) = −9 + 4. Como 9 tem módulo maior que 4, o resultado permanece negativo e vale −5. Por isso, a afirmação é verdadeira.",
      "concept": "a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
      "trap": "Somar dois negativos por engano.",
      "examTip": "Leia verbos como perdeu, recebeu, devolveu e descontou antes de montar a expressão; sinal é parte do número.",
      "newExample": "−10 − (−7) = −3. O caso ilustra: a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
      "challenge": "Quanto vale −9 − 4?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-003-01",
    "optionComments": [
      "Correta. Subtrair −4 equivale a adicionar 4: −9−(−4)=−9+4=−5, confirmando a igualdade apresentada no enunciado.",
      "Incorreta. A operação não resulta em −13, pois o sinal de subtração aplicado ao número negativo transforma-se em adição de 4."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-003-02",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-003",
      "topic": "Adição e subtração com sinais",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual é o resultado de 12 + (−18) − (−3)?",
      "options": [
        "−9",
        "−3",
        "3",
        "9"
      ],
      "answer": 1,
      "optionComments": [
        "−9 resulta de tratar −(−3) como −3.",
        "Correta: 12 − 18 + 3 = −3.",
        "3 resulta de erro no sinal da diferença.",
        "9 ignora parte do débito de 18."
      ],
      "explanation": "Transforme a subtração do número negativo em adição do oposto: 12 + (−18) − (−3) = 12 − 18 + 3. Primeiro, 12 − 18 = −6; depois, −6 + 3 = −3. Não confunda o sinal do número com a operação de subtração.",
      "concept": "a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
      "trap": "Esquecer que menos com menos na subtração vira mais.",
      "examTip": "Leia verbos como perdeu, recebeu, devolveu e descontou antes de montar a expressão; sinal é parte do número.",
      "newExample": "5 + (−9) − (−2) = −2. O caso ilustra: a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
      "challenge": "Calcule −3 − (−8) + 1.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-003-02",
    "optionComments": [
      "Incorreta. −9 resultaria de 12−18−3, mas a subtração de −3 exige adicionar 3, produzindo −3.",
      "Correta. Substituindo a subtração de −3 pela soma de 3, obtém-se 12−18+3=−6+3=−3.",
      "Incorreta. O módulo final é três, mas o saldo intermediário −6 recebe apenas três unidades positivas, permanecendo negativo.",
      "Incorreta. O valor 9 não decorre da expressão: a primeira soma produz −6 e a última operação acrescenta 3, não 15."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-003-03",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-003",
      "topic": "Adição e subtração com sinais",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "O caixa começou com saldo de −R$ 35. Recebeu R$ 48, pagou R$ 27 e recebeu mais R$ 19. Qual o saldo final?",
      "options": [
        "R$ 5",
        "−R$ 5",
        "R$ 15",
        "−R$ 15"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: −35 + 48 − 27 + 19 = 5.",
        "O saldo final é positivo, não negativo.",
        "Desconsidera R$ 10 de saídas no cálculo.",
        "Conserva sinal negativo de etapa intermediária."
      ],
      "explanation": "−35 + 48 = 13; 13 − 27 = −14; −14 + 19 = 5. A regra utilizada é: a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
      "trap": "Manter o sinal de uma etapa anterior sem recalcular.",
      "examTip": "Leia verbos como perdeu, recebeu, devolveu e descontou antes de montar a expressão; sinal é parte do número.",
      "newExample": "Saldo −20, entrada 25, saída 7 resulta em −2.",
      "challenge": "Se uma cobrança extra de R$ 8 ocorresse, qual seria o saldo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-003-03",
    "optionComments": [
      "Correta. O saldo evolui de −35 para 13, depois −14 e finalmente 5 reais, pois recebimentos somam e pagamentos subtraem.",
      "Incorreta. −5 inverteria o sinal do saldo final: após o pagamento há −14 reais, e receber 19 supera esse débito em cinco.",
      "Incorreta. Para obter 15 seria necessário um recebimento final de 29 a partir de −14, e não os 19 reais informados.",
      "Incorreta. −15 não corresponde ao saldo intermediário −14 nem ao saldo final; o último recebimento eleva −14 para 5."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-003-04",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-003",
      "topic": "Adição e subtração com sinais",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere I. −12 − 8 = −20. II. −12 − (−8) = −4. III. 8 − (−12) = −4. Qual alternativa está correta?",
      "options": [
        "I apenas.",
        "I e II apenas.",
        "II e III apenas.",
        "I, II e III."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II também é verdadeira, pois −12−(−8)=−12+8=−4. Logo não é possível selecionar somente I.",
        "Correta: I e II verdadeiras; 8 − (−12) = 20, então III é falsa.",
        "I é verdadeira e III é falsa.",
        "III é falsa, porque a subtração de um negativo soma."
      ],
      "explanation": "I: −20; II: −12 + 8 = −4; III: 8 + 12 = 20. A regra utilizada é: a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
      "trap": "Confundir a posição do sinal negativo nos parênteses.",
      "examTip": "Leia verbos como perdeu, recebeu, devolveu e descontou antes de montar a expressão; sinal é parte do número.",
      "newExample": "−6 − (−10) = 4. O caso ilustra: a − b = a + (−b); na soma de inteiros de sinais opostos, subtraia os módulos e use o sinal do maior módulo.",
      "challenge": "Se III fosse 8 − 12 = −4, quais afirmações seriam verdadeiras?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-003-04",
    "optionComments": [
      "Incorreta. I é verdadeira, pois −12−8=−20, mas II também é verdadeira: −12−(−8)=−4. III é falsa.",
      "Correta. I vale −20 e II vale −4; III é falsa porque 8−(−12)=8+12=20. Portanto, apenas I e II.",
      "Incorreta. II é verdadeira, mas III é falsa porque subtrair −12 significa adicionar 12. I também é verdadeira, com resultado −20.",
      "Incorreta. I e II estão corretas, porém III não: 8+12=20, e não −4."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-003-08",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-003",
      "topic": "Adição e subtração com sinais",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Três registros de saldo são x=−12, y=9 e z=−4. Analise:\nI. x−(y+z)=−17.\nII. (x−y)+z=−25.\nIII. x−(y−z)=−17.\nQuais são corretas?",
      "options": [
        "I e II, apenas",
        "I e III, apenas",
        "II e III, apenas",
        "I, II e III"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I: y+z=5, −12−5=−17. II: −12−9−4=−25. III: y−z=9−(−4)=13; −12−13=−25.",
        "Incorreta: II é verdadeira e III dá −25.",
        "Incorreta: I é verdadeira e III é falsa.",
        "Incorreta: Em III, y−z=13, não 5."
      ],
      "explanation": "I: y+z=5, −12−5=−17. II: −12−9−4=−25. III: y−z=9−(−4)=13; −12−13=−25.",
      "concept": "Subtrair um agrupamento inverte o sinal de todos os termos quando se remove o parêntese.",
      "trap": "Confundir x−(y+z) com x−(y−z).",
      "examTip": "Calcule os parênteses primeiro ou distribua o sinal com cuidado.",
      "newExample": "8−(3−5)=10; (8−3)−5=0.",
      "challenge": "Calcule −6−(−2−7).",
      "desafioResposta": "−6−(−9)=3.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-003-08",
    "optionComments": [
      "Correta. I dá −12−5=−17 e II dá −12−9−4=−25. III é falsa porque y−z=13 e x−13=−25.",
      "Incorreta. I é verdadeira, mas III não: 9−(−4)=13 e −12−13=−25. II também é verdadeira.",
      "Incorreta. II é verdadeira, mas III resulta em −25 e não −17; I também é verdadeira, pois y+z=5.",
      "Incorreta. I e II são verdadeiras, porém III falha: trocar y+z por y−z muda o resultado de −17 para −25."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-004-02",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-004",
      "topic": "Multiplicação e divisão e regras de sinais",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe: (1) (−18) ÷ 3; (2) (−18) ÷ (−3); (3) (−3) × 4. Qual sequência de resultados corresponde a 1, 2 e 3?",
      "options": [
        "−6, 6, −12",
        "6, −6, −12",
        "−6, −6, 12",
        "6, 6, 12"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: (−18)÷3=−6; (−18)÷(−3)=+6; e (−3)×4=−12. A ordem dos resultados é −6, 6, −12.",
        "Troca os sinais dos dois quocientes.",
        "Inverte o sinal do segundo quociente e do produto.",
        "Incorreta: o primeiro quociente e o produto têm sinal negativo; o segundo quociente tem sinal positivo. A alternativa inverte apenas o primeiro e o terceiro sinais."
      ],
      "explanation": "Sinais diferentes na divisão geram negativo, iguais geram positivo; o produto de −3 por 4 é −12.",
      "concept": "Na multiplicação/divisão, sinais iguais produzem positivo e sinais diferentes produzem negativo; a divisão por zero é indefinida.",
      "trap": "Aplicar a regra de soma em vez da regra de multiplicação.",
      "examTip": "Provas usam vários fatores para induzir erro: conte quantos são negativos, depois faça os módulos.",
      "newExample": "(−20) ÷ (−5) = 4 e (−5) × 2 = −10.",
      "challenge": "Quanto é (−2)×(−3)×5?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-01-004-02",
    "optionComments": [
      "Correta. Na primeira divisão os sinais diferem, produzindo −6; na segunda coincidem, produzindo 6; na multiplicação −3×4=−12.",
      "Incorreta. O primeiro quociente deve ser negativo e o segundo positivo; apenas o produto −12 está corretamente indicado.",
      "Incorreta. O primeiro resultado −6 está correto, mas dividir dois negativos produz 6 e multiplicar negativo por positivo produz −12.",
      "Incorreta. A segunda divisão produz 6, mas −18÷3=−6 e −3×4=−12, não os valores positivos apresentados."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo conferido, gabarito, fundamento geral e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT058_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut058(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-058 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-058 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-058 contém IDs órfãos');return result;}
