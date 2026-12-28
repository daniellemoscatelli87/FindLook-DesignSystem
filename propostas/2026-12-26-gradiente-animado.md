# Gradiente animado vira componente (26 a 28/12/2026)

**Motivo:** pedido da dona do produto. Nas propostas da tela de login (consumidor e lojista), ela pediu um fundo animado. Depois de várias rodadas em vídeo (focos coloridos, depois pastel), ela gostou da opção em escala de cinza e perguntou por que criar um componente novo se o DS já tinha o "Gradiente animado", com cores personalizáveis (28/12/2026). O Gradiente animado existia só como demonstração na página Fundos, sem componente importável. Decisão: promover o Gradiente animado a componente, com o movimento que ela escolheu ("Usar movimento A"), e retirar o DegradeAnimado criado nas rodadas anteriores (nunca publicado).

**Tela de origem:** telas de conta (entrar e criar conta), consumidor e lojista.

**API:**
- `ui/gradiente-animado.tsx`: `GradienteAnimado({ cores?: string[], ...props de div })`. Camada de fundo (`absolute inset-0 -z-10`, `aria-hidden`): a área que o recebe precisa de `relative isolate overflow-hidden`.
- `cores`: até 8 cores de CSS (com a transparência desejada), uma por foco, na ordem. Sem `cores`, vale a escala de cinza padrão.
- `MolduraDeConta` ganha `fundo?: "liso" | "gradiente"` (padrão `"liso"`). Com `"gradiente"`, o GradienteAnimado padrão fica atrás do card e o card fica sem borda (também sem a linha entre a coluna da marca e o formulário).
- Tokens novos: `--gradiente-animado-base` (muted; no escuro, background) e `--gradiente-animado-1` a `--gradiente-animado-6` (graphite-300 a 40%, branco, graphite-200 a 65%, graphite-100, branco a 90%, graphite-300 a 35%; no escuro, os grafites 600 a 900).

**Como funciona (movimento A):**
- até 8 focos difusos (gradientes radiais, sem filtro de desfoque) em 4 caminhos;
- regra de equilíbrio: o segundo foco de cada par faz o mesmo caminho espelhado em relação ao centro; com as cores padrão, o par de um foco escuro é um foco claro;
- cada par tem o seu tempo de volta (30, 36, 42 e 48 s) e uma leve respiração de escala;
- tamanho de cada foco: o maior entre uma porcentagem da largura da área e um mínimo em px (900, 780, 700 e 620 px).

**Variações:** escala de cinza (padrão) e cores personalizadas pela prop `cores`. A demonstração da página continua com a paleta escolhível (até 8 cores) e o botão "Voltar ao padrão".

**Estados:** decorativo, sem estados de interação. Com "menos movimento", os focos ficam parados no ponto de partida.

**Acessibilidade:** a camada é decorativa (`aria-hidden`, sem foco, sem eventos de ponteiro). O conteúdo fica num card por cima, então o contraste do texto é o do card.

**Junto, na MolduraDeConta (pedido da dona do produto, 26/12/2026):** no celular, o logo vai para dentro do card, centralizado no alto; do 768 px em diante continua acima do card (ou dentro da coluna da marca, com `lateral`).

**Testes:**
- build sem erros e catálogo conferido;
- Fundos › Gradiente animado e Moldura do site › Moldura das telas de conta abertas em 390 e 1440 px, sem rolagem para os lados e sem erros no console;
- vídeo do movimento no computador e no celular.

**Capturas:** entregues na conversa e no card do quadro "Fundo com degradê animado (componente)".
