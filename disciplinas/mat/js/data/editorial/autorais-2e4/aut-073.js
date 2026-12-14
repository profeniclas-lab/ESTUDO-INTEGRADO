// AUT-073: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-08-005-02",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-005",
      "topic": "MAT-08-005 — Qual a diferença entre margem de lucro e acréscimo sobre o custo? Se o custo é R$ 80 e a venda R$ 100, quais são as duas taxas?",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um item custa R$ 150 para a empresa e é vendido por R$ 180, sem outras despesas. Qual o percentual de acréscimo sobre o custo?",
      "options": [
        "25%",
        "20%",
        "16,67%",
        "30%"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Usa uma base inadequada para o markup.",
        "Correta: Lucro=180−150=R$ 30. Acréscimo sobre custo=30/150=0,20=20%.",
        "Incorreta: É a margem sobre preço de venda, calculada com denominador 180.",
        "Incorreta: Confunde R$ 30 de lucro com 30%."
      ],
      "explanation": "Lucro=180−150=R$ 30. Acréscimo sobre custo=30/150=0,20=20%. A regra utilizada é: Lucro=preço de venda−custo; markup=lucro/custo; margem=lucro/preço de venda. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "Lucro=preço de venda−custo; markup=lucro/custo; margem=lucro/preço de venda.",
      "trap": "Acréscimo sobre custo e margem sobre venda usam denominadores diferentes.",
      "examTip": "Sublinhe a base: margem sobre a venda; acréscimo ou markup sobre o custo. Compare preços por unidade.",
      "newExample": "Custo R$ 60 e venda R$ 90 geram lucro R$ 30: markup=50% do custo; margem=33,33% da venda.",
      "challenge": "Com custo de R$ 60 e venda de R$ 90, qual é o lucro em reais?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-08-005-02",
    "optionComments": [
      "Incorreta. 25% de 150 são 37,50 reais, mas a diferença entre venda e custo é de 30 reais; a taxa correta sobre custo é 20%.",
      "Correta. A diferença é 180−150=30 reais. Como a base solicitada é o custo, 30/150×100=20%.",
      "Incorreta. 16,67% aproximadamente resulta de 30/180, isto é, margem sobre a venda; não é o acréscimo sobre o custo.",
      "Incorreta. 30 é o lucro em reais, não a taxa percentual. Divida o lucro pelo custo de 150 e multiplique por 100."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-08-005-04",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-005",
      "topic": "MAT-08-005 — Qual a diferença entre margem de lucro e acréscimo sobre o custo? Se o custo é R$ 80 e a venda R$ 100, quais são as duas taxas?",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Considere três situações: 1. Custo R$ 120 e venda R$ 150: acréscimo sobre o custo. 2. Mesmos valores: margem sobre a venda. 3. Custo R$ 200 e venda R$ 170: prejuízo percentual sobre custo. Resultados: (a) 20%; (b) 15%; (c) 25%. Assinale a associação correta.",
      "options": [
        "1-b, 2-a, 3-c",
        "1-c, 2-a, 3-b",
        "1-a, 2-b, 3-c",
        "1-c, 2-b, 3-a"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Inverte markup e perda relativa ao custo.",
        "Correta: 1: lucro 30/120=25% (c); 2: lucro 30/150=20% (a); 3: prejuízo 30/200=15% (b).",
        "Incorreta: Confunde as bases e classifica prejuízo como 25%.",
        "Incorreta: Inverte margem e prejuízo."
      ],
      "explanation": "1: lucro 30/120=25% (c); 2: lucro 30/150=20% (a); 3: prejuízo 30/200=15% (b).",
      "concept": "Lucro=preço de venda−custo; markup=lucro/custo; margem=lucro/preço de venda.",
      "trap": "Cada taxa tem um denominador de referência; identifique-o antes de associar.",
      "examTip": "Sublinhe a base: margem sobre a venda; acréscimo ou markup sobre o custo. Compare preços por unidade.",
      "newExample": "Custo de R$ 75 com acréscimo de 20% resulta em preço de R$ 90 e margem de 15/90≈16,67%.",
      "challenge": "No produto de R$ 75 vendido por R$ 90, qual é a porcentagem de lucro sobre o custo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-08-005-04",
    "optionComments": [
      "Incorreta. O acréscimo sobre custo é 30/120=25%, não 15%. A perda sobre custo é 30/200=15%, não 25%.",
      "Correta. 1: 30/120=25% (c). 2: 30/150=20% (a). 3: (200−170)/200=15% (b). Cada situação usa a base solicitada.",
      "Incorreta. 1 não vale 20%, pois sua base é 120. 2 não vale 15%, pois a base é 150. 3 vale 15%, não 25%.",
      "Incorreta. 1 está correto, mas a margem sobre venda é 20% e a perda sobre custo é 15%; as associações 2 e 3 foram trocadas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-20-001-02",
      "moduleId": "MAT-20",
      "subtopicId": "MAT-20-001",
      "topic": "Quadriláteros e polígonos usuais",
      "type": "afirmacoes",
      "difficulty": "media",
      "stem": "Sobre polígonos convexos: I. Um pentágono tem soma interna de 540°. II. Um quadrilátero tem soma interna de 360°. III. Um hexágono tem soma interna de 900°. Quais afirmativas são corretas?",
      "options": [
        "Apenas I",
        "Apenas I e II",
        "Apenas II e III",
        "I, II e III"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II também é correta porque (4−2)180°=360°.",
        "Correta: S=(n−2)180°: pentágono=540°, quadrilátero=360° e hexágono=720°, não 900°.",
        "Incorreta: III é incorreta porque (6−2)180°=720°.",
        "Incorreta: III não é verdadeira; 900° é soma interna de heptágono."
      ],
      "explanation": "S=(n−2)180°: pentágono=540°, quadrilátero=360° e hexágono=720°, não 900°.",
      "trap": "Usar n×180° em vez de (n−2)×180°.",
      "newExample": "Heptágono convexo tem (7−2)×180°=900°.",
      "challenge": "Qual a soma interna de um octógono convexo?",
      "concept": "A soma dos ângulos internos de polígono convexo de n lados é (n−2)×180°; paralelogramos têm lados opostos paralelos e iguais.",
      "examTip": "Quando o enunciado menciona trapézio, confira a convenção adotada; para ângulos, identifique o número de lados.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-20-001-02",
    "optionComments": [
      "Incorreta. II também é verdadeira: um quadrilátero pode ser decomposto em dois triângulos, dando 2×180=360 graus.",
      "Correta. A soma interna de um polígono convexo de n lados é (n−2)×180°. Pentágono: 540°; quadrilátero: 360°; hexágono: 720°. Apenas I e II.",
      "Incorreta. III é falsa, pois um hexágono tem quatro triângulos na decomposição, totalizando 720°. I também é verdadeira.",
      "Incorreta. 900° é a soma interna de um heptágono, (7−2)×180°. O hexágono soma 720°, então III invalida o conjunto."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-20-001-03",
      "moduleId": "MAT-20",
      "subtopicId": "MAT-20-001",
      "topic": "Quadriláteros e polígonos usuais",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe cada polígono convexo à soma dos ângulos internos: 1. Pentágono; 2. Hexágono; 3. Octógono. A) 1.080°; B) 540°; C) 720°. Qual associação correta?",
      "options": [
        "1-C, 2-B, 3-A",
        "1-B, 2-C, 3-A",
        "1-A, 2-C, 3-B",
        "1-B, 2-A, 3-C"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Pentágono tem 540°, não 720°; hexágono tem 720°, não 540°.",
        "Correta: Pentágono (5−2)180=540° (B); hexágono=720° (C); octógono (8−2)180=1.080° (A).",
        "Incorreta: Octógono tem 1.080° e pentágono não corresponde a esse valor.",
        "Incorreta: Hexágono tem 720°, e não 1.080°."
      ],
      "explanation": "Pentágono (5−2)180=540° (B); hexágono=720° (C); octógono (8−2)180=1.080° (A).",
      "trap": "Confundir quantidade de vértices com quantidade de triângulos n−2.",
      "newExample": "Decágono convexo tem (10−2)180°=1.440°.",
      "challenge": "Encontre a soma interna de um eneágono.",
      "concept": "A soma dos ângulos internos de polígono convexo de n lados é (n−2)×180°; paralelogramos têm lados opostos paralelos e iguais.",
      "examTip": "Quando o enunciado menciona trapézio, confira a convenção adotada; para ângulos, identifique o número de lados.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-20-001-03",
    "optionComments": [
      "Incorreta. Pentágono: (5−2)×180=540° (B), não C. Hexágono: (6−2)×180=720° (C), não B.",
      "Correta. Aplicando (n−2)×180°: pentágono 540° (B), hexágono 720° (C) e octógono 1080° (A).",
      "Incorreta. 1080° é a soma do octógono, não do pentágono. O pentágono soma 540°, logo as associações 1 e 3 estão invertidas.",
      "Incorreta. O hexágono soma 720°, não 1080°; o octógono soma 1080°, não 720°. Somente a primeira associação está correta."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-20-001-04",
      "moduleId": "MAT-20",
      "subtopicId": "MAT-20-001",
      "topic": "Quadriláteros e polígonos usuais",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma praça tem formato de polígono convexo com todos os seus nove lados. Qual é a soma de seus ângulos internos?",
      "options": [
        "1.080°",
        "1.260°",
        "1.440°",
        "1.620°"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 1.080° corresponde a oito lados, pois (8−2)180=1.080°.",
        "Correta: Polígono de nove lados: S=(9−2)×180°=7×180°=1.260°.",
        "Incorreta: 1.440° corresponde a dez lados, e não nove.",
        "Incorreta: 1.620° corresponde a onze lados, não nove."
      ],
      "explanation": "Polígono de nove lados: S=(9−2)×180°=7×180°=1.260°. A regra utilizada é: A soma dos ângulos internos de polígono convexo de n lados é (n−2)×180°; paralelogramos têm lados opostos paralelos e iguais. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Substituir n por n−1 ou n−3 na fórmula de soma.",
      "newExample": "Polígono de sete lados tem (7−2)×180°=900°.",
      "challenge": "Quantas diagonais partem de um único vértice desse eneágono?",
      "concept": "A soma dos ângulos internos de polígono convexo de n lados é (n−2)×180°; paralelogramos têm lados opostos paralelos e iguais.",
      "examTip": "Quando o enunciado menciona trapézio, confira a convenção adotada; para ângulos, identifique o número de lados.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-20-001-04",
    "optionComments": [
      "Incorreta. 1080° corresponde a n=8, pois (8−2)×180=1080. A praça possui nove lados.",
      "Correta. Para n=9, a soma interna é (9−2)×180=7×180=1260 graus.",
      "Incorreta. 1440° corresponde a dez lados: (10−2)×180=1440. Não corresponde a nove lados.",
      "Incorreta. 1620° corresponde a onze lados: (11−2)×180=1620. O polígono do enunciado tem nove lados."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-20-002-02",
      "moduleId": "MAT-20",
      "subtopicId": "MAT-20-002",
      "topic": "Perímetros e áreas de retângulos e triângulos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Um retângulo de comprimento 9 m e largura 4 m tem área igual a:",
      "options": [
        "13 m²",
        "26 m²",
        "36 m²",
        "72 m²"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 13 é a soma dos lados, mas área exige o produto.",
        "Incorreta: 26 corresponde ao perímetro 2(9+4), não à área.",
        "Correta: A=9×4=36 m²; comprimento e largura são perpendiculares.",
        "Incorreta: 72 é o dobro da área verdadeira."
      ],
      "explanation": "A=9×4=36 m²; comprimento e largura são perpendiculares. A regra utilizada é: Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Trocar área, perímetro ou o dobro da área.",
      "newExample": "Um retângulo 6×7 ocupa 42 m². O caso ilustra: Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2.",
      "challenge": "Que perímetro tem o retângulo de 9 m por 4 m?",
      "concept": "Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2.",
      "examTip": "Triângulo usa altura perpendicular; não substitua pela medida de um lado oblíquo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-20-002-02",
    "optionComments": [
      "Incorreta. 13 é 9+4, a soma de duas dimensões lineares em metros, e não a área, que é medida em metros quadrados.",
      "Incorreta. 26 é o perímetro 2(9+4), medido em metros. A área exige multiplicar comprimento e largura.",
      "Correta. Os lados perpendiculares do retângulo medem 9 e 4 m. Sua área é 9×4=36 m².",
      "Incorreta. 72 é duas vezes 9×4, duplicando sem necessidade a superfície do retângulo."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-20-002-03",
      "moduleId": "MAT-20",
      "subtopicId": "MAT-20-002",
      "topic": "Perímetros e áreas de retângulos e triângulos",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Um triângulo retângulo tem catetos de 9 e 12 cm. Julgue: I. Sua área é 54 cm². II. Sua hipotenusa mede 15 cm. III. Seu perímetro mede 36 cm. Qual sequência V/F?",
      "options": [
        "V, V, F",
        "V, F, V",
        "F, V, V",
        "V, V, V"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: III também é correta, pois 9+12+15=36.",
        "Incorreta: II é verdadeira pela tripla 9-12-15.",
        "Incorreta: I é verdadeira porque os catetos são perpendiculares.",
        "Correta: A=9×12/2=54 cm²; hipotenusa=√(81+144)=15 cm; perímetro=9+12+15=36 cm."
      ],
      "explanation": "A=9×12/2=54 cm²; hipotenusa=√(81+144)=15 cm; perímetro=9+12+15=36 cm.",
      "trap": "Confundir 9×12 (área do retângulo) com área do triângulo.",
      "newExample": "Catetos 3 e 4: área 6, hipotenusa 5 e perímetro 12.",
      "challenge": "Calcule os três valores para catetos 5 e 12.",
      "concept": "Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2.",
      "examTip": "Triângulo usa altura perpendicular; não substitua pela medida de um lado oblíquo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-20-002-03",
    "optionComments": [
      "Incorreta. III também é verdadeira: os catetos 9 e 12 determinam hipotenusa 15, logo o perímetro é 9+12+15=36 cm.",
      "Incorreta. II é verdadeira, pois 9²+12²=225=15². A hipotenusa mede 15 cm.",
      "Incorreta. I é verdadeira: a área é metade do produto dos catetos perpendiculares, 9×12/2=54 cm².",
      "Correta. I: 9×12/2=54 cm². II: √(81+144)=15 cm. III: 9+12+15=36 cm. As três são verdadeiras."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-20-002-04",
      "moduleId": "MAT-20",
      "subtopicId": "MAT-20-002",
      "topic": "Perímetros e áreas de retângulos e triângulos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um terreno retangular tem 12 m de comprimento e perímetro de 40 m. Qual é sua área?",
      "options": [
        "80 m²",
        "96 m²",
        "120 m²",
        "144 m²"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 80 corresponde a 10×8, com comprimento incorreto.",
        "Correta: 2(12+l)=40, logo l=8 m. Assim, A=12×8=96 m².",
        "Incorreta: 120 supõe largura 10, que daria perímetro 44.",
        "Incorreta: 144 usa largura 12, mas daria perímetro 48."
      ],
      "explanation": "2(12+l)=40, logo l=8 m. Assim, A=12×8=96 m². A regra utilizada é: Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Usar o perímetro diretamente como se fosse a área.",
      "newExample": "Retângulo com P=30 e lado 9 tem outro lado 6 e área 54.",
      "challenge": "Se o perímetro fosse 44 m, com comprimento 12, qual seria a nova área?",
      "concept": "Retângulo: A=base×altura e P=2(base+altura). Triângulo: A=base×altura perpendicular/2.",
      "examTip": "Triângulo usa altura perpendicular; não substitua pela medida de um lado oblíquo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-20-002-04",
    "optionComments": [
      "Incorreta. 80 m² exigiriam largura 80/12=20/3 m, o que daria perímetro diferente de 40 m. A largura obtida do perímetro é 8 m.",
      "Correta. 2(12+l)=40 implica 12+l=20 e l=8 m. A área é 12×8=96 m².",
      "Incorreta. 120 m² implicariam largura 10 m, com perímetro 2(12+10)=44 m, em conflito com o enunciado.",
      "Incorreta. 144 m² implicariam largura igual a 12 m, formando quadrado de perímetro 48 m, não 40 m."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-20-003-03",
      "moduleId": "MAT-20",
      "subtopicId": "MAT-20-003",
      "topic": "Áreas de paralelogramos e trapézios",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe cada figura à área: 1. Paralelogramo base 9 e altura 4; 2. Trapézio bases 10 e 6, altura 5; 3. Losango diagonais 12 e 8. A) 48; B) 36; C) 40. Qual associação?",
      "options": [
        "1-A, 2-B, 3-C",
        "1-B, 2-C, 3-A",
        "1-C, 2-A, 3-B",
        "1-B, 2-A, 3-C"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Paralelogramo não tem área 48, mas 36.",
        "Correta: Paralelogramo 9×4=36 (B); trapézio (10+6)×5/2=40 (C); losango 12×8/2=48 (A).",
        "Incorreta: Paralelogramo não vale 40; o trapézio vale 40.",
        "Incorreta: Trapézio não vale 48 e losango não vale 40."
      ],
      "explanation": "Paralelogramo 9×4=36 (B); trapézio (10+6)×5/2=40 (C); losango 12×8/2=48 (A).",
      "trap": "Usar a mesma fórmula de área para todas as figuras.",
      "newExample": "Losango de diagonais 10 e 6 tem área 30.",
      "challenge": "Verifique as áreas se todas as alturas fossem duplicadas.",
      "concept": "Paralelogramo: A=b×h; trapézio: A=(B+b)h/2; losango: A=Dd/2 pelas diagonais.",
      "examTip": "Lado oblíquo não é altura, a menos que seja perpendicular à base; atenção a essa armadilha.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-20-003-03",
    "optionComments": [
      "Incorreta. A área do paralelogramo é 9×4=36 (B), não 48. O trapézio vale 40 e o losango vale 48.",
      "Correta. Paralelogramo: 9×4=36 (B). Trapézio: (10+6)×5/2=40 (C). Losango: 12×8/2=48 (A).",
      "Incorreta. 40 corresponde ao trapézio, não ao paralelogramo; 48 é do losango e 36 do paralelogramo. Todas as associações estão trocadas.",
      "Incorreta. 1 está correto, mas a área do trapézio é 40 (C), e a do losango é 48 (A), não o inverso."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-20-003-04",
      "moduleId": "MAT-20",
      "subtopicId": "MAT-20-003",
      "topic": "Áreas de paralelogramos e trapézios",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um canteiro tem forma de trapézio cujas bases paralelas medem 18 m e 10 m. A altura perpendicular é de 6 m. Qual sua área?",
      "options": [
        "56 m²",
        "72 m²",
        "84 m²",
        "168 m²"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 56 corresponderia a usar altura 4, não 6.",
        "Incorreta: 72 não corresponde à média das bases, 14, multiplicada por 6.",
        "Correta: A=(18+10)×6/2=28×3=84 m².",
        "Incorreta: 168 é o dobro da área, pois ignora a divisão por 2."
      ],
      "explanation": "A área do trapézio é dada por A = (B+b)×h/2, em que B e b são as bases paralelas e h é a altura perpendicular. Substituindo B=18 m, b=10 m e h=6 m, obtemos A=(18+10)×6/2=84 m².",
      "trap": "Tratar trapézio como retângulo de base maior, ignorando a média das bases.",
      "newExample": "Bases 12 e 8, altura 5: A=(12+8)×5/2=50 m².",
      "challenge": "Se a altura passasse a 9 m, qual seria a área?",
      "concept": "Paralelogramo: A=b×h; trapézio: A=(B+b)h/2; losango: A=Dd/2 pelas diagonais.",
      "examTip": "Lado oblíquo não é altura, a menos que seja perpendicular à base; atenção a essa armadilha.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-20-003-04",
    "optionComments": [
      "Incorreta. 56 resulta de multiplicar a média das bases, 14, por altura 4. A altura fornecida é 6 m.",
      "Incorreta. 72 corresponderia a base média 12 vezes altura 6, mas a média de 18 e 10 é 14.",
      "Correta. A área é a média das bases vezes a altura perpendicular: (18+10)/2×6=14×6=84 m².",
      "Incorreta. 168 resulta de (18+10)×6, sem dividir por 2. A fórmula do trapézio usa a média das duas bases."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-20-004-03",
      "moduleId": "MAT-20",
      "subtopicId": "MAT-20-004",
      "topic": "Circunferência, círculo e setor básico",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma região é um setor de 120° de círculo de raio 6 cm. Qual é sua área exata?",
      "options": [
        "6π cm²",
        "9π cm²",
        "12π cm²",
        "18π cm²"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 6π resulta de tomar setor de 60°, um sexto do círculo.",
        "Incorreta: 9π corresponde a setor de 90°, um quarto do círculo.",
        "Correta: A_setor=(120/360)π×6²=(1/3)×36π=12π cm².",
        "Incorreta: 18π corresponde a setor de 180°, meio círculo."
      ],
      "explanation": "A_setor=(120/360)π×6²=(1/3)×36π=12π cm². A regra utilizada é: C=2πr=πd; A=πr². Um setor de θ graus tem fração θ/360 da área do círculo. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Aplicar fração do ângulo ao raio, e não à área inteira.",
      "newExample": "Setor 90° em círculo de raio 4 tem área 4π.",
      "challenge": "Qual a área de um setor 30° com raio 6?",
      "concept": "C=2πr=πd; A=πr². Um setor de θ graus tem fração θ/360 da área do círculo.",
      "examTip": "Círculo (região) versus circunferência (contorno): unidades, fórmulas e fatores de escala diferentes.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-20-004-03",
    "optionComments": [
      "Incorreta. 6π cm² equivale a 1/6 da área total 36π, correspondente a setor de 60°, não 120°.",
      "Incorreta. 9π cm² equivale a 1/4 do círculo, ou 90°. O setor pedido corresponde a um terço.",
      "Correta. A área do círculo é π×6²=36π cm². O setor ocupa 120/360=1/3 da área, portanto 12π cm².",
      "Incorreta. 18π cm² é metade do círculo, correspondente a 180°. O ângulo informado é 120°."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-20-005-03",
      "moduleId": "MAT-20",
      "subtopicId": "MAT-20-005",
      "topic": "Figuras compostas e áreas sombreadas",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Um retângulo de 10×8 m contém dois canteiros NÃO sobrepostos, de áreas 12 m² e 18 m². I. A área livre é 50 m². II. A área ocupada por canteiros é 30 m². III. Se os canteiros fossem sobrepostos em 5 m², a união de suas áreas seria 35 m². Quais corretas?",
      "options": [
        "Apenas I",
        "Apenas II e III",
        "Apenas I e II",
        "I, II e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II também é verdadeira, pois 12+18=30.",
        "Incorreta: III é falsa: a união seria 25, não 35.",
        "Correta: Área total 80, canteiros separados somam 30, livre 50. Se houvesse sobreposição 5, união=12+18−5=25, não 35.",
        "Incorreta: III é falsa; a sobreposição deve ser subtraída para evitar dupla contagem."
      ],
      "explanation": "Área total 80, canteiros separados somam 30, livre 50. Se houvesse sobreposição 5, união=12+18−5=25, não 35.",
      "trap": "Somar a interseção na fórmula da união, quando deve subtrair.",
      "newExample": "Duas áreas 20 e 15 com interseção 4 possuem união 31.",
      "challenge": "E se a sobreposição fosse de 8 m², qual a união?",
      "concept": "A região composta pode ser calculada pela soma de áreas não sobrepostas ou pela subtração da parte retirada de uma figura maior.",
      "examTip": "Evite somar sobreposições duas vezes. Sem desenho, descreva o recorte e a região restante com clareza.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-20-005-03",
    "optionComments": [
      "Incorreta. II também é verdadeira: como os canteiros não se sobrepõem, ocupam 12+18=30 m². I é verdadeira, pois sobram 80−30=50 m².",
      "Incorreta. III é falsa: uma interseção de 5 m² deve ser descontada da soma das áreas para não ser contada duas vezes. I também é verdadeira.",
      "Correta. Área total 10×8=80 m², área ocupada 12+18=30 e livre 50. Se houvesse sobreposição de 5, a união seria 12+18−5=25, não 35. Apenas I e II.",
      "Incorreta. III invalida o conjunto: a união de duas regiões soma suas áreas e subtrai a interseção, resultando em 25 m²."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-11-001-02",
      "moduleId": "RAC-11",
      "subtopicId": "RAC-11-001",
      "topic": "Problemas de idades e relações entre quantidades",
      "type": "caso",
      "difficulty": "media",
      "stem": "Hoje, Caio e Duda somam 46 anos. Caio é oito anos mais velho que Duda. Quantos anos tem Duda?",
      "options": [
        "17 anos",
        "19 anos",
        "21 anos",
        "23 anos"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 17 exigiria Caio=25 e soma 42.",
        "Correta: Se Duda tem x, Caio tem x+8. Então 2x+8=46, x=19, e Caio tem 27. A soma e a diferença conferem.",
        "Incorreta: 21 exigiria Caio=29 e soma 50.",
        "Incorreta: 23 exigiria Caio=31 e soma 54."
      ],
      "explanation": "Se Duda tem x, Caio tem x+8. Então 2x+8=46, x=19, e Caio tem 27. A soma e a diferença conferem.",
      "trap": "Subtrair a diferença apenas uma vez antes de dividir a soma por dois.",
      "newExample": "Se Pedro tem 12 anos e Ana tem o dobro, Ana tem 24; em cinco anos serão 17 e 29, não razão 1:2.",
      "challenge": "Duas pessoas somam 50 anos e uma é 8 anos mais velha: quais idades possuem?",
      "concept": "Em problemas de idades, o tempo decorrido é adicionado ou subtraído igualmente de todas as idades; a diferença entre duas pessoas permanece constante.",
      "examTip": "Monte primeiro uma pequena tabela “hoje / antes / depois”. Não misture idades de épocas diferentes na mesma equação.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-11-001-02",
    "optionComments": [
      "Incorreta. Se Duda tivesse 17 anos, Caio teria 25; a diferença seria 8, mas a soma seria 42, não 46.",
      "Correta. Se Duda tem x anos, Caio tem x+8. A soma 2x+8=46 implica x=19; Caio tem 27. Ambas as condições se confirmam.",
      "Incorreta. Duda com 21 anos implica Caio com 29. A soma 50 excede a idade total dada em quatro anos.",
      "Incorreta. Duda com 23 implica Caio com 31, somando 54. Dividir 46 ao meio ignora a diferença de oito anos."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-11-002-02",
      "moduleId": "RAC-11",
      "subtopicId": "RAC-11-002",
      "topic": "Sistemas simples de restrições e comparação",
      "type": "vfseq",
      "difficulty": "media",
      "stem": "Considere um inteiro x com 2<x<6. Julgue: I. x=3 é permitido. II. x=5 é permitido. III. x=6 é permitido. Assinale a sequência V/F.",
      "options": [
        "V, V, F",
        "V, F, V",
        "F, V, V",
        "V, V, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Os inteiros que obedecem ao intervalo estrito são 3, 4 e 5. Logo as duas primeiras afirmações são V e a terceira é F.",
        "Incorreta: A igualdade x=5 é permitida, mas x=6 não é.",
        "Incorreta: x=3 é permitido e x=6 é excluído.",
        "Incorreta: O limite superior 6 é estritamente excluído."
      ],
      "explanation": "Os inteiros que obedecem ao intervalo estrito são 3, 4 e 5. Logo as duas primeiras afirmações são V e a terceira é F.",
      "trap": "Tratar x<6 como se incluísse x=6.",
      "newExample": "Com x>3 e x<6 para inteiro x, as possibilidades são 4 e 5.",
      "challenge": "Quais inteiros satisfazem 1<x≤4?",
      "concept": "Uma solução de um sistema de restrições deve satisfazer todas as condições ao mesmo tempo: limites, integralidade, ordem e somas.",
      "examTip": "Depois de resolver, faça uma checagem linha a linha. Não confunda “maior que” com “maior ou igual a”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-11-002-02",
    "optionComments": [
      "Correta. As desigualdades são estritas: os inteiros permitidos são 3, 4 e 5. I e II são verdadeiras; III é falsa, pois 6 não é menor que 6.",
      "Incorreta. II é verdadeira, pois 2<5<6; III é falsa porque x=6 viola o limite superior estrito.",
      "Incorreta. I é verdadeira, pois 2<3<6. III é falsa, pois a igualdade no limite superior não está autorizada.",
      "Incorreta. III é falsa: x<6 exclui a igualdade x=6; apenas 3, 4 e 5 pertencem ao conjunto de inteiros admitidos."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-11-002-04",
      "moduleId": "RAC-11",
      "subtopicId": "RAC-11-002",
      "topic": "Sistemas simples de restrições e comparação",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Três caixas têm quantidades A, B e C de peças. Sabe-se que A+B=30, B+C=26 e A+C=32. Qual é a única distribuição possível?",
      "options": [
        "A=16, B=14, C=12",
        "A=18, B=12, C=14",
        "A=20, B=10, C=16",
        "A=14, B=16, C=10"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A+C=28, mas o enunciado exige 32.",
        "Correta: A soma das três relações vale 88=2(A+B+C), então A+B+C=44. Portanto A=44−26=18, B=44−32=12 e C=44−30=14.",
        "Incorreta: A+B=30, mas B+C=26 e A+C=36 nessa opção.",
        "Incorreta: A+C=24, contradizendo o valor 32."
      ],
      "explanation": "A soma das três relações vale 88=2(A+B+C), então A+B+C=44. Portanto A=44−26=18, B=44−32=12 e C=44−30=14.",
      "trap": "Checar apenas uma das somas fornecidas e ignorar as outras duas.",
      "newExample": "Para x+y=10 e x−y=2, somando equações obtém-se 2x=12 e x=6,y=4.",
      "challenge": "Resolva x+y=8 e x−y=4.",
      "concept": "Uma solução de um sistema de restrições deve satisfazer todas as condições ao mesmo tempo: limites, integralidade, ordem e somas.",
      "examTip": "Depois de resolver, faça uma checagem linha a linha. Não confunda “maior que” com “maior ou igual a”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-11-002-04",
    "optionComments": [
      "Incorreta. A+B=30 e B+C=26 conferem, mas A+C=16+12=28, diferente de 32. Não basta satisfazer duas equações.",
      "Correta. Somando as três equações, 2(A+B+C)=88, logo o total é 44. A=44−26=18; B=44−32=12; C=44−30=14. As três somas são satisfeitas, e as diferenças determinam solução única.",
      "Incorreta. A+B=30 e B+C=26 conferem, porém A+C=20+16=36, não 32. O sistema exige as três relações simultaneamente.",
      "Incorreta. A+B=30 e B+C=26 conferem, mas A+C=14+10=24, diferente de 32, logo não é solução do sistema."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT073_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut073(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-073 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-073 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-073 contém IDs órfãos');return result;}
