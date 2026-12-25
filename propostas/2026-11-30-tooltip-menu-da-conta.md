# Tooltip do menu da conta, "Mais ações", ícone sobre vidro e um balão por vez

- **Status:** em revisão
- **Componente:** `MenuDaConta` em `src/app/components/ui/menu-da-conta.tsx` · `BotaoDeAcoes` em `src/app/components/ui/botao-de-acoes.tsx` · `IconeComBase` (tom `vidro`) em `src/app/components/ui/painel-dados.tsx` · `TooltipInformacional` em `src/app/components/ui/tooltip-informacional.tsx`
- **Data:** 2026-11-30
- **Branch:** `claude/findlook-correcoes`
- **Documentação:** Sobreposições › Tooltips (`overlays#tooltip-menu-da-conta`, `overlays#tooltip-informacional`) · Sobreposições › Menu da conta (`overlays#menu-da-conta`) · Sobreposições › Botão de ações (`overlays#botao-de-acoes`) · Ícones › Base do ícone (`icons#icon-base`)

## Motivo
Correções da dona do produto nas telas da FindLook (30/11/2026):
1. "O tooltip que aparece quando o usuário toca no avatar está errado, faltou a seta, e ele não deve ter linhas dentro dele. Crie um modelo de tooltip que tem cabeçalho numa cor cinza claro e depois coloque a lista de links abaixo do cabeçalho sem divisórias com espaçamento adequado."
2. "Tooltip 'ações da loja X' o nome desse tooltip é 'Mais ações'."
3. "Benefícios do lojista: Ícone informativo, o fundo do ícone não deve ser cinza deve ser glassmorphism."
4. "parece que tem dois tooltips sendo mostrados no mapa. Se tiver corrija. No desktop o tooltip continua abrindo do lado direito do mapa e não em cima dele para não poluir demais a visão. No mobile abre por cima do mapa. No tablet também abre por cima do mapa."

Nenhuma peça do catálogo atendia: o menu da conta era um DropdownMenu sem seta e com divisor; o BotaoDeAcoes só com ícone mostrava na dica o nome inteiro ("Ações de Loja X"); o IconeComBase não tinha base para card de vidro; o TooltipInformacional só aceitava um elemento como âncora (abria sempre preso ao bairro, por cima do mapa).

## Tela de origem
FindLook: cabeçalho da área administrativa e do painel do lojista (menu do avatar); Lojas mapeadas (botão de três pontinhos de cada loja); página do lojista `/para-lojistas/` (benefícios no tema escuro, cards de vidro); Mapeamento › Mapa dos bairros.

## API
- `MenuDaConta`: a mesma API. Muda o desenho: balão do DS (`classeDoBalao`), seta com borda (`SetaDoBalao`, no cinza do cabeçalho), cabeçalho `CabecalhoDaConta` em `--muted`, lista das ações em `p-2` sem divisor, `ItemDaConta` com 40 px (44 px no toque, variante `toque`) e anel de foco só pelo teclado. `SeparadorDaConta` separa grupos por 8 px de espaço, sem linha.
- `BotaoDeAcoes`: `rotulo` passa a ter o padrão "Mais ações" com `soIcone` ("Ações" sem); prop nova `contexto?: string`, que entra só no nome lido (`aria-label="Mais ações: Loja Aurora"`); a dica mostra só o rótulo.
- `IconeComBase`: tom novo `vidro` (informativo dentro de card de vidro): `border-white/70 bg-white/50` no claro e `border-white/15 bg-white/10` no escuro, com desfoque e fio de luz por dentro; sem desfoque com menos transparência.
- `TooltipInformacional`: `ancora` aceita também `{ getBoundingClientRect }` (tipo `RetanguloDaAncora`); prop nova `limite?: Element | null`, o bloco dentro do qual o cartão desliza para caber (com a tela).

```tsx
<MenuDaConta nome="Ana Oliveira" email="ana@exemplo.com" papel="Administração">
  <ItemDaConta icone={<UserRound />} onSelect={abrirPerfil}>Meu perfil</ItemDaConta>
  <ItemDaConta icone={<LogOut />} onSelect={sair}>Sair</ItemDaConta>
</MenuDaConta>

<BotaoDeAcoes soIcone contexto={loja.nome}>…</BotaoDeAcoes>

<GlassCard finish="painel" tone="escura"><IconeComBase tom="vidro" tamanho="lg"><Icone /></IconeComBase>…</GlassCard>

<TooltipInformacional ancora={{ getBoundingClientRect: () => faixaDoBairroAteABordaDoMapa() }} lado="right" alinhar="start" aberto … />
```

## Variações e estados
- Menu da conta: cabeçalho com nome e e-mail, nome e detalhe ou os três; um ou mais grupos; aberto com fade e zoom (sem animação com menos movimento); destaque cinza claro no mouse e no teclado; anel de foco só pelo teclado; depois de um toque, nenhum anel no avatar.
- Botão de ações: com e sem `contexto`; dica "Mais ações" no mouse e no foco do teclado; no toque, o toque abre o menu.
- Ícone sobre vidro: tamanhos sm, md, lg e redonda, nos temas claro e escuro.
- Tooltip informacional: âncora elemento ou retângulo; regra "um balão por vez" (com o cartão aberto, as dicas curtas do mesmo lugar ficam desligadas).

## Acessibilidade
- Menu da conta: `role="menu"`, setas, Home, End e Esc; ações de 40 px (44 px no toque); texto do cabeçalho acima de 4,5:1 sobre o `--muted` (axe sem violações); seta decorativa (`aria-hidden`).
- Botão de ações: o nome lido começa pelo texto da dica (WCAG 2.5.3) e acrescenta o contexto.
- Ícone sobre vidro: `aria-hidden`, como os outros tons; ícone `--primary-text` sobre o vidro escuro bem acima de 3:1.

## Testes
- `pnpm build` e `pnpm catalogo:check` sem erros.
- Navegador (1280 e 390 px): axe sem violações em Tooltips (menu da conta e informacional), Menu da conta, Botão de ações e Base do ícone; menu aberto sem violações; seta presente acima do balão; ações com 40 px (computador) e 44 px (celular); nenhuma linha; teclado abre com anel no primeiro item; toque fora fecha sem anel no avatar; dica do botão só ícone = "Mais ações" e nome lido "Mais ações: Jaqueta jeans (exemplo)"; nenhum erro no console; sem rolagem lateral.
- `node scripts/comparar-ds.mjs` com o DS Dani Moscatelli: só a diferença já conhecida (`DescobertaVisual.controles`).

## Capturas
Na conversa da revisão (computador e celular): menu da conta aberto pelo toque e pelo teclado, dica "Mais ações", ícone sobre vidro.

## Revisão (01/12/2026)
A pedido da dona do produto, no mapa da FindLook o cartão do bairro volta a abrir por cima do mapa em todas as larguras, preso ao bairro; o TooltipInformacional ganhou `acompanhar` e `manterAbertoEm` para o mapa com zoom (ver `2026-12-01-mapa-com-zoom.md` no DS FindLook).

## Revisão (01/12/2026): seta no centro do avatar
Regra da dona do produto: "A seta tem que estar alinhada ao centro do avatar, ou ao centro do elemento que ela aponta; isso é uma regra do DS." A seta do MenuDaConta deixa de usar a posição do Radix (centro do botão inteiro: avatar, nome e seta para baixo) e passa a ser medida a partir do avatar (`data-avatar`, ou o primeiro elemento do gatilho), enquanto o menu está aberto. Medido no navegador a 390 e 1280 px: diferença de até 1 px entre o centro da seta e o centro do avatar. Regra escrita em Sobreposições › Tooltips.
