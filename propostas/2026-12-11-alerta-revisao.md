# Alerta: revisão (um tamanho só, descrição em cinza, acordeão no celular)

- **Status:** proposta
- **Componente:** `Alert` em `src/app/components/ui/alert.tsx` e `AlertaComAcao` (com `BotaoDoAlerta` e `LinkDoAlerta`) em `src/app/components/ui/alerta-com-acao.tsx`
- **Data:** 2026-12-11
- **Branch:** `componente/alerta`
- **Documentação:** Feedback › Alertas (`feedback#alerta-compacto`, `feedback#alerta-acordeao`, `feedback#titulo-e-descricao`, `feedback#cor-do-texto-do-alerta`) e Feedback › Alerta com ação (`feedback#alerta-com-acao`)

## Motivo
Card do quadro "alerta-revisao", em várias rodadas de anotação. O alerta ocupava espaço demais no celular, tinha dois tamanhos com desenhos diferentes e pintava a descrição na cor do tom, o que pesava a leitura. O Alerta com ação misturava a ordem das ações, quebrava uma ação embaixo da outra no celular e era usado para mostrar listas de requisitos, que são um status. Esta revisão junta tudo num tamanho só, compacto, com o título na cor do tom e a descrição em cinza, e dá ao celular um acordeão para descrições longas.

Esta proposta substitui o tamanho separado da `propostas/2026-12-10-alerta-compacto-e-fechar.md`: o "x" opcional continua; o tamanho compacto passou a ser o único.

## Tela de origem
Etapas (Stepper) e cadastro em etapas (caixas de estado e coluna lateral), avisos do painel administrativo e mensagens de formulário.

## API
`Alert`:
- `tom` ("neutro" · "info" · "sucesso" · "aviso" · "erro") ou `variant`; `icone` troca o ícone.
- `onFechar`, `rotuloFechar` (padrão "Fechar"): o "x", na cor de texto do tom.
- `ocultarIconeNoCelular` (novo): tira o ícone abaixo de 640 px.
- `recolhivel` (novo): `true` força o acordeão em qualquer tela; `false` desliga; sem a prop, o acordeão liga só no celular, com descrição de mais de duas linhas.
- `tamanho` continua aceito por compatibilidade; "padrao" e "compacto" têm o mesmo desenho.

`AlertaComAcao`:
- `tom`, `titulo`, `children` (descrição, com `<p>`, `<ul>` ou `<ol>`), `acoes` (um `BotaoDoAlerta` e, se precisar, um `LinkDoAlerta`), `icone`, `onFechar`, `rotuloFechar`, `ocultarIconeNoCelular`, `rotuloMaisAcoes` (padrão "Mais ações").
- `recolhivel` só vale sem ações; `itens` e `rotulosDosItens` continuam, mas a orientação é mostrar requisitos fora do alerta (Lista de requisitos); `destaque` mantido só por compatibilidade.

## Variações e estados
- Caixa: fundo do card com a cor do estado a 7% (9% no aviso), borda a 22%, respiro de 12 × 16 px, cantos de 16 px, altura do próprio conteúdo.
- Ícone sempre presente: base de 40 px na cor do estado a 18% (30% no aviso), ícone de 20 px.
- Título de 14 px em negrito na cor de texto do tom; descrição de 14 px, regular, em `--muted-foreground`, 4 px abaixo; só título: centralizado na altura do ícone, com ponto final.
- Acordeão (celular): título vira botão com seta numa coluna própria; aberto, o título sobe para o topo do ícone; com seta, sem "x". Alerta com ação nunca vira acordeão.
- Alerta com ação: link à esquerda e botão em cápsula à direita, sempre embaixo do texto e na coluna do texto; botão, link e três pontinhos com 32 px de desenho (44 px de toque); quando não cabem lado a lado, o link vai para um botão redondo de três pontinhos, num círculo cheio com o fundo do botão, que abre o menu do DS; botão ocupado (`aria-busy`) esmaecido e sem clique; desabilitado nas cores de desabilitado.
- Temas claro e escuro.

## Acessibilidade
- `role="alert"` para aviso e erro; `role="status"` para os demais.
- Acordeão: botão com `aria-expanded` e `aria-controls`; movimento da seta e da descrição com os tokens do DS, parado com "menos movimento".
- Contraste medido no navegador (Playwright: cor calculada do texto sobre o fundo pintado do alerta, com o texto escondido na captura), claro · escuro:
  - título: erro 5,73:1 · 7,5:1; aviso 4,78:1 · 8,0:1; informação 5,08:1 · 6,2:1; sucesso 5,09:1 · 6,2:1;
  - descrição: erro 4,80:1 · 8,3:1; aviso 5,1:1 · 7,3:1; informação 4,96:1 · 7,7:1; sucesso 4,93:1 · 7,7:1;
  - texto do botão do Alerta com ação: info 7,2:1 · 6,5:1; sucesso 7,2:1 · 6,6:1; aviso 6,7:1 · 5,5:1; erro 7,5:1 · 8,4:1; com o mouse em cima, o menor é 4,92:1 (aviso, escuro).
- Botão, link, três pontinhos e "x": área de toque de 44 px por fora do desenho.

## Testes
- `pnpm build` sem erros e `pnpm catalogo:check` OK.
- Site servido do `dist/` e conferido com Playwright em 1280 e 390 px: páginas Feedback, Padrões do produto, Ícones, Grid e espaçamento, Etapas e a inicial, sem erros no console e sem rolagem horizontal; o acordeão aparece no celular (seta, sem "x") e com `recolhivel`; os três pontinhos aparecem quando as ações não cabem.
- Contraste medido como descrito acima, nos temas claro e escuro.

## Capturas
Entregues no card "alerta-revisao" do quadro.
