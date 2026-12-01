# Mais ações (BotaoMaisAcoes e JanelaDeAcoes)

- **Status:** proposta
- **Componentes:** `BotaoMaisAcoes` e `JanelaDeAcoes` em `src/app/components/ui/mais-acoes.tsx` (arquivo igual nos dois DS)
- **Data:** 2026-12-01
- **Branch:** `claude/regra-abas`
- **Documentação:** Sobreposições › Mais ações (`overlays#mais-acoes`), `showcase/shared/MaisAcoesDocs.tsx`

## Motivo
Pedido da dona do produto (30/11/2026), na revisão do cabeçalho da página: "Criamos um botão que não existia, que é o botão de ações que abre uma modal; ele precisa ser um componente do DS, independente do header." O botão e a janela estavam dentro do `CabecalhoDaPagina`; agora são um componente próprio, que o cabeçalho usa.

## Tela de origem
Cabeçalho da página das telas administrativas (topo no computador e barra flutuante no celular e no tablet).

## API
- `BotaoMaisAcoes`: `acoes` (`{ rotulo, icone?, onSelect?, href?, destrutiva?, confirmacao?: { titulo, descricao?, confirmar? }, desabilitada? }[]`), `rotulo` (padrão "Mais ações"), `forma` ("botao" | "icone" | "redondo"), `titulo`, `descricao`, `componenteDeLink`, `desabilitado`, `textos` (`dica`, `cancelar`), `className`.
- `JanelaDeAcoes`: `aberta`, `onAbertaChange`, `acoes`, `titulo`, `descricao`, `componenteDeLink`, `gatilho` (ref do elemento que recebe o foco de volta), `textos`.

## Mais ações × Botão de ações
- `BotaoMaisAcoes`: ações da página toda ou de uma área grande; abre a janela no estilo da busca.
- `BotaoDeAcoes`: ações de um card, de uma linha de lista ou de tabela; abre um menu preso ao item.
As duas seções da documentação dizem quando usar cada um; os dois usam o mesmo sinal de mais ações (três pontinhos verticais).

## Variações
Forma "botao" (secundário com texto), "icone" (só os pontinhos, com dica) e "redondo" (48 px, com sombra, para barras flutuantes).

## Acessibilidade
Nome sempre "Mais ações" (ou `rotulo`), `aria-haspopup="dialog"` e `aria-expanded`; a lista recebe o foco (listbox com `aria-activedescendant`); setas, Home, End, Enter e Esc; foco preso na janela e devolvido ao botão, também depois da confirmação; botão de 44 px (48 px redondo) e linhas de 48 px; com "menos movimento", as animações das janelas do DS ficam paradas.

## Testes
`pnpm build`, `pnpm catalogo:check`, `comparar-ds.mjs`; Playwright: axe 0 na seção e na janela aberta a 390 e 1280 px (DM claro e escuro; FindLook claro), foco volta ao botão, setas até a destrutiva + Enter abre a confirmação e Esc devolve o foco, sem erro no console.

## Capturas
Seção a 390 e 1280 px, entregues junto desta proposta.
