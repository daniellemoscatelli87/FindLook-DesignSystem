# Card com barra lateral

- **Status:** proposta
- **Componente:** `CardComBarraLateral` em `src/app/components/ui/card-com-barra-lateral.tsx`
- **Data:** 2026-12-02
- **Branch:** `componente/tabela-mestre`
- **Documentação:** Cards › Card com barra lateral (`cards#card-barra-lateral`)

## Motivo
No redesenho da tabela mestre, os detalhes da linha aberta ficam num card com uma barra colorida à esquerda. O pedido: "card com cantos arredondados, exceto no lado esquerdo, onde está a barra vertical colorida, para que a barra se encaixe perfeitamente no card". Nenhum card do catálogo tem essa forma (o Card, o CardComCabecalho e os alertas têm os quatro cantos iguais).

## Tela de origem
Tabela mestre (Exibição de dados › Tabela mestre): os detalhes da linha aberta.

## API
`<CardComBarraLateral tom="marca" as="div" className="p-4">…</CardComBarraLateral>`. `tom`: "marca" (padrão), "neutro", "sucesso", "aviso", "erro", "info". Demais atributos HTML repassados (id, role, aria-label).

## Variações e estados
Seis tons. Sem hover nem clique próprios. Tema claro e escuro (fundo --card, borda --border, barra no token do tom).

## Acessibilidade
A barra é decorativa (pseudo-elemento); o tom sempre aparece também nas palavras. Quando o card é uma região (detalhes da linha), recebe role e nome de quem usa.

## Testes
`pnpm build`, catálogo em dia, tipos sem erro; axe sem violações na seção e na tabela mestre em 1280 e 390 px, claro e escuro.

## Capturas
Capturas da sessão: `card-barra-lateral` (seção) e a linha aberta da tabela mestre.
