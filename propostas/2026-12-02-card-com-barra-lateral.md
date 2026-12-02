# Card com barra lateral

- **Status:** proposta
- **Componente:** `CardComBarraLateral` em `src/app/components/ui/card-com-barra-lateral.tsx`
- **Data:** 2026-12-02
- **Branch:** `componente/tabela-mestre`
- **Documentação:** Cards › Card com barra lateral (`cards#card-barra-lateral`)

## Motivo
No redesenho da tabela mestre, os detalhes da linha aberta ficam num card com uma barra colorida à esquerda. O pedido: "card com cantos arredondados, exceto no lado esquerdo, onde está a barra vertical colorida, para que a barra se encaixe perfeitamente no card". Nenhum card do catálogo tem essa forma (o Card, o CardComCabecalho e os alertas têm os quatro cantos iguais).

## Tela de origem
Tabela mestre (Exibição de dados › Tabela mestre): os detalhes da linha aberta. Depois, o card "Atualização do Modelo de Card": "O card que está em anexo deve ser alterado para o modelo de card branco que tem uma linha vertical colorida na esquerda, o mesmo que aparece na tabela quando a linha é expandida. Esse card precisa virar um componente, ou novo modelo de card." O card do anexo é o aviso de onde vêm os dados de uma tela da área administrativa (etiqueta à esquerda, divisória, título e descrição, num fundo cinza).

## API
`<CardComBarraLateral tom="marca" as="div" className="p-4">…</CardComBarraLateral>` (livre) ou `<CardComBarraLateral icone={<Building2 />} titulo="…" descricao="…" />` (aviso com ícone: `IconeComBase` tamanho "lg" à esquerda, alinhado ao topo do título, sem divisória; `tomDoIcone` padrão "informativo"; `nivelDoTitulo` 2, 3 ou 4). `tom`: "marca" (padrão), "neutro", "sucesso", "aviso", "erro", "info". Demais atributos HTML repassados (id, role, aria-label).

## Variações e estados
Seis tons. Sem hover nem clique próprios. Tema claro e escuro (fundo --card, borda --border, barra no token do tom).

## Acessibilidade
A barra é decorativa (pseudo-elemento); o tom sempre aparece também nas palavras. Quando o card é uma região (detalhes da linha), recebe role e nome de quem usa.

## Testes
`pnpm build`, catálogo em dia, tipos sem erro; axe sem violações na seção e na tabela mestre em 1280 e 390 px, claro e escuro.

## Capturas
Capturas da sessão: `card-barra-lateral` (seção) e a linha aberta da tabela mestre.

## Correção (aviso com ícone)
"Troque a tag 'receita federal' por um ícone grande alinhado ao conteúdo que está à direita do card. Remova o divider vertical." O aviso passa a ser uma opção do próprio card (`icone`, `titulo`, `descricao`), sem etiqueta e sem divisória. A opção `moldura="barra-lateral"` da `FaixaDeEstado` saiu.

## Responsividade
No celular (abaixo de 640 px), a barra vai para o topo do card, na largura toda; o lado de cima fica reto e os cantos arredondados vão para baixo (a lógica do computador espelhada). Pedido: "No mobile, quando o usuário expande uma linha, no card que tem a borda colorida, a borda fica no topo do card, não mais na lateral. Isso serve como padrão para esse componente no DS na parte de responsividade."

## Levantamento (02/12/2026)
"Altere esses casos que você trouxe para o novo modelo de card com a barra colorida e me traga para eu analisar cada caso como ficou." No exemplo Cards › Andamento de tarefa, o estado (antes, a faixa rosa com o chip "Pausada") passa a ser o card com barra lateral, com o ícone grande de pausa em base cinza (tom "desabilitado", a regra da base do ícone para o que está parado), o título e o texto. Capturas antes × depois em 1280 e 390 px.
