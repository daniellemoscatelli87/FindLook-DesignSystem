# Tabela mestre (datagrid)

- **Status:** em revisão
- **Componente:** `TabelaMestre` e `CelulaCopiavel` em `src/app/components/ui/tabela-mestre.tsx`, `BalaoDeAcoesEmLote` em `src/app/components/ui/balao-de-acoes-em-lote.tsx` (e opções novas da `TabelaAdaptavel` em `src/app/components/ui/tabela-adaptavel.tsx`)
- **Data:** 2026-12-01
- **Branch:** `componente/tabela-mestre`
- **Documentação:** Exibição de dados › Tabela mestre (`data#tabela-mestre`)

## Motivo
Card "Padronização das tabelas - datagrid" (prioridade alta): "Quero que você analise todos esses cenários e me traga uma tabela mestre que contemple todos esses elementos ao mesmo tempo, para eu tomar decisões. Todas as outras tabelas derivam da tabela mestre." Hoje cada tabela é montada de um jeito: busca e filtros fora das abas, colunas que se sobrepõem ou quebram a palavra no meio, paginações diferentes (números falsos, "Mostrar mais", nenhuma), total ausente ou só depois do filtro, seleção com e sem barra de ações. Nenhum componente do catálogo junta tudo: a `TabelaAdaptavel` resolve as colunas e a lista no celular, mas não tem abas, filtros, total, paginação, editar, excluir nem acordeão.

## Tela de origem (inventário de 01/12/2026)
Seis capturas enviadas e o código dos dois DS e dos produtos.

| Onde | Como é feita hoje | O que não segue o padrão |
|---|---|---|
| DS Dani Moscatelli › Exibição de dados › Tabela de dados ("Clientes") | Tabela feita à mão na página, Filtrar e Exportar no cabeçalho | Paginação 1, 2, 3 com "Exibindo 1–5 de 5" (três páginas para cinco registros); sem abas, sem seleção; botões sem ação |
| DS FindLook › Exibição de dados › Tabela de produtos (`TabelaDeProdutos`) | Abas sublinhadas com contador, busca feita à mão, Filtros | Busca e Filtros acima das abas (fora da aba); na largura estreita, as abas viram lista de seleção; "Exibindo 1–5 de 137" e "Ver todos", sem paginação |
| DS FindLook › Templates › Planos (comparação de recursos) | `<table>` à mão, coluna recomendada em destaque, botões embaixo | Somente leitura sem um modelo do DS; botões no rodapé alinhados às colunas |
| Templates Equipe (nos dois DS), Peças do painel | `<table>` à mão + `LinhaDeLista` + `Pagination` | Cada uma com sua regra de colunas e paginação |
| FindLook › Administração › Lojas mapeadas | `TabelaAdaptavel` + `AbasComContador` + barra própria (busca, Filtros, Ordenar, Colunas) | Busca e filtros acima das abas; coluna do nome com espaço sobrando enquanto Bairro quebra a palavra ("Mossung uê") e os chips de Categorias passam por cima de Público; "Mostrar mais" no lugar de páginas; é a única que mostra o total antes e depois do filtro |
| FindLook › Painel › Peças, Lojas parceiras, Agenda, FindScore | `AbasComContador`, `CampoDeBusca`, `LinhaDeLista`; FindScore com `Table` e `Pagination` | Cada tela com um arranjo de busca, abas e contagem; só o FindScore pagina |
| FindLook › Cadastro do lojista (comparar planos) | `Table` com cheque e traço | Somente leitura sem modelo comum |
| Área restrita › Pesquisas › Dados (Respostas, Relatos, Interessados) | Abas em pílula no fundo da página, chips de filtro, "Selecionar todas", `LinhaDeLista` com lixeira | Abas fora do card; "Para excluir, use o menu Ações" (a ação em lote fica longe da seleção); lixeira em cada linha; sem paginação |
| Área restrita › Parceiros, Contatos, Lançamento, Comunicados, Galeria | `TabelaAdaptavel`, `LinhaDeLista`, `CampoDeBusca`, `Tabs` | Em Contatos e Lançamento a busca fica fora da aba; nenhuma tela pagina; a contagem só aparece com busca |

## API
```tsx
<TabelaMestre
  linhas chave rotuloDaLinha item={{ singular, plural, feminino? }}
  colunas={ColunaDaTabelaMestre[]}   // id, titulo, celula, principal, prioridade, largura (mínima), larguraMaxima, peso,
                                     // truncar, alinhar, ordenavel, valorParaOrdenar, oculta
  titulo descricao nivel acaoDoCabecalho legenda
  abas={[{ valor, rotulo, filtro? }]} abaInicial
  buscarEm textoDaBusca filtros={[{ id, rotulo, opcoes, valorDe }]} escolherColunas
  selecionavel acoesEmLote={[{ rotulo, icone, onAcionar }]}
  acoesDaLinha edicao={{ formulario, validar?, onSalvar, descricao? }}
  exclusao={{ onExcluir, onDesfazer?, confirmar? }} expandir
  somenteLeitura rodape
  paginar porPagina opcoesPorPagina
  carregando vazio={{ titulo?, descricao?, acao? }} densidade larguraDaLista ordemInicial textos className
/>
```
Na `TabelaAdaptavel`, opções novas que só valem quando passadas (as tabelas que já existem ficam iguais): `distribuir`, `truncar` e `peso`/`larguraMaxima` na coluna, `expandir`/`expandidas`/`onExpandidasChange` e `densidade`.

## Peças do DS usadas
Card do DS (borda, raio, fundo) · `Tabs` (pílula, dentro do card) + `Badge` (contador) · `BarraDeFerramentasDaTabela` · `CampoDeBusca` · `DropdownMenu` (Filtros, Colunas e o menu da linha) · `ChipFiltravel` (filtros aplicados) · `Button` (link "Limpar filtros", ações) · `BalaoDeAcoesEmLote` (com a `SetaDoBalao`) · `TabelaAdaptavel` (colunas, lista no celular, seleção, ordem, acordeão) · `Dica` (texto cortado e nome do menu) · `AlertDialog` (confirmar exclusão) · `toast` do `Toaster` (Desfazer, Alterações salvas) · `SidePanel` (editar) · `Campo` e `Select` (formulário da demonstração) · `Select` (Por página) · `Pagination` · `AcoesDoCard` (rodapé) · `EstadoVazio` · `Skeleton` · `ChipDeEstado` e `.ds-etiqueta-tema` (células da demonstração) · `LinkVerTudo` (prévia).

## Variações e estados
Modelos na documentação: lista administrativa, relatório somente leitura com botões no rodapé, lista simples, prévia no painel com Ver todos e lista com linhas que abrem. Estados: carregando, sem registros, sem resultado (com Limpar filtros), linha selecionada, linha aberta, painel de edição com erro de validação, confirmação de exclusão, aviso com Desfazer. Tema claro e escuro.

## Regras que não estavam no pedido
Implementadas: ordenar pelas colunas; escolher colunas; densidade compacta; selecionar todos os registros (não só a página); a seleção limpa ao trocar de aba, busca ou filtro; cada aba guarda a própria busca e os próprios filtros; voltar à página 1 quando a busca, o filtro ou o por página mudam; estados de carregando, vazio e sem resultado; texto cortado com dica; foco depois de excluir; validação ao editar.
Propostas, para decisão: guardar busca, filtros, aba, ordem e página no endereço; lembrar colunas, por página e densidade de cada pessoa; cabeçalho da tabela fixo ao rolar; andar pelas células com as setas; exportar o que está filtrado ou selecionado; buscar no servidor para listas muito grandes; editar direto na célula; ação em lote com resultado parcial; ações sem permissão desabilitadas com o motivo; linha inteira clicável para abrir a ficha; "atualizado há…" e atualizar; soma no rodapé.

## Acessibilidade
Tabela de verdade (caption, `th scope="col"`, `aria-sort`); total em região `aria-live`; caixas, seta do acordeão (`aria-expanded`/`aria-controls`) e menu com o nome da linha; texto cortado só recebe foco quando foi cortado, e a dica mostra o texto inteiro; exclusão no AlertDialog (prende o foco) e o foco volta para o total; edição no painel lateral (prende o foco, Esc fecha), erros ligados ao campo; os avisos anteriores saem quando o painel abre, para nada cobrir o botão Salvar; alvos de 44 px no toque; com "menos movimento", sem animação de abrir e deslizar; chips de estado com 4,5:1 também na linha selecionada.

## Testes
`pnpm build` e `node scripts/gerar-catalogo.mjs --check` sem erros; checagem de tipos (TypeScript estrito, tipos do React 18) dos arquivos novos sem erros; navegador (Playwright): roteiro de 24 conferências (busca e filtro mudam o total, aba, seleção e "Selecionar os 48", excluir com confirmação e Desfazer, editar com validação, acordeão, por página e páginas) todas certas, sem erro no console; axe sem violações na seção em 390, 768 e 1280 px, nos temas claro e escuro, com seleção, linha aberta, confirmação e painel abertos; sem rolagem lateral da página em 390 px.

## Capturas
Capturas da sessão em 390, 768 e 1280 px (claro e escuro) e o vídeo das interações (filtro e total, seleção em lote, excluir com confirmação, editar, acordeão, por página e paginação).

## Segunda rodada (revisão com print anotado)
- **Abas:** sublinhadas na tabela, mesmo dentro do card (exceção registrada em Feedback › Abas e nas Guidelines).
- **Busca e filtros:** o total em destaque à esquerda; busca, Filtros e Colunas à direita, todos com a mesma altura (40 px; 44 px no toque) e a borda atual dos campos (`BarraDeFerramentasDaTabela` com `inicio`).
- **Ações em lote:** `BalaoDeAcoesEmLote` (novo, `src/app/components/ui/balao-de-acoes-em-lote.tsx`): balão com seta (a `SetaDoBalao` do DS) que aponta para a caixa de selecionar todas, botões de contorno (`Button variant="outline"`), em duas cores para escolher: cinza claro e rosa mais claro que a linha selecionada (`tomDasAcoesEmLote`).
- **Linha aberta:** base cinza alinhada à primeira coluna de dados; `DetalhesDaLinha` com rótulos e valores alinhados; `expandir` recebe as colunas que não aparecem (`ocultas`), para nunca repetir o que já está na linha.
- **Copiar:** `CelulaCopiavel` (ícone de copiar com dica; o texto cortado mostra o valor inteiro na dica).
- **Uma linha por célula:** `umaLinha` (padrão na tabela mestre): reticências e dica, nunca duas linhas.
- **Tocar na linha:** abre os detalhes (`expandir`) OU leva à página do item (`abrirLinha`, com a seta no fim da linha para o teclado). Nunca os dois.
- **Novas peças da TabelaAdaptavel:** `linhaDeTotal`, `ultimaLinha`, `destaque` e `alinhar: "centro"` na coluna, `onLinhaClick`. Na tabela mestre: `paginar="mais"`, `mostrarTotal`.
- **Novos modelos:** visualização de dados (números, barra de participação com `Progress`, tendência com `Variacao` e linha de total), comparação (coluna em destaque e botões na última linha), botão na última linha (Mostrar mais e Adicionar), lista administrativa em que tocar na linha leva à página do item.
- **Testes:** `pnpm build`, catálogo em dia, tipos sem erro, roteiro no navegador em 1280 e 390 px (busca e filtro mudam o total, aba, copiar, seleção nos dois balões, excluir em lote com confirmação e Desfazer, editar com validação, tocar na linha nos dois modos, por página, páginas, Mostrar mais, Adicionar, ordenar a tendência) e axe sem violações.

## Terceira rodada (redesenho da dona do produto)
- **Desenho limpo:** `TabelaAdaptavel aparencia="limpa"`: títulos das colunas numa barra cinza de cantos arredondados, sem linhas; sem fio entre as linhas da tabela (só um fio suave na lista do celular); seta de abrir na cor da marca; detalhes num `CardComBarraLateral` (novo), da seta até o fim da linha, com os blocos numa linha só quando há espaço; `DetalhesDaLinha variante="blocos"` (ícone, rótulo e valor em blocos bem claros).
- **Cabeçalho:** respiro de 32 px dos lados a partir do tablet; título maior em negrito; quantidade da aba escolhida em `Badge` cheio (cor da marca), as outras em `Badge` cinza.
- **Barra de ferramentas:** sem linha embaixo; o `CampoDeBusca` padrão do DS, na mesma altura dos botões Filtros e Colunas (40 px; 44 px no toque).
- **Balão das ações em lote:** branco, sombra difusa (`--shadow-lg`), sem borda; contagem na cor da marca; ações em links sublinhados com ícone, separados por `Separator` vertical; o X no fim. O `Tooltip` do DS não serve aqui (borda fina, sombra curta, feito para textos curtos). As versões cinza e rosa saíram.
- **Rodapé:** intervalo à esquerda, "Por página:" no meio e as páginas à direita, com um fio só em cima.
- **Situação:** o `ChipDeEstado` como ele é no DS (decisão da dona do produto: sem maiúsculas).
- **Todos os modelos** (visualização de dados, comparação, relatório, Mostrar mais, Adicionar, lista administrativa, prévia, acordeão, lista simples) seguem o mesmo desenho, porque todos são a tabela mestre.

## Quarta rodada (respostas da dona do produto)
- Situação: "Mantém como está no DS": o `ChipDeEstado` sem maiúsculas, também na tabela.
- Balão das ações em lote: "Deixe só o excluir na cor rosa": Enviar e-mail e Arquivar na cor do texto (mesmo link sublinhado, com ícone); Excluir na cor da marca.
- Busca: "deixe todos os botões de busca, inclusive o do grid, como está no DS": a tabela usa o `CampoDeBusca` padrão; a opção `forma="pilula"` saiu do DS (nada a usava). O campo padrão já tem a altura dos botões ao lado (40 px; 44 px no toque).

## Quinta rodada (cenários em estudo)
- Celular: a tabela de hoje (todas as informações) ao lado da sugestão (3 informações, Ver detalhes e o botão Ordenar), só como demonstração em "Cenários em estudo"; o componente não mudou.
- Balão das ações numa lista longa: `balaoDasAcoes="acompanha"` (com `distanciaDoTopo`) e `alturaMaxima` (linhas rolando dentro da tabela, títulos das colunas presos, balão parado). Opções novas, em estudo; o padrão continua o mesmo.

## Ordenar no celular
Abaixo de 640 px, o botão Ordenar abre a `FolhaDeOpcoes` (moldura "tela") com as ordens (`opcoesDeOrdem`, ou duas por coluna que ordena); a atual fica marcada; escolher reordena e fecha; Esc, o fundo e arrastar fecham.

## Listas longas e ligar/desligar (respostas de 02/12/2026)
- Os dois modelos do balão viram opções documentadas: A (`balaoDasAcoes="acompanha"`, a página rola e o balão fica à vista) e B (`alturaMaxima`, as linhas rolam dentro da tabela com os títulos das colunas fixos). Novo `paginar="infinito"` (carregamento infinito, usado com o modelo B).
- Hover da linha em cinza claro (`--row-hover`); a linha aberta fica na cor de sempre, sem o cinza.
- "Ligar e desligar cada parte": todas as tabelas usam a mestre e só deixam de ter o que não precisam; a documentação mostra a opção que liga e a que desliga cada parte, com três configurações de exemplo.


## Responsividade: "Ver detalhes" em sanfona no celular (rodada 9, 02/12/2026)
Resposta da dona do produto: "Não gostei... acho que no mobile o exibir/esconder detalhes poderia ser um accordion dentro do grid que traz consigo as informações que estão dentro, sem o card de barrinha colorida."
- Na lista do celular (`aparencia="limpa"`), "Ver detalhes" é uma sanfona (`Accordion` do DS) dentro do próprio registro. As informações abrem logo abaixo das que já aparecem, na mesma régua de rótulo e valor (coluna dos rótulos com 7rem, a mesma nos dados do registro e nos detalhes), sem card em volta; o botão desce e vira "Esconder detalhes", com a seta girando.
- `DetalhesDaLinha` sabe onde está: dentro da sanfona, mostra pares rótulo e valor na régua do registro (sem os blocos cinza nem ícones); fora dela, continua como antes.
- No computador, a linha aberta continua igual (card com a barra da marca, logo abaixo da linha).
- Corrige a rodada 8: a barra no topo do `CardComBarraLateral` no celular vale para os cards soltos, não para os detalhes da tabela.
- `AccordionTrigger` ganhou `semTitulo`: o gatilho fica fora de um título (h3), para não criar um título por registro para os leitores de tela.
- Acessibilidade: o gatilho diz "Ver detalhes: <nome>" ou "Esconder detalhes: <nome>", com aria-expanded; a região aberta é ligada a ele; alvo de 44 px no toque; "menos movimento" tira a animação de altura.
- Documentação: Tabela mestre › "Responsividade: no celular", com a regra e um exemplo de 390 px para tocar.

## Menu na vertical, ferramentas em link e abas em carrossel (rodada 10, 02/12/2026)
Correção da dona do produto: "Botão 3 pontinhos fica sempre na primeira linha do grid no canto direito. Mude para os 3 pontinhos vertical tanto no desk quanto no mobile. Mude os botões colunas, filtros e ordenação para button link tanto no desk quanto no mobile. Separados por um divider vertical. As abas no mobile são carrossel, ou seja, elas não quebram linha, elas deslizam para o lado."
- Menu da linha: ícone MoreVertical (3 pontinhos na vertical), no computador e no celular. No computador, a célula do menu fica alinhada ao topo, na altura da primeira linha do registro; no celular, o menu sai da linha de baixo e vai para o topo do registro, à direita do nome.
- Filtros, Colunas e Ordenar: `Button variant="link" size="sm"` (o botão link do DS, 44 px no toque), separados por `Separator orientation="vertical"`; Ordenar continua só no celular.
- Abas: a tabela usa as `AbasDaPagina` do DS (o mesmo desenho sublinhado), que deslizam para o lado quando não cabem, com o canto esmaecido e a aba escolhida sempre à vista; o conteúdo fica num `tabpanel` ligado à aba. A quantidade de cada aba passa a ter o desenho das AbasDaPagina (rosa claro na escolhida, cinza nas outras).
- Por que as abas quebravam de linha: desde a rodada 2 (01/12/2026), a tabela usava a `TabsList estilo="sublinhado"`, cuja regra no DS é quebrar de linha; o deslizar para o lado estava documentado só para as AbasDaPagina. As regras de Abas e as Guidelines passam a citar a tabela mestre como exceção.

## Rodada 11 (02/12/2026): larguras, celular e as partes que faltavam
- **Larguras pelo conteúdo** (correção da dona do produto: "Precisamos ter uma regra para impedir que algumas colunas tenham espaço em branco sobrando enquanto outras estão faltando, tanto no mobile quanto no desktop"). Com `distribuir`, a TabelaAdaptavel mede o conteúdo de cada coluna (o maior texto e o título). Se tudo cabe, cada coluna recebe o que precisa e a sobra é dividida na proporção de cada uma (até a `larguraMaxima`). Se não cabe, as que precisam de pouco ficam com o que precisam e as maiores dividem o resto por igual. O título nunca quebra de linha (`whitespace-nowrap`) e a coluna nunca fica mais estreita que ele.
- **Celular: 3 informações** ("no mobile prevalece a regra de mostrar os 3 principais campos e esconder os demais, que serão exibidos somente no detalhar"). `camposNoCelular` (padrão 3, contando a principal), pela `prioridade`; as outras vão para Ver detalhes (com `expandir`, chegam em `ocultas`; sem ele, a tabela mostra sozinha as que ficaram de fora). O estudo "No celular: hoje e a sugestão" saiu da documentação: a sugestão virou o padrão.
- **Filtros no painel lateral** (tm-extra-1): `filtrosEm="painel"`. O SidePanel do DS (cabeçalho e barra de ação com o degradê aprovado), uma sanfona (Accordion) por filtro, sem linhas entre as seções, a quantidade marcada no título de cada sanfona (Badge), caixas (Checkbox) de 44 px, "Limpar filtros" e "Ver N registros".
- **Ação em lote com opções** (tm-extra-2): `acoesEmLote` com `opcoes` e `onEscolher`; no balão, o link ganha a seta e abre o menu do DS (DropdownMenu) com o título das opções.
- **Aviso dentro da tabela** (tm-extra-3): `aviso` (ou `(aba) => aviso`), entre as abas e a busca, com respiro em cima e embaixo; Alert do DS. Quatro cenários na documentação: explica a aba, algo em andamento, algo concluído, algo deu errado.
- **Linha atual** (tm-extra-4): `linhaAtual` passa para a TabelaAdaptavel. Exemplo novo: a equipe, com você destacado e a etiqueta "Você" na mesma linha do nome.
- **Duas informações numa célula** (tm-extra-5): exemplos com parceiros (senioridade e experiência em duas colunas) e ocorrências (a explicação em Ver detalhes).

## Atualização de 11/12/2026: explicação da aba numa Nota
Depois da revisão do alerta, texto que só explica algo não é alerta. No aviso dentro da tabela, a explicação da aba (registros arquivados) passa a ser uma Nota (observação, com borda, porque fica no card branco). Os avisos que contam um acontecimento (em andamento, concluído e erro) continuam como Alert.
