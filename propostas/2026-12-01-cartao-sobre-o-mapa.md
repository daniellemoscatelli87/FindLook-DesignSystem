# Cartão sobre o mapa

- **Status:** em revisão
- **Componente:** `CartaoSobreOMapa` em `src/app/components/ui/cartao-sobre-o-mapa.tsx` · `MapaCoropletico` (prop `cartao`, etiqueta sem texto) e `LegendaDoMapa` (prop `pontas`, escala contínua) em `src/app/components/ui/graficos.tsx`
- **Data:** 2026-12-01
- **Branch:** `claude/findlook-correcoes`
- **Documentação:** Exibição de dados › Cartão sobre o mapa (`data#cartao-sobre-o-mapa`)

## Motivo
Correção da dona do produto no mapa de bairros da FindLook (01/12/2026): "'Para conferir': como card separado fora do mapa, parece clicável. Transformar num card sobre o mapa, como um pequeno modal em cima do mapa, com os mesmos dados de antes e um botão 'Conferir'; ao tocar em 'Conferir', o mapa fica preenchido com as X lojas novas." O catálogo não tinha um cartão fixo sobre o mapa: o TooltipInformacional é preso a uma região escolhida e fecha; os cards de painel ficam fora do mapa.

## Tela de origem
FindLook › Mapeamento › card "Lojas por bairro".

## API
- `CartaoSobreOMapa`: `titulo`, `numero` (pílula "+N"), `texto`, `acoes` (até duas, Button sm), `ativo`, `nivel`, `className`.
- `MapaCoropletico`: `cartao` e `cantoDoCartao` ("superior", padrão, ou "inferior", à esquerda; escolha o canto com menos regiões importantes); `etiquetas` pode devolver `{ texto: "", extra: "+N" }` para mostrar só o "+N".
- `LegendaDoMapa`: `faixas` opcional; sem faixas, escala contínua entre `pontas` (padrão "Menos", "Mais") e o item `semValor`.

## Variações e estados
Com ou sem número; uma ou duas ações; normal e ativo (modo da ação ligado). Entra com esmaecer; sem animação com menos movimento.

## Acessibilidade
Região com o nome do título; o número também no texto; ações do DS com 44 px no toque; o mapa troca o `aria-label` com o modo; a lista equivalente continua.

## Testes
`pnpm build` e `pnpm catalogo:check`; axe sem violações na seção (1280 e 390 px), nos dois modos; sem erros no console. No produto: Conferir pinta o mapa pelas empresas para conferir e Ver todas as lojas volta (390, 768 e 1280 px).

## Capturas
Na conversa da revisão: o mapa nos dois modos, no celular e no computador, e o vídeo do fluxo Conferir.
