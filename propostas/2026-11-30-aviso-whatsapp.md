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
A partir de 640 px, o balão do padrão de balões (Tooltip informacional): fundo `--popover`, borda de 1 px `--border-strong`, cantos `--radius` (12 px), sombra `--shadow-md` e a seta com a mesma borda fina (o losango de 11 px da dica). Sempre à esquerda do botão, centralizado na altura dele, a 12 px (`--space-3`), com a seta apontando para o botão. Largura do conteúdo, até 320 px. Ícone de 40 px na base `--primary-muted` com `--primary-text`, título 16 px negrito, texto 14 px `--muted-foreground`.

**Celular (até 639 px):** depois de ver as capturas, a dona do produto (30/11/2026): "No desktop aprovado a mudança, no mobile deixar como está hj com 390px". Até 639 px (e com `compacto`), o aviso é o de sempre do site, como estava no ar: da margem de 20 px até 12 px antes do botão, embaixo, na altura do botão (56 px de altura mínima); cantos de 16 px (`--radius` + 4 px), borda `--border`, sombra `--shadow-xl`, ícone de 32 px na cor `--primary`, título de 13 px, texto de 12 px, respiros de 10 px, seta de 14 px de cantos arredondados e balanço para baixo. Os 13 px e os 10 px não são tokens: são os valores do site, mantidos por essa decisão. Conferido pixel a pixel contra o site no ar a 360, 390 e 430 px. O X tem 32 px de desenho e 44 px de toque. Camada 44, abaixo do botão (45).

## Comportamento e acessibilidade
- O balão todo é um link que abre a conversa em nova aba; o nome dele começa pelo texto visível (regra 2.5.3 da WCAG) e termina com o destino e "(abre em nova aba)". O clique também fecha o aviso.
- O X fecha; fechado, não volta na mesma sessão (sessionStorage). Nas páginas em HTML puro, o script da página põe o atributo `hidden` e guarda na sessão.
- Entra 0,6 s depois de a página abrir, deslizando a partir do botão (`--duration-slow`, `--ease-out`), e balança 3 vezes em direção a ele; parado com "menos movimento" (ou `animar={false}`).

## Testes (30/11/2026)
Resultados no relatório da tarefa; capturas na pasta de trabalho `whatsapp-aviso/`.
