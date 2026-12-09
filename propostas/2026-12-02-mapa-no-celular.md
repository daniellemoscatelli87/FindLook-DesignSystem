# Mapa no celular: card enxuto, seletor só com ícones e mapa travado

- **Status:** em revisão
- **Componente:** `PartnerCard` (prop `formato="enxuto"`) em `src/app/components/ui/partner-card.tsx` · `SegmentedControl` (prop `soIcone`) em `src/app/components/ui/segmented-control.tsx` · `MapaCoropletico` (props `travado`, `onDestravar`, `avisoDaTrava`) em `src/app/components/ui/graficos.tsx`
- **Data:** 2026-12-02
- **Branch:** `claude/findlook-correcoes`
- **Documentação:** Cards › Card de convite ao parceiro (`cards#card-partner`) · Formulários › Controle segmentado (`buttons#segmented`) · Exibição de dados › Mapa com faixas e números (`data#mapa-com-faixas`)

## Motivo
Versão responsiva do mapa de bairros da FindLook: "Campo busca e seletor (mapa/lista) ficam um do lado do outro. O seletor fica só ícones para sobrar mais espaço pra busca"; "Abaixo do campo da busca já vem a versão enxuta e horizontal do card destaque (precisa ter essa versão no DS) ... cantos arredondados, ícone, texto em no máximo duas linhas e chevron; ao tocar no card abre o tooltip no mapa do bairro destaque"; "A informação 'Toque em um bairro para ver as informações dele...' seria legal estar acima do mapa, meio que travando o uso do mapa até a pessoa tocar no próprio mapa ou tocar no card destaque".

## Tela de origem
FindLook › Mapeamento › card "Mapa dos bairros", no celular.

## API
- `PartnerCard`: `formato` ("completo", padrão, ou "enxuto"): horizontal e curto; o card inteiro é a ação (`cta.href` ou `cta.onClick`); ícone na base da marca, título em até duas linhas com o destaque, seta. Sem selo, descrição, números nem botão.
- `SegmentedControl`: `soIcone` (só os ícones à vista, opções quadradas; o nome continua para leitores de tela).
- `MapaCoropletico`: `travado` (aviso por cima do mapa, sem arrastar nem zoom), `onDestravar` (o primeiro toque destrava e escolhe a região tocada) e `avisoDaTrava` (o texto do aviso).

## Variações e estados
Card enxuto (título de 14 px no celular, 16 px a partir de 640 px): parado, hover (borda e sombra xs, seta anda), foco (anel), toque (afunda de leve), desabilitado (sem href). Seletor: só ícones ou ícone e nome. Mapa: travado (véu claro e o aviso no centro, com o ícone Pointer) e livre; o aviso entra com esmaecer, sem animação com menos movimento.

## Acessibilidade
Card enxuto: link ou botão com o nome do título e da ação; alvo de 44 px ou mais. Seletor só com ícones: grupo de botões com o nome de cada opção para leitores de tela. Mapa travado: o aviso é um botão com o texto; Enter destrava; a lista equivalente continua.

## Testes
`pnpm build` e `pnpm catalogo:check`; as três seções abertas a 1280 e 390 px, sem erros no console. No produto: a 390 px, a página rola com o mapa travado; um toque destrava; o card enxuto leva ao bairro com mais lojas e abre o cartão dele (testes de navegador do Mapeamento).

## Capturas
Na conversa da revisão: o rascunho e o resultado a 390 px e o vídeo no celular.
