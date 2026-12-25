# Botão de contorno rosa

- **Status:** proposta
- **Componente:** `Button variant="contorno-marca"` em `src/app/components/ui/button.tsx`
- **Data:** 2026-12-02
- **Branch:** `claude/revisao-cards` (revisão dos cards, junto das outras correções do quadro)
- **Documentação:** Cards › Card de convite › Ação em contorno rosa (`cards#card-partner`)

## Motivo
O card de convite usado como destaque numa área que já tem um botão cheio só tinha a pílula cheia (competia com o outro botão) ou o contorno cinza (perdia a cor da marca).

## Tela de origem
Pedido da dona do produto: "Crie um botão de contorno rosa associado ao uso desse modelo de card e leve isso para a documentação desse card." (card de destaque do Mapa dos bairros).

## API
`<Button variant="contorno-marca">`; no PartnerCard, `cta={{ label, href, variante: "contorno-marca" }}` (também "principal" e "secundaria").

## Variações e estados
Parado: borda de 1 px e texto em --primary-text, fundo transparente. Hover: a primária a 6% (14% no escuro). Toque: 12% (22% no escuro). Foco, desabilitado e carregando: as regras de todos os botões.

## Acessibilidade
Texto e borda em --primary-text sobre o card: AA no claro e no escuro (medido nas capturas). Alvo de 44 px no toque.

## Testes
`pnpm build` sem erros, `node scripts/gerar-catalogo.mjs --check`, a página Cards aberta no navegador a 1280 e 390 px, no tema claro e no escuro, com e sem menos movimento, sem erro no console e sem rolagem horizontal.

## Capturas
No relatório da revisão dos cards (antes e depois, 1280 e 390 px).
