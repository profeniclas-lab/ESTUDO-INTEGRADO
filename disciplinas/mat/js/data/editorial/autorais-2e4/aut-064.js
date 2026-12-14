// AUT-064: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-RAC-01-005-02-V2",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-005",
      "topic": "Leitura de enunciados sem ambiguidades",
      "type": "classica",
      "difficulty": "media",
      "stem": "Se p=“Houve recurso” e q=“Houve impugnação”, qual fórmula traduz “Não houve recurso nem impugnação”?",
      "options": [
        "¬p∨¬q",
        "¬p∧¬q",
        "¬p∧q",
        "p∨q"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: ¬p∨¬q permite que uma das situações aconteça.",
        "Correta: “Nem... nem” exige ausência das duas situações: não p E não q, isto é ¬p∧¬q.",
        "Incorreta: ¬p∧q exige ausência de recurso, mas afirma que houve impugnação.",
        "Incorreta: p∨q afirma ao menos uma ocorrência, o contrário do enunciado."
      ],
      "explanation": "“Nem... nem” exige ausência das duas situações: não p E não q, isto é ¬p∧¬q.",
      "trap": "Trocar a negação de cada termo pela negação da conjunção.",
      "newExample": "“Todos entregaram” exige universo e prazo definidos; “alguns entregaram” não equivale a “todos entregaram”.",
      "challenge": "Reformule “um dos dois pode assinar” para indicar que exatamente um assinará.",
      "concept": "Linguagem natural pode ser vaga; a formalização exige declarar proposições, conectivo, escopo e sentido de “ou”.",
      "examTip": "“Ou... ou... exclusivamente” exige atenção: “ou” inclusivo e exclusivo têm tabelas-verdade diferentes.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "version": 2,
      "previousId": "Q-RAC-01-005-02"
    },
    "id": "Q-RAC-01-005-02-V2",
    "optionComments": [
      "Incorreta. A disjunção das negações admite, por exemplo, ausência de recurso com impugnação presente; não exige que ambos faltem.",
      "Correta. A conjunção ¬p∧¬q exige simultaneamente ausência de recurso e ausência de impugnação, equivalendo a ¬(p∨q) pela lei de De Morgan.",
      "Incorreta. ¬p∧q exige ausência de recurso, mas presença de impugnação, incompatível com a segunda ausência exigida.",
      "Incorreta. p∨q afirma pelo menos uma ocorrência, enquanto a sentença exige que nenhuma das duas ocorra."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-005-03",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-005",
      "topic": "Leitura de enunciados sem ambiguidades",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Sobre o “ou” em lógica: I. p∨q é verdadeira se ambas forem V. II. A disjunção exclusiva é verdadeira quando ambas forem V. III. “Nem p nem q” equivale a ¬(p∨q). Julgue.",
      "options": [
        "Apenas I",
        "Apenas I e III",
        "Apenas II e III",
        "I, II e III"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: III também é correta: negar p∨q equivale a negar ambas.",
        "Correta: I é verdadeira na disjunção inclusiva; II é falsa porque a exclusiva exige apenas uma V; III corresponde à lei de De Morgan.",
        "Incorreta: II é falsa, pois V⊕V=F.",
        "Incorreta: II é falsa: a exclusiva rejeita V,V."
      ],
      "explanation": "I é verdadeira na disjunção inclusiva; II é falsa porque a exclusiva exige apenas uma V; III corresponde à lei de De Morgan.",
      "trap": "Aplicar a tabela da disjunção exclusiva à inclusiva.",
      "newExample": "“Até sexta-feira” pode ser ambíguo se não se informar se sexta está incluída; a condição precisa ser explicitada.",
      "challenge": "Identifique o problema lógico da expressão “o documento será liberado em breve”.",
      "concept": "Linguagem natural pode ser vaga; a formalização exige declarar proposições, conectivo, escopo e sentido de “ou”.",
      "examTip": "“Ou... ou... exclusivamente” exige atenção: “ou” inclusivo e exclusivo têm tabelas-verdade diferentes.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-01-005-03",
    "optionComments": [
      "Incorreta. I é verdadeira, pois a disjunção inclusiva admite ambas verdadeiras, mas III também: negar p∨q exige ambas falsas.",
      "Correta. I é verdadeira pela tabela do ou inclusivo; II é falsa porque o ou exclusivo exige valores distintos; III é verdadeira por De Morgan.",
      "Incorreta. II é falsa: quando ambas são verdadeiras, a disjunção exclusiva é falsa. I e III são verdadeiras.",
      "Incorreta. I e III são verdadeiras, mas II confunde disjunção exclusiva com inclusiva na linha V,V."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-005-06",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-005",
      "topic": "Leitura de enunciados sem ambiguidades",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um regulamento hipotético permite o acesso exatamente quando a pessoa apresenta crachá ou autorização temporária (pode apresentar ambos), mas exige, em todos os casos, registro de entrada. Defina p=crachá, q=autorização, r=registro. Qual condição representa exatamente os casos permitidos?",
      "options": [
        "(p∧q)∨r",
        "p∨(q∧r)",
        "(p∨q)∧r",
        "(p∨q)∧¬r"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Permite registro desacompanhado de credencial e credenciais sem registro.",
        "Incorreta: Permite crachá sem registro, contrariando “em todos os casos”.",
        "Correta: Exige pelo menos uma credencial e registro em qualquer caso.",
        "Incorreta: Exige ausência do registro, contrariando a regra."
      ],
      "explanation": "Credencial: p∨q. Registro obrigatório: r. As duas exigências são simultâneas: (p∨q)∧r. Por exemplo, p=V,q=F,r=F não autoriza entrada.",
      "concept": "Expressões como “em todos os casos” fixam alcance de uma condição comum.",
      "trap": "Colocar a exigência comum apenas no ramo da segunda credencial.",
      "examTip": "Teste um caso de fronteira que satisfaça a primeira alternativa mas viole a obrigação comum.",
      "newExample": "Para enviar tarefa por portal ou e-mail, sempre com identificação: (portal∨email)∧identificação.",
      "challenge": "É permitido com p=F, q=V, r=V?",
      "desafioResposta": "Sim; (F∨V)∧V=V.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-005-06",
    "optionComments": [
      "Incorreta. (p∧q)∨r autoriza acesso apenas com registro, mesmo sem credencial, e também com duas credenciais sem registro, contrariando a regra.",
      "Incorreta. p∨(q∧r) admite crachá sem registro, pois p verdadeiro torna toda a disjunção verdadeira.",
      "Correta. A credencial é p∨q, admitindo ambas; o registro r é exigência simultânea. A condição é (p∨q)∧r.",
      "Incorreta. A negação ¬r exige ausência de registro, precisamente o oposto do requisito obrigatório."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-005-07",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-005",
      "topic": "Leitura de enunciados sem ambiguidades",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Uma instrução hipotética diz: “Exatamente uma das duas pastas A e B deve ser encaminhada e a cópia C deve ser arquivada.” Se p=A encaminhada, q=B encaminhada e r=C arquivada, analise:\nI. A instrução é satisfeita se p=V,q=F,r=V.\nII. A instrução é satisfeita se p=q=V,r=V.\nIII. A expressão (p∨q)∧¬(p∧q)∧r descreve a instrução.\nQuais estão corretas?",
      "options": [
        "I e II, apenas",
        "II e III, apenas",
        "I, II e III",
        "I e III, apenas"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: II viola a exclusividade; III formaliza corretamente a regra.",
        "Incorreta: I é verdadeira; II é falsa porque ambas as pastas foram encaminhadas.",
        "Incorreta: II é falsa: exige exatamente uma.",
        "Correta: I tem uma pasta e cópia; III exige pelo menos uma, não ambas e r."
      ],
      "explanation": "I satisfaz exatamente uma e r. II apresenta duas pastas e viola a condição. III combina p∨q (ao menos uma), ¬(p∧q) (não ambas), e r (cópia arquivada).",
      "concept": "“Exatamente uma” equivale a “pelo menos uma e não ambas”; outra condição obrigatória mantém-se por conjunção.",
      "trap": "Confundir disjunção inclusiva com exclusividade ou interpretar “não ambas” como “nenhuma”.",
      "examTip": "Separe a condição de contagem da exigência adicional.",
      "newExample": "Para escolher exatamente A ou B e confirmar escolha: (A∨B)∧¬(A∧B)∧confirmação.",
      "challenge": "A condição é atendida com p=F,q=V,r=F?",
      "desafioResposta": "Não; a cópia não foi arquivada.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-005-07",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II é falsa: encaminhar as duas pastas viola a exigência de exatamente uma. III é verdadeira.",
      "Incorreta. II é falsa porque p=q=V não atende à exclusividade. I é verdadeira, assim como III pela conjunção com r.",
      "Incorreta. I e III são verdadeiras, mas II é falsa: a instrução exclui o caso em que ambas as pastas são encaminhadas.",
      "Correta. I satisfaz exclusividade e arquivamento; II viola exclusividade; III combina pelo menos uma pasta, não ambas, e registro de r."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-01-005-08",
      "moduleId": "RAC-01",
      "subtopicId": "RAC-01-005",
      "topic": "Leitura de enunciados sem ambiguidades",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Uma instrução ambígua dizia: “Digitalizar o formulário e a procuração ou o comprovante.” Ela foi reescrita assim: “Digitalizar o formulário obrigatoriamente e pelo menos um dos outros dois documentos (podendo digitalizar ambos).” Com p=formulário, q=procuração, r=comprovante, a expressão sem ambiguidade é ___; quando p=F, q=V e r=V, ela é ___.",
      "options": [
        "(p∧q)∨r; verdadeira",
        "p∧(q∨r); falsa",
        "p∧(q∨r); verdadeira",
        "(p∨q)∧r; verdadeira"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Permite comprovante sem formulário, contrariando a obrigatoriedade.",
        "Correta: Exige p e ao menos um de q,r; F∧(V∨V)=F.",
        "Incorreta: A forma está correta, mas o cálculo ignora p=F.",
        "Incorreta: Permite q e r sem p, contrariando a reescrita."
      ],
      "explanation": "A reescrita estabelece p como necessário e q∨r como grupo inclusivo. Assim p∧(q∨r). Com os valores fornecidos, F∧V=F.",
      "concept": "Uma reformulação explícita elimina a ambiguidade de agrupamento entre “e” e “ou”.",
      "trap": "Escolher o agrupamento por ordem linear sem observar a condição obrigatória.",
      "examTip": "Transforme “obrigatoriamente” em uma exigência externa ao grupo de opções.",
      "newExample": "“Identificação obrigatória e pelo menos um comprovante A/B” = i∧(a∨b).",
      "challenge": "Para p=V,q=F,r=V, a expressão da reescrita é verdadeira?",
      "desafioResposta": "Sim: V∧(F∨V)=V.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G02"
    },
    "id": "Q-RAC-01-005-08",
    "optionComments": [
      "Incorreta. A fórmula permite r verdadeiro mesmo sem formulário, contrariando a obrigatoriedade de p, embora seja verdadeira na valoração dada.",
      "Correta. p∧(q∨r) torna p obrigatório e admite um ou ambos os outros documentos. Para p=F, resulta F∧V=F.",
      "Incorreta. A fórmula está correta, mas com p falso a conjunção inteira é falsa, ainda que q e r sejam verdadeiras.",
      "Incorreta. A fórmula torna r obrigatório e permite q substituir p; na reescrita, p é obrigatório e r pode faltar quando q é verdadeiro."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-001-01",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-001",
      "topic": "Propriedades de potências e expoentes inteiros",
      "type": "ce",
      "difficulty": "media",
      "stem": "A expressão (−3)² é igual a −9.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: os parênteses fazem o sinal negativo participar da potência; (−3)²=9.",
        "Correta: (−3)×(−3)=9, e não −9."
      ],
      "explanation": "A base é −3 e o expoente 2; um número negativo multiplicado por ele mesmo produz 9.",
      "concept": "Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ.",
      "trap": "Ignorar o papel dos parênteses na base negativa.",
      "examTip": "Em provas, armadilhas comuns são expoente negativo, troca entre soma e produto de potências e sinais fora dos parênteses.",
      "newExample": "(−4)³=−64, mas −4³=−64: com expoente ímpar o sinal continua negativo.",
      "challenge": "Compare o valor de (−5)² e −5².",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-001-01",
    "optionComments": [
      "Incorreta. A base é −3, entre parênteses; elevar ao quadrado significa multiplicar −3 por −3, cujo produto é +9.",
      "Correta. A afirmação é falsa: (−3)²=9. Não se confunde essa potência com −3², cujo sinal externo produz −9."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-001-04",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-001",
      "topic": "Propriedades de potências e expoentes inteiros",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um sistema começa com 3 registros e duplica a quantidade a cada rodada. Após 5 duplicações, os registros são distribuídos igualmente em 2³ pastas. Quantos registros ficam em cada pasta?",
      "options": [
        "8",
        "12",
        "24",
        "32"
      ],
      "answer": 1,
      "optionComments": [
        "8 subestima a quantidade: existem 3×2⁵=96 registros.",
        "Correta: 3×2⁵=96 registros, repartidos por 2³=8 pastas; 96÷8=12.",
        "24 considera apenas quatro pastas, mas 2³=8.",
        "32 ignora o fator inicial de 3 ou a divisão por oito."
      ],
      "explanation": "A cada duplicação multiplica-se por 2: total=3×2⁵=96; divisão entre oito pastas: 96/8=12.",
      "concept": "Para base a não nula: aᵐ·aⁿ=aᵐ⁺ⁿ, aᵐ/aⁿ=aᵐ⁻ⁿ, (aᵐ)ⁿ=aᵐⁿ, a⁰=1 e a⁻ⁿ=1/aⁿ.",
      "trap": "Tratar cinco duplicações como multiplicar por cinco, ou confundir 2³ com 6.",
      "examTip": "Em provas, armadilhas comuns são expoente negativo, troca entre soma e produto de potências e sinais fora dos parênteses.",
      "newExample": "Partindo de 5 arquivos, três duplicações geram 5×2³=40 arquivos.",
      "challenge": "Se fossem 6 duplicações e 2⁴ pastas, quantos arquivos por pasta?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-001-04",
    "optionComments": [
      "Incorreta. O número 8 é a quantidade de pastas, não de registros em cada pasta: é necessário dividir o total de 96 por oito.",
      "Correta. Cinco duplicações multiplicam 3 por 2⁵=32, gerando 96 registros; 2³=8 pastas recebem 96/8=12 cada.",
      "Incorreta. 24 corresponderia a distribuir os 96 registros entre quatro pastas, mas o enunciado determina oito.",
      "Incorreta. 32 é o fator de crescimento 2⁵, não o quociente entre a quantidade total de registros e as oito pastas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-001-06",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-001",
      "topic": "Propriedades de potências e expoentes inteiros",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Qual é o valor exato de [(−2)⁵×(−2)⁻²]÷[−(2²)]?",
      "options": [
        "−2",
        "8",
        "2",
        "1/2"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: O numerador é −8 e o denominador é −4: o quociente é positivo.",
        "Incorreta: Calcula o numerador em módulo, mas não divide por 4.",
        "Correta: O numerador é (−2)³=−8. O denominador é −4. Logo (−8)/(−4)=2.",
        "Incorreta: Inverte o quociente após reduzir as potências."
      ],
      "explanation": "O numerador é (−2)³=−8. O denominador é −4. Logo (−8)/(−4)=2.",
      "concept": "Parênteses determinam se o sinal pertence à base; expoentes negativos representam reciprocidade.",
      "trap": "Misturar −2² com (−2)² e ignorar a divisão final.",
      "examTip": "Simplifique potências de mesma base antes de aplicar as regras de sinais.",
      "newExample": "(−3)⁴/(−3)²=9.",
      "challenge": "Calcule (−2)⁴×(−2)⁻³.",
      "desafioResposta": "(−2)¹=−2.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-03-001-06",
    "optionComments": [
      "Incorreta. O numerador é −8 e o denominador −4; dividir dois negativos produz +2, não −2.",
      "Incorreta. 8 é o módulo do numerador após somar os expoentes, mas ainda é necessário dividir por −4 e considerar os sinais.",
      "Correta. O produto de potências de mesma base é (−2)³=−8; o denominador é −4; o quociente resulta 2.",
      "Incorreta. 1/2 seria o inverso do quociente correto. A operação é −8 dividido por −4, não o contrário."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-001-07",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-001",
      "topic": "Propriedades de potências e expoentes inteiros",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Para a e b reais não nulos, julgue:\nI. (a/b)⁻²=b²/a².\nII. a³b³=(ab)³.\nIII. a⁻²+b⁻²=(a+b)⁻² sempre que a+b≠0.\nQuais são verdadeiras?",
      "options": [
        "I e II, apenas",
        "I e III, apenas",
        "II e III, apenas",
        "I, II e III"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I: inverter a fração e elevar ao quadrado. II: a³b³=(ab)³. III: a=b=1 dá 1+1=2, diferente de (1+1)⁻²=1/4.",
        "Incorreta: II é verdadeira e III não vale, como mostra a=b=1.",
        "Incorreta: I é verdadeira; III confunde soma com produto.",
        "Incorreta: Para a=b=1, esquerda de III=2 e direita=1/4."
      ],
      "explanation": "I: inverter a fração e elevar ao quadrado. II: a³b³=(ab)³. III: a=b=1 dá 1+1=2, diferente de (1+1)⁻²=1/4.",
      "concept": "Potência de produto ou quociente pode distribuir-se pelos fatores; não pela soma.",
      "trap": "Extender uma propriedade multiplicativa à soma.",
      "examTip": "Refute identidades universais com um valor simples admissível.",
      "newExample": "(2×5)²=2²×5², mas (2+5)²≠2²+5².",
      "challenge": "Simplifique (3/4)⁻².",
      "desafioResposta": "(4/3)²=16/9.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-03-001-07",
    "optionComments": [
      "Correta. I é verdadeira pelo inverso da fração; II pela propriedade da potência do produto; III é falsa, por exemplo para a=b=1, pois 2≠1/4.",
      "Incorreta. I é verdadeira, mas III é falsa: a potência negativa não se distribui sobre soma. II também é verdadeira.",
      "Incorreta. II é verdadeira, mas III não: para a=b=1, a soma das potências é 2, contra 1/4. I também é verdadeira.",
      "Incorreta. I e II são verdadeiras, mas III generaliza incorretamente uma propriedade de produtos para somas."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-001-08",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-001",
      "topic": "Propriedades de potências e expoentes inteiros",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma central armazena 8 conjuntos de 2⁵ arquivos. São geradas exatamente quatro cópias de cada arquivo, uma por destino; depois, todas as cópias são distribuídas igualmente em 2⁴ pastas. Considerando somente as cópias, quantas ficam em cada pasta?",
      "options": [
        "16",
        "64",
        "256",
        "80"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Ignora os quatro destinos de cada arquivo.",
        "Correta: 8=2³; 4=2². Cópias=2³×2⁵×2²=2¹⁰. Divisão por 2⁴ dá 2⁶=64.",
        "Incorreta: Divide apenas por 4 em vez de 2⁴=16.",
        "Incorreta: Soma os 16 originais por pasta às 64 cópias, embora originais sejam excluídos."
      ],
      "explanation": "8=2³; 4=2². Cópias=2³×2⁵×2²=2¹⁰. Divisão por 2⁴ dá 2⁶=64.",
      "concept": "Converter fatores em potências de mesma base reduz o cálculo a operações de expoentes.",
      "trap": "Confundir arquivos originais com cópias ou omitir um fator.",
      "examTip": "Liste os multiplicadores antes de reduzir os expoentes.",
      "newExample": "4 grupos de 8 arquivos, duas cópias de cada, em 8 pastas: 4×8×2/8=8 cópias por pasta.",
      "challenge": "Calcule 2⁶×2³÷2⁵.",
      "desafioResposta": "2⁴=16.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-03-001-08",
    "optionComments": [
      "Incorreta. 16 é a quantidade de pastas, não de cópias por pasta. O total de cópias é 8×32×4=1024.",
      "Correta. O total de cópias é 2³×2⁵×2²=2¹⁰. Dividir entre 2⁴ pastas deixa 2⁶=64 por pasta.",
      "Incorreta. 256 é a quantidade de arquivos antes da geração das quatro cópias; depois de copiá-los e distribuí-los, ficam 64 por pasta.",
      "Incorreta. 80 não decorre dos fatores multiplicativos: 1024 cópias divididas igualmente em 16 pastas resultam em 64."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-002-01",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-002",
      "topic": "Raízes quadradas, cúbicas e simplificações",
      "type": "ce",
      "difficulty": "media",
      "stem": "No conjunto dos números reais, √((−7)²)=−7.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: √((−7)²)=√49=7, a raiz quadrada principal positiva.",
        "Correta: √(a²)=|a|; logo √((−7)²)=7."
      ],
      "explanation": "A potência elimina o sinal: (−7)²=49; a raiz quadrada principal de 49 é 7.",
      "concept": "√x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
      "trap": "Ignorar que o radical √ indica o resultado não negativo.",
      "examTip": "Diferencie uma equação x²=25 (duas soluções: ±5) do símbolo √25 (apenas 5). Em radicais, procure quadrados perfeitos.",
      "newExample": "√((−4)²)=4, não −4. O caso ilustra: √x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
      "challenge": "Quanto vale √((−3)²), com −3 entre parênteses dentro da potência?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-002-01",
    "optionComments": [
      "Incorreta. A raiz quadrada principal é não negativa; embora (−7)²=49, a raiz de 49 é +7.",
      "Correta. A igualdade é falsa: √(x²) corresponde ao módulo de x; para x=−7, o resultado é 7."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-002-02",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-002",
      "topic": "Raízes quadradas, cúbicas e simplificações",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual é o valor numérico de ∛(−125)+√81?",
      "options": [
        "−14",
        "4",
        "14",
        "−4"
      ],
      "answer": 1,
      "optionComments": [
        "−14 resultaria de trocar o sinal da raiz quadrada, que é 9.",
        "Correta: ∛(−125)=−5 e √81=9; −5+9=4.",
        "14 desconsidera que a raiz cúbica de número negativo é negativa.",
        "−4 inverte o resultado de −5+9."
      ],
      "explanation": "A raiz cúbica é −5 porque (−5)³=−125; a raiz quadrada principal é 9; a soma é 4.",
      "concept": "√x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
      "trap": "Tratar raízes de índice ímpar com radicando negativo como positivas.",
      "examTip": "Diferencie uma equação x²=25 (duas soluções: ±5) do símbolo √25 (apenas 5). Em radicais, procure quadrados perfeitos.",
      "newExample": "∛(−8)+√49=−2+7=5. O caso ilustra: √x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
      "challenge": "Calcule ∛(−216)+√100.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-002-02",
    "optionComments": [
      "Incorreta. −14 resultaria de somar dois termos negativos, mas √81 é a raiz principal positiva 9.",
      "Correta. A raiz cúbica de −125 é −5, e √81=9; a soma resulta em 4.",
      "Incorreta. 14 ignora o sinal negativo da raiz cúbica, que vale −5 e não +5.",
      "Incorreta. −4 inverte o sinal da soma: 9 tem módulo maior que 5, portanto −5+9 é positivo."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-002-03",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-002",
      "topic": "Raízes quadradas, cúbicas e simplificações",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Julgue: I. √(36×25)=30. II. √49+√16=√65. III. ∛(−64)=−4. Qual é a sequência?",
      "options": [
        "V, V, F",
        "F, F, V",
        "V, F, V",
        "F, V, V"
      ],
      "answer": 2,
      "optionComments": [
        "II é falsa: 7+4=11, não √65; III é verdadeira.",
        "I é verdadeira, pois √900=30.",
        "Correta: √900=30; 7+4=11≠√65; (−4)³=−64.",
        "I é verdadeira; II é falsa, pois não se soma dentro de um radical."
      ],
      "explanation": "I: √900=30. II: √49+√16=11, enquanto √65≈8,06. III: ∛(−64)=−4.",
      "concept": "√x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
      "trap": "Aplicar falsamente √a+√b=√(a+b).",
      "examTip": "Diferencie uma equação x²=25 (duas soluções: ±5) do símbolo √25 (apenas 5). Em radicais, procure quadrados perfeitos.",
      "newExample": "√(9×4)=6, mas √9+√4=5. O caso ilustra: √x indica a raiz quadrada principal (não negativa) de x≥0; ∛x pode ser negativa; √(a²)=|a| para a real.",
      "challenge": "Substitua II por √(49×16)=√49×√16: qual a nova sequência?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-002-03",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II é falsa: √49+√16=11, enquanto √65 não é 11. III é verdadeira.",
      "Incorreta. II é falsa e III verdadeira, mas I também é verdadeira: 36×25=900 e √900=30.",
      "Correta. I: 30; II: 11≠√65; III: −4, cujo cubo é −64. A sequência é V,F,V.",
      "Incorreta. III é verdadeira, porém I também é verdadeira e II é falsa; raiz de soma não é soma das raízes em geral."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-002-08",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-002",
      "topic": "Raízes quadradas, cúbicas e simplificações",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Para todo x real, julgue:\nI. √(x²)=|x|.\nII. ∛(x³)=x.\nIII. √((x−2)²)=x−2 para todo x.\nQual sequência?",
      "options": [
        "V, F, V",
        "F, V, F",
        "V, V, F",
        "V, V, V"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II vale também para x negativo, e III falha quando x<2.",
        "Incorreta: I é verdadeira: a raiz quadrada principal não é negativa.",
        "Correta: I: raiz quadrada principal é o módulo. II: a raiz cúbica mantém o sinal. III: x=0 dá √4=2, diferente de −2.",
        "Incorreta: III ignora que x−2 pode ser negativo."
      ],
      "explanation": "I: raiz quadrada principal é o módulo. II: a raiz cúbica mantém o sinal. III: x=0 dá √4=2, diferente de −2.",
      "concept": "Raízes de índice par são não negativas; as de índice ímpar preservam o sinal do radicando.",
      "trap": "Cancelar quadrado e raiz ignorando o domínio e o módulo.",
      "examTip": "Use |expressão| após extrair uma raiz quadrada de um quadrado.",
      "newExample": "√((t+1)²)=|t+1|.",
      "challenge": "Para x=−3, calcule √((x+1)²).",
      "desafioResposta": "|−3+1|=2.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-03-002-08",
    "optionComments": [
      "Incorreta. I é verdadeira, mas II também: a raiz cúbica é inversa do cubo nos reais. III é falsa para x inferior a 2.",
      "Incorreta. II é verdadeira e III falsa, mas I também é verdadeira porque a raiz quadrada principal é o módulo.",
      "Correta. I e II valem para todo real; III é falsa porque √((x−2)²) é o módulo de x−2, que não coincide sempre com x−2.",
      "Incorreta. I e II são verdadeiras, mas III falha, por exemplo em x=0, quando a raiz vale 2 e x−2 vale −2."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-003-02",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-003",
      "topic": "Potências de dez e notação científica",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Complete: 7,2×10⁶ corresponde a ___ unidades, e 5,1×10⁻³ corresponde a ___.",
      "options": [
        "720.000 e 0,051",
        "7.200.000 e 0,0051",
        "72.000.000 e 0,00051",
        "7.200.000 e 0,051"
      ],
      "answer": 1,
      "optionComments": [
        "Deslocar a vírgula apenas cinco casas provoca erro de fator dez.",
        "Correta: desloca seis casas à direita no primeiro e três à esquerda no segundo.",
        "Ambos os deslocamentos foram ampliados em uma casa.",
        "O primeiro valor está certo, mas 5,1×10⁻³ vale 0,0051."
      ],
      "explanation": "7,2×1.000.000=7.200.000; 5,1÷1.000=0,0051. A regra utilizada é: Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta. Confira os dados do enunciado e a condição exigida antes de concluir.",
      "concept": "Notação científica: a×10ⁿ, com 1≤|a|<10 e expoente inteiro n. Mover a vírgula muda n na direção oposta.",
      "trap": "Trocar casas decimais por zeros sem preservar o valor posicional.",
      "examTip": "Verifique primeiro se o número é muito grande (expoente positivo) ou pequeno, entre zero e um (expoente negativo).",
      "newExample": "2,3×10⁴=23.000 e 6,4×10⁻²=0,064.",
      "challenge": "Converta 8,05×10⁻⁵ para forma decimal.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-003-02",
    "optionComments": [
      "Incorreta. 720000 corresponde a 7,2×10⁵, não 10⁶; 0,051 equivale a 5,1×10⁻², não 10⁻³.",
      "Correta. Multiplicar 7,2 por um milhão gera 7200000; dividir 5,1 por mil gera 0,0051.",
      "Incorreta. 72000000 exigiria expoente 7; 0,00051 exigiria expoente −4. Ambos deslocam a vírgula uma casa além do correto.",
      "Incorreta. O primeiro valor está correto, mas 0,051 resulta de dividir por 100, enquanto 10⁻³ exige divisão por 1000."
    ],
    "notaEditorial": "Revisão individualizada dos comentários; cálculo ou valoração conferidos, gabarito, fundamento geral e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT064_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut064(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-064 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-064 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-064 contém IDs órfãos');return result;}
