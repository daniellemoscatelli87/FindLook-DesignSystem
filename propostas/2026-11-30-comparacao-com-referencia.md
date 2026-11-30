# Comparação com referência

**Data:** 30/11/2026 · **Pedido:** dona do produto · **Estado:** proposta (aguardando publicação)

## Motivo

Numa tela de comparativos, o filtro ("5 regiões com mais lojas") mudava só o card da esquerda (barras 100% por grupo), enquanto o card da direita (uma rosca com o total) ficava fixo. Além de o filtro parecer valer para a tela toda, os dois cards contavam quase a mesma história em desenhos diferentes, o que dificulta comparar. Decisão da dona do produto: um card só, com o total como régua.

## Tela de origem

Produto (privado): área administrativa, Inteligência › Comparativos. Aqui, só o padrão genérico, com dados fictícios.

## API

- `BarrasEmpilhadas100`: `linhas[].referencia?: boolean`. A linha de referência (por exemplo, o total) ganha um leve destaque (fundo `--muted`, rótulo em negrito). Uma só, sempre a primeira.
- `DescobertaVisual`: `controles?: React.ReactNode`. Controles que valem para o card inteiro (por exemplo, um `Select`), logo abaixo do contexto e antes do gráfico.

## Variações

- Com e sem controles.
- Com a linha de referência e só com os grupos (sem `referencia`, igual ao que já existia).

## Acessibilidade

- A linha de referência entra na descrição do gráfico (`aria-label`) como as demais; o destaque é só visual, e o rótulo diz o que ela é ("Cidade toda").
- Os controles seguem a ordem de leitura: título, contexto, controles e gráfico.
- O destaque não depende só de cor: a linha de referência também tem o rótulo em negrito e fica separada das demais.

## Testes

`pnpm build` e `pnpm catalogo:check`; página Gráficos › Comparação com referência aberta no computador e no celular, sem erro no console.
