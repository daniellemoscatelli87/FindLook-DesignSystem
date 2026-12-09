# Cartão da região já no hover, fixo no clique

- **Status:** em revisão
- **Componente:** `MapaCoropletico` (props `previa`, `onPrevia`, `teclado`) em `src/app/components/ui/graficos.tsx` · `TooltipInformacional` (prop `previa`) em `src/app/components/ui/tooltip-informacional.tsx` (igual no DS Dani Moscatelli)
- **Data:** 2026-12-01
- **Branch:** `claude/findlook-correcoes`
- **Documentação:** Exibição de dados › Mapa com faixas e números (`data#mapa-com-faixas`) · Sobreposições › Tooltip informacional (`overlays#tooltip-informacional`)

## Motivo
Ajuste no mapa de bairros da FindLook: "Percebi que ainda existe um tooltip no hover do mapa; nesse caso vamos mostrar já o tooltip grande no hover e, se a pessoa clicar, o tooltip fica aberto." O mapa só avisava o clique (onEscolher) e mostrava a dica curta no hover; o TooltipInformacional sempre recebia o foco e o ponteiro e tinha o X, o que não serve para uma prévia que acompanha o mouse.

## Tela de origem
FindLook › Mapeamento › card "Mapa dos bairros".

## API
- `MapaCoropletico`: `previa` (região com o contorno forte por cima das vizinhas; a ordem das regiões não muda, para não cancelar um clique), `onPrevia(nome | null)` (mouse ou caneta sobre a região e foco do teclado; null ao sair do mapa ou perder o foco; o toque não tem prévia), `teclado` (uma parada de Tab, setas para a vizinha na direção, Enter ou Espaço escolhem; regiões como botões com nome e valor, `aria-pressed` na escolhida; o mapa vira um grupo com nome).
- `TooltipInformacional`: `previa` (não recebe o ponteiro, não tira o foco, sem o X, com o lugar do X reservado; cliques fora não fecham a prévia).

## Variações e estados
Prévia (contorno forte, cartão sem X) e fixo (região preta, cartão com X). Com zoom, o cartão segue a região (`acompanhar`). Sem animação a mais: o cartão aparece com o esmaecer do balão e, com menos movimento, sem animação.

## Acessibilidade
Teclado igual ao mouse (o foco mostra a prévia, Enter fixa); anel de foco --ring na região; a prévia não rouba o foco; a lista equivalente continua.

## Testes
`pnpm build` e `pnpm catalogo:check`; a seção do mapa aberta a 1280 e 390 px, sem erros no console. No produto: prévia no hover, clique fixa, troca de bairro sem piscar, teclado (Tab, setas, Enter), toque sem prévia (testes de navegador do Mapeamento em 1280, 768 e 390 px).

## Capturas
Na conversa da revisão: prévia, fixo e o vídeo do hover ao clique.
