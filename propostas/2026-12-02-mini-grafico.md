# Minigráfico

- **Status:** proposta
- **Componente:** `MiniGrafico` em `src/app/components/ui/mini-grafico.tsx`
- **Data:** 2026-12-02
- **Branch:** `claude/revisao-cards` (revisão dos cards, junto das outras correções do quadro)
- **Documentação:** Cards › Cards com gráfico (`cards#card-graficos`)

## Motivo
Os cards de KPI usavam um LineChart do Recharts montado à mão, fora dos gráficos oficiais do DS. Faltava um gráfico pequeno oficial para cards de indicador.

## Tela de origem
Quadro de ajustes da dona do produto (revisão dos cards): "Integrar os gráficos oficiais do Design System aos cards".

## API
`valores`, `tipo` ("linha" | "area" | "barras"), `tom` ("destaque" | "contexto"), `rotulo?`, `pontoFinal`, `animar`, `className`. Uso: `<CardIndicador grafico={<MiniGrafico valores={…} />} />`.

## Variações e estados
Linha (curva suave do DS e ponto no último valor), área (degradê) e barras (o último período cheio). Entrada: a linha se desenha, as barras crescem de baixo, uma depois da outra; parado com menos movimento. Estica sem distorcer o traço.

## Acessibilidade
Decorativo (aria-hidden) quando o número já está escrito no card; com `rotulo`, vira imagem com nome. Só tokens de gráfico (--chart-1, --chart-neutral).

## Testes
`pnpm build` sem erros, `node scripts/gerar-catalogo.mjs --check`, a página Cards aberta no navegador a 1280 e 390 px, no tema claro e no escuro, com e sem menos movimento, sem erro no console e sem rolagem horizontal.

## Capturas
No relatório da revisão dos cards (antes e depois, 1280 e 390 px).
