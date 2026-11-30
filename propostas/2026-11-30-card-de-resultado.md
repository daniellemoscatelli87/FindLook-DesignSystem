# Card de resultado e resumo de resultado

- **Status:** aprovada (dona do produto, 30/11/2026: "Modelo A" do modelo `resumo/opcoes-resumo.png`)
- **Componentes:** `CardDeResultado` e `ResumoDeResultado` em `src/app/components/ui/card-de-resultado.tsx` (mesma API nos dois DS); no DS FindLook, `CardIndicador` ganha `apoio` (como já tinha no DS Dani Moscatelli)
- **Data:** 2026-11-30
- **Branch:** `claude/card-de-resultado`
- **Documentação:** Gráficos › Card de resultado (`graficos#card-de-resultado`) e Gráficos › Resumo de resultado (`graficos#resumo-de-resultado`), logo depois do card de descoberta (Design de inteligência)

## Motivo
Nos resultados das pesquisas da área restrita Dani Moscatelli, cada pergunta tinha um "Resumo" num `Alert` informativo com lâmpada ("A resposta mais escolhida: **Preços mais atrativos** (60%)"). A dona do produto viu três formas (A: card de indicador; B: card de descoberta; C: frase simples) e escolheu a A: "Modelo A, inclusive essa arquitetura de informação desse card como um todo, não só do card de resumo pode ser adotado no DS, e depois atualizado na tela de inteligência de Dani Moscatelli e no FindLook você pode rever a tela Mercado e regiões > Comparativos. Inclua tanto o card de inteligência ele todo, no DS > talvez no mesmo bloco do insight card caso ele já esteja no DS, quanto só o card do resumo."

## Telas de origem
- Área restrita Dani Moscatelli: `apps/area-restrita/src/telas/pesquisas/Resultados.tsx` (card de cada pergunta: número, pergunta, quantas responderam, resumo, gráfico, notas, "O que escreveram em outro", "Ver números", recolhido no celular).
- FindLook: admin › Mercado e regiões › Comparativos (`src/components/admin/AbasDoMercado.tsx`).

## Nomes
- `ResumoDeResultado`: uma camada fina sobre o `CardIndicador` (não um componente novo de desenho). Existe para fixar o uso: rótulo padrão "Resposta mais escolhida", ícone `Trophy`, percentual por padrão e a resposta em negrito no `apoio`. Assim o resumo é igual em todo lugar e também pode ficar sozinho num painel.
- `CardDeResultado`: o card inteiro, na família dos cards do DS (`CardDeArtigo`, `CardDeDepoimento`), descrevendo o que mostra.

## API
`CardDeResultado`: `rotulo` (rótulo pequeno: "Pergunta 6"), `titulo` (a pergunta), `respostas` ("48 responderam"; "1 respondeu"), `contexto` (resto da linha), `resumo` (props do `ResumoDeResultado`), `itens` + `formatar` + `ordenar` + `destaque` (barras prontas, `BarrasOrdenadas` com a 1ª na cor da marca e as outras em cinza), `children` (outro gráfico do DS), `notas`, `extra`, `dados` ("Ver números", `TabelaDeDados` num `Collapsible`), `recolherNoCelular`, `expandido` (impressão), `vazio`, `carregando`, `nivel`, `rotulos`; as outras props vão para o `Card`.
`ResumoDeResultado`: `rotulo`, `valor`, `formato` ("percentual" padrão ou "numero"), `formatar`, `apoio`, `icone`, `className`.

## Desenho
Card do DS só de borda. Cabeçalho: rótulo `text-label` semibold cinza, título `text-body` negrito, linha `text-body-sm` cinza. Resumo: o `CardIndicador` de cada DS (no Dani Moscatelli, número `text-h2`; no FindLook, `text-h3`), até 28rem de largura dentro do card, ícone colorido (`--primary-text`) na base cinza clara (`--muted`), pela regra dos três estados da dona do produto (28/11/2026): colorido na base cinza = informativo, não se toca; colorido na base colorida clara = clicável; cinza na base cinza = desabilitado. A cor vai no próprio ícone (o `CardIndicador` do `main` ainda pinta a base cinza com ícone cinza; a regra dos três estados está na branch `claude/icones-e-beneficios`), sem token novo. Barras: `BarrasOrdenadas` (foco: a 1ª no tom 1 da marca, as outras no cinza de contexto, valor escrito no fim). Notas separadas por uma borda. 16 px entre as partes.

## Variações e estados
Com ou sem notas; escolha única ou múltipla (nota sobre a soma passar de 100%); barras ou outro gráfico; com ou sem resumo; recolhido no celular (abaixo de 768 px, botão de 44 px no cabeçalho; o resumo fica à vista); expandido (impressão: tudo aberto e a tabela à vista); vazio (`EstadoVazio` "Ainda sem respostas aqui"); carregando (esqueleto do resumo e de três barras, `role="status"`).

## Acessibilidade
O card tem o nome do título (`aria-labelledby`); o resumo é um grupo "Resumo"; as barras são `role="img"` com a descrição de todos os valores e a mais escolhida também em negrito; "Ver números" abre a tabela; o botão do celular tem `aria-expanded`, `aria-controls` e nome com a pergunta; seta e entradas com os tokens de movimento, nada se mexe com "menos movimento". Texto cinza `--muted-foreground` e resposta `--foreground` acima de 4,5:1 no card (tokens já medidos do DS).

## Testes (30/11/2026)
- `pnpm build` sem erro nos dois DS; `node scripts/gerar-catalogo.mjs --check` em dia; `node scripts/comparar-ds.mjs <outro DS> --ignorar scripts/comparar-ds-marca.json`: saída 0, 108 arquivos de ui/ iguais (`card-de-resultado.tsx` igual; `apoio` saiu da lista de diferenças do `CardIndicador`).
- `todas-paginas.js` e `quebras-paginas.js`: todas as páginas sem erro (30 no DM, 34 no FindLook). `cab-check.cjs`: cabeçalho sem rolagem lateral de 320 a 1280 px (só as sobreposições esperadas dos alternadores). `cards-altura-check.cjs` e `grid-colunas-check.cjs` na página Gráficos: sem cards desiguais, sem área vazia nas seções novas, nenhuma falha de coluna.
- `res-ds-teste.cjs` (Playwright, 390 e 1280 px, claro e escuro): axe sem violações em `#card-de-resultado` e `#resumo-de-resultado`; nenhum card com rolagem lateral; no celular, botão de 44 px só nos cards com `recolherNoCelular`, abre o gráfico, "Ver números" abre a tabela; no computador, sem botão; cards lado a lado com a mesma altura; sem erro no console; "menos movimento" sem transição na seta.

## Capturas
Pasta de trabalho `card-resultado/`: `ds-dm-*` e `ds-fl-*` (seções a 390 e 1280, claro e escuro; card recolhido e aberto no celular; resumo sozinho).
