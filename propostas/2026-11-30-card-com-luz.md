# Card com luz

- **Status:** proposta (decisão da dona do produto em 30/11/2026; publicação com o "sim" dela)
- **Componentes:** `CardDeFrente` e `GradeDeFrentes` em `src/app/components/ui/card-frente.tsx`; `LuzDoCursor` e `useLuzDoCursor` em `src/app/components/ui/luz-do-cursor.tsx`; `ligarLuzDoCursor` (script sem React, para páginas de HTML puro) em `src/app/components/ui/ligar-luz-do-cursor.ts`. Os três arquivos são iguais nos dois DS.
- **CSS puro:** classes `.ds-com-luz`, `.ds-luz-cursor`, `.ds-card-frente` (e partes) e `.ds-grade-frentes` em `src/styles/theme.css`, bloco `@ds-css-puro:card-com-luz:inicio` … `:fim`, igual nos dois DS.
- **Data:** 2026-11-30
- **Branch:** `claude/card-com-luz`
- **Documentação:** DM: Padrões do site › Card com luz (`site#site-frentes`), com as seis frentes reais do Projeto Piloto. FindLook: Moldura do site › Card com luz (`site#site-card-com-luz`), com os textos da demonstração "Do outro lado da busca" da página do lojista, identificados como exemplo.

## Motivo
Nos cards do "Escopo de atuação" do Projeto Piloto (site Dani Moscatelli), a luz que segue o mouse usava `--primary-muted`, um rosa muito claro que, na seção escura, parecia branco e apagava o texto. A dona do produto viu três propostas e escolheu a opção A, "Luz vermelha suave": a mesma luz que segue o mouse, na cor da marca e bem mais fraca, e o contorno que acende de leve. Nas palavras dela: "Opção A.. torne padrão no DS esse modelo de card tanto para dark quanto light mode em ambos os DS... e atualize a página no site de Dani Moscatelli".

## Regra
- A luz: `radial-gradient(260px circle at <mouse>, <cor>, transparent 70%)`. Cor: `--primary` a 8% no tema claro (o valor que o card claro já usava) e a 22% no escuro (a opção A). Contorno no hover: `--primary-text` a 35% nos dois temas (no escuro do DM, rgba(232,128,128,.35), o valor do modelo).
- O card segue o tema de onde está: card branco do DS fora de `.dark`; vidro claro (branco a 4%, borda a 12%, desfoque de 10 px) dentro de `.dark` (a página toda, só uma seção, ou o próprio card com `tom="escuro"`).
- Os outros comportamentos do card da página continuam: subir 6 px com `--shadow-xl`, balanço do ícone, número que ganha a cor de destaque e barra que cresce (os dois opcionais, desligados na página). No claro, a base do ícone fica cheia na cor da marca no hover; no escuro, o ícone continua no vidro (decisão de 19/11/2026: o card não é clicável). A luz que dava a volta na borda (Shine Border) saiu: o modelo A troca essa borda pelo contorno que acende de leve.
- Uma fonte só do desenho: as classes em CSS puro. Os componentes em React só montam o HTML com elas; as páginas em HTML puro usam as mesmas classes e ligam a luz com `ligarLuzDoCursor()`.

## API
```tsx
<GradeDeFrentes rotulo="Frentes de atuação">
  <CardDeFrente icone={<Search />} titulo="…" subtitulo="…" descricao="…" temas={["Pesquisa", "Comportamento"]} />
</GradeDeFrentes>

const luz = useLuzDoCursor();
<Card className={luz.className} onPointerMove={luz.onPointerMove}><LuzDoCursor />…</Card>
```
- `CardDeFrente`: `icone`, `titulo`, `subtitulo`, `descricao`, `temas` (opcional; vazio tira os temas e o divisor), `rotuloTemas` ("Temas"), `tom` (`"auto"`, padrão, ou `"escuro"`), `numero` + `mostrarNumero`, `barra`, `nivelTitulo` (h3), e as props de `article`. Mudança: `tom` era `"escuro"` (padrão) ou `"claro"`; agora o padrão segue o tema e `"claro"` deixou de existir (o card claro é o padrão fora de `.dark`).
- `GradeDeFrentes`: 1 coluna até 767 px, 2 a partir de 768 px, 3 a partir de 1024 px; cards lado a lado com a mesma altura.
- `htmlDoCardDeFrente({ id, svgDoIcone, titulo, subtitulo, descricao, temas, … })`: o HTML de um card.
- `ligarLuzDoCursor(raiz?)`: liga a luz em todos os `.ds-com-luz` e devolve a função que desliga.

## Estados
- Repouso: sem luz e sem sombra (card só de borda).
- Hover (só com mouse: `(hover: hover) and (pointer: fine)`): luz que segue o cursor, contorno aceso, card sobe, ícone balança.
- Foco do teclado num link dentro do card: luz parada e contorno aceso.
- Menos movimento: sem subir e sem balanço; a luz aparece parada, vinda do alto do card (o script não a move).
- Toque: nada acontece (sem luz, sem contorno aceso, sem subir).
- Menos transparência: o vidro escuro vira fundo sólido (`--secondary`).

## Acessibilidade e contraste
- Cada card é um `article` nomeado pelo título; os temas são uma lista com nome; ícone, luz, número e barra com `aria-hidden`.
- Contraste medido com o mouse em 3 pontos do card (30/11/2026), no texto mais fraco, contra o pior pixel de fundo debaixo dele com a luz acesa: DM 4,9:1 no claro e 6,8:1 no escuro; FindLook 4,7:1 no claro e 10,4:1 no escuro. Na página do Projeto Piloto (seção escura com as manchas vermelhas), nos 6 cards: texto corrido 5,3:1 e subtítulo 5,4:1 no pior ponto.
- No escuro, o subtítulo e o texto corrido do card são um pouco mais claros que o padrão do tema: `color-mix(--primary-text 75%, --primary-foreground)` e `color-mix(--muted-foreground 65%, --foreground)`. Com as cores padrão, a luz de 22% sobre as manchas vermelhas do Projeto Piloto derrubava o texto corrido para 3,8:1 e o subtítulo para 4,2:1.
- axe sem violações na seção, a 390 e 1280 px, claro e escuro, nos dois DS.

## Testes
`pnpm build`, `gerar-catalogo --check`, `comparar-ds.mjs` (código 0 nos dois sentidos), `todas-paginas.js`, `quebras-paginas.js`, `cards-altura-check.cjs` e `grid-colunas-check.cjs` (página do site), axe e o teste do hover com o mouse em 3 pontos (`card-luz/ds-teste.cjs`, com toque e menos movimento).
