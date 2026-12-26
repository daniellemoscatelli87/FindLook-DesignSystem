# Degradê animado (26/12/2026)

**Motivo:** pedido da dona do produto. Nas propostas da tela de login (consumidor e lojista), ela pediu um fundo com degradê animado em que as cores aparecessem e se movimentassem. Depois de várias rodadas em vídeo, aprovou o modelo (26/12/2026): "Aprovado o degrade, pode transformar em componente e seguir para o DS e depois para os projetos". O DS só tinha o "Gradiente animado" como demonstração, sem componente importável.

**Ajuste de 26/12/2026:** ela achou o degradê pouco pastel e pediu a paleta de uma ilustração de referência (rosa bem claro, rosas suaves e creme). Os focos passaram a usar os rosas mais claros e um amarelo creme. Depois ela pediu que o fundo continuasse cinza, com os focos de cor transitando (a base rosa deixava o fundo todo colorido): a base voltou ao cinza claro e os focos ficaram menores (400 e 360 px), para o cinza aparecer entre eles.

**Tela de origem:** telas de conta (entrar e criar conta), consumidor e lojista.

**API:**
- `ui/degrade-animado.tsx`: `DegradeAnimado(props de div)`. Camada de fundo (`absolute inset-0 -z-10`, `aria-hidden`): a área que o recebe precisa de `relative isolate overflow-hidden`.
- `MolduraDeConta` ganha `fundo?: "liso" | "degrade"` (padrão `"liso"`). Com `"degrade"`, o DegradeAnimado fica atrás do card e o card fica sem borda (também sem a linha entre a coluna da marca e o formulário).
- Tokens novos (paleta pastel, a partir da ilustração de referência da dona do produto): `--degrade-base` (muted), `--degrade-rosa` (pink-200), `--degrade-rosa-claro` (pink-100) e `--degrade-amarelo` (#FCE6C6, creme), só decorativos.

**Como funciona:**
- duas duplas de focos difusos; em cada dupla, um rosa e um amarelo pastel lado a lado, próximos e sem se sobrepor, que se aproximam e se afastam um pouco (7 s);
- regra de equilíbrio: a segunda dupla é sempre o espelho da primeira em relação ao centro, então as cores nunca se acumulam de um lado só; por isso as duas duplas têm o mesmo tempo de volta (20 s);
- as duplas atravessam a área e se cruzam no meio;
- o movimento é só de posição (transform), sem desfoque por filtro: os focos são gradientes radiais.

**Variações:** uma só. O componente não aceita outras cores por propriedade, para o equilíbrio aprovado não se perder.

**Estados:** decorativo, sem estados de interação. Com "menos movimento", os focos ficam parados no ponto de partida.

**Acessibilidade:** a camada é decorativa (`aria-hidden`, sem foco, sem eventos de ponteiro). O conteúdo fica sempre num card branco por cima, então o contraste do texto é o do card. O amarelo pastel nunca é usado para aviso.

**Junto, na MolduraDeConta (pedido da dona do produto, 26/12/2026):** no celular, o logo vai para dentro do card, centralizado no alto; do 768 px em diante continua acima do card (ou dentro da coluna da marca, com `lateral`).

**Testes:**
- build sem erros e catálogo conferido;
- Fundos › Degradê animado e Moldura do site › Moldura das telas de conta abertas em 390 e 1440 px, sem rolagem para os lados e sem erros no console;
- vídeo do movimento no computador e no celular.

**Capturas:** entregues na conversa e no card do quadro "Fundo com degradê animado (componente)".
