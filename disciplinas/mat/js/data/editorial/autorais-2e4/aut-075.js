// AUT-075: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-MAT-13-005-04",
      "moduleId": "MAT-13",
      "subtopicId": "MAT-13-005",
      "topic": "Verificação e interpretação das soluções",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma repartição deverá comprar caixas idênticas, cada uma contendo 6 pacotes. Se o total exigido é exatamente 41 pacotes e todas as caixas precisam ser compradas inteiras, qual conclusão é correta?",
      "options": [
        "Comprar 6 caixas resolve exatamente.",
        "Comprar 7 caixas resolve exatamente.",
        "Não existe quantidade inteira de caixas que produza exatamente 41 pacotes.",
        "Comprar 41 caixas resolve exatamente."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Seis caixas fornecem 36, não 41 pacotes.",
        "Incorreta: Sete caixas fornecem 42, não exatamente 41 pacotes.",
        "Correta: A equação 6x=41 dá x=41/6, que não é inteiro; nenhuma quantidade inteira de caixas produz exatamente 41 pacotes.",
        "Incorreta: Quarenta e uma caixas fornecem 246 pacotes, não 41."
      ],
      "explanation": "A equação 6x=41 dá x=41/6, que não é inteiro; nenhuma quantidade inteira de caixas produz exatamente 41 pacotes.",
      "concept": "Solução algébrica deve satisfazer a igualdade original e o domínio definido pelo enunciado.",
      "trap": "Arredondar uma solução racional para cima sem considerar que a exigência diz “exatamente”.",
      "examTip": "Após calcular, releia o que foi perguntado: idade, diferença, total, número de unidades ou intervalo.",
      "newExample": "Para 42 pacotes exatos em caixas de 6, x=7 é solução inteira.",
      "challenge": "Se a exigência fosse “pelo menos 41 pacotes”, quantas caixas seriam necessárias?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-13-005-04",
    "optionComments": [
      "Incorreta. Seis caixas fornecem 6×6=36 pacotes, faltando cinco. Não satisfazem a exigência de exatamente 41.",
      "Incorreta. Sete caixas fornecem 7×6=42 pacotes, um a mais. A exigência é de igualdade exata, não de quantidade mínima suficiente.",
      "Correta. O número inteiro de caixas n deveria satisfazer 6n=41. Como 41=6×6+5, a divisão deixa resto 5; não há n inteiro que atenda à igualdade.",
      "Incorreta. 41 é o número de pacotes solicitado, não o de caixas. Comprar 41 caixas forneceria 41×6=246 pacotes."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-13-001-03",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-001",
      "topic": "Necessidade e suficiência",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere p→q e q→r. Avalie: I. p é suficiente para r. II. r é necessária para p. III. r é suficiente para p.",
      "options": [
        "Apenas I",
        "Apenas II",
        "Apenas I e II",
        "I, II e III"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II também decorre de p→r.",
        "Incorreta: I também decorre de p→r.",
        "Correta: O encadeamento dá p→r. Assim p é suficiente para r, r é necessária para p, mas r não garante p.",
        "Incorreta: III é falsa: r pode ocorrer sem que p ocorra."
      ],
      "explanation": "O encadeamento dá p→r. Assim p é suficiente para r, r é necessária para p, mas r não garante p.",
      "trap": "Tratar o consequente do encadeamento como garantia do antecedente.",
      "newExample": "“Ter cadastro é necessário para solicitar” representa solicitação→cadastro.",
      "challenge": "Necessária e suficiente equivalem a que conectivo quando valem nos dois sentidos?",
      "concept": "Em p → q, p é condição suficiente para q; q é condição necessária para p. A condicional falha somente com p verdadeiro e q falso.",
      "examTip": "Sublinhe “se” e “somente se”. Troque a frase por p → q e teste o caso proibido p=V, q=F.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-13-001-03",
    "optionComments": [
      "Incorreta. II também decorre do encadeamento: p→q e q→r implicam p→r. Dizer que r é necessária para p é outra forma de expressar essa mesma implicação.",
      "Incorreta. I também é verdadeira: sempre que p ocorre, q ocorre e, consequentemente, r ocorre. Isso torna p suficiente para r.",
      "Correta. Pela transitividade da implicação, p→r. Logo p é suficiente para r e r necessária para p. A recíproca r→p não decorre: p=F, q=F, r=V satisfaz as premissas e refuta III.",
      "Incorreta. III é falsa: a ocorrência de r não obriga p. A valoração p=F, q=F, r=V é compatível com ambas as premissas."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-13-002-03",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-002",
      "topic": "Condições encadeadas e exceções",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Uma regra determina: “Se a senha é válida E o usuário não está bloqueado, o acesso é permitido.” Avalie: I. Senha válida, sem bloqueio, permite concluir acesso. II. Senha válida, com bloqueio, permite concluir acesso. III. Acesso permitido permite concluir que a senha é válida.",
      "options": [
        "V, F, F",
        "V, V, F",
        "F, F, V",
        "V, F, V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A regra é (V∧¬B)→P. Só em I o antecedente inteiro é verdadeiro; II tem B verdadeiro e III afirma indevidamente o consequente.",
        "Incorreta: II ignora a exigência de ausência de bloqueio.",
        "Incorreta: I é verdadeira porque satisfaz as duas condições.",
        "Incorreta: III converte P no antecedente sem premissa que autorize essa inversão."
      ],
      "explanation": "A regra é (V∧¬B)→P. Só em I o antecedente inteiro é verdadeiro; II tem B verdadeiro e III afirma indevidamente o consequente.",
      "trap": "Esquecer uma condição em antecedentes formados por conjunção.",
      "newExample": "Uma exceção “salvo quando houver feriado” altera a regra e precisa constar entre as condições.",
      "challenge": "Como a expressão “exceto se” modifica uma condição de acesso?",
      "concept": "A transitividade da implicação permite A→C a partir de A→B e B→C; exceções devem fazer parte da hipótese formal.",
      "examTip": "Desenhe setas para a direção válida. Para exceções, construa um antecedente completo com todas as condições.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-13-002-03",
    "optionComments": [
      "Correta. Formalize (V∧¬B)→P. Em I, V e ¬B são verdadeiras, então modus ponens garante P. Em II, o antecedente é falso; em III, inferir V a partir de P seria afirmar o consequente. V,F,F.",
      "Incorreta. II não decorre da regra: com senha válida e bloqueio, V∧¬B é falso. A implicação pode ser verdadeira tanto com acesso permitido quanto negado nesse cenário.",
      "Incorreta. I é verdadeira por modus ponens, pois as duas condições do antecedente são satisfeitas. III é falsa: P pode ocorrer mesmo quando V é falsa, sem contradizer a regra.",
      "Incorreta. III é falsa porque a implicação não é bicondicional. Por exemplo V=F, B=F, P=V satisfaz a regra e mostra que acesso permitido não garante senha válida."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-13-002-04",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-002",
      "topic": "Condições encadeadas e exceções",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Regras: A→B, B→C e C→D. Sabe-se que D é falso. Qual é a única combinação possível dos valores de A, B e C?",
      "options": [
        "A=F, B=F, C=F",
        "A=F, B=V, C=F",
        "A=V, B=F, C=F",
        "A=F, B=F, C=V"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Da falsidade de D e da contrapositiva de C→D segue ¬C; de ¬C e B→C segue ¬B; de ¬B e A→B segue ¬A. Portanto os três são falsos.",
        "Incorreta: B=V obrigaria C=V, violando B→C.",
        "Incorreta: A=V obrigaria B=V, violando A→B.",
        "Incorreta: C=V obrigaria D=V, violando C→D."
      ],
      "explanation": "Da falsidade de D e da contrapositiva de C→D segue ¬C; de ¬C e B→C segue ¬B; de ¬B e A→B segue ¬A. Portanto os três são falsos.",
      "trap": "Não aplicar a contrapositiva a todas as etapas da cadeia.",
      "newExample": "Se a autorização exige A∧B, possuir apenas A não basta para a concessão.",
      "challenge": "Em regra “Só entra quem tem A e B”, A isolada é suficiente?",
      "concept": "A transitividade da implicação permite A→C a partir de A→B e B→C; exceções devem fazer parte da hipótese formal.",
      "examTip": "Desenhe setas para a direção válida. Para exceções, construa um antecedente completo com todas as condições.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-13-002-04",
    "optionComments": [
      "Correta. Como D é falso, C→D força C falso por modus tollens; B→C força B falso e A→B força A falso. A combinação F,F,F satisfaz as três implicações.",
      "Incorreta. B verdadeiro e C falso tornariam B→C falsa. Além disso, D falso impede C verdadeiro; essa combinação não pode satisfazer as regras.",
      "Incorreta. A verdadeiro e B falso tornariam A→B falsa. A condição D=F propaga a falsidade pelas contrapositivas até A.",
      "Incorreta. C verdadeiro com D falso falsificaria C→D imediatamente, independentemente dos valores de A e B."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-13-003-02",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-003",
      "topic": "Hipóteses incompatíveis e casos possíveis",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe as condições: 1. A ou B, ou ambos. 2. Exatamente um entre A e B. 3. Nem A nem B. Termos: X. disjunção inclusiva; Y. disjunção exclusiva; Z. nenhuma hipótese.",
      "options": [
        "1-X, 2-Y, 3-Z",
        "1-Y, 2-X, 3-Z",
        "1-X, 2-Z, 3-Y",
        "1-Z, 2-Y, 3-X"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Disjunção inclusiva admite V/V; a exclusiva exige valores opostos; “nenhum” é F/F.",
        "Incorreta: Troca inclusão por exclusão, que são condições distintas.",
        "Incorreta: Exatamente um não corresponde ao cenário nenhum.",
        "Incorreta: A opção “A ou B, ou ambos” não representa nenhuma hipótese."
      ],
      "explanation": "Disjunção inclusiva admite V/V; a exclusiva exige valores opostos; “nenhum” é F/F.",
      "trap": "Desconsiderar a palavra “ambos” ao interpretar a disjunção.",
      "newExample": "Se três candidatos A,B,C disputam uma única vaga e A foi aprovado, B e C não podem ser os aprovados nessa hipótese.",
      "challenge": "Em duas proposições p,q, quais casos satisfazem p⊕q?",
      "concept": "Hipóteses são incompatíveis quando não podem ser simultaneamente satisfeitas; a eliminação requer checar todas as condições.",
      "examTip": "Enumere valores V/F em uma tabela curta. Separe incompatibilidade, possibilidade e unicidade.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-13-003-02",
    "optionComments": [
      "Correta. A disjunção inclusiva A∨B admite V,F; F,V; V,V (X). A exclusiva exige exatamente um verdadeiro (Y). Nem A nem B significa ¬A∧¬B, verdadeira apenas em F,F (Z).",
      "Incorreta. A primeira descrição admite ambas as hipóteses verdadeiras, logo é inclusiva, não exclusiva. A segunda exclui V,V e corresponde à exclusiva, não à inclusiva.",
      "Incorreta. A segunda descrição exige um verdadeiro e outro falso; a terceira exige os dois falsos. Associar exatamente um a nenhuma hipótese e vice-versa troca condições incompatíveis.",
      "Incorreta. A primeira descrição admite ao menos uma verdadeira, inclusive ambas; não corresponde a nenhuma hipótese. A terceira só admite F,F, não disjunção inclusiva."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-13-003-03",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-003",
      "topic": "Hipóteses incompatíveis e casos possíveis",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Se H1 exige A∧B e H2 exige ¬A∧C, analise: I. H1 e H2 não podem ser simultaneamente verdadeiras. II. É possível que ambas sejam falsas. III. Exatamente uma é necessariamente verdadeira.",
      "options": [
        "Somente I",
        "Somente I e II",
        "Somente II e III",
        "I, II e III"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II é possível quando B é falso e A verdadeiro.",
        "Correta: H1 exige A e H2 exige ¬A, por isso são incompatíveis. Com A=V e B=F, ambas são falsas. A III não decorre das premissas.",
        "Incorreta: I também é verdadeira, já que A e ¬A se excluem.",
        "Incorreta: III exige exaustividade, não fornecida."
      ],
      "explanation": "H1 exige A e H2 exige ¬A, por isso são incompatíveis. Com A=V e B=F, ambas são falsas. A III não decorre das premissas.",
      "trap": "Tratar as hipóteses incompatíveis como necessariamente exaustivas.",
      "newExample": "“Ou A ou B, exclusivamente” deixa duas possibilidades: A∧¬B e ¬A∧B.",
      "challenge": "Se A implica não B, A e B podem ocorrer juntos?",
      "concept": "Hipóteses são incompatíveis quando não podem ser simultaneamente satisfeitas; a eliminação requer checar todas as condições.",
      "examTip": "Enumere valores V/F em uma tabela curta. Separe incompatibilidade, possibilidade e unicidade.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-13-003-03",
    "optionComments": [
      "Incorreta. II também é verdadeira: A=V e B=F tornam H1 falsa; A=V torna ¬A falsa e, assim, H2 falsa, qualquer que seja C.",
      "Correta. H1 exige A=V e H2 exige A=F, então não coexistem. A=V,B=F torna ambas falsas. São mutuamente exclusivas, mas não exaustivas; somente I e II.",
      "Incorreta. I é verdadeira porque A e ¬A jamais são simultaneamente verdadeiras. III é falsa: o caso A=V,B=F permite que ambas as hipóteses falhem.",
      "Incorreta. III confunde incompatibilidade com exaustividade. A=V,B=F,C=V dá H1=F e H2=F, refutando a obrigatoriedade de exatamente uma."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-13-004-02",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-004",
      "topic": "Contradição e exclusão lógica",
      "type": "classica",
      "difficulty": "media",
      "stem": "Premissas: todos os técnicos do setor A usam crachá azul; ninguém com crachá azul entrou na sala C. O que é necessariamente verdadeiro?",
      "options": [
        "Nenhum técnico do setor A entrou na sala C",
        "Algum técnico do setor A entrou na sala C",
        "Todos os técnicos da empresa usam crachá azul",
        "Todos os visitantes da sala C são técnicos do setor A"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Quem é de A possui crachá azul; ninguém de crachá azul entrou em C. Portanto nenhum integrante de A entrou em C.",
        "Incorreta: Contraria a conclusão que decorre das duas premissas.",
        "Incorreta: A regra só trata do setor A, não de toda a empresa.",
        "Incorreta: Os visitantes de C não foram caracterizados como técnicos de A."
      ],
      "explanation": "Quem é de A possui crachá azul; ninguém de crachá azul entrou em C. Portanto nenhum integrante de A entrou em C.",
      "trap": "Universalizar a premissa para pessoas ou grupos não mencionados.",
      "newExample": "As hipóteses p e ¬p simultaneamente verdadeiras geram contradição.",
      "challenge": "Quais valores tornam p∧¬p verdadeira?",
      "concept": "Redução ao absurdo: suponha p; se as premissas e p levam a uma contradição, conclua ¬p.",
      "examTip": "A contradição deve ser explícita: duas condições incompatíveis, não apenas dois dados diferentes.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-13-004-02",
    "optionComments": [
      "Correta. Se T representa técnicos de A, Z pessoas de crachá azul e C ingressantes na sala, T⊆Z e Z∩C=∅ implicam T∩C=∅. Nenhum técnico de A pode ter entrado.",
      "Incorreta. A existência de um técnico de A na sala exigiria que essa pessoa usasse crachá azul e tivesse entrado, contrariando a segunda premissa.",
      "Incorreta. A primeira premissa restringe-se aos técnicos do setor A. Nada impede um técnico de outro setor de usar crachá de outra cor, sem violar as premissas.",
      "Incorreta. Os ingressantes na sala não podem usar crachá azul. Como os técnicos de A obrigatoriamente o usam, nenhum ingressante pertence a esse grupo; tampouco se presume que existam visitantes."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-13-004-03",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-004",
      "topic": "Contradição e exclusão lógica",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Premissas: “Todo A é B” e “Nenhum B é C”. Analise: I. Algum A pode ser C sem violar as premissas. II. Se x está em A, x não está em C. III. A pode ser vazio.",
      "options": [
        "F, V, V",
        "V, V, F",
        "F, F, V",
        "F, V, F"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: A inclusão A⊆B e a exclusão B∩C=∅ impedem A∩C. A pode ser vazio, pois as universais não exigem existência.",
        "Incorreta: I violaria a regra “nenhum B é C”.",
        "Incorreta: II é verdadeira para todo x pertencente a A.",
        "Incorreta: III é possível porque a premissa universal não afirma existência."
      ],
      "explanation": "A inclusão A⊆B e a exclusão B∩C=∅ impedem A∩C. A pode ser vazio, pois as universais não exigem existência.",
      "trap": "Achar que uma frase universal obriga o conjunto mencionado a ter elementos.",
      "newExample": "Se p→q e p é V mas q é F, o conjunto de condições é inconsistente.",
      "challenge": "Se dados impõem A=3 e A≠3, há solução?",
      "concept": "Redução ao absurdo: suponha p; se as premissas e p levam a uma contradição, conclua ¬p.",
      "examTip": "A contradição deve ser explícita: duas condições incompatíveis, não apenas dois dados diferentes.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-13-004-03",
    "optionComments": [
      "Correta. A⊆B e B∩C=∅ implicam A∩C=∅. Assim I é falsa e II verdadeira. As universais não afirmam existência; A pode ser vazio, tornando III verdadeira.",
      "Incorreta. I é falsa: qualquer elemento simultaneamente em A e C estaria também em B e C, contrariando a exclusão. III é verdadeira, pois A vazio é admissível.",
      "Incorreta. II é verdadeira: pertencer a A implica pertencer a B, e pertencer a B exclui C. A possibilidade de A vazio não invalida a implicação universal.",
      "Incorreta. III é verdadeira: por exemplo A=∅, B={1} e C={2} satisfazem as duas premissas. Não há exigência existencial para A."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-13-005-02",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-005",
      "topic": "Problemas de verdadeiros e falsos",
      "type": "afirmacoes",
      "difficulty": "media",
      "stem": "Exatamente uma das pessoas Ana e Beto diz a verdade. Avalie: I. Se Ana é verdadeira, Beto é falso. II. Se Beto é falso, Ana é verdadeira. III. Ambos podem ser falsos.",
      "options": [
        "Somente I",
        "Somente I e II",
        "Somente II e III",
        "I, II e III"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II também é consequência da exclusividade.",
        "Correta: Exatamente uma verdadeira admite apenas (V,F) ou (F,V). Assim I e II procedem; III viola a condição.",
        "Incorreta: I também decorre da condição “exatamente uma”.",
        "Incorreta: III corresponderia a (F,F), que não é permitido."
      ],
      "explanation": "Exatamente uma verdadeira admite apenas (V,F) ou (F,V). Assim I e II procedem; III viola a condição.",
      "trap": "Confundir “pelo menos uma” com “exatamente uma” ou “no máximo uma”.",
      "newExample": "Se uma pessoa diz “Hoje é segunda” e outra “Hoje não é segunda”, exatamente uma das duas afirmações é verdadeira em lógica bivalente.",
      "challenge": "Duas pessoas dizem p e ¬p: quantas declarações são verdadeiras na lógica clássica?",
      "concept": "Uma fala verdadeira corresponde a uma proposição V; uma fala falsa corresponde a F. “Exatamente um” exige V/F ou F/V.",
      "examTip": "Faça uma tabela pessoa/tipo/fala/valor da fala. Verifique todos os personagens depois de cada hipótese.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-13-005-02",
    "optionComments": [
      "Incorreta. II também é consequência de exatamente uma verdade: se Beto é falso, a única configuração restante é Ana verdadeira e Beto falso.",
      "Correta. A restrição exclusiva admite somente (V,F) e (F,V). I e II são verdadeiras nas configurações admissíveis; III é falsa porque (F,F) não contém uma verdade.",
      "Incorreta. I é verdadeira: Ana verdadeira força Beto falso. III é falsa porque os dois falsos violariam a exigência de exatamente uma verdade.",
      "Incorreta. III invalida o conjunto: ambos falsos significam zero pessoas verdadeiras, não exatamente uma."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-13-005-04",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-005",
      "topic": "Problemas de verdadeiros e falsos",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Clara afirma “Davi mente”. Davi afirma “Clara mente”. Admitindo que cada um sempre diz a verdade ou sempre mente, o que as duas falas permitem concluir?",
      "options": [
        "Somente Clara é verdadeira",
        "Somente Davi é verdadeiro",
        "Exatamente um é verdadeiro, mas não se sabe qual",
        "Ambos são verdadeiros"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Davi verdadeiro também satisfaz ambas as falas.",
        "Incorreta: Clara verdadeira também satisfaz ambas as falas.",
        "Correta: Se Clara diz a verdade, Davi mente e a fala de Davi é falsa. Se Clara mente, Davi diz a verdade e a fala de Davi é verdadeira. Ambas as configurações são coerentes.",
        "Incorreta: Se ambos fossem verdadeiros, as duas frases “o outro mente” seriam falsas."
      ],
      "explanation": "Se Clara diz a verdade, Davi mente e a fala de Davi é falsa. Se Clara mente, Davi diz a verdade e a fala de Davi é verdadeira. Ambas as configurações são coerentes.",
      "trap": "Confundir prova de exclusividade com prova da identidade do verdadeiro.",
      "newExample": "Se alguém afirma p e simultaneamente ¬p como fatos, pelo menos uma frase está incorreta.",
      "challenge": "Um depoimento “Se A, então B” é falso sob quais valores?",
      "concept": "Uma fala verdadeira corresponde a uma proposição V; uma fala falsa corresponde a F. “Exatamente um” exige V/F ou F/V.",
      "examTip": "Faça uma tabela pessoa/tipo/fala/valor da fala. Verifique todos os personagens depois de cada hipótese.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-13-005-04",
    "optionComments": [
      "Incorreta. O cenário Clara falsa e Davi verdadeiro é coerente: a afirmação de Clara de que Davi mente é falsa, enquanto a de Davi de que Clara mente é verdadeira. Portanto não se pode determinar somente Clara.",
      "Incorreta. O cenário Clara verdadeira e Davi falso também é coerente: Clara descreve corretamente Davi, e Davi afirma falsamente que Clara mente. Portanto não se pode determinar somente Davi.",
      "Correta. Se C e D representam a veracidade de Clara e Davi, as falas exigem C=¬D e D=¬C. Existem duas soluções: (V,F) e (F,V). Exatamente um diz a verdade, sem identificação única.",
      "Incorreta. Se ambos fossem verdadeiros, cada um afirmaria falsamente que o outro mente, contrariando a hipótese. Se ambos fossem falsos, suas falas seriam verdadeiras; os valores iguais são impossíveis."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-14-001-02",
      "moduleId": "RAC-14",
      "subtopicId": "RAC-14-001",
      "topic": "Padrões em figuras e transformações",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma marca passa pelos cantos de um quadrado na ordem superior esquerdo → superior direito → inferior direito → inferior esquerdo. Repetindo o mesmo movimento, qual é o próximo canto?",
      "options": [
        "Superior esquerdo",
        "Superior direito",
        "Inferior direito",
        "Inferior esquerdo"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Após completar os quatro cantos no sentido horário, o próximo passo retorna ao canto superior esquerdo.",
        "Incorreta: Esse é o segundo canto da sequência, não o quinto.",
        "Incorreta: Esse é o terceiro canto da sequência.",
        "Incorreta: Esse é o quarto canto, já ocupado imediatamente antes."
      ],
      "explanation": "Após completar os quatro cantos no sentido horário, o próximo passo retorna ao canto superior esquerdo.",
      "trap": "Confundir o último termo exibido com a posição seguinte do ciclo.",
      "newExample": "Alternar ○,□,○,□ indica □ após o terceiro ○, conservando alternância.",
      "challenge": "Qual símbolo vem após ●,○,●,○,● se a regra é alternância?",
      "concept": "Padrões visuais podem ser descritos por transformações sucessivas: giro, translação, reflexão ou alternância de atributos.",
      "examTip": "Separe atributos da figura; priorize uma regra que explique todos os termos e não apenas o próximo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-14-001-02",
    "optionComments": [
      "Correta. A trajetória repete um ciclo de quatro posições no sentido horário: superior esquerdo, superior direito, inferior direito, inferior esquerdo. O quinto termo retorna ao primeiro.",
      "Incorreta. Superior direito é o segundo termo, alcançado novamente no sexto passo. Após o inferior esquerdo, o movimento seguinte ainda deve passar pelo superior esquerdo.",
      "Incorreta. Inferior direito ocupa a terceira posição do ciclo e seria o sétimo termo. O quinto é a primeira posição repetida.",
      "Incorreta. Inferior esquerdo é a quarta posição, já alcançada. Repetir o movimento significa avançar ao canto seguinte, não permanecer parado."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-14-001-03",
      "moduleId": "RAC-14",
      "subtopicId": "RAC-14-001",
      "topic": "Padrões em figuras e transformações",
      "type": "vfseq",
      "difficulty": "dificil",
      "stem": "Uma seta inicialmente aponta ↑. Ela recebe, na ordem, giro de 90° horário, giro de 180° e giro de 90° anti-horário. Julgue: I. A direção final é ↓. II. O efeito líquido é um giro de 180°. III. Se apenas as duas primeiras etapas fossem realizadas, ela apontaria ←.",
      "options": [
        "V, V, V",
        "V, F, V",
        "F, V, V",
        "V, V, F"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: ↑→ (90° horário), →← (180°), ←↓ (90° anti-horário). O giro líquido é 90+180−90=180°, logo o destino é ↓. Após duas etapas, é ←.",
        "Incorreta: O efeito líquido também é 180°; a II é verdadeira.",
        "Incorreta: I é verdadeira: o giro final resulta em ↓.",
        "Incorreta: A III é verdadeira porque a seta aponta ← após as duas primeiras etapas."
      ],
      "explanation": "↑→ (90° horário), →← (180°), ←↓ (90° anti-horário). O giro líquido é 90+180−90=180°, logo o destino é ↓. Após duas etapas, é ←.",
      "trap": "Somar rotações sem considerar que o último giro ocorre no sentido contrário.",
      "newExample": "Um triângulo passa a quadrado e depois pentágono quando o padrão acrescenta um lado por etapa.",
      "challenge": "Se cada polígono ganha um lado, qual vem depois de um hexágono?",
      "concept": "Padrões visuais podem ser descritos por transformações sucessivas: giro, translação, reflexão ou alternância de atributos.",
      "examTip": "Separe atributos da figura; priorize uma regra que explique todos os termos e não apenas o próximo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-14-001-03",
    "optionComments": [
      "Correta. A sequência é cima→direita após 90° horário; direita→esquerda após 180°; esquerda→baixo após 90° anti-horário. O giro líquido é 90+180−90=180°. I, II e III são verdadeiras.",
      "Incorreta. II é verdadeira: adotando o sentido horário positivo, a soma dos giros é 90+180−90=180°. A composição equivale a meia-volta.",
      "Incorreta. I é verdadeira: o resultado líquido de 180° inverte a seta inicialmente voltada para cima, deixando-a para baixo.",
      "Incorreta. III é verdadeira: após os dois primeiros giros, o ângulo acumulado é 270° horário, equivalente a 90° anti-horário desde cima; a seta aponta para a esquerda."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-14-001-04",
      "moduleId": "RAC-14",
      "subtopicId": "RAC-14-001",
      "topic": "Padrões em figuras e transformações",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma seta aponta inicialmente para a direita. A regra repetida é: girar 90° no sentido anti-horário e depois 180°. Depois de executar a regra duas vezes, para onde apontará?",
      "options": [
        "Direita",
        "Cima",
        "Esquerda",
        "Baixo"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Duas execuções não somam uma volta completa.",
        "Incorreta: Cima seria o resultado de um único giro anti-horário de 90°, não da regra inteira duas vezes.",
        "Correta: Cada execução equivale a giro de 270° anti-horário, isto é, 90° horário. Duas execuções giram 180°: direita torna-se esquerda.",
        "Incorreta: Baixo corresponde a giro de 90° horário apenas uma vez."
      ],
      "explanation": "Cada execução equivale a giro de 270° anti-horário, isto é, 90° horário. Duas execuções giram 180°: direita torna-se esquerda.",
      "trap": "Aplicar apenas a primeira operação de cada repetição e ignorar o giro de 180°.",
      "newExample": "Uma seta ↑ gira 90° no sentido horário e se torna →; após novo giro, ↓.",
      "challenge": "Que mudança ocorre ao girar uma seta ← em 90° horário?",
      "concept": "Padrões visuais podem ser descritos por transformações sucessivas: giro, translação, reflexão ou alternância de atributos.",
      "examTip": "Separe atributos da figura; priorize uma regra que explique todos os termos e não apenas o próximo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-14-001-04",
    "optionComments": [
      "Incorreta. Cada regra gira 90° anti-horário e mais 180°, total 270° anti-horário, equivalente a 90° horário. Duas regras produzem 180°, não uma volta completa; não retorna à direita.",
      "Incorreta. Cima seria a orientação após apenas o primeiro giro de 90° anti-horário. A regra contém ainda 180°, e deve ser executada duas vezes.",
      "Correta. Duas regras equivalem a 2×270°=540° anti-horários, que módulo 360° são 180°. A direção inicial direita torna-se esquerda.",
      "Incorreta. Baixo corresponde ao efeito de uma regra (90° horário desde direita). A segunda regra gira novamente 90° horário e termina à esquerda."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-14-002-02",
      "moduleId": "RAC-14",
      "subtopicId": "RAC-14-002",
      "topic": "Simetria, rotação e reflexão básicas",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Complete: a reflexão do ponto (−4,5) no eixo horizontal produz ______.",
      "options": [
        "(−4,−5)",
        "(4,5)",
        "(4,−5)",
        "(−5,−4)"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: No espelho horizontal, x é preservado e y troca de sinal: (−4,5)→(−4,−5).",
        "Incorreta: (4,5) é reflexo no eixo vertical.",
        "Incorreta: (4,−5) muda ambos os sinais, como uma meia-volta em torno da origem.",
        "Incorreta: Trocar a ordem das coordenadas não é uma reflexão no eixo horizontal."
      ],
      "explanation": "No espelho horizontal, x é preservado e y troca de sinal: (−4,5)→(−4,−5).",
      "trap": "Inverter a coordenada errada ao calcular o espelhamento.",
      "newExample": "Reflexão horizontal de uma seta → produz ← quando a reta-espelho é vertical.",
      "challenge": "Qual é a imagem de ↑ após rotação de 270° horária?",
      "concept": "Reflexão em relação ao eixo vertical troca (x,y) por (−x,y); rotação de 180° na origem troca (x,y) por (−x,−y).",
      "examTip": "Registre qual eixo e qual centro foram definidos: reflexões e rotações mudam conforme a referência.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-14-002-02",
    "optionComments": [
      "Correta. Refletir no eixo horizontal, isto é, o eixo x, mantém a abscissa e inverte a ordenada: (x,y)→(x,−y). Portanto (−4,5)→(−4,−5).",
      "Incorreta. (4,5) altera apenas a abscissa e conserva a ordenada, caracterizando a reflexão no eixo vertical y, não no horizontal x.",
      "Incorreta. (4,−5) inverte as duas coordenadas, correspondendo à simetria central em relação à origem (rotação de 180°). A reflexão horizontal mantém x=−4.",
      "Incorreta. (−5,−4) troca as coordenadas e modifica uma delas. A reflexão no eixo horizontal não troca eixos: x deve permanecer −4 e y tornar-se −5."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-14-003-02",
      "moduleId": "RAC-14",
      "subtopicId": "RAC-14-003",
      "topic": "Orientação espacial e trajetórias",
      "type": "caso",
      "difficulty": "media",
      "stem": "Uma pessoa parte da origem, anda 5 unidades a leste, 2 ao sul, 3 a oeste e 6 ao norte. Qual a posição final, com leste +x e norte +y?",
      "options": [
        "(2,4)",
        "(8,4)",
        "(2,−4)",
        "(−2,4)"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Na horizontal, 5−3=2; na vertical, −2+6=4. Logo posição final (2,4).",
        "Incorreta: Somou leste com oeste em vez de subtrair.",
        "Incorreta: Considerou deslocamento norte como negativo.",
        "Incorreta: Inverteu o sinal do deslocamento horizontal."
      ],
      "explanation": "Na horizontal, 5−3=2; na vertical, −2+6=4. Logo posição final (2,4).",
      "trap": "Não fixar os sinais das direções antes de somar os movimentos.",
      "newExample": "Saindo de (1,1), caminhar 2 ao norte e 1 ao oeste termina em (0,3).",
      "challenge": "Parta de (2,3) e desloque-se 5 para oeste: qual ponto final?",
      "concept": "Deslocamentos no plano somam vetorialmente: leste +x, oeste −x, norte +y e sul −y.",
      "examTip": "Calcule x e y separadamente. Perguntas de distância percorrida e deslocamento não são equivalentes.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-RAC-14-003-02",
    "optionComments": [
      "Correta. No eixo x, leste é positivo e oeste negativo: 5−3=2. No eixo y, sul é negativo e norte positivo: −2+6=4. A posição final é (2,4).",
      "Incorreta. 8 resulta de somar os módulos 5+3, ignorando que leste e oeste têm sentidos opostos. O deslocamento horizontal líquido é 2.",
      "Incorreta. A coordenada x=2 está correta, mas a vertical é −2+6=4. O norte foi definido como positivo; −4 indicaria deslocamento para sul.",
      "Incorreta. −2 troca o sinal do saldo horizontal. Como houve cinco unidades a leste e três a oeste, o saldo é +2; a ordenada +4 está correta."
    ],
    "notaEditorial": "Revisão individualizada; cálculo ou inferência conferidos, gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT075_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut075(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-075 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-075 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-075 contém IDs órfãos');return result;}
