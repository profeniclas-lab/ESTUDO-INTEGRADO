/** Fase 2F — DIF-001. Sete autorais difíceis aprovadas em revisão editorial interna. */
export const DIF_001_QUESTIONS = [
  {
    "id": "Q-ADM-07-001-2F-01",
    "moduleId": "ADM-07",
    "subtopicId": "ADM-07-001",
    "difficulty": "dificil",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "type": "classica",
    "topic": "Gestão de pessoas e seus processos",
    "stem": "Uma central de atendimento de um instituto federal pretende reduzir devoluções de processos sem aumentar a jornada. No primeiro trimestre, 90% dos processos foram aceitos na primeira análise; no segundo, 70%. Nesse intervalo, a proporção de processos que exigem conferência documental especializada passou de 20% para 65%, e o número de servidores permaneceu constante. Qual proposta integra a gestão de pessoas à meta institucional sem atribuir prematuramente a queda à equipe?",
    "options": [
      "Definir metas individuais pelo índice global de aceite e vincular a capacitação à posição de cada servidor nesse ranking.",
      "Aumentar a meta de processos analisados por hora e avaliar o êxito da política de pessoas pelo volume de registros concluídos.",
      "Comparar devoluções por tipo e complexidade, mapear competências e condições de execução e pactuar metas de qualidade com acompanhamento.",
      "Redefinir a lotação pelo número de processos recebidos por setor e usar a redução do estoque como indicador suficiente de qualidade.",
      "Manter os critérios de avaliação anteriores, medir a adesão às orientações e considerar a frequência de participação como medida de capacidade instalada."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta. O índice global combina processos de complexidades diferentes. Transformá-lo em ranking individual antes de examinar a distribuição das tarefas pode confundir dificuldade da demanda com desempenho e direcionar capacitação para servidores que não apresentam lacuna de competência.",
      "Incorreta. Processos analisados por hora medem volume, não qualidade da conferência. Pressionar por produtividade sem verificar a composição da demanda pode elevar devoluções, contrariando a meta de aceitação na primeira análise.",
      "Correta. Separar os processos por complexidade permite comparar desempenho em condições mais semelhantes. Mapear competências e recursos orienta intervenções coerentes com a meta de qualidade, sem atribuir toda a variação observada às pessoas.",
      "Incorreta. Redistribuir servidores pode ser útil se o diagnóstico revelar desequilíbrio de carga, mas volume recebido não expressa necessariamente esforço exigido. Reduzir estoque também não demonstra que os processos passaram a ser analisados corretamente.",
      "Incorreta. A adesão às orientações informa participação em uma atividade, mas não comprova capacidade de executar a conferência especializada. Manter critérios sem considerar a mudança da demanda pode produzir avaliações pouco comparáveis."
    ],
    "explanation": "A queda de 90% para 70% corresponde a vinte pontos percentuais no índice agregado. Entretanto, o aumento da proporção de processos especializados modifica a composição da demanda; não há dados suficientes para afirmar piora do desempenho individual. A gestão estratégica de pessoas deve traduzir a meta institucional em competências necessárias, examinar condições e carga de trabalho, escolher intervenções e acompanhar indicadores de qualidade por tipo de processo. Essa combinação permite distinguir problemas de capacidade, recursos e desenho do trabalho. A comparação estratificada melhora o diagnóstico, mas não prova por si só causalidade.",
    "concept": "Gestão estratégica de pessoas integra planejamento da força de trabalho, desenvolvimento, condições de execução e avaliação de desempenho aos objetivos organizacionais. Indicadores de volume, qualidade e capacidade medem dimensões distintas; a interpretação requer considerar o contexto de produção.",
    "trap": "O índice agregado piorou ao mesmo tempo que a complexidade aumentou. A armadilha é tomar a coincidência como prova de incompetência e escolher indicadores de atividade que não medem a meta.",
    "examTip": "Em casos de gestão estratégica, localize a finalidade institucional, diferencie indicador de resultado de indicador de atividade e identifique evidências necessárias antes de atribuir causas às pessoas.",
    "newExample": "Uma biblioteca registra aumento de solicitações não concluídas porque passou a atender pedidos de obras raras. Deve comparar pedidos comuns e especiais, verificar competências de pesquisa e disponibilidade do acervo antes de redefinir metas ou capacitação.",
    "challenge": "Se dois setores têm o mesmo índice global de devoluções, é possível concluir que possuem igual desempenho? Solução: não. A composição, dificuldade e condições de processamento podem diferir; compare categorias equivalentes e complemente com evidências de qualidade."
  },
  {
    "id": "Q-ADM-07-002-2F-02",
    "moduleId": "ADM-07",
    "subtopicId": "ADM-07-002",
    "difficulty": "dificil",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "type": "classica",
    "topic": "Recrutamento, seleção e integração",
    "stem": "Para uma movimentação interna regular de servidores já investidos, uma biblioteca pública divulgou critérios de seleção: notas de 1 a 5 em análise documental (peso 2), atendimento (peso 3) e registro de ocorrências (peso 1); exige-se nota mínima 3 em atendimento. A comissão aplicou as mesmas tarefas e critérios a todos. Ana obteve (5, 2, 5), Bruno (4, 4, 3) e Carla (3, 5, 3). Qual encaminhamento respeita o processo seletivo e distingue seleção de integração?",
    "options": [
      "Selecionar Carla pela maior pontuação ponderada entre os habilitados e planejar sua integração com orientação sobre rotinas e acompanhamento inicial.",
      "Selecionar Bruno por apresentar notas equilibradas e iniciar a integração pela definição de novos pesos compatíveis com seu perfil.",
      "Selecionar Ana pelo domínio documental e compensar a nota insuficiente em atendimento com orientação durante a integração.",
      "Selecionar Carla pela maior nota em atendimento e considerar a aprovação na seleção evidência suficiente de adaptação às rotinas locais.",
      "Selecionar Bruno pela maior nota documental entre os habilitados e utilizar a entrevista de integração para confirmar a ordem classificatória."
    ],
    "answer": 0,
    "optionComments": [
      "Correta. Ana não cumpre o requisito mínimo de atendimento. Entre os habilitados, Bruno obtém 23 pontos e Carla, 24. A integração de Carla deve apoiar a adaptação ao trabalho, sem substituir critérios de seleção ou dispensar acompanhamento.",
      "Incorreta. Bruno atende ao requisito e tem perfil equilibrado, mas esse não é o critério classificatório divulgado. Sua pontuação é inferior à de Carla; redefinir pesos depois dos resultados altera a regra de comparação e não constitui integração.",
      "Incorreta. Ana tem bom domínio documental, porém sua nota de atendimento é dois, abaixo do mínimo três. A integração pode desenvolver competências após a seleção, mas não deve apagar requisito eliminatório previamente estabelecido.",
      "Incorreta. A maior nota de Carla em atendimento coincide com a maior pontuação ponderada neste caso, mas a regra exige o cálculo conjunto. Aprovação na seleção indica adequação aos critérios avaliados, não adaptação assegurada às rotinas específicas.",
      "Incorreta. Bruno supera Carla em análise documental, mas esse componente não determina isoladamente a classificação. Uma entrevista destinada à integração pode esclarecer necessidades de apoio, não funcionar como etapa classificatória criada após o resultado."
    ],
    "explanation": "Primeiro se aplica o requisito eliminatório: Ana, com dois em atendimento, está inabilitada, ainda que possua 21 pontos ponderados. Para Bruno, 2×4+3×4+1×3=23; para Carla, 2×3+3×5+1×3=24. Carla lidera entre os habilitados. O recrutamento atrai interessados, a seleção compara evidências com requisitos e critérios, e a integração apoia o exercício das atribuições após a escolha. Critérios prévios e tarefas comparáveis favorecem consistência, mas não garantem ausência de viés. O cenário descreve movimentação interna de servidores já investidos, não ingresso em cargo efetivo.",
    "concept": "Seleção por competências utiliza evidências pertinentes ao trabalho e regras previamente estabelecidas, distinguindo requisitos eliminatórios de fatores classificatórios. Integração é processo de adaptação e socialização profissional, com orientação e suporte após a escolha.",
    "trap": "Escolher uma nota isolada, ignorar requisito eliminatório ou usar integração para alterar a classificação. Mesmo uma alternativa que indica a pessoa correta pode apresentar justificativa inadequada.",
    "examTip": "Separe primeiro as condições de habilitação, depois a classificação; por último, identifique o papel do recrutamento, da seleção e da integração. Não confunda um resultado coincidente com o uso da regra correta.",
    "newExample": "Em seleção interna para arquivo, um requisito mínimo é identificar corretamente documentos sigilosos. Um servidor com alta velocidade de digitação que falha nessa tarefa não deve superar o requisito pela soma das demais notas; o apoio posterior destina-se aos selecionados.",
    "challenge": "Se Carla obtivesse nota dois em atendimento e mantivesse as demais notas, quem seria habilitado entre os três? Solução: somente Bruno, pois Ana e Carla não atingiriam o mínimo exigido."
  },
  {
    "id": "Q-ADM-07-003-2F-03",
    "moduleId": "ADM-07",
    "subtopicId": "ADM-07-003",
    "difficulty": "dificil",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "type": "classica",
    "topic": "Treinamento, desenvolvimento e aprendizagem",
    "stem": "Duas equipes de um almoxarifado participaram de uma capacitação para conferir recebimentos por amostragem. Ambas acertaram 90% das situações simuladas e avaliaram bem o curso. Na equipe X, a conferência passou a ser usada em 80% dos recebimentos elegíveis; na Y, em 35%. Na Y, a validação pelo responsável só ocorre duas vezes por semana, e as entregas urgentes costumam seguir a rotina antiga. Qual decisão permite examinar a transferência da aprendizagem com maior rigor?",
    "options": [
      "Aplicar novo questionário de satisfação na equipe Y e comparar a avaliação dos instrutores com a proporção de recebimentos conferidos.",
      "Repetir o curso para a equipe Y e medir a aprendizagem pelo número de conferências realizadas no mês seguinte, sem separar os recebimentos elegíveis.",
      "Classificar a equipe Y como menos competente com base na frequência de uso e concentrar o acompanhamento nos servidores com menor produção.",
      "Reorganizar o acesso à validação e observar a aplicação do procedimento nos recebimentos elegíveis, comparando os resultados antes e depois e registrando outras mudanças.",
      "Adotar o resultado global do almoxarifado como indicador de aprendizagem, atribuindo a diferença entre equipes à eficácia do programa."
    ],
    "answer": 3,
    "optionComments": [
      "Incorreta. Satisfação com o curso corresponde à reação dos participantes, não à aplicação no posto de trabalho. Repetir essa medida não esclarece se a frequência de validação restringe a adoção do procedimento.",
      "Incorreta. Repetir a capacitação pode ser pertinente se houver lacuna de aprendizagem, mas as duas equipes tiveram resultados simulados iguais. O número bruto de conferências também depende do volume de recebimentos elegíveis, prejudicando a comparação.",
      "Incorreta. A frequência observada de uso é influenciada por condições reais de execução, inclusive disponibilidade de validação. Classificar a equipe Y como menos competente sem investigar essas condições confunde desempenho contextualizado com domínio da tarefa.",
      "Correta. Ajustar a condição que pode limitar a aplicação e acompanhar a proporção de recebimentos elegíveis conferidos permite examinar a transferência em situações reais. Registrar outras mudanças evita interpretar automaticamente a comparação antes-depois como demonstração causal.",
      "Incorreta. O resultado global pode refletir efeitos do treinamento, recursos, demanda e organização do trabalho. Ele não substitui a medida de aprendizagem nem permite atribuir a diferença entre as equipes exclusivamente à capacitação."
    ],
    "explanation": "A avaliação de reação verifica percepções sobre a ação educativa; a aprendizagem verifica aquisição de conhecimentos e habilidades; a transferência ou mudança de comportamento verifica sua aplicação no trabalho; resultados organizacionais examinam efeitos mais amplos. O teste simulado fornece evidência de aprendizagem, enquanto 80% e 35% refletem aplicação em recebimentos elegíveis. A disponibilidade de validação constitui uma hipótese de barreira organizacional. Ajustar essa condição e observar a aplicação antes e depois, considerando variações de demanda e outros fatores, produz evidência mais útil que repetir o curso ou comparar satisfação. A diferença observada não prova causalidade.",
    "concept": "Treinamento desenvolve capacidades para atividades atuais; desenvolvimento prepara capacidades mais amplas. A avaliação da transferência examina o uso de conhecimentos e habilidades no ambiente real, cuja possibilidade depende de oportunidade, suporte e organização do trabalho.",
    "trap": "Confundir teste em ambiente simulado, satisfação, aplicação real e resultado institucional. O mesmo desempenho no teste não garante a mesma transferência.",
    "examTip": "Nas questões sobre avaliação de treinamento, pergunte o que cada indicador mede: reação, aprendizagem, comportamento ou resultado. Verifique ainda se o ambiente permite utilizar a competência adquirida.",
    "newExample": "Servidores aprendem a conduzir reuniões breves de passagem de turno, mas as escalas não se sobrepõem. Ajustar o período de passagem e observar quantas informações essenciais são efetivamente transmitidas testa aplicação no trabalho melhor que avaliar a satisfação com a oficina.",
    "challenge": "Um teste após o curso indica melhora, mas a prática não mudou. Qual nível foi evidenciado e qual precisa de investigação? Solução: há evidência de aprendizagem; a transferência para o trabalho precisa ser examinada juntamente com condições de aplicação."
  },
  {
    "id": "Q-ADM-07-004-2F-04",
    "moduleId": "ADM-07",
    "subtopicId": "ADM-07-004",
    "difficulty": "dificil",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "type": "afirmacoes",
    "topic": "Avaliação de desempenho e competências",
    "stem": "Uma unidade de protocolo utilizará avaliações por chefia, pares e autoavaliação para orientar desenvolvimento profissional. A chefia acompanha prazos, os pares observam a cooperação nos processos e cada servidor registra dificuldades e evidências de entregas. Analise as proposições. I. Os critérios devem ser previamente explicitados e as oportunidades de demonstrar os comportamentos consideradas na interpretação. II. A média aritmética das notas de todas as fontes dispensa investigar divergências de percepção, pois as avaliações se compensam. III. As fontes podem fornecer evidências complementares; diferenças justificam examinar situações observadas e critérios utilizados. IV. A devolutiva deve relacionar evidências a ações de desenvolvimento, sem converter automaticamente um resultado baixo em diagnóstico de falta de conhecimento. Está correto o que se afirma em:",
    "options": [
      "I e II, apenas.",
      "I, III e IV, apenas.",
      "II e III, apenas.",
      "I, II e IV, apenas.",
      "III e IV, apenas."
    ],
    "answer": 1,
    "optionComments": [
      "Incorreta. I é válida porque critérios e oportunidades de observação condicionam a interpretação. II erra ao presumir que médias anulam vieses; III e IV também são válidas, pois confrontam evidências e orientam desenvolvimento.",
      "Correta. I estabelece critérios e contexto, III aproveita evidências de diferentes fontes sem presumir uniformidade e IV relaciona avaliação ao desenvolvimento. II é falsa: agregar notas não resolve automaticamente divergências nem erros sistemáticos.",
      "Incorreta. III reconhece corretamente a complementaridade das fontes, mas II atribui à média uma capacidade que ela não possui. A combinação ainda omite I, sobre critérios, e IV, sobre uso diagnóstico e formativo da devolutiva.",
      "Incorreta. I e IV são adequadas ao propósito de desenvolvimento. Entretanto, II dispensa a análise necessária das divergências, enquanto III, que explicita a complementaridade das fontes e a necessidade de examiná-las, foi excluída.",
      "Incorreta. III e IV são verdadeiras, mas a combinação é incompleta. I também é necessária, porque critérios transparentes e oportunidades de manifestação dos comportamentos ajudam a interpretar o significado das avaliações."
    ],
    "explanation": "A proposição I é verdadeira: critérios prévios e oportunidades de observar comportamentos sustentam comparações interpretáveis. II é falsa: uma média pode combinar percepções diferentes, mas não elimina vieses comuns ou diferenças de acesso às evidências. III é verdadeira, pois as fontes observam aspectos distintos e discrepâncias devem motivar análise do contexto, não descarte automático. IV é verdadeira: feedback específico relaciona evidências a possíveis intervenções; baixo resultado pode decorrer de competência, condições ou processo. Portanto, I, III e IV são corretas. A avaliação por múltiplas fontes amplia perspectivas, não garante objetividade absoluta.",
    "concept": "Avaliação de desempenho compara evidências de resultados e comportamentos com critérios conhecidos. Múltiplas fontes permitem triangular percepções, desde que se examinem oportunidades de observação, critérios e vieses; o feedback orienta desenvolvimento sem confundir desempenho observado com causa.",
    "trap": "Confundir maior quantidade de avaliações com maior precisão garantida. Uma média pode ocultar discordâncias relevantes entre pessoas que observaram situações diferentes.",
    "examTip": "Julgue cada proposição isoladamente antes de examinar as combinações. Em avaliação por múltiplas fontes, procure critérios comparáveis, evidência comportamental e tratamento das divergências.",
    "newExample": "Em uma comissão de arquivo, a chefia avalia prazos e os colegas avaliam clareza dos registros compartilhados. Notas diferentes podem refletir dimensões distintas; a devolutiva deve identificar qual comportamento foi observado e em que situação.",
    "challenge": "Duas fontes atribuem notas muito diferentes ao mesmo comportamento. Basta calcular a média? Solução: não; é preciso verificar critérios, situações observadas e eventuais vieses antes de interpretar a nota agregada."
  },
  {
    "id": "Q-ADM-07-005-2F-05",
    "moduleId": "ADM-07",
    "subtopicId": "ADM-07-005",
    "difficulty": "dificil",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "type": "classica",
    "topic": "Cultura e clima organizacional",
    "stem": "Uma secretaria iniciou reuniões abertas sobre erros de tramitação. Após um mês, a proporção de respondentes que declarou segurança para discordar da chefia subiu de 48% para 76%, mas o perfil dos respondentes mudou: no segundo levantamento participaram proporcionalmente mais servidores da sede. Em auditorias de processos de três unidades, ainda se observa a prática informal de ocultar falhas antes das reuniões. Qual interpretação é mais consistente?",
    "options": [
      "A elevação do índice demonstra mudança cultural, pois as percepções declaradas antecedem a estabilização das práticas informais.",
      "A persistência da ocultação demonstra que o clima não melhorou, tornando desnecessária a análise das respostas por unidade.",
      "A diferença de composição permite atribuir o aumento do índice à cultura da sede e concluir que as demais unidades permaneceram estáveis.",
      "A pesquisa mede diretamente os pressupostos culturais, enquanto a auditoria dos processos registra apenas percepções sobre o clima.",
      "O resultado sugere mudança nas percepções dos respondentes, mas a composição das amostras limita a comparação; práticas reiteradas exigem evidências adicionais sobre cultura."
    ],
    "answer": 4,
    "optionComments": [
      "Incorreta. A percepção de segurança para discordar é informação sobre o clima, mas a elevação observada não demonstra transformação dos valores e pressupostos compartilhados. A diferença de composição dos respondentes também limita a interpretação temporal.",
      "Incorreta. A persistência de práticas informais de ocultação sinaliza padrões culturais que precisam de análise. Ela não exclui possíveis mudanças nas percepções de determinados grupos; desconsiderar as respostas por unidade impede examinar essa possibilidade.",
      "Incorreta. A maior participação proporcional da sede altera a comparabilidade entre levantamentos, mas não informa os índices específicos de cada unidade. Sem esses dados, não se pode atribuir a variação à cultura da sede nem inferir estabilidade das demais.",
      "Incorreta. A alternativa inverte os tipos de evidência. A pesquisa capta percepções declaradas sobre o ambiente; a auditoria registra práticas observáveis que podem fornecer indícios de padrões culturais, embora não revele integralmente pressupostos profundos.",
      "Correta. O índice indica diferenças nas percepções declaradas, cuja interpretação requer considerar quem respondeu. Práticas reiteradas são evidências complementares de cultura; confirmar mudança cultural exige investigação de valores, pressupostos e comportamentos ao longo do tempo."
    ],
    "explanation": "Clima organizacional expressa percepções do ambiente em determinado período, enquanto cultura reúne valores, pressupostos e práticas compartilhados relativamente persistentes. A proporção declarada cresceu 28 pontos percentuais entre os respondentes, mas a mudança na composição das amostras impede concluir que toda a secretaria apresentou melhora equivalente. Práticas de ocultação observadas em três unidades sugerem padrões que ainda precisam ser investigados, sem demonstrar que todos os grupos possuem o mesmo clima. Uma avaliação consistente combina comparações por unidade, levantamentos comparáveis e observação longitudinal das práticas para compreender a relação entre clima e cultura.",
    "concept": "Clima e cultura são relacionados, mas não equivalentes. Pesquisas de clima captam percepções situadas; artefatos, rotinas e comportamentos podem revelar aspectos da cultura, cuja interpretação requer múltiplas evidências e tempo.",
    "trap": "O indicador sobe e a alternativa transforma a diferença agregada em prova de mudança cultural. Outro erro é concluir que a permanência de uma prática impede qualquer melhora de clima.",
    "examTip": "Diferencie o objeto medido, o horizonte temporal e os limites da amostra. Evite conclusões sobre a organização inteira quando a evidência se refere apenas aos respondentes ou a unidades observadas.",
    "newExample": "Após criar canal de sugestões, uma autarquia recebe avaliações mais positivas, mas só um departamento respondeu em grande proporção. Convém examinar o clima por departamento e observar se sugestões discordantes passam a ser tratadas sem retaliação.",
    "challenge": "Uma pesquisa de satisfação favorável basta para afirmar que a cultura é inclusiva? Solução: não. Ela oferece evidência de percepção; a cultura deve ser examinada também por práticas, valores e padrões persistentes, considerando a participação dos grupos."
  },
  {
    "id": "Q-ADM-07-006-2F-06",
    "moduleId": "ADM-07",
    "subtopicId": "ADM-07-006",
    "difficulty": "dificil",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "type": "afirmacoes",
    "topic": "Qualidade de vida e relações no trabalho",
    "stem": "Em um serviço de atendimento presencial, os intervalos de descanso são frequentemente interrompidos nos horários de pico. A pesquisa de bem-estar recebe poucas respostas dos servidores do turno vespertino, que não conseguem participar das reuniões da manhã. A unidade discute um programa de qualidade de vida no trabalho (QVT). Analise as proposições. I. Oferecer a mesma reunião matinal a todos garante participação equitativa, pois o convite possui conteúdo idêntico. II. Investigar demanda, pausas e distribuição de tarefas permite atuar em fatores organizacionais de desgaste. III. A adesão a uma atividade voluntária de relaxamento é indicador suficiente para concluir que os riscos relacionados à sobrecarga foram controlados. IV. Disponibilizar canais acessíveis em diferentes turnos e avaliar a participação por grupo contribui para identificar barreiras e revisar a intervenção. Está correto o que se afirma em:",
    "options": [
      "I e II, apenas.",
      "I, III e IV, apenas.",
      "II e IV, apenas.",
      "II e III, apenas.",
      "I, II e IV, apenas."
    ],
    "answer": 2,
    "optionComments": [
      "Incorreta. II identifica fatores organizacionais pertinentes, mas I confunde convite formalmente igual com possibilidade efetiva de participar. IV também é verdadeira porque canais em diferentes turnos favorecem identificação de barreiras e revisão das ações.",
      "Incorreta. IV contribui para a inclusão, mas I desconsidera o impedimento de horário e III confunde participação em uma atividade com controle de sobrecarga. A combinação ainda omite II, que examina causas estruturais.",
      "Correta. II direciona o diagnóstico para demanda, pausas e organização do trabalho; IV amplia oportunidades de participação e permite analisar barreiras. I e III são falsas, respectivamente por confundirem igualdade formal com equidade e adesão com controle de riscos.",
      "Incorreta. II é verdadeira ao reconhecer causas organizacionais de desgaste. III, entretanto, utiliza a adesão ao relaxamento como evidência suficiente de controle da sobrecarga, embora os intervalos continuem interrompidos; IV foi indevidamente excluída.",
      "Incorreta. II e IV são adequadas, mas I também foi incluída e é falsa. Enviar convite idêntico não garante possibilidade de comparecimento para servidores cujos horários são incompatíveis com a reunião."
    ],
    "explanation": "QVT envolve condições de trabalho, saúde, segurança, reconhecimento, equilíbrio e relações respeitosas. I é falsa: uma oportunidade formalmente igual pode ser inacessível a determinado grupo. II é verdadeira porque demanda, pausas e distribuição de tarefas são fatores organizacionais passíveis de diagnóstico e intervenção. III é falsa: atividade de relaxamento pode complementar o programa, mas sua adesão não demonstra controle da sobrecarga. IV é verdadeira: canais acessíveis e análise de participação ajudam a identificar barreiras e aperfeiçoar medidas. Apenas II e IV são corretas. A avaliação deve acompanhar indicadores relacionados ao problema, como interrupções dos descansos, além da participação.",
    "concept": "QVT combina prevenção de fatores de desgaste, organização do trabalho e apoio às pessoas. Inclusão requer oportunidades efetivas de participação, não apenas oferta formal idêntica. Indicadores de adesão devem ser diferenciados de indicadores de condições e resultados.",
    "trap": "Usar ações visíveis e convites uniformes como evidência de prevenção ou inclusão. Uma atividade individual pode ser útil, mas não substitui medidas sobre a causa organizacional.",
    "examTip": "Identifique primeiro a origem do problema, depois a intervenção e a evidência de resultado. Em diversidade e inclusão, observe barreiras concretas que tornam ofertas aparentemente iguais pouco acessíveis.",
    "newExample": "Uma unidade oferece oficina de ergonomia em horário que exclui a equipe noturna. Deve disponibilizar alternativa de participação, examinar mobiliário e organização das tarefas e verificar mudanças nas condições de trabalho, não só contar inscritos.",
    "challenge": "Se a participação na oficina aumenta, mas os intervalos continuam interrompidos, o objetivo de prevenir sobrecarga foi comprovado? Solução: não. A adesão melhorou, mas o indicador relacionado à causa organizacional ainda precisa ser acompanhado e corrigido."
  },
  {
    "id": "Q-ADM-07-004-2F-07",
    "moduleId": "ADM-07",
    "subtopicId": "ADM-07-004",
    "difficulty": "dificil",
    "tipo": "AUTORAL",
    "origem": "AUTORAL_INEDITA",
    "type": "classica",
    "topic": "Avaliação de desempenho e competências",
    "stem": "Uma autarquia vai implantar um fluxo de triagem de solicitações. O mapeamento de competências mostra três situações: o grupo P confunde categorias mesmo em exercícios com instruções e recursos disponíveis; o grupo Q classifica corretamente nos exercícios, mas recebe formulários sem os dados necessários; o grupo R domina a triagem e recebe dados completos, porém acumula solicitações porque também é escalado para o balcão no mesmo horário. Qual plano articula diagnóstico, intervenção e avaliação?",
    "options": [
      "Treinar P com casos e feedback, revisar a completude dos formulários para Q, ajustar a distribuição da jornada de R e acompanhar erros e prazos em condições comparáveis.",
      "Treinar P e Q com casos de maior complexidade, ampliar a meta de produtividade de R e medir a eficácia pelo número de servidores capacitados.",
      "Revisar os formulários para P e Q, desenvolver novas competências em R e acompanhar o total de solicitações recebidas como resultado das intervenções.",
      "Realocar os servidores de P para outras tarefas, treinar Q no preenchimento dos dados ausentes e manter a escala de R com revisão de metas individuais.",
      "Aplicar o mesmo plano de desenvolvimento a P, Q e R, usando a diferença entre notas de exercícios e volume de triagens como medida de competência individual."
    ],
    "answer": 0,
    "optionComments": [
      "Correta. P apresenta evidência de lacuna na classificação, Q enfrenta insuficiência de informações de entrada e R tem conflito de alocação do tempo. As intervenções diferenciadas atendem a essas causas e os indicadores de erros e prazos permitem acompanhar resultados.",
      "Incorreta. Capacitar P é compatível com a evidência, mas Q já demonstra domínio em exercícios e necessita de dados completos. Aumentar a meta de R não resolve a sobreposição de tarefas; número de capacitados mede execução da ação, não eficácia.",
      "Incorreta. Revisar formulários é pertinente para Q, mas P apresenta erro mesmo quando instruções e recursos estão disponíveis. R não apresenta lacuna de competência; desenvolver novas habilidades não remove o conflito de escala. Solicitações recebidas medem demanda, não resultado das intervenções.",
      "Incorreta. Realocar P sem desenvolver a capacidade pode manter a lacuna institucional. Q não consegue suprir informações que não recebe, e manter a sobreposição de tarefas em R preserva o impedimento. Revisar metas individuais não substitui o ajuste das condições.",
      "Incorreta. Um programa uniforme trata causas diferentes como se fossem a mesma lacuna. Notas de exercícios e volume de triagens medem aspectos distintos, influenciados por recursos e carga; subtrair ou confrontar diretamente essas medidas não isola competência individual."
    ],
    "explanation": "A gestão por competências compara capacidades necessárias e disponíveis, mas deve diferenciar lacunas de desempenho de problemas de informação, recursos ou organização do trabalho. P erra mesmo em condições adequadas, o que sustenta intervenção educativa com exercícios e devolutiva. Q demonstra capacidade, porém recebe entradas incompletas: convém aprimorar o fluxo de informações. R possui competência e dados, mas enfrenta simultaneidade de atribuições, exigindo ajuste de escala. Acompanhar erros por tipo de solicitação e prazos em condições comparáveis permite revisar cada intervenção. A alternativa A integra diagnóstico, decisão e avaliação sem imputar à competência todo problema de desempenho.",
    "concept": "Gestão por competências identifica conhecimentos, habilidades e atitudes necessários aos objetivos e avalia lacunas. O desempenho resulta também de recursos, informações, oportunidades e organização do trabalho. Intervenções devem corresponder à causa diagnosticada e ser acompanhadas por medidas de resultado.",
    "trap": "Prescrever treinamento para toda diferença entre desempenho esperado e observado. Um indicador de atividade educativa, como presença em cursos, não demonstra que problemas de informação ou carga foram resolvidos.",
    "examTip": "Em estudos de caso, faça a sequência evidência, causa provável, intervenção e indicador. Se a pessoa demonstra competência mas não tem informação ou tempo, investigue a condição de trabalho antes de propor novo treinamento.",
    "newExample": "No controle patrimonial, um grupo erra códigos mesmo com manual disponível; outro recebe etiquetas ilegíveis. Exercícios com feedback atendem ao primeiro problema, e correção da impressão ao segundo. Compare erros de classificação e etiquetas em lotes equivalentes.",
    "challenge": "Se o grupo P melhora nos exercícios, mas mantém erros quando recebe dados incompletos, qual decisão deve ser revista? Solução: investigar a informação de entrada e condições de execução; a melhora no exercício não garante transferência nem elimina outra causa de desempenho."
  }
];
