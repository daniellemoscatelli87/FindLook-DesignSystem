# Ações do card: links no celular

- **Status:** proposta
- **Componente:** `AcoesDoCard` (nova prop `linksNoCelular`) e o novo `LinkDaAcao`, em `src/app/components/ui/acoes-do-card.tsx`; classes `.ds-acoes-do-card-links` (+ `__largo`, `__estreito`) no `theme.css` (bloco `@ds-css-puro:cards-acao`)
- **Data:** 2026-12-10
- **Branch:** `componente/stepper` (junto do Stepper, que é a tela de origem)
- **Documentação:** Cards › A ação no card › Card que ocupa a tela do celular: ações em link (`cards#acoes-em-link`)

## Motivo
Card do quadro "card-acoes-link", vinculado ao Stepper. No acordeão do Stepper, o rodapé da etapa (Voltar e Salvar) foi aprovado com links no celular e, no computador, link + pílula no canto inferior direito, mas era feito dentro do Stepper. A regra geral das Ações do card põe dois botões cheios, um embaixo do outro, no celular. Pedido da dona do produto: uma opção nova nas Ações do card, para o Stepper usá-la. Escolha registrada: "Nova opção nas Ações (Recomendado)".

## Tela de origem
Etapas (Stepper) › Acordeão: rodapé da etapa aberta.

## API
- `AcoesDoCard linksNoCelular={{ principal, secundaria? }}`, com `AcaoEmLink = { rotulo, onClick?, type?: "button" | "submit", form?, icone? }`. Com a prop, os filhos e `info` não são usados.
- `LinkDaAcao` (`tom?: "marca" | "neutro"`, padrão "marca"): a ação em link de texto, sublinhada, com 40 px de altura (44 px no toque). Usado também no "Editar" do Stepper.

## Variações e estados
- Card largo (640 px ou mais): sem linha em cima; secundária em link neutro (ícone cinza) e principal na pílula preenchida, no canto inferior direito, 16 px entre elas e 24 px até a borda.
- Card estreito (menos de 640 px): linha divisória a 16 px das bordas e as duas ações em link, com o mesmo espaço em volta; sozinha, a principal fica no centro.
- A largura que conta é a do card (consulta de contêiner), não a da tela.
- Link: sublinhado leve que ganha a cor do texto no hover, anel de foco, desabilitado em cinza sem sublinhado, `--duration-fast`, parado com "menos movimento".

## Acessibilidade
Botões com nome; a principal pode enviar um formulário fora dela (`type="submit"` + `form`); alvos de 40 px (44 px no toque); contraste da cor de texto da marca e do texto sobre o card dentro de 4,5:1. A ordem de leitura é secundária e depois principal, nas duas larguras.

## Testes
`pnpm build` e `pnpm catalogo:check` nos dois DS; Playwright em 1280 e 390 px: no card largo aparece a pílula, no card estreito (inclusive no computador, na prévia de 360 px) aparecem os links; sem erros no console e sem rolagem horizontal. Stepper: comparação pixel a pixel antes e depois no acordeão (rodapé igual; só serrilhado de 8 pixels na borda da pílula).

## Capturas
Entregues no card "card-acoes-link" do quadro (card largo e estreito, no computador e no celular).
