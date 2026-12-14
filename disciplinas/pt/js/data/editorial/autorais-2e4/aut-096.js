// AUT-096: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "moduleId": "RED-02",
      "subtopicId": "RED-02-007",
      "topic": "Padronização e conferência de informações",
      "concept": "A conferência final do padrão ofício verifica campos, informações, consistência e apresentação sem alterar o conteúdo institucional.",
      "trap": "Considerar “documento visualmente bem formatado” sinônimo de expediente completo e correto.",
      "examTip": "Use lista de conferência de conteúdo e dados, não apenas revisão do layout.",
      "newExample": "O setor cita um relatório inexistente como anexo; a revisão deve corrigir a informação antes de concluir o envio.",
      "challenge": "Dê um procedimento para preservar a fidelidade do documento e seu registro.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalRevision": "RED-L09-2026",
      "fonte": {
        "natureza": "orientacao_normativa",
        "referencia": "Manual de Redação da Presidência da República (3ª ed., 2018); Decreto nº 9.758/2019 quando pertinente",
        "questaoAutoral": true
      },
      "id": "Q-RED-02-007-04",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Na auditoria final do padrão ofício, todas as medidas são recomendáveis, EXCETO:",
      "options": [
        "Revisar o pedido, o prazo e a assinatura.",
        "Checar o destinatário e a competência da unidade.",
        "Conferir número, assunto e anexos citados.",
        "Anunciar no corpo que foi anexado o parecer final, embora o arquivo ainda não tenha sido incluído no expediente."
      ],
      "answer": 3,
      "optionComments": [
        "Não atende ao EXCETO: São elementos relevantes ao expediente.",
        "Não atende ao EXCETO: O encaminhamento correto favorece o atendimento.",
        "Não atende ao EXCETO: Esses dados favorecem localização e integridade.",
        "Correta como EXCETO: registro de envio não deve afirmar a presença de documento que ainda não acompanha o ofício."
      ],
      "explanation": "Declarar encaminhado um anexo inexistente compromete a veracidade e a rastreabilidade documental."
    },
    "id": "Q-RED-02-007-04",
    "optionComments": [
      "Incorreta. Pedido, prazo e assinatura identificam a providência, seu limite temporal e a responsabilidade pelo expediente; a conferência evita omissões que dificultariam seu cumprimento.",
      "Incorreta. Destinatário e competência devem corresponder à providência requerida; encaminhar a unidade sem atribuição pode comprometer a tramitação e a efetividade do ofício.",
      "Incorreta. Número e assunto permitem identificar o expediente; conferir anexos citados garante correspondência entre a comunicação e os documentos efetivamente encaminhados.",
      "Correta. É a exceção: afirmar que o parecer está anexado quando o arquivo não integra o expediente cria informação falsa e impede a conferência do objeto anunciado."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-07-001-02",
      "moduleId": "POR-07",
      "subtopicId": "POR-07-001",
      "topic": "Sistema ortográfico e emprego de letras",
      "type": "classica",
      "difficulty": "media",
      "stem": "Em qual frase o vocábulo destacado está grafado e empregado corretamente?",
      "options": [
        "A sessão de cadastro é o setor permanente responsável por emitir senhas.",
        "A seção solene do conselho foi aberta às 9h e encerrada às 10h.",
        "A seção de protocolos atenderá até as 17h.",
        "A comissão confirmou a seção de uso da sala por três meses."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: “sessão” designa reunião ou período de atividade, não um setor permanente de cadastro.",
        "Incorreta no contexto: a expressão institucional “sessão solene” designa uma reunião, não uma divisão administrativa.",
        "Correta: “seção” indica divisão administrativa responsável por protocolos.",
        "Incorreta: o ato de ceder o uso é “cessão”, não “seção”."
      ],
      "explanation": "O sentido de “setor” pede seção; ato de ceder pede cessão; reunião ou período pede sessão.",
      "concept": "A ortografia padroniza a escrita; não há correspondência biunívoca entre fonema e letra. O mesmo som pode ser representado por grafemas diferentes.",
      "trap": "Resolver só pela sonoridade, ignorando a referência real do termo.",
      "examTip": "Na múltipla escolha, descarte a mudança indevida de sentido: O atendimento do setor de protocolos ocorre em uma seção; as outras opções confundem setor, sessão e cessão.",
      "newExample": "“A seção jurídica manteve a sessão de orientação das 14h.”",
      "challenge": "Por que “cessão” não designa o setor de protocolos?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-07-001-02",
    "optionComments": [
      "Incorreta. Sessão designa reunião ou período de atividade, não a unidade administrativa permanente; nesse contexto de cadastro, a grafia adequada é seção.",
      "Incorreta. A reunião solene do conselho constitui sessão, com início e encerramento definidos; seção designaria uma divisão administrativa ou parte de um todo.",
      "Correta. Seção designa divisão ou setor responsável por protocolos; a grafia corresponde ao sentido institucional da unidade que atende até as 17h.",
      "Incorreta. O ato de transferir ou conceder o uso da sala é cessão, palavra relacionada a ceder; seção designa divisão, não esse ato."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-07-002-03",
      "moduleId": "POR-07",
      "subtopicId": "POR-07-002",
      "topic": "Por que, porque, por quê e porquê",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. “A razão por que recorri” admite “pela qual”. II. “O porquê do indeferimento” contém substantivo. III. “Quero saber porque o edital mudou” usa grafia própria da interrogativa indireta. Assinale:",
      "options": [
        "Apenas I.",
        "I, II e III.",
        "Apenas I e II.",
        "Apenas II e III."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: II também é verdadeira: artigo “o” substantiva “porquê”.",
        "Incorreta: III exige “por que”, separado, na pergunta indireta.",
        "Correta: I apresenta relativo equivalente a “pela qual”; II contém substantivo.",
        "Incorreta: III é falsa e I é verdadeira."
      ],
      "explanation": "O relativo “por que” e o substantivo “porquê” podem aparecer sem interrogação direta.",
      "concept": "Por que: pergunta ou relativo “pelo qual”; porque: conjunção causal/explicativa ou resposta; por quê: por que tônico ao fim de oração; porquê: substantivo acompanhado de determinante.",
      "trap": "Achar que toda expressão fora de pergunta direta deve ser “porque”.",
      "examTip": "Em assertivas I, II e III, identifique a combinação: “Razão por que” admite “pela qual”; “o porquê” é substantivo; pergunta indireta pede “por que” separado.",
      "newExample": "“Não compreendi por que o serviço fechou; quero conhecer o porquê da decisão.”",
      "challenge": "Qual substituição comprova o relativo em “razão por que”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-07-002-03",
    "optionComments": [
      "Incorreta. I está correta porque por que equivale a pela qual após razão; II também é verdadeira, pois o artigo o substantiva porquê.",
      "Incorreta. III é falsa: em quero saber por que o edital mudou, há interrogação indireta acerca do motivo, exigindo grafia separada e sem acento.",
      "Correta. Por que tem valor relativo em a razão por que recorri; porquê é substantivo determinado por artigo. A interrogativa indireta exige por que, não porque.",
      "Incorreta. II é verdadeira, mas III confunde a conjunção causal porque com a expressão interrogativa por que; I também respeita a grafia do relativo preposicionado."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-07-002-04",
      "moduleId": "POR-07",
      "subtopicId": "POR-07-002",
      "topic": "Por que, porque, por quê e porquê",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Assinale a frase em que o emprego dos porquês está INCORRETO.",
      "options": [
        "O expediente mudou porque houve manutenção.",
        "O servidor explicou o porquê da suspensão.",
        "Por que os resultados ainda não saíram?",
        "Gostaria de entender por quê o prazo mudou."
      ],
      "answer": 3,
      "optionComments": [
        "Correta: “porque” introduz motivo ou explicação.",
        "Correta: “o porquê” é substantivo precedido de artigo.",
        "Correta: “por que” inicia pergunta direta equivalente a “por qual razão”.",
        "Incorreta: na interrogativa indireta “por que o prazo mudou”, a expressão não termina o segmento interrogativo."
      ],
      "explanation": "“Gostaria de entender por que o prazo mudou” é interrogativa indireta, sem “por quê” final.",
      "concept": "Por que: pergunta ou relativo “pelo qual”; porque: conjunção causal/explicativa ou resposta; por quê: por que tônico ao fim de oração; porquê: substantivo acompanhado de determinante.",
      "trap": "Aplicar “por quê” sempre que há ideia de pergunta, mesmo sem posição tônica final.",
      "examTip": "Em questões EXCETO, localize apenas a proposição incompatível: Na interrogativa indireta, “por que” precede o sujeito e o verbo; “por quê” só ocorre em posição final relevante.",
      "newExample": "“Não sei por que ele saiu” contrasta com “Ele saiu por quê?”.",
      "challenge": "O que determina o circunflexo em “por quê”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-07-002-04",
    "optionComments": [
      "Incorreta. Porque introduz a oração causal houve manutenção, explicando o motivo da mudança do expediente; a conjunção é escrita junta e sem acento.",
      "Incorreta. O artigo o determina o substantivo porquê, com sentido de motivo ou razão; a forma junta e acentuada está correta nessa posição.",
      "Incorreta. Por que introduz pergunta direta sobre o motivo do atraso dos resultados; como não está em posição final, emprega-se separado e sem acento.",
      "Correta. É a grafia inadequada: por que introduz interrogativa indireta e é seguido por o prazo mudou; por quê se reserva à posição tônica final, como em mudou por quê?"
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-07-003-03",
      "moduleId": "POR-07",
      "subtopicId": "POR-07-003",
      "topic": "Onde, aonde, mas, mais e demais contrastes",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Na norma-padrão escrita, avalie: I. “Aonde você pretende ir?” pergunta por destino. II. “Onde você mora?” pergunta por localização. III. “Mal atendimento” deve substituir “mau atendimento”, pois “atendimento” é substantivo. Assinale a combinação correta.",
      "options": [
        "Apenas I e III.",
        "Apenas II e III.",
        "I, II e III.",
        "Apenas I e II."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: III é falsa: “mau” modifica atendimento e se opõe a bom.",
        "Incorreta: III é falsa, e I é verdadeira.",
        "Incorreta: III emprega advérbio onde se espera adjetivo.",
        "Correta: aonde indica destino com ir; onde indica localização com morar; III está incorreta."
      ],
      "explanation": "I e II respeitam o contraste formal entre deslocamento para um destino (aonde) e situação estática (onde). III é falsa porque o adjetivo “mau” caracteriza o substantivo “atendimento”; “mal” normalmente funciona como advérbio ou substantivo.",
      "concept": "Onde indica localização ou permanência; aonde indica destino com verbo que pede a; mas contrasta, mais quantifica; mal opõe-se a bem, mau a bom.",
      "trap": "Tentar trocar mau por mal sem verificar a função na frase.",
      "examTip": "Em assertivas I, II e III, identifique a combinação: Aonde indica destino a que se vai; onde, localização; “mau” qualifica substantivo “atendimento”.",
      "newExample": "“Aonde encaminhamos o processo? Onde está o arquivo? O mau atendimento foi corrigido.”",
      "challenge": "Por que “mal atendimento” não substitui automaticamente “mau atendimento”?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-07-003-03",
    "optionComments": [
      "Incorreta. I está correta pela regência de ir a; III é falsa porque atendimento é substantivo e recebe adjetivo mau, oposto de bom.",
      "Incorreta. II está correta porque morar indica localização, mas III é falsa: mal, oposto de bem, não substitui o adjetivo mau em mau atendimento.",
      "Incorreta. III invalida o conjunto: em mau atendimento, o adjetivo qualifica um substantivo; em atendimento mal realizado, mal modificaria o particípio realizado.",
      "Correta. Aonde combina a preposição exigida por ir com onde, indicando destino; onde indica localização com morar. Mau qualifica atendimento, tornando III falsa."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-07-004-04",
      "moduleId": "POR-07",
      "subtopicId": "POR-07-004",
      "topic": "Uso de maiúsculas, minúsculas e abreviações",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "stem": "Considere: I. Acentos devem ser mantidos em nomes próprios mesmo escritos em maiúsculas. II. Gentílicos recebem obrigatoriamente maiúscula. III. Siglas consagradas podem preservar caixa alta, como UFRN.",
      "options": [
        "Apenas I e II.",
        "Apenas I e III.",
        "Apenas II e III.",
        "I, II e III."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: II é falsa; “potiguar” costuma usar minúscula.",
        "Correta: nomes próprios não perdem acento por serem maiúsculos; UFRN é sigla reconhecida.",
        "Incorreta: II é falsa e I é verdadeira.",
        "Incorreta: II generaliza maiúscula a todos os gentílicos."
      ],
      "explanation": "A inicial maiúscula não altera regras de acentuação; gentílicos são nomes comuns.",
      "concept": "Nomes próprios e denominações oficiais usam inicial maiúscula; nomes comuns de cargos e gentílicos usam geralmente minúscula, ressalvadas convenções específicas.",
      "trap": "Confundir siglas com adjetivos pátrios.",
      "examTip": "Em assertivas I, II e III, identifique a combinação: Maiúsculas não dispensam acentos; gentílicos são comuns; UFRN é sigla consagrada com maiúsculas.",
      "newExample": "“A ÁREA DE ENSINO receberá estudantes potiguares da UFRN.” O acento permanece.",
      "challenge": "Por que “POTIGUAR” não passa a ser nome próprio por aparecer em caixa alta?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-07-004-04",
    "optionComments": [
      "Incorreta. I é verdadeira porque a caixa alta não dispensa acentos; II é falsa, pois gentílicos, como brasileiro e potiguar, normalmente têm inicial minúscula.",
      "Correta. Acentos permanecem em nomes próprios maiúsculos, como JOÃO; gentílicos são nomes comuns e não exigem maiúscula; UFRN exemplifica sigla grafada em caixa alta.",
      "Incorreta. III é verdadeira, mas II é falsa porque gentílicos não recebem obrigatoriamente inicial maiúscula; I também reconhece corretamente a manutenção da acentuação.",
      "Incorreta. II impede aceitar todas as proposições: gentílicos seguem o emprego usual da minúscula, ressalvadas posições ou contextos que imponham maiúscula por outra razão."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-07-005-01",
      "moduleId": "POR-07",
      "subtopicId": "POR-07-005",
      "topic": "Grafia de palavras e casos de dúvida recorrente",
      "type": "ce",
      "difficulty": "media",
      "stem": "Retificar uma informação é corrigi-la; ratificar uma decisão é confirmá-la.",
      "options": [
        "CERTO",
        "ERRADO"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: retificar indica correção; ratificar significa confirmar ou validar.",
        "Incorreta: os dois verbos têm sentidos distintos e foram definidos corretamente."
      ],
      "explanation": "A diferença semântica aparece em documentos que corrigem dados e outros que confirmam atos.",
      "concept": "Pares como descrição/discrição, cumprimento/comprimento e tráfego/tráfico são parônimos ou formas semelhantes com sentidos distintos.",
      "trap": "Considerar ratificar e retificar sinônimos universais.",
      "examTip": "Em julgamentos C/E, avalie a proposição inteira: Retificar implica corrigir dado; ratificar implica confirmar decisão.",
      "newExample": "“Ratificou a resolução; retificou a data digitada incorretamente.”",
      "challenge": "Qual verbo é apropriado para corrigir informação numérica?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-07-005-01",
    "optionComments": [
      "Correta. Retificar significa corrigir ou emendar uma informação; ratificar significa confirmar ou validar uma decisão. A distinção lexical sustenta ambos os empregos indicados.",
      "Incorreta. A afirmação distingue corretamente dois parônimos: retificar altera informação inexata, enquanto ratificar confirma ato ou decisão. Inverter os sentidos comprometeria a precisão."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "id": "Q-POR-07-005-03",
      "moduleId": "POR-07",
      "subtopicId": "POR-07-005",
      "topic": "Grafia de palavras e casos de dúvida recorrente",
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe 1. descrição; 2. discrição; 3. tráfego; 4. tráfico. ( ) circulação de veículos; ( ) reserva no comportamento; ( ) comércio ilícito; ( ) relato detalhado.",
      "options": [
        "4 – 2 – 3 – 1",
        "3 – 1 – 4 – 2",
        "3 – 2 – 4 – 1",
        "2 – 3 – 1 – 4"
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: inicia com tráfico, que não designa circulação rotineira de veículos.",
        "Incorreta: a segunda definição pede discrição, não descrição.",
        "Correta: tráfego, discrição, tráfico e descrição correspondem, nessa ordem, às quatro definições.",
        "Incorreta: confunde a primeira atividade com descrição e a última com tráfico."
      ],
      "explanation": "“Tráfego” indica circulação; “tráfico”, comércio ilícito. “Descrição” apresenta características de algo ou alguém; “discrição” é reserva ou prudência.",
      "concept": "Pares como descrição/discrição, cumprimento/comprimento e tráfego/tráfico são parônimos ou formas semelhantes com sentidos distintos.",
      "trap": "Confiar na semelhança gráfica sem comparar as acepções.",
      "examTip": "Na associação, resolva cada par por seu conceito: Tráfego é circulação; discrição é reserva; tráfico é comércio ilícito; descrição caracteriza.",
      "newExample": "“A descrição do tráfego foi feita com discrição pelo servidor.”",
      "challenge": "Qual palavra se liga à apresentação de características?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "bank-hard"
    },
    "id": "Q-POR-07-005-03",
    "optionComments": [
      "Incorreta. Circulação de veículos corresponde a tráfego, não tráfico; comércio ilícito corresponde a tráfico. A sequência troca justamente esses dois parônimos.",
      "Incorreta. Reserva no comportamento corresponde a discrição, não descrição; relato detalhado corresponde a descrição. As posições segunda e quarta estão invertidas.",
      "Correta. Tráfego designa circulação; discrição indica reserva; tráfico designa comércio ilícito no contexto; descrição apresenta características ou relato. A ordem é 3, 2, 4, 1.",
      "Incorreta. Discrição não designa circulação de veículos, e descrição não equivale a comércio ilícito; os quatro sentidos exigem distinção entre pares de palavras semelhantes."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Complete as lacunas mantendo a regência: “A servidora necessitou ___ ajuda; a equipe consistiu ___ três especialistas; o parecer se referiu ___ norma atualizada.”",
      "options": [
        "com — de — em",
        "de — em — à",
        "a — em — de",
        "de — a — por"
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: necessitar rege de, consistir em, referir-se a.",
        "Correta: necessitou de; consistiu em; referiu-se à norma, com crase da preposição mais artigo a.",
        "Incorreta: consistir em está correto, mas necessitar de e referir-se a não.",
        "Incorreta: consistir em é a regência no sentido de ser constituído; referir-se a é exigência formal."
      ],
      "explanation": "As regências são necessitar de ajuda, consistir em três especialistas e referir-se à norma atualizada (preposição a + artigo a).",
      "trap": "A terceira lacuna precisa de preposição a, que se contrai com o artigo feminino plural.",
      "examTip": "Primeiro complete com preposições básicas; depois realize as contrações necessárias.",
      "newExample": "“Consistir em duas etapas” e “referir-se à proposta” não permitem trocar as preposições por preferência pessoal.",
      "challenge": "Justifique a crase em “referiu-se à circular” com regência e artigo.",
      "id": "Q-POR-17-001-04",
      "moduleId": "POR-17",
      "subtopicId": "POR-17-001",
      "topic": "Transitividade e seleção de preposições",
      "concept": "Regência verbal descreve a ligação entre o verbo e seus complementos; verbos podem exigir objeto direto, indireto ou ambos conforme o emprego.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-17-001-04",
    "optionComments": [
      "Incorreta. Necessitar exige de nessa construção; consistir seleciona em; referir-se exige a. As preposições com, de e em não preservam essas relações.",
      "Correta. Necessitar de ajuda, consistir em três especialistas e referir-se à norma respeitam as regências; na última, ocorre fusão de a preposicional com artigo feminino.",
      "Incorreta. Consistiu em está adequado, mas necessitou a ajuda não reproduz a regência exigida e referiu-se de norma troca indevidamente a preposição a.",
      "Incorreta. Necessitou de está adequado; consistir exige em, e referir-se exige a. As duas últimas preposições propostas contrariam a regência formal."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "No padrão tradicional de regência formal, as frases estão adequadas, EXCETO:",
      "options": [
        "A gestora obedeceu às orientações.",
        "A turma assistiu ao pronunciamento.",
        "O concorrente aspirava ao cargo de técnico.",
        "A candidata preferia mais o turno da manhã do que o da noite."
      ],
      "answer": 3,
      "optionComments": [
        "Correta como frase: obedecer exige a e orientações recebe artigo as.",
        "Correta como frase: assistir a significa presenciar.",
        "Correta como frase: aspirar a significa almejar, no padrão tradicional.",
        "Incorreta como frase e resposta: a norma formal canônica prefere “preferia o turno da manhã ao da noite”."
      ],
      "explanation": "O emprego “preferia mais ... do que” contraria a fórmula formal tradicional preferir X a Y; as outras construções respeitam as preposições exigidas em seus sentidos.",
      "trap": "Há formas correntes de comparação, mas a pergunta delimita expressamente a regência normativa tradicional.",
      "examTip": "Resolva cada verbo pelo significado e pelo registro formal explicitado no comando.",
      "newExample": "“O candidato preferia o turno diurno ao noturno” dispensa “mais do que”.",
      "challenge": "Transforme a alternativa inadequada do item em frase formalmente correta.",
      "id": "Q-POR-17-002-04",
      "moduleId": "POR-17",
      "subtopicId": "POR-17-002",
      "topic": "Regência de verbos frequentes em concursos",
      "concept": "Na norma-padrão ensinada em concursos, assistir no sentido de ver rege a; obedecer rege a; preferir tem construção “preferir X a Y”; aspirar no sentido de desejar rege a.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-17-002-04",
    "optionComments": [
      "Incorreta. Obedecer rege a na norma-padrão; a preposição se funde ao artigo plural as de orientações, justificando a forma às orientações.",
      "Incorreta. Assistir no sentido de presenciar ou ver rege a na tradição normativa; ao resulta da contração da preposição com o artigo de pronunciamento.",
      "Incorreta. Aspirar no sentido de desejar ou almejar rege a, diferentemente de aspirar no sentido de respirar; ao cargo preserva essa regência.",
      "Correta. É a exceção: a construção tradicional é preferia o turno da manhã ao da noite. O intensificador mais e a comparação do que não seguem esse padrão formal."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Assinale a construção adequada segundo a regência nominal da norma-padrão.",
      "options": [
        "A decisão foi favorável com a proposta.",
        "A equipe estava consciente com os riscos.",
        "O procedimento era compatível com as normas.",
        "O parecer demonstrava necessidade em revisão."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: favorável pede a, não com, no sentido apresentado.",
        "Incorreta: consciente pede de, resultando em consciente dos riscos.",
        "Correta: o adjetivo compatível seleciona com.",
        "Incorreta: necessidade nesse uso pede de revisão."
      ],
      "explanation": "A construção “compatível com” é a regência nominal pedida. Os demais adjetivos e substantivos exigem preposições distintas no padrão consultado: “favorável a”, “consciente de” e “necessidade de”.",
      "trap": "A preposição mais frequente em um verbo não deve ser aplicada indiscriminadamente a nomes.",
      "examTip": "Localize o núcleo regente (adjetivo ou substantivo) de cada expressão.",
      "newExample": "“Favorável à proposta”, “consciente do risco” e “necessidade de apoio” usam regências distintas.",
      "challenge": "Corrija as alternativas incorretas e identifique cada regente nominal.",
      "id": "Q-POR-17-004-02",
      "moduleId": "POR-17",
      "subtopicId": "POR-17-004",
      "topic": "Regência nominal e complementos preposicionados",
      "concept": "Regência nominal é a relação de nomes, adjetivos ou advérbios com complementos preposicionados: favorável a, necessidade de, confiança em, compatível com.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-17-004-02",
    "optionComments": [
      "Incorreta. Favorável seleciona a para introduzir o objeto do posicionamento; a forma esperada é favorável à proposta, com fusão da preposição e do artigo.",
      "Incorreta. Consciente rege de ao indicar aquilo de que se tem consciência; a formulação esperada é consciente dos riscos, não consciente com os riscos.",
      "Correta. Compatível seleciona com para introduzir o termo com que se verifica compatibilidade; com as normas respeita a regência nominal da construção.",
      "Incorreta. Necessidade rege de ao introduzir o objeto necessário; necessidade de revisão é a construção esperada, sem substituir a preposição por em."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "associacao",
      "difficulty": "dificil",
      "stem": "Associe os nomes/adjetivos à preposição que rege o complemento: 1. favorável ___ alteração; 2. confiança ___ equipe; 3. necessidade ___ prazo; 4. compatível ___ norma. Qual sequência corresponde?",
      "options": [
        "a — em — de — com",
        "com — de — a — em",
        "a — de — com — em",
        "em — a — de — com"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: favorável a, confiança em, necessidade de, compatível com.",
        "Incorreta: as quatro regências divergem das construções nominais exigidas.",
        "Incorreta: só favorável a está correto; os outros núcleos selecionam em, de e com.",
        "Incorreta: necessidade de e compatível com estão corretas; favorável e confiança estão trocadas."
      ],
      "explanation": "Cada núcleo seleciona sua preposição: favorável a alteração, confiança na equipe, necessidade de prazo, compatível com norma. As formas contraídas resultam da presença de artigos.",
      "trap": "As contrações “à” e “na” podem mascarar as preposições a e em.",
      "examTip": "Separe a preposição do artigo antes de comparar opções de regência.",
      "newExample": "“Favorável ao plano”, “confiança na equipe”, “necessidade de recursos”, “compatível com o edital”.",
      "challenge": "Escreva os quatro complementos usando substantivos femininos e assinale onde há crase.",
      "id": "Q-POR-17-004-03",
      "moduleId": "POR-17",
      "subtopicId": "POR-17-004",
      "topic": "Regência nominal e complementos preposicionados",
      "concept": "Regência nominal é a relação de nomes, adjetivos ou advérbios com complementos preposicionados: favorável a, necessidade de, confiança em, compatível com.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-17-004-03",
    "optionComments": [
      "Correta. Favorável rege a, confiança rege em, necessidade rege de e compatível rege com. Havendo artigos, as formas podem ser à alteração, na equipe e com a norma.",
      "Incorreta. Favorável não seleciona com nesse emprego; confiança na equipe exige em, necessidade de prazo exige de e compatível com norma exige com.",
      "Incorreta. A primeira preposição está adequada, mas confiança pede em, necessidade pede de e compatível pede com; as demais escolhas invertem relações nominais.",
      "Incorreta. Favorável exige a, e confiança em equipe exige em; embora necessidade de e compatível com estejam corretos, as duas primeiras posições estão trocadas."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Entre as quatro construções de regência nominal formal, identifique a única inadequada (EXCETO):",
      "options": [
        "O sistema é compatível com os protocolos.",
        "O relatório demonstra necessidade de revisão.",
        "A direção manifestou aversão com a proposta.",
        "O setor tem confiança nos resultados."
      ],
      "answer": 2,
      "optionComments": [
        "Correta como frase: compatível pede com.",
        "Correta como frase: necessidade pode exigir de.",
        "Incorreta como frase e resposta: o nome aversão rege a (ou por em determinados usos), não com nessa construção.",
        "Correta como frase: confiança rege em, contraído com os em nos."
      ],
      "explanation": "“Aversão com a proposta” usa preposição inadequada. A formulação usual é “aversão à proposta”, pela regência aversão a e pelo artigo feminino.",
      "trap": "A escolha de com por analogia com compatível cria erro de regência nominal.",
      "examTip": "Distinga a preposição de cada nome em vez de usar uma só relação para todos.",
      "newExample": "“Aversão à mudança” e “aversão por atrasos” são regências aceitas na tradição consultada.",
      "challenge": "Reescreva a frase inadequada usando “aversão à” e explique a fusão com o artigo.",
      "id": "Q-POR-17-004-04",
      "moduleId": "POR-17",
      "subtopicId": "POR-17-004",
      "topic": "Regência nominal e complementos preposicionados",
      "concept": "Regência nominal é a relação de nomes, adjetivos ou advérbios com complementos preposicionados: favorável a, necessidade de, confiança em, compatível com.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-17-004-04",
    "optionComments": [
      "Incorreta. Compatível rege com na indicação do elemento com que se estabelece compatibilidade; com os protocolos realiza corretamente o complemento do adjetivo.",
      "Incorreta. Necessidade seleciona de para introduzir o objeto necessário; de revisão completa adequadamente o sentido do substantivo, sem exigir outra preposição.",
      "Correta. É a construção inadequada: aversão rege tradicionalmente a nesse contexto; com o artigo feminino de proposta, a forma esperada é aversão à proposta.",
      "Incorreta. Confiança pode reger em ao indicar aquilo em que se confia; nos resulta de em mais os, preservando a regência nominal diante de resultados."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "classica",
      "difficulty": "media",
      "stem": "Qual reescrita mantém a regência formal de “Discordamos da decisão”?",
      "options": [
        "A decisão que discordamos.",
        "A decisão com que discordamos.",
        "A decisão por que discordamos.",
        "A decisão de que discordamos."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: falta a preposição de exigida pelo verbo discordar.",
        "Incorreta: o verbo discordar pede de no emprego apresentado.",
        "Incorreta: por não reproduz a regência de discordar de.",
        "Correta: a preposição de antecede o pronome relativo que."
      ],
      "explanation": "“Discordar de” exige a preposição de; em oração relativa formal, ela antecede o relativo “que”: “a decisão de que discordamos”. Usar “com” ou “por” troca a relação regencial.",
      "trap": "Relativos com “que” podem induzir a omitir a preposição sem perceber a mudança de registro.",
      "examTip": "Reconstrua “discordamos de algo” antes de escolher a oração relativa.",
      "newExample": "“A decisão de que discordamos” mantém a preposição de antes do relativo.",
      "challenge": "Construa uma oração relativa com “confiar em” e anteponha a preposição a “que”.",
      "id": "Q-POR-17-005-02",
      "moduleId": "POR-17",
      "subtopicId": "POR-17-005",
      "topic": "Regência na norma-padrão e reescrita",
      "concept": "Quando um termo relativo é complemento preposicionado, a preposição regida deve aparecer antes do relativo: “o tema de que tratamos”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-17-005-02",
    "optionComments": [
      "Incorreta. A oração relativa deve conservar a preposição de exigida por discordar; a decisão que discordamos omite essa marca e não atende ao padrão formal.",
      "Incorreta. A preposição com não corresponde à regência de discordar da decisão indicada no original; a transformação em relativa não autoriza trocar a relação regencial.",
      "Incorreta. A expressão por que não preserva a preposição de exigida por discordar no enunciado; o antecedente decisão deve ser retomado por de que.",
      "Correta. Discordar de introduz seu complemento com de; ao relativizar da decisão, a preposição antecede que, preservando a relação sintática: a decisão de que discordamos."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  },
  {
    "expected": {
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Nas orações relativas seguintes, a regência verbal está preservada, EXCETO:",
      "options": [
        "Este é o parecer de que discordamos.",
        "Essa é a proposta a que me referi.",
        "Aquela é a norma de que dependemos.",
        "Este é o assunto que precisamos para a revisão."
      ],
      "answer": 3,
      "optionComments": [
        "Correta como frase: discordar de exige de que.",
        "Correta como frase: referir-se a exige a que.",
        "Correta como frase: depender de exige de que.",
        "Incorreta como frase e resposta: precisar de exige “assunto de que precisamos” no registro formal."
      ],
      "explanation": "A regência formal de “precisar” é “precisar de algo”. Assim, a relativa referente a “o assunto” precisa da sequência “de que precisamos”, e não “que precisamos”.",
      "trap": "A extensão da frase após que não dispensa a preposição selecionada pelo verbo.",
      "examTip": "Recupere “precisamos de assunto” para reconstruir a oração relativa.",
      "newExample": "“Este é o serviço de que precisamos” conserva de; “Este é o serviço que procuramos” não exige de.",
      "challenge": "Compare a regência de precisar e procurar em duas orações relativas.",
      "id": "Q-POR-17-005-04",
      "moduleId": "POR-17",
      "subtopicId": "POR-17-005",
      "topic": "Regência na norma-padrão e reescrita",
      "concept": "Quando um termo relativo é complemento preposicionado, a preposição regida deve aparecer antes do relativo: “o tema de que tratamos”.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA",
      "pedagogicalPurpose": "exercise-base"
    },
    "id": "Q-POR-17-005-04",
    "optionComments": [
      "Incorreta. Discordar de exige preposição antes do relativo que; de que discordamos conserva a regência da construção discordamos do parecer.",
      "Incorreta. Referir-se a exige a antes do relativo; a que me referi preserva a regência e não recebe crase porque que não é antecedido de artigo feminino nesse caso.",
      "Incorreta. Depender de seleciona complemento preposicionado; de que dependemos retoma norma e mantém a relação presente em dependemos da norma.",
      "Correta. É a exceção: precisar, no sentido de necessitar, rege de; deve-se escrever o assunto de que precisamos, conservando a preposição na oração relativa."
    ],
    "notaEditorial": "Revisão individualizada de ortografia, regência, crase, relações oracionais, coesão e redação oficial; gabarito, fundamento e demais campos preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT096_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut096(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-096 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-096 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments],...(Object.hasOwn(r,'explanation')?{explanation:r.explanation}:{})};});if(seen.size!==patches.size)throw Error('AUT-096 contém IDs órfãos');return result;}
