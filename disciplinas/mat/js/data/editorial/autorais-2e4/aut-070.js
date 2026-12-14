// AUT-070: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-02-004-03",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-004",
      "topic": "Conversão entre fração, decimal e dízima",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise: I. 0,121212... = 4/33. II. 0,045 = 9/200. III. 1/6 é um decimal finito. Quais são corretas?",
      "options": [
        "Apenas I.",
        "Apenas I e II.",
        "Apenas II e III.",
        "I, II e III."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II também é verdadeira, pois 0,045=45/1000=9/200. A assertiva III é falsa: 1/6 possui dízima periódica.",
        "Correta: 12/99=4/33 e 45/1000=9/200; 1/6=0,1666... não é finito.",
        "I é verdadeira e III falsa.",
        "III é falsa, pois 1/6 é periódico após a primeira casa."
      ],
      "explanation": "Período 12 dá 12/99; 0,045 simplifica por 5; 1/6 não termina.",
      "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
      "trap": "Trocar decimal periódico por decimal finito.",
      "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
      "newExample": "0,363636... = 36/99 = 4/11. O caso ilustra: Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
      "challenge": "Qual a forma fracionária de 0,181818...?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-004-03",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II também: 0,045=45/1000=9/200. A fração 1/6 tem expansão periódica, portanto III é falsa.",
      "Correta. I: 0,121212…=12/99=4/33. II: 45/1000=9/200. III: 1/6=0,1666… não termina. Somente I e II são verdadeiras.",
      "Incorreta. II é verdadeira, mas III é falsa: o denominador irredutível 6 contém o fator primo 3, impedindo decimal finito. Além disso I é verdadeira.",
      "Incorreta. A inclusão de III invalida a alternativa: 1/6 não é decimal finito, pois sua expansão possui o período 6."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-004-04-V2",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-004",
      "topic": "Conversão entre fração, decimal e dízima",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma medida é registrada como 0,454545... (45 se repete indefinidamente). Qual fração irredutível a representa?",
      "options": [
        "9/20",
        "5/11",
        "5/9",
        "4/9"
      ],
      "answer": 1,
      "optionComments": [
        "9/20 = 0,45 exato, sem repetição indefinida.",
        "Correta: se x=0,454545..., então 100x−x=45; assim, x=45/99=5/11, fração irredutível.",
        "5/9 = 0,555..., período 5, diferente do período 45.",
        "4/9 = 0,444..., período 4."
      ],
      "explanation": "Defina x=0,4545...; 100x−x=45, então x=45/99=5/11. A regra utilizada é: Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
      "trap": "Confundir dízima 0,4545... com o decimal finito 0,45.",
      "examTip": "Bancas pedem reconhecimento de periodicidade e fração geratriz; nunca suponha que todo decimal infinito é irracional.",
      "newExample": "0,232323... = 23/99. O caso ilustra: Decimais finitos correspondem a frações com denominador potência de 10; dízimas periódicas também são racionais.",
      "challenge": "Qual seria a fração geratriz de 0,757575...?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "version": 2,
      "previousId": "Q-MAT-02-004-04"
    },
    "id": "Q-MAT-02-004-04-V2",
    "optionComments": [
      "Incorreta. 9/20=0,45 é decimal finito. A dízima tem ainda 4545… nas casas seguintes, não podendo ser representada por essa fração.",
      "Correta. Se x=0,454545…, então 100x=45,454545…; subtraindo x, 99x=45. Logo x=45/99=5/11, irredutível.",
      "Incorreta. 5/9=0,5555… tem período 5, distinto do período 45 da medida apresentada.",
      "Incorreta. 4/9=0,4444… tem período 4, não 45; por isso não representa a dízima pedida."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-005-01",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-005",
      "topic": "Problemas com partilhas e quantidades fracionárias",
      "type": "ce",
      "difficulty": "media",
      "stem": "Se 3/5 de 100 documentos foram arquivados, faltam arquivar 40 documentos.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: arquivados 60; restam 100−60=40.",
        "Incorreta: 2/5 de 100 = 40."
      ],
      "explanation": "A parcela arquivada é 3/5 de 100 = (3×100)/5 = 60 documentos. O restante corresponde a 100 − 60 = 40 documentos, ou, de forma equivalente, a 2/5 do total. Portanto, a afirmação está correta.",
      "concept": "A fração a/b de um total T é (a/b)×T; o restante é T menos a parte. Frações sucessivas têm bases diferentes.",
      "trap": "Responder a parte realizada quando se pede a restante.",
      "examTip": "Concurso costuma distinguir “do total”, “do restante”, “dos que sobraram” e “uma fração da parte anterior”.",
      "newExample": "De 80 tarefas, 1/4 concluída deixa 60.",
      "challenge": "Se fossem arquivados 4/5, quantos restariam?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-005-01",
    "optionComments": [
      "Correta. 3/5 de 100 é 60. A parcela restante corresponde a 1−3/5=2/5, ou 40 documentos.",
      "Incorreta. A afirmação é verdadeira: os 60 documentos arquivados mais os 40 pendentes recompõem os 100 documentos do total."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-005-02",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-005",
      "topic": "Problemas com partilhas e quantidades fracionárias",
      "type": "caso",
      "difficulty": "media",
      "stem": "Um setor concluiu 2/3 de 90 pedidos. Quantos pedidos ainda estão pendentes?",
      "options": [
        "20",
        "30",
        "45",
        "60"
      ],
      "answer": 1,
      "optionComments": [
        "2/9 do total é 20, mas a parte restante é 1/3.",
        "Correta: dos 90 pedidos, foram concluídos (2/3)×90=60; os 30 restantes são os pendentes.",
        "Metade de 90 não corresponde ao restante.",
        "60 é a parte concluída, não a pendente."
      ],
      "explanation": "O setor concluiu 2/3 dos 90 pedidos: (2×90)/3 = 60. A parte pendente é a diferença entre o total e o concluído: 90 − 60 = 30 pedidos. Alternativamente, faltou 1/3 de 90, que também é 30.",
      "concept": "A fração a/b de um total T é (a/b)×T; o restante é T menos a parte. Frações sucessivas têm bases diferentes.",
      "trap": "Trocar quantidade concluída por quantidade pendente.",
      "examTip": "Concurso costuma distinguir “do total”, “do restante”, “dos que sobraram” e “uma fração da parte anterior”.",
      "newExample": "De 75 pedidos, 3/5 concluídos deixam 30.",
      "challenge": "Se houvesse 120 pedidos, quantos ficariam pendentes?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-005-02",
    "optionComments": [
      "Incorreta. 20 corresponde a 2/9 de 90; a parcela pendente é 1−2/3=1/3, não 2/9.",
      "Correta. Foram concluídos 90×2/3=60 pedidos. Restam 90−60=30, equivalentes a 1/3 do total.",
      "Incorreta. 45 representa metade dos 90 pedidos, mas foram concluídos dois terços, não metade.",
      "Incorreta. 60 é a quantidade concluída, calculada por 90×2/3; a quantidade pendente é seu complemento, 30."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-005-04",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-005",
      "topic": "Problemas com partilhas e quantidades fracionárias",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. 1/4 de 200 é 50. II. Se 2/5 de um total foram usados, restam 3/5. III. Metade do restante após retirar 1/3 de 90 equivale a 45. Qual sequência correta?",
      "options": [
        "V, V, F",
        "V, F, V",
        "F, V, V",
        "F, F, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I=50; II é complementar; após 30 retirados de 90 restam 60, metade é 30, não 45.",
        "II é verdadeira e III falsa.",
        "I é verdadeira, III falsa.",
        "Incorreta: as assertivas I e II são verdadeiras, pois 200÷4=50 e, após usar 2/5, restam 3/5. A III é falsa: a metade de 60 é 30."
      ],
      "explanation": "Depois de tirar 1/3 de 90, o restante é 60; metade disso é 30.",
      "concept": "A fração a/b de um total T é (a/b)×T; o restante é T menos a parte. Frações sucessivas têm bases diferentes.",
      "trap": "Tomar metade do total inicial quando o texto fala do restante.",
      "examTip": "Concurso costuma distinguir “do total”, “do restante”, “dos que sobraram” e “uma fração da parte anterior”.",
      "newExample": "Depois de usar 1/4 de 80 restam 60; metade do restante é 30.",
      "challenge": "Que valor tornaria III verdadeira se a expressão começasse com “metade de 90”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-005-04",
    "optionComments": [
      "Correta. I: 200/4=50. II: 1−2/5=3/5. III: retirar 90/3=30 deixa 60, cuja metade é 30, não 45. Sequência V,V,F.",
      "Incorreta. II é verdadeira porque as parcelas usadas e restantes somam 1; III é falsa porque metade de 60 é 30.",
      "Incorreta. I é verdadeira pois 50×4=200. III é falsa: a metade é calculada sobre os 60 restantes, e não sobre os 90 iniciais.",
      "Incorreta. I e II são verdadeiras pelas operações 200/4=50 e 1−2/5=3/5; III é falsa porque (90−30)/2=30."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-001-02",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-001",
      "topic": "MAT-07-001 — Quando uma regra de três é direta? Se 6 unidades iguais custam R$ 45, qual o custo de 10 unidades?",
      "type": "classica",
      "difficulty": "media",
      "stem": "Sete canetas idênticas custam R$ 31,50. Quanto custam doze canetas, sem desconto por quantidade?",
      "options": [
        "R$ 54,00",
        "R$ 49,00",
        "R$ 58,50",
        "R$ 37,80"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Uma caneta custa 31,50÷7=R$ 4,50; doze custam 12×4,50=R$ 54,00.",
        "Incorreta: Calcula quantidade por valor unitário incorreto.",
        "Incorreta: Acrescenta o preço de seis canetas ao valor inicial, em vez de cinco.",
        "Incorreta: Aplica um fator de 1,2, embora a razão de quantidades seja 12/7."
      ],
      "explanation": "Uma caneta custa 31,50÷7=R$ 4,50; doze custam 12×4,50=R$ 54,00.",
      "concept": "Direta: y=kx, com k constante; portanto y1/x1=y2/x2 quando x1 e x2 são diferentes de zero.",
      "trap": "Confundir variação absoluta de cinco unidades com variação percentual.",
      "examTip": "Use a taxa unitária como conferência; em regra direta, dobrar uma grandeza dobra a outra.",
      "newExample": "Cinco cadernos iguais custam R$ 35; oito custam 8×7=R$ 56, pois o preço unitário é R$ 7.",
      "challenge": "Mantendo R$ 7 por caderno, quanto custarão 12 cadernos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-001-02",
    "optionComments": [
      "Correta. O preço unitário é R$ 31,50/7=R$ 4,50. Para doze unidades, 12×4,50=R$ 54,00, mantendo o preço constante.",
      "Incorreta. R$ 49,00 por doze implicaria aproximadamente R$ 4,08 por caneta, diferente dos R$ 4,50 informados.",
      "Incorreta. R$ 58,50 corresponde a treze canetas de R$ 4,50; foram solicitadas doze, não treze.",
      "Incorreta. R$ 37,80 é 1,2 vez o preço inicial, mas a quantidade aumenta na razão 12/7, não 1,2."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-001-03",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-001",
      "topic": "MAT-07-001 — Quando uma regra de três é direta? Se 6 unidades iguais custam R$ 45, qual o custo de 10 unidades?",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma papelaria vende papel especial por massa, com preço fixo por quilograma. Se 3,5 kg custam R$ 43,75, qual o custo de 5,2 kg do mesmo papel?",
      "options": [
        "R$ 70,00",
        "R$ 60,00",
        "R$ 65,00",
        "R$ 62,50"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Superestima o preço por quilograma.",
        "Incorreta: Subestima o preço por quilograma e a quantidade.",
        "Correta: O preço unitário é 43,75÷3,5=R$ 12,50/kg. Multiplique por 5,2: R$ 65,00.",
        "Incorreta: Equivale ao custo de 5 kg, não 5,2 kg."
      ],
      "explanation": "O preço unitário é 43,75÷3,5=R$ 12,50/kg. Multiplique por 5,2: R$ 65,00.",
      "concept": "Direta: y=kx, com k constante; portanto y1/x1=y2/x2 quando x1 e x2 são diferentes de zero.",
      "trap": "O decimal 5,2 representa 5,2 kg, não 5 kg e 20 g.",
      "examTip": "Use a taxa unitária como conferência; em regra direta, dobrar uma grandeza dobra a outra.",
      "newExample": "Nove metros do mesmo tecido custam R$ 72; três metros custam 72÷9×3=R$ 24.",
      "challenge": "Se 9 m custam R$ 72, quanto custarão 7 m do mesmo tecido?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-001-03",
    "optionComments": [
      "Incorreta. R$ 70,00 corresponde a 5,6 kg ao preço de R$ 12,50/kg; a massa solicitada é 5,2 kg.",
      "Incorreta. R$ 60,00 compra 4,8 kg ao preço de R$ 12,50/kg, não os 5,2 kg pedidos.",
      "Correta. 43,75/3,5=12,50 reais por quilograma. Multiplicar pela massa 5,2 dá R$ 65,00.",
      "Incorreta. R$ 62,50 corresponde a 5 kg; os 0,2 kg adicionais custam R$ 2,50."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-001-04",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-001",
      "topic": "MAT-07-001 — Quando uma regra de três é direta? Se 6 unidades iguais custam R$ 45, qual o custo de 10 unidades?",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue as afirmações: I. Se 4 pastas custam R$ 28, então 6 pastas custam R$ 42 ao mesmo preço unitário. II. A tarifa T(n)=10+2n é diretamente proporcional ao número n de cópias. III. Se 5 kg custam R$ 15, então 8 kg custam R$ 24 ao mesmo preço/kg. Qual é a sequência V/F?",
      "options": [
        "V, F, V",
        "V, V, F",
        "F, V, V",
        "V, F, F"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I é verdadeira (R$ 7 por pasta); II é falsa porque a taxa fixa 10 impede a razão T(n)/n constante; III é verdadeira (R$ 3/kg).",
        "Incorreta: II é falsa e III é verdadeira.",
        "Incorreta: I é verdadeira e II é falsa.",
        "Incorreta: III é verdadeira, pois 8×3=24."
      ],
      "explanation": "I é verdadeira (R$ 7 por pasta); II é falsa porque a taxa fixa 10 impede a razão T(n)/n constante; III é verdadeira (R$ 3/kg).",
      "concept": "Direta: y=kx, com k constante; portanto y1/x1=y2/x2 quando x1 e x2 são diferentes de zero.",
      "trap": "Toda função crescente não é necessariamente proporcional: taxa fixa muda a razão.",
      "examTip": "Use a taxa unitária como conferência; em regra direta, dobrar uma grandeza dobra a outra.",
      "newExample": "Uma gráfica imprime 480 etiquetas por R$ 96; 120 etiquetas custam 96×120/480=R$ 24, sem tarifa fixa.",
      "challenge": "Se 480 etiquetas custam R$ 96, qual será o custo de 300 etiquetas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-001-04",
    "optionComments": [
      "Correta. I: 28/4=7 reais por pasta e 6×7=42. II: T(n)/n=10/n+2 varia com n. III: 15/5=3 e 8×3=24. V,F,V.",
      "Incorreta. II é falsa pois a tarifa fixa de R$ 10 impede a proporcionalidade direta. III é verdadeira: o preço de 8 kg é 24 reais.",
      "Incorreta. I é verdadeira: seis pastas a R$ 7 custam R$ 42. II é falsa porque a razão tarifa/quantidade não é constante.",
      "Incorreta. III é verdadeira: a taxa unitária é R$ 3/kg, logo 8 kg custam R$ 24."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-002-02",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-002",
      "topic": "MAT-07-002 — Como reconhecer a regra de três inversa? Cinco pessoas realizam um serviço fixo em 12 dias. Quanto levam 8 pessoas com igual produtividade?",
      "type": "classica",
      "difficulty": "media",
      "stem": "Oito torneiras de mesma vazão enchem um reservatório em 6 horas. Quanto tempo levam doze torneiras iguais, simultaneamente?",
      "options": [
        "3 horas",
        "4 horas",
        "9 horas",
        "6 horas"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Reduz o tempo mais do que a proporção efetiva.",
        "Correta: O trabalho total equivale a 8×6=48 torneira-horas. Com 12 torneiras, t=48/12=4 horas.",
        "Incorreta: É o resultado indevido da proporção direta.",
        "Incorreta: Desconsidera o aumento do número de torneiras."
      ],
      "explanation": "O trabalho total equivale a 8×6=48 torneira-horas. Com 12 torneiras, t=48/12=4 horas.",
      "concept": "Inversa: x×y=k (produto constante), mantido o trabalho ou a distância e a produtividade.",
      "trap": "Mais vazão total implica menos tempo, não mais.",
      "examTip": "Antes de calcular, preveja o sentido do resultado: mais trabalhadores para a mesma tarefa devem significar menos tempo.",
      "newExample": "Três bombas iguais esvaziam um reservatório em 20 horas; cinco bombas levam 3×20/5=12 horas.",
      "challenge": "Se três bombas levam 20 horas, quanto tempo levarão seis bombas idênticas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-002-02",
    "optionComments": [
      "Incorreta. 3 horas com doze torneiras fornecem apenas 36 torneira-horas, abaixo das 48 necessárias para encher o reservatório.",
      "Correta. O trabalho fixo é 8×6=48 torneira-horas. Como as torneiras têm a mesma vazão, 12t=48 e t=4 horas.",
      "Incorreta. 9 horas decorrem de multiplicar 6 por 12/8, como numa relação direta; mais torneiras reduzem o tempo, em relação inversa.",
      "Incorreta. Se fossem mantidas seis horas, as doze torneiras forneceriam 72 torneira-horas, ultrapassando as 48 necessárias."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-002-03",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-002",
      "topic": "MAT-07-002 — Como reconhecer a regra de três inversa? Cinco pessoas realizam um serviço fixo em 12 dias. Quanto levam 8 pessoas com igual produtividade?",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Doze servidores, trabalhando 6 horas diárias, concluem um lote em 15 dias. Dez servidores de mesma produtividade passarão a trabalhar 9 horas diárias. Em quantos dias terminarão o mesmo lote?",
      "options": [
        "18 dias",
        "10 dias",
        "15 dias",
        "12 dias"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Ignora parte do aumento da jornada e aplica relação direta indevida.",
        "Incorreta: Exagera a redução do tempo.",
        "Incorreta: Mantém o prazo sem levar em conta pessoas e jornada.",
        "Correta: O esforço total é 12×6×15=1.080 servidor-horas. Com 10 servidores durante 9 horas por dia: 1.080/(10×9)=12 dias."
      ],
      "explanation": "O esforço total é 12×6×15=1.080 servidor-horas. Com 10 servidores durante 9 horas por dia: 1.080/(10×9)=12 dias.",
      "concept": "Inversa: x×y=k (produto constante), mantido o trabalho ou a distância e a produtividade.",
      "trap": "Número de servidores e horas por dia afetam conjuntamente o prazo.",
      "examTip": "Antes de calcular, preveja o sentido do resultado: mais trabalhadores para a mesma tarefa devem significar menos tempo.",
      "newExample": "Se dez servidores concluem uma tarefa em 6 dias, quinze servidores igualmente produtivos concluem em 10×6/15=4 dias.",
      "challenge": "Se dez servidores fazem a tarefa em 6 dias, quantos dias levarão cinco com igual rendimento?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-002-03",
    "optionComments": [
      "Incorreta. 18 dias resultariam de ajustar apenas a redução de 12 para 10 servidores, mantendo seis horas diárias. A jornada aumenta para nove horas.",
      "Incorreta. Dez dias com dez servidores e nove horas por dia produzem 900 servidor-horas, insuficientes para as 1080 requeridas.",
      "Incorreta. Quinze dias com a nova equipe fornecem 10×9×15=1350 servidor-horas; o lote necessita apenas 1080.",
      "Correta. O esforço total é 12×6×15=1080 servidor-horas. A nova capacidade diária é 10×9=90 servidor-horas; 1080/90=12 dias."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-002-04",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-002",
      "topic": "MAT-07-002 — Como reconhecer a regra de três inversa? Cinco pessoas realizam um serviço fixo em 12 dias. Quanto levam 8 pessoas com igual produtividade?",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Analise: I. Dobrando máquinas idênticas, o tempo de um mesmo lote cai à metade. II. Dobrando a quantidade do lote e mantendo máquinas, o tempo cai à metade. III. Se a produtividade das máquinas for diferente, não se pode aplicar a proporcionalidade inversa sem ajuste. Assinale a alternativa correta.",
      "options": [
        "I, II e III",
        "Somente I e III",
        "Somente I e II",
        "Somente II e III"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Inclui II, que é falsa.",
        "Correta: I é verdadeira sob rendimento constante; II é falsa, pois trabalho dobrado exige tempo dobrado; III é verdadeira porque o modelo requer rendimentos iguais.",
        "Incorreta: Inclui II, que inverte incorretamente trabalho e prazo.",
        "Incorreta: Exclui I, verdadeira, e mantém II, falsa."
      ],
      "explanation": "I é verdadeira sob rendimento constante; II é falsa, pois trabalho dobrado exige tempo dobrado; III é verdadeira porque o modelo requer rendimentos iguais.",
      "concept": "Inversa: x×y=k (produto constante), mantido o trabalho ou a distância e a produtividade.",
      "trap": "Fixar claramente qual grandeza — trabalho, pessoas, máquinas ou tempo — se mantém constante.",
      "examTip": "Antes de calcular, preveja o sentido do resultado: mais trabalhadores para a mesma tarefa devem significar menos tempo.",
      "newExample": "Oito torneiras enchem um tanque em 9 horas; seis torneiras de igual vazão levam 8×9/6=12 horas.",
      "challenge": "Se oito torneiras enchem em 9 horas, quantas horas levarão 12 torneiras iguais?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-002-04",
    "optionComments": [
      "Incorreta. II é falsa: com a mesma quantidade de máquinas e produtividade, dobrar o trabalho dobra o prazo, e não o reduz à metade.",
      "Correta. I é verdadeira para máquinas idênticas: dobrar a capacidade reduz o tempo pela metade. II é falsa, pois trabalho e tempo são diretamente proporcionais. III é verdadeira porque vazões diferentes requerem ajuste.",
      "Incorreta. A alternativa inclui II, falsa: o prazo é quantidade de trabalho dividida pela capacidade produtiva; dobrar o numerador dobra o prazo.",
      "Incorreta. I é verdadeira, pois aumentar a quantidade de máquinas idênticas aumenta a produção por hora. II é falsa, então essa combinação não procede."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-003-02",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-003",
      "topic": "MAT-07-003 — Como resolver uma regra de três composta? Se 4 máquinas fazem 240 peças em 6 horas, quantas farão 6 máquinas em 8 horas, com igual produtividade?",
      "type": "classica",
      "difficulty": "media",
      "stem": "Três equipes idênticas processam 120 documentos em 4 horas. Quantos documentos serão processados por cinco equipes, em 6 horas, com igual rendimento?",
      "options": [
        "200 documentos",
        "360 documentos",
        "300 documentos",
        "240 documentos"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Considera só o aumento do número de equipes.",
        "Incorreta: Exagera um dos fatores de escala.",
        "Correta: Multiplique a produção pelos fatores relativos: 120×(5/3)×(6/4)=300 documentos.",
        "Incorreta: Considera só o aumento de horas e ignora parte da equipe."
      ],
      "explanation": "Multiplique a produção pelos fatores relativos: 120×(5/3)×(6/4)=300 documentos.",
      "concept": "Isole a incógnita e ajuste por fatores diretos ou inversos, mantendo constantes as demais condições.",
      "trap": "Na regra composta, todas as variáveis pertinentes devem entrar na equação.",
      "examTip": "Classifique cada coluna comparando-a à incógnita: direta mantém a razão; inversa inverte-a.",
      "newExample": "Três máquinas fazem 180 peças em 4 horas; cinco máquinas fazem 180×5/3×6/4=450 peças em 6 horas.",
      "challenge": "Se cinco máquinas fazem 450 peças em 6 horas, quanto fazem dez máquinas em 3 horas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-003-02",
    "optionComments": [
      "Incorreta. 200 resulta de 120×5/3, considerando somente o aumento de equipes e mantendo quatro horas. O tempo também cresce para seis horas.",
      "Incorreta. 360 excede a capacidade dada: cada equipe produz 120/(3×4)=10 documentos por hora; cinco equipes em seis horas produzem 300.",
      "Correta. Cada equipe processa 10 documentos por hora. Assim 5×6×10=300 documentos, ajustando simultaneamente equipes e tempo.",
      "Incorreta. 240 exigiriam taxa de 8 documentos por equipe-hora nas cinco equipes durante seis horas, inferior aos 10 documentos por equipe-hora informados."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-003-03",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-003",
      "topic": "MAT-07-003 — Como resolver uma regra de três composta? Se 4 máquinas fazem 240 peças em 6 horas, quantas farão 6 máquinas em 8 horas, com igual produtividade?",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Seis impressoras iguais imprimem 720 páginas em 3 horas. Quantas horas quatro dessas impressoras precisam para imprimir 960 páginas?",
      "options": [
        "6 horas",
        "4 horas",
        "8 horas",
        "9 horas"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Para mais páginas, o prazo cresce na razão 960/720=4/3. Para menos impressoras, cresce por 6/4=3/2: t=3×(4/3)×(3/2)=6 horas.",
        "Incorreta: Desconsidera a redução da quantidade de impressoras.",
        "Incorreta: Superestima o efeito da redução de impressoras.",
        "Incorreta: Aplica relações diretas em todas as colunas."
      ],
      "explanation": "Para mais páginas, o prazo cresce na razão 960/720=4/3. Para menos impressoras, cresce por 6/4=3/2: t=3×(4/3)×(3/2)=6 horas.",
      "concept": "Isole a incógnita e ajuste por fatores diretos ou inversos, mantendo constantes as demais condições.",
      "trap": "Para a incógnita tempo, quantidade de páginas é direta; número de impressoras é inversa.",
      "examTip": "Classifique cada coluna comparando-a à incógnita: direta mantém a razão; inversa inverte-a.",
      "newExample": "Quatro pessoas montam 96 kits em 3 dias; seis pessoas montam 96×6/4×5/3=240 kits em 5 dias.",
      "challenge": "Se seis pessoas montam 240 kits em 5 dias, quantos kits montam três pessoas em 5 dias?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-003-03",
    "optionComments": [
      "Correta. A produção por impressora-hora é 720/(6×3)=40 páginas. Quatro impressoras produzem 160 páginas/h; 960/160=6 horas.",
      "Incorreta. Quatro horas seriam suficientes com seis impressoras, pois 6×40×4=960. Com quatro, seriam somente 640 páginas.",
      "Incorreta. Oito horas com quatro impressoras produziriam 4×40×8=1280 páginas; o lote requerido é de 960 páginas.",
      "Incorreta. Nove horas com quatro impressoras produziriam 1440 páginas. O prazo deve ajustar a razão direta das páginas e a razão inversa das impressoras, dando seis horas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-003-04",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-003",
      "topic": "MAT-07-003 — Como resolver uma regra de três composta? Se 4 máquinas fazem 240 peças em 6 horas, quantas farão 6 máquinas em 8 horas, com igual produtividade?",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Considere rendimento constante. I. Dobrar trabalhadores dobra a produção no mesmo tempo. II. Dobrar o serviço e os trabalhadores simultaneamente mantém o prazo. III. Dobrar o tempo com a mesma equipe mantém a quantidade produzida. Indique a sequência V/F.",
      "options": [
        "F, V, F",
        "V, V, V",
        "V, V, F",
        "V, F, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: I é verdadeira: dobrar trabalhadores dobra produção.",
        "Incorreta: III é falsa: tempo e produção são diretamente proporcionais.",
        "Correta: I e II são verdadeiras, pois produção = taxa×trabalhadores×tempo; III é falsa: com trabalho contínuo e taxa constante, dobrar o tempo dobra a produção.",
        "Incorreta: II é verdadeira e III é falsa."
      ],
      "explanation": "I e II são verdadeiras, pois produção = taxa×trabalhadores×tempo; III é falsa: com trabalho contínuo e taxa constante, dobrar o tempo dobra a produção.",
      "concept": "Isole a incógnita e ajuste por fatores diretos ou inversos, mantendo constantes as demais condições.",
      "trap": "Identificar se a produção é a incógnita ou se o serviço fixo é a condição.",
      "examTip": "Classifique cada coluna comparando-a à incógnita: direta mantém a razão; inversa inverte-a.",
      "newExample": "Duas impressoras produzem 600 folhas em 5 horas; três impressoras produzem 600×3/2×4/5=720 folhas em 4 horas.",
      "challenge": "Quanto tempo quatro impressoras iguais levarão para produzir 720 folhas à mesma taxa do exemplo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-003-04",
    "optionComments": [
      "Incorreta. I é verdadeira: com produtividade e tempo fixos, dobrar trabalhadores duplica a capacidade e a produção.",
      "Incorreta. III é falsa: com equipe e taxa fixas, a produção é proporcional ao tempo, portanto dobra quando o tempo dobra.",
      "Correta. Produção=taxa individual×trabalhadores×tempo. I dobra o fator trabalhadores; II dobra produção requerida e capacidade na mesma razão, mantendo o prazo; III contradiz a relação direta com o tempo.",
      "Incorreta. II é verdadeira, pois trabalho dobrado dividido por capacidade dobrada mantém o prazo. III é falsa, porque dobrar o tempo dobra a produção."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-07-004-02",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-004",
      "topic": "MAT-07-004 — Uma planta usa escala 1:250. Que distância real representa um segmento de 8 cm, e por que as unidades devem ser conferidas?",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma planta está na escala 1:75. Quanto representa, na realidade, um segmento de 12 cm?",
      "options": [
        "0,9 metro",
        "90 metros",
        "16 metros",
        "9 metros"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Divide por 1.000 em vez de 100 na conversão.",
        "Incorreta: Converte centímetros para metros com fator incorreto.",
        "Incorreta: Aplica a razão 12/75 em vez de multiplicar.",
        "Correta: 12×75=900 cm=9 m. É necessário converter centímetros para metros dividindo por 100."
      ],
      "explanation": "12×75=900 cm=9 m. É necessário converter centímetros para metros dividindo por 100.",
      "concept": "Escala numérica 1:n = medida no desenho/medida real, expressas na mesma unidade.",
      "trap": "Escala é relação entre comprimentos na mesma unidade.",
      "examTip": "Escreva primeiro “1 cm representa n cm”, converta as unidades e só depois calcule.",
      "newExample": "Na escala 1:100, 3,5 cm na planta equivalem a 350 cm, isto é, 3,5 m reais.",
      "challenge": "Na escala 1:100, quantos centímetros mede uma parede de 8 m na planta?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-07-004-02",
    "optionComments": [
      "Incorreta. 0,9 m resulta de dividir 900 cm por 1000, mas a conversão de centímetros para metros usa o divisor 100.",
      "Incorreta. 90 m equivale a 9000 cm; a escala produz 12×75=900 cm, não 9000.",
      "Incorreta. A escala 1:75 significa que cada centímetro do desenho vale 75 cm reais; 16 m não corresponde ao segmento de 12 cm.",
      "Correta. A dimensão real é 12×75=900 cm. Como 100 cm equivalem a um metro, o resultado é 9 m."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT070_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut070(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-070 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-070 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-070 contém IDs órfãos');return result;}
