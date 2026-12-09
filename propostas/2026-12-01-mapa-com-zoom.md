# Mapa com zoom e região escolhida pintada de preto

- **Status:** em revisão
- **Componente:** `MapaCoropletico` em `src/app/components/ui/graficos.tsx` (props `zoom`, `dicas`, `rotulosDoZoom`; escolhida pintada) · `TooltipInformacional` em `src/app/components/ui/tooltip-informacional.tsx` (props `acompanhar`, `manterAbertoEm`)
- **Data:** 2026-12-01
- **Branch:** `claude/findlook-correcoes`
- **Documentação:** Exibição de dados › Mapa com faixas e números (`data#mapa-com-faixas`) · Sobreposições › Tooltips (`overlays#tooltip-informacional`)

## Motivo
Correções da dona do produto no mapa de bairros da FindLook (30/11/2026): "No desktop: deixar o tooltip abrindo em cima do mapa mesmo, porém o local selecionado fica pintado de preto pra destacar mais (hoje ele só fica com uma borda preta)" e "Permitir zoom no mapa para viabilizar a seleção de um bairro." O MapaCoropletico só marcava a escolhida com contorno e não tinha zoom; no celular, os bairros pequenos do centro não davam para tocar. O mapa do produto, que era feito à mão, passa a usar o MapaCoropletico do DS.

## Tela de origem
FindLook › Mapeamento › card "Lojas por bairro" (antes "Mapa dos bairros").

## API
- `zoom?: boolean` — botões + e − (e "Ver o mapa inteiro" quando aproximado), pinça e arrasto. Escala de 1 a 4×.
- `dicas?: boolean` (padrão `true`) — desligue enquanto um cartão do mapa estiver aberto (um balão por vez).
- `rotulosDoZoom?: { grupo, aproximar, afastar, inteiro }` — textos dos botões (padrão em português).
- A escolhida: `fill` `--mapa-escolhida`, borda `--card`; pílula grafite com borda branca. O `<figure>` ganha `data-zoom` com a escala atual.
- `TooltipInformacional`: `acompanhar` (posição recalculada a cada quadro) e `manterAbertoEm` (elemento cujos toques não fecham o cartão).

```tsx
<MapaCoropletico viewBox={geo.viewBox} regioes={geo.bairros} valores={lojas} faixas={faixas} etiquetas={…}
  escolhida={bairro} onEscolher={setBairro} zoom dicas={!bairro} rotulo="…" rotuloDoValor={…} />
<TooltipInformacional ancora={{ getBoundingClientRect: () => bloco.querySelector("path[data-escolhida]")!.getBoundingClientRect() }}
  acompanhar manterAbertoEm={bloco} lado="bottom" aberto … />
```

## Variações e estados
- Escala 1 (botão − desabilitado; "Ver o mapa inteiro" escondido), aproximado (os três botões), 4× (botão + desabilitado).
- Toque parado escolhe a região; arrasto e pinça não escolhem e fecham a dica curta.
- Com menos movimento, os botões mudam a escala na hora (sem animação).

## Acessibilidade
- Botões do DS com nome ("Aproximar o mapa", "Afastar o mapa", "Ver o mapa inteiro"), Dica do nome no mouse e no foco, 44 px no toque, grupo "Zoom do mapa".
- O mapa continua `role="img"` com o resumo no `aria-label` (o produto acrescenta a região escolhida); a mesma informação existe em lista.
- A escolhida não depende só da cor: o cartão abre com o nome dela e recebe o foco.

## Testes
- `pnpm build` e `pnpm catalogo:check` sem erros; axe sem violações na seção do mapa (1280 e 390 px).
- No produto, com toque emulado (CDP) a 390, 768, 1024 e 1280 px: + aproxima e o cartão continua preso ao bairro; arrasto de um dedo move o mapa; pinça aproxima; toque num bairro com o mapa aproximado escolhe esse bairro; "Ver o mapa inteiro" volta; sem rolagem lateral e sem erros no console.

## Capturas
Na conversa da revisão: mapa no computador e no celular, aproximado, e o vídeo do zoom no celular.
