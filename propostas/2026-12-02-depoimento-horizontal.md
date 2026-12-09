# Card de depoimento horizontal

- **Status:** proposta
- **Componente:** `CardDeDepoimento` com `orientacao="horizontal"` em `src/app/components/ui/card-de-depoimento.tsx` (arquivo idêntico nos dois DS); classes `.ds-card-depoimento--horizontal` e `.ds-card-depoimento__corpo` no bloco `@ds-css-puro` do theme.css (igual nos dois DS)
- **Data:** 2026-12-02
- **Branch:** `componente/depoimento-horizontal` (criada a partir de `componente/tabela-mestre`)
- **Documentação:** Site › Card de depoimento horizontal (`site#site-depoimento-horizontal`); no DS Dani Moscatelli, Seções do site › Card de depoimento horizontal (`secoes-site#secoes-depoimento-horizontal`)

## Motivo
Card "Tabela padrão: texto longo na linha" (tm-extra-8). Em Pesquisas › Dados › Respostas e Relatos (área restrita), os relatos são textos corridos longos. Numa linha de tabela eles não cabem (a tabela mestre corta em uma linha, com reticências e dica), e na lista de hoje (`Citacao`, um embaixo do outro, dentro de um card) a leitura é longa e a pessoa que escreveu fica escondida. Resposta da dona do produto (02/12/2026): "Poderíamos fazer para esse caso uma versão horizontal do card depoimentos. Faça e me traga a proposta para avaliação."

## Tela de origem
Área restrita › Pesquisas › Dados › Relatos (`apps/area-restrita/src/telas/pesquisas/Dados.tsx`, função `Relatos`): a contagem ("N relatos, do mais recente para o mais antigo") e cada relato numa `Citacao` com a data, dentro de um card.

## O que já existia no catálogo
`CardDeDepoimento` (vertical: aspas, texto, divisor e a pessoa embaixo), `CarrosselDeDepoimentos` e `Citacao`. Nenhum mostra um texto longo com a pessoa ao lado; por isso a proposta é uma variante do card que já existe, não um componente novo.

## API
```tsx
<ul className="grid gap-4" aria-label="Relatos">
  <li>
    <CardDeDepoimento orientacao="horizontal" nome="…" cargo="Participação #48 · 28/11/2026" foto="…">
      “Texto longo do relato.”
    </CardDeDepoimento>
  </li>
</ul>
```
- `orientacao`: `"vertical"` (padrão, nada muda nos cards que já existem) ou `"horizontal"`.
- Todas as outras props continuam iguais (`nome`, `cargo`, `foto`, `origem`, `perfil`, `loja`, `nota`).

## Variações e estados
- **Largura do card a partir de 36rem (576 px):** duas colunas. A pessoa (foto ou iniciais, nome, a linha de apoio e, no FindLook, o selo do perfil) numa coluna de 15rem, presa no alto; um divisor vertical (o mesmo fio do divisor do card vertical); o texto à direita, com as aspas em cima (e a nota, no FindLook, no canto).
- **Abaixo de 36rem:** o card vertical de sempre (quem decide é a largura do próprio card, por container query, não a da tela; então funciona também numa coluna estreita do computador).
- **Hover:** o mesmo do card vertical (luz na cor da marca seguindo o cursor, sobe 6 px com `--shadow-xl`, só com mouse); com "menos movimento", sem subida e luz parada.
- **Tema escuro:** o vidro do card com luz, como o vertical; o divisor vertical usa o branco do vidro.

- **Linha de apoio (cargo, loja, número da participação, data):** na versão de duas colunas, cada parte fica na sua linha e o ponto separador some; no card estreito e no vertical, as partes ficam juntas e o ponto vai preso à parte seguinte, então nunca sobra um "·" solto no fim de uma linha.

## Acessibilidade
A ordem no HTML não muda (o texto no `blockquote`, depois a pessoa no `figcaption`), então os leitores de tela leem igual nos dois desenhos; a troca de colunas é só visual (grid). Texto com 4,5:1 ou mais; divisor e aspas decorativos. Nada depende do hover. Na lista, os cards ficam em `ul`/`li` com `aria-label`.

## Testes
`pnpm build` e `node scripts/gerar-catalogo.mjs --check` sem erro nos dois DS; seção no navegador em 1280 e 390 px (card em duas colunas na largura larga, vertical no estreito e no celular), axe sem violações na seção, sem erro no console e sem rolagem lateral; hover com e sem "menos movimento".

## Capturas
Capturas da sessão em 1280 e 390 px: a seção do DS e a tela de Relatos montada com o card (dados fictícios), mais um vídeo curto do hover.

## Perguntas para a dona do produto
1. Nos relatos, mostrar o nome de quem escreveu (como na lista de Respostas) ou só o número da participação e a data (como hoje)?
2. Em Respostas, o texto longo continua cortado em uma linha na tabela, com o relato inteiro aberto em "Ver detalhes" (usando este card)?
