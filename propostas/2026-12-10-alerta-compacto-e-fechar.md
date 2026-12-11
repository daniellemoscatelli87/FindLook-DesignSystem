# Alerta: "x" opcional e tamanho compacto

- **Status:** proposta
- **Componente:** `Alert` em `src/app/components/ui/alert.tsx` (novas props `onFechar`, `rotuloFechar` e `tamanho`)
- **Data:** 2026-12-10
- **Branch:** `componente/stepper` (junto do Stepper, que é a tela de origem)
- **Documentação:** Feedback › Alertas (`feedback#alerta-fechar` e `feedback#alerta-compacto`)

## Motivo
Card do quadro "alerta-sem-fechar", vinculado ao Stepper. O acordeão do Stepper mostrava uma caixa no formato dos alertas, sem o "x", feita dentro do próprio Stepper. Pedido da dona do produto: o Alerta ganha um tamanho compacto, igual à caixa aprovada, e o "x" vira opcional (sem "x" por padrão), para o Stepper usar o Alerta em vez de uma caixa própria. Escolha registrada: "Alerta compacto (Recomendado)".

Antes, a página de Alertas montava o "x" à mão na demonstração; agora usa `onFechar`.

## Tela de origem
Etapas (Stepper) › Acordeão: as caixas "Precisa de atenção." e "Em análise.".

## API
- `onFechar?: () => void`: com ele, o alerta mostra o "x" no canto superior direito (botão de 32 px). Sem ele, não há "x" (padrão).
- `rotuloFechar?: string`: o nome do "x" para leitores de tela (padrão "Fechar").
- `tamanho?: "padrao" | "compacto"` (padrão "padrao").
- O resto não muda: `tom`, `variant`, `icone` (`icone={false}` tira o ícone), `AlertTitle`, `AlertDescription`.

## Variações e estados
- Compacto: respiro de 12 × 16 px, título e descrição de 14 px com linhas de 20 px, descrição em `--muted-foreground`, base do ícone de 36 px com ícone de 20 px. Mesmos cantos (`--radius-lg`), borda, fundo e cor do título do padrão.
- Compacto com ícone, sem ícone e com "x"; só o título fica centralizado na altura do ícone, como no padrão.
- "x": hover com fundo na cor do estado a 10%, anel de foco do DS, `--duration-fast`, parado com "menos movimento".

## Acessibilidade
O "x" é um botão com nome; o anel de foco aparece no teclado. A regra de uso diz quando não usar o "x": um aviso sobre um problema que continua não pode ser dispensado. Contraste: a descrição do compacto fica em `--muted-foreground` sobre o fundo do alerta (5,5:1 ou mais nos dois DS, medido nos tons de erro e aviso).

## Testes
`pnpm build` e `pnpm catalogo:check` nos dois DS; Playwright em 1280 e 390 px: medidas do compacto (respiro 12 × 16, cantos 16 px, título 14 px em negrito, descrição 14 px, base de 36 px), o "x" fecha o alerta, sem erros no console e sem rolagem horizontal. Stepper: comparação pixel a pixel antes e depois no acordeão (diferença máxima de 5 em 255 nos tons do fundo, invisível).

## Capturas
Entregues no card "alerta-sem-fechar" do quadro (Alertas compactos e dispensáveis, no computador e no celular).
