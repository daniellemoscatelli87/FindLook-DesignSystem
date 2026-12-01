# Tabela mestre (datagrid)

- **Status:** proposta
- **Componente:** `TabelaMestre` em `src/app/components/ui/tabela-mestre.tsx` (e opções novas da `TabelaAdaptavel` em `src/app/components/ui/tabela-adaptavel.tsx`)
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
Card do DS (borda, raio, fundo) · `Tabs` (pílula, dentro do card) + `Badge` (contador) · `BarraDeFerramentasDaTabela` · `CampoDeBusca` · `DropdownMenu` (Filtros, Colunas e o menu da linha) · `ChipFiltravel` (filtros aplicados) · `Button` (link "Limpar filtros", ações) · `BarraDeAcoesEmLote` · `TabelaAdaptavel` (colunas, lista no celular, seleção, ordem, acordeão) · `Dica` (texto cortado e nome do menu) · `AlertDialog` (confirmar exclusão) · `toast` do `Toaster` (Desfazer, Alterações salvas) · `SidePanel` (editar) · `Campo` e `Select` (formulário da demonstração) · `Select` (Por página) · `Pagination` · `AcoesDoCard` (rodapé) · `EstadoVazio` · `Skeleton` · `ChipDeEstado` e `.ds-etiqueta-tema` (células da demonstração) · `LinkVerTudo` (prévia).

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
