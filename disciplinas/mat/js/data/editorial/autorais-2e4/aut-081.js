// AUT-081: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-RAC-03-003-02",
      "moduleId": "RAC-03",
      "subtopicId": "RAC-03-003",
      "topic": "Tautologia, contradição e contingência",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Complete: uma fórmula com todas as linhas V é __; com todas F é __; com V e F é __.",
      "options": [
        "contingência; contradição; tautologia",
        "tautologia; contradição; contingência",
        "tautologia; contingência; contradição",
        "contradição; tautologia; contingência"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Fórmula contingente possui resultados diferentes; não apenas V.",
        "Correta: Tautologia não admite F; contradição não admite V; contingência reúne ao menos um V e um F.",
        "Incorreta: Contradição tem apenas F; não mistura V e F.",
        "Incorreta: A primeira categoria é tautologia, e a segunda é contradição."
      ],
      "explanation": "Tautologia não admite F; contradição não admite V; contingência reúne ao menos um V e um F.",
      "trap": "Classificar pela primeira linha em vez de pela coluna inteira.",
      "newExample": "p∨¬p é tautologia: tanto em p=V como em p=F o resultado é V.",
      "challenge": "Classifique (p∧q)∨¬(p∧q).",
      "concept": "Tautologia apresenta apenas V; contradição apresenta apenas F; contingência apresenta ao menos um V e um F.",
      "examTip": "Uma única linha F derruba a hipótese de tautologia; uma única linha V derruba a de contradição.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-03-003-02",
    "optionComments": [
      "Incorreta. Contingência possui pelo menos uma linha verdadeira e uma falsa, por isso não pode ser a primeira categoria. Uma fórmula sempre verdadeira é tautologia.",
      "Correta. Todas V caracteriza tautologia; todas F caracteriza contradição; presença de ambos os valores caracteriza contingência. As três classes distinguem-se pelo conjunto de resultados.",
      "Incorreta. A primeira categoria está correta, mas contingência não significa todas F. Contradição é sempre falsa, enquanto contingência tem ambos os valores.",
      "Incorreta. Contradição não possui nenhuma linha verdadeira e tautologia não possui nenhuma falsa. A alternativa troca as duas primeiras definições."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-03-003-04",
      "moduleId": "RAC-03",
      "subtopicId": "RAC-03-003",
      "topic": "Tautologia, contradição e contingência",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe: 1. p∧¬p; 2. p∨¬p; 3. p↔q. A) tautologia; B) contingência; C) contradição.",
      "options": [
        "1-B, 2-A, 3-C",
        "1-C, 2-A, 3-B",
        "1-C, 2-B, 3-A",
        "1-A, 2-C, 3-B"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: p∧¬p é contradição e não contingência.",
        "Correta: p∧¬p nunca é V (C), p∨¬p sempre é V (A), e p↔q depende dos valores de p e q (B).",
        "Incorreta: p∨¬p é tautologia, não contingência.",
        "Incorreta: p∧¬p não pode ser tautologia porque não possui linhas V."
      ],
      "explanation": "p∧¬p nunca é V (C), p∨¬p sempre é V (A), e p↔q depende dos valores de p e q (B).",
      "trap": "Confundir bicondicional entre letras diferentes com uma tautologia automática.",
      "newExample": "p→q é contingência: V em três linhas da tabela de duas variáveis e F em uma.",
      "challenge": "Uma fórmula verdadeira em sete das oito linhas é tautologia?",
      "concept": "Tautologia apresenta apenas V; contradição apresenta apenas F; contingência apresenta ao menos um V e um F.",
      "examTip": "Uma única linha F derruba a hipótese de tautologia; uma única linha V derruba a de contradição.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-03-003-04",
    "optionComments": [
      "Incorreta. p∧¬p é sempre falsa, pois uma proposição e sua negação não podem ser simultaneamente verdadeiras. Logo 1-C, não B; p↔q é contingente, não contraditória.",
      "Correta. 1: p∧¬p=F em ambas as valorações (C). 2: p∨¬p=V em ambas (A). 3: p↔q é V com valores iguais e F com diferentes (B).",
      "Incorreta. 1-C está correto, mas p∨¬p é sempre verdadeira, não contingente; p↔q depende de p e q, não é tautologia.",
      "Incorreta. 1-A é incorreta porque p∧¬p nunca é V. 2-C também é incorreta, pois p∨¬p sempre vale V; apenas 3-B está correto."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-03-005-02",
      "moduleId": "RAC-03",
      "subtopicId": "RAC-03-005",
      "topic": "Resolução de questões com tabelas-verdade",
      "type": "caso",
      "difficulty": "media",
      "stem": "Um candidato sabe que (p∨q)∧¬p é verdadeira. Quais valores de p e q são obrigatórios?",
      "options": [
        "p=V, q=V",
        "p=F, q=F",
        "p=V, q=F",
        "p=F, q=V"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Se p=V, ¬p é F e toda a conjunção falha.",
        "Incorreta: Com ambos F, a disjunção inicial vale F.",
        "Incorreta: p=V contradiz o fator ¬p, que deve ser V.",
        "Correta: O segundo fator obriga p=F. Para a disjunção p∨q continuar verdadeira, q deve ser V."
      ],
      "explanation": "O segundo fator obriga p=F. Para a disjunção p∨q continuar verdadeira, q deve ser V.",
      "trap": "Não aplicar a restrição adicional dada pela negação de p.",
      "newExample": "Com p=F,q=V, ¬p∧q=V e p∨q=V; não conclua equivalência por uma única linha.",
      "challenge": "Para comparar duas fórmulas, quantas linhas devem ser conferidas com três variáveis?",
      "concept": "Uma conjunção é verdadeira somente se cada fator for verdadeiro; use restrições para reduzir as linhas candidatas.",
      "examTip": "Elimine linhas impossíveis começando pelos conectivos mais restritivos e valide a combinação restante.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-03-005-02",
    "optionComments": [
      "Incorreta. Com p=V, ¬p=F. Apesar de p∨q=V, a conjunção com F resulta F, não satisfazendo a premissa.",
      "Incorreta. Com p=q=F, ¬p=V, mas p∨q=F. O primeiro fator falso torna toda a conjunção falsa.",
      "Incorreta. Com p=V e q=F, p∨q=V, porém ¬p=F; portanto o resultado da conjunção continua falso.",
      "Correta. Para a conjunção ser V, ¬p precisa ser V, logo p=F. Então p∨q somente será V quando q=V. A valoração F,V é a única possível."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-04-004-02",
      "moduleId": "RAC-04",
      "subtopicId": "RAC-04-004",
      "topic": "Equivalências envolvendo bicondicional",
      "type": "vfseq",
      "difficulty": "media",
      "stem": "Com p=F e q=F, julgue: I. p↔q=V. II. (p→q)∧(q→p)=V. III. p⊕q=V. Qual sequência?",
      "options": [
        "V, F, F",
        "V, V, F",
        "F, V, F",
        "V, V, V"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II é verdadeira: as duas implicações têm antecedente F.",
        "Correta: A bicondicional e as duas implicações valem V com ambos F; já o OU exclusivo é F por não haver diferença de valores.",
        "Incorreta: I é verdadeira porque a bicondicional aceita F,F.",
        "Incorreta: III é falsa: OU exclusivo requer valores diferentes."
      ],
      "explanation": "A bicondicional e as duas implicações valem V com ambos F; já o OU exclusivo é F por não haver diferença de valores.",
      "trap": "Confundir bicondicional com disjunção exclusiva quando as duas letras são falsas.",
      "newExample": "p↔q equivale a (p→q)∧(q→p): exige implicações nos dois sentidos.",
      "challenge": "Expresse p↔q usando somente conjunção e condicionais.",
      "concept": "p↔q equivale a (p→q)∧(q→p) e a (p∧q)∨(¬p∧¬q).",
      "examTip": "Sempre confira a linha F,F; é nela que muitos candidatos confundem bicondicional com conjunção.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-04-004-02",
    "optionComments": [
      "Incorreta. II é verdadeira: p→q e q→p têm antecedentes falsos, logo ambas são verdadeiras e sua conjunção também é V.",
      "Correta. Na valoração F,F, a bicondicional é V por igualdade. As duas implicações são V e a conjunção é V. O OU exclusivo é F, pois não há valores diferentes. V,V,F.",
      "Incorreta. I é verdadeira porque a bicondicional exige igualdade dos valores, não que ambos sejam verdadeiros. F,F também é uma linha verdadeira.",
      "Incorreta. III é falsa: a disjunção exclusiva aceita somente V,F ou F,V. Com F,F, nenhuma proposição é verdadeira."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-04-004-04",
      "moduleId": "RAC-04",
      "subtopicId": "RAC-04-004",
      "topic": "Equivalências envolvendo bicondicional",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Complete: p↔q é verdadeira quando p e q têm valores __; sua negação é verdadeira quando têm valores __.",
      "options": [
        "diferentes; iguais",
        "iguais; diferentes",
        "iguais; iguais",
        "diferentes; diferentes"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A primeira condição foi invertida: igualdade torna o bicondicional verdadeiro.",
        "Correta: A bicondicional descreve a concordância V,V ou F,F; negar esse resultado produz discordância V,F ou F,V.",
        "Incorreta: A negação exige valores diferentes, não iguais.",
        "Incorreta: A bicondicional não é verdadeira na linha V,F, portanto a primeira palavra está errada."
      ],
      "explanation": "A bicondicional descreve a concordância V,V ou F,F; negar esse resultado produz discordância V,F ou F,V.",
      "trap": "Interpretar “se e somente se” como OU exclusivo, que exige exatamente uma verdade.",
      "newExample": "Com p=F,q=F, a bicondicional é V mesmo que nenhuma proposição isolada seja verdadeira.",
      "challenge": "Reescreva p↔q usando duas conjunções ligadas por “ou”.",
      "concept": "p↔q equivale a (p→q)∧(q→p) e a (p∧q)∨(¬p∧¬q).",
      "examTip": "Sempre confira a linha F,F; é nela que muitos candidatos confundem bicondicional com conjunção.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-04-004-04",
    "optionComments": [
      "Incorreta. A bicondicional não é verdadeira para valores diferentes: em V,F ou F,V, uma das implicações falha. Sua negação, ao contrário, é verdadeira nessas linhas.",
      "Correta. p↔q é verdadeira em V,V e F,F (valores iguais). Sua negação troca os resultados, sendo verdadeira em V,F e F,V (valores diferentes).",
      "Incorreta. A primeira lacuna está correta; a segunda não. Negar a igualdade lógica produz discordância, portanto os valores devem ser diferentes.",
      "Incorreta. A segunda lacuna está correta, mas a primeira exige valores iguais. A bicondicional é falsa nas linhas em que p e q diferem."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-04-005-03",
      "moduleId": "RAC-04",
      "subtopicId": "RAC-04-005",
      "topic": "Simplificação de expressões lógicas",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe as fórmulas: 1. p∧(p∨q); 2. p∨¬p; 3. p∧¬p. A) V (constante); B) F (constante); C) p.",
      "options": [
        "1-A, 2-C, 3-B",
        "1-C, 2-A, 3-B",
        "1-B, 2-A, 3-C",
        "1-C, 2-B, 3-A"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A primeira expressão não é tautologia: quando p=F vale F.",
        "Correta: A absorção reduz 1 a p; o terceiro excluído torna 2 sempre V; a contradição torna 3 sempre F.",
        "Incorreta: A primeira não é contradição: quando p=V vale V.",
        "Incorreta: p∨¬p é tautologia e não constante F."
      ],
      "explanation": "A absorção reduz 1 a p; o terceiro excluído torna 2 sempre V; a contradição torna 3 sempre F.",
      "trap": "Confundir o terceiro excluído e a não contradição ao simplificar expressões.",
      "newExample": "p∧(p∨q)=p, outra forma da lei de absorção.",
      "challenge": "Quanto vale p∧F, para qualquer p?",
      "concept": "Leis úteis: p∨(p∧q)≡p; p∧(p∨q)≡p; p∨p≡p; p∧V≡p; p∨F≡p.",
      "examTip": "Use uma lei por etapa e, em caso de dúvida, compare as tabelas-verdade das fórmulas originais e reduzidas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-04-005-03",
    "optionComments": [
      "Incorreta. A primeira fórmula reduz-se a p, por absorção: quando p=F, a conjunção é F; quando p=V, é V. Não é a constante V.",
      "Correta. 1-C: p∧(p∨q)=p, por absorção. 2-A: p∨¬p é o terceiro excluído, sempre V. 3-B: p∧¬p é contradição, sempre F.",
      "Incorreta. A primeira fórmula não é constante F, pois p=V garante p∨q=V e a conjunção V. A terceira é constante F, não p.",
      "Incorreta. 1-C está correto, mas as constantes das outras fórmulas estão invertidas: p∨¬p=V e p∧¬p=F para qualquer p."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-07-001-04",
      "moduleId": "RAC-07",
      "subtopicId": "RAC-07-001",
      "topic": "Elementos, conjuntos e subconjuntos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "No inventário, A={notebook,impressora} e B={notebook,impressora,scanner}. Qual conclusão decorre das listas?",
      "options": [
        "A∈B, pois as listas têm itens comuns.",
        "B⊆A, pois scanner pertence a B.",
        "A⊆B, mas B não é subconjunto de A.",
        "A=B, porque ambos possuem notebook."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: A é um conjunto de equipamentos, não foi listado como elemento de B.",
        "Incorreta: Scanner é contraexemplo à alegação de B⊆A.",
        "Correta: Todos os dois elementos de A pertencem a B, mas scanner pertence a B e não pertence a A.",
        "Incorreta: Ter elementos em comum não torna dois conjuntos iguais."
      ],
      "explanation": "Todos os dois elementos de A pertencem a B, mas scanner pertence a B e não pertence a A.",
      "trap": "Confundir compartilhar elementos com igualdade ou inclusão.",
      "newExample": "Se A={a,a,b}, sua cardinalidade é 2, pois elementos repetidos não contam duas vezes.",
      "challenge": "Se A⊆B e B⊆A, o que podemos concluir?",
      "concept": "A⊆B significa que cada elemento de A também pertence a B; A∈B significa que A é um elemento de B.",
      "examTip": "Antes de decidir, olhe o objeto à esquerda: é elemento simples ou conjunto delimitado por chaves?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-07-001-04",
    "optionComments": [
      "Incorreta. O símbolo ∈ relaciona um elemento ao conjunto. A lista B contém equipamentos individuais, não o conjunto A como elemento. Ter elementos comuns não estabelece A∈B.",
      "Incorreta. Para B⊆A, todo elemento de B deveria estar em A. O scanner pertence a B, mas não a A, refutando a inclusão.",
      "Correta. Notebook e impressora, todos os elementos de A, pertencem a B. Logo A⊆B. Como scanner está exclusivamente em B, B não é subconjunto de A; a inclusão é própria.",
      "Incorreta. Igualdade de conjuntos exige os mesmos elementos em ambos. Compartilhar notebook e impressora não basta, pois B contém adicionalmente scanner."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-07-002-04",
      "moduleId": "RAC-07",
      "subtopicId": "RAC-07-002",
      "topic": "União, interseção e diferença",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "A={1,2,3,5}, B={2,4,5}. Associe 1.A∩B 2.A∪B 3.A−B às listas A){1,3} B){1,2,3,4,5} C){2,5}.",
      "options": [
        "1-A, 2-B, 3-C",
        "1-C, 2-B, 3-A",
        "1-B, 2-A, 3-C",
        "1-C, 2-A, 3-B"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: A lista A contém exclusivos de A, e não os comuns.",
        "Correta: Os comuns são {2,5}=C; a união reúne cinco elementos=B; exclusivos de A são {1,3}=A.",
        "Incorreta: B reúne a união, não a interseção.",
        "Incorreta: A lista A é a diferença A−B, enquanto B é a união."
      ],
      "explanation": "Os comuns são {2,5}=C; a união reúne cinco elementos=B; exclusivos de A são {1,3}=A.",
      "trap": "Trocar interseção, união e diferença pela ordem da lista.",
      "newExample": "Se |A|=8, |B|=5 e |A∩B|=2, |A∪B|=8+5−2=11.",
      "challenge": "Com 12 em A, 9 em B e 4 em ambos, quantos pertencem a pelo menos um?",
      "concept": "A∩B={x:x∈A E x∈B}; A∪B={x:x∈A OU x∈B}; A−B={x:x∈A E x∉B}.",
      "examTip": "Para contar uma união, some os tamanhos e subtraia uma vez o tamanho da interseção.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-07-002-04",
    "optionComments": [
      "Incorreta. A lista {1,3} contém os elementos de A ausentes em B, portanto A−B e não A∩B. Os elementos comuns são 2 e 5.",
      "Correta. A∩B={2,5} (C); A∪B={1,2,3,4,5} (B); A−B={1,3} (A). A união reúne elementos sem duplicá-los, a diferença é orientada.",
      "Incorreta. A união B da coluna de resultados contém cinco elementos, mas a interseção contém somente 2 e 5. A diferença A−B exclui os elementos comuns.",
      "Incorreta. 1-C está correto. A união deve incluir 4, presente em B, e todos os elementos de A; é a lista B. A diferença é a lista A, não B."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-12-001-02",
      "moduleId": "RAC-12",
      "subtopicId": "RAC-12-001",
      "topic": "Contagem por etapas e princípio multiplicativo",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Uma pessoa possui duas camisas, três calças e dois pares de sapatos. Escolhendo uma peça de cada categoria, pode formar ____ combinações.",
      "options": [
        "7",
        "10",
        "12",
        "18"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 7 é a soma 2+3+2, mas as categorias são combinadas.",
        "Incorreta: 10 corresponde a 2×(3+2), agrupamento indevido.",
        "Correta: As três escolhas são realizadas em etapas: 2×3×2=12 combinações.",
        "Incorreta: 18 corresponde a 3×3×2 e supõe uma terceira camisa inexistente."
      ],
      "explanation": "As três escolhas são realizadas em etapas: 2×3×2=12 combinações.",
      "trap": "Somar as opções ou usar uma contagem errada em uma das etapas.",
      "newExample": "Duas camisas e três calças formam 2×3=6 combinações de roupa.",
      "challenge": "Quantos lanches com 4 bebidas e 3 salgados, escolhendo um de cada?",
      "concept": "Alternativas mutuamente exclusivas são somadas; escolhas realizadas em etapas independentes são multiplicadas.",
      "examTip": "Identifique se são etapas simultaneamente exigidas (×) ou alternativas excludentes (+). Restrições entram antes do produto.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-12-001-02",
    "optionComments": [
      "Incorreta. 7=2+3+2 conta peças isoladas. Uma combinação exige uma escolha de cada categoria, então as quantidades devem ser multiplicadas.",
      "Incorreta. 10=2·(3+2) trata calças e sapatos como escolhas alternativas. Cada combinação exige simultaneamente uma calça e um par de sapatos.",
      "Correta. Pelo princípio multiplicativo, cada uma das 2 camisas pode ser combinada com 3 calças e, para cada par, com 2 escolhas de sapatos. Total 2·3·2=12.",
      "Incorreta. 18=3·3·2 supõe três opções de camisa, mas existem apenas duas. As demais categorias possuem três e duas opções."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-12-001-04",
      "moduleId": "RAC-12",
      "subtopicId": "RAC-12-001",
      "topic": "Contagem por etapas e princípio multiplicativo",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Uma senha contém três algarismos distintos escolhidos entre 1, 2, 3, 4 e 5. O primeiro deve ser par. Quantas senhas são possíveis?",
      "options": [
        "18",
        "20",
        "24",
        "30"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 18 usa apenas três escolhas na segunda etapa, mas há quatro.",
        "Incorreta: 20 ignora que o terceiro algarismo não pode repetir os anteriores.",
        "Correta: O primeiro algarismo pode ser 2 ou 4 (2 opções); restam 4 opções para o segundo e 3 para o terceiro. Total 2×4×3=24.",
        "Incorreta: 30 contaria indevidamente cinco opções na etapa final."
      ],
      "explanation": "O primeiro algarismo pode ser 2 ou 4 (2 opções); restam 4 opções para o segundo e 3 para o terceiro. Total 2×4×3=24.",
      "trap": "Contar o primeiro algarismo como se qualquer um dos cinco fosse permitido.",
      "newExample": "Uma senha de dois algarismos, permitindo repetição de 0 a 9, possui 10²=100 combinações.",
      "challenge": "O princípio aditivo é usado para etapas sucessivas ou para casos disjuntos?",
      "concept": "Alternativas mutuamente exclusivas são somadas; escolhas realizadas em etapas independentes são multiplicadas.",
      "examTip": "Identifique se são etapas simultaneamente exigidas (×) ou alternativas excludentes (+). Restrições entram antes do produto.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-12-001-04",
    "optionComments": [
      "Incorreta. 18=2·3·3 restringiria indevidamente a segunda posição a três algarismos. Após escolher o primeiro, ainda restam quatro disponíveis.",
      "Incorreta. 20=2·5·2 não respeita as quantidades disponíveis em cada etapa. A segunda posição tem quatro opções e a terceira, três.",
      "Correta. O primeiro algarismo é 2 ou 4, duas opções. Excluído o escolhido, há quatro opções para a segunda posição e três para a terceira, sem repetição. Total 2·4·3=24.",
      "Incorreta. 30=2·5·3 permitiria cinco escolhas na segunda posição, incluindo o primeiro algarismo já usado. A exigência de distinção reduz essa etapa a quatro."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-24-004-02",
      "moduleId": "MAT-24",
      "subtopicId": "MAT-24-004",
      "topic": "Probabilidade clássica e evento complementar",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma urna contém 3 fichas vermelhas e 7 azuis, indistinguíveis ao tato. Ao retirar uma aleatoriamente, qual é a chance de a ficha ser vermelha?",
      "options": [
        "3%",
        "30%",
        "70%",
        "75%"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: 3% confunde quantidade favorável com percentual.",
        "Correta: Existem 3 fichas vermelhas em 10 totais: 3/10=0,30=30%.",
        "Incorreta: 70% é a chance complementar de a ficha ser azul.",
        "Incorreta: 75% usa base ou proporção incompatível com 3 de 10 fichas."
      ],
      "explanation": "Existem 3 fichas vermelhas em 10 totais: 3/10=0,30=30%. A regra utilizada é: Se os casos elementares são equiprováveis, P(E)=favoráveis/possíveis; P(não E)=1−P(E). Confira os dados do enunciado e a condição exigida antes de concluir.",
      "trap": "Dividir pelos casos de cor em vez de pelo total de fichas equiprováveis.",
      "newExample": "Quatro bolas brancas em oito totais correspondem a 4/8=50%.",
      "challenge": "Se uma ficha azul for retirada da urna sem reposição, qual será a chance de tirar vermelha em seguida?",
      "concept": "Se os casos elementares são equiprováveis, P(E)=favoráveis/possíveis; P(não E)=1−P(E).",
      "examTip": "Antes de usar favoráveis/possíveis, certifique-se de que os casos elementares têm chances iguais.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-24-004-02",
    "optionComments": [
      "Incorreta. 3 é a quantidade de resultados favoráveis, não o percentual. Para obter a probabilidade é preciso dividir pelo total de dez fichas.",
      "Correta. Há 3 resultados favoráveis entre 3+7=10 fichas equiprováveis. P(vermelha)=3/10=0,30=30%.",
      "Incorreta. 70%=7/10 é a probabilidade de retirar azul, evento complementar. Para vermelha, o numerador é 3.",
      "Incorreta. 75% corresponderia a três resultados favoráveis em quatro equiprováveis, não aos três entre dez da urna."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-06-001-02",
      "moduleId": "RAC-06",
      "subtopicId": "RAC-06-001",
      "topic": "Premissas, conclusão e estrutura argumentativa",
      "type": "classica",
      "difficulty": "media",
      "stem": "Considere: “Se há autorização, então há registro. Há autorização. Portanto, há registro”. Qual é a conclusão?",
      "options": [
        "Se há autorização, então há registro.",
        "Há autorização.",
        "Há registro.",
        "Há autorização e há registro são a mesma premissa."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Essa é a premissa condicional, não a conclusão deduzida.",
        "Incorreta: Essa é a segunda premissa factual do argumento.",
        "Correta: A expressão “portanto” indica que “há registro” está sendo inferida das premissas p→q e p.",
        "Incorreta: As duas frases têm papéis diferentes e a conclusão é apenas q."
      ],
      "explanation": "A expressão “portanto” indica que “há registro” está sendo inferida das premissas p→q e p.",
      "trap": "Confundir indicador de conclusão com uma nova premissa do argumento.",
      "newExample": "Premissas “Todo cão é mamífero” e “Bidu é cão” permitem conclusão “Bidu é mamífero”.",
      "challenge": "Identifique premissas e conclusão em “Todo A é B; x é A; logo x é B”.",
      "concept": "Argumento: conjunto de premissas apresentadas para justificar uma conclusão.",
      "examTip": "Sublinhe “portanto” e “pois”, mas confirme o papel lógico de cada sentença na inferência.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-06-001-02",
    "optionComments": [
      "Incorreta. A frase condicional estabelece a primeira premissa p→q, utilizada para justificar a inferência. Não é a proposição que o argumento pretende concluir.",
      "Incorreta. Há autorização representa p, a segunda premissa factual. Ela confirma o antecedente e permite aplicar modus ponens, mas não é a conclusão.",
      "Correta. Identificando p como autorização e q como registro, as premissas são p→q e p. Pelo modus ponens, deduz-se q, ou 'há registro', introduzida por 'portanto'.",
      "Incorreta. Autorização e registro são proposições distintas. A condicional relaciona as duas, mas não as identifica como uma única premissa; a conclusão é q."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-09-001-04",
      "moduleId": "RAC-09",
      "subtopicId": "RAC-09-001",
      "topic": "Ordenação linear e classificação",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "No ranking de produtividade de quatro servidores, Paulo ficou à frente de Marta; Marta à frente de Joana; e Joana à frente de Rita. Qual lista respeita todas as pistas, do primeiro ao quarto?",
      "options": [
        "Marta, Paulo, Joana, Rita",
        "Paulo, Joana, Marta, Rita",
        "Rita, Joana, Marta, Paulo",
        "Paulo, Marta, Joana, Rita"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Paulo precisa ficar antes de Marta, não depois.",
        "Incorreta: Marta precisa ficar à frente de Joana, não atrás.",
        "Incorreta: A ordem apresentada inverte todas as relações de precedência informadas.",
        "Correta: A sequência obrigatória pelas três comparações é Paulo>Marta>Joana>Rita, sem nenhum par livre para troca."
      ],
      "explanation": "A sequência obrigatória pelas três comparações é Paulo>Marta>Joana>Rita, sem nenhum par livre para troca.",
      "trap": "Interpretar a classificação de produtividade como ordem crescente, sem observar à frente de.",
      "newExample": "Com posições A<B<C, A necessariamente vem antes de C, por transitividade.",
      "challenge": "Se x<y e y<z, qual relação entre x e z?",
      "concept": "Uma ordem linear coloca elementos em sequência e respeita todas as relações de precedência informadas.",
      "examTip": "Desenhe uma seta de precedência e só fixe posições quando as pistas realmente as determinarem.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-09-001-04",
    "optionComments": [
      "Incorreta. A lista põe Marta antes de Paulo, contrariando diretamente a pista Paulo à frente de Marta, embora as demais posições possam respeitar parte das relações.",
      "Incorreta. A lista coloca Joana antes de Marta, violando a segunda pista. A ordem exige Marta antes de Joana.",
      "Incorreta. Essa ordem é inversa à cadeia exigida: Rita não pode preceder Joana, Joana não pode preceder Marta e Marta não pode preceder Paulo.",
      "Correta. As pistas estabelecem Paulo antes de Marta, Marta antes de Joana e Joana antes de Rita. Pela transitividade da precedência, a única ordem completa é Paulo, Marta, Joana, Rita."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT081_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut081(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-081 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-081 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-081 contém IDs órfãos');return result;}
