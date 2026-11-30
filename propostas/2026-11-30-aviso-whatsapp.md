# Aviso do WhatsApp no modelo dos balões do DS

- **Status:** aprovada (dona do produto, 30/11/2026)
- **Componentes:** `AvisoDoWhatsApp` e `htmlDoAvisoDoWhatsApp` em `src/app/components/ui/botao-whatsapp.tsx` (iguais nos dois DS, menos os valores padrão de cada marca)
- **Classes:** `.ds-aviso-whatsapp` (`--na-caixa`, `--compacto`, `--parado`), `__acao`, `__icone`, `__textos`, `__titulo`, `__texto`, `__fechar` (bloco `@ds-css-puro` do theme.css)
- **Data:** 2026-11-30
- **Branch:** `claude/whatsapp-aviso`
- **Documentação:** Site › Botão do WhatsApp (`site#site-botao-whatsapp`)

## Motivo
No site do estúdio (danimoscatelli.com.br, 1280 × 900), o aviso "Tem um projeto? / Vamos conversar sobre ele." ficava acima do botão do WhatsApp e cobria dois links das redes sociais ("Página da Empresa" e "Instagram") até ser fechado. Era feito à mão no site, com outro desenho de balão. A dona do produto: "Pode atualizar para o modelo do tooltip do DS e fazer ele abrir do lado esquerdo pra não ficar acima dos ícones de redes sociais."

## Nomes
O aviso só existe junto do botão do WhatsApp, por isso entra no mesmo arquivo (`botao-whatsapp.tsx`) e nos dois DS, com a mesma API, como o botão.

## API
`AvisoDoWhatsApp`: `titulo` (obrigatório), `texto`, `destino` (lido só pelos leitores de tela, padrão: o rótulo do botão), `rotuloFechar` ("Fechar aviso"), `href` ou `numero` + `mensagem` (padrão: os do botão), `icone` (padrão: lâmpada), `onAcao`, `onFechar`, `fixo`, `compacto`, `lembrarFechado`, `chaveDaSessao`, `animar`, `className`. `htmlDoAvisoDoWhatsApp`: `titulo`, `texto`, `destino`, `rotuloFechar`, `href`, `numero`, `mensagem`.

## Desenho
O balão do padrão de balões (Tooltip informacional): fundo `--popover`, borda de 1 px `--border-strong`, cantos `--radius` (12 px), sombra `--shadow-md` e a seta com a mesma borda fina (o losango de 11 px da dica). Sempre à esquerda do botão, centralizado na altura dele, a 12 px (`--space-3`), com a seta apontando para o botão. Largura do conteúdo, até 320 px, nunca mais largo que o espaço à esquerda do botão (20 px da borda da tela, mais a área segura). Ícone de 40 px na base `--primary-muted` com `--primary-text`, título 16 px negrito, texto 14 px `--muted-foreground`; até 639 px, ícone de 32 px e textos de 14 e 12 px. O X tem 32 px de desenho e 44 px de toque. Camada 44, abaixo do botão (45).

## Comportamento e acessibilidade
- O balão todo é um link que abre a conversa em nova aba; o nome dele começa pelo texto visível (regra 2.5.3 da WCAG) e termina com o destino e "(abre em nova aba)". O clique também fecha o aviso.
- O X fecha; fechado, não volta na mesma sessão (sessionStorage). Nas páginas em HTML puro, o script da página põe o atributo `hidden` e guarda na sessão.
- Entra 0,6 s depois de a página abrir, deslizando a partir do botão (`--duration-slow`, `--ease-out`), e balança 3 vezes em direção a ele; parado com "menos movimento" (ou `animar={false}`).

## Testes (30/11/2026)
Resultados no relatório da tarefa; capturas na pasta de trabalho `whatsapp-aviso/`.
