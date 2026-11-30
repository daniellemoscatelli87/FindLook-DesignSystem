# Card de depoimento: borda animada, aspas em cinza, mesma altura e cargo em uma linha

- **Status:** decisão da dona do produto (30/11/2026): "Era para o card de depoimento ter uma borda animada no hover e o ícone 'aspas' do canto inferior esquerdo ser cinza. E tem que ter uma regra: os cards sempre têm a mesma altura, que é definida a partir do comentário maior, desta forma não fica um card menor e outro maior. E o cargo da pessoa é sempre no máximo uma linha, aplicando reticências se ultrapassar." Depois, ela confirmou a posição das aspas: "É canto superior esquerdo".
- **Tela de origem:** seção de depoimentos da página inicial do site do estúdio (cards com alturas diferentes e um cargo em cinco linhas).
- **Componente:** `CardDeDepoimento` em `src/app/components/ui/card-de-depoimento.tsx` e o novo `ligarCargoDoDepoimento` em `src/app/components/ui/ligar-cargo-do-depoimento.ts` (arquivos idênticos nos dois DS); classes `.ds-card-depoimento` no bloco `@ds-css-puro` do theme.css (igual nos dois DS).
- **Branch:** `claude/depoimento`

## O que muda
1. **Borda animada:** com o mouse em cima (só em telas com mouse) e com o foco do teclado dentro do card, a borda fica mais forte (`--border-strong`) e o feixe do Shine Border do DS (cor da marca num arco de 30% da volta, 2 px, uma volta a cada 6 s) corre por ela. No toque, nada. Com "menos movimento", sem brilho: a borda fica parada na cor da marca (`--primary`). Em CSS puro (`::before` com `conic-gradient` e o ângulo registrado em `@property --ds-card-depoimento-angulo`), para servir às páginas de HTML puro sem script.
2. **Aspas em cinza:** `--muted-foreground`, no mesmo lugar (canto superior esquerdo). Ícone decorativo (`aria-hidden`).
3. **Mesma altura:** o card troca `height: 100%` por `min-height: 100%`. Com `height: 100%`, o card que é item direto de uma trilha flex (a página inicial) não esticava; agora estica até o mais alto em grade, trilha ou carrossel, e dentro de um item (CarouselItem, ItemDaGrade) ocupa a célula. A pessoa fica presa embaixo e tem sempre a altura de um nome em duas linhas mais o cargo, então os divisores ficam na mesma linha. Numa `GradeDeCards`, usar `layout="grade"`.
4. **Cargo em uma linha:** `white-space: nowrap` com reticências. Quando o cargo não cabe, o texto inteiro aparece na dica curta do DS (nunca no `title` do navegador, que não abre no toque nem no teclado): em React, a `Dica`, com o cargo focável só quando está cortado; em HTML puro, `ligarCargoDoDepoimento()` põe `data-ds-dica` e `tabindex="0"` só nos cargos cortados e mede de novo quando a largura muda. O texto inteiro continua no HTML, para os leitores de tela.

## API
Sem mudança na API do `CardDeDepoimento`. Novo: `ligarCargoDoDepoimento(raiz?)` (devolve a função que desliga), `cargoCortado(el)` e `marcarCargoDoDepoimento(el)`.

## Acessibilidade
Dica abre com mouse, foco do teclado e toque; foco visível no cargo cortado (anel `--ring`); "menos movimento" respeitado; aspas decorativas; contraste das aspas não exigido (decorativo), texto sem mudança.

## Testes (30/11/2026)
- Build dos dois DS sem erro; `gerar-catalogo.mjs --check` em dia nos dois; `comparar-ds.mjs` só com a diferença que já existia (`DescobertaVisual.controles`).
- Seção do card no navegador (390 e 1280 px; DM claro e escuro; com e sem "menos movimento"): axe sem violações, cards da mesma linha com a mesma altura, divisores alinhados, cargo em uma linha, dica no cargo cortado (mouse e teclado), brilho na borda no hover (`ds-card-depoimento-borda`) e borda parada com "menos movimento", sem erros no console e sem rolagem horizontal.
