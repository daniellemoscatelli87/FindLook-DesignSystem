# Mapa: nomes no zoom e ir até a região · Card de convite com números

- **Status:** em revisão
- **Componente:** `MapaCoropletico` (props `nomesNoZoom`, `escalaDosNomes`, `focar`) em `src/app/components/ui/graficos.tsx` · `PartnerCard` (props `numeros`, `divisorDaAcao`, `cta.variante`, `cta.desabilitado`) em `src/app/components/ui/partner-card.tsx` · `Button` (variant `contorno-marca`, o mesmo da revisão dos cards) em `src/app/components/ui/button.tsx`
- **Data:** 2026-12-02
- **Branch:** `claude/findlook-correcoes`
- **Documentação:** Exibição de dados › Mapa com faixas e números (`data#mapa-com-faixas`) · Cards › Card de convite ao parceiro (`cards#card-partner`)

## Motivo
Nova proposta para o mapa de bairros da FindLook: "Use 100% dos componentes que já existem no DS"; busca ao lado do seletor Mapa/Lista; controle de zoom também no computador; "quando a pessoa der bastante zoom no mapa, exibir o nome do bairro dentro da área, mas esse nome só aparece quando tiver bastante zoom para que ele caiba dentro da área". O destaque do bairro com mais lojas foi desenhado a partir do card de convite (selo de ícone, título com destaque, brilho no canto, divisória e ação), com dois números e a ação de contorno. As duas peças já existiam: ganharam só o que faltava.

## Tela de origem
FindLook › Mapeamento › card "Mapa dos bairros".

## API
- `MapaCoropletico`: `nomesNoZoom` (nome dentro da região quando aproximado e quando cabe inteiro, embaixo da pílula do número), `escalaDosNomes` (padrão 2), `focar` (nome da região: aproxima até 3× e centraliza; precisa de `zoom`).
- `PartnerCard`: `numeros` ([{ valor, rotulo, destaque }], dois ou três, com divisória), `cta.variante` ("principal", padrão; "contorno-marca", borda e texto em --primary-text, fundo transparente, hover com a primária a 6% no fundo, toque a 12%, o botão deste card ao lado de outra ação cheia, pedido de 02/12: "Crie um botão de contorno rosa associado ao uso desse modelo de card"; ou "secundaria", o contorno cinza do DS), `cta.desabilitado` e `divisorDaAcao` (padrão true; false tira a linha acima da ação, pedido de 02/12: "remova o divider horizontal acima do botão").

## Variações e estados
Nomes: só a partir da escala mínima e só nas regiões onde cabem; entram com esmaecer (sem animação com menos movimento). Ir até a região: animação de 200 ms do zoom (na hora com menos movimento). Card: com ou sem números; ação cheia, de contorno rosa ou de contorno cinza; hover com a primária a 6% no fundo, toque a 12%, foco com o anel do DS, desabilitado do DS. Contraste: --primary-text 6,4:1 sobre o branco e 5,2:1 sobre --primary-muted; no escuro, pink-300 sobre o grafite.

## Acessibilidade
Os nomes são decorativos (`aria-hidden`): cada região já tem nome no teclado e na lista equivalente; 12 px com contorno da cor do card para contraste sobre qualquer faixa. Números do card numa lista de definição (rótulo e valor); destaque só em texto grande (3:1 ou mais).

## Testes
`pnpm build` e `pnpm catalogo:check`; as duas seções abertas a 1280 e 390 px, sem erros no console. No produto: busca leva ao bairro, zoom no computador e nomes aparecendo só aproximado (testes de navegador do Mapeamento, 1280, 768 e 390 px).

## Capturas
Na conversa da revisão: o mapa no computador e no celular e o vídeo da busca, do zoom com os nomes e do cartão do bairro.
