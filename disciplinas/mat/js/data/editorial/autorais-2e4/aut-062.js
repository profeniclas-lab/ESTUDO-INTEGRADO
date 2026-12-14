// AUT-062: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-12-002-08",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-002",
      "topic": "Operações e redução de termos semelhantes",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Sejam P=2x²−3x+4 e Q=−x²+5x−2. Julgue:\nI. P+2Q tem grau 1.\nII. 2P−Q tem coeficiente de x igual a −11.\nIII. P−Q e Q−P possuem o mesmo termo constante.\nQual sequência?",
      "options": [
        "V, F, V",
        "F, V, F",
        "V, V, F",
        "V, V, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II é verdadeira; III é falsa, pois os termos constantes são opostos.",
        "Incorreta: I é verdadeira: os quadráticos se cancelam.",
        "Correta: I e II são verdadeiras; os termos constantes de P−Q e Q−P são 6 e −6.",
        "Incorreta: III é falsa: trocar a ordem da subtração inverte os sinais."
      ],
      "explanation": "I: P+2Q=(2−2)x²+(−3+10)x+(4−4)=7x. II: 2P−Q=5x²−11x+10. III: P−Q=3x²−8x+6 e Q−P=−3x²+8x−6.",
      "concept": "O grau efetivo de um polinômio depende do maior expoente cujo coeficiente não é nulo.",
      "trap": "Presumir que a soma de quadráticos sempre permanece quadrática.",
      "examTip": "Verifique cancelamentos e lembre-se de que a subtração não é comutativa.",
      "newExample": "(x²+2x)−(x²−x)=3x, grau 1.",
      "challenge": "Para P=x²+1 e Q=−2x²+3, qual o grau de 2P+Q?",
      "desafioResposta": "2P+Q=5, grau 0.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-002-08",
    "optionComments": [
      "Incorreta. I é verdadeira pois P+2Q=7x, mas II também: 2P−Q=5x²−11x+10. III é falsa porque as constantes são 6 e −6.",
      "Incorreta. II é verdadeira e III falsa, mas I também é verdadeira: os termos quadráticos e constantes de P+2Q se anulam, restando 7x.",
      "Correta. P+2Q=7x, de grau 1; 2P−Q=5x²−11x+10; P−Q tem constante 6, enquanto Q−P tem constante −6. Logo V, V, F.",
      "Incorreta. I e II são verdadeiras, porém III é falsa porque a troca da ordem da subtração inverte o sinal de todos os coeficientes, inclusive a constante."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-003-02",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-003",
      "topic": "Distributiva e fator comum em evidência",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual a forma expandida de −3(2x−4)+x?",
      "options": [
        "−6x+12",
        "−5x+12",
        "−7x−12",
        "−5x−12"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Esquece o +x após expandir o parêntese.",
        "Correta: Distribua −3: −6x+12; ao somar x, obtemos −5x+12.",
        "Incorreta: Erra o sinal da constante e subtrai x indevidamente.",
        "Incorreta: Acerta o coeficiente, mas erra o sinal do produto −3×−4."
      ],
      "explanation": "Distribua −3: −6x+12; ao somar x, obtemos −5x+12. A regra utilizada é: a(b+c)=ab+ac; fatorar por evidência é o processo inverso: ab+ac=a(b+c). Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "a(b+c)=ab+ac; fatorar por evidência é o processo inverso: ab+ac=a(b+c).",
      "trap": "Distribua o sinal negativo para todos os termos antes de reduzir.",
      "examTip": "Após fatorar, expanda o produto para conferir os coeficientes e sinais do polinômio original.",
      "newExample": "Desenvolver 4(2x−3) resulta em 8x−12.",
      "challenge": "Desenvolva 6(3x+1) usando a distributiva.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-12-003-02",
    "optionComments": [
      "Incorreta. −6x+12 é apenas o resultado da distributiva inicial, faltando somar o termo +x externo.",
      "Correta. Distribuindo −3, obtém-se −6x+12; somando x, o coeficiente linear fica −6+1=−5, resultando em −5x+12.",
      "Incorreta. O produto de −3 por −4 é positivo, e somar x a −6x resulta em −5x, não −7x.",
      "Incorreta. O termo linear está correto, mas −3×(−4)=+12; a constante não pode ser negativa."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-003-04",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-003",
      "topic": "Distributiva e fator comum em evidência",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Complete, evidenciando o maior fator comum inteiro e literal: 12x²−18x = ____; após expandir a fatoração, recupera-se ____.",
      "options": [
        "6(2x−3); 12x−18",
        "3x(4x−6); 12x²−18x",
        "6x(2x+3); 12x²+18x",
        "6x(2x−3); 12x²−18x"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Esquece o fator x comum aos dois termos.",
        "Incorreta: É uma fatoração válida, mas não evidencia o máximo fator comum solicitado pelo padrão do módulo.",
        "Incorreta: Troca o sinal da parcela negativa e produz polinômio diferente.",
        "Correta: O máximo fator comum é 6x, portanto 12x²−18x=6x(2x−3). A distributiva recupera os dois termos originais."
      ],
      "explanation": "O máximo fator comum é 6x, portanto 12x²−18x=6x(2x−3). A distributiva recupera os dois termos originais.",
      "concept": "a(b+c)=ab+ac; fatorar por evidência é o processo inverso: ab+ac=a(b+c).",
      "trap": "Procure simultaneamente o MDC dos coeficientes e a menor potência comum da variável.",
      "examTip": "Após fatorar, expanda o produto para conferir os coeficientes e sinais do polinômio original.",
      "newExample": "Fatore x²+5x: ambos os termos contêm x, logo x(x+5).",
      "challenge": "Qual é a fatoração de 4y²+8y com fator comum máximo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-12-003-04",
    "optionComments": [
      "Incorreta. O fator 6 sem x não recupera os termos originais: a expansão produz 12x−18, de grau inferior ao solicitado.",
      "Incorreta. A expansão é correta, mas 3x não é o maior fator comum; o máximo divisor comum de 12 e 18 é 6, e ambos os termos contêm x.",
      "Incorreta. O fator comum 6x é adequado, mas a troca de −3 por +3 altera o sinal do termo −18x.",
      "Correta. O maior fator comum é 6x; a distributiva dá 6x×2x−6x×3=12x²−18x, recuperando a expressão original."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-003-07",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-003",
      "topic": "Distributiva e fator comum em evidência",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "A diferença 18a²(b−2)−12a(b−2), para a,b reais, tem fatoração por maior fator comum monomial e pelo binômio dado: ___. Para a=2, b=5, seu valor é ___.",
      "options": [
        "6a(b−2)(3a−2); 144",
        "6a(b−2)(3a−2); 120",
        "6a(b−2)(3a−2); 72",
        "6a(b−2)(3a+2); 288"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Fator comum 6a(b−2); para a=2,b=5: 6×2×3×4=144.",
        "Incorreta: A fatoração é correta, mas o produto numérico não é 120.",
        "Incorreta: Omite o fator a=2 na substituição.",
        "Incorreta: Troca o sinal do termo −12a e obtém expressão diferente."
      ],
      "explanation": "Dividindo os termos por 6a(b−2), obtemos 3a e −2. A identidade fatorada vale inclusive quando o fator é zero, por distributividade. Substituindo, 12×3×4=144.",
      "concept": "Evidenciar fator comum é a operação inversa da distributiva.",
      "trap": "Esquecer um fator literal ou trocar o sinal ao retirar o fator.",
      "examTip": "Expanda mentalmente a fatoração para confirmar os termos originais.",
      "newExample": "15x(y+1)−10(y+1)=5(y+1)(3x−2).",
      "challenge": "Fatore 8p(q−1)+12(q−1).",
      "desafioResposta": "4(q−1)(2p+3).",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-003-07",
    "optionComments": [
      "Correta. A fatoração é 6a(b−2)(3a−2); para a=2 e b=5, resulta 12×3×4=144.",
      "Incorreta. A fatoração está correta, mas a substituição produz 12×3×4=144, não 120.",
      "Incorreta. A identidade fatorada está correta; o fator 6a vale 12, e não 6, quando a=2; o resultado é 144.",
      "Incorreta. O termo interno deve ser 3a−2 porque o segundo termo original é subtraído; o sinal positivo muda a expressão."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-003-08",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-003",
      "topic": "Distributiva e fator comum em evidência",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Para quaisquer x,y reais, considere E=4x(2y−3)−6(2y−3)+5(3−2y).\nI. E=(2y−3)(4x−11).\nII. E é zero para todo x quando y=3/2.\nIII. E=(3−2y)(11−4x).\nQuais são corretas?",
      "options": [
        "I e II, apenas",
        "II e III, apenas",
        "I e III, apenas",
        "I, II e III"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: III também é verdadeira: ambos os fatores trocam de sinal.",
        "Incorreta: I é verdadeira, pois 5(3−2y)=−5(2y−3).",
        "Incorreta: II é verdadeira: um fator é zero.",
        "Correta: As três são verdadeiras; III é I com os dois fatores negados."
      ],
      "explanation": "Como 3−2y=−(2y−3), E=(2y−3)(4x−6−5)=(2y−3)(4x−11). Se y=3/2, o primeiro fator zera. Negando ambos os fatores resulta a identidade III.",
      "concept": "Binômios opostos podem ser reescritos a partir de um fator comum mediante mudança de sinal.",
      "trap": "Tratar os binômios opostos como iguais ou mudar apenas um dos sinais.",
      "examTip": "Identifique pares que diferem por fator −1.",
      "newExample": "7(a−b)+2(b−a)=5(a−b).",
      "challenge": "Fatore 3(u−v)−5(v−u).",
      "desafioResposta": "3(u−v)+5(u−v)=8(u−v), pois v−u=−(u−v).",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-003-08",
    "optionComments": [
      "Incorreta. I e II são verdadeiras, mas III também: 3−2y=−(2y−3) e 11−4x=−(4x−11), de modo que os dois sinais se cancelam.",
      "Incorreta. II e III são verdadeiras, porém I também resulta de reunir os coeficientes 4x−6−5 junto ao fator 2y−3.",
      "Incorreta. I e III são identidades equivalentes, mas II também é verdadeira porque y=3/2 anula o fator 2y−3 para qualquer x.",
      "Correta. E=(2y−3)(4x−11)=(3−2y)(11−4x); para y=3/2, E=0 independentemente de x. Todas as proposições são verdadeiras."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-004-02",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-004",
      "topic": "Produtos notáveis fundamentais",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual a expansão correta de (2x−3)²?",
      "options": [
        "4x²+12x+9",
        "2x²−12x+9",
        "4x²−12x+9",
        "4x²−9"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: O termo central deve ser negativo no quadrado da diferença.",
        "Incorreta: Eleva 2x ao quadrado incorretamente como 2x².",
        "Correta: Use (a−b)²=a²−2ab+b², com a=2x e b=3: 4x²−12x+9.",
        "Incorreta: Omite o termo central e troca a operação final."
      ],
      "explanation": "Use (a−b)²=a²−2ab+b², com a=2x e b=3: 4x²−12x+9. A regra utilizada é: (a+b)²=a²+2ab+b²; (a−b)²=a²−2ab+b²; (a+b)(a−b)=a²−b². Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "(a+b)²=a²+2ab+b²; (a−b)²=a²−2ab+b²; (a+b)(a−b)=a²−b².",
      "trap": "O quadrado de 2x é 4x², e o termo central vale −12x.",
      "examTip": "Bancas omitem o termo central ou trocam o sinal; verifique os três termos do quadrado antes de marcar.",
      "newExample": "(x+4)²=x²+8x+16, com termo misto 2×x×4.",
      "challenge": "Expanda (a+5)² e identifique o termo misto.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-12-004-02",
    "optionComments": [
      "Incorreta. O termo misto do quadrado da diferença é negativo: −2×2x×3=−12x, não +12x.",
      "Incorreta. O quadrado de 2x é 4x², pois tanto o coeficiente quanto a variável são elevados ao quadrado.",
      "Correta. Aplicando (a−b)²=a²−2ab+b², resulta 4x²−12x+9.",
      "Incorreta. 4x²−9 é produto de conjugados (2x−3)(2x+3), não quadrado da diferença."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-004-06",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-004",
      "topic": "Produtos notáveis fundamentais",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Num depósito quadrado de lado x+5 metros, reservou-se uma área quadrada de lado x−2 metros para equipamentos, com x≥2. Qual a expressão da área livre? E qual a área quando x=12?",
      "options": [
        "7x+21; 105 m²",
        "14x+21; 189 m²",
        "14x+49; 217 m²",
        "7x+49; 133 m²"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Usa apenas metade do coeficiente de x.",
        "Correta: Diferença de quadrados: 7(2x+3)=14x+21; para 12, 189.",
        "Incorreta: Trata a diferença das constantes quadradas como 49, não 21.",
        "Incorreta: Confunde (A−B)² ou os fatores da diferença."
      ],
      "explanation": "A livre=(x+5)²−(x−2)². Fatores: [(x+5)−(x−2)]×[(x+5)+(x−2)]=7(2x+3). Para x=12, 17²−10²=289−100=189.",
      "concept": "A diferença de áreas quadradas se calcula pela diferença dos quadrados dos lados.",
      "trap": "Confundir diferença de quadrados com quadrado da diferença.",
      "examTip": "Confirme unidades e use (A−B)(A+B) para evitar expansão longa.",
      "newExample": "Quadrados de lados y+2 e y−1 têm diferença 3(2y+1)=6y+3.",
      "challenge": "Se x=7, qual a área livre do depósito?",
      "desafioResposta": "14×7+21=119 m².",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-004-06",
    "optionComments": [
      "Incorreta. A diferença de lados é 7, mas a soma é 2x+3, não x+3; a área livre é 7(2x+3).",
      "Correta. A diferença de quadrados é 7(2x+3)=14x+21; para x=12, 168+21=189 m².",
      "Incorreta. A soma dos lados é 2x+3, não 2x+7. A constante resultante é 21, não 49.",
      "Incorreta. A área depende de 7 vezes a soma dos lados, 2x+3; nem o coeficiente linear nem a constante apresentados correspondem à identidade."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-004-07",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-004",
      "topic": "Produtos notáveis fundamentais",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Se a+b=14 e ab=40, qual o valor de (a−b)²+(a²+b²)?",
      "options": [
        "36",
        "116",
        "152",
        "312"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 36 é apenas (a−b)².",
        "Incorreta: 116 é apenas a²+b².",
        "Correta: (a−b)²=36 e a²+b²=116; soma 152.",
        "Incorreta: 312=2×196−80, subtraindo 2ab apenas uma vez, quando a soma exige subtrair 6ab."
      ],
      "explanation": "(a+b)²=196. a²+b²=196−80=116. (a−b)²=196−160=36. Soma=152.",
      "concept": "Identidades permitem calcular expressões simétricas sem determinar a e b individualmente.",
      "trap": "O termo 2ab aparece com sinais distintos no quadrado da soma e da diferença.",
      "examTip": "Escreva as duas identidades antes de substituir.",
      "newExample": "Com u+v=10 e uv=16, u²+v²=100−32=68; (u−v)²=100−64=36.",
      "challenge": "Se p+q=9 e pq=20, calcule (p−q)².",
      "desafioResposta": "(p+q)²−4pq=9²−4×20=81−80=1.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-004-07",
    "optionComments": [
      "Incorreta. 36 é apenas (a−b)²=(a+b)²−4ab=196−160; falta somar a²+b²=116.",
      "Incorreta. 116 é a²+b²=(a+b)²−2ab=196−80; falta incluir o quadrado da diferença, 36.",
      "Correta. a²+b²=196−80=116 e (a−b)²=196−160=36. Somando, 152.",
      "Incorreta. 312 não resulta da soma solicitada: os dois termos valem 36 e 116, sem duplicação de 196."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-004-08",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-004",
      "topic": "Produtos notáveis fundamentais",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Para quaisquer reais x e y, julgue:\nI. (x+y)²+(x−y)²=2(x²+y²).\nII. (x+y)(x−y)+2y²=x²+y².\nIII. (x−y)²−(x+y)²=4xy.\nQual sequência?",
      "options": [
        "V, F, V",
        "V, V, V",
        "F, V, F",
        "V, V, F"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: II é verdadeira, III tem sinal invertido.",
        "Incorreta: III é falsa: diferença é −4xy.",
        "Incorreta: I é verdadeira: termos cruzados se anulam.",
        "Correta: I e II verdadeiras; III resulta em −4xy."
      ],
      "explanation": "I: ao somar, +2xy e −2xy se anulam. II: x²−y²+2y²=x²+y². III: x²−2xy+y²−x²−2xy−y²=−4xy.",
      "concept": "Produtos notáveis podem ser combinados para cancelar termos cruzados ou quadráticos.",
      "trap": "Ignorar a ordem da subtração.",
      "examTip": "Expanda apenas os termos relevantes ou use simetria antes de calcular.",
      "newExample": "(u+v)²−(u−v)²=4uv.",
      "challenge": "Para x=3,y=2, verifique a expressão III corrigida.",
      "desafioResposta": "(3−2)²−(3+2)²=1−25=−24=−4×3×2.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-004-08",
    "optionComments": [
      "Incorreta. I é verdadeira pela anulação dos termos mistos; II também, pois x²−y²+2y²=x²+y². III é falsa porque a diferença vale −4xy.",
      "Incorreta. I e II são identidades, mas III não: (x−y)²−(x+y)²=−4xy, como mostra x=y=1.",
      "Incorreta. II é verdadeira e III falsa, mas I também é verdadeira: os termos +2xy e −2xy se anulam na soma.",
      "Correta. I e II são verdadeiras pelas expansões; III é falsa porque subtrair o segundo quadrado gera −4xy, não +4xy."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-005-02",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-005",
      "topic": "Fatoração e simplificação de expressões",
      "type": "classica",
      "difficulty": "media",
      "stem": "Para x diferente de 4, qual a forma simplificada de (x²−16)/(x−4)?",
      "options": [
        "x−4",
        "x²+4",
        "1",
        "x+4"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Cancela o fator incorreto da decomposição de diferença de quadrados.",
        "Incorreta: Mistura termo quadrático com termo linear sem fatoração.",
        "Incorreta: Cancela indevidamente ambos os fatores do numerador.",
        "Correta: Fatore a diferença de quadrados: x²−16=(x−4)(x+4). Para x≠4, cancela-se x−4, sobrando x+4."
      ],
      "explanation": "Fatore a diferença de quadrados: x²−16=(x−4)(x+4). Para x≠4, cancela-se x−4, sobrando x+4.",
      "concept": "a²−b²=(a−b)(a+b); a²±2ab+b²=(a±b)². É permitido cancelar fatores não nulos, jamais termos isolados.",
      "trap": "Cancele fatores inteiros, jamais parcelas isoladas.",
      "examTip": "Antes de cancelar, fatorize numerador e denominador; anote valores que tornam o denominador original zero.",
      "newExample": "x²−25=(x−5)(x+5), diferença de dois quadrados.",
      "challenge": "Fatore a expressão x²−49 em dois binômios.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-12-005-02",
    "optionComments": [
      "Incorreta. O fator que sobra após cancelar x−4 é x+4; x−4 é justamente o fator cancelado.",
      "Incorreta. x²−16 é uma diferença de quadrados, não uma soma; sua divisão por x−4 reduz o grau para um.",
      "Incorreta. Os fatores do numerador são distintos; cancelar x−4 não elimina o fator x+4 restante.",
      "Correta. x²−16=(x−4)(x+4); para x≠4, o fator não nulo x−4 pode ser cancelado e sobra x+4."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-005-06",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-005",
      "topic": "Fatoração e simplificação de expressões",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Para x real, considere F=(x²−5x+6)/(x²−4). Qual forma simplificada preserva exatamente o domínio original?",
      "options": [
        "(x−3)/(x+2), x≠−2",
        "(x−3)/(x+2), x≠2 e x≠−2",
        "(x−2)/(x+2), x≠2 e x≠−2",
        "(x−3)/(x−2), x≠2 e x≠−2"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Cancela x−2 e perde a restrição x≠2.",
        "Correta: Numerador=(x−2)(x−3); denominador=(x−2)(x+2); ambos os zeros originais são excluídos.",
        "Incorreta: Cancela o fator x−3, que não se encontra no denominador.",
        "Incorreta: Mantém o fator incorreto após cancelar x−2."
      ],
      "explanation": "Fatore x²−5x+6=(x−2)(x−3) e x²−4=(x−2)(x+2). Exclua x=±2. Cancele x−2. Resta (x−3)/(x+2) com as duas exclusões.",
      "concept": "Fatorar numerador e denominador revela fatores comuns e pontos excluídos.",
      "trap": "Confundir domínio da expressão reduzida com o domínio original.",
      "examTip": "Resolva denominador=0 antes de cancelar.",
      "newExample": "(t²−t−6)/(t²−9)=(t−3)(t+2)/[(t−3)(t+3)]=(t+2)/(t+3), t≠±3.",
      "challenge": "Simplifique (u²−u−2)/(u²−4) com restrições.",
      "desafioResposta": "(u−2)(u+1)/[(u−2)(u+2)]=(u+1)/(u+2), u≠±2.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-005-06",
    "optionComments": [
      "Incorreta. A expressão reduzida está correta, mas o domínio foi ampliado indevidamente: x=2 continua excluído pelo denominador original.",
      "Correta. Numerador=(x−2)(x−3), denominador=(x−2)(x+2); cancelando o fator comum, resta (x−3)/(x+2), com x≠2 e x≠−2.",
      "Incorreta. O domínio está correto, mas o fator cancelado é x−2; o fator restante no numerador é x−3.",
      "Incorreta. As exclusões estão corretas, mas o fator restante do denominador é x+2, pois x−2 foi cancelado."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-005-07",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-005",
      "topic": "Fatoração e simplificação de expressões",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um setor usa a fórmula de custo médio C=(4x²−25)/(2x−5), em que x é quantidade inteira de lotes e x≥3. Qual expressão equivalente permite calcular a diferença C(x+3)−C(x) e qual o valor dessa diferença?",
      "options": [
        "C=4x+5; diferença 12",
        "C=2x−5; diferença 6",
        "C=2x+5; diferença 6",
        "C=2x+5; diferença 11"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Confunde 4x² com quadrado de 4x.",
        "Incorreta: Sobra 2x+5 após cancelar 2x−5, não o próprio fator cancelado.",
        "Correta: Diferença de quadrados: C=2x+5; substituir x+3 aumenta 2×3.",
        "Incorreta: Somaria a constante 5 novamente, mas ela se cancela na diferença."
      ],
      "explanation": "4x²−25=(2x−5)(2x+5). Como x≥3, denominador não é zero. C(x)=2x+5. C(x+3)=2x+11; diferença=6.",
      "concept": "Simplificar uma função algébrica ajuda a identificar a variação entre entradas.",
      "trap": "Confundir valor absoluto da função com incremento.",
      "examTip": "Após fatorar, escreva explicitamente C(x+Δ) e C(x).",
      "newExample": "(t²−16)/(t−4)=t+4, t≠4. De t=5 a t=8, o valor aumenta 3.",
      "challenge": "Qual o aumento de C(x) para cinco lotes adicionais?",
      "desafioResposta": "O coeficiente de x é 2, logo cinco lotes acrescentam 2×5=10.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-005-07",
    "optionComments": [
      "Incorreta. A diferença de quadrados fornece C=2x+5, não 4x+5; por isso o aumento de três unidades produz 6, não 12.",
      "Incorreta. O aumento de três unidades realmente produz 6, mas a expressão equivalente é 2x+5, o fator conjugado do denominador.",
      "Correta. 4x²−25=(2x−5)(2x+5); como x≥3, o denominador não zera. C(x+3)−C(x)=2(x+3)+5−(2x+5)=6.",
      "Incorreta. 2x+5 é a expressão equivalente, mas 11 é a constante de C(x+3)=2x+11; subtrair C(x) deixa apenas 6."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-12-005-08",
      "moduleId": "MAT-12",
      "subtopicId": "MAT-12-005",
      "topic": "Fatoração e simplificação de expressões",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Seja E=[(a+b)²−(a−b)²]/(a²−b²), para a,b reais e a²≠b². Avalie:\nI. E=4ab/[(a−b)(a+b)].\nII. Se b=0 e a≠0, E=0.\nIII. Trocar a por b e b por a conserva E para todo par admissível.\nQuais são corretas?",
      "options": [
        "II e III, apenas",
        "I e III, apenas",
        "I e II, apenas",
        "I, II e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: I é verdadeira; III é falsa, pois o denominador muda de sinal.",
        "Incorreta: II é verdadeira e III falsa no geral.",
        "Correta: Numerador=4ab; b=0 zera numerador; trocar a e b inverte E.",
        "Incorreta: III é falsa; por exemplo, a=2,b=1 dá 8/3, e a=1,b=2 dá −8/3."
      ],
      "explanation": "Expansão dos quadrados dá 4ab. Denominador=(a−b)(a+b). Para b=0, a≠0, E=0. Ao trocar a e b, numerador permanece e denominador muda de sinal, então E troca de sinal.",
      "concept": "Simplificação e simetria de frações algébricas exigem observar o sinal e o domínio.",
      "trap": "Presumir simetria pelo numerador sem considerar o denominador.",
      "examTip": "Teste uma dupla admissível para refutar uma identidade universal.",
      "newExample": "F(u,v)=(u+v)/(u−v), u≠v. F(v,u)=−F(u,v).",
      "challenge": "Para a=3,b=1, calcule E.",
      "desafioResposta": "4×3×1/(9−1)=12/8=3/2.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-MAT-12-005-08",
    "optionComments": [
      "Incorreta. II é verdadeira, mas III é falsa em geral, pois trocar a e b muda o sinal do denominador. I também é verdadeira.",
      "Incorreta. I é verdadeira, mas III não: para a=2 e b=1, E=8/3 e, após a troca, E=−8/3. II também é verdadeira.",
      "Correta. O numerador expande para 4ab; com b=0 e a≠0, E=0. A troca de a e b inverte o sinal do denominador, refutando III em geral.",
      "Incorreta. I e II são verdadeiras, porém III não vale para todo par admissível: o numerador é simétrico e o denominador troca de sinal."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-001-06",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-001",
      "topic": "Sentenças abertas, fechadas e não proposições",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um servidor classifica registros para um exercício de lógica. Considere todos os nomes e datas devidamente identificados. A. “O pedido 45 foi recebido em 3 de maio.” B. “Para todo inteiro k, k+1>k.” C. “O protocolo de número x está pendente”, sem definir x. D. “Informe o número do protocolo.” E. “2+2=5.” Quantos são proposições fechadas, ainda que o valor de alguma não seja conhecido pelo servidor?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Exclui A por não saber se o fato aconteceu; desconhecimento não impede valor lógico.",
        "Correta: A, B e E são fechadas; C é aberta e D é ordem.",
        "Incorreta: Conta C ou D indevidamente como proposição.",
        "Incorreta: Inclui simultaneamente a variável livre e a ordem."
      ],
      "explanation": "A é declarativa e verificável, mesmo sem acesso ao registro. B é universal verdadeira. C tem variável livre, D é comando, E é declarativa falsa. Total=3.",
      "concept": "Proposição fechada declara algo que pode ser verdadeiro ou falso; não exige conhecimento atual da verdade.",
      "trap": "Confundir “falso”, “não verificado” e “não proposicional”.",
      "examTip": "Separe comandos, perguntas e predicados livres antes de contar.",
      "newExample": "“O ofício chegou ontem”, com data e ofício definidos, é proposição mesmo se não consultamos o sistema.",
      "challenge": "Quantas proposições em “x=2” (x livre), “3=4”, “Algum inteiro é ímpar”?",
      "desafioResposta": "Duas: a segunda (falsa) e a terceira (verdadeira).",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-001-06",
    "optionComments": [
      "Incorreta. Duas é uma contagem insuficiente: além das sentenças A e B, a igualdade falsa E também possui valor lógico definido.",
      "Correta. A é declarativa fechada, B tem quantificador universal e E é declarativa falsa. C tem variável livre e D é comando, portanto há três proposições.",
      "Incorreta. Quatro exigiria incluir C ou D, mas uma sentença aberta sem atribuição à variável e um comando não são proposições fechadas.",
      "Incorreta. Cinco incluiria indevidamente a variável livre de C e o imperativo D; verdade ou falsidade é atribuível às três sentenças fechadas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-002-02",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-002",
      "topic": "Proposições simples e compostas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Se p=“O ofício chegou” e q=“O despacho foi assinado”, qual fórmula representa uma proposição composta formada por conjunção?",
      "options": [
        "p",
        "q",
        "p∧q",
        "¬(p∧q) como proposição simples"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: p sozinho não une nenhuma declaração a outra.",
        "Incorreta: q sozinho é apenas a segunda declaração simples.",
        "Correta: p∧q une duas proposições simples pelo conectivo “e”, formando uma conjunção composta.",
        "Incorreta: ¬(p∧q) é composta também, não uma simples, e nega a conjunção."
      ],
      "explanation": "p∧q une duas proposições simples pelo conectivo “e”, formando uma conjunção composta.",
      "trap": "Confundir declaração atômica com fórmula que possui conectivos.",
      "newExample": "p = “A consulta foi feita”; ¬p = “A consulta não foi feita”: ¬p é composta por operador unário.",
      "challenge": "A frase “Hoje não choveu” é atômica ou negação de proposição na decomposição p=“Hoje choveu”?",
      "concept": "Proposição simples não é formada pela ligação lógica de outras proposições; composta usa conectivos entre proposições.",
      "examTip": "Separe os blocos declarativos antes de simbolizar. A negação incide sobre a proposição à qual está vinculada.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-01-002-02",
    "optionComments": [
      "Incorreta. p é uma proposição atômica isolada, sem o conectivo de conjunção solicitado.",
      "Incorreta. q também é atômica e não combina as duas afirmações mediante o conectivo e.",
      "Correta. p∧q é a conjunção composta: afirma conjuntamente que o ofício chegou e o despacho foi assinado.",
      "Incorreta. ¬(p∧q) é uma fórmula composta com negação como operador principal, não uma proposição simples nem a conjunção pedida."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT062_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut062(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-062 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-062 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-062 contém IDs órfãos');return result;}
