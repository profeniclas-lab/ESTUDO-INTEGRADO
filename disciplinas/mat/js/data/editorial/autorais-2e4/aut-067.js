// AUT-067: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-04-002-01",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-002",
      "topic": "Números primos e fatoração",
      "type": "ce",
      "difficulty": "media",
      "stem": "O número 1 é primo, pois somente pode ser dividido exatamente por 1.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: primo precisa ter exatamente dois divisores positivos distintos; 1 tem apenas um.",
        "Correta: 1 não é primo nem composto."
      ],
      "explanation": "Primo é o natural maior que 1 com somente dois divisores positivos, 1 e ele mesmo.",
      "concept": "Um primo tem exatamente dois divisores positivos distintos: 1 e ele próprio. O número 1 não é primo. A fatoração de um inteiro positivo maior que 1 em primos é única, salvo a ordem.",
      "trap": "Acreditar que ter poucos divisores basta: o número 1 é exceção fundamental.",
      "examTip": "Bancas misturam fatores primos e quantidade de divisores. O expoente aumenta em 1 ao contar possibilidades: não multiplique somente os expoentes.",
      "newExample": "2 é primo e é o único primo par.",
      "challenge": "Por que 0 não é um número primo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-04-002-01",
    "optionComments": [
      "Incorreta. Um primo precisa de exatamente dois divisores positivos distintos; 1 tem somente um, o próprio 1.",
      "Correta. O enunciado é falso: 1 não é primo nem composto, pois possui um único divisor positivo."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-002-06",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-002",
      "topic": "Números primos e fatoração",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Um arquivo precisa ter uma quantidade de páginas que seja quadrado perfeito e divisível por 150. Qual é o menor número positivo de páginas possível?",
      "options": [
        "450",
        "2.250",
        "3.600",
        "900"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: É múltiplo de 150, mas 2×3²×5² não é quadrado.",
        "Incorreta: Tem expoentes ímpares em 2 e 5.",
        "Incorreta: É quadrado e múltiplo, mas não é o mínimo.",
        "Correta: 150=2×3×5². Os expoentes do quadrado devem ser pares; mínimo 2²×3²×5²=900."
      ],
      "explanation": "150=2×3×5². Os expoentes do quadrado devem ser pares; mínimo 2²×3²×5²=900.",
      "concept": "Fatoração prima de quadrados perfeitos.",
      "trap": "Aceitar um múltiplo válido sem verificar mínimo.",
      "examTip": "Complete apenas os expoentes ímpares.",
      "newExample": "72=2³×3²; menor quadrado múltiplo é 144.",
      "challenge": "Menor quadrado positivo divisível por 98?",
      "desafioResposta": "196=2²×7².",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-04-002-06",
    "optionComments": [
      "Incorreta. 450=2×3²×5² é múltiplo de 150, mas o expoente de 2 é ímpar, logo não é quadrado.",
      "Incorreta. 2.250=2×3²×5³ tem expoentes ímpares de 2 e 5, incompatíveis com um quadrado perfeito.",
      "Incorreta. 3.600=60² é múltiplo de 150, mas não é mínimo, pois 900=30² também satisfaz as condições.",
      "Correta. 150=2×3×5²; os menores expoentes pares suficientes são 2,2,2. O menor quadrado múltiplo é 2²×3²×5²=900."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-002-07",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-002",
      "topic": "Números primos e fatoração",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe cada número à descrição: 1. 81; 2. 77; 3. 96; 4. 101. A. Primo. B. Produto de dois primos distintos. C. Potência de um único primo com expoente maior que 1. D. Produto de dois primos distintos em que um expoente supera 1.",
      "options": [
        "1–D; 2–B; 3–C; 4–A",
        "1–C; 2–B; 3–D; 4–A",
        "1–C; 2–A; 3–D; 4–B",
        "1–B; 2–C; 3–D; 4–A"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 81=3⁴ e 96=2⁵×3, não o contrário.",
        "Correta: 81=3⁴; 77=7×11; 96=2⁵×3; 101 não é divisível por 2,3,5,7, os primos até √101.",
        "Incorreta: 77=7×11; 101 é primo.",
        "Incorreta: 81 não possui dois fatores primos distintos; 77 possui."
      ],
      "explanation": "81=3⁴; 77=7×11; 96=2⁵×3; 101 não é divisível por 2,3,5,7, os primos até √101.",
      "concept": "A fatoração única caracteriza a estrutura de um inteiro.",
      "trap": "Confundir fatores repetidos com fatores distintos.",
      "examTip": "Escreva a potência de cada primo explicitamente.",
      "newExample": "49=7² é potência de um único primo, já 98=2×7² possui dois.",
      "challenge": "Classifique 121 e 143.",
      "desafioResposta": "121=11²; 143=11×13.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-04-002-07",
    "optionComments": [
      "Incorreta. 81=3⁴ tem apenas um primo distinto (C); 96=2⁵×3 tem dois primos distintos, um repetido (D). A alternativa troca as descrições.",
      "Correta. 81=3⁴ (C); 77=7×11 (B); 96=2⁵×3 (D); 101 não é divisível por 2,3,5,7, os primos até √101, então é primo (A).",
      "Incorreta. 77=7×11 não é primo; 101 é primo, não produto de dois primos distintos. As descrições A e B foram trocadas.",
      "Incorreta. 81 é potência de um único primo, não produto de dois distintos; 77 tem dois fatores primos distintos."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-002-08",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-002",
      "topic": "Números primos e fatoração",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Para acondicionar 360 fichas, o setor admite caixas com capacidade igual a um divisor positivo de 360, entre 5 e 25 fichas inclusive, mas exige que a capacidade tenha exatamente três divisores positivos. Qual capacidade atende?",
      "options": [
        "9",
        "8",
        "15",
        "25"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Um número com três divisores é p², p primo. No intervalo, as opções são 9 e 25. 360=2³×3²×5, então só 9 divide 360.",
        "Incorreta: 8 tem quatro divisores: 1,2,4,8.",
        "Incorreta: 15 tem quatro divisores: 1,3,5,15.",
        "Incorreta: Tem três divisores, mas não divide 360."
      ],
      "explanation": "Um número com três divisores é p², p primo. No intervalo, as opções são 9 e 25. 360=2³×3²×5, então só 9 divide 360.",
      "concept": "A quantidade de divisores de p^a é a+1.",
      "trap": "Atender só à condição de divisores, não ao encaixe exato.",
      "examTip": "Combine todas as restrições antes de escolher.",
      "newExample": "36 admite capacidade 4 e 9, ambas com três divisores positivos.",
      "challenge": "Qual divisor de 252 entre 5 e 30 tem exatamente três divisores?",
      "desafioResposta": "9: 25 não divide 252.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-04-002-08",
    "optionComments": [
      "Correta. 9=3² tem exatamente três divisores, 1,3,9, e divide 360, pois 360/9=40.",
      "Incorreta. 8=2³ tem quatro divisores, 1,2,4,8; a divisibilidade por 360 não basta.",
      "Incorreta. 15=3×5 tem quatro divisores positivos, 1,3,5,15; não cumpre a condição de três.",
      "Incorreta. 25=5² tem três divisores, mas 360 possui só um fator 5 na fatoração, então não é divisível por 25."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-003-03",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-003",
      "topic": "Mínimo múltiplo comum (MMC)",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Três alarmes soam juntos agora. Eles se repetem a cada 12, 18 e 30 minutos, respectivamente. Após quantos minutos voltarão a soar juntos pela primeira vez?",
      "options": [
        "60",
        "90",
        "120",
        "180"
      ],
      "answer": 3,
      "optionComments": [
        "60 não é múltiplo de 18, portanto o segundo alarme não coincidiria.",
        "90 não é múltiplo de 12, portanto não serve.",
        "120 não é múltiplo de 18, portanto não há coincidência.",
        "Correta: MMC(12,18,30)=2²×3²×5=180 minutos."
      ],
      "explanation": "12=2²×3; 18=2×3²; 30=2×3×5. MMC=2²×3²×5=180. A regra utilizada é: O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo.",
      "trap": "Aplicar MDC, somar os três períodos ou aceitar um valor que não seja múltiplo de todos.",
      "examTip": "Reconheça palavras como “voltam a coincidir”, “juntos novamente” e “menor tempo comum”. Se houver três intervalos, use os três no MMC.",
      "newExample": "Se períodos fossem 8, 12 e 18 minutos, a primeira coincidência seria em 72 minutos.",
      "challenge": "Se os alarmes começassem juntos às 07h35, a que horas soariam juntos após 180 min?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-04-003-03",
    "optionComments": [
      "Incorreta. 60 é múltiplo de 12 e 30, porém não de 18; o segundo alarme não toca nesse instante.",
      "Incorreta. 90 é múltiplo de 18 e 30, mas 90/12=7,5 ciclos; o primeiro não coincide.",
      "Incorreta. 120 é múltiplo de 12 e 30, mas 120/18 não é inteiro; falha o requisito de simultaneidade.",
      "Correta. 12=2²×3; 18=2×3²; 30=2×3×5. O MMC utiliza os maiores expoentes: 2²×3²×5=180."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-003-04",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-003",
      "topic": "Mínimo múltiplo comum (MMC)",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Dois avisos se repetem a cada 16 e 24 minutos e coincidiram às 9h10. O intervalo até a próxima coincidência é ___ minutos, que ocorrerá às ___.",
      "options": [
        "48 e 9h58",
        "8 e 9h18",
        "24 e 9h34",
        "96 e 10h46"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: MMC(16,24)=48; 9h10+48 min=9h58.",
        "8 é o MDC(16,24), não o MMC.",
        "24 não é múltiplo de 16, portanto os eventos não coincidiriam.",
        "96 é múltiplo comum, mas não é o menor."
      ],
      "explanation": "16=2⁴ e 24=2³×3; MMC=2⁴×3=48. Somando 48 minutos a 9h10 chegamos a 9h58.",
      "concept": "O MMC(a,b) é o menor inteiro positivo divisível por ambos; obtém-se, na fatoração, escolhendo os maiores expoentes de cada primo.",
      "trap": "Usar MDC ou selecionar um múltiplo comum que não seja o menor.",
      "examTip": "Reconheça palavras como “voltam a coincidir”, “juntos novamente” e “menor tempo comum”. Se houver três intervalos, use os três no MMC.",
      "newExample": "Períodos 15 e 20 minutos coincidem novamente após MMC=60 min.",
      "challenge": "Se o encontro inicial fosse às 23h40, quando ocorreria a próxima coincidência?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-04-003-04",
    "optionComments": [
      "Correta. 16=2⁴, 24=2³×3; MMC=2⁴×3=48. Somando 48 minutos a 9h10, chega-se a 9h58.",
      "Incorreta. 8 é o MDC, não o MMC; nenhum período completo de 16 ou 24 minutos transcorre em oito minutos.",
      "Incorreta. 24 completa o segundo ciclo, mas 24/16=1,5; os avisos não coincidem às 9h34.",
      "Incorreta. 96 é múltiplo comum, porém a primeira coincidência ocorre após 48 minutos, não 96."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-003-06",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-003",
      "topic": "Mínimo múltiplo comum (MMC)",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma rotina inicia às 8h e repete a cada 24 min; outra inicia às 8h12 e repete a cada 36 min. Ambas funcionam até 12h, inclusive. Quantas coincidências ocorrem nesse intervalo?",
      "options": [
        "4",
        "2",
        "3",
        "10"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Conta indevidamente 8h ou 12h como coincidências.",
        "Incorreta: Desconsidera a coincidência às 11h12.",
        "Correta: Primeira: 8h48 (48=2×24=12+36). As seguintes distam MMC(24,36)=72 min: 10h e 11h12. São 3; 12h24 está fora.",
        "Incorreta: Usa o intervalo de 24 min sem considerar a segunda rotina."
      ],
      "explanation": "Primeira: 8h48 (48=2×24=12+36). As seguintes distam MMC(24,36)=72 min: 10h e 11h12. São 3; 12h24 está fora.",
      "concept": "Ciclos com fases diferentes exigem achar a primeira interseção.",
      "trap": "Começar a contar antes da coincidência.",
      "examTip": "Liste alguns instantes até identificar a fase comum.",
      "newExample": "Ciclos 6 e 8 com início 0 e 2 encontram-se em 18, repetindo a cada 24.",
      "challenge": "Ciclos 10 e 15 com início 0 e 5: primeira coincidência?",
      "desafioResposta": "20 minutos.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-04-003-06",
    "optionComments": [
      "Incorreta. Às 8h a segunda rotina ainda não iniciou; às 12h, 228 minutos após 8h12 não são múltiplos de 36. Há só três coincidências.",
      "Incorreta. Exclui uma coincidência válida: os horários são 8h48, 10h e 11h12, separados pelo MMC de 72 minutos.",
      "Correta. Em minutos após 8h, t é múltiplo de 24 e t−12 de 36. Os instantes válidos até 240 são 48,120,192: três coincidências.",
      "Incorreta. Conta ciclos de apenas uma rotina; a segunda tem período de 36 minutos e início defasado, restringindo as coincidências."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-003-07",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-003",
      "topic": "Mínimo múltiplo comum (MMC)",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "O MMC de 72 e um inteiro positivo n é 360. Se n é o menor inteiro positivo que satisfaz essa condição, n vale ___ e MDC(72,n) vale ___.",
      "options": [
        "10; 2",
        "15; 3",
        "45; 9",
        "5; 1"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Funciona, mas 10 não é o menor n.",
        "Incorreta: Funciona, mas 15 não é o menor n.",
        "Incorreta: Funciona, mas 45 não é o menor n.",
        "Correta: 72=2³×3²; 360=2³×3²×5. Falta apenas o fator 5, logo o menor n é 5 e MDC(72,5)=1."
      ],
      "explanation": "72=2³×3²; 360=2³×3²×5. Falta apenas o fator 5, logo o menor n é 5 e MDC(72,5)=1.",
      "concept": "MMC usa os maiores expoentes; MDC, os menores.",
      "trap": "Introduzir fatores já presentes sem necessidade.",
      "examTip": "Compare as fatorações do MMC e do número conhecido.",
      "newExample": "MMC(12,n)=60: menor n=5.",
      "challenge": "MMC(18,n)=126: menor n e MDC?",
      "desafioResposta": "7 e 1.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-04-003-07",
    "optionComments": [
      "Incorreta. 10 fornece MMC 360 e MDC 2, mas não é mínimo: 5 já fornece o fator que falta em 72.",
      "Incorreta. 15 fornece MMC 360 e MDC 3, porém repete um fator 3 que já existe em 72; 5 é suficiente.",
      "Incorreta. 45 fornece MMC 360 e MDC 9, mas repete 3² sem necessidade. O menor n é 5.",
      "Correta. 72=2³×3² e 360=2³×3²×5. Basta o fator ausente 5, logo n=5 e MDC(72,5)=1."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-004-02",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-004",
      "topic": "Máximo divisor comum (MDC)",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "O MDC(48,72) vale ___. Com 48 canetas e 72 blocos, o maior número de conjuntos idênticos, sem sobra e usando tudo, é ___.",
      "options": [
        "12 e 12",
        "24 e 24",
        "8 e 24",
        "24 e 72"
      ],
      "answer": 1,
      "optionComments": [
        "12 é divisor comum, mas não o maior possível.",
        "Correta: MDC(48,72)=24; são 24 conjuntos, cada um com 2 canetas e 3 blocos.",
        "O primeiro valor está incorreto: o MDC é 24, não 8.",
        "O MDC é 24, mas não é possível fazer 72 conjuntos com 48 canetas."
      ],
      "explanation": "48=2⁴×3; 72=2³×3². Fatores comuns dão 2³×3=24, a quantidade máxima de conjuntos.",
      "concept": "MDC(a,b) é o maior inteiro positivo que divide ambos; na fatoração, selecionam-se os fatores primos comuns com seus menores expoentes.",
      "trap": "Aceitar um divisor comum menor como se fosse máximo.",
      "examTip": "“Maior quantidade de kits idênticos”, “maior medida que divide tudo” e “sem deixar sobras” são pistas para MDC; cheque a pergunta exata.",
      "newExample": "MDC(36,60)=12, logo 36 e 60 itens geram no máximo 12 conjuntos idênticos.",
      "challenge": "Quantos itens de cada tipo há por conjunto?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-04-004-02",
    "optionComments": [
      "Incorreta. 12 divide ambos os totais, mas 24 também divide e é maior; 12 conjuntos não são o máximo.",
      "Correta. 48=2⁴×3 e 72=2³×3²; MDC=2³×3=24. São 24 conjuntos com 2 canetas e 3 blocos cada.",
      "Incorreta. 8 é divisor comum, mas não o maior; o máximo é 24, tanto para o MDC quanto para o número de conjuntos.",
      "Incorreta. O MDC é 24, mas 72 conjuntos exigiriam ao menos 72 canetas, e só há 48; 72 não divide 48."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-004-04",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-004",
      "topic": "Máximo divisor comum (MDC)",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. MDC(16,24)=8. II. MDC(15,28)=1. III. MDC(40,60)=10. Quais assertivas são verdadeiras?",
      "options": [
        "Somente I e II.",
        "Somente I e III.",
        "Somente II e III.",
        "I, II e III."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I=8, II=1 (coprimos) e III é falsa porque MDC(40,60)=20.",
        "III é falsa; dois números coprimos ainda possuem MDC=1.",
        "III é falsa e I é verdadeira.",
        "III é falsa: 20 divide 40 e 60 e é maior que 10."
      ],
      "explanation": "MDC(16,24)=8; 15=3×5 e 28=2²×7 (MDC=1); 40=2³×5 e 60=2²×3×5 (MDC=20).",
      "concept": "MDC(a,b) é o maior inteiro positivo que divide ambos; na fatoração, selecionam-se os fatores primos comuns com seus menores expoentes.",
      "trap": "Confundir um divisor comum qualquer (10) com o maior divisor comum (20).",
      "examTip": "“Maior quantidade de kits idênticos”, “maior medida que divide tudo” e “sem deixar sobras” são pistas para MDC; cheque a pergunta exata.",
      "newExample": "MDC(18,35)=1 e MDC(50,75)=25. O caso ilustra: MDC(a,b) é o maior inteiro positivo que divide ambos; na fatoração, selecionam-se os fatores primos comuns com seus menores expoentes.",
      "challenge": "Explique por que todo par de números primos distintos possui MDC 1.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-04-004-04",
    "optionComments": [
      "Correta. I: MDC(16,24)=8; II: 15 e 28 são coprimos, logo MDC=1; III: MDC(40,60)=20, não 10. Apenas I e II.",
      "Incorreta. I é verdadeira, mas III é falsa porque 20 divide 40 e 60 e é maior que 10; II também é verdadeira.",
      "Incorreta. II é verdadeira; III é falsa e I é verdadeira, pois os menores expoentes comuns em 16 e 24 dão 2³=8.",
      "Incorreta. III é falsa: 40=2³×5 e 60=2²×3×5; o MDC é 2²×5=20. I e II são verdadeiras."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-004-07",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-004",
      "topic": "Máximo divisor comum (MDC)",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Dois inteiros positivos têm MDC 12 e MMC 420. Um deles é 60. Qual é o outro?",
      "options": [
        "70",
        "72",
        "84",
        "420"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Divide o MMC por 6 sem aplicar a relação produto.",
        "Incorreta: MDC(60,72)=12, mas MMC=360.",
        "Correta: a×b=MDC×MMC=12×420=5.040; b=5.040/60=84. De fato, MDC(60,84)=12.",
        "Incorreta: MDC(60,420)=60, não 12."
      ],
      "explanation": "a×b=MDC×MMC=12×420=5.040; b=5.040/60=84. De fato, MDC(60,84)=12.",
      "concept": "Identidade do produto para dois inteiros positivos.",
      "trap": "Conferir só uma das duas condições.",
      "examTip": "Calcule o outro número e confira ambos os dados.",
      "newExample": "MDC=5, MMC=60, a=15: b=20.",
      "challenge": "MDC=6, MMC=180, a=30: b?",
      "desafioResposta": "36.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-04-004-07",
    "optionComments": [
      "Incorreta. 60×70=4.200, diferente de MDC×MMC=12×420=5.040; além disso MDC(60,70)=10.",
      "Incorreta. 72 satisfaz MDC 12, mas o MMC correspondente é 60×72/12=360, não 420.",
      "Correta. Pela identidade a×b=MDC×MMC, b=12×420/60=84. MDC(60,84)=12 e MMC=60×84/12=420.",
      "Incorreta. 420 é múltiplo de 60, portanto o MDC é 60, não 12, embora o MMC seja 420."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-005-02",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-005",
      "topic": "Problemas de ciclos, agrupamentos e repartições",
      "type": "classica",
      "difficulty": "media",
      "stem": "Dois ônibus partem juntos às 8h e repetem as partidas a cada 20 e 30 minutos, respectivamente. A próxima partida simultânea será às:",
      "options": [
        "8h30",
        "8h40",
        "9h00",
        "9h30"
      ],
      "answer": 2,
      "optionComments": [
        "30 minutos não são múltiplos de 20.",
        "40 minutos não são múltiplos de 30.",
        "Correta: MMC(20,30)=60 minutos, e 8h+60min=9h.",
        "90 minutos são múltiplos de 30, mas não de 20."
      ],
      "explanation": "20=2²×5 e 30=2×3×5; MMC=2²×3×5=60 min. Portanto 8h+1h=9h. A regra utilizada é: MMC procura o primeiro múltiplo comum positivo, útil para simultaneidade periódica. MDC procura o maior divisor comum, útil para particionar sem sobra com a maior quantidade de grupos. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "MMC procura o primeiro múltiplo comum positivo, útil para simultaneidade periódica. MDC procura o maior divisor comum, útil para particionar sem sobra com a maior quantidade de grupos.",
      "trap": "Usar apenas o intervalo de um dos ônibus.",
      "examTip": "Não decida só pela palavra “maior” ou “menor”: identifique se o resultado precisa ser múltiplo ou divisor dos números do enunciado.",
      "newExample": "Partidas a cada 12 e 15 minutos coincidem novamente após 60 minutos.",
      "challenge": "Se começassem às 7h45, a que horas voltariam a partir juntos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-04-005-02",
    "optionComments": [
      "Incorreta. 30 minutos são múltiplos de 30, mas não de 20; só um ônibus parte às 8h30.",
      "Incorreta. 40 minutos são múltiplos de 20, mas não de 30; não há partida simultânea às 8h40.",
      "Correta. 20=2²×5 e 30=2×3×5; MMC=2²×3×5=60 minutos. A primeira coincidência após 8h é às 9h.",
      "Incorreta. 90 minutos são múltiplos de 30, mas não de 20; a primeira coincidência ocorre antes, às 9h."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-005-03",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-005",
      "topic": "Problemas de ciclos, agrupamentos e repartições",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma instituição possui 84 lápis e 126 canetas e quer montar o maior número de kits idênticos, sem qualquer sobra. Quantos kits são possíveis e quantos itens de cada tipo terá cada kit?",
      "options": [
        "21 kits, com 4 lápis e 6 canetas cada.",
        "42 kits, com 2 lápis e 3 canetas cada.",
        "63 kits, com 2 lápis e 2 canetas cada.",
        "14 kits, com 6 lápis e 9 canetas cada."
      ],
      "answer": 1,
      "optionComments": [
        "21 divide ambos os totais, mas não é o maior número de kits possível.",
        "Correta: MDC(84,126)=42; cada kit reúne 84/42=2 lápis e 126/42=3 canetas.",
        "63 não divide 84; a composição também não recompõe o total de lápis.",
        "14 kits são possíveis, mas não representam o máximo."
      ],
      "explanation": "84=2²×3×7; 126=2×3²×7; MDC=2×3×7=42. O quociente por 42 fornece 2 lápis e 3 canetas.",
      "concept": "MMC procura o primeiro múltiplo comum positivo, útil para simultaneidade periódica. MDC procura o maior divisor comum, útil para particionar sem sobra com a maior quantidade de grupos.",
      "trap": "Interpretar máximo de kits como MMC, ou parar em um divisor menor.",
      "examTip": "Não decida só pela palavra “maior” ou “menor”: identifique se o resultado precisa ser múltiplo ou divisor dos números do enunciado.",
      "newExample": "Com 48 e 80 unidades, MDC=16; são 16 kits iguais.",
      "challenge": "Se o material fosse 126 lápis e 210 canetas, quantos kits máximos seriam possíveis?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-04-005-03",
    "optionComments": [
      "Incorreta. 21 kits com 4 e 6 itens usam todos os materiais, porém 42 também divide ambos os totais e permite mais kits.",
      "Correta. 84=2²×3×7 e 126=2×3²×7; MDC=42. Cada kit recebe 84/42=2 lápis e 126/42=3 canetas.",
      "Incorreta. 63 não divide 84; 63 kits de dois lápis exigiriam 126 lápis, excedendo o estoque.",
      "Incorreta. 14 kits de 6 lápis e 9 canetas são possíveis, mas não maximizam o número de kits; o MDC é 42."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-005-04",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-005",
      "topic": "Problemas de ciclos, agrupamentos e repartições",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. Dois ciclos de 9 e 12 min têm primeira nova coincidência após 36 min. II. Em 72 e 90 objetos, podem ser formados no máximo 18 grupos idênticos sem sobra. III. MMC(8,12)×MDC(8,12)=8×12. Qual sequência está correta?",
      "options": [
        "V, F, V",
        "F, V, V",
        "V, V, V",
        "V, V, F"
      ],
      "answer": 2,
      "optionComments": [
        "II também é verdadeira, pois MDC(72,90)=18.",
        "I é verdadeira: MMC(9,12)=36.",
        "Correta: MMC=36, MDC(72,90)=18 e MMC(8,12)×MDC(8,12)=24×4=96=8×12.",
        "III é verdadeira pela identidade MMC×MDC=a×b para inteiros positivos."
      ],
      "explanation": "I: MMC(9,12)=36; II: MDC(72,90)=18; III: MMC(8,12)=24 e MDC(8,12)=4, produto 96=8×12.",
      "concept": "MMC procura o primeiro múltiplo comum positivo, útil para simultaneidade periódica. MDC procura o maior divisor comum, útil para particionar sem sobra com a maior quantidade de grupos.",
      "trap": "Trocar as operações em um item e deixar de conferir a identidade entre MMC e MDC.",
      "examTip": "Não decida só pela palavra “maior” ou “menor”: identifique se o resultado precisa ser múltiplo ou divisor dos números do enunciado.",
      "newExample": "MMC(6,15)×MDC(6,15)=30×3=90=6×15.",
      "challenge": "Se na III usássemos 12 e 18, a identidade continuaria verdadeira?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-04-005-04",
    "optionComments": [
      "Incorreta. II é verdadeira porque MDC(72,90)=18; a sequência erra a segunda posição.",
      "Incorreta. I é verdadeira: MMC(9,12)=36. As três afirmações são verdadeiras, portanto F na primeira posição é incorreto.",
      "Correta. MMC(9,12)=36; MDC(72,90)=18; MMC(8,12)×MDC(8,12)=24×4=96=8×12. V,V,V.",
      "Incorreta. III é verdadeira pela identidade MMC×MDC=a×b: 24×4=96=8×12."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-04-005-06",
      "moduleId": "MAT-04",
      "subtopicId": "MAT-04-005",
      "topic": "Problemas de ciclos, agrupamentos e repartições",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Três equipes arquivam 168, 210 e 294 documentos. Cada equipe fará pilhas do mesmo tamanho, sem misturar equipes e sem sobra. Cada pilha receberá uma etiqueta; as etiquetas vêm em cartelas de 8. Qual o menor número de cartelas inteiras necessário?",
      "options": [
        "2",
        "1",
        "3",
        "4"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: MDC(168,210,294)=42. Pilhas: 4+5+7=16. Cartelas=16/8=2.",
        "Incorreta: O total de pilhas ultrapassa 8.",
        "Incorreta: 16 pilhas já cabem em duas cartelas.",
        "Incorreta: Usa pilhas menores que a capacidade máxima, aumentando etiquetas."
      ],
      "explanation": "MDC(168,210,294)=42. Pilhas: 4+5+7=16. Cartelas=16/8=2.",
      "concept": "MDC maximiza a capacidade comum; divisão seguinte determina insumos.",
      "trap": "Confundir tamanho da pilha com quantidade de etiquetas.",
      "examTip": "Identifique a unidade de cada resultado.",
      "newExample": "60 e 84 em pilhas de 12: 5+7=12 pilhas; cartelas de 5 exigem 3.",
      "challenge": "96 e 144 em pilhas máximas, cartelas de 4: quantas?",
      "desafioResposta": "MDC=48; 5 pilhas, 2 cartelas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G04"
    },
    "id": "Q-MAT-04-005-06",
    "optionComments": [
      "Correta. O MDC de 168,210,294 é 42, o maior tamanho comum. São 4+5+7=16 pilhas, exigindo 16/8=2 cartelas.",
      "Incorreta. Uma cartela fornece oito etiquetas, menos que as 16 pilhas mínimas obtidas usando o MDC.",
      "Incorreta. Três cartelas fornecem 24 etiquetas; as 16 pilhas de tamanho máximo exigem apenas duas, logo três não é mínimo.",
      "Incorreta. Quatro cartelas são desnecessárias: o maior tamanho comum de 42 documentos minimiza o número de pilhas em 16."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; dados, cálculos, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT067_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut067(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-067 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-067 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-067 contém IDs órfãos');return result;}
