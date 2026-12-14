# Backup Geral do ESTUDO-INTEGRADO
Base editorial homologada 19f7844edb2f560a611e96cbabced348869dbca5 (AUT-031). Nenhuma alteração em questões, ledger, identidade de armazenamento, motores ou backups individuais.

Acesso: Minha Jornada Geral → Backup Geral, ou backup-geral.html no GitHub Pages. O Client ID público existente do ADM-Dir foi reutilizado apenas nesta função. A origem JavaScript autorizada deve corresponder ao domínio real do site (padrão https://profeniclas-lab.github.io); Drive API habilitada e conta autorizada no projeto Google Cloud. A autorização real depende de confirmação do usuário, não é testada com conta pessoal no CI.

Escopo: cinco chaves de estado, tema, contexto, meta geral, seleções e sessões de simulados gerais. Históricos/XP/preferências individuais já existentes são copiados integralmente nas respectivas chaves. Cópias locais de recuperação anteriores e chaves de outros aplicativos ficam intocadas; não se promete migração de repositórios de origem.

Arquivos datados em pasta exclusiva ESTUDO-INTEGRADO - Backups Gerais, identificados por appProperties; criação sem PATCH nem DELETE. O token existe somente na memória e o escopo é drive.file. Cada envio é lido e comparado após criação. O JSON tem versão de formato e SHA-256 para detectar alteração acidental (não é assinatura digital).

Restauração: validação completa antes de escrever, comparação do estado atual, duas confirmações e download da cópia anterior. Web Locks na ordem progresso→sessão, detecção de alteração concorrente e tentativa de reversão se a gravação falhar. localStorage não oferece transação multichave resistente a queda do navegador; mantenha a cópia anterior externa e feche outras abas. Não há sincronização automática ou mesclagem. Sessões em andamento mantêm o prazo original. Limite 20 MB no arquivo e quota local do navegador; armazenamento pode impedir restauração.

Testes: cinco estados originais, seleção/sessão, adulteração, chaves externas, mudança concorrente, reversão por erro simulado e transporte Drive simulado. Não há autorização real ou uso de progresso pessoal nos testes. Publicação condicionada ao CI.

## Correção da execução 195
O teste solicitou um simulado misto com apenas uma questão, combinação corretamente rejeitada pelo motor (a origem mista exige ao menos uma questão de cada origem). A fixture de uma questão passa a usar origem autoral. Nenhuma regra do motor ou do backup foi flexibilizada. Nova execução necessária.

## Atalho lateral
Por autorização do usuário, acrescentado link Backup Geral na seção Sistema entre Configurações e Sobre em cada uma das cinco disciplinas. Mantido o acesso em Minha Jornada Geral. O link navega para a mesma página, sem novo motor ou acesso a dados. Contrato anterior preservado em job histórico e navegação testada em cinco páginas e viewport móvel. Publicação condicionada ao CI.

### Correção da execução 198
A regressão de navegação 2F exigia 11 elementos `.nav-item`, mas o novo link autorizado é o 12º. O teste passa a exigir exatamente 12 elementos, 11 rotas originais e um link Backup Geral; não foi removida nenhuma verificação de navegação, persistência ou isolamento. Teste móvel aguarda abertura do menu. Nenhum HTML ou motor modificado nesta correção.
