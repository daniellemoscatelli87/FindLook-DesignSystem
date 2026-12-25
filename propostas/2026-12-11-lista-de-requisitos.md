# Lista de requisitos, contagem e recorte do card

- **Status:** proposta
- **Componente:** `ListaDeRequisitos` e `ContagemDeRequisitos` (novo) em `src/app/components/ui/progresso-de-requisitos.tsx`; prop `recorte` (nova) do `CardComCabecalho` em `src/app/components/ui/painel-dados.tsx`
- **Data:** 2026-12-11
- **Branch:** `componente/alerta`
- **Documentação:** Feedback › Barras de progresso › Lista de requisitos (`feedback#lista-de-requisitos`)

## Motivo
Requisitos (o que já foi cumprido e o que falta para liberar algo) apareciam dentro de alertas com ação, como condições marcadas. Eles são um status, não um alerta. A Lista de requisitos já existia, mas usava a cor da marca na barra, um círculo que parecia caixa de seleção e não dizia o que fazer para avançar; a contagem não tinha lugar próprio no card.

## Tela de origem
Revisão dos alertas (card "alerta-revisao"): um alerta com a lista de requisitos para participar de um recurso.

## API
- `ListaDeRequisitos`: `itens` (cada um com `rotulo`, `detalhe?`, `atual`, `meta`, `unidade?` e o novo `comoAvancar?`), `aoCumprir?` e `aoConcluir?` (novos; o pé da lista, com o trecho principal em `<strong>`), `rotulos?` (estado escrito para leitores de tela), `className`.
- `ContagemDeRequisitos` (novo): `itens`, `rotulo?` (padrão "cumpridos").
- `CardComCabecalho recorte` (novo): marcação curta no canto superior direito.

```tsx
<CardComCabecalho icone={<ListChecks />} titulo="Requisitos para participar" recorte={<ContagemDeRequisitos itens={itens} />}>
  <ListaDeRequisitos itens={itens} aoCumprir={<><strong>Cumpra todos os requisitos</strong> e libere o recurso.</>} />
</CardComCabecalho>
```

## Variações e estados
- Linha cumprida: check na base quadrada verde clara, nome e contagem em cinza, barra verde suave.
- Linha que falta: círculo tracejado vazio, nome em negrito, contagem forte, barra âmbar e a dica `comoAvancar`.
- Pé: caixa cinza com o ícone de presente e um traço; com tudo cumprido, `aoConcluir` (ou `aoCumprir`).
- Contagem: check verde enquanto falta algum; troféu quando tudo está cumprido.
- Recorte: o contorno do card desce em curva e a marcação fica fora do card, sem fundo; em card estreito, o cabeçalho desce para baixo do recorte. Não usar com `acao` nem com fundo "marca".
- Largura: em espaço estreito, a barra fica embaixo do nome; com a lista a partir de 42 rem, na mesma linha, numa coluna fixa.

## Acessibilidade
- O estado de cada linha ("Cumprido" ou "Em andamento") é lido logo depois do nome; sinal, barra e troféu ficam escondidos dos leitores de tela.
- O estado nunca fica só na cor: o sinal muda de forma e a contagem vem escrita.
- Nada se clica: a lista não recebe foco.

## Testes
- `pnpm build` sem erros e `pnpm catalogo:check` OK.
- Feedback › Lista de requisitos conferida com Playwright em 1280 e 390 px (em andamento e tudo cumprido): recorte desenhado, sem erros no console e sem rolagem horizontal.

## Capturas
Entregues no card "alerta-revisao" do quadro.
