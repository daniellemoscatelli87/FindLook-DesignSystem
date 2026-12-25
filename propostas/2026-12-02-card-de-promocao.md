# Card de promoção

- **Status:** proposta
- **Componente:** `CardDePromocao` em `src/app/components/ui/card-de-promocao.tsx`
- **Data:** 2026-12-02
- **Branch:** `claude/revisao-cards` (revisão dos cards, junto das outras correções do quadro)
- **Documentação:** Cards › Card de promoção (`cards#card-promocao`)

## Motivo
O card de publicação era usado também para promoções, misturando dois cenários: a publicação conta uma novidade e leva a um texto; a promoção mostra o que está à venda, o preço e o prazo. Nenhum componente do catálogo apresentava um ou mais produtos com preço, desconto e prazo.

## Tela de origem
Quadro de ajustes da dona do produto (revisão dos cards): "Criar uma categoria exclusiva para cards de promoção".

## API
`titulo`, `produtos` ({ nome, preco, precoAntigo?, imagem?, icone? }[]), `acao` ({ rotulo, href | onClick }), `secundaria?` (botão link), `selo` (padrão "Promoção"), `prazo?`, `descricao?`, `formatarPreco?` (padrão: real), `nivel` (2 a 4).

## Variações e estados
Um produto: foto grande com o desconto no canto. De 2 a 4: miniaturas (2 por linha a partir de 22rem de card). Mais de 4: os 4 primeiros e "e mais N". Hover: borda mais forte e a foto aproxima um pouco (parado com menos movimento). Claro e escuro pelos tokens.

## Acessibilidade
article nomeado pelo título; preço lido "De … por …"; desconto com "de desconto" para leitores de tela; prazo com ícone + texto; títulos e nomes em até 2 linhas com o texto inteiro no title; botões do DS com 44 px no toque.

## Testes
`pnpm build` sem erros, `node scripts/gerar-catalogo.mjs --check`, a página Cards aberta no navegador a 1280 e 390 px, no tema claro e no escuro, com e sem menos movimento, sem erro no console e sem rolagem horizontal.

## Capturas
No relatório da revisão dos cards (antes e depois, 1280 e 390 px).
