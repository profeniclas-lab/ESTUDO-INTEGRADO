// AUT-110: revisão de comentários sinalizados.
const records = [
  {
    "expected": {
      "id": "Q-INF-25-005-02",
      "moduleId": "INF-25",
      "subtopicId": "INF-25-005",
      "topic": "Interoperabilidade e escolha da ferramenta adequada",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma equipe deve editar planilha XLSX no Calc e depois publicar relatório. Qual fluxo é mais defensável?",
      "options": [
        "Abrir, conferir fórmulas, editar, salvar cópia adequada e revisar o PDF final.",
        "Publicar a planilha integral com dados internos porque o arquivo abriu.",
        "Desconsiderar resultados porque ambos os aplicativos usam células.",
        "Renomear XLSX para ODS sem abrir e concluir a tarefa."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Compatibilidade e publicação requerem verificações próprias.",
        "Incorreta: Acesso e finalidade precisam ser conferidos antes de divulgação.",
        "Incorreta: Semelhança estrutural não garante equivalência de todas as funções.",
        "Incorreta: Renomear não converte o conteúdo de fato. É preciso usar Salvar como ou Exportar no formato desejado."
      ],
      "explanation": "Interoperabilidade responsável envolve importação, conferência, versão editável e saída autorizada. Interoperabilidade combina formato, aplicativo, permissões, acessibilidade e conferência do resultado; não é só conseguir abrir o arquivo.",
      "concept": "Interoperabilidade combina formato, aplicativo, permissões, acessibilidade e conferência do resultado; não é só conseguir abrir o arquivo.",
      "trap": "Armadilha conceitual: Acesso e finalidade precisam ser conferidos antes de divulgação.",
      "examTip": "Interoperar é conseguir usar corretamente a informação em contextos diferentes: formato adequado + verificação + permissões.",
      "newExample": "Um servidor edita XLSX no Calc, guarda cópia de trabalho e exporta PDF apenas depois de validar fórmulas e visualização de impressão.",
      "challenge": "Descreva uma sequência segura para enviar um relatório PDF mantendo a planilha editável e protegendo os dados usados no cálculo.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-25-005-02",
    "optionComments": [
      "Correta. A abertura deve ser seguida de conferência das fórmulas e resultados, edição controlada, salvamento em formato adequado e revisão da saída PDF.",
      "Incorreta. Conseguir abrir o arquivo comprova apenas compatibilidade inicial; publicar dados internos exige verificar finalidade, autorização e necessidade de cada informação.",
      "Incorreta. Aplicativos que utilizam células podem implementar funções e formatos diferentemente; comparar resultados é necessário para detectar alterações introduzidas pela conversão.",
      "Incorreta. Renomear XLSX para ODS não modifica a estrutura interna do arquivo; é necessário utilizar uma operação de salvamento ou conversão apropriada."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-25-005-04",
      "moduleId": "INF-25",
      "subtopicId": "INF-25-005",
      "topic": "Interoperabilidade e escolha da ferramenta adequada",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Na troca de arquivos entre departamentos, todas as precauções são adequadas, EXCETO:",
      "options": [
        "Restringir acesso a dados pessoais conforme a finalidade.",
        "Conferir dados e disposição após conversão entre suítes.",
        "Confirmar quais programas e formatos o destinatário utiliza.",
        "Presumir que todo link ou anexo concede atualização automática do original."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Compatibilidade de arquivo não elimina exigências de privacidade.",
        "Incorreta: Revisão reduz risco de incompatibilidade não percebida.",
        "Incorreta: Isso melhora a escolha do formato de edição. Uma cópia anexada não substitui necessariamente o original.",
        "Correta: Cópia anexada pode ficar desatualizada, e links obedecem permissões."
      ],
      "explanation": "Links e anexos não têm necessariamente o mesmo comportamento de sincronização. Interoperabilidade combina formato, aplicativo, permissões, acessibilidade e conferência do resultado; não é só conseguir abrir o arquivo.",
      "concept": "Interoperabilidade combina formato, aplicativo, permissões, acessibilidade e conferência do resultado; não é só conseguir abrir o arquivo.",
      "trap": "Armadilha conceitual: Compatibilidade de arquivo não elimina exigências de privacidade.",
      "examTip": "Interoperar é conseguir usar corretamente a informação em contextos diferentes: formato adequado + verificação + permissões.",
      "newExample": "Duas secretarias trocam um documento por link e verificam as permissões: o acesso ao arquivo original depende do serviço e da configuração de compartilhamento.",
      "challenge": "Explique por que enviar um anexo pode criar cópia independente e um link pode apontar para arquivo compartilhado, sem atualização automática garantida.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-25-005-04",
    "optionComments": [
      "Incorreta. Restringir dados pessoais à finalidade definida evita expor informações dispensáveis ao destinatário durante a transferência de documentos entre departamentos.",
      "Incorreta. Verificar valores, fórmulas e layout depois da conversão ajuda a detectar diferenças de interpretação entre aplicativos e formatos de arquivo.",
      "Incorreta. Conhecer os aplicativos e formatos disponíveis ao destinatário permite escolher uma versão compatível e reduzir problemas de abertura ou edição.",
      "Correta. É a exceção: um anexo normalmente representa uma cópia, enquanto um link pode apontar para conteúdo atualizado, conforme permissões e serviço."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-21-001-04",
      "moduleId": "INF-21",
      "subtopicId": "INF-21-001",
      "topic": "Interface, criação e edição de documentos",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Ao produzir uma minuta no Word para Microsoft 365, são afirmações corretas sobre edição e exportação, EXCETO:",
      "options": [
        "Salvar como permite criar outra versão em local ou formato apropriado.",
        "Exportar PDF é uma opção para distribuir apresentação final.",
        "É possível inserir e editar texto em um documento DOCX.",
        "Renomear o arquivo de .docx para .pdf converte automaticamente o conteúdo."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: A opção ajuda a preservar original e produzir nova cópia.",
        "Incorreta: PDF costuma ser usado para circulação do layout.",
        "Incorreta: O formato permite edição estruturada no aplicativo.",
        "Correta: Mudar a extensão não realiza a exportação do conteúdo para PDF."
      ],
      "explanation": "A alteração do sufixo do nome do arquivo não equivale à conversão de formato. Word edita documentos de texto; .docx é formato padrão moderno; salvar e salvar como têm efeitos sobre arquivo, nome e destino.",
      "concept": "Word edita documentos de texto; .docx é formato padrão moderno; salvar e salvar como têm efeitos sobre arquivo, nome e destino.",
      "trap": "Evite o erro conceitual: A opção ajuda a preservar original e produzir nova cópia.",
      "examTip": "Word 2024/Microsoft 365: .docx é formato de edição; PDF costuma preservar disposição de página; Salvar como permite diferenciar nome e destino.",
      "newExample": "Uma pessoa mudou apenas o nome 'relatorio.docx' para 'relatorio.pdf'. O conteúdo interno continuou sendo DOCX; a exportação adequada produz um arquivo realmente PDF.",
      "challenge": "Ao receber um arquivo com extensão .pdf que não abre corretamente, por que verificar sua origem e formato pode ser mais útil que renomeá-lo?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-21-001-04",
    "optionComments": [
      "Incorreta. Salvar como permite escolher outro nome, destino ou formato suportado, preservando uma versão separada quando o procedimento e as opções permitirem.",
      "Incorreta. Exportar em PDF produz uma representação adequada à distribuição e à consulta, sem dispensar revisão do conteúdo e da paginação resultante.",
      "Incorreta. DOCX é um formato moderno de documentos editáveis do Word, permitindo inserir e alterar texto, estilos, tabelas e outros elementos.",
      "Correta. É a exceção: mudar a extensão altera o nome, não a codificação interna; a criação de PDF exige exportação ou conversão real."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-21-003-04",
      "moduleId": "INF-21",
      "subtopicId": "INF-21-003",
      "topic": "Estilos, títulos, cabeçalhos e rodapés",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Um relatório longo terá sumário automático e numeração no rodapé. As ações seguintes ajudam a manter sua estrutura, EXCETO:",
      "options": [
        "Inserir número de página no rodapé apropriado.",
        "Acreditar que deixar palavras em negrito cria obrigatoriamente Título 1.",
        "Usar seções quando partes precisam de configurações diferentes.",
        "Aplicar estilos de título hierarquizados aos capítulos."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Rodapé é região comum para paginação e informações recorrentes.",
        "Correta: Negrito não atribui necessariamente estilo semântico de título.",
        "Incorreta: Seções podem acomodar variações de layout conforme necessidade.",
        "Incorreta: Estilos fornecem estrutura ao documento para navegação e sumário."
      ],
      "explanation": "O recurso de sumário depende da estrutura, não somente do destaque visual. Estilos aplicam formatação consistente e semântica de títulos; cabeçalho e rodapé ocupam áreas recorrentes da página.",
      "concept": "Estilos aplicam formatação consistente e semântica de títulos; cabeçalho e rodapé ocupam áreas recorrentes da página.",
      "trap": "Evite o erro conceitual: Rodapé é região comum para paginação e informações recorrentes.",
      "examTip": "Estilo de título não é simplesmente fonte grande. Na prova, destaque estrutura, consistência, navegação e sumário.",
      "newExample": "O relatório utilizou títulos estilizados e números de página no rodapé; palavras isoladas em negrito no corpo não foram tratadas como capítulos.",
      "challenge": "Uma chefia pede sumário atualizável para documento extenso. Por que apenas aplicar negrito em cada subtítulo não basta?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-21-003-04",
    "optionComments": [
      "Incorreta. Inserir numeração no rodapé permite exibir números de página em uma área recorrente, respeitando as configurações das seções do documento.",
      "Correta. É a exceção: aplicar negrito modifica a aparência, mas não atribui necessariamente o estilo Título 1 nem seu nível estrutural.",
      "Incorreta. Quebras de seção permitem configurar partes do documento diferentemente, inclusive cabeçalhos, rodapés, margens ou orientação, quando necessário ao relatório.",
      "Incorreta. Estilos de título hierarquizados identificam capítulos e subseções, oferecendo estrutura reutilizável pelo sumário automático e facilitando navegação no documento."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-21-004-02",
      "moduleId": "INF-21",
      "subtopicId": "INF-21-004",
      "topic": "Tabelas, listas e inserção de objetos",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma auxiliar deve manter relação de bens com código, local e responsável, permitindo acrescentar linhas. Qual recurso atende melhor?",
      "options": [
        "Usar espaços repetidos para alinhar campos e fingir colunas.",
        "Criar rodapé separado para cada código de patrimônio.",
        "Inserir todos os bens como imagem estática de uma tela.",
        "Inserir tabela com três colunas e linhas editáveis."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Espaços não criam estrutura de células nem mantêm alinhamento estável.",
        "Incorreta: Rodapés têm finalidade de conteúdo recorrente de página, não cadastro tabular.",
        "Incorreta: Imagem dificulta edição estruturada de cada campo.",
        "Correta: A tabela proporciona estrutura tabular apropriada e permite acrescentar registros."
      ],
      "explanation": "Uma relação com campos repetidos em registros exige células estruturadas, não alinhamento manual por espaços. Tabelas organizam informações em linhas e colunas; listas estruturam itens; objetos inseridos requerem tratamento de posicionamento e acessibilidade.",
      "concept": "Tabelas organizam informações em linhas e colunas; listas estruturam itens; objetos inseridos requerem tratamento de posicionamento e acessibilidade.",
      "trap": "Evite o erro conceitual: Espaços não criam estrutura de células nem mantêm alinhamento estável.",
      "examTip": "Tabela = linhas, colunas e células; marcadores = lista; numeração = sequência. Word não substitui automaticamente a análise de planilhas.",
      "newExample": "A tabela possuía uma coluna de patrimônio e outra de localização, permitindo ordenação visual consistente. A equipe não construiu a grade usando espaços.",
      "challenge": "Uma auxiliar precisa reorganizar uma listagem de bens por setor. Por que uma tabela é mais apropriada que espaçamento manual?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-21-004-02",
    "optionComments": [
      "Incorreta. Espaços consecutivos dependem da fonte e do tamanho do texto, não formam células estruturadas e dificultam inserir ou reorganizar registros.",
      "Incorreta. Rodapés são áreas recorrentes da página, não um mecanismo de organização de campos variáveis para cada bem da relação patrimonial.",
      "Incorreta. Uma imagem estática dificulta editar campos, adicionar linhas e tornar os dados acessíveis como texto, contrariando a finalidade da relação.",
      "Correta. Uma tabela organiza código, local e responsável em colunas e cada bem em uma linha editável, permitindo acrescentar registros estruturados."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-21-004-04",
      "moduleId": "INF-21",
      "subtopicId": "INF-21-004",
      "topic": "Tabelas, listas e inserção de objetos",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Ao estruturar um relatório no Word, são boas práticas de organização, EXCETO:",
      "options": [
        "Inserir texto alternativo em imagem informativa quando necessário.",
        "Verificar como o ajuste de texto posiciona imagem ou gráfico.",
        "Simular toda tabela com espaços, pois são equivalentes a células.",
        "Usar tabela para organizar dados por linhas e colunas."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: O texto alternativo permite comunicar a informação essencial da imagem a usuários de tecnologias assistivas; portanto, é uma boa prática e não responde ao EXCETO.",
        "Incorreta: Objetos podem ter posicionamento diferente do texto linear.",
        "Correta: Espaços não fornecem operações próprias de tabela.",
        "Incorreta: A estrutura é apropriada a registros tabulares."
      ],
      "explanation": "Tabela verdadeira e espaços de alinhamento não são recursos equivalentes. Tabelas organizam informações em linhas e colunas; listas estruturam itens; objetos inseridos requerem tratamento de posicionamento e acessibilidade.",
      "concept": "Tabelas organizam informações em linhas e colunas; listas estruturam itens; objetos inseridos requerem tratamento de posicionamento e acessibilidade.",
      "trap": "Evite o erro conceitual: A descrição pode apoiar acessibilidade.",
      "examTip": "Tabela = linhas, colunas e células; marcadores = lista; numeração = sequência. Word não substitui automaticamente a análise de planilhas.",
      "newExample": "Um formulário do Word passou a usar tabela verdadeira para organizar campos. Ao acrescentar registros, as células permaneceram alinhadas, diferentemente do antigo modelo com espaços.",
      "challenge": "Um relatório com dados tabulares quebra o alinhamento após mudar a fonte. Qual mudança estrutural evita o problema?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-21-004-04",
    "optionComments": [
      "Incorreta. Texto alternativo descreve a informação significativa de uma imagem para usuários de tecnologias assistivas que não percebem diretamente seu conteúdo visual.",
      "Incorreta. O ajuste de texto controla a relação espacial entre objetos e parágrafos; conferir o resultado ajuda a evitar sobreposição ou deslocamento.",
      "Correta. É a exceção: espaços alteram alinhamento visual, mas não criam células com estrutura, navegação e possibilidades de edição próprias de tabelas.",
      "Incorreta. Uma tabela organiza campos relacionados em células, facilitando leitura por linhas e colunas e permitindo modificar a estrutura conforme a necessidade."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-21-005-04",
      "moduleId": "INF-21",
      "subtopicId": "INF-21-005",
      "topic": "Configuração de páginas, impressão e PDF",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Ao entregar um relatório institucional em PDF, são procedimentos adequados, EXCETO:",
      "options": [
        "Preservar DOCX quando ainda for necessária edição futura.",
        "Tratar PDF exportado como prova de que ninguém poderá alterar seu conteúdo.",
        "Conferir paginação e quebras na visualização.",
        "Verificar margens e orientação quando houver tabela larga."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Manter versão editável atende a alterações posteriores.",
        "Correta: PDF não é garantia absoluta de imutabilidade ou autenticidade.",
        "Incorreta: A revisão reduz risco de páginas cortadas ou tabelas incompletas.",
        "Incorreta: Ajustes de página ajudam a acomodar conteúdo."
      ],
      "explanation": "PDF é formato de apresentação, não prova isolada de inviolabilidade do arquivo. Margens e orientação são configurações de layout de página; imprimir envia saída à impressora; exportar PDF produz arquivo com apresentação definida.",
      "concept": "Margens e orientação são configurações de layout de página; imprimir envia saída à impressora; exportar PDF produz arquivo com apresentação definida.",
      "trap": "Evite o erro conceitual: Manter versão editável atende a alterações posteriores.",
      "examTip": "Página: margens, tamanho e orientação. Parágrafo: recuos e alinhamento. Saída: impressão física ou arquivo PDF.",
      "newExample": "O órgão distribuiu PDF após conferir o layout, mas não tratou a extensão como garantia automática de autenticidade ou inviolabilidade.",
      "challenge": "Um destinatário afirma que PDFs não podem ser alterados. Como explicar a diferença entre formato de apresentação e controles de integridade?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-21-005-04",
    "optionComments": [
      "Incorreta. Preservar DOCX mantém uma fonte editável para futuras revisões, enquanto o PDF serve como versão preparada para distribuição e consulta.",
      "Correta. É a exceção: exportação PDF não assegura inviolabilidade; alteração e acesso dependem de controles adicionais, permissões e mecanismos de verificação.",
      "Incorreta. Conferir a visualização permite detectar quebras inadequadas, páginas em branco ou conteúdo cortado antes de entregar o arquivo final.",
      "Incorreta. Margens e orientação influenciam a largura disponível; revisar essas configurações ajuda a acomodar tabelas largas de forma legível no PDF."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-22-003-02",
      "moduleId": "INF-22",
      "subtopicId": "INF-22-003",
      "topic": "Tipos de dados e formatações numéricas",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma lista contém código patrimonial “00072” e a quantidade 72. Qual organização é mais adequada?",
      "options": [
        "Transformar o código em número 72 e presumir que os zeros são preservados.",
        "Armazenar o código preservando zeros significativos e a quantidade como número.",
        "Usar percentual para o código porque sua extensão tem cinco dígitos.",
        "Salvar toda quantidade como texto para impedir cálculos."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: O valor numérico 72 não contém os zeros iniciais do identificador.",
        "Correta: Identificador e quantidade têm naturezas distintas e exigem tratamento adequado.",
        "Incorreta: Formato percentual não tem relação com a identificação patrimonial.",
        "Incorreta: Quantidades usadas em operações precisam ser numéricas."
      ],
      "explanation": "Códigos e valores quantitativos devem ser interpretados conforme sua finalidade, não apenas a aparência. Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
      "concept": "Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
      "trap": "Armadilha conceitual: O valor numérico 72 não contém os zeros iniciais do identificador.",
      "examTip": "Formato não é tipo: 0,25 exibido como 25%; moeda muda a aparência; códigos com zeros iniciais podem precisar ser texto.",
      "newExample": "O cadastro municipal mantém o identificador 000048 como texto, mas registra 48 unidades como número para permitir soma de quantidades.",
      "challenge": "Por que armazenar uma matrícula 00127 como número pode ser inconveniente, embora a quantidade 127 precise ser numérica?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-22-003-02",
    "optionComments": [
      "Incorreta. Converter o identificador em número pode descartar zeros iniciais; sem formato específico ou armazenamento textual, sua representação original não fica garantida.",
      "Correta. O código deve conservar seus cinco caracteres, por exemplo como texto, enquanto quantidade numérica permite somas e outros cálculos legítimos.",
      "Incorreta. Formato percentual representa uma razão por cem, não um identificador patrimonial; o comprimento do código não justifica interpretação como taxa.",
      "Incorreta. Armazenar quantidades como texto pode dificultar cálculos e ordenação numérica, embora seja apropriado preservar identificadores textuais sem finalidade aritmética."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-22-003-04",
      "moduleId": "INF-22",
      "subtopicId": "INF-22-003",
      "topic": "Tipos de dados e formatações numéricas",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Uma equipe organiza planilha com preços e identificadores. Todas as afirmações estão corretas, EXCETO:",
      "options": [
        "Inserir 10 e formatar como percentual equivale sempre a registrar 10%.",
        "Identificadores podem precisar preservar zeros iniciais.",
        "O formato moeda pode apresentar símbolos sem mudar o valor calculável.",
        "Uma célula pode exibir casas decimais diferentes das usadas no cálculo."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: O valor 10 exibido como percentual usual corresponde a 1000%, não a 10%.",
        "Incorreta: A sequência de caracteres pode ter importância própria.",
        "Incorreta: A função do formato é apresentar o número adequadamente.",
        "Incorreta: A apresentação pode arredondar visualmente o número."
      ],
      "explanation": "Deve-se distinguir valor 10 de taxa 10%, cujo valor decimal é 0,10. Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
      "concept": "Formatação muda a apresentação do conteúdo; tipos de dados determinam cálculos; percentuais e datas precisam ser interpretados.",
      "trap": "Armadilha conceitual: A sequência de caracteres pode ter importância própria.",
      "examTip": "Formato não é tipo: 0,25 exibido como 25%; moeda muda a aparência; códigos com zeros iniciais podem precisar ser texto.",
      "newExample": "No orçamento, a equipe percebe que uma taxa de 10% corresponde ao decimal 0,1; formatar o número 10 como porcentagem pode exibir 1.000%.",
      "challenge": "Uma fórmula multiplica o custo por A1, que contém 10. Explique por que aplicar o símbolo % visualmente não equivale a substituir A1 por 0,1.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-22-003-04",
    "optionComments": [
      "Correta. É a exceção: aplicar percentual a um valor numérico existente de 10 normalmente exibe 1000%; 10% representa o valor decimal 0,10.",
      "Incorreta. Identificadores podem depender de zeros iniciais para distinguir ou manter códigos padronizados, mesmo quando não representam uma quantidade calculável.",
      "Incorreta. Formato monetário apresenta símbolos e convenções de exibição sem necessariamente alterar o valor numérico armazenado e utilizado em operações aritméticas.",
      "Incorreta. A exibição pode arredondar visualmente casas decimais sem alterar a precisão armazenada, salvo configurações ou operações que modifiquem efetivamente o valor."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-22-004-03",
      "moduleId": "INF-22",
      "subtopicId": "INF-22-004",
      "topic": "Classificação, filtros e tabelas",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Na classificação de uma lista de protocolos, é recomendável realizar todas as ações a seguir, EXCETO:",
      "options": [
        "Verificar cabeçalhos e intervalo da tabela.",
        "Conferir se datas foram reconhecidas no formato correto.",
        "Incluir todos os campos do registro na classificação.",
        "Ordenar somente a coluna Nome e deixar os protocolos nas linhas antigas."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: A definição da área é essencial para ordenar registros corretamente.",
        "Incorreta: Datas como texto podem produzir ordenação inesperada.",
        "Incorreta: A associação entre campos deve ser preservada. A classificação deve abranger todos os campos de cada protocolo.",
        "Correta: Isso quebra a correspondência entre pessoa e protocolo."
      ],
      "explanation": "A classificação precisa preservar a integridade da linha, sem separar campos do mesmo registro. Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
      "concept": "Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
      "trap": "Armadilha conceitual: A definição da área é essencial para ordenar registros corretamente.",
      "examTip": "Classificar altera ordem; filtrar muda o recorte visível; expandir seleção preserva os campos de cada registro.",
      "newExample": "Uma planilha contém Nome, Matrícula e Unidade. Se alguém ordenar só a coluna Nome, poderá associar nomes às matrículas erradas.",
      "challenge": "Uma equipe ordenou apenas uma coluna de uma lista de salários. Que verificação deve fazer antes de usar os resultados e qual a razão?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-22-004-03",
    "optionComments": [
      "Incorreta. Conferir cabeçalhos e intervalo garante que a classificação abranja os registros pretendidos sem tratar inadvertidamente o cabeçalho como dado comum.",
      "Incorreta. Datas armazenadas como texto podem ser ordenadas lexicalmente em vez de cronologicamente; verificar seu reconhecimento evita resultados de classificação incorretos.",
      "Incorreta. Incluir todos os campos de cada registro mantém o vínculo entre protocolo, nome e demais atributos enquanto as linhas mudam de posição.",
      "Correta. É a exceção: ordenar apenas nomes separadamente pode associá-los a protocolos de outras pessoas, comprometendo a integridade relacional da tabela."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-22-004-04",
      "moduleId": "INF-22",
      "subtopicId": "INF-22-004",
      "topic": "Classificação, filtros e tabelas",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Complete: ______ modifica a ordem das linhas; ______ restringe as linhas visíveis sem eliminar as demais por si só.",
      "options": [
        "Formatar; copiar.",
        "Classificar; filtrar.",
        "Filtrar; classificar.",
        "Excluir; recortar."
      ],
      "answer": 1,
      "optionComments": [
        "Incorreta: Aparência e cópia não correspondem às duas operações solicitadas.",
        "Correta: Classificação altera sequência, enquanto filtro altera visibilidade.",
        "Incorreta: Os efeitos foram invertidos na relação proposta. Classificar reordena registros; filtrar restringe o que se vê.",
        "Incorreta: Ambos tratam conteúdo ou posição, e não descrevem ordenação e filtro."
      ],
      "explanation": "Classificação e filtragem são operações diferentes sobre dados tabulares. Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
      "concept": "Classificação reorganiza registros; filtro oculta temporariamente linhas fora do critério; tabela mantém campos vinculados.",
      "trap": "Armadilha conceitual: Aparência e cópia não correspondem às duas operações solicitadas.",
      "examTip": "Classificar altera ordem; filtrar muda o recorte visível; expandir seleção preserva os campos de cada registro.",
      "newExample": "Os protocolos são classificados por data de abertura e, em outra etapa, filtrados por setor responsável; o critério de filtro não apaga registros.",
      "challenge": "Uma relação foi filtrada por unidade e ordenada por data. Indique qual operação modificou a ordem e qual determinou a visibilidade das linhas.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-22-004-04",
    "optionComments": [
      "Incorreta. Formatação altera a apresentação e copiar reproduz dados; nenhum desses comandos corresponde ao par de operações sobre ordem e visibilidade solicitado.",
      "Correta. Classificar reorganiza a sequência dos registros segundo critérios; filtrar restringe as linhas exibidas sem apagar os registros não correspondentes por si só.",
      "Incorreta. A ordem dos conceitos foi invertida: filtro controla visibilidade dos registros e classificação determina sua ordem de apresentação na tabela.",
      "Incorreta. Excluir remove elementos e recortar prepara sua movimentação; essas operações não equivalem a reorganizar registros ou ocultá-los temporariamente por critérios."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-22-005-02",
      "moduleId": "INF-22",
      "subtopicId": "INF-22-005",
      "topic": "Impressão, exportação e conferência",
      "type": "classica",
      "difficulty": "media",
      "stem": "Uma planilha com 14 colunas ficou ilegível ao ser comprimida para caber em uma página. Qual é a melhor providência?",
      "options": [
        "Alterar todos os preços da planilha para caberem na página.",
        "Excluir colunas essenciais até restar somente uma.",
        "Rever orientação, escala e número de páginas na visualização de impressão.",
        "Trocar a extensão XLSX por PDF no nome do arquivo."
      ],
      "answer": 2,
      "optionComments": [
        "Incorreta: Valores dos dados não são controles de layout. Preço e quantidade pertencem aos dados; não ao tamanho do papel.",
        "Incorreta: Remover dados não é solução apropriada de paginação.",
        "Correta: Legibilidade exige equilibrar paginação e tamanho. Uma escala adequada preserva a leitura dos rótulos e valores.",
        "Incorreta: Renomear não executa exportação ou conversão. Alterar o nome do arquivo não cria um PDF nem ajusta a impressão."
      ],
      "explanation": "A revisão do layout de impressão não deve modificar nem eliminar dados necessários. Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
      "concept": "Imprimir é gerar saída para papel ou impressora virtual; exportar PDF cria arquivo; layout e área de impressão definem o que aparece.",
      "trap": "Armadilha conceitual: Valores dos dados não são controles de layout. Preço e quantidade pertencem aos dados; não ao tamanho do papel.",
      "examTip": "Área de impressão seleciona o trecho; escala regula tamanho; PDF é saída; a planilha XLSX continua editável.",
      "newExample": "Uma planilha extensa passa a ser impressa em orientação paisagem, repartida em duas páginas para que os valores permaneçam legíveis.",
      "challenge": "Se uma tabela de doze colunas fica ilegível ao forçar impressão numa página, quais dois parâmetros de impressão você verificaria antes de excluir qualquer coluna?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-22-005-02",
    "optionComments": [
      "Incorreta. Alterar preços para ajustar a impressão modifica dados de negócio sem resolver diretamente a configuração de escala e disposição das páginas.",
      "Incorreta. Excluir colunas essenciais compromete a informação apresentada; o layout deve ser adaptado sem eliminar campos necessários para compreender os registros.",
      "Correta. Revisar orientação, escala e distribuição em múltiplas páginas permite preservar os dados e encontrar uma saída legível na visualização de impressão.",
      "Incorreta. Renomear a extensão não gera um PDF válido nem controla paginação; é necessário usar impressão ou exportação com configuração de layout."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-23-004-02",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-004",
      "topic": "Gráficos, formatação condicional e validação",
      "type": "associacao",
      "difficulty": "media",
      "stem": "Associe o recurso ao objetivo da análise: Coluna I: 1. Validação de dados; 2. Formatação condicional; 3. Gráfico de linhas; 4. Gráfico de colunas. Coluna II: A. Destacar células que satisfazem regra visual; B. Comparar grandezas entre categorias; C. Orientar ou restringir entradas conforme critérios; D. Mostrar evolução em períodos ordenados. Selecione a associação correta.",
      "options": [
        "1–C; 2–A; 3–D; 4–B.",
        "1–A; 2–C; 3–D; 4–B.",
        "1–C; 2–D; 3–A; 4–B.",
        "1–C; 2–A; 3–B; 4–D."
      ],
      "answer": 0,
      "optionComments": [
        "Correta: Entrada, destaque e representação gráfica são problemas diferentes.",
        "Incorreta: “Validação de dados” corresponde à definição “Orientar ou restringir entradas conforme critérios”, não à letra A.",
        "Incorreta: “Formatação condicional” corresponde à definição “Destacar células que satisfazem regra visual”, não à letra D.",
        "Incorreta: “Gráfico de linhas” corresponde à definição “Mostrar evolução em períodos ordenados”, não à letra B."
      ],
      "explanation": "Entrada, destaque e representação gráfica são problemas diferentes. Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
      "concept": "Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
      "trap": "Armadilha conceitual: “Validação de dados” corresponde à definição “Orientar ou restringir entradas conforme critérios”, não à letra A.",
      "examTip": "Validação orienta entrada; formatação condicional destaca resultados; gráficos exibem comparação ou tendência.",
      "newExample": "Uma ficha usa validação de dados para limitar a Situação a Pendente ou Concluído e um gráfico de colunas para comparar volumes por setor.",
      "challenge": "Compare o papel de validar uma entrada, destacar automaticamente atrasos e representar os totais de cada unidade num gráfico.",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-23-004-02",
    "optionComments": [
      "Correta. Validação corresponde a C, destaque condicional a A, gráfico de linhas a D e gráfico de colunas a B, respectivamente.",
      "Incorreta. Validação orienta ou restringe entradas, não aplica apenas destaque visual; formatação condicional altera a apresentação das células conforme regras.",
      "Incorreta. Formatação condicional destaca valores que satisfazem critérios; evolução temporal é objetivo típico do gráfico de linhas, portanto os vínculos estão trocados.",
      "Incorreta. Os dois primeiros vínculos estão corretos, mas linhas mostram evolução em períodos e colunas favorecem comparação entre categorias, respectivamente."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-23-004-03",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-004",
      "topic": "Gráficos, formatação condicional e validação",
      "type": "exceto",
      "difficulty": "dificil",
      "stem": "Sobre gráficos e controle de dados, as ações são adequadas, EXCETO:",
      "options": [
        "Verificar se o gráfico usa o intervalo de dados correto.",
        "Usar regras de destaque para localizar valores abaixo do mínimo.",
        "Criar lista de status para diminuir variações de digitação.",
        "Tratar a validação de dados como substituta completa de controle de acesso."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Gráficos dependem de séries e referências coerentes.",
        "Incorreta: Formatação condicional apoia interpretação visual.",
        "Incorreta: Validação pode orientar entradas consistentes. Ela não substitui mecanismos de autenticação e autorização.",
        "Correta: Validação de entrada não determina quem pode abrir ou editar o arquivo."
      ],
      "explanation": "Validação restringe ou orienta entradas; autorização protege acesso e edição. Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
      "concept": "Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
      "trap": "Armadilha conceitual: Gráficos dependem de séries e referências coerentes.",
      "examTip": "Validação orienta entrada; formatação condicional destaca resultados; gráficos exibem comparação ou tendência.",
      "newExample": "A equipe permite escolher apenas setores cadastrados numa lista de validação, mas mantém a autorização de acesso controlada por sistema próprio.",
      "challenge": "Por que uma lista suspensa de validação não substitui controle de acesso nem garante, por si só, ausência de valores incorretos em dados importados?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-23-004-03",
    "optionComments": [
      "Incorreta. Conferir a origem do gráfico permite identificar intervalos incompletos, cabeçalhos inadequados ou séries que não correspondem aos dados da análise.",
      "Incorreta. Formatação condicional pode destacar valores abaixo de limites definidos, facilitando localizar ocorrências que exigem atenção sem alterar os dados originais.",
      "Incorreta. Uma lista de validação pode orientar o preenchimento de status e reduzir variações de grafia, conforme as configurações de entrada.",
      "Correta. É a exceção: validação controla valores inseridos, mas não autentica usuários nem substitui permissões de visualização ou edição do arquivo."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  },
  {
    "expected": {
      "id": "Q-INF-23-004-04",
      "moduleId": "INF-23",
      "subtopicId": "INF-23-004",
      "topic": "Gráficos, formatação condicional e validação",
      "type": "lacunas",
      "difficulty": "dificil",
      "stem": "Complete: o recurso ______ auxilia a padronizar a entrada de “Pendente” ou “Concluído”; ______ destaca visualmente células que cumprem regra.",
      "options": [
        "exportação PDF; congelar painéis.",
        "gráfico de colunas; classificação.",
        "classificação; validação de dados.",
        "validação de dados; formatação condicional."
      ],
      "answer": 3,
      "optionComments": [
        "Incorreta: Esses recursos não realizam as operações solicitadas.",
        "Incorreta: Gráfico representa números e classificação reorganiza registros.",
        "Incorreta: Ordenar registros não configura a lista de entradas.",
        "Correta: Validação orienta o que se insere; formatação condicional destaca o resultado."
      ],
      "explanation": "Entrada padronizada e destaque visual são objetivos independentes. Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
      "concept": "Gráficos representam valores; formatação condicional destaca critérios; validação restringe ou orienta entradas conforme regras.",
      "trap": "Armadilha conceitual: Esses recursos não realizam as operações solicitadas.",
      "examTip": "Validação orienta entrada; formatação condicional destaca resultados; gráficos exibem comparação ou tendência.",
      "newExample": "Um modelo usa validação para registrar status e formatação condicional para mostrar de amarelo apenas os registros com prazo próximo.",
      "challenge": "Para impedir digitação de status não previstos e destacar os vencidos, quais dois recursos diferentes utilizaria e em que ordem configuraria?",
      "tipo": "AUTORAL",
      "origem": "AUTORAL_INEDITA"
    },
    "id": "Q-INF-23-004-04",
    "optionComments": [
      "Incorreta. Exportar PDF produz saída para distribuição e congelar painéis mantém regiões visíveis durante rolagem; não padronizam entradas nem aplicam destaque por regras.",
      "Incorreta. Gráfico de colunas compara grandezas e classificação reorganiza registros, mas não constituem mecanismos de validação e destaque condicional das células.",
      "Incorreta. Classificação modifica a ordem e validação controla entradas, não representa a sequência de padronização do status seguida de destaque visual.",
      "Correta. Validação pode oferecer lista de status permitidos, enquanto formatação condicional aplica destaque visual quando a célula atende a um critério definido."
    ],
    "notaEditorial": "Revisão técnica individualizada; gabarito, fundamento e campos anteriores preservados."
  }
];
const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
export const AUT110_HISTORY=Object.freeze(records.map(r=>Object.freeze(structuredClone(r.expected))));
export function applyAut110(questions){const patches=new Map();for(const r of records){if(patches.has(r.id))throw Error('AUT-110 duplicado: '+r.id);patches.set(r.id,r);}const seen=new Set();const result=questions.map(q=>{const r=patches.get(q.id);if(!r)return q;if(seen.has(q.id)||q.tipo!=='AUTORAL'||JSON.stringify(canonical(q))!==JSON.stringify(canonical(r.expected))||r.optionComments.length!==q.options.length)throw Error('AUT-110 divergência de origem: '+q.id);seen.add(q.id);return {...q,optionComments:[...r.optionComments]};});if(seen.size!==patches.size)throw Error('AUT-110 contém IDs órfãos');return result;}
