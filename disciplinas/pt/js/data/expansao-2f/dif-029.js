/** Fase 2F — DIF-029. 7 autorais difíceis. */
export const DIF_029_QUESTIONS = [
  {
    "id": "Q-RED-03-002-2F-01",
    "moduleId": "RED-03",
    "subtopicId": "RED-03-002",
    "topic": "Comunicação eletrônica, registro e rastreabilidade",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Texto-base original — Uma unidade fictícia envia por e-mail institucional parecer em PDF. O assunto é «Parecer sobre vistoria 18/2026» e o texto identifica anexo e responsável. A norma interna exige registrar no processo destinatário, data, versão e comprovante de envio; para assinatura, exige mecanismo eletrônico autorizado. O servidor diz que assunto claro e mensagem enviada já provam autenticidade absoluta e dispensam registro. Qual análise?",
    "options": [
      "O assunto específico prova assinatura válida e torna dispensável registrar a versão anexada.",
      "Assunto claro facilita identificação; registro de conteúdo, destinatário e versão sustenta rastreabilidade; autenticidade depende do mecanismo e dos requisitos aplicáveis, não apenas do envio.",
      "O PDF anexado comprova autenticidade absoluta independentemente de assinatura e norma interna.",
      "Registrar apenas a hora do envio basta, mesmo sem preservar destinatário e conteúdo.",
      "Todo e-mail deve ser descartado após leitura, pois comunicação eletrônica nunca pode ter valor documental."
    ],
    "answer": 1,
    "explanation": "MRPR, itens 6.4.1 a 6.4.3, distingue comunicação eletrônica e valor documental. A Lei 14.063/2020 disciplina assinaturas eletrônicas em interações com entes públicos conforme o âmbito e requisitos. A norma interna do caso exige registro específico, não presumido pela mera transmissão.\n\nAplicação ao caso: O e-mail tem função comunicativa e documental, mas a comprovação de tramitação e a autenticidade são dimensões distintas que requerem controles adequados.",
    "concept": "Rastreabilidade exige registro adequado de origem, data, destinatário e conteúdo, sem confundir transmissão eletrônica com prova absoluta de autenticidade.",
    "trap": "Confundir transmissão, confirmação de leitura, rastreabilidade e autenticidade.",
    "examTip": "Na resolução, confira o critério decisivo: O e-mail tem função comunicativa e documental, mas a comprovação de tramitação e a autenticidade são dimensões distintas que requerem controles adequados.",
    "newExample": "Registro inclui versão enviada, destinatário, data e evento de expedição.",
    "challenge": "Se houver confirmação de leitura, isso substitui automaticamente assinatura exigida? Solução: Não; são evidências de naturezas distintas.",
    "optionComments": [
      "Incorreta. Um campo descritivo facilita busca, mas não autentica signatário nem identifica inequivocamente a versão arquivada no processo.",
      "Correta. O e-mail tem função comunicativa e documental, mas a comprovação de tramitação e a autenticidade são dimensões distintas que requerem controles adequados.",
      "Incorreta. Formato PDF não garante autoria ou integridade por si só; é necessário observar os requisitos de assinatura e registro aplicáveis.",
      "Incorreta. A hora isolada não permite reconstruir a comunicação, identificar quem recebeu ou verificar qual documento foi efetivamente transmitido.",
      "Incorreta. E-mail pode constituir documento oficial; sua guarda e valor dependem dos procedimentos e requisitos pertinentes, não de descarte automático."
    ],
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RED-03-003-2F-02",
    "moduleId": "RED-03",
    "subtopicId": "RED-03-003",
    "topic": "Convites, solicitações e respostas institucionais",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Texto-base original — Uma direção fictícia convida coordenadores para reunião em 19 de dezembro, às 10h, sala 4, para revisar inventário. Participação é facultativa; confirmação deve ser enviada à secretaria até dia 17. Quem não puder ir pode enviar sugestões escritas pelo mesmo canal. Qual convite preserva finalidade, condições e alternativa?",
    "options": [
      "Assunto: Convocação urgente. Comparecimento obrigatório em 19 de dezembro, sem possibilidade de sugestões escritas.",
      "Assunto: Reunião. Favor comparecer oportunamente; informações serão divulgadas depois.",
      "Assunto: Reunião de revisão do inventário. Senhores Coordenadores, convidamos para reunião em 19 de dezembro, às 10h, na sala 4. A participação é facultativa. Confirmem presença até dia 17 à secretaria; se não puderem comparecer, enviem sugestões pelo mesmo canal. Atenciosamente,",
      "Assunto: Revisão de inventário. Enviem confirmação até dia 19, às 10h, e sugestões apenas presencialmente.",
      "Assunto: Reunião de revisão. Em 17 de dezembro, às 10h, haverá encontro na sala 4; confirmem até dia 19."
    ],
    "answer": 2,
    "explanation": "MRPR, itens 3 e 6.4.3: mensagem oficial deve ter assunto específico, linguagem adequada e providência compreensível. Em convite, diferenciam-se obrigatoriedade, prazo de resposta, dados do evento e alternativa. Não se inventa obrigação.\n\nAplicação ao caso: O convite distingue participação e confirmação, explicita tema, data, horário, local, prazo e alternativa sem converter convite em convocação obrigatória.",
    "concept": "Solicitações, convites e respostas institucionais devem explicitar finalidade, público, providência, tempo e canal de contato.",
    "trap": "Transformar convite em convocação ou confundir data de confirmação com data do evento.",
    "examTip": "Na resolução, confira o critério decisivo: O convite distingue participação e confirmação, explicita tema, data, horário, local, prazo e alternativa sem converter convite em convocação obrigatória.",
    "newExample": "Reunião facultativa em 20 de dezembro; confirmação até dia 18.",
    "challenge": "Se participação passar a ser obrigatória por decisão competente, cabe atualizar o texto? Solução: Sim; a modalidade deve refletir a decisão confirmada.",
    "optionComments": [
      "Incorreta. A redação altera a natureza facultativa do convite e elimina alternativa expressamente oferecida, além de omitir horário e local.",
      "Incorreta. O assunto vago e a ausência de data, horário, local e prazo de confirmação tornam o convite insuficiente para o destinatário agir.",
      "Correta. O convite distingue participação e confirmação, explicita tema, data, horário, local, prazo e alternativa sem converter convite em convocação obrigatória.",
      "Incorreta. O prazo de confirmação foi deslocado do dia 17 para o dia 19 e o canal alternativo escrito foi suprimido.",
      "Incorreta. A data do evento e a de confirmação foram invertidas, comprometendo a organização da participação e a finalidade da mensagem."
    ],
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RED-03-004-2F-03",
    "moduleId": "RED-03",
    "subtopicId": "RED-03-004",
    "topic": "Publicidade, destinatário e dados pessoais no texto",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Texto-base original — Uma comissão fictícia publicará resultado de seleção. A norma do certame exige divulgação de número de inscrição e situação do candidato, sem nomes nem CPF. A planilha interna contém CPF, endereço e telefone, necessários apenas à conferência pela equipe autorizada. Qual condição justifica manter transparência sem publicar a planilha integral?",
    "options": [
      "Publicar todos os dados porque publicidade administrativa sempre prevalece sobre qualquer proteção pessoal.",
      "Suprimir todo resultado porque qualquer número de inscrição é sempre informação impossível de publicar.",
      "Publicar endereço e telefone, mas ocultar situação e número de inscrição para preservar anonimato.",
      "Publicar versão com número de inscrição e situação, mantendo os dados adicionais sob acesso autorizado e observando a finalidade de cada tratamento.",
      "Enviar a planilha completa a qualquer solicitante sem examinar finalidade, pois o arquivo já existe internamente."
    ],
    "answer": 3,
    "explanation": "LGPD, arts. 6º, III, 23 e 46, e LAI, art. 31: publicidade e proteção de dados devem ser compatibilizadas com finalidade, necessidade e segurança. A norma fictícia delimita os campos públicos; os demais permanecem restritos aos autorizados, sem negar o resultado previsto.\n\nAplicação ao caso: A transparência é satisfeita pelos campos previstos; os dados adicionais não são necessários à divulgação e permanecem no ambiente interno protegido.",
    "concept": "Publicidade do ato e proteção de dados exigem comunicação transparente com exposição proporcional de informações pessoais.",
    "trap": "Confundir transparência com publicação integral de toda base interna.",
    "examTip": "Na resolução, confira o critério decisivo: A transparência é satisfeita pelos campos previstos; os dados adicionais não são necessários à divulgação e permanecem no ambiente interno protegido.",
    "newExample": "Divulgar o identificador exigido e a classificação; proteger dados de contato não necessários.",
    "challenge": "Se norma válida exigir outro campo pessoal para finalidade pública, a análise pode mudar? Solução: Sim; deve-se avaliar a base legal, necessidade e alcance da divulgação.",
    "optionComments": [
      "Incorreta. Publicidade deve ser conciliada com proteção da intimidade e necessidade do tratamento; divulgação integral não decorre automaticamente do caráter público do ato.",
      "Incorreta. O caso estabelece divulgação desses campos; a proteção exige avaliação de finalidade e necessidade, não proibição indistinta de toda informação.",
      "Incorreta. A versão divulga dados pessoais desnecessários e remove justamente as informações que permitem consultar o resultado conforme a norma do certame.",
      "Correta. A transparência é satisfeita pelos campos previstos; os dados adicionais não são necessários à divulgação e permanecem no ambiente interno protegido.",
      "Incorreta. Existência de registro interno não implica autorização de divulgação indiscriminada; o acesso deve considerar requisitos legais e informações pessoais."
    ],
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RED-03-005-2F-04",
    "moduleId": "RED-03",
    "subtopicId": "RED-03-005",
    "topic": "Revisão de tom, concisão e organização de mensagens",
    "type": "afirmacoes",
    "difficulty": "dificil",
    "stem": "Texto-base original — Minuta de e-mail institucional: «URGENTE!!! Vc precisa mandar o formulário. Segue tudo. Abs.» O setor confirma formulário de atualização cadastral até 20 de dezembro, anexo único com instruções, sem urgência excepcional. Julgue as ações de revisão conforme o MRPR.\nI. Trocar o assunto genérico por Atualização cadastral – prazo de 20 de dezembro facilita identificação.\nII. Manter caixa alta e múltiplas exclamações é exigido para qualquer prazo administrativo.\nIII. Explicar o conteúdo do anexo e indicar como encaminhar o formulário melhora a utilidade da mensagem.\nIV. Substituir Vc e Abs por linguagem formal e fecho Atenciosamente, adequa o registro.\nAssinale a alternativa que contém todas e somente as proposições corretas.",
    "options": [
      "I, III, IV, apenas.",
      "III, IV, apenas.",
      "I, IV, apenas.",
      "I, II, IV, apenas.",
      "III, apenas."
    ],
    "answer": 0,
    "explanation": "MRPR, itens 6.4.3 a 6.4.5: e-mail profissional exige assunto, clareza, revisão e tratamento adequado. Concisão não significa texto telegráfico; anexos devem ser descritos e o pedido deve indicar prazo e canal quando necessários.\n\nAplicação ao caso: I (V): O assunto específico indica providência e prazo, favorecendo compreensão e posterior localização da mensagem na caixa institucional. II (F): O manual desaconselha destaque agressivo em caixa alta e manifestações emocionais; a data objetiva informa a urgência real sem dramatização. III (V): A descrição do arquivo permite ao destinatário identificar sua função; a orientação de envio explicita a providência esperada. IV (V): Abreviações próprias de conversas informais e fechos coloquiais não correspondem à mensagem oficial profissional descrita no manual.",
    "concept": "Revisar e-mail institucional requer tom respeitoso, concisão informativa, assunto específico e organização do pedido.",
    "trap": "Confundir rapidez do meio com informalidade da mensagem.",
    "examTip": "Na resolução, confira o critério decisivo: I (V): O assunto específico indica providência e prazo, favorecendo compreensão e posterior localização da mensagem na caixa institucional. II (F): O manual desaconselha destaque agressivo em caixa alta e manifestações emocionais; a data objetiva informa a urgência real sem dramatização. III (V): A descrição do arquivo permite ao destinatário identificar sua função; a orientação de envio explicita a providência esperada. IV (V): Abreviações próprias de conversas informais e fechos coloquiais não correspondem à mensagem oficial profissional descrita no manual.",
    "newExample": "Assunto: Envio de formulário até 20 de dezembro. Anexo: instruções de preenchimento.",
    "challenge": "Se a urgência for real, é preciso usar exclamações repetidas? Solução: Não; basta explicitar prazo, motivo e ação requerida.",
    "optionComments": [
      "Correta. I (V): O assunto específico indica providência e prazo, favorecendo compreensão e posterior localização da mensagem na caixa institucional. II (F): O manual desaconselha destaque agressivo em caixa alta e manifestações emocionais; a data objetiva informa a urgência real sem dramatização. III (V): A descrição do arquivo permite ao destinatário identificar sua função; a orientação de envio explicita a providência esperada. IV (V): Abreviações próprias de conversas informais e fechos coloquiais não correspondem à mensagem oficial profissional descrita no manual.",
      "Incorreta. I deve ser considerada verdadeira: O assunto específico indica providência e prazo, favorecendo compreensão e posterior localização da mensagem na caixa institucional.",
      "Incorreta. III deve ser considerada verdadeira: A descrição do arquivo permite ao destinatário identificar sua função; a orientação de envio explicita a providência esperada.",
      "Incorreta. II deve ser considerada falsa: O manual desaconselha destaque agressivo em caixa alta e manifestações emocionais; a data objetiva informa a urgência real sem dramatização. III deve ser considerada verdadeira: A descrição do arquivo permite ao destinatário identificar sua função; a orientação de envio explicita a providência esperada.",
      "Incorreta. I deve ser considerada verdadeira: O assunto específico indica providência e prazo, favorecendo compreensão e posterior localização da mensagem na caixa institucional. IV deve ser considerada verdadeira: Abreviações próprias de conversas informais e fechos coloquiais não correspondem à mensagem oficial profissional descrita no manual."
    ],
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RED-03-006-2F-05",
    "moduleId": "RED-03",
    "subtopicId": "RED-03-006",
    "topic": "Reescrita com clareza e impessoalidade",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Texto-base original — Uma mensagem fictícia informa: «Estou muito decepcionado com vocês. Por minha generosidade, deixarei enviar as fichas depois. Mandem logo». A decisão formal da chefia é prorrogar exclusivamente a entrega das fichas de 16 para 19 de dezembro, sem alterar demais prazos. Qual reescrita conserva efeito e impessoalidade?",
    "options": [
      "Em consideração pessoal aos destinatários, fica prorrogado todo o calendário até 19 de dezembro.",
      "A entrega das fichas foi dispensada até nova ordem, pois houve atraso.",
      "A entrega das fichas poderá ser feita em qualquer dia de dezembro, conforme conveniência dos usuários.",
      "A chefia lamenta a falta de compromisso e exige entrega em 16 de dezembro.",
      "A chefia prorrogou o prazo de entrega das fichas de 16 para 19 de dezembro. Os demais prazos permanecem inalterados."
    ],
    "answer": 4,
    "explanation": "MRPR, itens 3.1, 3.3 e 3.5: reescrever envolve preservar o efeito administrativo da decisão e retirar manifestações pessoais irrelevantes. Deve-se indicar exatamente a providência, o prazo e as condições que não foram alteradas.\n\nAplicação ao caso: O texto comunica a decisão institucional, delimita a providência e o novo prazo, sem julgamento pessoal nem ampliação da prorrogação.",
    "concept": "Reescrever mensagens oficiais requer preservar fatos e efeitos jurídicos enquanto se aprimoram clareza, precisão e impessoalidade.",
    "trap": "Simplificar uma decisão alterando sua extensão ou modalidade.",
    "examTip": "Na resolução, confira o critério decisivo: O texto comunica a decisão institucional, delimita a providência e o novo prazo, sem julgamento pessoal nem ampliação da prorrogação.",
    "newExample": "O prazo de recurso passa de 10 para 12 de dezembro; os demais permanecem.",
    "challenge": "Se a chefia prorrogar também os recursos, pode incluir essa alteração? Solução: Sim, depois de confirmada a nova decisão.",
    "optionComments": [
      "Incorreta. O tom pessoal persiste e a ampliação para todo o calendário altera a decisão, que abrange somente a entrega de fichas.",
      "Incorreta. A versão transforma prorrogação em dispensa e inventa situação de prazo indefinido e motivo não fornecido no caso.",
      "Incorreta. A redação elimina o limite de 19 de dezembro e torna a decisão mais ampla que a prorrogação efetivamente autorizada.",
      "Incorreta. Mantém avaliação subjetiva dos destinatários e conserva prazo anterior, contradizendo a decisão formal de prorrogação.",
      "Correta. O texto comunica a decisão institucional, delimita a providência e o novo prazo, sem julgamento pessoal nem ampliação da prorrogação."
    ],
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RED-03-007-2F-06",
    "moduleId": "RED-03",
    "subtopicId": "RED-03-007",
    "topic": "Casos integradores de protocolo, ofício e e-mail",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Texto-base original — Uma norma interna fictícia exige que solicitação formal de transferência de equipamento seja feita por ofício assinado, juntado ao processo, e que o e-mail sirva para encaminhar cópia e solicitar confirmação de recebimento. O equipamento é o leitor L-17; o processo é 84/2026. Qual sequência preserva gênero, registro e comunicação?",
    "options": [
      "Enviar e-mail informal com o código do leitor, apagar a mensagem após resposta e dispensar o ofício.",
      "Criar ofício assinado sem referência ao processo e encaminhar anexo vazio com assunto Transferência.",
      "Expedir ofício assinado identificando leitor L-17 e processo 84/2026; juntá-lo ao processo; enviar cópia por e-mail com assunto específico e descrição do anexo, solicitando confirmação e registrando a tramitação.",
      "Registrar apenas confirmação de leitura do e-mail, sem juntada do ofício, pois leitura substitui protocolo.",
      "Enviar ofício referente a outro leitor e alterar o número do processo para facilitar a localização."
    ],
    "answer": 2,
    "explanation": "MRPR, itens 5 e 6.4, e procedimento interno explicitado: primeiro se escolhe e registra o expediente formal exigido; depois se utiliza o e-mail como canal de encaminhamento, com assunto, anexo e confirmação. O caso não estabelece obrigação universal de usar ofício para toda comunicação.\n\nAplicação ao caso: A primeira etapa cumpre o instrumento formal e o registro; a segunda comunica o documento com identificação clara e permite acompanhar o recebimento.",
    "concept": "Casos integradores exigem selecionar o gênero apropriado, conferir registros, redigir com clareza e acompanhar a tramitação.",
    "trap": "Confundir canal de envio com gênero exigido ou confirmação com juntada processual.",
    "examTip": "Na resolução, confira o critério decisivo: A primeira etapa cumpre o instrumento formal e o registro; a segunda comunica o documento com identificação clara e permite acompanhar o recebimento.",
    "newExample": "Ofício assinado no processo 12/2026; e-mail de encaminhamento com identificação da cópia.",
    "challenge": "Se a norma interna permitir envio direto por e-mail com assinatura válida, o procedimento poderá mudar? Solução: Sim; deve seguir o requisito aplicável.",
    "optionComments": [
      "Incorreta. A norma interna exige ofício assinado e registro no processo; o e-mail não substitui o instrumento formal nessa hipótese.",
      "Incorreta. A assinatura não corrige ausência de vínculo processual e conteúdo; o e-mail não permite localizar a cópia do documento solicitado.",
      "Correta. A primeira etapa cumpre o instrumento formal e o registro; a segunda comunica o documento com identificação clara e permite acompanhar o recebimento.",
      "Incorreta. Confirmação de leitura é evidência de comunicação, não cumprimento automático da exigência de juntada do expediente assinado ao processo.",
      "Incorreta. A troca de identificadores modifica objeto e vínculo processual, comprometendo a fidelidade, mesmo que a forma documental esteja correta."
    ],
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  },
  {
    "id": "Q-RED-03-001-2F-07",
    "moduleId": "RED-03",
    "subtopicId": "RED-03-001",
    "topic": "E-mail institucional: assunto, texto e anexos",
    "type": "classica",
    "difficulty": "dificil",
    "stem": "Texto-base original — Uma unidade fictícia enviará aos gestores autorizados relatório individualizado de atendimento, necessário a suas atribuições, e aos cidadãos um resumo público com totais agregados. O arquivo individualizado contém nomes e telefones que não são necessários ao resumo. Qual estratégia de e-mail atende simultaneamente ao assunto, aos anexos e à proteção de dados?",
    "options": [
      "Enviar o relatório individualizado a todos em cópia oculta, pois ocultar endereços protege todo o conteúdo do anexo.",
      "Enviar mensagens separadas, com assunto e descrição de anexos adequados a cada público; compartilhar o relatório individualizado apenas por canal e acesso autorizados; enviar ao público o resumo agregado.",
      "Enviar o mesmo relatório completo a todos com assunto genérico para evitar exposição no título.",
      "Enviar aos gestores somente totais e publicar os telefones no resumo para permitir contato direto.",
      "Não enviar qualquer informação a ninguém porque todo documento de atendimento contém dados pessoais."
    ],
    "answer": 1,
    "explanation": "MRPR, itens 6.4.3 e 6.4.4, LGPD, arts. 6º, 23 e 46, e LAI, art. 31: conferir destinatários, anexos, finalidade e permissões antes de enviar. O princípio da necessidade limita dados ao que é pertinente para cada público. Cópia oculta não anonimiza arquivo.\n\nAplicação ao caso: A separação garante que cada destinatário receba apenas o conteúdo necessário à finalidade, com identificação clara e proteção dos dados pessoais.",
    "concept": "O e-mail institucional requer assunto específico, linguagem adequada, identificação do emissor e anexos pertinentes.",
    "trap": "Confundir proteção dos endereços do e-mail com proteção dos dados no anexo.",
    "examTip": "Na resolução, confira o critério decisivo: A separação garante que cada destinatário receba apenas o conteúdo necessário à finalidade, com identificação clara e proteção dos dados pessoais.",
    "newExample": "Enviar quadro agregado ao público; relatório nominal apenas à equipe autorizada.",
    "challenge": "Se o relatório agregado permitir identificar uma pessoa por combinação de dados, basta chamá-lo de anônimo? Solução: Não; deve-se avaliar risco de identificação e ajustar a divulgação.",
    "optionComments": [
      "Incorreta. Cópia oculta protege a visualização de endereços entre destinatários, mas não impede que cada receptor acesse os dados pessoais anexados.",
      "Correta. A separação garante que cada destinatário receba apenas o conteúdo necessário à finalidade, com identificação clara e proteção dos dados pessoais.",
      "Incorreta. Assunto genérico não restringe o acesso ao arquivo e dificulta a localização; os dados adicionais continuam expostos ao público indevidamente.",
      "Incorreta. A versão não atende à finalidade funcional confirmada dos gestores e divulga dados de contato desnecessários aos cidadãos.",
      "Incorreta. A proteção não impede comunicação legítima e proporcional; gestores autorizados e público podem receber conteúdos distintos conforme finalidade e necessidade."
    ],
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA"
  }
];
