/** Fase 2E.2 — revisão de feedback, lotes MAT 01/03 e RAC 01. */
export const EDITORIAL_01 = {
  "Q-REAL-MAT-L01-0001": {
    "expected": {
      "id": "Q-REAL-MAT-L01-0001",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Porcentagens sucessivas",
      "stem": "Um feirante começou o dia com 200 quilos de maçãs em sua banca e conseguiu vender 65% desse estoque durante a manhã. À tarde, ele decidiu doar 10% do que ainda havia sobrado para uma instituição de caridade. Quantos quilos de maçã restaram com o feirante ao final do dia?",
      "options": [
        "68 quilos.",
        "63 quilos.",
        "60 quilos.",
        "70 quilos.",
        "65 quilos."
      ],
      "answer": 1,
      "optionComments": [
        "68 kg não corresponde a 90% dos 70 kg restantes.",
        "63 kg: 70 − 7, correto.",
        "60 kg não representa 90% de 70 kg.",
        "70 kg é o saldo antes da doação.",
        "65 kg não é o saldo após retirar 7 kg."
      ],
      "explanation": "Depois de vender 65%, restam 35% de 200 = 70 kg. A doação é de 10% de 70 = 7 kg. Restam 70 − 7 = 63 kg. Verificação: 200 × 0,35 × 0,90 = 63 kg.",
      "concept": "Percentuais sucessivos incidem sobre bases diferentes.",
      "trap": "Somar percentuais como se a doação incidisse no estoque original.",
      "examTip": "Escreva a quantidade restante após cada etapa.",
      "newExample": "De 100 kg, vender 30% e doar 20% do restante deixa 70 × 0,8 = 56 kg.",
      "challenge": "De 300 unidades, vendem-se 40% e doam-se 25% do saldo. Quantas restam?",
      "desafioResposta": "135 unidades: 300 × 0,6 × 0,75.",
      "banca": "Fundação FAFIPA",
      "orgao": "Prefeitura Municipal de Foz do Iguaçu/PR",
      "ano": 2026,
      "prova": "FAFIPA 2026 — Agente Administrativo Júnior",
      "cargo": "Agente Administrativo Júnior",
      "numeroQuestao": 6,
      "fonte": {
        "arquivo": "fafipa-2026-prefeitura-de-foz-do-iguacu-pr-agente-administrativo-junior-prova.pdf",
        "arquivoGabarito": "fafipa-2026-prefeitura-de-foz-do-iguacu-pr-agente-administrativo-junior-gabarito.pdf",
        "arquivoTranscricao": "Lote4_FAFIPA_questoes(3).txt",
        "pagina": "3, 4",
        "versao": "Tipo 1 (conforme arquivo do candidato), Agente Administrativo Júnior",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "DEFINITIVO (Edital nº 08.001/2026)",
        "urlGabaritoConferido": "https://anexos-r2.selecao.net.br/uploads/281/concursos/4170/anexos/3c2d26a6-1170-4f3b-a28d-e128a327dbf7.pdf",
        "conferencia": "Anexo I do Edital 08.001/2026, cargo 4, p. 4."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      }
    },
    "optionComments": [
      "Depois da venda sobram 200×0,35=70 kg. Para terminar com 68 kg, a doação teria sido de 2 kg, apenas cerca de 2,86% do saldo, não 10%.",
      "Restam 70 kg após a venda de 130 kg. A doação incide sobre esses 70 kg: 0,10×70=7 kg. Portanto, 70−7=63 kg.",
      "A quantidade de 60 kg exigiria doar 10 kg dos 70 restantes. Isso corresponde a aproximadamente 14,29% do saldo, acima dos 10% informados.",
      "70 kg é o saldo intermediário: 200×(1−0,65)=70. Ainda falta descontar a doação de 7 kg para chegar ao estoque final.",
      "Para obter 65 kg, seriam doados apenas 5 kg dos 70 restantes. A doação correta é 7 kg, de modo que sobram 63 kg."
    ]
  },
  "Q-REAL-MAT-L01-0002": {
    "expected": {
      "id": "Q-REAL-MAT-L01-0002",
      "moduleId": "MAT-17",
      "subtopicId": "MAT-17-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Sequência definida por recorrência",
      "stem": "Uma sequência numérica começa com o número 2 e o termo seguinte é o seu quadrado menos um. Repetindo-se essa regra (quadrado do anterior menos um) para gerar cada novo elemento da lista, qual será o quinto número dessa sequência?",
      "options": [
        "15.128.",
        "3.968.",
        "224.",
        "1024.",
        "63."
      ],
      "answer": 1,
      "optionComments": [
        "15.128 não é o quadrado de 63 menos 1.",
        "3.968 é o quinto termo.",
        "224 não coincide com o quinto termo.",
        "1.024 não resulta da regra aplicada a 63.",
        "63 é o quarto termo."
      ],
      "explanation": "O primeiro termo é 2. O segundo: 2² − 1 = 3; terceiro: 3² − 1 = 8; quarto: 8² − 1 = 63; quinto: 63² − 1 = 3.969 − 1 = 3.968. Conferência: 63² = (60 + 3)² = 3.600 + 360 + 9.",
      "concept": "Recorrência: cada termo é obtido a partir do termo imediatamente anterior.",
      "trap": "Contar o primeiro número como se fosse o termo zero.",
      "examTip": "Numere cada termo antes de aplicar a regra.",
      "newExample": "Se a₁ = 3 e aₙ₊₁ = 2aₙ + 1, os três primeiros termos são 3, 7, 15.",
      "challenge": "Começando em 3, aplique a regra quadrado menos 1. Qual o terceiro termo?",
      "desafioResposta": "63: 3² − 1 = 8; 8² − 1 = 63.",
      "banca": "Fundação FAFIPA",
      "orgao": "Prefeitura Municipal de Foz do Iguaçu/PR",
      "ano": 2026,
      "prova": "FAFIPA 2026 — Agente Administrativo Júnior",
      "cargo": "Agente Administrativo Júnior",
      "numeroQuestao": 7,
      "fonte": {
        "arquivo": "fafipa-2026-prefeitura-de-foz-do-iguacu-pr-agente-administrativo-junior-prova.pdf",
        "arquivoGabarito": "fafipa-2026-prefeitura-de-foz-do-iguacu-pr-agente-administrativo-junior-gabarito.pdf",
        "arquivoTranscricao": "Lote4_FAFIPA_questoes(3).txt",
        "pagina": "4",
        "versao": "Tipo 1 (conforme arquivo do candidato), Agente Administrativo Júnior",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "DEFINITIVO (Edital nº 08.001/2026)",
        "urlGabaritoConferido": "https://anexos-r2.selecao.net.br/uploads/281/concursos/4170/anexos/3c2d26a6-1170-4f3b-a28d-e128a327dbf7.pdf",
        "conferencia": "Anexo I do Edital 08.001/2026, cargo 4, p. 4."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      }
    },
    "optionComments": [
      "A regra é aₙ₊₁=aₙ²−1. Como o quarto termo é 63, elevar ao quadrado dá 3.969 e subtrair um dá 3.968, não 15.128.",
      "Calculando a partir do primeiro termo: 2, 2²−1=3, 3²−1=8, 8²−1=63, 63²−1=3.968. O quinto termo é 3.968.",
      "224 seria 15²−1, mas 15 não é o quarto termo da sequência. A aplicação sucessiva da regra produz 2, 3, 8, 63, 3.968.",
      "1.024 é 32², não 63²−1. O quarto termo é 63 e a operação exige tanto o quadrado quanto a subtração de um.",
      "63 resulta de 8²−1 e ocupa a quarta posição. Como a pergunta pede o quinto termo, é necessário aplicar a regra mais uma vez."
    ]
  },
  "Q-REAL-MAT-L01-0003": {
    "expected": {
      "id": "Q-REAL-MAT-L01-0003",
      "moduleId": "MAT-20",
      "subtopicId": "MAT-20-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Área de retângulo",
      "stem": "Um jardim retangular possui uma área total de 120 metros quadrados para o plantio de flores. Sabe-se que a largura desse terreno é de exatos 8 metros. Qual é o comprimento desse jardim?",
      "options": [
        "16 metros.",
        "18 metros.",
        "10 metros.",
        "12 metros.",
        "15 metros."
      ],
      "answer": 4,
      "optionComments": [
        "16 × 8 = 128 m².",
        "18 × 8 = 144 m².",
        "10 × 8 = 80 m².",
        "12 × 8 = 96 m².",
        "15 × 8 = 120 m²."
      ],
      "explanation": "A área do retângulo é comprimento × largura. Logo C × 8 = 120 m²; C = 120 ÷ 8 = 15 m. Conferência: 15 × 8 = 120 m².",
      "concept": "Área mede superfície; o produto de duas medidas em metros gera m².",
      "trap": "Confundir área com perímetro.",
      "examTip": "Divida a área pela dimensão conhecida, mantendo a unidade de comprimento.",
      "newExample": "Um terreno de 72 m² e largura 6 m tem 12 m de comprimento.",
      "challenge": "Qual o comprimento de um retângulo de 96 m² e largura 8 m?",
      "desafioResposta": "12 m.",
      "banca": "Fundação FAFIPA",
      "orgao": "Prefeitura Municipal de Foz do Iguaçu/PR",
      "ano": 2026,
      "prova": "FAFIPA 2026 — Agente Administrativo Júnior",
      "cargo": "Agente Administrativo Júnior",
      "numeroQuestao": 8,
      "fonte": {
        "arquivo": "fafipa-2026-prefeitura-de-foz-do-iguacu-pr-agente-administrativo-junior-prova.pdf",
        "arquivoGabarito": "fafipa-2026-prefeitura-de-foz-do-iguacu-pr-agente-administrativo-junior-gabarito.pdf",
        "arquivoTranscricao": "Lote4_FAFIPA_questoes(3).txt",
        "pagina": "4",
        "versao": "Tipo 1 (conforme arquivo do candidato), Agente Administrativo Júnior",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "E",
        "situacaoTXT": "DEFINITIVO (Edital nº 08.001/2026)",
        "urlGabaritoConferido": "https://anexos-r2.selecao.net.br/uploads/281/concursos/4170/anexos/3c2d26a6-1170-4f3b-a28d-e128a327dbf7.pdf",
        "conferencia": "Anexo I do Edital 08.001/2026, cargo 4, p. 4."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 4,
        "resolucaoIndex": 4
      }
    },
    "optionComments": [
      "Se o comprimento fosse 16 m, a área seria 16×8=128 m², ou 8 m² maior do que a área informada.",
      "Com 18 m de comprimento, a área seria 18×8=144 m². O produto excede em 24 m² os 120 m² dados.",
      "Um comprimento de 10 m produziria 10×8=80 m². Essa área fica 40 m² abaixo da área total do jardim.",
      "Com 12 m de comprimento, a área seria 12×8=96 m². Faltariam 24 m² para atingir os 120 m² informados.",
      "A área retangular é comprimento vezes largura. Dividindo 120 m² por 8 m, obtém-se 15 m; a conferência é 15×8=120 m²."
    ]
  },
  "Q-REAL-MAT-L01-0004": {
    "expected": {
      "id": "Q-REAL-MAT-L01-0004",
      "moduleId": "MAT-05",
      "subtopicId": "MAT-05-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Subtração de massas em problema",
      "stem": "Para transportar uma carga, uma empresa utiliza um caminhão que já possui 1.200 kg de carga fixa. Foram adicionadas caixas idênticas de 15 kg cada, atingindo o peso total de 2.100 kg de carga. Se o motorista decidir retirar 20 dessas caixas para aliviar o peso, qual será o novo peso total, em quilogramas, que o caminhão passará a transportar após essa retirada pontual?",
      "options": [
        "1.950 kg.",
        "1.900 kg.",
        "1.850 kg.",
        "1.750 kg.",
        "1.800 kg."
      ],
      "answer": 4,
      "optionComments": [
        "1.950 kg corresponderia a retirar 150 kg, ou 10 caixas.",
        "1.900 kg retiraria 200 kg, não 300.",
        "1.850 kg retiraria 250 kg, não 300.",
        "1.750 kg retiraria 350 kg, não 300.",
        "1.800 kg corresponde a retirar 300 kg."
      ],
      "explanation": "Cada caixa pesa 15 kg. Retirar 20 retira 20 × 15 = 300 kg. Novo peso: 2.100 − 300 = 1.800 kg. Outra verificação: havia (2.100 − 1.200)/15 = 60 caixas; restam 40, logo 1.200 + 40 × 15 = 1.800 kg.",
      "concept": "Multiplicar o número de objetos pela massa unitária e subtrair do total.",
      "trap": "Subtrair 20 diretamente dos quilogramas ou retirar a carga fixa.",
      "examTip": "Identifique a unidade de cada número.",
      "newExample": "Em 500 kg, retirar 8 caixas de 12 kg deixa 500 − 96 = 404 kg.",
      "challenge": "Carga de 900 kg perde 12 caixas de 25 kg. Qual o saldo?",
      "desafioResposta": "600 kg.",
      "banca": "Fundação FAFIPA",
      "orgao": "Prefeitura Municipal de Foz do Iguaçu/PR",
      "ano": 2026,
      "prova": "FAFIPA 2026 — Agente Administrativo Júnior",
      "cargo": "Agente Administrativo Júnior",
      "numeroQuestao": 9,
      "fonte": {
        "arquivo": "fafipa-2026-prefeitura-de-foz-do-iguacu-pr-agente-administrativo-junior-prova.pdf",
        "arquivoGabarito": "fafipa-2026-prefeitura-de-foz-do-iguacu-pr-agente-administrativo-junior-gabarito.pdf",
        "arquivoTranscricao": "Lote4_FAFIPA_questoes(3).txt",
        "pagina": "4, 5",
        "versao": "Tipo 1 (conforme arquivo do candidato), Agente Administrativo Júnior",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "E",
        "situacaoTXT": "DEFINITIVO (Edital nº 08.001/2026)",
        "urlGabaritoConferido": "https://anexos-r2.selecao.net.br/uploads/281/concursos/4170/anexos/3c2d26a6-1170-4f3b-a28d-e128a327dbf7.pdf",
        "conferencia": "Anexo I do Edital 08.001/2026, cargo 4, p. 4."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 4,
        "resolucaoIndex": 4
      }
    },
    "optionComments": [
      "O saldo de 1.950 kg representa retirar 2.100−1.950=150 kg, equivalentes a 150÷15=10 caixas. O motorista retirou vinte caixas.",
      "Retirar 200 kg deixaria 1.900 kg, mas 200÷15 não é sequer quantidade inteira de caixas. Vinte caixas pesam 300 kg.",
      "Esse valor pressupõe retirar 250 kg, pois 2.100−1.850=250. O peso de vinte caixas é 20×15=300 kg, não 250.",
      "O saldo de 1.750 kg implicaria retirada de 350 kg, isto é, mais que os 300 kg correspondentes às vinte caixas.",
      "Vinte caixas pesam 20×15=300 kg. Como os 2.100 kg já incluem a carga fixa, basta subtrair 300: o novo total é 1.800 kg."
    ]
  },
  "Q-REAL-MAT-L01-0005": {
    "expected": {
      "id": "Q-REAL-MAT-L01-0005",
      "moduleId": "MAT-21",
      "subtopicId": "MAT-21-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Volume de prisma retangular",
      "stem": "Um reservatório de água está totalmente cheio e possui o formato de um prisma retangular reto, com 15 metros de comprimento e 13 metros de largura. Sabendo que o volume total de água do reservatório é exatamente 3.315 metros cúbicos, qual é a medida da altura desse reservatório?",
      "options": [
        "17 metros.",
        "19 metros.",
        "16 metros.",
        "18 metros.",
        "15 metros."
      ],
      "answer": 0,
      "optionComments": [
        "195 × 17 = 3.315 m³.",
        "195 × 19 = 3.705 m³.",
        "195 × 16 = 3.120 m³.",
        "195 × 18 = 3.510 m³.",
        "195 × 15 = 2.925 m³."
      ],
      "explanation": "V = comprimento × largura × altura. A área da base é 15 × 13 = 195 m². A altura é 3.315 ÷ 195 = 17 m. Verificação: 195 × 17 = 3.315 m³.",
      "concept": "Volume de paralelepípedo: área da base × altura.",
      "trap": "Dividir volume por apenas uma dimensão ou confundir m² e m³.",
      "examTip": "Calcule primeiro a área da base.",
      "newExample": "Um prisma de base 4 m por 5 m e volume 80 m³ tem altura 4 m.",
      "challenge": "Base 6 m por 7 m e volume 210 m³. Qual a altura?",
      "desafioResposta": "5 m.",
      "banca": "Fundação FAFIPA",
      "orgao": "Prefeitura Municipal de Foz do Iguaçu/PR",
      "ano": 2026,
      "prova": "FAFIPA 2026 — Agente Administrativo Júnior",
      "cargo": "Agente Administrativo Júnior",
      "numeroQuestao": 10,
      "fonte": {
        "arquivo": "fafipa-2026-prefeitura-de-foz-do-iguacu-pr-agente-administrativo-junior-prova.pdf",
        "arquivoGabarito": "fafipa-2026-prefeitura-de-foz-do-iguacu-pr-agente-administrativo-junior-gabarito.pdf",
        "arquivoTranscricao": "Lote4_FAFIPA_questoes(3).txt",
        "pagina": "5",
        "versao": "Tipo 1 (conforme arquivo do candidato), Agente Administrativo Júnior",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "DEFINITIVO (Edital nº 08.001/2026)",
        "urlGabaritoConferido": "https://anexos-r2.selecao.net.br/uploads/281/concursos/4170/anexos/3c2d26a6-1170-4f3b-a28d-e128a327dbf7.pdf",
        "conferencia": "Anexo I do Edital 08.001/2026, cargo 4, p. 4."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      }
    },
    "optionComments": [
      "A base mede 15×13=195 m². Como V=área da base×altura, a altura é 3.315÷195=17 m, confirmada por 195×17=3.315 m³.",
      "Uma altura de 19 m produziria volume de 195×19=3.705 m³, que supera o volume informado em 390 m³.",
      "Se a altura fosse 16 m, o volume seria 195×16=3.120 m³, ou 195 m³ a menos que o volume total.",
      "A altura de 18 m daria 195×18=3.510 m³. O resultado é 195 m³ maior que a capacidade declarada.",
      "Uma altura de 15 m implica 195×15=2.925 m³, ficando 390 m³ abaixo dos 3.315 m³ indicados no enunciado."
    ]
  },
  "Q-REAL-MAT-L01-0006": {
    "expected": {
      "id": "Q-REAL-MAT-L01-0006",
      "moduleId": "MAT-08",
      "subtopicId": "MAT-08-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Parte percentual e total a partir do restante",
      "stem": "A gestão financeira em instituições públicas requer planejamento estratégico e distribuição proporcional de recursos entre diferentes áreas acadêmicas, como bolsas de iniciação científica, infraestrutura laboratorial e eventos de disseminação de conhecimento. Essa divisão é frequentemente expressa em percentuais, exigindo do gestor a capacidade de converter dados relativos em valores absolutos para garantir a execução adequada do orçamento. O orçamento anual de um departamento acadêmico foi distribuído da seguinte forma: 40% destinados às bolsas de iniciação científica, 35% reservados à aquisição de equipamentos de laboratório e o restante, equivalente a R$ 45.000,00, destinado à organização de eventos acadêmicos. Com base nessa estrutura, o valor total destinado especificamente à aquisição de equipamentos de laboratório foi de",
      "options": [
        "R$ 54.000,00",
        "R$ 63.000,00",
        "R$ 72.000,00",
        "R$ 81.000,00"
      ],
      "answer": 1,
      "optionComments": [
        "54.000 corresponde a 30% de 180.000.",
        "63.000 corresponde a 35% de 180.000.",
        "72.000 corresponde às bolsas (40%), não aos equipamentos.",
        "81.000 corresponde a 45% de 180.000."
      ],
      "explanation": "O restante é 100% − 40% − 35% = 25%. Se 25% equivalem a R$ 45.000,00, 100% equivalem a quatro vezes esse valor: R$ 180.000,00. Equipamentos = 0,35 × 180.000 = R$ 63.000,00. Conferência: 72.000 + 63.000 + 45.000 = 180.000.",
      "concept": "Partes percentuais de um mesmo total somam 100%; recuperar o total por divisão pela fração.",
      "trap": "Calcular 35% de 45.000 em vez do orçamento total.",
      "examTip": "Se 25% é conhecido, multiplique por quatro para encontrar 100%.",
      "newExample": "Se 20% são R$ 8.000, o total é R$ 40.000 e 35% são R$ 14.000.",
      "challenge": "30% de um orçamento são R$ 24.000. Quanto são 45%?",
      "desafioResposta": "R$ 36.000: total de R$ 80.000 × 0,45.",
      "banca": "IPEFAE",
      "orgao": "Centro Universitário das Faculdades Associadas de Ensino (UNIFAE/SP)",
      "ano": 2026,
      "prova": "UNIFAE 2026 — Agente Administrativo (02-M.3)",
      "cargo": "Agente Administrativo (02-M.3)",
      "numeroQuestao": 13,
      "fonte": {
        "arquivo": "ipefae-2026-unifae-sp-agente-administrativo-prova.pdf",
        "arquivoGabarito": "ipefae-2026-unifae-sp-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote4_UNIFAE_questoes(3).txt",
        "pagina": "4",
        "versao": "Agente Administrativo, 02-M.3",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://fae.br/novo/wp-content/uploads/2026/05/FAEC01026-Gabarito_01_Provisorio.pdf",
        "urlRecursos": "https://anexos-r2.selecao.net.br/uploads/268/concursos/263/anexos/9b4d553f-6329-4598-8842-b630fde2979e.pdf",
        "conferencia": "Gabarito oficial provisório, cargo 02-M.3, concorda com a resolução e com o TXT; pareceres públicos de recursos consultados. A edição definitiva integral não foi obtida."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_PRELIMINAR",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "observacaoTecnicaGabarito": "O TXT informa gabarito definitivo. A resposta coincide com a resolução independente e o gabarito oficial provisório consultado; a edição definitiva integral não foi obtida. Mantida a indicação de provisório por cautela."
    },
    "optionComments": [
      "Os eventos correspondem a 25% e revelam orçamento de 180.000 reais. R$ 54.000 representam 30% desse total, mas equipamentos recebem 35%.",
      "As bolsas e equipamentos somam 75%; eventos são os 25% restantes. Assim 45.000÷0,25=180.000 e 180.000×0,35=63.000 reais para equipamentos.",
      "R$ 72.000 equivalem a 180.000×0,40, exatamente a parcela destinada às bolsas. A questão pede a outra parcela, de 35%.",
      "R$ 81.000 equivalem a 45% do total de R$ 180.000. O percentual destinado a equipamentos é de 35%, resultando em R$ 63.000."
    ]
  },
  "Q-REAL-MAT-L01-0007": {
    "expected": {
      "id": "Q-REAL-MAT-L01-0007",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Média, mediana, moda e dispersão",
      "stem": "As medidas de tendência central são frequentemente calculadas durante o uso de métodos quantitativos no contexto da gestão.\n\nSobre esta afirmação, assinale a alternativa CORRETA.",
      "options": [
        "A mediana, considerada uma medida de tendência central, representa o índice de distribuição de frequência dos dados coletados em relação a determinada variável.",
        "O coeficiente de variação, considerado uma medida de tendência central, representa o valor que separa um conjunto de dados ordenados em duas partes iguais.",
        "A moda, considerada uma medida de tendência central, representa a amplitude dos valores de determinado conjunto de dados.",
        "A amplitude, considerada uma medida de tendência central, representa o valor que mais se repete em um determinado conjunto de dados.",
        "A média aritmética simples, considerada uma medida de tendência central, é representada pela divisão entre o somatório dos valores observados e o número de registros. A moda é o valor mais frequente de um conjunto de dados."
      ],
      "answer": 4,
      "optionComments": [
        "Mediana não é índice de distribuição de frequência; é o centro da lista ordenada.",
        "A descrição corresponde à mediana; coeficiente de variação é medida de dispersão relativa.",
        "Moda não é amplitude; moda é o valor mais frequente.",
        "Amplitude é máximo menos mínimo, não valor mais repetido.",
        "Média e moda são corretamente definidas."
      ],
      "explanation": "Média aritmética = soma dos valores dividida pela quantidade. Moda = valor de maior frequência. Mediana = centro dos dados ordenados (ou média dos dois centrais); amplitude = máximo − mínimo; coeficiente de variação mede dispersão relativa. A alternativa que define simultaneamente média e moda contém as duas definições corretas.",
      "concept": "Medidas de tendência central e distinção de medidas de dispersão.",
      "trap": "Confundir moda com mediana ou amplitude.",
      "examTip": "Associe moda à frequência, mediana à ordem e média à soma dividida por n.",
      "newExample": "Em 2, 2, 5, 7, a média é 4, a moda 2 e a mediana 3,5.",
      "challenge": "Em 1, 3, 3, 9, encontre média, moda e mediana.",
      "desafioResposta": "Média 4; moda 3; mediana 3.",
      "banca": "DEPSEC/UNIFAP",
      "orgao": "Universidade Federal do Amapá (UNIFAP)",
      "ano": 2026,
      "prova": "UNIFAP 2026 — Assistente em Administração (cargo 108)",
      "cargo": "Assistente em Administração (cargo 108)",
      "numeroQuestao": 41,
      "fonte": {
        "arquivo": "depsec-2026-unifap-assistente-em-administracao-prova.pdf",
        "arquivoGabarito": "depsec-2026-unifap-assistente-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote4_UNIFAP_questoes(3).txt",
        "pagina": "15, 16",
        "versao": "Tipo 1 Branco",
        "disciplinaOriginal": "Conhecimentos Específicos",
        "gabaritoTXT": "E",
        "situacaoTXT": "NÃO INFORMADO (arquivo não declara preliminar/definitivo)",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/155122/depsec-2026-unifap-assistente-em-administracao-gabarito.pdf#page=2",
        "conferencia": "Espelho documental, cargo 108, p. 2; contém anulações, não declara expressamente o estágio."
      },
      "embaralharAlternativas": true,
      "observacaoTecnicaGabarito": "A resposta técnica coincide com o gabarito do cargo 108 no espelho documental consultado; o documento não identifica expressamente o estágio preliminar ou definitivo.",
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 4,
        "resolucaoIndex": 4
      }
    },
    "optionComments": [
      "Mediana é o valor central após ordenar os dados, ou a média dos dois centrais se a quantidade for par. Distribuição de frequência indica quantas vezes cada valor ocorre.",
      "A descrição do valor que divide a lista ordenada corresponde à mediana. O coeficiente de variação mede dispersão relativa, usualmente desvio padrão dividido pela média, quando aplicável.",
      "Moda é o valor mais frequente. Amplitude é a diferença entre máximo e mínimo: em 2, 2, 5, a moda é 2 e a amplitude é 3.",
      "Amplitude mede extensão do intervalo observado, calculada como máximo menos mínimo. O valor que mais se repete corresponde à moda, não à amplitude.",
      "A média simples divide a soma pelo número de observações; moda identifica maior frequência. Por exemplo, em 2, 2, 5, a média é 3 e a moda é 2."
    ]
  },
  "Q-REAL-MAT-L01-0008": {
    "expected": {
      "id": "Q-REAL-MAT-L01-0008",
      "moduleId": "MAT-23",
      "subtopicId": "MAT-23-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Tendência central e medidas de dispersão",
      "stem": "A média aritmética simples é frequentemente aplicada durante o uso de métodos quantitativos no contexto da gestão.\n\nSobre a afirmação, assinale a alternativa CORRETA.",
      "options": [
        "A moda é um exemplo de medida de variabilidade utilizada com o propósito de identificar os níveis de dispersão dos dados em relação à média.",
        "A variância, é um exemplo de medida de tendência central utilizada com o propósito de identificar o comportamento da distribuição de frequência dos dados coletados em relação à determinada variável.",
        "O desvio padrão é uma medida de tendência central usada com o propósito de identificar o grau de dispersão dos dados em relação à média.",
        "A média é uma medida de tendência central e deve ser acompanhada por algumas medidas de variabilidade com o propósito de identificar os graus de dispersão dos dados em relação ao seu valor.",
        "A mediana é uma medida de medida de variabilidade usada com o propósito de identificar a amplitude dos valores de determinado conjunto de dados."
      ],
      "answer": 3,
      "optionComments": [
        "Moda descreve frequência e tendência central, não dispersão em relação à média.",
        "Variância é medida de dispersão, não de tendência central.",
        "Desvio padrão é medida de dispersão, não de tendência central.",
        "Correta: medidas de dispersão complementam a média.",
        "Mediana é medida central; amplitude é máximo − mínimo."
      ],
      "explanation": "A média descreve uma tendência central, mas não revela sozinha a variabilidade dos dados. Variância, desvio padrão e amplitude ajudam a medir dispersão. Por exemplo, (4,6) e (0,10) têm média 5, mas amplitudes distintas (2 e 10). A alternativa que distingue os papéis das medidas é a correta.",
      "concept": "Tendência central não caracteriza a distribuição inteira; dispersão mede afastamento ou variabilidade.",
      "trap": "Achar que duas séries com a mesma média têm a mesma distribuição.",
      "examTip": "Compare conjuntos de mesma média e diferentes amplitudes.",
      "newExample": "(3,3,3) e (0,3,6) têm média 3, mas amplitudes 0 e 6.",
      "challenge": "Compare a média e a amplitude de (2,4,6) e (0,4,8).",
      "desafioResposta": "Ambas têm média 4; amplitudes 4 e 8, respectivamente.",
      "banca": "DEPSEC/UNIFAP",
      "orgao": "Universidade Federal do Amapá (UNIFAP)",
      "ano": 2026,
      "prova": "UNIFAP 2026 — Assistente em Administração (cargo 108)",
      "cargo": "Assistente em Administração (cargo 108)",
      "numeroQuestao": 43,
      "fonte": {
        "arquivo": "depsec-2026-unifap-assistente-em-administracao-prova.pdf",
        "arquivoGabarito": "depsec-2026-unifap-assistente-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote4_UNIFAP_questoes(3).txt",
        "pagina": "16",
        "versao": "Tipo 1 Branco",
        "disciplinaOriginal": "Conhecimentos Específicos",
        "gabaritoTXT": "D",
        "situacaoTXT": "NÃO INFORMADO (arquivo não declara preliminar/definitivo)",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/155122/depsec-2026-unifap-assistente-em-administracao-gabarito.pdf#page=2",
        "conferencia": "Espelho documental, cargo 108, p. 2; contém anulações, não declara expressamente o estágio."
      },
      "embaralharAlternativas": true,
      "observacaoTecnicaGabarito": "A resposta técnica coincide com o gabarito do cargo 108 no espelho documental consultado; o documento não identifica expressamente o estágio preliminar ou definitivo.",
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      }
    },
    "optionComments": [
      "Moda indica o valor de maior frequência e é uma medida de tendência central. Dispersão em torno da média pode ser examinada pelo desvio padrão.",
      "Variância mede a média dos desvios quadráticos em relação à média, com ajuste no caso amostral. É medida de dispersão, não de tendência central.",
      "Desvio padrão é a raiz quadrada da variância e expressa dispersão na unidade original dos dados. Não identifica o centro da distribuição.",
      "A média resume o centro, mas não mostra a dispersão. Os conjuntos (4,6) e (0,10) têm média 5 e amplitudes 2 e 10; medidas de variabilidade revelam essa diferença.",
      "Mediana é a posição central dos valores ordenados. Amplitude é máximo menos mínimo, portanto a mediana não mede a extensão dos dados."
    ]
  },
  "Q-REAL-MAT-L03-0001": {
    "expected": {
      "id": "Q-REAL-MAT-L03-0001",
      "moduleId": "MAT-24",
      "subtopicId": "MAT-24-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Princípio multiplicativo",
      "stem": "Maria e Leo estão jogando joquempô, popularmente conhecido como “pedra, papel e tesoura”. Cada jogador deve escolher uma opção entre jogar pedra (mão fechada), papel (mão aberta) e tesoura (dedos em formato de “número dois”). Quantas combinações possíveis de respostas haverá no jogo?",
      "options": [
        "6.",
        "9.",
        "10.",
        "12.",
        "27."
      ],
      "answer": 1,
      "optionComments": [
        "6 conta somente as jogadas diferentes, omitindo os três empates.",
        "9 = 3 × 3, incluindo empates.",
        "10 excede o total das nove jogadas possíveis.",
        "12 não corresponde ao produto das escolhas disponíveis.",
        "27 = 3³, como se houvesse três jogadores."
      ],
      "explanation": "Para cada uma das três escolhas de Maria, Leo tem três opções, inclusive a mesma. Portanto 3 × 3 = 9 pares ordenados de jogadas. São três empates e seis casos sem empate, totalizando nove.",
      "concept": "Princípio fundamental da contagem: multiplicar as quantidades de escolhas independentes.",
      "trap": "Excluir empates ou confundir jogadores distintos com pares não ordenados.",
      "examTip": "Organize uma tabela 3 por 3 para conferir.",
      "newExample": "Dois jogadores escolhem um número de 1 a 4: 4 × 4 = 16 resultados.",
      "challenge": "Três jogadores escolhem entre cara e coroa. Quantos resultados ordenados?",
      "desafioResposta": "8 = 2³.",
      "banca": "FUNDATEC",
      "orgao": "CRT-RS",
      "ano": 2026,
      "prova": "CRT-RS 2026 — Agente Administrativo, código 11",
      "cargo": "Agente Administrativo, código 11",
      "numeroQuestao": 16,
      "fonte": {
        "arquivo": "fundatec-2026-crt-rs-agente-administrativo-prova.pdf",
        "arquivoGabarito": "fundatec-2026-crt-rs-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote6_CRT_questoes(3).txt",
        "pagina": "7",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "OFICIAL DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150410/fundatec-2026-crt-rs-tecnico-fiscal-tecnico-em-mecatronica-gabarito.pdf#page=22",
        "conferencia": "Edital 10/2026, Anexo II, código 11, gabarito definitivo (espelho público); resolução independente coincide."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      }
    },
    "optionComments": [
      "Seis corresponde apenas aos resultados sem empate: 3 escolhas de Maria vezes 2 escolhas diferentes de Leo. Os três empates também são combinações possíveis.",
      "Cada jogador possui três opções independentes, inclusive escolher a mesma jogada. Pelo princípio multiplicativo, 3×3=9 pares ordenados, sendo três empates e seis não empates.",
      "A contagem de dez acrescentaria uma combinação inexistente. As três escolhas possíveis de Maria geram exatamente três escolhas de Leo para cada uma delas.",
      "Doze exigiria quatro possibilidades para um dos jogadores e três para o outro. Ambos dispõem apenas de pedra, papel e tesoura, totalizando nove.",
      "Vinte e sete é 3³, o total para três escolhas independentes com três opções cada. O jogo apresentado tem apenas dois jogadores, portanto 3²."
    ]
  },
  "Q-REAL-MAT-L03-0002": {
    "expected": {
      "id": "Q-REAL-MAT-L03-0002",
      "moduleId": "MAT-09",
      "subtopicId": "MAT-09-002",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "facil",
      "topic": "Prazo no regime de juros simples",
      "stem": "Enzo investiu R$ 15.000,00 a juros simples de 2% ao mês e seu investimento rendeu R$ 2.700,00 de lucro. Sendo assim, esse capital ficou investido por quantos meses?",
      "options": [
        "8.",
        "9.",
        "10.",
        "11.",
        "12."
      ],
      "answer": 1,
      "optionComments": [
        "8 meses geram R$ 2.400.",
        "9 meses geram R$ 2.700.",
        "10 meses geram R$ 3.000.",
        "11 meses geram R$ 3.300.",
        "12 meses geram R$ 3.600."
      ],
      "explanation": "J = C × i × t. Como C = 15.000, i = 0,02 ao mês e J = 2.700, temos t = 2.700/(15.000 × 0,02) = 2.700/300 = 9 meses. Conferência: 9 × 300 = 2.700.",
      "concept": "Juros simples são proporcionais ao capital, à taxa e ao prazo.",
      "trap": "Usar montante em lugar dos juros ou tratar 2% como 2.",
      "examTip": "Converta a taxa para decimal e calcule primeiro os juros de um mês.",
      "newExample": "Em juros simples, R$ 2.000 a 1% ao mês rendem R$ 20 por mês.",
      "challenge": "Capital de R$ 4.000 a 3% ao mês rende R$ 720. Qual o prazo?",
      "desafioResposta": "6 meses: 720/120.",
      "banca": "FUNDATEC",
      "orgao": "CRT-RS",
      "ano": 2026,
      "prova": "CRT-RS 2026 — Agente Administrativo, código 11",
      "cargo": "Agente Administrativo, código 11",
      "numeroQuestao": 17,
      "fonte": {
        "arquivo": "fundatec-2026-crt-rs-agente-administrativo-prova.pdf",
        "arquivoGabarito": "fundatec-2026-crt-rs-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote6_CRT_questoes(3).txt",
        "pagina": "7",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "B",
        "situacaoTXT": "OFICIAL DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150410/fundatec-2026-crt-rs-tecnico-fiscal-tecnico-em-mecatronica-gabarito.pdf#page=22",
        "conferencia": "Edital 10/2026, Anexo II, código 11, gabarito definitivo (espelho público); resolução independente coincide."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      }
    },
    "optionComments": [
      "Com juros simples, cada mês rende 15.000×0,02=300 reais. Oito meses gerariam R$ 2.400, abaixo dos R$ 2.700 informados.",
      "Pela fórmula J=C·i·t, temos 2.700=15.000×0,02×t=300t. Dividindo por 300, obtém-se t=9 meses.",
      "Dez meses renderiam 10×300=3.000 reais em juros simples, superando em R$ 300 o lucro indicado.",
      "Onze meses produziriam R$ 3.300 de juros, pois a taxa mensal é aplicada sempre ao capital inicial. O lucro real foi de R$ 2.700.",
      "Doze meses renderiam 12×300=3.600 reais, não R$ 2.700. Não é preciso converter a taxa mensal em anual porque o tempo é pedido em meses."
    ]
  },
  "Q-REAL-MAT-L03-0003": {
    "expected": {
      "id": "Q-REAL-MAT-L03-0003",
      "moduleId": "MAT-17",
      "subtopicId": "MAT-17-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Soma dos termos de uma PA",
      "stem": "Assinale a alternativa que indica corretamente a soma dos 50 primeiros termos da progressão a seguir:\n\n9, 13, 17, 21, 25, ...",
      "options": [
        "205.",
        "576.",
        "5.350.",
        "5.450.",
        "10.700."
      ],
      "answer": 2,
      "optionComments": [
        "205 é o último termo, não a soma.",
        "576 não resulta de 25 pares de soma 214.",
        "5.350 é a soma de 50 termos.",
        "5.450 resultaria de usar incorretamente 209 como último termo.",
        "10.700 é o dobro da soma correta: faltou dividir por 2."
      ],
      "explanation": "A razão é 13 − 9 = 4. O 50º termo vale 9 + 49 × 4 = 205. A soma é S₅₀ = 50 × (9 + 205)/2 = 5.350. Pela simetria, há 25 pares somando 214 cada: 25 × 214 = 5.350.",
      "concept": "Soma de PA finita: Sₙ = n(a₁ + aₙ)/2.",
      "trap": "Usar n em vez de n−1 no termo geral ou esquecer a divisão por 2.",
      "examTip": "Calcule o último termo antes de somar.",
      "newExample": "A PA 2, 5, 8, 11 tem soma 4 × (2+11)/2 = 26.",
      "challenge": "Some os 20 primeiros termos da PA 3, 7, 11, ...",
      "desafioResposta": "820: a₂₀=79; S₂₀=20 × 82/2.",
      "banca": "FUNDATEC",
      "orgao": "CRT-RS",
      "ano": 2026,
      "prova": "CRT-RS 2026 — Agente Administrativo, código 11",
      "cargo": "Agente Administrativo, código 11",
      "numeroQuestao": 18,
      "fonte": {
        "arquivo": "fundatec-2026-crt-rs-agente-administrativo-prova.pdf",
        "arquivoGabarito": "fundatec-2026-crt-rs-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote6_CRT_questoes(3).txt",
        "pagina": "7",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "OFICIAL DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150410/fundatec-2026-crt-rs-tecnico-fiscal-tecnico-em-mecatronica-gabarito.pdf#page=22",
        "conferencia": "Edital 10/2026, Anexo II, código 11, gabarito definitivo (espelho público); resolução independente coincide."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      }
    },
    "optionComments": [
      "205 é o quinquagésimo termo, obtido por 9+49×4. A pergunta exige somar todos os cinquenta termos, não identificar apenas o último.",
      "A soma pode ser conferida por 25 pares de termos extremos, cada par somando 9+205=214. Portanto 576 não representa o total.",
      "A razão da PA é 4 e a₅₀=9+49×4=205. A soma é 50(9+205)/2=25×214=5.350.",
      "5.450 surgiria ao usar 209 como último termo, calculando 9+50×4. São apenas 49 intervalos entre o primeiro e o quinquagésimo termo.",
      "10.700 é 50×214, o dobro da soma. O fator 1/2 é indispensável porque cada par de extremos reúne dois termos."
    ]
  },
  "Q-REAL-MAT-L03-0004": {
    "expected": {
      "id": "Q-REAL-MAT-L03-0004",
      "moduleId": "MAT-16",
      "subtopicId": "MAT-16-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "vfseq",
      "difficulty": "media",
      "topic": "Leitura de parábola e vértice",
      "stem": "Analise o gráfico e as assertivas seguintes e assinale V, se verdadeiras, ou F, se falsas.\n\n( ) As raízes dessa função são (-2, -1).\n( ) A função representada no gráfico é f(x) = x² – 4x + 3.\n( ) Os pontos de máximo dessa função são os pontos (1, 0) e (3, 0).\n( ) Essa é uma função quadrática cujo ponto de mínimo é (2, -1).\n\nA ordem correta de preenchimento dos parênteses, de cima para baixo, é:",
      "options": [
        "F – V – F – V.",
        "F – V – V – V.",
        "F – F – F – V.",
        "V – F – F – F.",
        "V – V – V – F."
      ],
      "answer": 0,
      "optionComments": [
        "F–V–F–V: corresponde às quatro verificações.",
        "A terceira assertiva é falsa; os zeros não são máximos.",
        "A segunda é verdadeira, como confirma a fatoração.",
        "A primeira é falsa, enquanto segunda e quarta são verdadeiras.",
        "A primeira e terceira não são verdadeiras, e a quarta é verdadeira."
      ],
      "explanation": "I é falsa: o gráfico corta o eixo x em 1 e 3, não −2 e −1. II é verdadeira: (x−1)(x−3) = x²−4x+3; o intercepto em y é 3, confirmando coeficiente líder 1. III é falsa: (1,0) e (3,0) são zeros, não máximos; a parábola abre para cima e não tem máximo em ℝ. IV é verdadeira: o vértice está em (2,−1); f(2)=−1. Portanto F–V–F–V.",
      "concept": "Parábola: raízes são interseções com eixo x; vértice é extremo; concavidade positiva dá mínimo.",
      "trap": "Confundir raízes com coordenadas do vértice ou pontos de máximo.",
      "examTip": "Confira intercepto em y, zeros e vértice antes de identificar o polinômio.",
      "newExample": "f(x)=(x−2)²−4 tem vértice (2,−4) e raízes 0 e 4.",
      "challenge": "Para f(x)=x²−6x+8, determine as raízes e o mínimo.",
      "desafioResposta": "Raízes 2 e 4; vértice (3,−1).",
      "banca": "FUNDATEC",
      "orgao": "CRT-RS",
      "ano": 2026,
      "prova": "CRT-RS 2026 — Agente Administrativo, código 11",
      "cargo": "Agente Administrativo, código 11",
      "numeroQuestao": 20,
      "fonte": {
        "arquivo": "fundatec-2026-crt-rs-agente-administrativo-prova.pdf",
        "arquivoGabarito": "fundatec-2026-crt-rs-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote6_CRT_questoes(3).txt",
        "pagina": "8",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "OFICIAL DEFINITIVO",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/150410/fundatec-2026-crt-rs-tecnico-fiscal-tecnico-em-mecatronica-gabarito.pdf#page=22",
        "conferencia": "Edital 10/2026, Anexo II, código 11, gabarito definitivo (espelho público); resolução independente coincide.",
        "arquivoImagem": "CRT_pag_08.png"
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_DEFINITIVO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "imagemObrigatoria": true,
      "imagens": [
        {
          "src": "assets/questoes-reais/lote-03/crt-2026-q20-parabola.png",
          "alt": "Gráfico cartesiano de uma parábola com concavidade para cima que cruza o eixo x em 1 e 3, passa por (0,3) e tem vértice em (2,−1).",
          "obrigatoria": true,
          "legenda": "Gráfico original fornecido pelo usuário."
        }
      ]
    },
    "optionComments": [
      "Os dados do gráfico indicam zeros 1 e 3, logo I é falsa. A fatoração (x−1)(x−3) valida II; os zeros não são máximos (III falsa) e o vértice (2,−1) é mínimo (IV verdadeira).",
      "As duas primeiras classificações e a quarta estão adequadas, mas III é falsa: os pontos (1,0) e (3,0) são interceptos do eixo x. A parábola abre para cima.",
      "II não é falsa: expandir (x−1)(x−3) fornece x²−4x+3, coerente também com o intercepto (0,3). I e III são falsas e IV verdadeira.",
      "I deveria ser falsa, pois os zeros são 1 e 3. II é verdadeira pela fatoração; IV é verdadeira porque f(2)=−1 e o coeficiente quadrático é positivo.",
      "I e III são falsas: as raízes são positivas e não constituem máximos. IV é verdadeira porque o vértice é (2,−1). A sequência correta é F–V–F–V."
    ]
  },
  "Q-REAL-MAT-L03-0005": {
    "expected": {
      "id": "Q-REAL-MAT-L03-0005",
      "moduleId": "MAT-24",
      "subtopicId": "MAT-24-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Probabilidade com algarismos distintos",
      "stem": "Considere todos os números naturais de 4 algarismos distintos que podem ser formados com os algarismos 1, 2, 3, 5, 7 e 9. Escolhendo um deles ao acaso, qual é a probabilidade de o número começar por um algarismo ímpar e terminar em 3?",
      "options": [
        "0,16",
        "0,10",
        "0,13",
        "0,20",
        "0,33"
      ],
      "answer": 2,
      "optionComments": [
        "0,16 aproxima 1/6, que considera só o final 3.",
        "0,10 não equivale a 48/360.",
        "0,13 é o arredondamento de 2/15 a duas casas decimais.",
        "0,20 não reflete as 48 possibilidades favoráveis.",
        "0,33 não é a probabilidade conjunta."
      ],
      "explanation": "Total: 6 × 5 × 4 × 3 = 360 números. Fixe o último algarismo em 3, liberando 4 ímpares para o primeiro (1, 5, 7, 9). As duas posições intermediárias têm 4 e 3 opções. Favoráveis = 4 × 4 × 3 = 48. P = 48/360 = 2/15 = 0,1333…, aproximadamente 0,13 a duas casas decimais. Alternativamente, P(final=3)=1/6 e P(início ímpar dado final=3)=4/5.",
      "concept": "Probabilidade clássica: casos favoráveis sobre possíveis, todos equiprováveis.",
      "trap": "Contar o 3 novamente na primeira posição ou supor eventos independentes.",
      "examTip": "Fixe a posição com restrição mais forte e conte as restantes sem repetição.",
      "newExample": "Com dígitos 1,2,3, números distintos de dois algarismos: 6; terminados em 3: 2; P=1/3.",
      "challenge": "Com 1,2,3,4, forme números de dois algarismos distintos. Qual a chance de começar par e terminar em 1?",
      "desafioResposta": "2/12=1/6: 21 e 41.",
      "banca": "COPERVE/UFSC",
      "orgao": "UFSC",
      "ano": 2026,
      "prova": "UFSC 2026 — Assistente em Administração",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 23,
      "fonte": {
        "arquivo": "assistente_em_administracao.pdf",
        "arquivoGabarito": "coperve-ufsc-2026-ufsc-assistente-em-administracao-gabarito(1).pdf",
        "arquivoTranscricao": "Lote6_UFSC_questoes(4).txt",
        "pagina": "12",
        "disciplinaOriginal": "Conhecimentos Gerais",
        "gabaritoTXT": "C",
        "situacaoTXT": "GABARITO DA BANCA (situação definitiva não especificada no PDF)",
        "urlGabaritoConferido": "https://001ddp2026.concursos.ufsc.br/files/2026/05/gabarito_79_assistente_em_administracao.pdf",
        "conferencia": "PDF oficial UFSC, edital 001/2026/DDP, cargo Assistente em Administração; resolução independente coincide; estágio não explicitado."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "A resposta coincide com o PDF oficial da UFSC e a resolução independente. O documento consultado não identifica explicitamente seu estágio preliminar ou definitivo."
    },
    "optionComments": [
      "Fixar o último dígito em 3 tem probabilidade 1/6, próxima de 0,17, mas ainda é preciso exigir início ímpar. A probabilidade conjunta é (1/6)(4/5)=2/15.",
      "0,10 significaria 36 casos favoráveis entre 360. Após fixar o 3, há quatro ímpares iniciais e 4×3 preenchimentos intermediários, totalizando 48 casos.",
      "Há 6×5×4×3=360 números distintos. Com 3 no final, restam quatro ímpares iniciais e 4×3 possibilidades intermediárias; 48/360=2/15≈0,13.",
      "0,20 representa um quinto do total, ou 72 números. A restrição de finalizar em 3 e iniciar com um dos quatro ímpares restantes gera apenas 48.",
      "0,33 aproximaria um terço dos 360 números, cerca de 120. Fixar a última posição em 3 já reduz a 60 números, dos quais 48 começam por ímpar."
    ]
  },
  "Q-REAL-MAT-L03-0006": {
    "expected": {
      "id": "Q-REAL-MAT-L03-0006",
      "moduleId": "MAT-07",
      "subtopicId": "MAT-07-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Produtividade e conversão de tempo",
      "stem": "Em uma gráfica, uma impressora industrial imprime 500 cartazes por hora. Com a instalação de uma nova impressora, observou-se que o tempo gasto para a impressão de 800 cartazes diminuiu em 21 minutos em relação ao tempo da impressora antiga. Quantos cartazes por hora a nova impressora imprime?",
      "options": [
        "640",
        "680",
        "710",
        "620",
        "720"
      ],
      "answer": 0,
      "optionComments": [
        "640 cartazes/hora produz 800 em 75 minutos.",
        "680 produziria 850 em 75 minutos.",
        "710 produziria 887,5 em 75 minutos.",
        "620 produziria 775 em 75 minutos.",
        "720 produziria 900 em 75 minutos."
      ],
      "explanation": "A impressora antiga leva 800/500 = 1,6 h = 96 min. A nova leva 96−21 = 75 min = 1,25 h. Sua produtividade é 800/1,25 = 640 cartazes por hora. Conferência: 640 × 75/60 = 800.",
      "concept": "Produtividade = quantidade/tempo, sempre com unidades coerentes.",
      "trap": "Tratar 1,6 h como 1 h 60 min ou subtrair 21 diretamente de horas.",
      "examTip": "Converta primeiro os tempos para minutos e depois retorne a horas.",
      "newExample": "300 itens em 45 min equivalem a 400 itens/h.",
      "challenge": "Uma máquina produz 900 itens em 90 min. Qual a produção horária?",
      "desafioResposta": "600 itens/h.",
      "banca": "COPERVE/UFSC",
      "orgao": "UFSC",
      "ano": 2026,
      "prova": "UFSC 2026 — Assistente em Administração",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 24,
      "fonte": {
        "arquivo": "assistente_em_administracao.pdf",
        "arquivoGabarito": "coperve-ufsc-2026-ufsc-assistente-em-administracao-gabarito(1).pdf",
        "arquivoTranscricao": "Lote6_UFSC_questoes(4).txt",
        "pagina": "12",
        "disciplinaOriginal": "Conhecimentos Gerais",
        "gabaritoTXT": "A",
        "situacaoTXT": "GABARITO DA BANCA (situação definitiva não especificada no PDF)",
        "urlGabaritoConferido": "https://001ddp2026.concursos.ufsc.br/files/2026/05/gabarito_79_assistente_em_administracao.pdf",
        "conferencia": "PDF oficial UFSC, edital 001/2026/DDP, cargo Assistente em Administração; resolução independente coincide; estágio não explicitado."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "observacaoTecnicaGabarito": "A resposta coincide com o PDF oficial da UFSC e a resolução independente. O documento consultado não identifica explicitamente seu estágio preliminar ou definitivo."
    },
    "optionComments": [
      "A antiga leva 800÷500=1,6 h=96 min. A nova leva 75 min=1,25 h. Dividindo 800 por 1,25, obtemos 640 cartazes por hora.",
      "Uma impressora de 680 cartazes por hora faria 680×1,25=850 cartazes em 75 minutos, acima dos 800 exigidos.",
      "A taxa de 710 produziria 887,5 cartazes em 1,25 hora, incompatível com a tarefa de 800 cartazes no tempo informado.",
      "Se a taxa fosse 620 por hora, em 75 minutos seriam produzidos 620×1,25=775 cartazes, insuficientes para completar o pedido.",
      "A produtividade de 720 por hora produziria 900 cartazes em 75 minutos. Para produzir 800 nesse intervalo, a taxa precisa ser de 640."
    ]
  },
  "Q-REAL-MAT-L03-0007": {
    "expected": {
      "id": "Q-REAL-MAT-L03-0007",
      "moduleId": "MAT-05",
      "subtopicId": "MAT-05-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "afirmacoes",
      "difficulty": "dificil",
      "topic": "Problemas integrados de proporcionalidade, juros, médias e percentuais",
      "stem": "Analise as afirmativas abaixo e assinale a alternativa correta.\nI. Um caminhão possui capacidade máxima de carga equivalente ao transporte de 1.600 caixas de produtos eletrônicos ou 2.000 caixas de produtos têxteis. Sabendo que já foram carregadas 1.240 caixas de produtos eletrônicos, o número máximo de caixas de produtos têxteis que ainda podem ser acrescentadas, sem ultrapassar a capacidade do caminhão, é 450.\nII. Uma dívida no valor de R$ 1.800,00 foi quitada 8 meses após ter sido contraída, gerando R$ 372,00 de juros. Se o cálculo foi realizado pelo regime de juros simples, então a taxa de juros aplicada foi menor do que 28,5% ao ano.\nIII. Em uma instituição de ensino, a média salarial dos professores é de R$ 4.550,00, enquanto a média salarial dos técnicos-administrativos é de R$ 2.950,00. Sabendo-se que a média geral dos salários, considerando ambos os grupos, é de R$ 3.650,00, conclui-se que há mais professores do que técnicos-administrativos na instituição.\nIV. Em um posto de saúde de uma cidade pequena, o número médio de atendimentos aos finais de semana era de 8 pessoas por hora. Após a ampliação da unidade, esse número passou a ser de 5 pessoas por minuto, o que representou um aumento percentual de 3.650% no número de atendimentos.",
      "options": [
        "Somente as afirmativas I e II estão corretas.",
        "Somente as afirmativas I e IV estão corretas.",
        "Somente as afirmativas II e III estão corretas.",
        "Somente as afirmativas I e III estão corretas.",
        "Somente as afirmativas III e IV estão corretas."
      ],
      "answer": 1,
      "optionComments": [
        "II é falsa: a taxa anual simples é 31%.",
        "I e IV são verdadeiras, como mostram as contas com unidades coerentes.",
        "II e III são falsas.",
        "III é falsa; a média geral está mais próxima da média dos técnicos.",
        "III é falsa e IV verdadeira; omite I verdadeira."
      ],
      "explanation": "I: 1.240/1.600 = 0,775 da capacidade; sobra 0,225 × 2.000 = 450 caixas. Verdadeira. II: i mensal=372/(1800×8)=0,025833…; i anual simples=12×i=0,31=31%, não menor que 28,5%. Falsa. III: média ponderada: 4550P+2950T=3650(P+T), logo 900P=700T, P/T=7/9<1; há menos professores. Falsa. IV: 5/min=300/h, aumento=(300−8)/8×100%=3650%. Verdadeira. Apenas I e IV.",
      "concept": "Integração de operações: proporção de capacidade, juros simples, média ponderada e variação percentual.",
      "trap": "Comparar taxas em períodos distintos; calcular aumento como percentual final, não variação.",
      "examTip": "Resolva cada assertiva separadamente e normalize unidades antes de comparar.",
      "newExample": "Se taxas passam de 4/h a 2/min, a taxa final é 120/h e o aumento é 2900%.",
      "challenge": "Uma média ponderada de dois grupos com médias 10 e 20 resulta em 12. Qual grupo é maior?",
      "desafioResposta": "O de média 10: se N e M são os tamanhos, 10N+20M=12(N+M), então N=4M.",
      "banca": "COPERVE/UFSC",
      "orgao": "UFSC",
      "ano": 2026,
      "prova": "UFSC 2026 — Assistente em Administração",
      "cargo": "Assistente em Administração",
      "numeroQuestao": 25,
      "fonte": {
        "arquivo": "assistente_em_administracao.pdf",
        "arquivoGabarito": "coperve-ufsc-2026-ufsc-assistente-em-administracao-gabarito(1).pdf",
        "arquivoTranscricao": "Lote6_UFSC_questoes(4).txt",
        "pagina": "13",
        "disciplinaOriginal": "Conhecimentos Gerais",
        "gabaritoTXT": "B",
        "situacaoTXT": "GABARITO DA BANCA (situação definitiva não especificada no PDF)",
        "urlGabaritoConferido": "https://001ddp2026.concursos.ufsc.br/files/2026/05/gabarito_79_assistente_em_administracao.pdf",
        "conferencia": "PDF oficial UFSC, edital 001/2026/DDP, cargo Assistente em Administração; resolução independente coincide; estágio não explicitado."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      },
      "observacaoTecnicaGabarito": "A resposta coincide com o PDF oficial da UFSC e a resolução independente. O documento consultado não identifica explicitamente seu estágio preliminar ou definitivo."
    },
    "optionComments": [
      "I é verdadeira: sobra 22,5% da capacidade, ou 450 caixas têxteis. II é falsa porque 372/(1.800×8)×12=31% ao ano em juros simples.",
      "I: 360/1.600×2.000=450 caixas. IV: 5 por minuto são 300 por hora, aumento de (300−8)/8×100=3.650%. II dá 31% ao ano e III dá P/T=7/9; ambas falsas.",
      "II resulta em taxa anual simples de 31%, não menor que 28,5%. III também é falsa: 900P=700T implica P/T=7/9, portanto menos professores.",
      "I é verdadeira pelo cálculo de capacidade, mas III é falsa: 4.550P+2.950T=3.650(P+T) implica 900P=700T, logo P é menor que T.",
      "IV é verdadeira após converter 5 atendimentos por minuto em 300 por hora. III é falsa porque a média geral está mais próxima do salário dos técnicos, indicando maior quantidade deles."
    ]
  },
  "Q-REAL-RAC-L01-0001": {
    "expected": {
      "id": "Q-REAL-RAC-L01-0001",
      "moduleId": "RAC-05",
      "subtopicId": "RAC-05-001",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Negação da conjunção (De Morgan)",
      "stem": "Nos sistemas computacionais e na modelagem de processos, é comum utilizar raciocínio lógico para representar condições de funcionamento e analisar situações simultâneas. A compreensão das leis de equivalência é essencial para simplificar diagnósticos e garantir decisões consistentes em ambientes informatizados.\n\nConsidere as proposições:\n● P: “O servidor está ativo”\n● Q: “O sistema está disponível”\n\nQual alternativa representa corretamente a negação da afirmação composta “O servidor está ativo e o sistema está disponível”?",
      "options": [
        "O servidor não está ativo ou o sistema não está disponível",
        "O servidor não está ativo e o sistema não está disponível",
        "O servidor está ativo ou o sistema está disponível",
        "O servidor não está ativo ou o sistema não está disponível, mas nunca ambos ao mesmo tempo"
      ],
      "answer": 0,
      "optionComments": [
        "Correta: nega os dois componentes e troca E por OU inclusivo.",
        "Exige que ambas sejam falsas; falha quando só uma é falsa.",
        "Não nega nenhum dos componentes.",
        "O OU exclusivo rejeita a situação em que ambas são falsas, que deveria satisfazer a negação."
      ],
      "explanation": "Se P significa servidor ativo e Q sistema disponível, a afirmação é P ∧ Q. Sua negação é ¬(P ∧ Q) ≡ ¬P ∨ ¬Q. Ela é verdadeira quando pelo menos uma proposição é falsa, inclusive quando ambas são falsas.",
      "concept": "Lei de De Morgan para a conjunção.",
      "trap": "Trocar E por OU sem negar cada componente ou usar OU exclusivo.",
      "examTip": "Teste o caso P falso e Q falso.",
      "newExample": "A negação de “leu e assinou” é “não leu ou não assinou”.",
      "challenge": "Negue: “a sala está aberta e a luz está acesa”.",
      "desafioResposta": "A sala não está aberta ou a luz não está acesa.",
      "banca": "IPEFAE",
      "orgao": "Centro Universitário das Faculdades Associadas de Ensino (UNIFAE/SP)",
      "ano": 2026,
      "prova": "UNIFAE 2026 — Agente Administrativo (02-M.3)",
      "cargo": "Agente Administrativo (02-M.3)",
      "numeroQuestao": 11,
      "fonte": {
        "arquivo": "ipefae-2026-unifae-sp-agente-administrativo-prova.pdf",
        "arquivoGabarito": "ipefae-2026-unifae-sp-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote4_UNIFAE_questoes(3).txt",
        "pagina": "3",
        "versao": "Agente Administrativo, 02-M.3",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "A",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://fae.br/novo/wp-content/uploads/2026/05/FAEC01026-Gabarito_01_Provisorio.pdf",
        "urlRecursos": "https://anexos-r2.selecao.net.br/uploads/268/concursos/263/anexos/9b4d553f-6329-4598-8842-b630fde2979e.pdf",
        "conferencia": "Gabarito oficial provisório, cargo 02-M.3, concorda com a resolução e com o TXT; pareceres públicos de recursos consultados. A edição definitiva integral não foi obtida."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_PRELIMINAR",
        "gabaritoOficial": 0,
        "resolucaoIndex": 0
      },
      "observacaoTecnicaGabarito": "O TXT informa gabarito definitivo. A resposta coincide com a resolução independente e o gabarito oficial provisório consultado; a edição definitiva integral não foi obtida. Mantida a indicação de provisório por cautela."
    },
    "optionComments": [
      "P∧Q é verdadeira somente quando ambos são verdadeiros. Pela lei de De Morgan, ¬(P∧Q)=¬P∨¬Q, verdadeira quando ao menos um falha, inclusive ambos.",
      "¬P∧¬Q exige que servidor e sistema estejam simultaneamente indisponíveis. Se apenas P for falsa e Q verdadeira, a negação da original já é verdadeira, mas esta opção é falsa.",
      "P∨Q não nega nenhuma proposição. Por exemplo, quando ambos são verdadeiros, a disjunção é verdadeira, enquanto a negação de P∧Q é falsa.",
      "A expressão usa OU exclusivo, que é falso quando as duas negações são verdadeiras. A negação da conjunção também deve ser verdadeira quando servidor e sistema falham juntos."
    ]
  },
  "Q-REAL-RAC-L01-0002": {
    "expected": {
      "id": "Q-REAL-RAC-L01-0002",
      "moduleId": "RAC-04",
      "subtopicId": "RAC-04-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Contrapositiva",
      "stem": "Em editais de fomento à pesquisa, é comum que sejam estabelecidos critérios condicionais rigorosos para a avaliação de projetos, relacionando requisitos de mérito a desdobramentos administrativos. A interpretação correta dessas condições, sob a ótica da lógica formal, assegura previsibilidade e transparência nas decisões institucionais. Um edital estabelece a premissa: “Se o projeto possui impacto social comprovado, então ele é aprovado na primeira fase de avaliação”. Considerando que essa condicional é verdadeira, assinale a alternativa que apresenta uma equivalente à proposição dada.",
      "options": [
        "Se um projeto foi aprovado na primeira fase, então ele obrigatoriamente possui impacto social comprovado.",
        "Se um projeto não possui impacto social comprovado, então ele certamente não será aprovado na primeira fase.",
        "Se um projeto não foi aprovado na primeira fase, então é correto afirmar que ele não possui impacto social comprovado.",
        "A aprovação na primeira fase é a única condição suficiente para garantir que o projeto possua impacto social."
      ],
      "answer": 2,
      "optionComments": [
        "Q → P é a recíproca, não uma equivalência geral.",
        "¬P → ¬Q é a inversa, também não equivalente em geral.",
        "¬Q → ¬P é a contrapositiva, logicamente equivalente.",
        "Trata a aprovação como suficiente para o impacto, invertendo a implicação."
      ],
      "explanation": "Se P = impacto comprovado e Q = aprovação, P → Q é equivalente a ¬Q → ¬P. A contrapositiva é falsa exatamente quando Q é falso e P verdadeiro, o mesmo caso que torna a original falsa. Portanto, a alternativa que nega a aprovação e o impacto é equivalente.",
      "concept": "Contraposição: inverter a ordem e negar antecedente e consequente.",
      "trap": "Confundir contrapositiva com recíproca ou inversa.",
      "examTip": "Leia a condicional como condição suficiente, não como bicondicional.",
      "newExample": "Se é múltiplo de 4, é par. Se não é par, não é múltiplo de 4.",
      "challenge": "Qual a contrapositiva de “se chove, o solo fica molhado”?",
      "desafioResposta": "Se o solo não fica molhado, então não chove.",
      "banca": "IPEFAE",
      "orgao": "Centro Universitário das Faculdades Associadas de Ensino (UNIFAE/SP)",
      "ano": 2026,
      "prova": "UNIFAE 2026 — Agente Administrativo (02-M.3)",
      "cargo": "Agente Administrativo (02-M.3)",
      "numeroQuestao": 12,
      "fonte": {
        "arquivo": "ipefae-2026-unifae-sp-agente-administrativo-prova.pdf",
        "arquivoGabarito": "ipefae-2026-unifae-sp-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote4_UNIFAE_questoes(3).txt",
        "pagina": "4",
        "versao": "Agente Administrativo, 02-M.3",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://fae.br/novo/wp-content/uploads/2026/05/FAEC01026-Gabarito_01_Provisorio.pdf",
        "urlRecursos": "https://anexos-r2.selecao.net.br/uploads/268/concursos/263/anexos/9b4d553f-6329-4598-8842-b630fde2979e.pdf",
        "conferencia": "Gabarito oficial provisório, cargo 02-M.3, concorda com a resolução e com o TXT; pareceres públicos de recursos consultados. A edição definitiva integral não foi obtida."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_PRELIMINAR",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "O TXT informa gabarito definitivo. A resposta coincide com a resolução independente e o gabarito oficial provisório consultado; a edição definitiva integral não foi obtida. Mantida a indicação de provisório por cautela."
    },
    "optionComments": [
      "A expressão Q→P é a recíproca de P→Q. Se um projeto sem impacto for aprovado por outro motivo, a original permanece verdadeira e a recíproca torna-se falsa.",
      "¬P→¬Q é a inversa da condicional. A ausência de impacto não impede necessariamente aprovação por outro critério; a premissa não estabelece essa conclusão.",
      "A contrapositiva de P→Q é ¬Q→¬P. Ambas são falsas exatamente no caso P verdadeira e Q falsa; por isso são logicamente equivalentes.",
      "Tratar aprovação como condição suficiente para impacto inverte a implicação para Q→P. A premissa só estabelece impacto como condição suficiente para aprovação, não o contrário."
    ]
  },
  "Q-REAL-RAC-L01-0003": {
    "expected": {
      "id": "Q-REAL-RAC-L01-0003",
      "moduleId": "RAC-06",
      "subtopicId": "RAC-06-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Modus tollens com condições encadeadas",
      "stem": "Nos sistemas de controle administrativo, fluxogramas e cadeias de condições lógicas são utilizados para determinar a tramitação de processos internos. A análise rigorosa dessas relações permite inferir conclusões válidas a partir da negação de consequências, utilizando o raciocínio dedutivo como ferramenta essencial para auditoria e tomada de decisão organizacional.\n\nConsidere as seguintes premissas:\n● Se um processo é urgente, então ele é prioritário.\n● Se um processo é prioritário, então ele é analisado no mesmo dia.\n\nConstatou-se que um determinado processo não foi analisado no mesmo dia. A partir dessas informações, qual conclusão é logicamente obrigatória?",
      "options": [
        "O processo é urgente.",
        "O processo é prioritário.",
        "O processo não é prioritário.",
        "O processo é urgente e prioritário."
      ],
      "answer": 2,
      "optionComments": [
        "Urgência implicaria prioridade e análise no dia, contrariando ¬D.",
        "Prioridade implicaria análise no dia, contrariando ¬D.",
        "De P → D e ¬D segue ¬P, por modus tollens.",
        "Afirmar urgência e prioridade contradiz a consequência observada."
      ],
      "explanation": "Se U = urgente, P = prioritário e D = analisado no dia, temos U → P e P → D. Como ¬D, pela contrapositiva de P → D segue ¬P. Pela contrapositiva de U → P segue ainda ¬U. Entre as opções, “O processo não é prioritário” é a conclusão obrigatória.",
      "concept": "Modus tollens: P → Q, ¬Q, logo ¬P.",
      "trap": "Negar uma premissa arbitrariamente ou afirmar o antecedente.",
      "examTip": "Comece pela consequência negada e retroceda na cadeia.",
      "newExample": "Se autorizado, entra; se entra, registra presença. Sem registro, não entrou nem foi autorizado (pelas premissas).",
      "challenge": "Se aprovado, recebe certificado. Não recebeu certificado. O que segue?",
      "desafioResposta": "Não foi aprovado, dadas as premissas.",
      "banca": "IPEFAE",
      "orgao": "Centro Universitário das Faculdades Associadas de Ensino (UNIFAE/SP)",
      "ano": 2026,
      "prova": "UNIFAE 2026 — Agente Administrativo (02-M.3)",
      "cargo": "Agente Administrativo (02-M.3)",
      "numeroQuestao": 14,
      "fonte": {
        "arquivo": "ipefae-2026-unifae-sp-agente-administrativo-prova.pdf",
        "arquivoGabarito": "ipefae-2026-unifae-sp-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote4_UNIFAE_questoes(3).txt",
        "pagina": "5",
        "versao": "Agente Administrativo, 02-M.3",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://fae.br/novo/wp-content/uploads/2026/05/FAEC01026-Gabarito_01_Provisorio.pdf",
        "urlRecursos": "https://anexos-r2.selecao.net.br/uploads/268/concursos/263/anexos/9b4d553f-6329-4598-8842-b630fde2979e.pdf",
        "conferencia": "Gabarito oficial provisório, cargo 02-M.3, concorda com a resolução e com o TXT; pareceres públicos de recursos consultados. A edição definitiva integral não foi obtida."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_PRELIMINAR",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "O TXT informa gabarito definitivo. A resposta coincide com a resolução independente e o gabarito oficial provisório consultado; a edição definitiva integral não foi obtida. Mantida a indicação de provisório por cautela."
    },
    "optionComments": [
      "Se o processo fosse urgente, seria prioritário e, consequentemente, analisado no mesmo dia. Como não houve análise no dia, urgência é incompatível com as premissas.",
      "Prioridade implica análise no mesmo dia. A constatação de não análise é a negação do consequente, portanto impede concluir prioridade e permite inferir sua negação.",
      "De P→D e ¬D, aplica-se modus tollens e obtém-se ¬P. Também se pode inferir ¬U pela primeira premissa, mas a alternativa disponível é a não prioridade.",
      "Urgência e prioridade juntas implicariam necessariamente análise no mesmo dia. Como essa consequência é falsa, a conjunção proposta não pode ser verdadeira."
    ]
  },
  "Q-REAL-RAC-L01-0004": {
    "expected": {
      "id": "Q-REAL-RAC-L01-0004",
      "moduleId": "RAC-07",
      "subtopicId": "RAC-07-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "dificil",
      "topic": "Inclusão-exclusão de três conjuntos",
      "stem": "Pesquisas acadêmicas que envolvem múltiplas variáveis, como a proficiência linguística em programas de pós- graduação, utilizam conceitos da Teoria dos Conjuntos para organizar e interpretar dados complexos. O Princípio da Inclusão-Exclusão é uma ferramenta fundamental para identificar interseções entre grupos e calcular a parcela da população que não se enquadra em nenhuma das categorias avaliadas. Em uma amostra de 120 alunos, os dados revelaram: 10 dominam Inglês, Espanhol e Francês; 25 dominam Inglês e Espanhol; 18 dominam Inglês e Francês; 15 dominam Espanhol e Francês; 60 dominam Inglês; 50 dominam Espanhol; e 40 dominam Francês. Considerando essas informações, o número de alunos que não possui proficiência em nenhum dos três idiomas avaliados é",
      "options": [
        "12",
        "15",
        "18",
        "22"
      ],
      "answer": 2,
      "optionComments": [
        "12 implicaria união de 108, incompatível com inclusão-exclusão.",
        "15 implicaria união de 105, incompatível com as interseções dadas.",
        "18 = 120 − 102, correto.",
        "22 implicaria união de 98, incorreta."
      ],
      "explanation": "Some as quantidades individuais: 60 + 50 + 40 = 150. Subtraia as três interseções duas a duas: 25 + 18 + 15 = 58. Some de volta a interseção tripla (10), descontada em excesso: união = 150 − 58 + 10 = 102. Fora da união: 120 − 102 = 18. Conferência por regiões: somente I = 27, somente E = 20, somente F = 17; pares exclusivos = 15, 8 e 5; tripla = 10. Soma = 102.",
      "concept": "Inclusão-exclusão para três conjuntos. As interseções de dois incluem os elementos em três, salvo indicação em contrário.",
      "trap": "Não recolocar a interseção tripla ou contar alunos duas vezes.",
      "examTip": "Comece pelo centro de um diagrama de Venn se quiser conferir regiões exclusivas.",
      "newExample": "Em 50 pessoas, 30 têm A e 25 têm B, 10 têm ambos. A união tem 45 e 5 não têm nenhum.",
      "challenge": "Em 80 pessoas, 35 têm A, 30 têm B e 10 ambos. Quantas não têm nenhum?",
      "desafioResposta": "25: 80 − (35 + 30 − 10).",
      "banca": "IPEFAE",
      "orgao": "Centro Universitário das Faculdades Associadas de Ensino (UNIFAE/SP)",
      "ano": 2026,
      "prova": "UNIFAE 2026 — Agente Administrativo (02-M.3)",
      "cargo": "Agente Administrativo (02-M.3)",
      "numeroQuestao": 15,
      "fonte": {
        "arquivo": "ipefae-2026-unifae-sp-agente-administrativo-prova.pdf",
        "arquivoGabarito": "ipefae-2026-unifae-sp-agente-administrativo-gabarito.pdf",
        "arquivoTranscricao": "Lote4_UNIFAE_questoes(3).txt",
        "pagina": "5, 6",
        "versao": "Agente Administrativo, 02-M.3",
        "disciplinaOriginal": "Matemática e Raciocínio Lógico",
        "gabaritoTXT": "C",
        "situacaoTXT": "DEFINITIVO",
        "urlGabaritoConferido": "https://fae.br/novo/wp-content/uploads/2026/05/FAEC01026-Gabarito_01_Provisorio.pdf",
        "urlRecursos": "https://anexos-r2.selecao.net.br/uploads/268/concursos/263/anexos/9b4d553f-6329-4598-8842-b630fde2979e.pdf",
        "conferencia": "Gabarito oficial provisório, cargo 02-M.3, concorda com a resolução e com o TXT; pareceres públicos de recursos consultados. A edição definitiva integral não foi obtida."
      },
      "embaralharAlternativas": true,
      "revisao": {
        "status": "OFICIAL_PRELIMINAR",
        "gabaritoOficial": 2,
        "resolucaoIndex": 2
      },
      "observacaoTecnicaGabarito": "O TXT informa gabarito definitivo. A resposta coincide com a resolução independente e o gabarito oficial provisório consultado; a edição definitiva integral não foi obtida. Mantida a indicação de provisório por cautela."
    },
    "optionComments": [
      "Se 12 alunos não dominassem idioma algum, a união teria 108 alunos. Inclusão-exclusão fornece 60+50+40−25−18−15+10=102, incompatível com 108.",
      "Quinze alunos fora da união significariam 105 dentro dela. As interseções duas a duas e tripla fornecem exatamente 102, logo o complemento é 18.",
      "Somam-se 150 matrículas nos três idiomas, subtraem-se 58 interseções duplas e recolocam-se 10 da tripla. A união é 102; 120−102=18 alunos.",
      "Vinte e dois alunos sem idioma implicariam união de 98. A união correta é 150−58+10=102, então o complemento tem quatro alunos a menos que essa alternativa."
    ]
  },
  "Q-REAL-RAC-L01-0005": {
    "expected": {
      "id": "Q-REAL-RAC-L01-0005",
      "moduleId": "RAC-03",
      "subtopicId": "RAC-03-003",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "afirmacoes",
      "difficulty": "media",
      "topic": "Tautologia, contradição e contingência",
      "stem": "Acerca dos conceitos fundamentais de lógica sentencial, analise as assertivas a seguir.\nI. Uma tautologia é uma proposição composta cujos valores lógicos são sempre verdadeiros, independentemente das valorações das proposições simples que a compõem.\nII. Uma contradição é uma proposição composta cujos valores lógicos são sempre falsos, independentemente das valorações das proposições simples que a compõem.\nIII. Qualquer proposição composta que não seja tautologia nem contradição é denominada contingência.\n\nSobre as assertivas, estão CORRETAS apenas:",
      "options": [
        "I",
        "II",
        "I e II",
        "nenhuma está correta",
        "todas estão corretas"
      ],
      "answer": 4,
      "optionComments": [
        "I é verdadeira, mas II e III também são.",
        "II é verdadeira, mas I e III também são.",
        "I e II são verdadeiras, porém III também é.",
        "As três definições estão corretas.",
        "Todas as três assertivas são verdadeiras."
      ],
      "explanation": "I é verdadeira: tautologia tem valor V em todas as valorações. II é verdadeira: contradição tem F em todas. III é verdadeira: quando há linhas V e linhas F, a proposição é contingência. Assim as três assertivas estão corretas.",
      "concept": "Classificação pelo conjunto de resultados da tabela-verdade.",
      "trap": "Confundir uma proposição falsa em uma linha com contradição.",
      "examTip": "Toda linha V: tautologia; toda linha F: contradição; mistura: contingência.",
      "newExample": "P ∨ ¬P é tautologia; P ∧ ¬P é contradição; P ∧ Q é contingência.",
      "challenge": "Classifique P → P.",
      "desafioResposta": "Tautologia: é V tanto para P verdadeiro quanto falso.",
      "banca": "DEPSEC/UNIFAP",
      "orgao": "Universidade Federal do Amapá (UNIFAP)",
      "ano": 2026,
      "prova": "UNIFAP 2026 — Assistente em Administração (cargo 108)",
      "cargo": "Assistente em Administração (cargo 108)",
      "numeroQuestao": 36,
      "fonte": {
        "arquivo": "depsec-2026-unifap-assistente-em-administracao-prova.pdf",
        "arquivoGabarito": "depsec-2026-unifap-assistente-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote4_UNIFAP_questoes(3).txt",
        "pagina": "14",
        "versao": "Tipo 1 Branco",
        "disciplinaOriginal": "Conhecimentos Específicos",
        "gabaritoTXT": "E",
        "situacaoTXT": "NÃO INFORMADO (arquivo não declara preliminar/definitivo)",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/155122/depsec-2026-unifap-assistente-em-administracao-gabarito.pdf#page=2",
        "conferencia": "Espelho documental, cargo 108, p. 2; contém anulações, não declara expressamente o estágio."
      },
      "embaralharAlternativas": true,
      "observacaoTecnicaGabarito": "A resposta técnica coincide com o gabarito do cargo 108 no espelho documental consultado; o documento não identifica expressamente o estágio preliminar ou definitivo.",
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 4,
        "resolucaoIndex": 4
      }
    },
    "optionComments": [
      "I é verdadeira, pois tautologia tem valor verdadeiro em todas as linhas da tabela-verdade. II e III também são verdadeiras e não podem ser omitidas.",
      "II define corretamente contradição como sempre falsa. I define tautologia e III define contingência, de modo que escolher somente II é insuficiente.",
      "I e II definem os dois casos constantes da tabela-verdade. III também é verdadeira: uma fórmula que apresenta resultados verdadeiros e falsos é contingente.",
      "As três assertivas correspondem à classificação exaustiva das fórmulas proposicionais: sempre verdadeira, sempre falsa ou verdadeira em algumas valorações e falsa em outras.",
      "I é tautologia, II é contradição e III é contingência. Exemplos respectivos são P∨¬P, P∧¬P e P∧Q. Todas as definições estão corretas."
    ]
  },
  "Q-REAL-RAC-L01-0006": {
    "expected": {
      "id": "Q-REAL-RAC-L01-0006",
      "moduleId": "RAC-02",
      "subtopicId": "RAC-02-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "afirmacoes",
      "difficulty": "media",
      "topic": "Conectivos e negação da condicional",
      "stem": "Sobre frases lógicas e seus significados, analise as afirmações abaixo.\nI. A frase “João estudou e fez a prova” só será verdadeira quando as duas partes forem verdadeiras.\nII. A frase “João estudou ou fez a prova” só será falsa quando as duas partes forem falsas.\nIII. A frase “Se João estudou, então fez a prova” só será falsa quando João realmente estudou, mas não fez a prova.\nIV. A frase “Não é verdade que: ‘se João estudou, então fez a prova’” significa a mesma coisa que “João não estudou ou fez a prova”.\n\nSobre as afirmações, estão CORRETAS:",
      "options": [
        "apenas I e II.",
        "apenas I, II e IV.",
        "apenas II e III.",
        "I, II e III.",
        "Todas estão corretas."
      ],
      "answer": 3,
      "optionComments": [
        "Omitiu III, verdadeira.",
        "Inclui IV, falsa, e omite III.",
        "Omitiu I, verdadeira.",
        "I, II e III são verdadeiras e IV é falsa.",
        "IV é falsa."
      ],
      "explanation": "I: P ∧ Q só é V se ambos V. II: P ∨ Q inclusivo só é F se ambos F. III: P → Q só é F quando P = V e Q = F. IV é falsa: a negação da condicional é P ∧ ¬Q; ¬P ∨ Q equivale à própria condicional. Logo I, II e III.",
      "concept": "Conjunção, disjunção inclusiva, implicação e sua negação.",
      "trap": "Confundir a equivalência da condicional com a sua negação.",
      "examTip": "Escreva P → Q ≡ ¬P ∨ Q antes de negar.",
      "newExample": "“Se estuda, passa” equivale a “não estuda ou passa”; sua negação é “estuda e não passa”.",
      "challenge": "Negue “se leu, compreendeu”.",
      "desafioResposta": "Leu e não compreendeu.",
      "banca": "DEPSEC/UNIFAP",
      "orgao": "Universidade Federal do Amapá (UNIFAP)",
      "ano": 2026,
      "prova": "UNIFAP 2026 — Assistente em Administração (cargo 108)",
      "cargo": "Assistente em Administração (cargo 108)",
      "numeroQuestao": 37,
      "fonte": {
        "arquivo": "depsec-2026-unifap-assistente-em-administracao-prova.pdf",
        "arquivoGabarito": "depsec-2026-unifap-assistente-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote4_UNIFAP_questoes(3).txt",
        "pagina": "14",
        "versao": "Tipo 1 Branco",
        "disciplinaOriginal": "Conhecimentos Específicos",
        "gabaritoTXT": "D",
        "situacaoTXT": "NÃO INFORMADO (arquivo não declara preliminar/definitivo)",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/155122/depsec-2026-unifap-assistente-em-administracao-gabarito.pdf#page=2",
        "conferencia": "Espelho documental, cargo 108, p. 2; contém anulações, não declara expressamente o estágio."
      },
      "embaralharAlternativas": true,
      "observacaoTecnicaGabarito": "A resposta técnica coincide com o gabarito do cargo 108 no espelho documental consultado; o documento não identifica expressamente o estágio preliminar ou definitivo.",
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 3,
        "resolucaoIndex": 3
      }
    },
    "optionComments": [
      "I e II são verdadeiras pelas tabelas da conjunção e disjunção inclusiva. III também é verdadeira: a implicação só é falsa quando antecedente é verdadeiro e consequente falso.",
      "I e II estão corretas, mas IV confunde a equivalência P→Q≡¬P∨Q com sua negação. A negação é P∧¬Q; III também deve ser incluída.",
      "II e III são verdadeiras, porém I também: P∧Q só é verdadeira quando as duas proposições componentes são verdadeiras.",
      "I: conjunção exige dois valores V. II: disjunção inclusiva só é F com dois F. III: condicional só é F no caso V→F. IV é falsa porque negação da condicional é P∧¬Q.",
      "IV torna a combinação incorreta: ¬P∨Q é a própria condicional P→Q, não sua negação. Para negá-la, afirma-se o antecedente e nega-se o consequente."
    ]
  },
  "Q-REAL-RAC-L01-0007": {
    "expected": {
      "id": "Q-REAL-RAC-L01-0007",
      "moduleId": "RAC-06",
      "subtopicId": "RAC-06-005",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Validade por impossibilidade de contraexemplo",
      "stem": "Com base nos conceitos de validade de argumento apresentados no livro, examine o seguinte argumento:\n\nPremissa 1: Ana é servidora ou Ana é professora. Premissa 2: Ana não é professora. Conclusão: Ana é servidora.\n\nAssinale a alternativa que apresenta a justificativa CORRETA para a validade ou invalidade desse argumento.",
      "options": [
        "O argumento é inválido, pois as premissas são falsas e não garantem a conclusão.",
        "O argumento é válido pelo primeiro caso de validade: a veracidade das premissas é incompatível com a falsidade da conclusão.",
        "O argumento é inválido porque a conclusão somente seria garantida se ambas as premissas fossem simultaneamente verdadeiras e falsas.",
        "O argumento é válido apenas se Ana for, ao mesmo tempo, servidora e professora.",
        "O argumento é inválido porque a disjunção na premissa 1 exige que ambas as proposições sejam verdadeiras para garantir a conclusão."
      ],
      "answer": 1,
      "optionComments": [
        "A verdade factual das premissas não é requisito para validade lógica.",
        "Correta: premissas verdadeiras não podem coexistir com conclusão falsa.",
        "Premissas não precisam ser simultaneamente verdadeiras e falsas.",
        "A segunda premissa nega que Ana seja professora.",
        "OU inclusivo exige pelo menos um componente verdadeiro, não ambos."
      ],
      "explanation": "Se S representa servidora e P professora, as premissas são S ∨ P e ¬P. Com P falsa, a disjunção só é verdadeira quando S é verdadeira. Não existe valoração em que ambas as premissas sejam verdadeiras e a conclusão falsa. É o silogismo disjuntivo.",
      "concept": "Validade: inexiste caso com premissas verdadeiras e conclusão falsa.",
      "trap": "Confundir validade com a verdade factual do argumento.",
      "examTip": "Tente construir um contraexemplo mantendo as premissas verdadeiras.",
      "newExample": "O arquivo está na gaveta ou na pasta. Não está na pasta. Logo está na gaveta.",
      "challenge": "R ∨ S e ¬R. Qual conclusão segue?",
      "desafioResposta": "S, por silogismo disjuntivo.",
      "banca": "DEPSEC/UNIFAP",
      "orgao": "Universidade Federal do Amapá (UNIFAP)",
      "ano": 2026,
      "prova": "UNIFAP 2026 — Assistente em Administração (cargo 108)",
      "cargo": "Assistente em Administração (cargo 108)",
      "numeroQuestao": 38,
      "fonte": {
        "arquivo": "depsec-2026-unifap-assistente-em-administracao-prova.pdf",
        "arquivoGabarito": "depsec-2026-unifap-assistente-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote4_UNIFAP_questoes(3).txt",
        "pagina": "15",
        "versao": "Tipo 1 Branco",
        "disciplinaOriginal": "Conhecimentos Específicos",
        "gabaritoTXT": "B",
        "situacaoTXT": "NÃO INFORMADO (arquivo não declara preliminar/definitivo)",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/155122/depsec-2026-unifap-assistente-em-administracao-gabarito.pdf#page=2",
        "conferencia": "Espelho documental, cargo 108, p. 2; contém anulações, não declara expressamente o estágio."
      },
      "embaralharAlternativas": true,
      "observacaoTecnicaGabarito": "A resposta técnica coincide com o gabarito do cargo 108 no espelho documental consultado; o documento não identifica expressamente o estágio preliminar ou definitivo.",
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 1,
        "resolucaoIndex": 1
      }
    },
    "optionComments": [
      "Validade não exige que as premissas sejam fatos comprovadamente verdadeiros. Exige que não possam ser simultaneamente verdadeiras com conclusão falsa, o que ocorre neste silogismo disjuntivo.",
      "Com S∨P verdadeira e ¬P verdadeira, P é falsa. Para a disjunção permanecer verdadeira, S precisa ser verdadeira; não existe contraexemplo com premissas verdadeiras e conclusão falsa.",
      "Uma proposição não precisa ser verdadeira e falsa simultaneamente. O teste de validade procura uma valoração em que todas as premissas sejam verdadeiras e a conclusão falsa.",
      "Se Ana fosse professora, a segunda premissa seria falsa. A conclusão decorre justamente de excluir P da disjunção S∨P, sem exigir que ambas sejam verdadeiras.",
      "Disjunção inclusiva exige pelo menos uma proposição verdadeira, não ambas. Como professora é falsa pela segunda premissa, servidora deve ser verdadeira."
    ]
  },
  "Q-REAL-RAC-L01-0009": {
    "expected": {
      "id": "Q-REAL-RAC-L01-0009",
      "moduleId": "RAC-06",
      "subtopicId": "RAC-06-004",
      "tipo": "REAL",
      "origem": "REAL",
      "type": "classica",
      "difficulty": "media",
      "topic": "Falácias da negação do antecedente e afirmação do consequente",
      "stem": "Acerca dos critérios de validade de argumentos examine os dois argumentos a seguir: Argumento I P1: Toda pessoa saudável pratica esportes. P2: Alberto não é uma pessoa saudável. Conclusão: Alberto não pratica esportes. Argumento II P1: Toda pessoa saudável pratica esportes. P2: Alberto pratica esportes. Conclusão: Alberto é saudável.\n\nCom base nas regras de validade de argumentos apresentados, assinale a alternativa CORRETA.",
      "options": [
        "Ambos os argumentos são válidos, pois as premissas levam necessariamente às conclusões apresentadas.",
        "O Argumento I é válido e o Argumento II é inválido, pois apenas o primeiro respeita a estrutura do silogismo categórico.",
        "O Argumento I é inválido e o Argumento II é válido, pois apenas o segundo garante a verdade da conclusão, a partir da verdade das premissas.",
        "Ambos os argumentos são inválidos, pois nenhum deles possui premissas verdadeiras.",
        "O Argumento I é inválido porque mesmo que as premissas P1 e P2 sejam verdadeiras, isso não acarreta necessariamente a verdade da conclusão; o Argumento II também é inválido pelo mesmo motivo."
      ],
      "answer": 4,
      "optionComments": [
        "Os dois têm contraexemplo, portanto não são válidos.",
        "O primeiro também é inválido, por negação do antecedente.",
        "O segundo também é inválido, por afirmação do consequente.",
        "A validade é estrutural, não depende de as premissas serem factualmente verdadeiras.",
        "Correta: em ambos, as premissas verdadeiras não garantem a conclusão."
      ],
      "explanation": "Se S = saudável e E = pratica esportes, a premissa universal dá S → E. Argumento I: ¬S não implica ¬E (negação do antecedente). Argumento II: E não implica S (afirmação do consequente). Contraexemplo lógico para ambos: S = F e E = V. Nesse caso, a implicação é verdadeira, as segundas premissas são verdadeiras e as respectivas conclusões são falsas. Logo ambos inválidos.",
      "concept": "Falácias relativas à condicional.",
      "trap": "Confundir P → Q com P ↔ Q.",
      "examTip": "Teste P falso e Q verdadeiro para identificar ambas as falácias.",
      "newExample": "Se é quadrado, é retângulo. Um retângulo pode não ser quadrado.",
      "challenge": "Se é múltiplo de 6, é par. É par. Podemos concluir que é múltiplo de 6?",
      "desafioResposta": "Não: 8 é par e não é múltiplo de 6.",
      "banca": "DEPSEC/UNIFAP",
      "orgao": "Universidade Federal do Amapá (UNIFAP)",
      "ano": 2026,
      "prova": "UNIFAP 2026 — Assistente em Administração (cargo 108)",
      "cargo": "Assistente em Administração (cargo 108)",
      "numeroQuestao": 40,
      "fonte": {
        "arquivo": "depsec-2026-unifap-assistente-em-administracao-prova.pdf",
        "arquivoGabarito": "depsec-2026-unifap-assistente-em-administracao-gabarito.pdf",
        "arquivoTranscricao": "Lote4_UNIFAP_questoes(3).txt",
        "pagina": "15",
        "versao": "Tipo 1 Branco",
        "disciplinaOriginal": "Conhecimentos Específicos",
        "gabaritoTXT": "E",
        "situacaoTXT": "NÃO INFORMADO (arquivo não declara preliminar/definitivo)",
        "urlGabaritoConferido": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/155122/depsec-2026-unifap-assistente-em-administracao-gabarito.pdf#page=2",
        "conferencia": "Espelho documental, cargo 108, p. 2; contém anulações, não declara expressamente o estágio."
      },
      "embaralharAlternativas": true,
      "observacaoTecnicaGabarito": "A resposta técnica coincide com o gabarito do cargo 108 no espelho documental consultado; o documento não identifica expressamente o estágio preliminar ou definitivo.",
      "revisao": {
        "status": "OFICIAL_STATUS_NAO_INFORMADO",
        "gabaritoOficial": 4,
        "resolucaoIndex": 4
      }
    },
    "optionComments": [
      "Nenhum argumento é válido: S→E não permite inferir ¬E a partir de ¬S, nem S a partir de E. Ambos admitem S falsa e E verdadeira.",
      "O argumento I comete negação do antecedente: uma pessoa não saudável pode praticar esportes sem contrariar a regra. II também é inválido por afirmar o consequente.",
      "O argumento II é afirmação do consequente: praticar esportes não garante saúde. O argumento I também é inválido porque negar saúde não implica negar prática esportiva.",
      "A invalidade é estrutural, não depende de descobrir se as premissas são verdadeiras no mundo real. Existe valoração com premissas verdadeiras e conclusão falsa em ambos.",
      "Com S falsa e E verdadeira, S→E é verdadeira. Em I, ¬S é verdadeira e ¬E falsa; em II, E é verdadeira e S falsa. O mesmo contraexemplo prova a invalidade de ambos."
    ]
  }
};
