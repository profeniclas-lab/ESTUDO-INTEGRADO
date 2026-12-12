// AUT-008: originais imutáveis e revisão exclusiva de comentários/fundamento.
const records = [
  {
    "expected": {
      "id": "Q-MAT-02-003-01",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-003",
      "topic": "Decimais finitos e valor posicional",
      "type": "ce",
      "difficulty": "media",
      "stem": "Os números 4,50 e 4,5 têm o mesmo valor.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: o zero final não modifica o valor decimal.",
        "Incorreta: 4,50 = 450/100 = 45/10 = 4,5."
      ],
      "explanation": "Zeros à direita, após os algarismos decimais, não alteram o valor.",
      "concept": "A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
      "trap": "Confundir quantidade de casas com grandeza do valor.",
      "examTip": "Erros recorrentes: deslocar vírgula sem justificativa, não alinhar parcelas e tratar 0,09 como maior que 0,1.",
      "newExample": "0,600 = 0,6. O caso ilustra: A cada casa à direita da vírgula o valor posicional fica dez vezes menor: décimos, centésimos, milésimos.",
      "challenge": "0,05 é igual a 0,5?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-003-01",
    "optionComments": [
      "Correta. 4,50 representa 450 centésimos, ou 45 décimos; 4,5 representa os mesmos 45 décimos. O zero final não altera o valor posicional.",
      "Incorreta. Acrescentar um zero à direita da parte decimal não multiplica o número por dez: 450/100 = 45/10. Assim, as duas escritas são equivalentes."
    ],
    "explanation": "No sistema decimal, 4,50 = 4 + 5/10 + 0/100 = 4,5. Zeros finais após a vírgula não alteram a quantidade, embora possam indicar precisão de uma medida.",
    "notaEditorial": "Revisão de resolução, distratores e fundamento; cálculo ou lógica conferidos independentemente; gabarito e versão ativa preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-02-005-03",
      "moduleId": "MAT-02",
      "subtopicId": "MAT-02-005",
      "topic": "Problemas com partilhas e quantidades fracionárias",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Uma biblioteca separa 1/4 dos 240 livros para revisão. Dos livros restantes, 2/3 são catalogados. Quantos desses livros restantes ficam sem catalogação?",
      "options": [
        "40",
        "60",
        "80",
        "120"
      ],
      "answer": 1,
      "optionComments": [
        "40 é parte incompatível com os dois estágios.",
        "Correta: restam 180 após separar 60; 1/3 desses 180 = 60 sem catalogação.",
        "80 corresponde a 1/3 do total inicial, não do restante.",
        "120 ignora uma das etapas."
      ],
      "explanation": "240−60=180; catalogados = (2/3)×180 = 120; sem catalogação = 60.",
      "concept": "A fração a/b de um total T é (a/b)×T; o restante é T menos a parte. Frações sucessivas têm bases diferentes.",
      "trap": "Aplicar 2/3 sobre os 240 em vez dos 180 restantes.",
      "examTip": "Concurso costuma distinguir “do total”, “do restante”, “dos que sobraram” e “uma fração da parte anterior”.",
      "newExample": "De 100 itens, retirar 1/5 e processar 3/4 dos restantes deixa 20 sem processo.",
      "challenge": "Se apenas metade dos 180 fosse catalogada, quantos ficariam sem catalogação?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-02-005-03",
    "optionComments": [
      "Incorreta. 40 é um terço de 120, quantidade já catalogada; a fração não catalogada deve ser aplicada aos 180 livros restantes após a separação.",
      "Correta. Separam-se 240/4 = 60 livros. Restam 180; dois terços são catalogados e o terço complementar é 180/3 = 60.",
      "Incorreta. 80 resulta de 240/3, usando o total inicial. O segundo estágio incide exclusivamente sobre os 180 livros restantes.",
      "Incorreta. 120 é a quantidade catalogada, calculada por 180 × 2/3. A pergunta pede seu complemento dentro do grupo restante, ou seja, 60."
    ],
    "explanation": "Frações sucessivas podem ter bases diferentes. Primeiro, 240 × 3/4 = 180 livros ficam disponíveis; depois, 180 × (1 − 2/3) = 60 ficam sem catalogação. A conferência 60 separados + 120 catalogados + 60 não catalogados = 240 confirma a partição.",
    "notaEditorial": "Revisão de resolução, distratores e fundamento; cálculo ou lógica conferidos independentemente; gabarito e versão ativa preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-002-05",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-002",
      "topic": "Raízes quadradas, cúbicas e simplificações",
      "type": "ce",
      "difficulty": "media",
      "stem": "A raiz cúbica de −216 é −6, enquanto a raiz quadrada real de −216 não existe.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: (−6)³=−216; nenhum quadrado real é negativo.",
        "Incorreta: O índice ímpar admite radicando negativo, ao contrário do índice par no conjunto real."
      ],
      "explanation": "(−6)³=−216; nenhum quadrado real é negativo.",
      "concept": "O domínio da raiz real depende da paridade do índice.",
      "trap": "Aplicar a regra de raiz quadrada a toda raiz.",
      "examTip": "Verifique o índice antes de analisar o radicando.",
      "newExample": "∛(−27)=−3, mas √(−27) não é real.",
      "challenge": "Calcule ∛(−343).",
      "desafioResposta": "−7, pois (−7)³=−343.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-03-002-05",
    "optionComments": [
      "Correta. O cubo de −6 vale −216, pois o produto de três fatores negativos é negativo. Já x² é não negativo para qualquer x real, impossibilitando x² = −216.",
      "Incorreta. Não se pode aplicar a mesma restrição de domínio a índices pares e ímpares: a raiz cúbica real de radicando negativo existe e é negativa."
    ],
    "explanation": "A raiz de índice ímpar é definida para todo radicando real; para índice par, o radicando deve ser não negativo no conjunto real. Como (−6)³ = −216 e x² ≥ 0 para x real, a afirmação reúne dois fatos corretos.",
    "notaEditorial": "Revisão de resolução, distratores e fundamento; cálculo ou lógica conferidos independentemente; gabarito e versão ativa preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-03-004-01",
      "moduleId": "MAT-03",
      "subtopicId": "MAT-03-004",
      "topic": "Operações com expressões de potências e raízes",
      "type": "ce",
      "difficulty": "media",
      "stem": "O valor de 2³+√49×2 é igual a 30.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: a multiplicação da raiz por 2 precede a soma; valor=22.",
        "Correta: 2³=8, √49=7; 8+7×2=22."
      ],
      "explanation": "Primeiro obtenha as potências e raízes, depois multiplique: 8+14=22.",
      "concept": "Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
      "trap": "Somar 8+7 antes de multiplicar por 2, alterando a ordem correta.",
      "examTip": "Antes de marcar a alternativa, substitua todos os valores das potências e raízes e confira sinais, parênteses e divisões.",
      "newExample": "3²+√16×2=9+4×2=17. O caso ilustra: Agrupamentos primeiro, depois potências e raízes; em seguida produtos e divisões da esquerda para a direita; por fim somas e subtrações.",
      "challenge": "Quanto vale 2⁴+√36×3?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-03-004-01",
    "optionComments": [
      "Incorreta. As potências e raízes precedem a multiplicação, e esta precede a adição. O cálculo 8 + 7 × 2 fornece 22, não 30.",
      "Correta. Calculando 2³ = 8 e √49 = 7, a multiplicação é 7 × 2 = 14. A soma final é 8 + 14 = 22; portanto, a igualdade proposta é falsa."
    ],
    "explanation": "A hierarquia das operações exige calcular primeiro potência e raiz, depois produto e finalmente soma. Não há parênteses modificando a prioridade: 2³ + √49 × 2 = 8 + 14 = 22. Uma igualdade com 30 não se verifica.",
    "notaEditorial": "Revisão de resolução, distratores e fundamento; cálculo ou lógica conferidos independentemente; gabarito e versão ativa preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-001-05",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-001",
      "topic": "Sistema internacional e prefixos métricos",
      "type": "ce",
      "difficulty": "media",
      "stem": "Ao converter 0,004 km em milímetros, obtém-se 4.000 mm.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 0,004 km=4 m=4.000 mm.",
        "Incorreta: O prefixo quilo multiplica por 1.000 e mili divide por 1.000; não basta uma única multiplicação."
      ],
      "explanation": "0,004 km=4 m=4.000 mm.",
      "concept": "O mesmo comprimento pode ser expresso em unidades com fatores diferentes.",
      "trap": "Conter duas mudanças de unidade.",
      "examTip": "Passe pela unidade metro para conferir.",
      "newExample": "0,012 km=12 m=12.000 mm.",
      "challenge": "Converta 0,0075 km em cm.",
      "desafioResposta": "750 cm.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-001-05",
    "optionComments": [
      "Correta. Cada quilômetro corresponde a mil metros, e cada metro a mil milímetros. Assim, 0,004 × 1.000 × 1.000 = 4.000 mm.",
      "Incorreta. A conversão não termina em 4 m, pois a unidade pedida é milímetro. Multiplicar novamente por mil dá 4.000 mm, confirmando a afirmação."
    ],
    "explanation": "Para converter comprimento, empregam-se os fatores lineares das unidades: 1 km = 10³ m e 1 m = 10³ mm. Portanto 0,004 km = 0,004 × 10⁶ mm = 4.000 mm. O fator não deve ser elevado ao quadrado, pois se trata de comprimento, não de área.",
    "notaEditorial": "Revisão de resolução, distratores e fundamento; cálculo ou lógica conferidos independentemente; gabarito e versão ativa preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-18-003-05",
      "moduleId": "MAT-18",
      "subtopicId": "MAT-18-003",
      "topic": "Tempo e conversões de unidades",
      "type": "ce",
      "difficulty": "media",
      "stem": "Uma tarefa registrada com duração de 1,75 hora decimal durou 1 hora e 45 minutos.",
      "options": [
        "Certo",
        "Errado"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: 0,75×60=45 minutos, logo 1h45.",
        "Incorreta: A parte decimal 0,75 multiplica-se por 60, e não por 100 minutos."
      ],
      "explanation": "0,75×60=45 minutos, logo 1h45.",
      "concept": "Uma hora contém 60 minutos.",
      "trap": "Ler centésimos de hora como minutos.",
      "examTip": "Separe parte inteira e decimal.",
      "newExample": "2,4 h=2h24.",
      "challenge": "0,35 h equivale a quantos minutos?",
      "desafioResposta": "21 minutos.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G05"
    },
    "id": "Q-MAT-18-003-05",
    "optionComments": [
      "Correta. A parte inteira é uma hora, e 0,75 h corresponde a três quartos de 60 minutos, isto é, 45 minutos. A duração é 1h45min.",
      "Incorreta. Interpretar a parte decimal 0,75 como 75 minutos confunde base decimal com a divisão sexagesimal da hora. O fator correto é 60, não 100."
    ],
    "explanation": "Em horas decimais, a parte fracionária deve ser multiplicada por 60 para obter minutos. Assim, 1,75 h = 1 h + 0,75 × 60 min = 1h45min. A conversão inversa 105/60 = 1,75 confirma o resultado.",
    "notaEditorial": "Revisão de resolução, distratores e fundamento; cálculo ou lógica conferidos independentemente; gabarito e versão ativa preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-01-003-06",
      "moduleId": "MAT-01",
      "subtopicId": "MAT-01-003",
      "topic": "Adição e subtração com sinais",
      "type": "caso",
      "difficulty": "dificil",
      "stem": "Um órgão acompanha o saldo de horas de um servidor. Ao final da segunda-feira, o saldo era −3h20min. Na terça, registrou +1h45min; na quarta, −50min; na quinta, houve correção: estornou-se integralmente o lançamento de quarta, que havia sido inserido por engano. Qual o saldo após a correção?",
      "options": [
        "−1h35min",
        "−2h25min",
        "−3h15min",
        "−45min"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Em minutos: −200+105−50+50=−95. Isso equivale a −1h35min.",
        "Incorreta: Mantém a baixa duplicada de quarta.",
        "Incorreta: Subtrai novamente 50min ao corrigir a baixa.",
        "Incorreta: Estorna a baixa de 50min sem contabilizá-la primeiro: −200+105+50=−45."
      ],
      "explanation": "Em minutos: −200+105−50+50=−95. Isso equivale a −1h35min.",
      "concept": "Estornar lançamento negativo equivale a adicionar o oposto. Hora tem 60 minutos.",
      "trap": "Tratar estorno como nova baixa ou operar minutos como centésimos.",
      "examTip": "Passe tudo a minutos, faça a soma e reconverta.",
      "newExample": "Saldo −70min e estorno de uma baixa já contabilizada de 30min: −40min.",
      "challenge": "Saldo atual −2h10min, crédito 45min e estorno de débito já contabilizado de 25min. Qual o saldo?",
      "desafioResposta": "−130+45+25=−60min=−1h.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "expansionLot": "G03"
    },
    "id": "Q-MAT-01-003-06",
    "optionComments": [
      "Correta. Convertem-se os lançamentos em minutos: −200 + 105 − 50 + 50 = −95. O saldo negativo de 95 minutos equivale a −1h35min.",
      "Incorreta. −2h25min equivale a −145 minutos, resultado de −200 + 105 − 50. Esse valor mantém o lançamento errado de quarta-feira sem efetuar o estorno.",
      "Incorreta. −3h15min equivale a −195 minutos, obtidos ao subtrair 50 minutos duas vezes. O estorno de um débito exige somar seu oposto, não repetir a baixa.",
      "Incorreta. −45 minutos resulta de −200 + 105 + 50, isto é, adicionar o estorno sem incluir o débito que está sendo corrigido. O par −50 + 50 deve anular-se."
    ],
    "explanation": "Representando o saldo em minutos, segunda-feira vale −200 e terça acrescenta 105. A baixa de quarta é −50, e a correção integral é +50. O par se cancela e sobra −95 minutos, ou −1h35min. O sinal negativo aplica-se à duração total, não apenas à parcela de horas.",
    "notaEditorial": "Revisão de resolução, distratores e fundamento; cálculo ou lógica conferidos independentemente; gabarito e versão ativa preservados."
  },
  {
    "expected": {
      "id": "Q-MAT-22-005-02",
      "moduleId": "MAT-22",
      "subtopicId": "MAT-22-005",
      "topic": "Questões com múltiplas fontes de dados",
      "type": "caso",
      "difficulty": "media",
      "stem": "Um protocolo começa o mês com 20 solicitações pendentes. Durante o mês, entram 60 e são concluídas 50. Quantas permanecem pendentes ao final?",
      "options": [
        "10",
        "20",
        "30",
        "80"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: 10 desconsidera o estoque inicial de 20.",
        "Incorreta: 20 reproduz o saldo inicial, ignorando os movimentos.",
        "Correta: Saldo final=20 iniciais+60 entradas−50 concluídas=30 pendências.",
        "Incorreta: 80 contabiliza entradas mas não desconta as 50 conclusões."
      ],
      "explanation": "Saldo final=20 iniciais+60 entradas−50 concluídas=30 pendências.",
      "trap": "Misturar quantidade recebida no mês com saldo total disponível.",
      "newExample": "Com saldo inicial 5, entradas 10 e conclusões 12, saldo final=3.",
      "challenge": "Quantas conclusões seriam necessárias para encerrar o mês sem pendências?",
      "concept": "Conferência de dados exige identificar unidade, período, denominador, categorias sobrepostas e a relação saldo final=saldo inicial+entradas−saídas.",
      "examTip": "Antes de somar dados de fontes distintas, verifique se são parcelas novas ou detalhamentos do mesmo total.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-MAT-22-005-02",
    "optionComments": [
      "Incorreta. 10 é a diferença entre entradas e conclusões no mês (60 − 50). Ela representa a variação do estoque, não o saldo final que inclui 20 solicitações iniciais.",
      "Incorreta. 20 é o estoque inicial, mas as entradas superam as conclusões em dez solicitações. O saldo não permanece inalterado.",
      "Correta. Somam-se as 20 pendências iniciais às 60 entradas e descontam-se as 50 conclusões: 20 + 60 − 50 = 30 pendências.",
      "Incorreta. 80 soma as pendências iniciais e as entradas, mas não retira as 50 solicitações concluídas. Corresponde ao total disponível antes da baixa."
    ],
    "explanation": "O balanço de estoque é saldo final = saldo inicial + entradas − saídas. Neste caso, 20 + 60 − 50 = 30. A diferença entre saldo final e inicial é 10, igual ao fluxo líquido do período, o que permite conferir a conta.",
    "notaEditorial": "Revisão de resolução, distratores e fundamento; cálculo ou lógica conferidos independentemente; gabarito e versão ativa preservados."
  },
  {
    "expected": {
      "id": "Q-RAC-13-002-02-V2",
      "moduleId": "RAC-13",
      "subtopicId": "RAC-13-002",
      "topic": "Condições encadeadas e exceções",
      "type": "lacunas",
      "difficulty": "media",
      "stem": "Complete: “Se uma tarefa foi conferida, ela é encaminhada; se é encaminhada, recebe protocolo. Toda tarefa ______ recebe protocolo.”",
      "options": [
        "conferida",
        "não encaminhada",
        "não conferida",
        "pendente"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Conferida→Encaminhada e Encaminhada→Protocolada implicam Conferida→Protocolada.",
        "Incorreta: Não ser encaminhada não obriga receber protocolo; a regra dada não é uma bicondicional.",
        "Incorreta: Uma tarefa não conferida pode ou não receber protocolo; a regra não decide.",
        "Incorreta: Não foi dada nenhuma relação formal entre pendência e protocolo."
      ],
      "explanation": "Conferida→Encaminhada e Encaminhada→Protocolada implicam Conferida→Protocolada.",
      "trap": "Inverter a condição de partida do encadeamento.",
      "newExample": "Com p→q e q→r, se p=V, então r=V por encadeamento.",
      "challenge": "De A→B e B→C, o que concluir se A ocorre?",
      "concept": "A transitividade da implicação permite A→C a partir de A→B e B→C; exceções devem fazer parte da hipótese formal.",
      "examTip": "Desenhe setas para a direção válida. Para exceções, construa um antecedente completo com todas as condições.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "version": 2,
      "previousId": "Q-RAC-13-002-02"
    },
    "id": "Q-RAC-13-002-02-V2",
    "optionComments": [
      "Correta. Se C significa conferida, E encaminhada e P protocolada, as premissas C → E e E → P implicam C → P por transitividade da implicação.",
      "Incorreta. De não ser encaminhada (¬E) não se conclui P: é possível E ser falsa e P também falsa, sem violar a segunda condicional. A primeira premissa pode ser satisfeita com C falsa.",
      "Incorreta. A ausência de conferência não determina o protocolo. A valoração C falsa, E falsa e P falsa satisfaz as premissas, mas refuta ¬C → P.",
      "Incorreta. A condição de pendência não aparece nas premissas; uma tarefa pendente pode não receber protocolo sem contrariar as duas regras."
    ],
    "explanation": "O silogismo hipotético encadeia C → E e E → P para concluir C → P. Quando C é verdadeira, E precisa ser verdadeira e, então, P também. As premissas não autorizam negar o antecedente para obter a conclusão, nem estabelecem uma relação entre pendência e protocolo.",
    "notaEditorial": "Revisão de resolução, distratores e fundamento; cálculo ou lógica conferidos independentemente; gabarito e versão ativa preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT008_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut008(questions){
 const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-008 duplicado: '+r.id);patches.set(r.id,r);}
 const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-008 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],explanation:r.explanation};});
 if(seen.size!==patches.size)throw Error('AUT-008 contém IDs órfãos');return result;
}
