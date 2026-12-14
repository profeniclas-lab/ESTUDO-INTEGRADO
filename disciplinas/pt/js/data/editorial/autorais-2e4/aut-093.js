// AUT-093: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-POR-09-003-02",
      "moduleId": "POR-09",
      "subtopicId": "POR-09-003",
      "topic": "Composição por justaposição e aglutinação",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe 1. justaposição; 2. aglutinação. ( ) beija-flor; ( ) planalto; ( ) aguardente; ( ) guarda-chuva.",
      "options": [
        "2 – 1 – 1 – 2",
        "1 – 2 – 2 – 1",
        "1 – 2 – 1 – 2",
        "2 – 2 – 1 – 1"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: beija-flor não mostra redução das bases; planalto mostra.",
        "Correta: beija-flor/guarda-chuva são justapostos; planalto/aguardente resultam de fusão com alteração.",
        "Incorreta: aguardente é exemplo de aglutinação, não justaposição.",
        "Incorreta: beija-flor não é aglutinação e aguardente não é justaposição."
      ],
      "explanation": "O critério é preservar ou modificar bases: beija-flor e guarda-chuva versus planalto e aguardente.",
      "concept": "Na justaposição, as bases conservam substancialmente sua forma; na aglutinação, há alteração fonética ou gráfica decorrente da união.",
      "trap": "Usar a presença do hífen como critério exclusivo de justaposição.",
      "examTip": "Ignore inicialmente o hífen: compare a estrutura original das bases e verifique se houve perda ou fusão de segmentos.",
      "newExample": "“Beija-flor” preserva as bases; “pernalta” contém alteração de perna e alta na fusão.",
      "challenge": "Classifique “planalto” e “guarda-roupa” comparando suas bases, não apenas a grafia.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-09-003-02",
    "optionComments": [
      "Incorreta. Beija-flor conserva as bases, logo é justaposição; planalto e aguardente apresentam fusão com alteração formal, de modo que a sequência inverte suas classificações.",
      "Correta. Beija-flor e guarda-chuva preservam os constituintes por justaposição; planalto e aguardente apresentam alterações na fusão das bases plano e alto, água e ardente. 1, 2, 2, 1.",
      "Incorreta. Aguardente resulta de água e ardente com alteração na fronteira das bases; guarda-chuva conserva guarda e chuva, não constituindo aglutinação.",
      "Incorreta. Beija-flor preserva os constituintes lexicais; aguardente apresenta fusão modificada das bases. Classificá-los, respectivamente, como aglutinação e justaposição inverte o critério."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-09-003-03",
      "moduleId": "POR-09",
      "subtopicId": "POR-09-003",
      "topic": "Composição por justaposição e aglutinação",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. “Passatempo” pode ser composição por justaposição mesmo sem hífen. II. “Planalto” resulta da união alterada de plano e alto. III. Aglutinação exige obrigatoriamente hífen gráfico.",
      "options": [
        "Apenas II e III.",
        "I, II e III.",
        "Apenas I e II.",
        "Apenas I e III."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: III é falsa; aglutinação não depende de hífen.",
        "Incorreta: III declara uma regra gráfica inexistente.",
        "Correta: passatempo conserva bases; planalto altera a junção; III é falsa.",
        "Incorreta: II também é verdadeira e III é falsa."
      ],
      "explanation": "Justaposição e aglutinação dizem respeito à constituição lexical, não ao sinal de hífen. Passatempo conserva suas bases; planalto apresenta alteração na fusão de plano e alto.",
      "concept": "Na justaposição, as bases conservam substancialmente sua forma; na aglutinação, há alteração fonética ou gráfica decorrente da união.",
      "trap": "Achar que qualquer composto sem hífen corresponde a aglutinação.",
      "examTip": "Ignore inicialmente o hífen: compare a estrutura original das bases e verifique se houve perda ou fusão de segmentos.",
      "newExample": "“Girassol” apresenta composição sem hífen, ao passo que “vinagre” ilustra historicamente fusão com alteração de bases.",
      "challenge": "A ausência de hífen prova que a palavra é simples? Justifique com “passatempo”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-09-003-03",
    "optionComments": [
      "Incorreta. II é verdadeira pela fusão de plano e alto, mas III é falsa: a aglutinação não depende da presença de hífen; I também está correta.",
      "Incorreta. III impede aceitar todas: o critério de aglutinação é a alteração formal das bases, e não a grafia com hífen, como demonstra planalto.",
      "Correta. Passatempo conserva passa e tempo sem hífen; planalto funde plano e alto com alteração formal. A classificação morfológica não exige hífen, tornando III falsa.",
      "Incorreta. I é verdadeira, mas III é falsa por confundir formação lexical com convenção ortográfica; II também descreve corretamente a aglutinação em planalto."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-09-004-03",
      "moduleId": "POR-09",
      "subtopicId": "POR-09-004",
      "topic": "Abreviação, siglas e outros processos",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. “Pág.” é abreviatura gráfica convencional. II. “Unesco” é exemplo de sigla pronunciável como palavra. III. “Foto” é formada pelas iniciais das palavras de uma denominação longa.",
      "options": [
        "I, II e III.",
        "Apenas I e II.",
        "Apenas I e III.",
        "Apenas II e III."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: III é falsa; foto é redução de fotografia, não iniciais.",
        "Correta: “pág.” é abreviatura gráfica; Unesco é acrônimo; foto é abreviação vocabular.",
        "Incorreta: III é falsa e II é verdadeira.",
        "Incorreta: III é falsa e I é verdadeira."
      ],
      "explanation": "“Pág.” é abreviatura gráfica; Unesco é sigla pronunciável como palavra (acrônimo). Foto é forma reduzida de fotografia, não palavra formada por iniciais.",
      "concept": "Além de derivação e composição, a língua amplia o léxico por redução de palavras, iniciais de expressões, empréstimos e imitação de sons.",
      "trap": "Confundir abreviatura, abreviação e sigla.",
      "examTip": "Diferencie “pág.” (abreviatura), “foto” (redução vocabular), “UFRN” (sigla) e “Unesco” (acrônimo).",
      "newExample": "“Dr.” é abreviatura escrita; “ONU” é sigla; “metrô” é redução de “metropolitano”, não iniciais de expressão pluriverbal.",
      "challenge": "Por que “ONU” pode ser sigla e “foto” não, embora as duas sejam formas curtas?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-09-004-03",
    "optionComments": [
      "Incorreta. III é falsa: foto reduz a palavra fotografia por truncamento, não combina as iniciais de uma denominação composta; I e II são verdadeiras.",
      "Correta. Pág. é abreviatura gráfica de página; Unesco é sigla pronunciada como palavra, um acrônimo. Foto é redução vocabular de fotografia, não sigla.",
      "Incorreta. I está correta, mas III confunde redução de uma palavra com formação por iniciais de várias palavras; II também é verdadeira pelo caráter de acrônimo de Unesco.",
      "Incorreta. II é verdadeira, mas III é falsa porque foto resulta de truncamento lexical. I também está correta: pág. é forma abreviada convencional."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-09-005-02",
      "moduleId": "POR-09",
      "subtopicId": "POR-09-005",
      "topic": "Famílias de palavras e sentido dos afixos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual par mostra adequadamente formação lexical por sufixação com mudança de classe?",
      "options": [
        "leal → lealdade",
        "ler → reler",
        "fazer → desfazer",
        "livro → livros"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: -dade forma substantivo abstrato a partir de adjetivo leal.",
        "Incorreta: re- é prefixo, e reler continua verbo.",
        "Incorreta: des- é prefixo, sem sufixação indicada.",
        "Incorreta: o -s marca flexão de plural, não cria vocábulo novo."
      ],
      "explanation": "Lealdade é substantivo formado a partir do adjetivo leal com sufixo -dade.",
      "concept": "Uma família lexical reúne formas relacionadas por uma base; afixos podem indicar negação, repetição, ação, agente, qualidade ou intensidade, conforme a palavra.",
      "trap": "Confundir sufixação lexical com flexão plural.",
      "examTip": "Exija parentesco morfológico real: letras iniciais idênticas não bastam para provar prefixação.",
      "newExample": "De “claro” obtém-se “clareza” com sufixo; “reler” é prefixado e “livros” é plural de livro.",
      "challenge": "Identifique qual das formas “reabrir”, “limpeza” e “mesas” envolve derivação sufixal.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-09-005-02",
    "optionComments": [
      "Correta. Lealdade é substantivo abstrato derivado do adjetivo leal mediante o sufixo -dade, exemplificando formação lexical sufixal com mudança de classe.",
      "Incorreta. Reler acrescenta o prefixo re- ao verbo ler e mantém a classe verbal; não exemplifica sufixação nem a mudança de classe exigida.",
      "Incorreta. Desfazer acrescenta des- à base verbal fazer, mantendo a classe gramatical; trata-se de prefixação, e não de derivação mediante sufixo.",
      "Incorreta. Livros é plural de livro e mantém o mesmo lexema e classe substantiva; o segmento -s marca flexão nominal, não derivação lexical."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-09-005-03",
      "moduleId": "POR-09",
      "subtopicId": "POR-09-005",
      "topic": "Famílias de palavras e sentido dos afixos",
      "type": "vf",
      "difficulty": "dificil",
      "stem": "Julgue: I. “Desfazer” apresenta prefixo que pode indicar reversão. II. “Lealdade” contém sufixo formador de substantivo. III. “Livro” e “livros” se diferenciam por sufixação derivacional.",
      "options": [
        "V – F – V",
        "V – V – F",
        "F – V – V",
        "V – V – V"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II é verdadeira e III é falsa.",
        "Correta: des- pode indicar desfazer ação; -dade forma nome; -s de livros marca flexão.",
        "Incorreta: I é verdadeira e III é falsa.",
        "Incorreta: III classifica flexão de plural como nova palavra derivada."
      ],
      "explanation": "O plural de livro é flexão, em contraste com formação lexical em lealdade.",
      "concept": "Uma família lexical reúne formas relacionadas por uma base; afixos podem indicar negação, repetição, ação, agente, qualidade ou intensidade, conforme a palavra.",
      "trap": "Interpretar todo segmento posposto como sufixo de derivação.",
      "examTip": "Exija parentesco morfológico real: letras iniciais idênticas não bastam para provar prefixação.",
      "newExample": "“Desligar” pode indicar reversão de ligar; “organização” vem de organizar por sufixação; “cadernos” flexiona número.",
      "challenge": "Na sequência “cadastrar, recadastrar, cadastros”, quais mudanças são lexicais e quais são flexionais?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-09-005-03",
    "optionComments": [
      "Incorreta. II é verdadeira: -dade forma o substantivo lealdade a partir de leal; III é falsa porque o plural livros constitui flexão de número.",
      "Correta. Des- pode expressar reversão em desfazer; -dade forma substantivo em lealdade; -s em livros marca plural sem criar novo lexema. Sequência V, V, F.",
      "Incorreta. I é verdadeira pela função reversiva possível de des-; III é falsa porque a oposição livro e livros é flexional, não derivacional.",
      "Incorreta. III é falsa: acrescentar a marca plural a livro apenas modifica o número gramatical, diferentemente de acrescentar sufixo lexical para criar lealdade."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-09-005-04",
      "moduleId": "POR-09",
      "subtopicId": "POR-09-005",
      "topic": "Famílias de palavras e sentido dos afixos",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. “Ilegal” contém elemento negativo em relação a legal. II. “Reescrever” pode significar escrever outra vez. III. Duas palavras com letras iniciais iguais pertencem necessariamente à mesma família lexical.",
      "options": [
        "Apenas I e III.",
        "Apenas II e III.",
        "I, II e III.",
        "Apenas I e II."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: III é falsa: identidade de letras iniciais não prova origem comum.",
        "Incorreta: III é falsa e I é verdadeira.",
        "Incorreta: III generaliza parentesco sem base morfológica.",
        "Correta: i- exprime negação em ilegal; re- pode indicar repetição em reescrever; III é falsa."
      ],
      "explanation": "Ilegal mostra prefixo negativo na família de legal; reescrever comporta valor reiterativo de re-. A coincidência de letras iniciais não é critério suficiente para reconhecer uma família lexical.",
      "concept": "Uma família lexical reúne formas relacionadas por uma base; afixos podem indicar negação, repetição, ação, agente, qualidade ou intensidade, conforme a palavra.",
      "trap": "Tomar coincidência de letras por parentesco morfológico necessário.",
      "examTip": "Exija parentesco morfológico real: letras iniciais idênticas não bastam para provar prefixação.",
      "newExample": "“Impossível” contém prefixo negativo; “recontar” pode indicar repetição; “pedra” e “pedir” não formam família só pela semelhança inicial.",
      "challenge": "Use “fazer, refazer e desfazer” para mostrar duas relações derivacionais distintas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-09-005-04",
    "optionComments": [
      "Incorreta. I está correta pela negação de legal; III é falsa porque semelhança gráfica inicial não comprova radical ou origem lexical comum. II também é verdadeira.",
      "Incorreta. II é verdadeira porque re- pode marcar repetição; III é falsa pois palavras de início semelhante podem possuir bases e histórias lexicais distintas.",
      "Incorreta. III invalida o conjunto: família lexical exige relação morfológica ou histórica pertinente, não mera coincidência de caracteres no começo de palavras.",
      "Correta. Ilegal contém o prefixo negativo i-, variante de in-; reescrever admite sentido de repetição. A coincidência de letras iniciais não garante parentesco lexical."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-001-02",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-001",
      "topic": "Tema, assunto e ideia central",
      "type": "afirmacoes",
      "difficulty": "media",
      "stem": "Considere: “A biblioteca criou uma sala silenciosa. A medida atende a pedidos de estudantes, mas não resolve a falta de mesas nos horários de maior movimento.” Julgue: I. O texto trata de uma medida na biblioteca. II. A ideia central é que todos os problemas de espaço foram solucionados. III. A ressalva limita o alcance da medida. Assinale a opção correta.",
      "options": [
        "Apenas I.",
        "Apenas II.",
        "Apenas I e III.",
        "I, II e III."
      ],
      "answer": 2,
      "optionComments": [
        "Incompleta: III também corresponde à ressalva explícita.",
        "Incorreta: o texto afirma que persiste falta de mesas.",
        "Correta: I delimita o assunto e III reconhece a restrição.",
        "Incorreta: II contradiz a ressalva."
      ],
      "explanation": "I e III são compatíveis; II generaliza indevidamente o alcance da mudança.",
      "concept": "Assunto e síntese global",
      "trap": "Trocar solução pontual por solução integral.",
      "examTip": "Verifique cada assertiva individualmente antes de combinar.",
      "newExample": "A unidade criou senhas digitais, mas manteve fila para casos especiais.",
      "challenge": "Qual frase preservaria o benefício e a restrição do texto?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-001-02",
    "optionComments": [
      "Incorreta. I é verdadeira porque o texto apresenta uma sala silenciosa, mas III também é verdadeira: a ressalva explicita a persistência da falta de mesas.",
      "Incorreta. II é falsa: a sala silenciosa atende a uma demanda específica, e o texto afirma expressamente que a falta de mesas não foi resolvida.",
      "Correta. O texto apresenta uma medida da biblioteca e limita seu alcance com mas, indicando problema de espaço ainda existente. I e III são verdadeiras; II generaliza indevidamente.",
      "Incorreta. II torna o conjunto incorreto: a falta de mesas em horários de maior movimento permanece, impedindo afirmar que todos os problemas de espaço foram solucionados."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-002-01",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-002",
      "topic": "Informações explícitas e localização textual",
      "type": "ce",
      "difficulty": "media",
      "stem": "Texto: “Os candidatos poderão apresentar recursos até sexta-feira.” É informação explícita que o prazo termina na sexta-feira, mas não que o recurso será aceito após esse dia.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: a data-limite está escrita e não autoriza prorrogação.",
        "Incorreta: a afirmação não atribui ao texto prorrogação alguma."
      ],
      "explanation": "“Até sexta-feira” marca limite expresso; a aceitação posterior não foi indicada.",
      "concept": "Localização e limites temporais",
      "trap": "Confundir prazo estabelecido com hipótese de prorrogação.",
      "examTip": "Sublinhe termos de limite: até, somente, a partir de.",
      "newExample": "As inscrições estarão disponíveis de segunda a quarta-feira.",
      "challenge": "O texto permite afirmar que haverá inscrição na quinta?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-002-01",
    "optionComments": [
      "Correta. Até sexta-feira estabelece o limite temporal explicitamente informado para apresentar recursos; o trecho não autoriza inferir aceitação posterior nem detalha eventual exceção.",
      "Incorreta. A afirmação distingue corretamente o prazo expresso da informação ausente sobre aceitação tardia; classificá-la como falsa confundiria o conteúdo textual com hipótese externa."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-002-04",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-002",
      "topic": "Informações explícitas e localização textual",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Texto: “A equipe concluiu a primeira etapa da reforma em junho; a segunda está prevista para outubro, dependendo da liberação de recursos.” Assinale a afirmação que NÃO corresponde ao que está expresso.",
      "options": [
        "A primeira etapa terminou em junho.",
        "A segunda etapa já foi concluída em outubro.",
        "A segunda etapa depende de liberação de recursos.",
        "Outubro é a previsão para a segunda etapa."
      ],
      "answer": 1,
      "optionComments": [
        "Correta: consta do primeiro segmento.",
        "Incorreta, como pede o enunciado: previsão não equivale a conclusão efetiva.",
        "Correta: a condição é textual.",
        "Correta: o texto usa “prevista”, sem garantir realização."
      ],
      "explanation": "O tempo verbal e a condição tornam errada a declaração de conclusão.",
      "concept": "Planejamento versus acontecimento",
      "trap": "Confundir evento previsto com evento realizado.",
      "examTip": "Quando o texto diz “previsto”, não transforme em “concluído”.",
      "newExample": "A entrega foi agendada para novembro, sujeita a aprovação.",
      "challenge": "Como reescrever a alternativa B mantendo apenas o que foi afirmado?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-002-04",
    "optionComments": [
      "Incorreta. O texto afirma expressamente que a equipe concluiu a primeira etapa em junho; a reescrita mantém esse fato sem ampliar seu conteúdo.",
      "Correta. É a resposta ao NÃO: prevista para outubro indica planejamento condicionado à liberação de recursos, e não confirmação de que a etapa já terminou.",
      "Incorreta. Dependendo da liberação de recursos explicita condição para a segunda etapa, de modo que essa informação corresponde diretamente ao trecho apresentado.",
      "Incorreta. Outubro é a previsão temporal expressa para a segunda etapa; isso não constitui garantia de execução, mas reproduz adequadamente o planejamento informado."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-003-01",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-003",
      "topic": "Inferências e pressupostos autorizados",
      "type": "ce",
      "difficulty": "media",
      "stem": "Na frase “A biblioteca voltou a abrir aos sábados”, o verbo “voltou” pressupõe que já houve abertura aos sábados em período anterior.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: “voltar a” marca retomada de situação anterior.",
        "Incorreta: a retomada é um pressuposto linguístico do enunciado."
      ],
      "explanation": "O aspecto de retomada indica ocorrência prévia, sem esclarecer motivo da interrupção.",
      "concept": "Pressuposto lexical",
      "trap": "Inventar a causa da interrupção.",
      "examTip": "Identifique verbos de retomada e cessação.",
      "newExample": "O elevador voltou a funcionar após a revisão.",
      "challenge": "O que a frase não permite concluir sobre o período de interrupção?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-003-01",
    "optionComments": [
      "Correta. Voltar a abrir possui valor aspectual de retomada e pressupõe abertura anterior aos sábados, seguida de interrupção, sem informar a razão ou a duração dela.",
      "Incorreta. Negar a pressuposição desconsidera o sentido de retomada de voltar a; a frase pressupõe ocorrência anterior, ainda que não detalhe quando ela aconteceu."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-003-03",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-003",
      "topic": "Inferências e pressupostos autorizados",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Texto: “A fila diminuiu após a adoção do agendamento, mas o relatório não comparou o número de servidores antes e depois.” Avalie: I. É plausível associar a diminuição da fila ao agendamento. II. O texto comprova que houve aumento de servidores. III. O texto não permite atribuir a diminuição da fila exclusivamente ao aumento de servidores.",
      "options": [
        "Apenas I e III.",
        "Apenas II.",
        "Apenas I e II.",
        "I, II e III."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: I é inferência prudente e III reconhece o limite da evidência.",
        "Incorreta: não existe dado sobre aumento de servidores.",
        "Incorreta: II extrapola os dados fornecidos.",
        "Incorreta: II continua sem apoio textual."
      ],
      "explanation": "A correlação temporal é pista possível; a atribuição exclusiva a outra causa é impossível com os dados.",
      "concept": "Inferência e limite causal",
      "trap": "Afirmar causalidade específica a partir de informação ausente.",
      "examTip": "Separe hipóteses plausíveis de fatos comprovados.",
      "newExample": "Após nova sinalização, incidentes caíram; não há dados sobre fluxo de veículos.",
      "challenge": "Que comparação ajudaria a avaliar a contribuição do agendamento?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-003-03",
    "optionComments": [
      "Correta. A sucessão temporal permite levantar hipótese de contribuição do agendamento, sem comprovar causalidade; a falta de comparação de pessoal impede atribuição exclusiva ao aumento. I e III.",
      "Incorreta. II é falsa porque o relatório não comparou o número de servidores; não há evidência textual de que tenha ocorrido aumento de pessoal.",
      "Incorreta. I é plausível como hipótese, mas II não é demonstrada: a ausência de comparação impede concluir que aumentou o número de servidores.",
      "Incorreta. II invalida o conjunto: o texto apresenta redução da fila após agendamento, mas não comprova mudança no quadro de pessoal nem uma causa exclusiva."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-003-04",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-003",
      "topic": "Inferências e pressupostos autorizados",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Texto: “Alguns estudantes começaram a usar o laboratório depois da ampliação do horário.” As inferências abaixo são compatíveis com a frase, EXCETO:",
      "options": [
        "A ampliação pode ter facilitado o acesso de parte dos estudantes.",
        "A mudança ocorreu antes do início de uso mencionado.",
        "Todos os estudantes passaram a frequentar o laboratório diariamente.",
        "A frase não informa o número exato de estudantes atendidos."
      ],
      "answer": 2,
      "optionComments": [
        "Compatível: formula possibilidade proporcional ao dado “alguns”.",
        "Compatível: “depois da” indica sequência temporal.",
        "Incompatível: transforma “alguns” em “todos” e adiciona frequência diária.",
        "Compatível: não há quantitativo exato."
      ],
      "explanation": "O quantificador “alguns” e a ausência de frequência impedem a conclusão universal.",
      "concept": "Inferência autorizada e quantificação",
      "trap": "Generalizar conjunto parcial e adicionar regularidade diária.",
      "examTip": "Desconfie de quantificadores universais em conclusões.",
      "newExample": "Parte das turmas aderiu ao projeto; não há frequência individual informada.",
      "challenge": "Por que não se pode concluir que a ampliação foi a única causa da adesão?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-003-04",
    "optionComments": [
      "Incorreta. A proximidade temporal permite levantar hipótese de que o horário ampliado favoreceu o acesso de parte dos estudantes, sem transformar possibilidade em causalidade comprovada.",
      "Incorreta. Depois da ampliação estabelece explicitamente que a mudança de horário precedeu o início de uso do laboratório pelos estudantes mencionados.",
      "Correta. É a exceção: alguns não autoriza concluir todos, e o texto não informa frequência diária. A alternativa amplia indevidamente quantificação e regularidade.",
      "Incorreta. A expressão alguns indica parcela indeterminada de estudantes, sem número exato; reconhecer essa lacuna respeita os limites informacionais da frase."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-004-03",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-004",
      "topic": "Fato, opinião, tese e argumentos",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Texto: “O atendimento deveria começar mais cedo, pois muitos trabalhadores só conseguem comparecer antes das 8h.” Qual trecho expressa a tese?",
      "options": [
        "“muitos trabalhadores”",
        "“antes das 8h”",
        "“só conseguem comparecer”",
        "“O atendimento deveria começar mais cedo”"
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: é o grupo mencionado no argumento.",
        "Incorreta: é detalhe temporal do argumento.",
        "Incorreta: explica a razão apresentada para a proposta.",
        "Correta: formula a posição que o autor procura justificar."
      ],
      "explanation": "O verbo modal “deveria” introduz a proposta defendida; a oração com “pois” justifica.",
      "concept": "Tese e justificativa",
      "trap": "Confundir motivo da defesa com a posição defendida.",
      "examTip": "Localize a proposta principal e depois seus fundamentos.",
      "newExample": "A biblioteca precisa abrir aos sábados, porque a procura aumentou.",
      "challenge": "Qual evidência adicional fortaleceria a tese do atendimento mais cedo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-004-03",
    "optionComments": [
      "Incorreta. Muitos trabalhadores identifica o grupo cuja dificuldade sustenta a argumentação, mas não formula a posição defendida sobre o horário de atendimento.",
      "Incorreta. Antes das 8h especifica a restrição temporal apresentada como razão para a proposta; isoladamente, não expressa a reivindicação central do enunciador.",
      "Incorreta. Só conseguem comparecer integra a justificativa sobre a disponibilidade dos trabalhadores, introduzida por pois, não a proposição que se pretende defender.",
      "Correta. O atendimento deveria começar mais cedo formula a posição normativa defendida, marcada por deveria; a oração introduzida por pois apresenta a razão que a sustenta."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-01-005-04",
      "moduleId": "POR-01",
      "subtopicId": "POR-01-005",
      "topic": "Intenção comunicativa, ponto de vista e efeitos de sentido",
      "type": "classica",
      "difficulty": "dificil",
      "stem": "Leia: “A entrega foi ‘pontual’: chegou apenas três semanas depois do prazo, segundo a reclamação.” O uso de aspas e o contraste contextual sugerem:",
      "options": [
        "Elogio literal à precisão do prazo.",
        "Ironia diante do atraso mencionado.",
        "Desconhecimento da data de entrega.",
        "Ordem para que novas entregas sejam antecipadas."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: o atraso contradiz o elogio literal.",
        "Correta: aspas e contexto põem em dúvida a pontualidade declarada.",
        "Incorreta: o atraso é explicitado.",
        "Incorreta: não há imperativo nem solicitação de antecipação."
      ],
      "explanation": "As aspas distanciam o enunciador do adjetivo, e o atraso sustenta a leitura irônica.",
      "concept": "Ironia contextual",
      "trap": "Interpretar adjetivo isoladamente e ignorar o contexto.",
      "examTip": "Confirme a presença de marcas textuais antes de atribuir ironia.",
      "newExample": "A reforma foi “rápida”: levou mais dois anos além do previsto.",
      "challenge": "Que mudança no contexto eliminaria a leitura irônica?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-POR-01-005-04",
    "optionComments": [
      "Incorreta. As aspas e a indicação de atraso de três semanas entram em conflito com o significado literal de pontual, tornando inadequada a leitura de elogio sincero.",
      "Correta. As aspas marcam distanciamento da avaliação pontual, e a chegada três semanas depois do prazo sustenta a inversão crítica de sentido característica da ironia.",
      "Incorreta. O trecho informa a relação temporal entre entrega e prazo, embora não forneça a data de calendário; a figura destaca o atraso, não desconhecimento temporal.",
      "Incorreta. A frase relata uma entrega atrasada e critica sua suposta pontualidade; não contém comando imperativo nem pedido para antecipar entregas futuras."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-06-001-03",
      "moduleId": "POR-06",
      "subtopicId": "POR-06-001",
      "topic": "Variedades regionais, sociais e históricas",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. Uma variante regional pode cumprir plenamente sua função em conversa local. II. Um comunicado nacional pode precisar esclarecer uma palavra restrita a determinada região. III. O falante de uma variedade regional diferente da norma-padrão é, por isso, incapaz de compreender textos complexos. Assinale a correta.",
      "options": [
        "I, II e III.",
        "Apenas I e II.",
        "Apenas I e III.",
        "Apenas II e III."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: III não decorre da diferença de variedade.",
        "Correta: adequação depende do contexto e do público; III infere incapacidade indevida.",
        "Incorreta: III é falsa e II é verdadeira.",
        "Incorreta: III é preconceituosa e I também é verdadeira."
      ],
      "explanation": "I e II reconhecem adequação contextual e necessidade de ampliar compreensão; III atribui incapacidade com base em variedade linguística, inferência inválida.",
      "concept": "Variação linguística envolve formas de expressão associadas a regiões, grupos, épocas e situações; variedade não é sinônimo de erro absoluto.",
      "trap": "Usar variedade de fala como indicador supostamente seguro da competência intelectual.",
      "examTip": "Em assertivas I, II e III, identifique a combinação: Variedades regionais são funcionais; em comunicado nacional pode ser útil esclarecer termos; isso não determina competência intelectual.",
      "newExample": "“Aipim (mandioca)” esclarece vocábulo regional sem eliminar sua legitimidade.",
      "challenge": "Uma variedade local impede a compreensão de textos complexos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-06-001-03",
    "optionComments": [
      "Incorreta. III é falsa: utilizar variedade regional não implica incapacidade cognitiva ou interpretativa. A adequação linguística depende da situação, e não de hierarquia entre falantes.",
      "Correta. I reconhece a adequação de variantes à interação local; II admite necessidade de esclarecimento para público nacional. III confunde diferença linguística com incapacidade de compreensão.",
      "Incorreta. I é verdadeira, mas III é falsa porque domínio de uma variedade regional não determina capacidade de compreender textos complexos; II também é verdadeira.",
      "Incorreta. II é verdadeira pela necessidade possível de explicitar regionalismo a público amplo, mas III reproduz inferência discriminatória sem base linguística; I também está correta."
    ],
    "notaEditorial": "Revisão individualizada de interpretação, reescrita, morfologia e variação linguística; gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT093_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut093(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-093 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-093 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-093 contém IDs órfãos');return result;}
