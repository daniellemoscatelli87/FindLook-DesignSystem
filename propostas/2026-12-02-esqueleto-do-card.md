# Esqueleto do card

- **Status:** proposta
- **Componente:** `EsqueletoDoCard` em `src/app/components/ui/esqueleto-do-card.tsx`
- **Data:** 2026-12-02
- **Branch:** `claude/revisao-cards` (revisão dos cards, junto das outras correções do quadro)
- **Documentação:** Cards › Carregando (`cards#card-carregando`)

## Motivo
O estado Carregando da página Cards era feito à mão com barras do Skeleton grudadas, sem respiro ("aspecto de rabisco"), e não representava a anatomia dos cards.

## Tela de origem
Quadro de ajustes da dona do produto (revisão dos cards): "Redesenhar o estado de carregamento (Skeleton)".

## API
`modelo` ("padrao" | "midia" | "horizontal" | "indicador" | "peca" | "lista"), `linhas?`, `comAcao?`, `rotulo` (padrão "Carregando"), `className`.

## Variações e estados
Seis modelos, um por anatomia de card. Brilho suave que atravessa os blocos (2,5 × --duration-xslow, --ease-in-out); parado com menos movimento. Blocos em --muted, linhas em pílula, a linha da ação com o divisor suave.

## Acessibilidade
role="status" com o texto "Carregando" uma vez, aria-busy; os blocos ficam escondidos dos leitores de tela; sem piscar.

## Testes
`pnpm build` sem erros, `node scripts/gerar-catalogo.mjs --check`, a página Cards aberta no navegador a 1280 e 390 px, no tema claro e no escuro, com e sem menos movimento, sem erro no console e sem rolagem horizontal.

## Capturas
No relatório da revisão dos cards (antes e depois, 1280 e 390 px).
