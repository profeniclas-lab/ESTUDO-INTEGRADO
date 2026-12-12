# Fase 3A — Integração funcional e evolução da plataforma

Autorização: 12/12/2026. Base congelada: 668e0f6eb49acc918510a50d324bf1a28b33ff92. Validação: fase-3a-validacao. 2F homologada tecnicamente nas execuções 137/138; o mérito pedagógico independente permanece residual. Revisão 2E.4 suspensa temporariamente após AUT-004: 4/111 lotes, 60/1.569 revisadas, 107 lotes e 1.509 questões pendentes; retomar AUT-005 sem alterar plano/ledger. Nenhuma questão nova nesta fase.

## Plano controlado
| Etapa | Escopo | Critério de aceite |
|---|---|---|
| 3A.1 | Auditoria técnica, checkpoint e proteção de dados | Inventário dos cinco motores, identidades, armazenamento, rotas, testes, riscos; nenhuma migração ou escrita |
| 3A.2 | Scroll independente e reserva no cabeçalho | Cinco shells, menu desktop sticky com scroll próprio, drawer mobile, modo claro/escuro; retirar somente indicador visual Fase 2D; sem XP fictício |
| 3A.3 | Leitura integrada do XP e progresso | Validar cada estado com seus contratos reais; somar somente eventos registrados e únicos no namespace da disciplina; tratar ausência, corrupção, conflito, atualização no mesmo documento e outras abas; sem gravação nas chaves antigas nem migração destrutiva; XP real no cabeçalho |
| 3A.4 | Minha Jornada Geral | Visão geral e individuais preservadas; níveis derivados do XP real, dias unidos por data, metas e conquistas sem duplicidade; acesso pela visão geral e XP; dados indisponíveis explicitados |
| 3A.5 | Estatísticas Gerais | Agregar tentativas e denominadores reais, acertos/erros/em branco quando registrados, módulos por ID, tempo somente registrado, filtros e históricos; testes com dados parciais e vazios |
| 3A.6 | Perfis de provas por banca, órgão, cargo | Analisar provas, editais, gabaritos fornecidos; versão e evidência por perfil, total e cotas por disciplina/área/módulo, duração, formato, pesos, anulações, penalizações e mínimos conforme edital; matérias ausentes identificadas, sem inventar distribuição |
| 3A.7 | Gerador geral | Catálogos ativos reais e autorais, sorteio sem reposição dentro das cotas, filtros de elegibilidade, respeito a textos-base e formatos; impedir insuficiência e nunca substituir matéria silenciosamente; seleção persistida e versionada |
| 3A.8 | Execução geral | Cronômetro baseado em prazo, retomada, navegação, marcação, respostas e finalização; modo prova e estudo se autorizado; acessibilidade e responsividade |
| 3A.9 | Correção e integração | Pontuação conforme perfil; resultado por matéria e total, explicações, histórico; registro idempotente por tentativa e disciplina, integração segura com erros, revisão e XP; transações recuperáveis sem duplicação |
| 3A.10 | Homologação | Regressão de todos os testes históricos/cumulativos e atuais, integridade, testes de armazenamento, conflitos, acessibilidade, desktop/mobile e perfis reais; publicação só após CI; ZIP completo e auditoria |

## Regras transversais
Preservar 5.547 questões ativas (1.163 reais, 3.397 autorais anteriores, 987 2F), 141 módulos e 761 subtópicos, aulas/diagnósticos, flashcards, jornadas/estatísticas e simulados individuais, progresso, históricos, tema, identidade, backups e testes. Dados pessoais locais não serão enviados a serviços nem convertidos em XP retroativo. Não usar chaves de aplicativos externos, não limpar localStorage, não relaxar validação de identidade ou proteção de conflitos. Para futuros simulados gerais, criar contrato separado e integrar resultados mediante API explícita; tratar falhas e repetição. Conservar originais de provas e textos-base conforme permissões; não produzir novas questões sem autorização.

Cada entrega deve ter diff mínimo auditável e autorização exata de arquivos funcionais, testes, CI em branch, publicação condicional e verificação posterior. 3A.1/3A.2 autorizadas; etapas 3A.3–3A.10 não iniciadas. Para etapas seguintes, atualizar o contrato de escopo 3A e acrescentar testes sem descartar as asserções históricas: a lista exata da presente entrega não é autorização aberta para outras mudanças.
