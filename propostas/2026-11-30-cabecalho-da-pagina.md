# Cabeçalho da página (CabecalhoDaPagina e AbasDaPagina)

- **Status:** proposta
- **Componentes:** `CabecalhoDaPagina` (evolução do que já existia) e o novo `AbasDaPagina`, em `src/app/components/ui/painel-cabecalho.tsx`. A parte comum do arquivo é idêntica nos dois DS (no FindLook, o arquivo continua com o `SeletorDePeriodo`, o `BotaoDividido` e o `BannerPromocional` depois dela).
- **Data:** 2026-11-30
- **Branch:** `componente/cabecalho-da-pagina`
- **Documentação:** Sobreposições › Cabeçalho da página (`overlays#cabecalho-pagina`), arquivo de documentação `showcase/shared/CabecalhoDaPaginaDocs.tsx`, igual nos dois DS.

## Motivo
Pedido da dona do produto (30/11/2026), "Padronização do Header nas telas administrativas": um Page Header "único, reutilizável, modular e configurável", com a mesma arquitetura de informação, hierarquia, regras de composição e comportamento responsivo nos dois sistemas, respeitando os tokens de cada DS. Modelo de celular e tablet enviado por ela (Lojas mapeadas: seta de voltar e nome da página, pré-título, título, descrição, abas sublinhadas e, no pé da tela, o botão redondo de mais ações e a pílula "+ Cadastrar loja").

Já existia um `CabecalhoDaPagina` nos dois DS (com diferenças entre eles). Em vez de criar outro componente, ele evoluiu, com as props antigas mantidas.

## Tela de origem
Telas administrativas do FindLook (painel do lojista e área administrativa) e da área restrita do estúdio. Templates do DS migrados: Painel (início e produtos), Configurações, Notificações, Dashboard e a seção Peças do painel.

## API
`CabecalhoDaPagina`:
- `titulo` (obrigatório; trecho entre `** **` na cor da marca), `preTitulo` (`saudacao` continua como nome antigo), `descricao`;
- `trilha`: `{ rotulo, href?, onClick? }[]`, a última é a página atual;
- `acaoPrincipal`, `acaoSecundaria`: `{ rotulo, icone?, onClick?, href?, desabilitada? }`;
- `maisAcoes`: `{ rotulo, icone?, onSelect?, href?, destrutiva?, confirmacao?: { titulo, descricao?, confirmar? }, desabilitada? }[]`;
- `abas` (use `AbasDaPagina`), `componenteDeLink` (Link do roteador), `barraNoCelular` (padrão true), `modo` ("auto" | "computador" | "compacto", para demonstrações), `nivel`, `idDoTitulo`, `textos` (maisAcoes, voltarPara, acoesDaPagina, cancelar, trilha), `className`;
- `acoes` (forma antiga, nó livre) continua aceita.

`AbasDaPagina`: `abas` (`{ valor, rotulo, href?, quantidade? }[]`), `valor`, `onChange`, `rotulo`, `idBase`, `componenteDeLink`, `className`.

Peças do DS usadas: Breadcrumb, Button, Dialog e Command (janela de "Mais ações", no estilo da busca do DS), AlertDialog, Heading; tokens de cor, tipografia, sombra e movimento.

## Regras
1. Computador (a partir de 1280 px de tela): linha 1 com a trilha à esquerda (sempre presente: numa página de primeiro nível, a área ou o início e a página; correção de 01/12/2026) e as ações à direita, centralizadas; depois pré-título, título (largura toda), descrição (até ~65 caracteres por linha) e abas.
2. Ações: no máximo dois botões. Principal cheio na ponta direita; secundária à esquerda dela. Com principal, secundária e outras, a secundária entra no topo da lista de "Mais ações". Sem ações complementares, sem o botão. Sem ações, a área some. Destrutivas por último, depois de uma linha, com confirmação.
   As opções de "Mais ações" abrem numa janela no estilo da busca do DS (Dialog + Command): centralizada perto do alto no tablet e no computador, folha no pé da tela, na largura toda, no celular; uma linha de 48 px por ação, com o ícone; setas, Enter e Esc; foco preso na janela e devolvido ao botão (também depois da confirmação). Correção da dona do produto (30/11/2026): "Quero colocar as opções do botão 'ações' abrindo em uma modal, estilo a modal da busca do DS."
3. Abas: só as sublinhadas. Ativa com texto e indicador na cor da marca; as outras em cinza; linha divisória sutil. Quando não cabem, rolam para o lado com a aba ativa à vista (exceção à regra geral de abas, pelo modelo da dona do produto) e o canto esmaecido mostra que há mais.
4. Tablet e celular (abaixo de 1280 px): a trilha vira seta de voltar + nome da página atual; as ações vão para a barra flutuante no pé da tela (botão redondo de mais ações e a principal em pílula de 48 px, como a PilulaDeAcao), com área segura e espaço reservado no fim da rolagem. Tablet (768 a 1279 px): os dois à direita. Celular (abaixo de 768 px, o md do DS): a barra ocupa a largura toda, o botão redondo à esquerda e a pílula crescendo até a borda direita, com uma faixa do fundo da página por trás. Correção da dona do produto (30/11/2026): "No mobile, os botões ocupam 100% da largura da tela, sendo o botão principal se ajustando à largura e empurrando o botão mais ações pra ficar no canto esquerdo. Apenas no tablet o alinhamento dos botões é na direita."

### Por que 1280 px
O modelo da dona do produto chama de tablet o aparelho maior e usa nele o desenho do celular. Os tablets mais comuns vão até 1180 px na horizontal; o menu lateral do painel fica fixo a partir de 1024 px (`painel-shell`), então entre 1024 e 1279 px o conteúdo fica com 720 a 976 px, estreito para a trilha e duas ações na mesma linha do título. A partir de 1280 px (o `xl` do Tailwind, já usado no DS), o conteúdo passa de 976 px e cabe o desenho do computador.

## Acessibilidade
`<header>` com o título h1 (`nivel` troca); trilha numa `<nav>` (nome do Breadcrumb do DS, ou `textos.trilha`) com `aria-current`; seta de voltar com nome "Voltar para …" e o nome da página escondido dos leitores (não repete o título); abas com `role="tablist"`, setas, Home e End e `idBase` para ligar ao painel, ou links numa `<nav>` com `aria-current`; ordem de leitura trilha, ações, título, descrição, abas; alvos de 44 px ou mais no toque (seta, abas, itens do menu, botões da barra de 48 px); janela de "Mais ações" com título, descrição para leitores de tela, a lista com o foco (listbox com aria-activedescendant, como o campo da busca) e o foco preso nela; confirmação com AlertDialog e o foco volta para o botão "Mais ações"; com "menos movimento", entrada e indicador sem animação.

## Movimento
Entrada do cabeçalho subindo 8 px e surgindo (`--duration-slow`); indicador da aba deslizando (`--duration-normal`, `--ease-snappy`); barra flutuante subindo do pé; cor das abas com `--duration-fast`.

## Testes
- Correção de 30/11/2026: barra a 390, 768, 1024 e 1280 px (celular na largura toda, tablet à direita) e a janela aberta em cada largura: axe 0 na seção e na janela (DM claro e escuro; FindLook claro), sem rolagem lateral, foco na lista ao abrir e de volta no botão ao fechar, setas até a destrutiva, Enter, confirmação e Esc, Enter numa ação comum fecha a janela, sem erro no console.
- `pnpm build` e `pnpm catalogo:check` nos dois DS.
- `node scripts/comparar-ds.mjs <outro DS> --ignorar scripts/comparar-ds-marca.json`: `painel-cabecalho.tsx` igual (a única diferença apontada é a antiga `DescobertaVisual.controles`).
- Teste em navegador (Playwright) da seção: axe 0 em 390, 768, 1024 e 1280 px (DM claro e escuro; FindLook claro), sem rolagem lateral, sem erro no console; desenho do computador a 1280 e compacto abaixo; menu "Mais ações", confirmação e volta do foco; setas e End nas abas; aba ativa à vista no celular; espaço reservado no fim da rolagem; "menos movimento".
- Templates: axe 0 nos cabeçalhos a 1280 e 1100 px, barra dentro da moldura do template, sem erro no console.

## Capturas
Variações a 1280 px (só o título; uma ação; duas ações + Mais ações; secundária + principal; título longo), celular 390 px e tablet 1024 px com a barra flutuante, e o vídeo das abas e do menu, entregues junto desta proposta.

## Revisão (01/12/2026): no máximo 3 níveis e 60 px até os botões
Pedido da dona do produto: "O breadcrumb não pode passar de 3 níveis; se houver mais, usar reticências. Ex.: … > Página 1 > Página 2 > Página 3. Se o breadcrumb chegar muito perto dos botões, o botão 'Ações' (Mais ações) vira o botão de três pontinhos para melhorar o espaçamento, também no desktop. Mesmo assim, o breadcrumb precisa ficar a pelo menos 60 px dos botões."
- `Trilha`: prop `maximo` (padrão 3, contando a página atual); os níveis anteriores ficam no "…" (botão "Níveis anteriores", com a dica, que abre um menu com eles, na ordem; `textos.niveisAnteriores`).
- `CabecalhoDaPagina`: 60 px no mínimo entre a trilha e os botões (`gap-x-15`); medido com ResizeObserver, "Mais ações" vira só os três pontinhos quando a trilha, os 60 px e as ações cheias não cabem; se ainda não couber, as ações descem para a linha de baixo. `textos.niveisAnteriores`.
- Testes: build e `catalogo:check`; navegador a 390, 1024, 1280 e 1440 px: no máximo 3 níveis em todas as trilhas da página, 60 px ou mais quando a trilha e os botões estão na mesma linha, "Mais ações" com o mesmo nome nas duas formas, axe sem violações na seção, sem erros no console; vídeo da janela de 1440 a 1024 px.

## Revisão (02/12/2026): onde ficam filtros, abas e ações
Card da dona do produto, "Inconsistência no Header que já foi publicado": telas do produto usavam a forma antiga `acoes` para o que não é ação (o controle segmentado Lojista/Consumidora do simulador do WhatsApp, uma etiqueta de cidade) e para botões, que assim ficavam numa linha própria acima do título no celular e no tablet, em vez de ir para a barra do pé; outras punham as abas da página fora do cabeçalho ou um "voltar" feito à mão.
- Regras novas na documentação (faça / não faça): abas da página sempre na prop `abas` (`AbasDaPagina`); controle que muda o conteúdo (controle segmentado, chips de filtro, período) fica fora do cabeçalho, logo abaixo dele e acima do conteúdo que muda, ou dentro do card que filtra (como a escolha mensal/anual do template Planos); `acoes` é só para botões, e a forma nova (`acaoPrincipal`, `acaoSecundaria`, `maisAcoes`) é a que leva as ações para a barra do pé; nada de voltar ou título feitos à mão.
- Comentários das props `acoes` e `abas` atualizados. O componente não muda.
- Testes: `pnpm build` e `pnpm catalogo:check`; as telas do produto foram conferidas a 1280, 768 e 390 px.

## Revisão (02/12/2026): em qualquer largura, as ações nunca descem; página própria no menu
Pedido da dona do produto: no celular (390 px), as variações da documentação tinham os botões descendo para baixo da trilha, um por linha, saindo do card pela direita, e o "Mais ações" como uma pílula larga e vazia; no computador, o exemplo do controle de largura tinha um espaço vazio embaixo do título; a documentação ficava escondida em Sobreposições e o catálogo descrevia outra peça ("Destaca em primária o trecho entre ** **").
- Causa: as variações forçavam o desenho do computador (`modo="computador"`), que nunca passava ao desenho compacto; nesse modo, abaixo de 640 px, as ações viravam uma grade de uma coluna na largura toda (até o botão só com os três pontinhos, que ficava largo e vazio), presa na linha da trilha. O exemplo do controle de largura tinha altura fixa.
- `CabecalhoDaPagina`: os modos `auto` e `computador` passam ao desenho compacto ("voltar" e a barra no pé) quando nem 1 nível da trilha cabe com as ações, pela largura do próprio cabeçalho; a grade de uma coluna só vale sem a barra (`barraNoCelular={false}` ou a forma antiga `acoes`) e nunca estica o botão de três pontinhos; o desenho da barra (celular: largura toda, redondo à esquerda e a principal crescendo até a borda; tablet: os dois à direita) segue a largura da tela, e `data-destino-da-barra="celular"` ou `"tablet"` fixa o desenho numa moldura que imita um aparelho; numa moldura sem rolagem própria, o espaço da barra é reservado embaixo da própria moldura. A API não muda.
- `CabecalhoComIlustracao`: a trilha aparece sempre (sem a prop, só a página atual) e, com o título em texto, o último nível usa o título.
- Documentação: página própria em Componentes › Cabeçalho da página (âncora `cabecalho-pagina`; os links antigos de Sobreposições levam para lá), com a diferença para Header e menus, os passos do ajuste à largura em miniaturas (tudo inteiro → três pontinhos → 2 níveis → 1 nível → "voltar" e a barra no pé), o exemplo ao vivo com "Ver encolher" e a legenda do passo, o exemplo completo, as variações seguindo a largura como uma tela de verdade (cada uma com a barra no pé da própria moldura), celular e tablet, e a janela de "Mais ações". Abas ganham as regras das abas do cabeçalho. Templates: Notificações (FindLook) passa a usar a barra do pé; Caixa de entrada (Dani Moscatelli) ganha o Cabeçalho da página. O catálogo descreve o Cabeçalho da página e põe a página dele primeiro em "Onde ver".
- Testes: `pnpm build` e `pnpm catalogo:check` nos dois DS; teste automático em Playwright no build local, em 390, 768, 1024, 1280 e 1440 px, em cada cabeçalho da página Cabeçalho da página, dos Templates (no FindLook, também em cada página do protótipo do painel), de Feedback, Rótulos e Sobreposições (e Padrões do produto no FindLook): nenhum botão fora da linha da trilha no desenho do computador, nada passando da borda do card, trilha a 60 px ou mais dos botões, "Mais ações" nunca vazio, barra do celular na largura toda com o redondo à esquerda e a do tablet à direita, último nível da trilha igual ao título, no máximo 3 níveis, cada miniatura no passo certo, sem erro no console e sem rolagem horizontal.
- Depois (02/12/2026): a documentação passa para Componentes › Cabeçalhos e menus, parte Área logada (painéis); os links antigos levam para lá. A medida da trilha e dos botões usa a largura de layout (offsetWidth, com 1 px de folga), para o ajuste ficar certo também dentro de um elemento reduzido por transform.
- Depois (03/12/2026): numa tela de computador (1280 px ou mais), quando o cabeçalho fica estreito demais e passa ao desenho compacto, a barra do pé é a mesma do celular (largura toda, "Mais ações" redondo à esquerda, a ação principal crescendo até a borda direita); o tablet (768 a 1279 px) continua com os botões à direita. A documentação fica em Componentes › Cabeçalhos e menus › Tipos, aba Painel administrativo; as miniaturas dos passos do ajuste à largura abrem ampliadas numa janela (Dialog do DS), no tamanho de verdade, com arrastar para os lados. O "Mais ações" ganha seção própria em Botões.
