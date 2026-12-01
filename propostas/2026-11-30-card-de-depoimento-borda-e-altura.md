# Card de depoimento: borda animada, aspas em cinza, mesma altura e cargo em até duas linhas

- **Status:** decisão da dona do produto (30/11/2026): "Era para o card de depoimento ter uma borda animada no hover e o ícone 'aspas' do canto inferior esquerdo ser cinza. E tem que ter uma regra: os cards sempre têm a mesma altura, que é definida a partir do comentário maior, desta forma não fica um card menor e outro maior. E o cargo da pessoa é sempre no máximo uma linha, aplicando reticências se ultrapassar." Depois, ela confirmou a posição das aspas: "É canto superior esquerdo". Correção de 01/12/2026: "Vamos deixar o cargo da pessoa em 2 linhas com reticências aplicado, porém não tem necessidade de mostrar um tooltip com o cargo completo."
- **Tela de origem:** seção de depoimentos da página inicial do site do estúdio (cards com alturas diferentes e um cargo em cinco linhas).
- **Componente:** `CardDeDepoimento` em `src/app/components/ui/card-de-depoimento.tsx` (arquivo idêntico nos dois DS); classes `.ds-card-depoimento` no bloco `@ds-css-puro` do theme.css (igual nos dois DS).
- **Branch:** `claude/depoimento`

## O que muda
1. **Borda animada:** com o mouse em cima (só em telas com mouse) e com o foco do teclado dentro do card, a borda fica mais forte (`--border-strong`) e o feixe do Shine Border do DS (cor da marca num arco de 30% da volta, 2 px, uma volta a cada 6 s) corre por ela. No toque, nada. Com "menos movimento", sem brilho: a borda fica parada na cor da marca (`--primary`). Em CSS puro (`::before` com `conic-gradient` e o ângulo registrado em `@property --ds-card-depoimento-angulo`), para servir às páginas de HTML puro sem script.
2. **Aspas em cinza:** `--muted-foreground`, no mesmo lugar (canto superior esquerdo). Ícone decorativo (`aria-hidden`).
3. **Mesma altura:** o card troca `height: 100%` por `min-height: 100%`. Com `height: 100%`, o card que é item direto de uma trilha flex (a página inicial) não esticava; agora estica até o mais alto em grade, trilha ou carrossel, e dentro de um item (CarouselItem, ItemDaGrade) ocupa a célula. A pessoa fica presa embaixo e tem sempre a altura de um nome em duas linhas mais um cargo em duas linhas, então os divisores ficam na mesma linha. Numa `GradeDeCards`, usar `layout="grade"`.
4. **Cargo em até duas linhas:** `-webkit-line-clamp: 2` (e `line-clamp: 2`), com reticências no fim da segunda linha. Sem dica com o cargo inteiro e sem foco no cargo; o texto completo continua no HTML, para os leitores de tela. (Uma primeira versão, com uma linha e dica, foi trocada por esta na correção de 01/12/2026; o script `ligarCargoDoDepoimento` dessa versão saiu do DS.)

## API
Sem mudança na API do `CardDeDepoimento`.

## Acessibilidade
Cargo inteiro no HTML (leitores de tela); "menos movimento" respeitado; aspas decorativas; contraste das aspas não exigido (decorativo), texto sem mudança.

## Testes (01/12/2026)
- Build dos dois DS sem erro; `gerar-catalogo.mjs --check` em dia nos dois; `comparar-ds.mjs` só com a diferença que já existia (`DescobertaVisual.controles`).
- Seção do card no navegador (390 e 1280 px; DM claro e escuro; com e sem "menos movimento"): axe sem violações, cards da mesma linha com a mesma altura, divisores alinhados, cargo em no máximo duas linhas, sem dica nem foco no cargo, brilho na borda no hover (`ds-card-depoimento-borda`) e borda parada com "menos movimento", sem erros no console e sem rolagem horizontal.
