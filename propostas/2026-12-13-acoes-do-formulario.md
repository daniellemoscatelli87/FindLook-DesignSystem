# Botões de ação de formulários (13/12/2026)

**Motivo:** pedido da dona do produto (lote de 13/12/2026, item F). Ao revisar um formulário de exemplo, ela viu o botão "Conferir formulário" alinhado à esquerda. A regra passa a valer para todo o DS: no computador, os botões de ação de formulários, de cards de formulário e de janelas ficam sempre alinhados à direita. No celular, um botão sozinho ocupa 100% da largura, e com uma ação secundária os dois dividem os 100%. Cada demonstração resolvia isso à mão, de um jeito diferente, e por isso a peça virou um componente.

**Tela de origem:** formulário de exemplo da página de campos (print 04), depois todas as demonstrações e templates do DS.

**API:** `ui/acoes-do-formulario.tsx`
- `AcoesDoFormulario({ info?, divisor = false, className, children })`.
- `children`: até duas ações. A secundária vem primeiro e a principal por último.
- `info`: um texto curto que fica à esquerda dos botões no computador e em cima deles no celular. Uma região `role="status"` ainda vazia não ocupa espaço.
- `divisor`: uma linha fina em cima, a 24 px dos botões.

**Variações:**
- uma ação;
- duas ações;
- com `info`;
- com `divisor`.

**As janelas seguem a mesma regra:** `SobreposicaoAcoes` e `SidePanelActions` (as duas ações agora ficam juntas à direita), `SheetFooter` e `DrawerFooter`. `DialogFooter` e `AlertDialogFooter` já seguiam.

**Exceções, que têm regra própria:**
- as telas de conta, com o botão na largura toda;
- o campo com botão;
- a barra das etapas de um cadastro (`BarraDaEtapa`);
- as ações de um card de conteúdo (`AcoesDoCard`).

**Estados:** os do `Button`: hover, foco só pelo teclado, carregando e desabilitado.

**Acessibilidade:**
- a ordem no código é a ordem de leitura e do Tab (a secundária, depois a principal);
- 44 px de altura no toque;
- o retorno de um envio vai na região `role="status"` passada em `info`.

**Onde foi aplicado:**
- Dicas e validação (formulário com validação);
- cartões de escolha obrigatórios;
- lista de opções;
- formulário acessível (Acessibilidade);
- templates Perfil da loja, Convidar pessoa e Fale com a gente;
- o exemplo do painel deslizante (Sheet);
- a barra das faixas do painel.

**Testes:**
- build sem erros e catálogo conferido;
- páginas Botões, Campos, Padrões do produto, Janelas e folhas, Painel lateral, Sobreposições, Templates, Acessibilidade, Feedback, Ícones e Usabilidade em 390, 768 e 1280 px, sem erros no console e sem rolagem horizontal;
- medido em 1280 px: botões a 0 px da borda direita do formulário;
- medido em 390 px: um botão com 308 px (a largura toda) e dois com 146 px cada.

**Capturas:** `lote1312/fl/F-uma-acao-1280.png`, `F-uma-acao-390.png`, `F-duas-acoes-1280.png`, `F-duas-acoes-390.png` e `F-janela-acoes-a-direita-1280.png`.
