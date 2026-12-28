# Catálogo do FindLook Design System

> Gerado automaticamente por `scripts/gerar-catalogo.mjs` a cada `pnpm build`. **Não edite à mão**: mude o código e rode o build (ou `node scripts/gerar-catalogo.mjs`). `node scripts/gerar-catalogo.mjs --check` falha se este arquivo estiver desatualizado. Versão para programas: [`catalogo.json`](catalogo.json).

**A regra:** antes de criar ou alterar qualquer elemento visual (inclusive páginas de demonstração e templates), consulte este catálogo e use o componente, template ou padrão que já existe; não recrie à mão. Peça nova nasce em `src/app/components/ui/` pelo processo de `propostas/README.md`.

**Resumo:** 186 arquivos de componentes em `src/app/components/ui/` com 579 componentes exportados · 128 templates e padrões ainda só em demonstração · 57 seções com marcação feita à mão · 215 tokens · 42 páginas e 358 âncoras no site (https://designsystem.findlook.com.br) · 99 propostas de componente.

Como procurar: use a busca do editor (Ctrl+F) pelo que a tela precisa (por exemplo "plano", "preço", "card", "alerta", "tabela", "chip"). "Onde ver" leva à página do site e à âncora da seção (`página#âncora`); no site, abra a página pelo menu e a seção pelo submenu.

## Sumário

1. [Componentes importáveis](#1-componentes-importáveis)
2. [Padrões ainda só em demonstração (não importáveis)](#2-padrões-ainda-só-em-demonstração-não-importáveis)
3. [Tokens](#3-tokens)
4. [Regras de uso](#4-regras-de-uso)
5. [Propostas de componente](#5-propostas-de-componente)
6. [Páginas e âncoras do site](#6-páginas-e-âncoras-do-site)

## 1. Componentes importáveis

Tudo o que está em `src/app/components/ui/`. Dentro do design system, importe de `../ui/<arquivo>` (ou `@/app/components/ui/<arquivo>`). No produto, use a cópia que chega pela sincronização do design system (`design-system/arquivos.txt` do produto), nunca uma cópia feita à mão.

### abas-ou-acordeao

- **Arquivo:** [src/app/components/ui/abas-ou-acordeao.tsx](src/app/components/ui/abas-ou-acordeao.tsx)
- **Quando usar:** AbasOuAcordeao: as abas em pílula de dentro de um card que, no celular, viram sanfona (Accordion do DS) quando são três ou mais.
- **Componentes:**
  - `AbasOuAcordeao` (props: `itens`, `rotulo`, `valor`, `valorInicial`, `onValueChange`, `modo`, `className`)
- **Onde ver:** Feedback › Abas (`feedback#tabs`) · Rótulos (`badges`, fora das seções)

### accordion

- **Arquivo:** [src/app/components/ui/accordion.tsx](src/app/components/ui/accordion.tsx)
- **Quando usar:** Seções que abrem e fecham pelo título; uma ou várias abertas ao mesmo tempo.
- **Componentes:**
  - `Accordion`
  - `AccordionItem` (props: `className`)
  - `AccordionTrigger` (props: `className`, `children`, `semIcone`)
  - `AccordionContent` (props: `className`, `classeDaRegiao`, `manterNoHtml`, `children`): AccordionContent (a resposta que abre e fecha) - `className` vai para o bloco de dentro (o texto, com o respiro de baixo pb-4): é onde você muda respiro, cor e tamanho do texto.
- **Onde ver:** Sobreposições › Sanfona (accordion) (`overlays#accordion`) · Templates › Landing page para parceiros (`templates#template-landing`)

### acoes-do-card

- **Arquivo:** [src/app/components/ui/acoes-do-card.tsx](src/app/components/ui/acoes-do-card.tsx)
- **Quando usar:** AcoesDoCard (a linha da ação do card): Em todo tipo de card, a ação (botão) fica do lado direito ou ocupa a largura toda do card. Com 2 botões num card pequeno ou no celular, os dois dividem a largura toda, lado a lado, nunca um embaixo do outro. No computador, se houver espaço, um ao lado do outro, à direita. O texto do botão tem no máximo duas palavras.
- **Componentes:**
  - `LinkDaAcao` (props: `tom`, `className`)
  - `AcoesDoCard` (props: `info`, `divisor`, `linksNoCelular`, `className`, `children`)
- **Onde ver:** Cards › A ação no card (`cards#card-acao`) · Cards › O divisor (`cards#card-divisor`) · Cards › Cards com gráfico (`cards#card-graficos`) · e mais 7 seções (ver `catalogo.json`)

### alert

- **Arquivo:** [src/app/components/ui/alert.tsx](src/app/components/ui/alert.tsx)
- **Quando usar:** Alerta (padrão de todos os alertas): Um tamanho só, compacto no computador e no celular, para o alerta nunca ocupar espaço demais na tela. - Fundo e borda na cor do cenário (informação, sucesso, aviso, erro ou neutro): fundo do card com a cor do estado a 7% (9% no aviso) e borda a 22%. Respiro de 12 × 16 px e cantos de 16 px.
- **Componentes:**
  - `LinkDoAcordeao` (props: `estado`, `className`): Link do acordeão: "Saiba mais" com a seta para baixo (fechado) e "Ver menos" com a seta para cima (aberto), no mesmo desenho do LinkDoAlerta: sublinhado, na cor de texto do estado, 32 px de altura e área de toque de 44 px por fora, sem …
  - `CorpoRecolhivel` (props: `estado`, `children`, `className`): Descrição que recolhe: altura e opacidade com os tokens de movimento (sem movimento com "menos movimento").
  - `BotaoFecharDoAlerta` (props: `onClick`, `rotulo`, `className`): Botão Fechar dos alertas: 32 px (44 px no toque, com o centro no mesmo lugar), "x" na cor de texto do estado.
  - `Alert` (props: `className`, `variant`, `tamanho`, `icone`, `tom`, `onFechar`, `rotuloFechar`, `ocultarIconeNoCelular`, `recolhivel`, `rotulosDoAcordeao`, `children`)
  - `AlertTitle` (props: `className`, `children`)
  - `AlertDescription` (props: `className`, `children`)
- **Funções e constantes:** `baseDoIconeDoAlerta`, `useDescricaoRecolhivel`
- **Variantes:** `variant` = `default` · `destructive` · `success` · `info` · `warning` · `error`; `tamanho` = `padrao` · `compacto`
- **Onde ver:** Feedback › Alertas (`feedback#alerts`) · Feedback › Mensagem do alerta (`feedback#titulo-e-descricao`) · Chips e estados › Alerta com tom (`chips-e-estados#alerta-tom`) · e mais 3 seções (ver `catalogo.json`)

### alert-dialog

- **Arquivo:** [src/app/components/ui/alert-dialog.tsx](src/app/components/ui/alert-dialog.tsx)
- **Quando usar:** Diálogo de confirmação para ações importantes ou destrutivas; exige uma resposta.
- **Componentes:**
  - `AlertDialog`
  - `AlertDialogTrigger`
  - `AlertDialogPortal`
  - `AlertDialogOverlay` (props: `className`): forwardRef: o Radix passa uma ref para o fundo escurecido (sem ela, o React avisa no console).
  - `AlertDialogContent` (props: `className`)
  - `AlertDialogHeader` (props: `className`)
  - `AlertDialogFooter` (props: `className`)
  - `AlertDialogTitle` (props: `className`)
  - `AlertDialogDescription` (props: `className`)
  - `AlertDialogAction` (props: `className`)
  - `AlertDialogCancel` (props: `className`)
- **Onde ver:** Sobreposições (`overlays`, fora das seções)

### alerta-com-acao

- **Arquivo:** [src/app/components/ui/alerta-com-acao.tsx](src/app/components/ui/alerta-com-acao.tsx)
- **Quando usar:** Alerta com ação: O mesmo desenho do Alert (ui/alert), com ações embaixo do texto: uma ação principal cheia no tom (BotaoDoAlerta) e, se precisar, uma secundária em forma de link (LinkDoAlerta), na cor de texto do tom.
- **Componentes:**
  - `AlertaComAcao` (props: `tom`, `titulo`, `icone`, `acoes`, `onFechar`, `rotuloFechar`, `destaque`, `ocultarIconeNoCelular`, `recolhivel`, `rotulosDoAcordeao`, `itens`, `rotulosDosItens`, `rotuloMaisAcoes`, `className`, `children`)
  - `BotaoDoAlerta` (props: `tom`, `asChild`, `className`): Ação principal do alerta: cheia no tom, com o mesmo fundo da base do ícone (a cor do estado a 18% sobre o card, 30% no aviso). 32 px de altura em todas as telas; no toque, a área de toque tem 44 px, por fora e sem aparecer.
  - `LinkDoAlerta` (props: `asChild`, `className`): Ação secundária do alerta: botão com cara de link, sublinhado, na cor de texto do tom do alerta em volta. Mesma altura do botão principal (32 px); no toque, a área de toque tem 44 px, por fora e sem aparecer.
- **Funções e constantes:** `variaveisDoAlerta`
- **Variantes:** `tom` = `info` · `sucesso` · `aviso` · `erro`
- **Onde ver:** Feedback › Alerta com ação (`feedback#alerta-com-acao`) · Feedback › Alertas (`feedback#alerts`) · Etapas (Stepper) › Área de conteúdo (`stepper#stepper-conteudo`) · e mais 3 seções (ver `catalogo.json`)

### alternador-compacto

- **Arquivo:** [src/app/components/ui/alternador-compacto.tsx](src/app/components/ui/alternador-compacto.tsx)
- **Quando usar:** AlternadorCompacto (o seletor de claro/escuro e de idioma do cabeçalho, disponível para outros usos)
- **Componentes:**
  - `AlternadorCompacto` (props: `options`, `value`, `defaultValue`, `onValueChange`, `rotuloVisivel`, `className`)
- **Onde ver:** Botões › Alternador compacto (`buttons#alternador-compacto`) · Header global › Logo no celular (`header-global#header-logo-celular`)

### aspect-ratio

- **Arquivo:** [src/app/components/ui/aspect-ratio.tsx](src/app/components/ui/aspect-ratio.tsx)
- **Quando usar:** Mantém imagem ou vídeo numa proporção fixa (por exemplo 4:5).
- **Componentes:**
  - `AspectRatio`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### avaliacao

- **Arquivo:** [src/app/components/ui/avaliacao.tsx](src/app/components/ui/avaliacao.tsx)
- **Quando usar:** Avaliação: a nota de uma loja com a estrela e, ao lado, o número de avaliações entre parênteses ("★ 4,6 (128)"). Nota com uma casa decimal e vírgula; número de avaliações no formato pt-BR. Sem nota, mostra "Sem nota" em cinza (nunca um zero). A estrela é decorativa; os leitores de tela ouvem "Nota 4,6 de 5, 128 avaliações" e, com `fonte`, de onde veio a nota ("informada na ficha").
- **Componentes:**
  - `Avaliacao` (props: `nota`, `total`, `fonte`, `tamanho`, `className`)
- **Onde ver:** Chips e estados › Avaliação e título de grupo (`chips-e-estados#avaliacao-e-grupos`) · Quadro, conversa e tabela › Quadro (kanban) (`painel-e-admin#quadro`)

### avatar

- **Arquivo:** [src/app/components/ui/avatar.tsx](src/app/components/ui/avatar.tsx)
- **Quando usar:** Foto ou iniciais de uma pessoa ou loja.
- **Componentes:**
  - `Avatar` (props: `className`)
  - `AvatarImage` (props: `className`)
  - `AvatarFallback` (props: `className`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### avatar-circles

- **Arquivo:** [src/app/components/ui/avatar-circles.tsx](src/app/components/ui/avatar-circles.tsx)
- **Quando usar:** AvatarCircles — portado do Magic UI (magicui.design/docs/components/avatar-circles).
- **Componentes:**
  - `AvatarCircles` (props: `numPeople`, `className`, `avatarUrls`, `moreHref`, `size`, `decorativo`)
- **Onde ver:** Rótulos › Círculos de avatares (`badges#avatar-circles`) · Cards › Vidro com conteúdo (`cards#card-glass-conteudo`) · Feedback › Avatares de enfeite (`feedback#avatar-decorativo`) · e mais 1 seções (ver `catalogo.json`)

### badge

- **Arquivo:** [src/app/components/ui/badge.tsx](src/app/components/ui/badge.tsx)
- **Quando usar:** Contador: números em abas e listas, neutro (variant=\"secondary\"). Não é etiqueta.
- **Componentes:**
  - `Badge` (props: `className`, `variant`, `asChild`): forwardRef: funciona como filho de um Radix com asChild (TooltipTrigger, PopoverTrigger).
- **Funções e constantes:** `badgeVariants`
- **Variantes:** `variant` = `default` · `secondary` · `destructive` · `outline` · `marca` · `neutro` · `sucesso` · `aviso` · `erro` · `info`
- **Onde ver:** Rótulos › Contadores (Badge) (`badges#badge-contador`) · Rótulos › (`badges#badges`) · Rótulos › Etiqueta com marcador (`badges#etiqueta-com-marcador`) · e mais 9 seções (ver `catalogo.json`)

### barra-fixa-celular

- **Arquivo:** [src/app/components/ui/barra-fixa-celular.tsx](src/app/components/ui/barra-fixa-celular.tsx)
- **Quando usar:** Barra de ação fixa do celular: Botão em pílula, 56 px, preso na base da tela, sobre um degradê do fundo, que abre uma gaveta (por exemplo, "Encontrar peças" numa página inicial e "Cadastrar loja" numa página para parceiros). - Só aparece abaixo de 768 px (somenteCelular); some enquanto a gaveta está aberta (oculta).
- **Componentes:**
  - `EspacoDaBarraFixa` (props: `somenteCelular`, `className`): Espaço no fim da página para a barra fixa (e o Voltar ao topo) não cobrirem o conteúdo. A BarraFixaDoCelular já o coloca sozinha; use este só quando a barra estiver com reservarEspaco={false}.
  - `BarraFixaDoCelular` (props: `icone`, `oculta`, `somenteCelular`, `reservarEspaco`, `classeDaFaixa`, `className`, `children`)
- **Onde ver:** Templates › Botões flutuantes (`templates#template-flutuantes`) · Padrões do produto › Cadastro do lojista (`produto#produto-cadastro`)

### beneficios-dos-dois-lados

- **Arquivo:** [src/app/components/ui/beneficios-dos-dois-lados.tsx](src/app/components/ui/beneficios-dos-dois-lados.tsx)
- **Quando usar:** BeneficiosDosDoisLados (o que cada lado ganha, num card só): Mostra os benefícios de uma parceria para os dois lados (por exemplo, "Para sua empresa" e "Para a consultoria"), num card só. Mesmo arquivo nos dois DS (Dani Moscatelli e FindLook).
- **Componentes:**
  - `BeneficiosDosDoisLados` (props: `lados`, `ladoInicial`, `rotulo`, `nivel`, `className`)
- **Onde ver:** Moldura do site › Benefícios dos dois lados (`site#site-beneficios`)

### botao-de-acoes

- **Arquivo:** [src/app/components/ui/botao-de-acoes.tsx](src/app/components/ui/botao-de-acoes.tsx)
- **Quando usar:** BotaoDeAcoes (menu "Ações"): Quando o card tem mais ações, elas ficam num botão de ações padronizado: um botão escrito "Ações", com uma seta para baixo, que abre o menu de opções ao toque. No celular, a palavra "Ações" some e o botão vira um botão com 3 pontinhos verticais.
- **Componentes:**
  - `BotaoDeAcoes` (props: `opcoes`, `rotulo`, `contexto`, `soIcone`, `desabilitado`, `alinhar`, `children`, `textos`, `className`)
- **Onde ver:** Cards › A ação no card (`cards#card-acao`) · Cards › Card de publicação (`cards#card-publicacao`)

### botao-de-envio

- **Arquivo:** [src/app/components/ui/botao-de-envio.tsx](src/app/components/ui/botao-de-envio.tsx)
- **Quando usar:** BotaoDeEnvio (botão com os estados de envio): mesma API do BotaoDeEnvio do design system Dani Moscatelli. O Button do DS com o retorno de cada envio, sem mudar de tamanho: parado → "Enviando…" (girando) → "Enviado" com check → volta sozinho ao estado parado; ou "Tentar de novo" quando falha. Veio dos botões Salvar e Conferir do produto, que pintavam os estados à mão (cada ação dá um retorno visual).
- **Componentes:**
  - `BotaoDeEnvio` (props: `estado`, `children`, `textos`, `icone`, `voltarApos`, `onVoltar`, `className`, `variant`, `onClick`)
- **Funções e constantes:** `useEstadoDoEnvio`
- **Onde ver:** Campos e formulários › Botão de envio (`campos#botao-de-envio`) · Usabilidade › Status do sistema (`usability#ux-feedback`)

### botao-whatsapp

- **Arquivo:** [src/app/components/ui/botao-whatsapp.tsx](src/app/components/ui/botao-whatsapp.tsx)
- **Quando usar:** BotaoWhatsApp (botão flutuante do WhatsApp): Botão redondo de 56 px no canto inferior direito que abre a conversa no WhatsApp em nova aba, com uma mensagem pronta. Mesmo componente e mesma API nos dois design systems, documentado junto das peças de redes sociais (LinkDeRedeSocial). Só os valores padrão mudam: o número e a mensagem de cada marca.
- **Componentes:**
  - `IconeWhatsApp` (props: `className`): O ícone do WhatsApp (o mesmo do LinkDeRedeSocial).
  - `BotaoWhatsApp` (props: `numero`, `mensagem`, `rotulo`, `titulo`, `fixo`, `className`)
  - `AvisoDoWhatsApp` (props: `titulo`, `texto`, `destino`, `rotuloFechar`, `href`, `numero`, `mensagem`, `icone`, `onAcao`, `onFechar`, `fixo`, `compacto`, `lembrarFechado`, `chaveDaSessao`, `animar`, `className`): Aviso ao lado do botão do WhatsApp. A partir de 640 px: balão branco do padrão de balões (fundo --popover, borda fina --border-strong, cantos --radius, sombra --shadow-md e a seta com a mesma borda), à esquerda do botão, centralizado na …
- **Funções e constantes:** `VERDE_WHATSAPP`, `linkWhatsApp`, `CHAVE_DO_AVISO_DO_WHATSAPP`, `htmlDoBotaoWhatsApp`, `htmlDoAvisoDoWhatsApp`
- **Onde ver:** Moldura do site › Botão do WhatsApp (`site#site-botao-whatsapp`)

### breadcrumb

- **Arquivo:** [src/app/components/ui/breadcrumb.tsx](src/app/components/ui/breadcrumb.tsx)
- **Quando usar:** Trilha com as páginas acima da atual, só em páginas abertas a partir de outra (Trilha: nunca repete o título, itens longos do meio cortados, seta e página de cima abaixo de 1280 px).
- **Componentes:**
  - `Breadcrumb`
  - `BreadcrumbList` (props: `className`)
  - `BreadcrumbItem` (props: `className`)
  - `BreadcrumbLink` (props: `asChild`, `className`)
  - `BreadcrumbPage` (props: `className`)
  - `BreadcrumbSeparator` (props: `children`, `className`)
  - `BreadcrumbEllipsis` (props: `className`)
  - `Trilha` (props: `itens`, `modo`, `componenteDeLink`, `rotulo`, `maximo`, `textos`, `className`): Trilha: o caminho até a página, montado com as peças do Breadcrumb. Regras: - aparece só quando a página fica dentro de outra e a pessoa chega a ela a partir dessa outra (um item, um card, um link).
- **Onde ver:** Sobreposições › Trilha de navegação (breadcrumb) (`overlays#breadcrumb`)

### busca-pecas

- **Arquivo:** [src/app/components/ui/busca-pecas.tsx](src/app/components/ui/busca-pecas.tsx)
- **Quando usar:** Busca de peças: a caixa "O que você quer encontrar?" do hero de uma página inicial.
- **Componentes:**
  - `BuscaDePecas` (props: `variante`, `idTitulo`, `onBuscar`, `validar`, `condicaoInicial`, `maxCaracteres`, `tiposDeFoto`, `tamanhoMaximoFoto`, `elevada`, `textos`, `className`)
  - `BuscaNoCelular` (props: `aberta`, `onAbertaChange`, `somenteCelular`, `container`, `textos`, `onBuscar`): Barra fixa "Encontrar peças" que abre a busca numa gaveta inferior (celular).
- **Funções e constantes:** `textosPadraoBusca`
- **Onde ver:** Padrões do produto › Busca do hero (`produto#produto-busca`)

### button

- **Arquivo:** [src/app/components/ui/button.tsx](src/app/components/ui/button.tsx)
- **Quando usar:** Foco: o contorno grafite (--ring) aparece só para quem navega pelo teclado. Quem toca ou clica não vê contorno em nenhum botão, nem quando uma janela abre e o foco vai sozinho para um botão (ui/entrada-do-foco.ts e a regra "Foco só no teclado" do theme.css). Ligado uma vez por página, assim que algum botão do DS é carregado.
- **Componentes:**
  - `Button` (props: `className`, `variant`, `size`, `forma`, `quebra`, `asChild`, `carregando`, `textoCarregando`, `children`, `onClick`): forwardRef: com React 18, sem ele a ref do Radix (asChild em PopoverTrigger, TooltipTrigger, DropdownMenuTrigger…) se perdia no Button e o Popover ficava fora da tela (translate(0, -200%)), por exemplo o seletor de data dentro de uma …
- **Funções e constantes:** `buttonVariants`, `classeDoCarregando`
- **Variantes:** `variant` = `default` · `destructive` · `secondary` · `outline` · `suave` · `contorno-marca` · `ghost` · `link`; `size` = `default` · `sm` · `lg` · `icon` · `icon-lg`; `forma` = `pilula` · `quadrado` · `padrao`; `quebra` = `celular` · `nunca` · `sempre`; `camadas` = `sim` · `nao`
- **Onde ver:** Botões › Variantes de botão (`buttons#buttons`) · Desenvolvimento › Consulte o catálogo antes de montar qualquer peça (`develop#dev-catalogo`) · Usabilidade › Hierarquia de ações (`usability#ux-hierarchy`) · e mais 101 seções (ver `catalogo.json`)

### cabecalho-com-ilustracao

- **Arquivo:** [src/app/components/ui/cabecalho-com-ilustracao.tsx](src/app/components/ui/cabecalho-com-ilustracao.tsx)
- **Quando usar:** Cabeçalho com ilustração: nome antigo da variação temática do CabecalhoDaPagina (ui/painel-cabecalho.tsx), mantido para o que já usa este componente. Em telas novas, use o CabecalhoDaPagina com ilustracao, subtitulo e fundo: o mesmo desenho, com trilha, ações e abas iguais aos das outras telas administrativas.
- **Componentes:**
  - `CabecalhoComIlustracao` (props: `titulo`, `subtitulo`, `descricao`, `ilustracao`, `abas`, `trilha`, `modoDaTrilha`, `componenteDeLink`, `textos`, `nivel`, `fundo`, `className`)
- **Onde ver:** Cabeçalho interno › Cabeçalho com ilustração (`cabecalho-interno#cabecalho-com-ilustracao`) · Cabeçalho interno › Como ele se ajusta à largura (`cabecalho-interno#cabecalho-com-ilustracao-ajuste`) · Padrões do produto › Abertura de página de desempenho (`produto#produto-abertura-desempenho`) · e mais 1 seções (ver `catalogo.json`)

### cabecalho-do-site

- **Arquivo:** [src/app/components/ui/cabecalho-do-site.tsx](src/app/components/ui/cabecalho-do-site.tsx)
- **Quando usar:** CabecalhoDoSite (cabeçalho das páginas públicas + menu do celular): mesma API do CabecalhoDoSite do design system Dani Moscatelli, no modelo Faixa inteira do padrão de cabeçalho do site (o modelo deste DS; a pílula flutuante do DS Dani Moscatelli não é usada aqui). Comportamento (o mesmo do produto): - transparenteNoTopo: transparente sobre a capa até a página rolar 8 px;
- **Componentes:**
  - `MenuDoCelular` (props: `aberto`, `onAbertoChange`, `itens`, `atual`, `acao`, `acaoSecundaria`, `contato`, `comoLink`, `textos`, `container`, `retornarFocoPara`): Menu do celular em folha inferior: os itens um por linha (48 px, seta à direita; o atual no rosa do selecionado) e as ações lado a lado embaixo. Fecha com Esc, com o fundo, arrastando para baixo e ao escolher um item.
  - `CabecalhoDoSite` (props: `itens`, `atual`, `acao`, `superficie`, `esconderAoRolar`, `inicioHref`, `rotuloInicio`, `logo`, `raiz`, `posicao`, `tela`, `textos`, `className`, `acaoSecundaria`, `transparenteNoTopo`, `iconeAoRolar`, `telaLarga`, `comoLink`, `containerDoMenu`, `busca`, `contato`)
- **Funções e constantes:** `useRolagemDoCabecalho`
- **Onde ver:** Header global › Cabeçalho do site e menu do celular (`header-global#site-cabecalho`) · Header global › Cabeçalho sem itens (`header-global#cabecalho-sem-itens`) · Hero › Hero (`hero#hero`) · e mais 4 seções (ver `catalogo.json`)

### cadastro-lojista

- **Arquivo:** [src/app/components/ui/cadastro-lojista.tsx](src/app/components/ui/cadastro-lojista.tsx)
- **Quando usar:** Cadastro do lojista: 1º passo, na gaveta "Vamos apresentar sua loja?" (página para parceiros): - FormularioApresentarLoja: nome da loja e e-mail, botão Continuar e, se o produto passar, frases de tranquilidade. - GavetaApresentarLoja: a gaveta inferior com o formulário (tom escuro em páginas no tema escuro).
- **Componentes:**
  - `FormularioApresentarLoja` (props: `variante`, `idTitulo`, `valoresIniciais`, `onContinuar`, `validar`, `hrefEntrar`, `textos`, `className`)
  - `GavetaApresentarLoja` (props: `aberta`, `onAbertaChange`, `tom`, `container`, `textos`)
  - `MolduraDoCadastro` (props: `etapas`, `atual`, `concluidas`, `comAtencao`, `aguardando`, `desabilitadas`, `onIrPara`, `rotulo`, `variante`, `tituloDaLista`, `aviso`, `dentroDeJanela`, `children`, `className`)
  - `ProgressoDoCadastro` (props: `etapas`, `atual`, `concluidas`, `comAtencao`, `aguardando`, `rotulo`, `className`): Progresso de um cadastro com mais de 5 etapas: o nome da etapa atual, "Etapa X de N" (embaixo do nome no celular e à direita, na mesma linha, a partir de 640 px) e a Barra de progresso do DS, com o trilho cinza claro até começar a ser …
  - `AvisoDeObrigatorios` (props: `children`, `className`): O aviso de campos obrigatórios sozinho, para usar fora da etapa (por exemplo, no cabeçalho de uma janela, dentro de SobreposicaoRecolhivel). Sem texto, mostra o padrão.
  - `EtapaDoCadastro` (props: `titulo`, `explicacao`, `tituloRef`, `obrigatorios`, `erro`, `tituloDoErro`, `resumoDeErros`, `lateral`, `barra`, `onSubmit`, `children`)
  - `BarraDaEtapa` (props: `onVoltar`, `rotuloVoltar`, `rotuloContinuar`, `carregando`, `textoCarregando`, `desativado`, `descricaoDoContinuar`, `children`, `className`)
  - `LateralDaEtapa` (props: `icone`, `titulo`, `paragrafos`, `destaque`, `nota`, `tom`, `iconeDestaque`, `className`)
  - `ListaDeRevisao` (props: `children`, `valoresAbertos`, `className`): Revisão
  - `BlocoDeRevisao` (props: `valor`, `titulo`, `nomeEtapa`, `resumo`, `onEditar`, `rotuloEditar`, `depois`, `children`)
  - `LinhaDeDado` (props: `rotulo`, `valor`, `vazio`, `icone`, `className`): Um dado de uma lista de leitura (dentro de um <dl>): rótulo pequeno em cinza em cima e o valor embaixo. Sem valor, mostra `vazio`.
  - `GradeDeCampos`
  - `MensagemDeErro`
  - `ResumoDeErros`
- **Funções e constantes:** `CampoDoCadastro`, `textosPadraoApresentar`, `validarApresentar`
- **Onde ver:** Padrões do produto › Cadastro do lojista (`produto#produto-cadastro`) · Feedback › Progresso (`feedback#progress`) · Etapas (Stepper) › Voltar e Continuar (`stepper#stepper-controles`) · e mais 6 seções (ver `catalogo.json`)

### caixa-de-codigo

- **Arquivo:** [src/app/components/ui/caixa-de-codigo.tsx](src/app/components/ui/caixa-de-codigo.tsx)
- **Quando usar:** Caixa de código: um código ou mensagem curta que a pessoa precisa copiar ou enviar (o código de vínculo do WhatsApp da loja: "FINDLOOK 4821"). O código fica grande, em fonte mono e espaçado, sobre o rosa de destaque (--primary-muted, 21:1 com o texto); em cima, a instrução; embaixo, a validade (relógio + texto) e, depois do divisor, as ações à direita (regra da ação nos cards): Copiar e, na ponta, a principal;
- **Componentes:**
  - `CaixaDeCodigo` (props: `codigo`, `instrucao`, `validade`, `copiar`, `acoes`, `className`)
- **Onde ver:** Campos e formulários › Caixa de código (`campos#caixa-de-codigo`)

### caixa-de-consentimento

- **Arquivo:** [src/app/components/ui/caixa-de-consentimento.tsx](src/app/components/ui/caixa-de-consentimento.tsx)
- **Quando usar:** CaixaDeConsentimento (mesma API nos dois DS): Um "sim" de consentimento (receber avisos, aceitar os termos) num card que a pessoa marca inteiro: caixa de marcar QUADRADA (22 px, cantos de 6 px), título e a frase legal, com os links do texto. Uma caixa de marcar nativa dentro de um <label>: tocar em qualquer parte do card marca e desmarca (o card inteiro é o alvo de toque, bem acima de 44 px).
- **Componentes:**
  - `CaixaDeConsentimento` (props: `titulo`, `children`, `paragrafos`, `erro`, `onCheckedChange`, `onChange`, `className`, `id`, `disabled`)
- **Onde ver:** Campos e formulários › Caixa de consentimento (`campos#caixa-de-consentimento`)

### calendar

- **Arquivo:** [src/app/components/ui/calendar.tsx](src/app/components/ui/calendar.tsx)
- **Quando usar:** Calendar (seletor de data de um campo; para ver o mês com compromissos, use a AgendaDoMes)
- **Componentes:**
  - `Calendar` (props: `className`, `classNames`, `showOutsideDays`, `components`)
- **Onde ver:** Campos e formulários › Seletor de data (Calendar) (`campos#calendario`) · Sobreposições › Diálogos (`overlays#dialogs`)

### campo

- **Arquivo:** [src/app/components/ui/campo.tsx](src/app/components/ui/campo.tsx)
- **Quando usar:** Campo (o campo padrão do formulário): rótulo, controle, ajuda e erro sempre na mesma ordem e com os mesmos vínculos de acessibilidade. Mesma API do Campo do design system Dani Moscatelli (um campo só nos dois DS); o CampoDoCadastro do cadastro do lojista é este mesmo componente.
- **Componentes:**
  - `Campo` (props: `rotulo`, `ajuda`, `erro`, `icone`, `obrigatorio`, `inteiro`, `depois`, `classeDoBloco`, `className`, `id`, `children`, `required`, `opcional`, `acaoDoRotulo`, `textosDaSenha`, `manterAjudaNoErro`, `type`, `acao`)
  - `MensagemDeErro` (props: `id`, `children`, `className`): Mensagem abaixo (texto de erro de um campo ou grupo), no modelo do campo obrigatório de uma pesquisa (nos dois DS): caixa clara no tom do erro (--mensagem-de-erro-fundo, o rosa do erro a 6%), cantos de 12 px, texto de 14 px seminegrito em …
  - `AnuncioDeErros` (props: `quantidade`, `vez`, `textos`): Aviso para o leitor de tela quando a pessoa toca no botão e há campos a corrigir ("Confira 2 campos marcados em vermelho."). Invisível na tela (as mensagens já estão embaixo de cada campo).
  - `GradeDeCampos` (props: `children`, `className`): Grade dos campos: um por linha; dois por linha só a partir de 31rem (cada campo com 240 px ou mais). O espaço entre os campos é o padrão de todo formulário do DS (tokens --campos-espaco-*, classe .ds-grade-de-campos): entre um campo e o de …
  - `ResumoDeErros` (props: `erros`, `titulo`, `onIrPara`, `className`): Resumo dos erros (use com 2 erros ou mais): Alerta de erro com um link para cada campo.
  - `CampoDeTelefone` (props: `valor`, `onValorChange`, `placeholder`, `pais`, `whatsapp`): Telefone: o país fixo antes do número (+55) e o DDD com a máscara, com um exemplo dentro do campo; teclado de telefone no celular. O exemplo já mostra o DDD, então o campo não precisa da dica "Informe o número com DDD".
  - `CampoDeCnpj` (props: `valor`, `onValorChange`, `placeholder`): CNPJ com a máscara; teclado numérico no celular. A validação (cnpjValido) fica a cargo do formulário.
- **Funções e constantes:** `irAoPrimeiroErro`, `mascaraTelefone`, `mascaraCnpj`, `cnpjValido`
- **Onde ver:** Campos e formulários › Campo (o campo padrão) (`campos#campo-padrao`) · Campos e formulários › Campo de busca (`campos#campo-de-busca`) · Campos e formulários › Endereço com sugestões (CampoDeEndereco) (`campos#campo-de-endereco`) · e mais 24 seções (ver `catalogo.json`)

### campo-com-botao

- **Arquivo:** [src/app/components/ui/campo-com-botao.tsx](src/app/components/ui/campo-com-botao.tsx)
- **Quando usar:** CampoComBotao (um campo e um botão numa cápsula branca flutuante): Para uma inscrição por e-mail ("Seu e-mail corporativo" + "Notificar lançamento"), sem montar à mão o campo e o botão. Desenho: a cápsula branca continua; por dentro, o Input e o Button do DS; o botão fica no rosa clarinho, a variante "suave" do Button, com o texto mais escuro (--primary-text: 5,1:1 no DS Dani Moscatelli, 5,2:1 no DS FindLook).
- **Componentes:**
  - `CampoComBotao` (props: `rotulo`, `placeholder`, `textoDoBotao`, `icone`, `variante`, `estado`, `ajuda`, `mensagens`, `erro`, `campoInvalido`, `valor`, `onValorChange`, `valorInicial`, `tipo`, `nome`, `autoComplete`, `idDoCampo`, `validar`, `onEnviar`, `onVoltar`, `voltarApos`, `className`)
- **Funções e constantes:** `htmlDoCampoComBotao`
- **Onde ver:** Campos e formulários › Campo com botão (`campos#campo-com-botao`)

### campo-de-busca

- **Arquivo:** [src/app/components/ui/campo-de-busca.tsx](src/app/components/ui/campo-de-busca.tsx)
- **Quando usar:** CampoDeBusca (buscar numa lista): mesma API nos dois DS (FindLook e Dani Moscatelli). O campo de busca das listas do painel e da administração (lojas, peças, agenda): lupa à esquerda, o texto e o botão Limpar (×) quando há texto, que devolve o foco ao campo. Enter não envia formulário; Esc limpa. Para buscar no site inteiro, use a BuscaDePecas; para os comandos do painel, o CampoDeBuscaGlobal.
- **Componentes:**
  - `CampoDeBusca` (props: `valor`, `onValorChange`, `onBusca`, `atraso`, `rotulo`, `resultados`, `textos`, `rotuloVisivel`, `placeholder`, `className`, `id`)
- **Onde ver:** Campos e formulários › Campo de busca (`campos#campo-de-busca`) · Quadro, conversa e tabela › Tabela adaptável (`painel-e-admin#tabela-adaptavel`)

### campo-de-endereco

- **Arquivo:** [src/app/components/ui/campo-de-endereco.tsx](src/app/components/ui/campo-de-endereco.tsx)
- **Quando usar:** CampoDeEndereco (endereço com sugestões): O campo de endereço que sugere enquanto a pessoa digita, como o "Presencial" do agendamento de reuniões da área restrita (que sugeria endereços do OpenStreetMap e se perdeu na versão em React). Mesmo arquivo e mesma API nos dois DS.
- **Componentes:**
  - `CampoDeEndereco` (props: `valor`, `onValorChange`, `buscar`, `onEscolher`, `atraso`, `minimo`, `textos`, `icone`, `id`, `className`, `placeholder`, `disabled`, `name`, `maxLength`, `autoFocus`)
- **Funções e constantes:** `textoDaSugestao`, `enderecoDoPhoton`, `buscaNoPhoton`
- **Onde ver:** Campos e formulários › Endereço com sugestões (CampoDeEndereco) (`campos#campo-de-endereco`)

### campo-de-valor

- **Arquivo:** [src/app/components/ui/campo-de-valor.tsx](src/app/components/ui/campo-de-valor.tsx)
- **Quando usar:** Campo de valor em reais: o valor entra e sai em centavos (número inteiro) e aparece com "R$" e vírgula. Aceita "12", "12,5", "12,50" e "1.200,00"; ao sair do campo, formata ("12,50"). Vazio vira null. Rótulo, ajuda e erro ficam ligados ao campo (aria-describedby, aria-invalid).
- **Componentes:**
  - `CampoDeValor` (props: `rotulo`, `valor`, `onChange`, `ajuda`, `erro`, `opcional`, `disabled`, `placeholder`, `className`, `id`)
- **Funções e constantes:** `centavosParaTexto`, `textoParaCentavos`
- **Onde ver:** Botões › Campo de valor (`buttons#campo-de-valor`) · Botões › Alternador compacto (`buttons#alternador-compacto`)

### campos-de-formulario

- **Arquivo:** [src/app/components/ui/campos-de-formulario.tsx](src/app/components/ui/campos-de-formulario.tsx)
- **Quando usar:** Campos de formulário com formato próprio: e-mail com sugestão de provedor, LinkedIn, site (URL), CEP que preenche o endereço e UF + Cidade. Todos usam o Campo do DS (rótulo, ajuda, erro embaixo, obrigatório, opcional) e os mesmos estados de todo campo. O telefone com país e a opção "Este número é WhatsApp" ficam no CampoDeTelefone (ui/campo.tsx).
- **Componentes:**
  - `CampoDeEmail` (props: `valor`, `onValorChange`, `provedores`, `icone`, `id`, `className`, `placeholder`, `autoComplete`): CampoDeEmail: teclado de e-mail no celular e, enquanto a pessoa digita, a sugestão para completar com os provedores mais usados (@gmail.com, @hotmail.com, @outlook.com, @yahoo.com.br, @icloud.com).
  - `CampoDeLinkedin` (props: `valor`, `onValorChange`, `placeholder`): CampoDeLinkedin: prefixo fixo "linkedin.com/in/"; a pessoa digita só o nome do perfil (ou cola o link inteiro).
  - `CampoDeSite` (props: `valor`, `onValorChange`, `placeholder`): CampoDeSite: prefixo fixo "https://"; teclado de endereço no celular.
  - `CampoDeCep` (props: `valor`, `onValorChange`, `buscar`, `onEndereco`, `linkDosCorreios`, `textos`, `erro`, `placeholder`, `id`, `className`): CampoDeCep: máscara 00000-000 e, com os 8 números, busca o endereço e entrega em `onEndereco` (o formulário preenche endereço, bairro, cidade e UF).
  - `CamposDeUfECidade` (props: `uf`, `onUfChange`, `cidade`, `onCidadeChange`, `buscarCidades`, `obrigatorio`, `erroUf`, `erroCidade`, `rotulos`, `textos`, `inteiro`, `idBase`, `className`): CamposDeUfECidade: UF (as siglas) e Cidade lado a lado, a UF estreita e a Cidade com o resto da linha. A Cidade fica bloqueada até a UF ser escolhida e então traz as cidades daquela UF; se a lista não carregar, vira um campo de digitar.
- **Funções e constantes:** `PROVEDORES_DE_EMAIL`, `sugestoesDeEmail`, `emailValido`, `perfilDoLinkedin`, `linkedinCompleto`, `semProtocolo`, `urlCompleta`, `mascaraCep`, `buscaNoViaCep`, `BUSCA_DE_CEP_DOS_CORREIOS`, `UFS`, `buscaCidadesNoIbge`
- **Onde ver:** Campos e formulários › Telefone, e-mail, site e CEP (`campos#campos-com-formato`) · Padrões do produto › Cadastro do lojista (`produto#produto-cadastro`) · Etapas (Stepper) › Visão geral (`stepper#stepper-demo`) · e mais 4 seções (ver `catalogo.json`)

### card

- **Arquivo:** [src/app/components/ui/card.tsx](src/app/components/ui/card.tsx)
- **Quando usar:** Card vertical (padrão) ou horizontal. Dentro de uma GradeDeCards que virou lista, o Card fica horizontal sozinho; a prop orientacao fixa a orientação. Horizontal: mídia ou ícone (CardMidia) à esquerda, cabeçalho e conteúdo ocupando o resto da largura e, embaixo, o rodapé com o divisor do card (DivisorDoCard, que some antes das laterais) e as ações no canto inferior direito.
- **Componentes:**
  - `Card` (props: `className`, `orientacao`, `children`): forwardRef: o card pode ser o filho de um Radix com asChild (HoverCardTrigger, CollapsibleTrigger).
  - `CardMidia` (props: `className`, `tipo`, `tom`)
  - `CardHeader` (props: `className`)
  - `CardTitle` (props: `className`)
  - `CardDescription` (props: `className`)
  - `CardAction` (props: `className`)
  - `CardContent` (props: `className`)
  - `CardFooter` (props: `className`, `children`): Rodapé do card: a linha da ação. As ações ficam no lado DIREITO; no celular (abaixo de 640 px) e em cards pequenos, os botões ocupam a largura toda: dois botões dividem sempre a mesma linha, nunca um embaixo do outro (rótulos de até duas …
- **Onde ver:** Cards › Anatomia do card (`cards#card-anatomy`) · Cards › Botões em cards (`cards#card-actions`) · Cards › Cards aninhados (`cards#card-nested`) · e mais 57 seções (ver `catalogo.json`)

### card-com-barra-lateral

- **Arquivo:** [src/app/components/ui/card-com-barra-lateral.tsx](src/app/components/ui/card-com-barra-lateral.tsx)
- **Quando usar:** CardComBarraLateral (card com a barra colorida à esquerda): igual nos dois DS (Dani Moscatelli e FindLook).
- **Componentes:**
  - `CardComBarraLateral` (props: `tom`, `as`, `icone`, `tomDoIcone`, `titulo`, `descricao`, `nivelDoTitulo`, `className`, `children`)
- **Onde ver:** Cards › Andamento de tarefa (`cards#card-andamento`)

### card-de-depoimento

- **Arquivo:** [src/app/components/ui/card-de-depoimento.tsx](src/app/components/ui/card-de-depoimento.tsx)
- **Quando usar:** CardDeDepoimento (depoimento de cliente, par ou de quem usou a plataforma): O cartão padrão de depoimento nos dois design systems: o ícone de aspas, o depoimento em cima e, depois de um divisor, a pessoa (foto ou iniciais, nome, cargo e, opcional, a origem, como "Recomendação no LinkedIn").
- **Componentes:**
  - `CardDeDepoimento` (props: `nome`, `cargo`, `foto`, `origem`, `perfil`, `loja`, `nota`, `children`, `className`, `onPointerMove`)
- **Onde ver:** Moldura do site › Card de depoimento (`site#site-depoimentos`)

### card-de-nota

- **Arquivo:** [src/app/components/ui/card-de-nota.tsx](src/app/components/ui/card-de-nota.tsx)
- **Quando usar:** Card de nota: a nota de agora em destaque (número grande sobre um total, com a classificação embaixo) e, ao lado, uma mensagem curta sobre o próximo passo, com uma barra de progresso. Sem nota, mostra o traço e o texto de estado. A mensagem, a classificação e o progresso vêm do produto. No celular, a mensagem desce para baixo da nota. `detalheProgresso` (opcional) aparece embaixo da barra, à direita (ex.: "8 de 10").
- **Componentes:**
  - `CardDeNota` (props: `rotulo`, `explicacao`, `valor`, `total`, `selo`, `titulo`, `texto`, `progresso`, `rotuloProgresso`, `detalheProgresso`, `className`)
- **Onde ver:** Padrões do produto › Abertura de página de desempenho (`produto#produto-abertura-desempenho`)

### card-de-preco

- **Arquivo:** [src/app/components/ui/card-de-preco.tsx](src/app/components/ui/card-de-preco.tsx)
- **Quando usar:** Card de preço (CardDePreco), o card do template "Planos e assinatura" (Templates › Pricing), agora reaproveitável (extraído, sem mudar o visual do template).
- **Componentes:**
  - `ListaDeRecursos` (props: `recursos`, `textos`, `className`): ListaDeRecursos: a lista de recursos de um plano (incluído: check colorido na base cinza, o tom informativo; não incluído: traço cinza na base cinza, o tom desabilitado, e o texto em cinza), a mesma do CardDePreco.
  - `CardDePreco` (props: `valor`, `nome`, `descricao`, `icone`, `destaque`, `paraQuem`, `recursos`, `recursosAbertos`, `onRecursosAbertosChange`, `preco`, `periodo`, `selecao`, `selecionado`, `onSelecionar`, `idDaAcao`, `textos`, `className`)
- **Onde ver:** Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) · Padrões do produto › Cadastro do lojista (`produto#produto-cadastro`) · Janelas e folhas (`sobreposicoes`, fora das seções)

### card-de-promocao

- **Arquivo:** [src/app/components/ui/card-de-promocao.tsx](src/app/components/ui/card-de-promocao.tsx)
- **Quando usar:** CardDePromocao (a apresentação comercial de um ou mais produtos): Categoria própria, separada do card de publicação: a publicação conta uma novidade e leva a um texto; a promoção mostra o que está à venda, o preço e o prazo, e leva à compra ou à lista de produtos. A anatomia, de cima para baixo:
- **Componentes:**
  - `CardDePromocao` (props: `titulo`, `produtos`, `acao`, `secundaria`, `selo`, `prazo`, `descricao`, `formatarPreco`, `nivel`, `className`)
- **Onde ver:** Cards › Card de promoção (`cards#card-promocao`) · Cards › Títulos: até duas linhas (`cards#card-titulos`) · Cards › Carregando (esqueleto) (`cards#card-carregando`)

### card-de-publicacao

- **Arquivo:** [src/app/components/ui/card-de-publicacao.tsx](src/app/components/ui/card-de-publicacao.tsx)
- **Quando usar:** CardDePublicacao (artigo, novidade, notícia) — o card de publicação do DS. Promoção de produtos tem card próprio: CardDePromocao (ui/card-de-promocao.tsx).
- **Componentes:**
  - `CardDePublicacao` (props: `titulo`, `href`, `resumo`, `imagem`, `alt`, `categoria`, `data`, `info`, `tempoDeLeitura`, `selo`, `formato`, `novaAba`, `nivel`, `textos`, `className`)
- **Funções e constantes:** `htmlDoCardDePublicacao`
- **Onde ver:** Cards › Card de publicação (`cards#card-publicacao`)

### card-de-resultado

- **Arquivo:** [src/app/components/ui/card-de-resultado.tsx](src/app/components/ui/card-de-resultado.tsx)
- **Quando usar:** Card de resultado e resumo de resultado. Mostra o resultado de uma pergunta, de um comparativo ou de qualquer distribuição com uma resposta que se destaca, sempre na mesma ordem: 1. cabeçalho: rótulo pequeno ("Pergunta 6"), o título (a pergunta) e a linha de contexto ("48 responderam"); 2.
- **Componentes:**
  - `ResumoDeResultado` (props: `rotulo`, `valor`, `formato`, `formatar`, `apoio`, `icone`, `className`): Resumo de resultado: o CardIndicador do DS com o recheio do "resumo" (rótulo do que se mede, o número grande e a resposta).
  - `CardDeResultado` (props: `rotulo`, `titulo`, `respostas`, `contexto`, `resumo`, `itens`, `formatar`, `ordenar`, `destaque`, `children`, `notas`, `extra`, `dados`, `recolherNoCelular`, `expandido`, `vazio`, `carregando`, `nivel`, `rotulos`, `className`, `id`): Card de resultado: cabeçalho (rótulo, título, quantos responderam), o resumo em destaque (ResumoDeResultado), o gráfico (barras ou children), notas e "Ver números". Card do DS só de borda; o resumo é um CardIndicador dentro dele.
- **Onde ver:** Gráficos › Resumo de resultado (`graficos#resumo-de-resultado`) · Gráficos › Card de resultado (`graficos#card-de-resultado`)

### card-frente

- **Arquivo:** [src/app/components/ui/card-frente.tsx](src/app/components/ui/card-frente.tsx)
- **Quando usar:** CardDeFrente e GradeDeFrentes (card com luz: frentes de atuação, serviços, eixos de um programa)
- **Componentes:**
  - `CardDeFrente` (props: `numero`, `icone`, `titulo`, `subtitulo`, `descricao`, `temas`, `rotuloTemas`, `tom`, `mostrarNumero`, `barra`, `nivelTitulo`, `className`, `onPointerMove`)
  - `GradeDeFrentes` (props: `rotulo`, `className`, `children`): Grade de 3/2 colunas; no celular, um card por linha. Para a entrada em cascata do site: <SurgirAoRolar as={GradeDeFrentes} escalonar>…cards…</SurgirAoRolar>.
- **Funções e constantes:** `htmlDoCardDeFrente`
- **Onde ver:** Moldura do site › Card com luz (`site#site-card-com-luz`)

### card-loja

- **Arquivo:** [src/app/components/ui/card-loja.tsx](src/app/components/ui/card-loja.tsx)
- **Quando usar:** Card de loja: o cartão que abre ao tocar num pino do mapa e o item da lista "Lojas no mapa".
- **Componentes:**
  - `CardDeLoja` (props: `nome`, `estilo`, `bairro`, `foto`, `info`, `orientacao`, `exemplo`, `rotuloExemplo`, `acao`, `nivel`, `className`)
  - `ItemDeLoja` (props: `nome`, `estilo`, `bairro`, `selecionada`, `onSelecionar`, `className`)
- **Onde ver:** Padrões do produto › Card de loja e mapa (`produto#produto-loja-mapa`) · Cards › Card de perfil da loja (`cards#card-perfil-loja`)

### carousel

- **Arquivo:** [src/app/components/ui/carousel.tsx](src/app/components/ui/carousel.tsx)
- **Quando usar:** Lista horizontal que desliza, com botões de anterior e próximo.
- **Componentes:**
  - `Carousel` (props: `orientation`, `opts`, `setApi`, `plugins`, `className`, `children`)
  - `CarouselContent` (props: `className`)
  - `CarouselItem` (props: `className`)
  - `CarouselPrevious` (props: `className`, `variant`, `size`)
  - `CarouselNext` (props: `className`, `variant`, `size`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### carregando

- **Arquivo:** [src/app/components/ui/carregando.tsx](src/app/components/ui/carregando.tsx)
- **Quando usar:** Símbolo da FindLook (pin com cabide), desenhado no próprio componente para não depender de arquivo. Cor do logo: --brand-pink (#FC0256, o lenço do gato).
- **Componentes:**
  - `SimboloFindLook` (props: `className`)
  - `Carregando` (props: `mensagem`, `detalhe`, `variante`, `demoraMs`, `onTentarDeNovo`, `className`)
- **Onde ver:** Quadro, conversa e tabela › Conversa e celular (`painel-e-admin#conversa`) · Movimento › Loaders e progresso (`motion#loaders`)

### carrossel-de-depoimentos

- **Arquivo:** [src/app/components/ui/carrossel-de-depoimentos.tsx](src/app/components/ui/carrossel-de-depoimentos.tsx)
- **Quando usar:** CarrosselDeDepoimentos (os cards de depoimento lado a lado, com as setas embaixo)
- **Componentes:**
  - `CarrosselDeDepoimentos` (props: `rotulo`, `textos`, `className`, `children`)
- **Onde ver:** Moldura do site › Carrossel de depoimentos (`site#site-carrossel-depoimentos`)

### cartao-de-escolha

- **Arquivo:** [src/app/components/ui/cartao-de-escolha.tsx](src/app/components/ui/cartao-de-escolha.tsx)
- **Quando usar:** Cartão de escolha (CartaoDeEscolha, dentro de um GrupoDeCartoesDeEscolha): escolha única entre poucas opções grandes, com ícone, título e uma linha de explicação, como "Como você vai usar a plataforma?" num cadastro (proposta, tirada de um cadastro que montava o cartão à mão).
- **Componentes:**
  - `GrupoDeCartoesDeEscolha` (props: `value`, `defaultValue`, `onValueChange`, `colunas`, `className`)
  - `CartaoDeEscolha` (props: `valor`, `titulo`, `descricao`, `icone`, `desabilitado`, `id`, `className`)
- **Onde ver:** Botões › Cartões de escolha (`buttons#cartoes-de-escolha`) · Etapas (Stepper) › Área de conteúdo (`stepper#stepper-conteudo`) · Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) · e mais 5 seções (ver `catalogo.json`)

### cartao-de-peca-do-painel

- **Arquivo:** [src/app/components/ui/cartao-de-peca-do-painel.tsx](src/app/components/ui/cartao-de-peca-do-painel.tsx)
- **Quando usar:** Cartão de peça do painel: a peça como a loja a vê no painel (a lista de peças da loja, a ficha da loja numa área administrativa). O ProductCard é da vitrine (favorito, "Ver peça", estoque para quem compra); este é de quem cuida da peça: - foto 4:5 (ou o ícone, sem foto) com a situação por cima (um ChipDeEstado do DS, numa base branca para ficar legível sobre qualquer foto); - nome em até 2 linhas;
- **Componentes:**
  - `CartaoDePecaDoPainel` (props: `titulo`, `foto`, `situacao`, `preco`, `precoPromocional`, `semPreco`, `detalhes`, `indicadores`, `vendida`, `destaque`, `onAbrir`, `href`, `comoLink`, `acao`, `iconeSemFoto`, `className`)
- **Onde ver:** Quadro, conversa e tabela › Cartão de peça do painel (`painel-e-admin#cartao-de-peca-do-painel`)

### cartao-sobre-o-mapa

- **Arquivo:** [src/app/components/ui/cartao-sobre-o-mapa.tsx](src/app/components/ui/cartao-sobre-o-mapa.tsx)
- **Quando usar:** CartaoSobreOMapa: um cartão pequeno e fixo sobre o mapa (no canto de cima, à esquerda), com um título, um número em destaque ("+46", na pílula vermelha da marca, o mesmo sinal do "+N" das regiões), um texto curto e uma ação que muda o que o mapa mostra (por exemplo, "Conferir": o mapa passa a mostrar só as empresas para conferir). Fica dentro do mapa, então não parece um card de navegação solto na página.
- **Componentes:**
  - `CartaoSobreOMapa` (props: `titulo`, `numero`, `texto`, `acoes`, `ativo`, `nivel`, `className`)
- **Onde ver:** Exibição de dados › Cartão sobre o mapa (`data#cartao-sobre-o-mapa`)

### chart

- **Arquivo:** [src/app/components/ui/chart.tsx](src/app/components/ui/chart.tsx)
- **Quando usar:** Format: { THEME_NAME: CSS_SELECTOR }
- **Componentes:**
  - `ChartContainer` (props: `id`, `className`, `children`, `config`)
  - `ChartStyle` (props: `id`, `config`)
  - `ChartTooltipContent` (props: `active`, `payload`, `className`, `indicator`, `hideLabel`, `hideIndicator`, `label`, `labelFormatter`, `labelClassName`, `formatter`, `color`, `nameKey`, `labelKey`)
  - `ChartLegendContent` (props: `className`, `hideIcon`, `payload`, `verticalAlign`, `nameKey`)
- **Funções e constantes:** `ChartTooltip`, `ChartLegend`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### checkbox

- **Arquivo:** [src/app/components/ui/checkbox.tsx](src/app/components/ui/checkbox.tsx)
- **Quando usar:** Caixa de seleção. O desenho tem 20 px, QUADRADO, com cantos de 6 px (--radius-xs: com 8 px parecia redonda e se confundia com o rádio); no toque (celular ou tela de dedo) a área clicável cresce para 44 × 44 px em volta dele, com margem negativa, sem mudar o tamanho do desenho nem o espaço que ele ocupa.
- **Componentes:**
  - `Checkbox` (props: `className`)
- **Onde ver:** Botões › Senha (`buttons#password`) · Campos e formulários › Campo (o campo padrão) (`campos#campo-padrao`) · Campos e formulários › Prefixo, sufixo e desabilitado (`campos#campo-com-prefixo`) · e mais 6 seções (ver `catalogo.json`)

### chip-de-estado

- **Arquivo:** [src/app/components/ui/chip-de-estado.tsx](src/app/components/ui/chip-de-estado.tsx)
- **Quando usar:** Chip de estado (a etiqueta de estado): o estado de um item (etapa da loja, situação da peça, cadastro) sempre em texto e com um ícone, no tom do estado. Mesma API do ChipDeEstado do design system Dani Moscatelli. Regra: estado nunca só por cor ou forma; o texto é obrigatório. Vai na coluna do fim de uma LinhaDeLista (tags e ações), que no celular desce para uma linha própria embaixo do texto.
- **Componentes:**
  - `ChipDeEstado` (props: `tom`, `icone`, `tamanho`, `ponto`, `className`, `children`)
- **Onde ver:** Chips e estados › Chip de estado (`chips-e-estados#chip-de-estado`) · Exibição de dados › Mapa com faixas e números (`data#mapa-com-faixas`) · Rótulos › Etiqueta de estado (`badges#etiqueta-de-estado`) · e mais 12 seções (ver `catalogo.json`)

### chip-filtravel

- **Arquivo:** [src/app/components/ui/chip-filtravel.tsx](src/app/components/ui/chip-filtravel.tsx)
- **Quando usar:** Chips de filtro (Rótulos › Chips filtráveis, como componente). ChipFiltravel e GrupoDeChipsFiltraveis têm a mesma API do design system Dani Moscatelli; GrupoDeChips, ChipDeFiltro e ListaDeFiltrosAtivos são só deste DS. - ChipFiltravel: liga e desliga um filtro ou uma classificação (aria-pressed).
- **Componentes:**
  - `ChipFiltravel` (props: `ativo`, `onAtivoChange`, `contagem`, `icone`, `className`, `children`, `onClick`)
  - `GrupoDeChipsFiltraveis` (props: `opcoes`, `valor`, `onValorChange`, `multiplo`, `rotulo`, `className`)
  - `GrupoDeChips` (props: `rotulo`, `className`, `children`)
  - `ChipDeFiltro` (props: `rotulo`, `onRemover`, `className`)
  - `ListaDeFiltrosAtivos` (props: `children`, `onLimparTudo`, `rotuloLimpar`, `className`): Filtros aplicados, em linha, com "Limpar filtros" no fim (mesma linha, quebrando junto).
- **Onde ver:** Rótulos › Chips filtráveis (`badges#chips-filtraveis`) · Campos e formulários › Grupo de opções e interruptor (`campos#grupo-de-opcoes`) · Chips e estados › Chips de filtro (`chips-e-estados#chips-filtro`) · e mais 3 seções (ver `catalogo.json`)

### collapsible

- **Arquivo:** [src/app/components/ui/collapsible.tsx](src/app/components/ui/collapsible.tsx)
- **Quando usar:** Mostra e esconde um bloco de conteúdo.
- **Componentes:**
  - `Collapsible`
  - `CollapsibleTrigger`
  - `CollapsibleContent`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### command

- **Arquivo:** [src/app/components/ui/command.tsx](src/app/components/ui/command.tsx)
- **Quando usar:** Paleta de comandos com busca (Ctrl+K).
- **Componentes:**
  - `Command` (props: `className`)
  - `CommandDialog` (props: `title`, `description`, `children`, `filter`, `shouldFilter`, `loop`, `value`, `onValueChange`): CommandDialog (igual nos dois DS): o título e a descrição ficam dentro da janela (escondidos na tela, lidos por leitores de tela), como o Radix pede.
  - `CommandInput` (props: `className`)
  - `CommandList` (props: `className`)
  - `CommandEmpty`
  - `CommandGroup` (props: `className`)
  - `CommandSeparator` (props: `className`)
  - `CommandItem` (props: `className`)
  - `CommandShortcut` (props: `className`)
- **Onde ver:** Sobreposições › Janela e busca de comandos (`overlays#janelas-e-cabecalho`) · Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) · Header global › Header global (`header-global#header-global`) · e mais 1 seções (ver `catalogo.json`)

### confete

- **Arquivo:** [src/app/components/ui/confete.tsx](src/app/components/ui/confete.tsx)
- **Quando usar:** Confete (comemoração de um envio que deu certo): Para a tela final de um cadastro: papeizinhos que caem do topo da tela balançando, por cerca de 3 s, e somem aos poucos no 4º segundo. Desenhado num canvas por cima da página, que não recebe clique nem toque e é retirado no fim.
- **Componentes:**
  - `Confete` (props: `ativo`, `quantidade`, `duracao`, `cores`): Componente: dispara o confete quando `ativo` passa a true. Não desenha nada no lugar onde está.
- **Funções e constantes:** `CORES_DO_CONFETE`, `dispararConfete`
- **Onde ver:** Feedback › Confete na conquista (`feedback#confete`) · Rótulos (`badges`, fora das seções)

### context-menu

- **Arquivo:** [src/app/components/ui/context-menu.tsx](src/app/components/ui/context-menu.tsx)
- **Quando usar:** Menu aberto com o botão direito.
- **Componentes:**
  - `ContextMenu`
  - `ContextMenuTrigger`
  - `ContextMenuGroup`
  - `ContextMenuPortal`
  - `ContextMenuSub`
  - `ContextMenuRadioGroup`
  - `ContextMenuSubTrigger` (props: `className`, `inset`, `children`)
  - `ContextMenuSubContent` (props: `className`)
  - `ContextMenuContent` (props: `className`)
  - `ContextMenuItem` (props: `className`, `inset`, `variant`)
  - `ContextMenuCheckboxItem` (props: `className`, `children`, `checked`)
  - `ContextMenuRadioItem` (props: `className`, `children`)
  - `ContextMenuLabel` (props: `className`, `inset`)
  - `ContextMenuSeparator` (props: `className`)
  - `ContextMenuShortcut` (props: `className`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### contrast

- **Arquivo:** [src/app/components/ui/contrast.ts](src/app/components/ui/contrast.ts)
- **Quando usar:** Utilitários de contraste (WCAG 2.x) para avaliar texto sobre vidro.
- **Funções e constantes:** `parseColor`, `resolveCssColor`, `over`, `luminance`, `contrastRatio`, `AA`, `formatRatio`
- **Onde ver:** Cards › Card de vidro (`cards#card-vidro`) · Cards › Vidro: acabamentos (`cards#card-glass`) · Cards › Vidro por fundo (`cards#card-glass-fundos`) · e mais 1 seções (ver `catalogo.json`)

### conversa

- **Arquivo:** [src/app/components/ui/conversa.tsx](src/app/components/ui/conversa.tsx)
- **Quando usar:** Conversa (chat de atendimento e simulação de robô). Conversa, BalaoDaConversa, SeparadorDaConversa e IndicadorDeDigitacao têm a mesma API do design system Dani Moscatelli: - Conversa: a lista (role="log"). alinhamento "esquerda" (padrão: todas na mesma borda, como um histórico) ou "lados" (as suas à direita, como num chat: use no WhatsApp).
- **Componentes:**
  - `MolduraDeCelular` (props: `className`, `children`, `rotulo`): Moldura
  - `CabecalhoDaConversa` (props: `nome`, `status`, `digitando`, `foto`, `simbolo`, `acoes`, `className`): Cabeçalho
  - `Conversa` (props: `className`, `children`, `rotulo`, `alinhamento`, `rolagem`)
  - `BalaoDaConversa` (props: `autor`, `nome`, `quando`, `avatar`, `estado`, `textoDoEstado`, `naoLida`, `depois`, `citacao`, `imagem`, `children`, `className`)
  - `SeparadorDaConversa` (props: `children`, `className`): Separador
  - `IndicadorDeDigitacao` (props: `autor`, `avatar`, `rotulo`, `texto`, `icone`, `className`): Digitando
  - `BotaoDeResposta` (props: `className`, `icone`, `children`): Resposta rápida
  - `CampoDeMensagem` (props: `valor`, `onValorChange`, `onEnviar`, `onAnexar`, `anexarDesativado`, `ocupado`, `placeholder`, `rotulo`, `rotuloAnexar`, `rotuloEnviar`, `podeEnviarSemTexto`, `fotos`, `onRemoverFoto`, `tituloDasFotos`, `descricaoDasFotos`, `rotuloRemoverFoto`, `className`): Campo de mensagem: anexar (clipe), texto e enviar, todos com 44 px. Repassa a ref para o campo de texto, para quem usa devolver o foco ao campo depois de enviar, escolher ou tirar uma foto;
  - `FolhaDeOpcoes` (props: `titulo`, `opcoes`, `aberta`, `onFechar`, `onEscolher`)
- **Onde ver:** Quadro, conversa e tabela › Conversa e celular (`painel-e-admin#conversa`) · Quadro, conversa e tabela › Campo de mensagem com fotos (`painel-e-admin#campo-de-mensagem-fotos`) · Movimento › Loaders e progresso (`motion#loaders`)

### cursor-de-demonstracao

- **Arquivo:** [src/app/components/ui/cursor-de-demonstracao.tsx](src/app/components/ui/cursor-de-demonstracao.tsx)
- **Quando usar:** Cursor de demonstração: a seta grande que "conta a história" de uma demonstração em etapas (entra, clica no campo, digita, aperta o botão), como numa seção que mostra, passo a passo, como algo funciona. - CursorDeDemonstracao: a seta (branca, contorno grafite: visível sobre fundo claro e escuro), posicionada de forma absoluta dentro do palco (o contêiner com position: relative).
- **Componentes:**
  - `CursorDeDemonstracao` (props: `visivel`, `className`)
- **Funções e constantes:** `moverCursor`, `clicarCursor`
- **Onde ver:** Demonstrações animadas › Cursor de demonstração (`demonstracoes#cursor-de-demonstracao`)

### curva-secao

- **Arquivo:** [src/app/components/ui/curva-secao.tsx](src/app/components/ui/curva-secao.tsx)
- **Quando usar:** CurvaSecao (divisor curvo entre seções): Borda curva e suave entre uma seção clara e uma escura (trazida do DS Dani Moscatelli, mesma API). É um SVG decorativo, de ponta a ponta, que se estica na largura (preserveAspectRatio="none") e fica dentro da seção, por cima do fundo dela:
- **Componentes:**
  - `CurvaSecao` (props: `posicao`, `cor`, `className`)
- **Onde ver:** Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) · Navegação de landing page › Curva entre seções (`navegacao-landing#nav-curva`) · Navegação de landing page › Classes de CSS puro (`navegacao-landing#nav-classes`)

### dialog

- **Arquivo:** [src/app/components/ui/dialog.tsx](src/app/components/ui/dialog.tsx)
- **Quando usar:** Janela modal para tarefas que pedem foco.
- **Componentes:**
  - `Dialog`
  - `DialogTrigger`
  - `DialogPortal`
  - `DialogClose`
  - `DialogOverlay` (props: `className`)
  - `DialogContent` (props: `className`, `children`)
  - `DialogHeader` (props: `className`)
  - `DialogFooter` (props: `className`)
  - `DialogTitle` (props: `className`)
  - `DialogDescription` (props: `className`)
- **Onde ver:** Sobreposições › Diálogos (`overlays#dialogs`) · Sobreposições › Janela e busca de comandos (`overlays#janelas-e-cabecalho`) · Botões › Alinhamento das ações (`buttons#botoes-alinhamento`) · e mais 2 seções (ver `catalogo.json`)

### dica-de-grafico

- **Arquivo:** [src/app/components/ui/dica-de-grafico.tsx](src/app/components/ui/dica-de-grafico.tsx)
- **Quando usar:** DicaDeGrafico (tipo 4 do padrão de balões): o valor do ponto, da barra ou da fatia, com a cor da série, no mesmo balão dos outros tipos (branco, borda fina, cantos de 12 px, sombra média e a seta com borda apontando para o ponto). Três peças, todas daqui:
- **Componentes:**
  - `DicaDeGrafico` (props: `titulo`, `linhas`, `seta`, `deslocamentoDaSeta`, `className`, `style`)
  - `DicasDoGrafico` (props: `emSvg`): Mostra a DicaDeGrafico das partes com `data-dica` do bloco em que está (o elemento pai). Mouse: ao passar; toque: ao tocar, e fecha ao tocar fora; Esc e rolagem fecham. O balão vai para o fim da página (portal), por cima de tudo.
  - `ConteudoDaDicaDeGrafico` (props: `active`, `payload`, `label`, `formatar`, `formatarTitulo`, `nomes`, `semNome`): O conteúdo do balão no Recharts. Use com propsDaDicaDeGrafico, que põe o balão centrado acima do ponto.
- **Funções e constantes:** `lerDica`, `propsDaDicaDeGrafico`
- **Onde ver:** Exibição de dados › Gráficos (`data#charts`) · Sobreposições › 4. Tooltip de gráfico (`overlays#tooltip-grafico`) · Templates › Landing page para parceiros (`templates#template-landing`)

### divisor-do-card

- **Arquivo:** [src/app/components/ui/divisor-do-card.tsx](src/app/components/ui/divisor-do-card.tsx)
- **Quando usar:** Divisor do rodapé do card: o mesmo divisor que separa o cabeçalho do conteúdo nos cards do painel (DivisorSuave, que some antes de chegar às laterais: nenhum divisor encosta nas bordas do card). O Card horizontal mostra este divisor acima das ações (card com ação: divisor e botão no canto inferior direito). Cada design system aponta para o próprio divisor.
- **Componentes:**
  - `DivisorDoCard` (props: `className`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### doodle-texture

- **Arquivo:** [src/app/components/ui/doodle-texture.tsx](src/app/components/ui/doodle-texture.tsx)
- **Quando usar:** DoodleTexture (textura doodle): Padrão de ícones de traço, sem emenda, no universo da marca: só peças de moda: vestido, calça, saia, boné, óculos de sol, sandália, tênis e camiseta. O desenho vem de `public/texturas/doodle-moda-traco.svg` e é aplicado como máscara, então a cor do traço é qualquer token (sólida, sem transparência) e segue o tema.
- **Componentes:**
  - `DoodleTexture` (props: `scale`, `color`, `position`, `className`, `style`)
- **Funções e constantes:** `doodleTextureFiles`
- **Onde ver:** Fundos › Textura doodle (`backgrounds#doodle-bg`) · Cards › Vidro: acabamentos (`cards#card-glass`) · Cards › Vidro por fundo (`cards#card-glass-fundos`) · e mais 4 seções (ver `catalogo.json`)

### drawer

- **Arquivo:** [src/app/components/ui/drawer.tsx](src/app/components/ui/drawer.tsx)
- **Quando usar:** Painel que sobe da parte de baixo da tela (celular).
- **Componentes:**
  - `Drawer`
  - `DrawerTrigger`
  - `DrawerPortal`
  - `DrawerClose`
  - `DrawerOverlay` (props: `className`)
  - `DrawerContent` (props: `className`, `children`, `container`)
  - `DrawerHeader` (props: `className`)
  - `DrawerFooter` (props: `className`): Ações no pé: juntas e alinhadas à direita, a principal na ponta (escreva a secundária primeiro); no celular, uma ação ocupa a largura toda e duas dividem a largura, lado a lado (a regra do alinhamento das ações).
  - `DrawerTitle` (props: `className`)
  - `DrawerDescription` (props: `className`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### dropdown-menu

- **Arquivo:** [src/app/components/ui/dropdown-menu.tsx](src/app/components/ui/dropdown-menu.tsx)
- **Quando usar:** Menu de ações aberto por um botão.
- **Componentes:**
  - `DropdownMenu`
  - `DropdownMenuPortal`
  - `DropdownMenuTrigger`: forwardRef: funciona como filho de um Radix com asChild (por exemplo, dentro da Dica, o balão de ajuda).
  - `DropdownMenuContent` (props: `className`, `sideOffset`)
  - `DropdownMenuGroup`
  - `DropdownMenuItem` (props: `className`, `inset`, `variant`)
  - `DropdownMenuCheckboxItem` (props: `className`, `children`, `checked`)
  - `DropdownMenuRadioGroup`
  - `DropdownMenuRadioItem` (props: `className`, `children`)
  - `DropdownMenuLabel` (props: `className`, `inset`)
  - `DropdownMenuSeparator` (props: `className`)
  - `DropdownMenuShortcut` (props: `className`)
  - `DropdownMenuSub`
  - `DropdownMenuSubTrigger` (props: `className`, `inset`, `children`)
  - `DropdownMenuSubContent` (props: `className`)
- **Onde ver:** Sobreposições › Menu suspenso (dropdown) (`overlays#dropdown`) · Menu lateral › Barra superior (`menu-lateral#barra-superior`) · Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) · e mais 2 seções (ver `catalogo.json`)

### entrada-do-foco

- **Arquivo:** [src/app/components/ui/entrada-do-foco.ts](src/app/components/ui/entrada-do-foco.ts)
- **Quando usar:** Contorno de foco só para quem usa o teclado: Quem toca ou clica num elemento (botão, link, card, linha de lista, aba, interruptor, caixa de marcar) não vê contorno nenhum nele, nem quando uma janela abre e o foco vai sozinho para um deles. O contorno grafite (--ring) aparece só para quem navega pelo teclado (Tab, setas, Enter, Esc).
- **Funções e constantes:** `ligarEntradaDoFoco`, `entradaDoFoco`, `focarConformeAEntrada`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### escala-de-notas

- **Arquivo:** [src/app/components/ui/escala-de-notas.tsx](src/app/components/ui/escala-de-notas.tsx)
- **Quando usar:** EscalaDeNotas e GrupoDeEscalas (uma nota numa escala numerada): Por exemplo, numa pesquisa: Qualidade, Estética e Variedade, de 1 a 10. Serve a qualquer nota curta: 1 a 10, 0 a 10 (NPS), 1 a 5. GrupoDeEscalas junta várias escalas num só card, separadas por divisor.
- **Componentes:**
  - `EscalaDeNotas` (props: `rotulo`, `descricao`, `minimo`, `maximo`, `valor`, `onValorChange`, `rotuloMinimo`, `rotuloMaximo`, `erro`, `desabilitado`, `name`, `obrigatorio`, `className`)
  - `GrupoDeEscalas` (props: `children`, `className`): Várias escalas num só card, separadas por divisor (como os três aspectos da pesquisa).
- **Onde ver:** Campos e formulários › Escala de notas (`campos#escala-de-notas`)

### escolha-ordenada

- **Arquivo:** [src/app/components/ui/escolha-ordenada.tsx](src/app/components/ui/escolha-ordenada.tsx)
- **Quando usar:** EscolhaOrdenada (escolher até N opções, na ordem dos toques): Para perguntas de pesquisa como "Escolha até 3, na ordem". Classifica sem arrastar: o primeiro toque é o 1º lugar, o próximo toque fica com o próximo lugar livre; tocar de novo numa escolhida tira-a, e as que vinham depois sobem uma posição. Com o máximo atingido, as outras ficam travadas (a exclusiva continua livre).
- **Componentes:**
  - `EscolhaOrdenada` (props: `opcoes`, `valor`, `onValorChange`, `maximo`, `rotulo`, `erro`, `desabilitado`, `somenteLeitura`, `name`, `textos`, `className`)
- **Funções e constantes:** `proximaOrdem`
- **Onde ver:** Campos e formulários › Escolha ordenada (`campos#escolha-ordenada`)

### esqueleto-do-card

- **Arquivo:** [src/app/components/ui/esqueleto-do-card.tsx](src/app/components/ui/esqueleto-do-card.tsx)
- **Quando usar:** EsqueletoDoCard (o card enquanto o conteúdo carrega): O lugar de cada parte do card, desenhado antes do conteúdo chegar: a pessoa já vê a forma do que vai aparecer e a tela não pula quando os dados chegam. Cada modelo repete a anatomia de um tipo de card do DS:
- **Componentes:**
  - `EsqueletoDoCard` (props: `modelo`, `linhas`, `comAcao`, `rotulo`, `className`)
- **Onde ver:** Cards › Estados (`cards#card-states`) · Cards › Carregando (esqueleto) (`cards#card-carregando`)

### estado-vazio

- **Arquivo:** [src/app/components/ui/estado-vazio.tsx](src/app/components/ui/estado-vazio.tsx)
- **Quando usar:** EstadoVazio, EstadoFinal e PaginaDeErro: as três telas "sem conteúdo" do DS. Mesma API nos dois DS (FindLook e Dani Moscatelli).
- **Componentes:**
  - `EstadoVazio` (props: `icone`, `titulo`, `descricao`, `acoes`, `tom`, `tamanho`, `variante`, `nivel`, `ilustracao`, `moldura`, `className`)
  - `EstadoFinal` (props: `tom`, `icone`, `titulo`, `descricao`, `acoes`, `nivel`, `focarAoAparecer`, `comemorar`, `children`, `className`)
  - `PaginaDeErro` (props: `codigo`, `ilustracao`, `titulo`, `descricao`, `acoes`, `telaCheia`, `moldura`, `selo`, `abaixoDoCabecalho`, `elemento`, `className`)
- **Onde ver:** Chips e estados › Estado vazio (`chips-e-estados#estado-vazio`) · Moldura do site › Página de erro (404) (`site#site-erro`) · Feedback › Confete na conquista (`feedback#confete`) · e mais 10 seções (ver `catalogo.json`)

### etiqueta

- **Arquivo:** [src/app/components/ui/etiqueta.tsx](src/app/components/ui/etiqueta.tsx)
- **Quando usar:** Etiquetas: os tipos: "A gente não vai levar por exemplo tag do Hero, a gente vai levar tipos ... e explicar em que situações eles são usados, ou seja criando um modelo a ser replicado." Cada tipo tem um papel só, o mesmo desenho em qualquer página e a mesma API nos dois design systems (Dani Moscatelli e FindLook):
- **Componentes:**
  - `EtiquetaComMarcador` (props: `marcador`, `variante`, `tamanho`, `className`, `children`)
  - `EtiquetaDeSecao` (props: `className`, `children`): A etiqueta acima do título de uma seção: uma por seção, sem ponto, sem ícone e sem clique.
  - `EtiquetaDeTema` (props: `className`): Um tema (área, segmento, assunto). É um item de lista (<li>): use dentro do GrupoDeEtiquetasDeTema. Para um tema sozinho no meio de um texto, use a classe .ds-etiqueta-tema num <span>.
  - `GrupoDeEtiquetasDeTema` (props: `className`): A lista dos temas de um item (<ul>), quebrando de linha com 8 px entre eles. Dê um aria-label ("Temas", "Áreas").
- **Funções e constantes:** `htmlDaEtiquetaComMarcador`, `htmlDaEtiquetaDeSecao`, `htmlDasEtiquetasDeTema`
- **Onde ver:** Rótulos › Etiqueta com marcador (`badges#etiqueta-com-marcador`) · Rótulos › Etiqueta de seção (`badges#etiqueta-de-secao`) · Rótulos › Etiqueta de tema (`badges#etiqueta-de-tema`) · e mais 13 seções (ver `catalogo.json`)

### faixa-parceiros

- **Arquivo:** [src/app/components/ui/faixa-parceiros.tsx](src/app/components/ui/faixa-parceiros.tsx)
- **Quando usar:** Faixa de parceiros: só os logos das lojas e marcas parceiras, rolando devagar. Sem parceiros, os espaços mostram o convite "Sua loja aqui".
- **Componentes:**
  - `FaixaDeParceiros` (props: `parceiros`, `espacos`, `titulo`, `convite`, `tom`, `duracao`, `botaoPausar`, `className`)
- **Onde ver:** Padrões do produto › Card de loja e mapa (`produto#produto-loja-mapa`)

### fashion-icons

- **Arquivo:** [src/app/components/ui/fashion-icons.tsx](src/app/components/ui/fashion-icons.tsx)
- **Quando usar:** Ícones de moda (IconeModa): Ícones de traço no estilo Lucide (viewBox 24, traço 2, pontas e junções arredondadas), desenhados para o universo da FindLook: peças de roupa, calçados e acessórios. São os mesmos desenhos da textura doodle (scripts/gerar-texturas.mjs); a camiseta é o ícone "shirt" do Lucide. Use quando o Lucide não tiver a peça (calça, vestido, saia, tênis…), por exemplo em listas de produtos.
- **Componentes:**
  - `IconeModa` (props: `nome`, `size`, `strokeWidth`, `titulo`, `className`)
- **Funções e constantes:** `iconesModa`, `nomesIconesModa`
- **Onde ver:** Cards › Card de peça (`cards#card-produto`) · Rótulos › Listas de atividade e ações (`badges#listas-painel`) · Ícones › Tamanhos e cores (`icons#icon-sizes`) · e mais 5 seções (ver `catalogo.json`)

### form

- **Arquivo:** [src/app/components/ui/form.tsx](src/app/components/ui/form.tsx)
- **Quando usar:** Base de formulário (react-hook-form) com rótulo, mensagem e erros.
- **Componentes:**
  - `FormField`
  - `FormItem` (props: `className`)
  - `FormLabel` (props: `className`)
  - `FormControl`
  - `FormDescription` (props: `className`)
  - `FormMessage` (props: `className`)
- **Funções e constantes:** `Form`, `useFormField`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### formulario-de-relato

- **Arquivo:** [src/app/components/ui/formulario-de-relato.tsx](src/app/components/ui/formulario-de-relato.tsx)
- **Quando usar:** Formulário de relato: a pessoa escolhe o que aconteceu (categorias vindas do produto), descreve e anexa evidências. Valida antes de enviar e mostra os estados enviando, enviado (AlertaComAcao de sucesso) e erro (o texto fica). Montado com RadioGroup, Textarea, UploadDropzone, Button e AlertaComAcao. Envio e regras ficam no produto.
- **Componentes:**
  - `FormularioDeRelato` (props: `categorias`, `contexto`, `rodape`, `onEnviar`, `hrefAcompanhar`, `textos`)
- **Onde ver:** Padrões do produto › Termômetro, selo e relato (`produto#produto-termometro`)

### glass-card

- **Arquivo:** [src/app/components/ui/glass-card.tsx](src/app/components/ui/glass-card.tsx)
- **Quando usar:** GlassCard (card glassmorphism): Superfície translúcida com desfoque do fundo, borda clara e um fio de luz no topo. Só funciona sobre um fundo com cor, gradiente ou imagem; sobre fundo liso vira um card comum. Use para poucos elementos em destaque (hero, resumo, chamada); não para listas longas nem para leitura extensa. Com prefers-reduced-transparency o card vira sólido.
- **Componentes:**
  - `GlassCard` (props: `finish`, `intensity`, `tone`, `tint`, `interactive`, `opacity`, `blur`, `className`, `style`, `children`)
  - `GlassScene` (props: `dark`, `className`, `children`)
- **Funções e constantes:** `glassSceneTexture`, `glassOpacityTable`, `glassTextContrast`
- **Onde ver:** Cards › Vidro com conteúdo (`cards#card-glass-conteudo`) · Cards › Vidro no tema escuro (`cards#card-glass-escuro`) · Cards › O que evitar (`cards#card-guidelines`) · e mais 5 seções (ver `catalogo.json`)

### grade-de-cards

- **Arquivo:** [src/app/components/ui/grade-de-cards.tsx](src/app/components/ui/grade-de-cards.tsx)
- **Quando usar:** No servidor (renderização no servidor) não existe layout: useEffect lá, useLayoutEffect no navegador.
- **Componentes:**
  - `SemOrientacaoHerdada` (props: `children`): Zera a orientação herdada: um card dentro de outro card não herda a orientação da grade de fora.
  - `GradeDeCards` (props: `colunas`, `larguraMinima`, `limiteDeDiferenca`, `layout`, `onLayoutChange`, `className`, `style`, `children`)
  - `ItemDaGrade` (props: `className`): ItemDaGrade: item com um rótulo em cima do card. Estica o último filho (o card) até a base da linha, para os cards da linha terem a mesma altura.
- **Funções e constantes:** `LIMITE_DE_DIFERENCA`, `FATOR_DE_VOLTA`, `passaDoLimite`, `useOrientacaoDoCard`
- **Onde ver:** Mascote & Ilustrações › Personagem (Nyx) (`ilustracoes#mascote-personagem`) · Mascote & Ilustrações › Diretrizes de uso (`ilustracoes#mascote-diretrizes`) · Fundamentos › Tipografia (`colors#typography`) · e mais 168 seções (ver `catalogo.json`)

### grade-de-miniaturas

- **Arquivo:** [src/app/components/ui/grade-de-miniaturas.tsx](src/app/components/ui/grade-de-miniaturas.tsx)
- **Quando usar:** Grade de miniaturas (igual nos dois DS): poucas fotos pequenas, quadradas, com o nome e uma linha de detalhe embaixo, para dar uma ideia do que existe (as peças de uma ideia de post num plano de divulgação, os trabalhos de um projeto). Não é a galeria de envio (ImageGrid, com capa e remover) nem uma vitrine (ProductCard).
- **Componentes:**
  - `GradeDeMiniaturas` (props: `itens`, `colunas`, `maximo`, `vazio`, `rotulo`, `comoLink`, `className`)
- **Onde ver:** Exibição de dados › Grade de miniaturas (`data#grade-de-miniaturas`)

### grade-semanal

- **Arquivo:** [src/app/components/ui/grade-semanal.tsx](src/app/components/ui/grade-semanal.tsx)
- **Quando usar:** Grade semanal: em quais períodos de cada dia algo acontece (atendimento, entrega, agenda). Cada linha é um dia; cada período é um botão que liga e desliga (aria-pressed), com o rótulo e o detalhe (horário). Em cima, atalhos para ligar ou desligar um período em todos os dias. Os dias, os períodos e os horários vêm do produto. Sem rolagem horizontal: os períodos dividem a largura;
- **Componentes:**
  - `GradeSemanal` (props: `dias`, `periodos`, `valor`, `onChange`, `rotuloAtalhos`, `disabled`, `className`)
- **Onde ver:** Botões › Grade semanal (`buttons#grade-semanal`) · Botões › Alternador compacto (`buttons#alternador-compacto`)

### gradiente-animado

- **Arquivo:** [src/app/components/ui/gradiente-animado.tsx](src/app/components/ui/gradiente-animado.tsx)
- **Quando usar:** Gradiente animado: Fundo com focos de cor difusos que andam devagar, cada um no seu ritmo, e se misturam como luz e sombra. O padrão é a escala de cinza: seis focos do branco ao cinza médio sobre o cinza bem claro da página (no tema escuro, tons de grafite sobre o fundo escuro).
- **Componentes:**
  - `GradienteAnimado` (props: `cores`, `className`)
- **Onde ver:** Fundos › Gradiente animado (`backgrounds#gradient-anim-bg`)

### graficos

- **Arquivo:** [src/app/components/ui/graficos.tsx](src/app/components/ui/graficos.tsx)
- **Quando usar:** Gráficos de participação e comparação: Rosca: partes de um todo (até 5 partes), com o total ou o número de partes no centro e legenda com a porcentagem. BarrasHorizontais: compara grupos numa medida; cada linha pode ter uma parte (barra simples) ou várias (barra empilhada).
- **Componentes:**
  - `Rosca` (props: `partes`, `centro`, `rotuloCentro`, `rotulo`, `className`): Rosca A rosca do DS é a redesenhada (GraficoDeRosca, em graficos-inteligencia.tsx): anel fino, tons por importância (coresPorImportancia) da maior para a menor parte, "Outros" em cinza e por último, percentual escrito junto de cada parte.
  - `BarrasHorizontais` (props: `linhas`, `maximo`, `legenda`, `rotulo`, `comoLink`, `className`)
  - `LegendaDoMapa` (props: `faixas`, `pontas`, `semValor`, `rotulo`, `className`): Legenda do mapa: em lista, com as faixas fixas (um quadrado da cor e o texto de cada faixa); sem `faixas`, a escala contínua das 5 cores entre duas pontas (`pontas`, padrão "Menos" e "Mais"), a mesma do mapa sem faixas.
  - `MapaCoropletico` (props: `viewBox`, `regioes`, `valores`, `rotulo`, `rotuloDoValor`, `escolhida`, `onEscolher`, `marcadores`, `nomesCurtos`, `legenda`, `faixas`, `mostrarLegenda`, `etiquetas`, `semDado`, `zoom`, `dicas`, `rotulosDoZoom`, `cartao`, `cantoDoCartao`, `previa`, `onPrevia`, `teclado`, `nomesNoZoom`, `escalaDosNomes`, `focar`, `travado`, `onDestravar`, `avisoDaTrava`, `className`)
- **Funções e constantes:** `faixaDoMapa`, `corDoMapa`
- **Onde ver:** Exibição de dados › Rosca, barras e mapa (`data#grafico-participacao`) · Exibição de dados › Barras horizontais com link (`data#barras-horizontais-com-link`) · Exibição de dados › Mapa com faixas e números (`data#mapa-com-faixas`) · e mais 1 seções (ver `catalogo.json`)

### graficos-catalogo

- **Arquivo:** [src/app/components/ui/graficos-catalogo.tsx](src/app/components/ui/graficos-catalogo.tsx)
- **Quando usar:** Catálogo completo de gráficos: os modelos do catálogo de referência que não estão entre os recomendados. Mesmas regras de graficos-inteligencia.tsx: componentes de apresentação (dados por props), só os tokens de gráfico (--chart-1 a --chart-N, --chart-neutral, --chart-grid, --chart-seq-*;
- **Componentes:**
  - `BarrasAgrupadas` (props: `grupos`, `series`, `maximo`, `rotulo`, `formatar`, `className`): Barras agrupadas, deitadas: em cada grupo, uma barra por série com o valor escrito no fim. O nome de cada série aparece em cima das barras do primeiro grupo (e na legenda).
  - `BarrasEmpilhadas` (props: `categorias`, `linhas`, `rotulo`, `formatar`, `className`): Barras empilhadas com o total escrito no fim. As partes não levam texto: embaixo de cada barra, uma linha com o valor de cada parte, na mesma ordem e com um ponto na cor dela.
  - `Pirulito` (props: `itens`, `destaques`, `ordenar`, `referencia`, `maximo`, `rotulo`, `formatar`, `className`): Pirulito: haste fina e um ponto no valor, escrito ao lado. Mais leve que barras quando há muitos itens.
  - `AreaEmpilhada` (props: `series`, `rotulosX`, `altura`, `rotulo`, `formatar`, `rotulos`, `className`): Área empilhada: o topo é o total; cada camada é a parte de uma série. Nome e último valor no fim de cada camada.
  - `Streamgraph` (props: `series`, `rotulosX`, `altura`, `rotulo`, `formatar`, `className`): Streamgraph: camadas empilhadas em torno de um eixo central, em curvas suaves. Mostra o volume e a mistura mudando no tempo; não serve para ler valores exatos (estão no fim de cada camada e na tabela).
  - `LinhaDoTempo` (props: `eventos`, `inicio`, `fim`, `marcas`, `rotulo`, `className`): Linha do tempo com espaçamento proporcional: cada evento é um ponto no eixo, com data e nome em faixas abaixo (as faixas se multiplicam quando os nomes não cabem lado a lado). Diferente do componente Timeline (lista de etapas).
  - `CalendarioDeCalor` (props: `dias`, `rotulo`, `formatar`, `className`, `rotulosDias`, `rotulosMeses`, `formatarData`): Calendário de calor: uma coluna por semana, uma linha por dia da semana, cor pela escala sequencial. O dia de maior valor fica contornado e escrito abaixo; o valor de cada dia aparece ao passar o cursor e na tabela.
  - `GraficoDeVelas` (props: `velas`, `altura`, `rotulo`, `formatar`, `rotulos`, `className`): Velas: em cada período, o traço vai da mínima à máxima e o corpo da abertura ao fechamento. Corpo cheio quando fechou acima da abertura, vazado quando fechou abaixo (a forma diz a direção, não só a cor).
  - `Pizza` (props: `partes`, `rotulo`, `formatarQuantidade`, `localidade`, `tamanho`, `className`): Pizza: mesmas regras da rosca (partes do maior para o menor, "Outros" em grafite no fim, percentual junto de cada fatia).
  - `Waffle` (props: `partes`, `rotulo`, `localidade`, `formatarQuantidade`, `nota`, `className`): Waffle: 100 quadrados, cada um é 1% do total; as partes se preenchem em ordem, da maior para a menor.
  - `Piramide` (props: `faixas`, `esquerda`, `direita`, `maximo`, `rotulo`, `formatar`, `className`): Pirâmide: dois grupos de costas um para o outro, faixa a faixa, com o valor escrito na ponta de cada barra.
  - `Dispersao` (props: `pontos`, `eixoX`, `eixoY`, `tendencia`, `altura`, `rotulo`, `rotulos`, `className`): Dispersão: um ponto por item em dois eixos. Os destaques ficam na cor primária e com o nome escrito.
  - `MatrizDeCorrelacao` (props: `variaveis`, `valores`, `destaque`, `localidade`, `rotulo`, `rotulos`, `className`): Matriz de correlação (metade de baixo, numa tabela de verdade): a cor mostra a força da relação, pela escala sequencial, e as listras mostram a direção (com listras: quando uma sobe, a outra desce).
  - `Radar` (props: `eixos`, `series`, `maximo`, `niveis`, `rotulo`, `formatar`, `className`): Radar: cada eixo é uma medida na mesma escala. A série em destaque é preenchida e tem os valores escritos junto do nome de cada eixo, fora da área; as outras são só contorno (tracejado), para não depender só da cor.
  - `CoordenadasParalelas` (props: `eixos`, `itens`, `altura`, `rotulo`, `className`): Coordenadas paralelas: compara itens em várias medidas de escalas diferentes; cada eixo mostra o próprio mínimo e máximo.
  - `Sankey` (props: `nos`, `ligacoes`, `altura`, `rotulo`, `formatar`, `className`): Sankey: fluxos entre etapas; a espessura de cada faixa é a quantidade. O nome e o valor de cada nó ficam escritos ao lado dele; a faixa em destaque fica no tom 1 e as outras no cinza de contexto (tom 6).
  - `RedeDeConexoes` (props: `nos`, `ligacoes`, `rotulo`, `formatar`, `className`): Rede de conexões em círculo: cada nó num ponto do círculo, ligações curvas por dentro, com espessura pela força. As ligações do nó em destaque ficam na cor primária; passar o cursor num nó realça as ligações dele.
  - `Histograma` (props: `valores`, `faixas`, `destaque`, `referencia`, `eixoX`, `altura`, `rotulo`, `formatar`, `className`): Histograma: quantos valores caem em cada faixa. A contagem fica escrita em cima de cada barra quando cabe.
  - `BoxPlot` (props: `grupos`, `eixo`, `rotulo`, `formatar`, `rotulos`, `className`): Box plot: a caixa vai do 1º ao 3º quartil (a metade do meio), o traço é a mediana, os bigodes vão até 1,5 × a caixa e os pontos vazados são valores fora do padrão. A mediana fica escrita ao lado de cada grupo.
  - `Violino` (props: `grupos`, `eixo`, `rotulo`, `formatar`, `rotulos`, `className`): Violino: o contorno mostra onde os valores se concentram em cada grupo (densidade estimada, espelhada). Dentro, a barra escura é a metade do meio e o ponto é a mediana, escrita ao lado do nome.
  - `Densidade` (props: `series`, `eixoX`, `altura`, `rotulo`, `rotulos`, `className`): Curvas de densidade: a forma de cada distribuição, suavizada, para comparar onde cada grupo se concentra. O nome de cada série fica escrito no pico da curva; o eixo vertical não tem unidade (só a forma importa).
  - `MapaDePontos` (props: `regioes`, `colunas`, `linhas`, `pontos`, `tipos`, `altura`, `nomesDasRegioes`, `rotulo`, `rotulos`, `className`): Mapa de pontos esquemático: cada ponto é um lugar (loja, unidade…) na posição aproximada que o produto informar. Os tipos mudam a forma e o tom; os destaques têm o nome escrito. Não é mapa em escala e não usa dados geográficos.
  - `MapaDeBolhas` (props: `regioes`, `colunas`, `linhas`, `bolhas`, `rotuloTamanho`, `formatar`, `altura`, `nomesDasRegioes`, `rotulo`, `rotulos`, `className`): Mapa de bolhas esquemático: uma bolha por lugar, com a área proporcional ao valor. Nome e valor ficam escritos embaixo da bolha, fora dela. Não é mapa em escala e não usa dados geográficos.
- **Funções e constantes:** `CORES_SERIES`, `quebrarTexto`, `resumoDaDistribuicao`
- **Onde ver:** Gráficos › (`graficos#graficos-catalogo-comparacao`) · Gráficos › (`graficos#graficos-catalogo-tempo`) · Gráficos › (`graficos#graficos-catalogo-composicao`) · e mais 4 seções (ver `catalogo.json`)

### graficos-inteligencia

- **Arquivo:** [src/app/components/ui/graficos-inteligencia.tsx](src/app/components/ui/graficos-inteligencia.tsx)
- **Quando usar:** No servidor (renderização no servidor) não existe layout: useEffect lá, useLayoutEffect no navegador.
- **Componentes:**
  - `DegradeDaArea` (props: `id`, `cor`, `topo`, `base`, `espelhado`)
  - `PontoDaCor` (props: `cor`, `className`): Ponto na cor da marca, antes de um valor escrito fora dela (liga o número à parte).
  - `TabelaDeDados` (props: `dados`, `legenda`, `className`): Tabela de dados (alternativa acessível ao gráfico e detalhamento para quem quer conferir).
  - `DescobertaVisual` (props: `tema`, `conclusao`, `contexto`, `children`, `porQueImporta`, `acao`, `dados`, `selo`, `controles`, `numerar`, `rotulos`, `className`): Card de descoberta: conclusão, gráfico, por que importa, próximo passo e dados (recolhidos).
  - `CardDeInsight` (props: `tema`, `destaque`, `titulo`, `contexto`, `base`, `periodo`, `indicadores`, `barras`, `notaDasBarras`, `interpretacao`, `proximoPasso`, `href`, `onClick`, `rotulos`, `className`)
  - `EtiquetaDeNatureza` (props: `natureza`, `rotulo`, `className`): Etiqueta da natureza (sempre ícone + texto).
  - `BlocoDoInsight` (props: `natureza`, `titulo`, `rotulo`, `aviso`, `contorno`, `children`, `className`): Bloco do insight aberto (camada 2): etiqueta da natureza, título e conteúdo. Fato = números calculados pelo sistema; hipótese = leitura que precisa ser conferida (a IA nunca afirma causa); recomendação = o que fazer com isso.
  - `LegendaDoGrafico` (props: `itens`, `className`): Legenda compacta (sempre junto de rótulos diretos, nunca sozinha)
  - `GraficoDeRosca` (props: `partes`, `centro`, `rotulo`, `formatarQuantidade`, `localidade`, `tamanho`, `className`): Rosca de participação, no traço fino do DS: as partes nos tons por importância (da maior para a menor; a maior no tom 1), "Outros" em cinza de contexto no fim, percentuais escritos junto de cada parte e lista com nome, quantidade e …
  - `BarrasOrdenadas` (props: `itens`, `destaques`, `destaque`, `ordenar`, `posicao`, `cores`, `rotulo`, `formatar`, `comoLink`, `className`): Barras horizontais ordenadas, com o nome em cima e o valor escrito no fim de cada barra. Com `href` ou `onClick` nos itens, o gráfico vira uma lista ordenada (<ol>) em que cada linha inteira é um link ou um botão: o nome do link é o …
  - `LegendaSequencial` (props: `menos`, `mais`)
  - `MapaDeCalorPorRegiao` (props: `regioes`, `colunas`, `linhas`, `destaque`, `rotulo`, `formatar`, `rotulos`, `className`): Mapa de calor esquemático: cada região é um bloco numa grade, na posição aproximada (não é mapa em escala). As posições vêm por props; nada de dados geográficos é buscado. O nome fica escrito acima de cada bloco, fora da cor;
  - `GraficoDeHalteres` (props: `itens`, `series`, `maximo`, `rotulo`, `formatar`, `formatarDiferenca`, `className`): Halteres: para cada item, um ponto para cada medida ligados por uma linha; os valores ficam escritos nos pontos.
  - `GraficoDeLinhas` (props: `series`, `rotulosX`, `area`, `altura`, `zero`, `rotulo`, `formatar`, `className`): Linhas finas com o nome e o último valor escritos no fim de cada linha; passe o cursor para ler cada ponto. Cores: com uma série em `destaque`, ela fica no tom 1 e as outras no contexto (do tom 6 em diante);
  - `GraficoDeInclinacao` (props: `itens`, `periodos`, `destaques`, `altura`, `rotulo`, `formatar`, `className`): Duas colunas (antes e agora) ligadas por linhas: o destaque no tom 1 (um 2º no tom 2), o restante no cinza de contexto.
  - `Mosaico` (props: `itens`, `altura`, `rotulo`, `localidade`, `className`): Mosaico (treemap): a área de cada bloco é a fatia do total. Tons por importância, do maior bloco (tom 1) ao menor; "Outros" em cinza de contexto.
  - `BarrasEmpilhadas100` (props: `categorias`, `linhas`, `minimoParaRotulo`, `rotulo`, `localidade`, `className`): Barras 100%: cada linha soma 100%; o percentual de cada parte fica escrito logo acima dela. Categorias em ordem de importância.
  - `GraficoDeBolhas` (props: `itens`, `eixoX`, `eixoY`, `rotuloTamanho`, `formatarTamanho`, `altura`, `rotulo`, `className`): Bolhas: posição em dois eixos e tamanho como terceira medida. O destaque no tom 1; o restante no cinza de contexto.
  - `MapaDeCalorMatricial` (props: `linhas`, `colunas`, `valores`, `rotuloLinhas`, `destaque`, `rotulo`, `formatar`, `rotulos`, `className`): Matriz com a cor de cada célula pela escala sequencial. É uma tabela de verdade: as células não mostram o número (ele fica para leitores de tela, na dica ao passar o cursor e em Ver dados);
  - `GraficoDeRanking` (props: `series`, `periodos`, `rotulo`, `formatarPosicao`): Bump chart: como a posição de cada item muda ao longo dos períodos. O destaque no tom 1 (um 2º no tom 2), o restante no cinza de contexto.
  - `Funil` (props: `etapas`, `destacarMaiorPerda`, `rotulo`, `formatar`, `localidade`, `rotulos`, `className`): Funil: etapas da jornada com o valor escrito e, entre elas, quanto seguiu para a próxima. A maior perda fica marcada: a etapa logo depois dela é o ponto de atenção (tom 1) e as outras ficam no cinza de contexto. Sem a marca, todas no tom 1.
- **Funções e constantes:** `CORES_GRAFICO`, `COR_NEUTRA`, `corDoTom`, `coresPorImportancia`, `coresDasSeries`, `coresDeFoco`, `coresDeContexto`, `COR_GRADE`, `TRACO_DA_GRADE`, `LINHA_DA_AREA`, `useIdDoSvg`, `curvaMonotona`, `ESCALA_SEQUENCIAL`, `formatarNumero`, `formatarPercentual`, `soma`, `useLargura`, `marcasDoEixo`, `afastar`, `larguraTexto`, `fmtPadrao`, `arco`, `faixa`, `TOM_NEUTRO`, `TONS_DA_ESCALA`, `TOTAL_DE_TONS`
- **Onde ver:** Gráficos › Card de insight (`graficos#graficos-insight`) · Gráficos › Design de inteligência (`graficos#graficos-inteligencia`) · Gráficos › Escala em ordem e funil (`graficos#barras-destaque-e-funil`) · e mais 15 seções (ver `catalogo.json`)

### graficos-paleta

- **Arquivo:** [src/app/components/ui/graficos-paleta.ts](src/app/components/ui/graficos-paleta.ts)
- **Quando usar:** Paleta dos gráficos deste design system (FindLook): quantos tons existem e como os componentes os escolhem. É o único arquivo de gráficos que muda entre os design systems: graficos-inteligencia.tsx e graficos-catalogo.tsx são iguais nos dois e leem daqui. As cores ficam no theme.css (--chart-1 a --chart-7, --chart-neutral, --chart-seq-*).
- **Funções e constantes:** `TOTAL_DE_TONS`, `TOM_NEUTRO`, `tonsPorImportancia`, `tomDosOutros`, `tonsDeContexto`, `TONS_DA_ESCALA`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### grupo-de-opcoes

- **Arquivo:** [src/app/components/ui/grupo-de-opcoes.tsx](src/app/components/ui/grupo-de-opcoes.tsx)
- **Quando usar:** GrupoDeOpcoes: um conjunto de escolhas com um nome só (Tipo de estabelecimento, Categorias, Público). É um <fieldset> com <legend> visível (16 px, negrito), uma ajuda opcional embaixo e as opções. `disposicao`: "lista" (uma por linha: rádios, LinhaDeInterruptor, CartaoDeEscolha) ou "chips" (ChipFiltravel lado a lado, quebrando de linha). Com erro, a mensagem aparece embaixo das opções e o grupo fica ligado a ela.
- **Componentes:**
  - `GrupoDeOpcoes` (props: `titulo`, `ajuda`, `erro`, `disposicao`, `separado`, `className`, `children`)
  - `LinhaDeInterruptor` (props: `rotulo`, `ajuda`, `className`, `disabled`, `id`)
- **Onde ver:** Campos e formulários › Grupo de opções e interruptor (`campos#grupo-de-opcoes`)

### heading

- **Arquivo:** [src/app/components/ui/heading.tsx](src/app/components/ui/heading.tsx)
- **Quando usar:** Heading com destaque: Padrão de título de hero: Plus Jakarta Sans 700, tracking apertado, entrelinha 1,1 e a expressão-chave no tom forte do lenço (--primary-destaque, pink-500 #FC0256: só texto grande, 3,98:1 sobre branco).
- **Componentes:**
  - `Heading` (props: `level`, `size`, `tone`, `className`, `children`)
  - `Destaque` (props: `children`, `className`): Só o destaque, para usar dentro de um título já existente (texto grande: 24 px, ou negrito de 18,66 px ou mais).
- **Funções e constantes:** `withHighlight`
- **Onde ver:** Fundamentos › Tipografia (`colors#typography`) · Header global › Cabeçalho do site e menu do celular (`header-global#site-cabecalho`) · Hero › Hero (`hero#hero`) · e mais 13 seções (ver `catalogo.json`)

### hero-com-aba

- **Arquivo:** [src/app/components/ui/hero-com-aba.tsx](src/app/components/ui/hero-com-aba.tsx)
- **Quando usar:** No servidor não existe layout: useEffect lá, useLayoutEffect no navegador (a medida entra antes da pintura).
- **Componentes:**
  - `AbaSaibaMais` (props: `rotulo`, `alvo`, `raiz`, `deslocamento`, `href`, `onClick`, `className`): A aba como link (a do painel: computador, ou celular sem sobePorCima): rolagem suave até a seção, que recebe o foco.
  - `HeroComAba` (props: `rotulo`, `alvo`, `corDaAba`, `fundo`, `telaCheia`, `espiada`, `tela`, `raiz`, `deslocamento`, `topo`, `sobePorCima`, `classNamePainel`, `className`, `style`, `children`)
- **Onde ver:** Hero › Hero (`hero#hero`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) · Navegação de landing page › Classes de CSS puro (`navegacao-landing#nav-classes`)

### hover-card

- **Arquivo:** [src/app/components/ui/hover-card.tsx](src/app/components/ui/hover-card.tsx)
- **Quando usar:** Card de prévia que abre ao passar o mouse num link.
- **Componentes:**
  - `HoverCard`
  - `HoverCardTrigger`
  - `HoverCardContent` (props: `className`, `align`, `sideOffset`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### icone-ilustrado

- **Arquivo:** [src/app/components/ui/icone-ilustrado.tsx](src/app/components/ui/icone-ilustrado.tsx)
- **Quando usar:** IconeIlustrado (um ícone em tamanho de ilustração): um ícone da família do DS (o traço da Lucide) grande, na cor de texto da marca, sobre uma mancha suave na cor de destaque clara, com um selo opcional no canto (um check, por exemplo) e três traços de brilho opcionais. Dá rosto a uma janela ou a um bloco de detalhes (um pedido entregue, um cadastro aprovado) sem desenhar uma ilustração à mão.
- **Componentes:**
  - `IconeIlustrado` (props: `icone`, `selo`, `brilhos`, `tamanho`, `className`)
- **Onde ver:** Ícones › Ícone ilustrado (`icons#icone-ilustrado`) · Janelas e folhas (`sobreposicoes`, fora das seções)

### icones-complementares

- **Arquivo:** [src/app/components/ui/icones-complementares.tsx](src/app/components/ui/icones-complementares.tsx)
- **Quando usar:** Sinais simples desenhados no DS no traço da Lucide, como o ponto de exclamação sozinho (ExclamationMark).
- **Funções e constantes:** `ExclamationMark`, `nomesIconesComplementares`
- **Onde ver:** Etapas (Stepper) › Uso (`stepper#stepper-usage`) · Etapas (Stepper) › Visão geral (`stepper#stepper-demo`) · Etapas (Stepper) › Modelos (`stepper#stepper-modelos`) · e mais 1 seções (ver `catalogo.json`)

### icones-preservados

- **Arquivo:** [src/app/components/ui/icones-preservados.tsx](src/app/components/ui/icones-preservados.tsx)
- **Quando usar:** Ícones de marcas guardados como arquivo (por exemplo redes sociais).
- **Funções e constantes:** `Chrome`, `Codepen`, `Codesandbox`, `Dribbble`, `Facebook`, `Figma`, `Framer`, `Github`, `Gitlab`, `Instagram`, `Linkedin`, `Pocket`, `RailSymbol`, `Slack`, `Trello`, `Twitch`, `Twitter`, `Youtube`, `nomesIconesPreservados`
- **Onde ver:** Integração (`integration`, fora das seções)

### ilustracao-estrela

- **Arquivo:** [src/app/components/ui/ilustracao-estrela.tsx](src/app/components/ui/ilustracao-estrela.tsx)
- **Quando usar:** Estrela arredondada em volume: borda rosa clara, face vermelha com brilho e uma estrela branca no centro. As pontas arredondadas vêm do traço com junção redonda.
- **Componentes:**
  - `IlustracaoEstrela` (props: `tamanho`, `animar`, `rotulo`, `frase`, `src`, `alt`, `className`): Ilustração da estrela: uma estrela arredondada em volume, nas cores da marca, sobre um pedestal, com brilhos ao lado. Para o topo de páginas de reconhecimento e conquista. Flutua devagar (sem animação com "menos movimento").
  - `IconeEstrela` (props: `tamanho`, `className`): A mesma estrela, pequena e sem pedestal, para acompanhar o nome do reconhecimento em linhas e faixas. Decorativa.
- **Onde ver:** Cabeçalho interno › Cabeçalho com ilustração (`cabecalho-interno#cabecalho-com-ilustracao`) · Cabeçalho interno › A ilustração (`cabecalho-interno#cabecalho-com-ilustracao-ilustracao`) · Cabeçalho interno › Propriedades (`cabecalho-interno#cabecalho-com-ilustracao-props`) · e mais 3 seções (ver `catalogo.json`)

### input

- **Arquivo:** [src/app/components/ui/input.tsx](src/app/components/ui/input.tsx)
- **Quando usar:** Input (campo de digitar). Repassa a ref (forwardRef), como o Button: funciona dentro de um Radix com asChild (PopoverTrigger, FormControl) e com react-hook-form.
- **Componentes:**
  - `Input` (props: `className`, `type`, `prefixo`, `sufixo`)
- **Funções e constantes:** `estadosDoCampo`
- **Onde ver:** Botões › Controles de formulário (`buttons#inputs`) · Catálogo de componentes › Todos os componentes (`catalogo#catalogo-lista`) · Botões › Alternador compacto (`buttons#alternador-compacto`) · e mais 5 seções (ver `catalogo.json`)

### input-otp

- **Arquivo:** [src/app/components/ui/input-otp.tsx](src/app/components/ui/input-otp.tsx)
- **Quando usar:** Campo de código de verificação, uma caixa por dígito.
- **Componentes:**
  - `InputOTP` (props: `className`, `containerClassName`)
  - `InputOTPGroup` (props: `className`)
  - `InputOTPSlot` (props: `index`, `className`)
  - `InputOTPSeparator`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### item-marcavel

- **Arquivo:** [src/app/components/ui/item-marcavel.tsx](src/app/components/ui/item-marcavel.tsx)
- **Quando usar:** Item marcável (igual nos dois DS): uma etapa de checklist que a própria pessoa marca como feita. Por exemplo, as etapas de um plano de divulgação. O ItemDeChecklist do painel é outra coisa: um link que leva a uma tela, com o estado calculado pelo sistema (em dia ou precisa de atenção). - ListaMarcavel: a lista (<ol>), com 8 px entre os itens.
- **Componentes:**
  - `ListaMarcavel` (props: `className`)
  - `ItemMarcavel` (props: `titulo`, `marcado`, `onMarcadoChange`, `etiqueta`, `descricao`, `indicador`, `prefixoParaLeitores`, `desabilitado`, `id`, `className`)
- **Onde ver:** Campos e formulários › Item marcável (`campos#item-marcavel`)

### label

- **Arquivo:** [src/app/components/ui/label.tsx](src/app/components/ui/label.tsx)
- **Quando usar:** Label. `obrigatorio` põe o asterisco logo depois do texto, na mesma linha e quebrando junto com ele: o Label é flex (para a caixa de marcar ao lado do texto), e um asterisco solto virava outro item e ia para a ponta direita num rótulo longo. O asterisco fica preso à última palavra (espaço que não quebra), nunca sozinho na linha de baixo. É só visual (aria-hidden); o campo leva required ou aria-required.
- **Componentes:**
  - `Label` (props: `className`, `obrigatorio`, `children`)
- **Onde ver:** Campos e formulários › Prefixo, sufixo e desabilitado (`campos#campo-com-prefixo`) · Padrões do produto › Cadastro do lojista (`produto#produto-cadastro`) · Cards › Mesma altura ou um por linha (`cards#card-mesma-altura`) · e mais 3 seções (ver `catalogo.json`)

### ligar-carrossel-de-depoimentos

- **Arquivo:** [src/app/components/ui/ligar-carrossel-de-depoimentos.ts](src/app/components/ui/ligar-carrossel-de-depoimentos.ts)
- **Quando usar:** ligarCarrosselDeDepoimentos: liga as setas do carrossel de depoimentos (classes .ds-carrossel-depoimentos do theme.css). Para páginas de HTML puro; o componente CarrosselDeDepoimentos (React) usa a mesma função. Cada seta anda um card (rolagem suave; na hora com "menos movimento") e fica desabilitada no começo ou no fim. Recebe a raiz onde procurar (padrão: o documento) ou o próprio carrossel;
- **Funções e constantes:** `ligarCarrosselDeDepoimentos`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### ligar-luz-do-cursor

- **Arquivo:** [src/app/components/ui/ligar-luz-do-cursor.ts](src/app/components/ui/ligar-luz-do-cursor.ts)
- **Quando usar:** ligarLuzDoCursor (a luz que segue o cursor, em páginas de HTML puro): O pequeno script da luz que segue o cursor (30/11/2026, card com luz). O desenho fica todo no CSS (theme.css, bloco "@ds-css-puro:card-com-luz": classes .ds-com-luz e .ds-luz-cursor); este arquivo só conta ao card onde o mouse está, pelas variáveis --ds-luz-x e --ds-luz-y.
- **Funções e constantes:** `podeSeguirOCursor`, `moverLuzDoCursor`, `aoMoverOCursor`, `ligarLuzDoCursor`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### linha-com-interruptor

- **Arquivo:** [src/app/components/ui/linha-com-interruptor.tsx](src/app/components/ui/linha-com-interruptor.tsx)
- **Quando usar:** Linha com interruptor: um ajuste que liga e desliga, com título, descrição e ícone opcional. É a linha das configurações (template Configurações): várias linhas seguidas, separadas por divide-y, dentro de um CardComCabecalho. A descrição pode mudar com o estado ("Ligado, …" / "Desligado, …"). Conteúdo extra (por exemplo, os campos que o ajuste libera) entra em `children` e aparece só com o interruptor ligado.
- **Componentes:**
  - `LinhaComInterruptor` (props: `titulo`, `descricao`, `icone`, `checked`, `onCheckedChange`, `disabled`, `children`, `className`, `id`)
- **Onde ver:** Botões › Linha com interruptor (`buttons#linha-interruptor`) · Botões › Alternador compacto (`buttons#alternador-compacto`)

### linha-de-lista

- **Arquivo:** [src/app/components/ui/linha-de-lista.tsx](src/app/components/ui/linha-de-lista.tsx)
- **Quando usar:** O contorno de foco só aparece para quem usa o teclado (regra "Foco só no teclado" do theme.css).
- **Componentes:**
  - `LinhaDeLista` (props: `as`, `inicio`, `titulo`, `descricao`, `linhasDaDescricao`, `fim`, `quebraAcoes`, `alinharAcoesAbaixo`, `alinhar`, `interativa`, `selecionada`, `className`, `children`)
- **Onde ver:** Cards › Borda, sombra e raio (`cards#card-layout`) · Exibição de dados › Linhas com tags e ações (`data#linhas-colunas`)

### link-de-rede-social

- **Arquivo:** [src/app/components/ui/link-de-rede-social.tsx](src/app/components/ui/link-de-rede-social.tsx)
- **Quando usar:** LinkDeRedeSocial e GrupoDeRedesSociais (links de redes sociais): A pílula branca de "Me siga nas redes sociais" de sites e landing pages: o ícone da rede na cor oficial da marca, o texto em --foreground e a sombra suave (--shadow-suave). É um link: abre o perfil da rede.
- **Componentes:**
  - `IconeDeRedeSocial` (props: `rede`, `className`): O ícone da marca (aria-hidden), na cor oficial quando dentro de .ds-link-rede-social--<rede>.
  - `LinkDeRedeSocial` (props: `rede`, `href`, `children`, `tamanho`, `novaAba`, `className`, `target`, `rel`)
  - `GrupoDeRedesSociais` (props: `alinhamento`, `className`, `children`): Lista dos links: cada LinkDeRedeSocial vira um item; centralizados e quebrando em linhas, 12 px entre eles.
- **Funções e constantes:** `redesSociais`, `nomeDaRede`, `svgDaRedeSocial`, `htmlDoLinkDeRedeSocial`
- **Onde ver:** Moldura do site › Links de redes sociais (`site#site-redes-sociais`)

### link-saiba-mais

- **Arquivo:** [src/app/components/ui/link-saiba-mais.tsx](src/app/components/ui/link-saiba-mais.tsx)
- **Quando usar:** LinkSaibaMais (alça "Saiba mais" do hero): mesma API do LinkSaibaMais do design system Dani Moscatelli. O link que convida a rolar até a próxima seção, centralizado na base do hero: texto e a seta num círculo de 32 px com borda, que desce 4 px e volta devagar. Com `direcao="direita"`, vira um link de continuação no fim de um bloco ("Saiba mais →"). Sem borda nem fundo; 44 px de altura de toque.
- **Componentes:**
  - `LinkSaibaMais` (props: `children`, `direcao`, `sobreEscuro`, `comoLink`, `className`)
- **Onde ver:** Moldura do site › Vantagens e prova social (`site#site-hero`)

### links

- **Arquivo:** [src/app/components/ui/links.tsx](src/app/components/ui/links.tsx)
- **Quando usar:** O contorno de foco só aparece para quem usa o teclado (regra "Foco só no teclado" do theme.css).
- **Componentes:**
  - `LinkDeTexto` (props: `href`, `comoLink`, `externo`, `forte`, `className`, `children`)
  - `LinkDeVoltar` (props: `href`, `comoLink`, `className`, `children`)
  - `LinkPularConteudo` (props: `href`, `children`, `className`)
- **Onde ver:** Moldura do site › Links de texto (`site#site-links`) · Moldura do site › Moldura das telas de conta (`site#site-conta`) · Templates › Entrar e criar conta (`templates#template-auth`)

### lista-de-etapas

- **Arquivo:** [src/app/components/ui/lista-de-etapas.tsx](src/app/components/ui/lista-de-etapas.tsx)
- **Quando usar:** Lista de etapas: como um processo acontece, passo a passo, para explicar regras e prazos dentro de um card. Lista ordenada (o leitor de tela anuncia a ordem), cada etapa com ícone em base rosa, título, quando acontece (prazo) e a descrição inteira, sem cortar. Uma linha fina liga os ícones. Diferente do ItemDeAtividade (feed do que já aconteceu, com a descrição cortada em uma linha).
- **Componentes:**
  - `ListaDeEtapas` (props: `etapas`, `className`)
- **Onde ver:** Botões › Lista de etapas (`buttons#lista-de-etapas`) · Botões › Alternador compacto (`buttons#alternador-compacto`)

### lista-de-passos

- **Arquivo:** [src/app/components/ui/lista-de-passos.tsx](src/app/components/ui/lista-de-passos.tsx)
- **Quando usar:** Lista de passos (igual nos dois DS): instruções numeradas de cima para baixo, com qualquer conteúdo em cada passo (texto, botões, um código, um controle segmentado). Por exemplo, os passos para configurar um serviço.
- **Componentes:**
  - `NumeroDoPasso` (props: `n`, `tamanho`, `feito`, `className`): Círculo numerado de destaque. É decorativo (aria-hidden): diga o número em texto perto dele, se ele importar.
  - `PassoDaLista` (props: `titulo`, `children`, `numero`, `feito`, `nivel`, `rotuloDoPasso`, `textoFeito`, `className`)
  - `ListaDePassos` (props: `inicio`, `className`, `children`)
- **Onde ver:** Linha do tempo › Lista de passos (`timeline#lista-de-passos`) · Cabeçalho interno › Como ele se ajusta à largura (`cabecalho-interno#cabecalho-com-ilustracao-ajuste`) · Cabeçalho interno › Cabeçalho interno (`cabecalho-interno#cabecalho-interno`)

### lista-de-progresso

- **Arquivo:** [src/app/components/ui/lista-de-progresso.tsx](src/app/components/ui/lista-de-progresso.tsx)
- **Quando usar:** Lista de progresso: vários itens comparados lado a lado, cada um com ícone, nome, uma etiqueta curta (peso, meta…), uma barra e o valor. Para mostrar "onde estou melhor e onde focar" sem tabela. Sem valor, a barra fica vazia e o texto explica (ex.: "Sem dados"). Em telas estreitas, a barra desce para baixo do nome. As barras crescem ao aparecer (sem animação com "menos movimento").
- **Componentes:**
  - `ListaDeProgresso` (props: `itens`, `onSelecionar`, `desabilitada`, `className`)
- **Onde ver:** Padrões do produto › Abertura de página de desempenho (`produto#produto-abertura-desempenho`)

### lista-de-vantagens

- **Arquivo:** [src/app/components/ui/lista-de-vantagens.tsx](src/app/components/ui/lista-de-vantagens.tsx)
- **Quando usar:** Lista de vantagens: as frases curtas do hero ("Lojas e marcas", "Suas peças encontradas por quem procura na região"), cada uma com o check numa base redonda rosa (--primary-muted com o ícone em --primary-text). Uma lista de verdade (<ul>), com o check escondido dos leitores de tela. Texto em --foreground, seminegrito; quebra embaixo do próprio texto, nunca embaixo do check.
- **Componentes:**
  - `ListaDeVantagens` (props: `itens`, `surgir`, `tamanho`, `className`)
- **Onde ver:** Moldura do site › Moldura das telas de conta (`site#site-conta`) · Moldura do site › Vantagens e prova social (`site#site-hero`) · Templates › Entrar e criar conta (`templates#template-auth`)

### logo

- **Arquivo:** [src/app/components/ui/logo.tsx](src/app/components/ui/logo.tsx)
- **Quando usar:** Logo da FindLook: mesma API do Logo do design system Dani Moscatelli. É o desenho oficial (os mesmos traços dos arquivos de src/imports/svg/, conferidos caminho a caminho) em SVG dentro do código: chega ao produto pela sincronização, sem arquivo nem <img> com caminho próprio.
- **Componentes:**
  - `Logo` (props: `variante`, `superficie`, `rotulo`, `corDoSimbolo`, `href`, `comoLink`, `className`)
- **Onde ver:** Moldura do site › Logo (`site#site-logo`) · Header global › Cabeçalho do site e menu do celular (`header-global#site-cabecalho`) · Demonstrações animadas › Miniatura do painel (`demonstracoes#miniatura-do-painel`) · e mais 1 seções (ver `catalogo.json`)

### lucide-catalogo

- **Arquivo:** [src/app/components/ui/lucide-catalogo.ts](src/app/components/ui/lucide-catalogo.ts)
- **Quando usar:** Catálogo da biblioteca Lucide (lucide-react 1.70.0): 2029 ícones nas categorias oficiais da Lucide (lucide.dev). Cada ícone aparece na sua primeira categoria. Gerado a partir de lucide.dev/api/categories.
- **Funções e constantes:** `versaoLucide`, `categoriasLucide`
- **Onde ver:** Ícones › Biblioteca (`icons#icon-library`)

### luz-do-cursor

- **Arquivo:** [src/app/components/ui/luz-do-cursor.tsx](src/app/components/ui/luz-do-cursor.tsx)
- **Quando usar:** LuzDoCursor (a luz suave que segue o cursor dentro de um card): Padrão dos dois DS, no claro e no escuro: no hover, um brilho suave na cor da marca acompanha o mouse por dentro do card e o contorno acende de leve. Tema claro: --primary a 8% sobre o card branco; tema escuro: --primary a 22%. Contorno: --primary-text a 35%. É a mesma luz do CardDeFrente, para qualquer outro card usar.
- **Componentes:**
  - `LuzDoCursor` (props: `className`)
- **Funções e constantes:** `useLuzDoCursor`
- **Onde ver:** Moldura do site › Card com luz (`site#site-card-com-luz`)

### luzes-difusas

- **Arquivo:** [src/app/components/ui/luzes-difusas.tsx](src/app/components/ui/luzes-difusas.tsx)
- **Quando usar:** Luzes difusas (tema escuro): Áreas de luz desfocadas, nas cores da marca, que ficam atrás de uma seção escura e dão ao vidro do painel (GlassCard finish="painel") o que mostrar através dele. Movem-se devagar e param com "menos movimento". Ficam atrás do conteúdo (-z-10): a seção precisa de `relative isolate`.
- **Componentes:**
  - `LuzesDifusas` (props: `variante`, `dissolver`, `className`)
- **Onde ver:** Cards › Vidro no tema escuro (`cards#card-glass-escuro`)

### mais-acoes

- **Arquivo:** [src/app/components/ui/mais-acoes.tsx](src/app/components/ui/mais-acoes.tsx)
- **Quando usar:** Mais ações (BotaoMaisAcoes e JanelaDeAcoes): as ações complementares de uma página ou de uma área grande, numa janela no estilo da busca do DS (Dialog + Command). O mesmo componente e a mesma API nos dois design systems.
- **Componentes:**
  - `JanelaDeAcoes` (props: `aberta`, `onAbertaChange`, `acoes`, `titulo`, `descricao`, `componenteDeLink`, `gatilho`, `textos`)
  - `BotaoMaisAcoes` (props: `acoes`, `rotulo`, `forma`, `titulo`, `descricao`, `componenteDeLink`, `desabilitado`, `textos`, `className`)
- **Onde ver:** Botões › Mais ações (`buttons#mais-acoes`)

### mapa-lojas

- **Arquivo:** [src/app/components/ui/mapa-lojas.tsx](src/app/components/ui/mapa-lojas.tsx)
- **Quando usar:** Mapa de lojas: o bloco "Lojas e brechós no mapa", com o mapa, a lista "Lojas no mapa" e o convite "Sua loja não está no mapa?".
- **Componentes:**
  - `MapaDeLojas` (props: `mapa`, `lojas`, `selecionada`, `onSelecionar`, `rotuloLista`, `aviso`, `rotuloDoAviso`, `convite`, `className`)
  - `MapaIlustrativo` (props: `pinos`, `selecionada`, `onSelecionar`, `rotulo`, `selo`, `detalhe`, `onFecharDetalhe`, `className`)
  - `ConviteAoMapa` (props: `titulo`, `texto`, `link`, `className`)
- **Onde ver:** Padrões do produto › Card de loja e mapa (`produto#produto-loja-mapa`)

### marca-find

- **Arquivo:** [src/app/components/ui/marca-find.tsx](src/app/components/ui/marca-find.tsx)
- **Quando usar:** MarcaFind: nomes da família FindLook escritos com a mesma estética do logo: "Find" em preto (foreground) e a segunda palavra no rosa da marca (tom de texto --primary-text, que passa no contraste em qualquer tamanho), Plus Jakarta Sans ExtraBold e espaçamento fechado, como no wordmark oficial. O produto usa este componente sempre que um nome "Find + palavra" aparecer na interface, nunca o texto solto.
- **Componentes:**
  - `MarcaFind` (props: `palavra`, `className`)
- **Funções e constantes:** `textoComMarcas`
- **Onde ver:** Padrões do produto › Termômetro, selo e relato (`produto#produto-termometro`)

### menu-da-conta

- **Arquivo:** [src/app/components/ui/menu-da-conta.tsx](src/app/components/ui/menu-da-conta.tsx)
- **Quando usar:** MenuDaConta, CabecalhoDaConta, ItemDaConta e SeparadorDaConta (menu do perfil no cabeçalho)
- **Componentes:**
  - `MenuDaConta` (props: `nome`, `email`, `detalhe`, `foto`, `papel`, `rotuloDoGatilho`, `classeDoGatilho`, `gatilho`, `aberto`, `onAbertoChange`, `align`, `className`, `children`, `onCloseAutoFocus`, `onPointerDown`, `onPointerDownOutside`, `onKeyDown`)
  - `CabecalhoDaConta` (props: `nome`, `email`, `detalhe`, `className`): Nome e e-mail no topo do menu, num cabeçalho cinza claro (--muted): texto simples, nunca link (anula também os links que o Safari do iPhone cria).
  - `ItemDaConta` (props: `icone`, `asChild`, `children`, `className`): Uma ação da conta. Com asChild, o ícone entra dentro do link filho (ex.: o link do roteador do produto).
  - `SeparadorDaConta` (props: `className`): Separa grupos de ações por espaço (8 px), sem linha: o leitor de tela continua ouvindo o separador.
- **Onde ver:** Sobreposições › 6. Tooltip do menu da conta (`overlays#tooltip-menu-da-conta`) · Header global › Menu da conta (`header-global#menu-da-conta`) · Sobreposições › Dica de contexto (tooltip) (`overlays#tooltips`) · e mais 4 seções (ver `catalogo.json`)

### menu-de-ancoras

- **Arquivo:** [src/app/components/ui/menu-de-ancoras.tsx](src/app/components/ui/menu-de-ancoras.tsx)
- **Quando usar:** MenuDeAncoras (menu da página, com a seção em leitura marcada): Os links para as seções de uma página longa (landing, página de apresentação). Conforme a pessoa rola, o item da seção em leitura fica marcado: rosa de selecionado (--primary-suave), borda na cor da marca e aria-current="true" (nunca só cor).
- **Componentes:**
  - `MenuDeAncoras` (props: `itens`, `rotulo`, `orientacao`, `noCelular`, `fixo`, `deslocamento`, `raiz`, `tela`, `aoMudar`, `className`, `style`)
- **Funções e constantes:** `alturaDoCabecalho`, `alturaDoMenuFixo`, `resolverDeslocamento`, `rolarAte`, `useSecaoAtiva`
- **Onde ver:** Navegação de landing page › Menu de âncoras (`navegacao-landing#nav-menu-ancoras`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) · Navegação de landing page › Classes de CSS puro (`navegacao-landing#nav-classes`)

### menubar

- **Arquivo:** [src/app/components/ui/menubar.tsx](src/app/components/ui/menubar.tsx)
- **Quando usar:** Barra de menus horizontal, como em programas de computador.
- **Componentes:**
  - `Menubar` (props: `className`)
  - `MenubarMenu`
  - `MenubarGroup`
  - `MenubarPortal`
  - `MenubarRadioGroup`
  - `MenubarTrigger` (props: `className`)
  - `MenubarContent` (props: `className`, `align`, `alignOffset`, `sideOffset`)
  - `MenubarItem` (props: `className`, `inset`, `variant`)
  - `MenubarCheckboxItem` (props: `className`, `children`, `checked`)
  - `MenubarRadioItem` (props: `className`, `children`)
  - `MenubarLabel` (props: `className`, `inset`)
  - `MenubarSeparator` (props: `className`)
  - `MenubarShortcut` (props: `className`)
  - `MenubarSub`
  - `MenubarSubTrigger` (props: `className`, `inset`, `children`)
  - `MenubarSubContent` (props: `className`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### mini-grafico

- **Arquivo:** [src/app/components/ui/mini-grafico.tsx](src/app/components/ui/mini-grafico.tsx)
- **Quando usar:** MiniGrafico (o gráfico pequeno de dentro de um card): O minigráfico oficial do DS para cards de indicador (CardIndicador, prop grafico) e cards de resumo: mostra só a forma da série (subiu, caiu, ficou parada), sem eixos, sem grade e sem números. O número que importa já está escrito no card; o minigráfico nunca é a única forma de ler o dado.
- **Componentes:**
  - `MiniGrafico` (props: `valores`, `tipo`, `tom`, `rotulo`, `pontoFinal`, `animar`, `className`)
- **Onde ver:** Cards › Cards com gráfico (`cards#card-graficos`) · Cards › Carregando (esqueleto) (`cards#card-carregando`) · Cards › Arquitetura de informação (`cards#card-ia`)

### miniatura-do-painel

- **Arquivo:** [src/app/components/ui/miniatura-do-painel.tsx](src/app/components/ui/miniatura-do-painel.tsx)
- **Quando usar:** Miniatura do painel: uma ilustração conceitual de um painel administrativo para páginas de venda (hero de uma landing para empresas), montada com as mesmas formas do painel de verdade, em escala reduzida. É uma ilustração: fica fora da leitura de tela e o aviso embaixo ("Ilustração conceitual com dados fictícios") é lido.
- **Componentes:**
  - `MiniaturaDoPainel` (props: `titulo`, `menu`, `ativo`, `logo`, `avatar`, `aviso`, `moldura`, `className`, `children`)
  - `IndicadoresDaMiniatura` (props: `itens`, `className`)
  - `GraficoDaMiniatura` (props: `titulo`, `valores`, `eixoX`, `className`)
  - `TabelaDaMiniatura` (props: `colunas`, `linhas`, `className`)
- **Onde ver:** Demonstrações animadas › Miniatura do painel (`demonstracoes#miniatura-do-painel`)

### moldura-de-conta

- **Arquivo:** [src/app/components/ui/moldura-de-conta.tsx](src/app/components/ui/moldura-de-conta.tsx)
- **Quando usar:** MolduraDeConta (telas de conta): mesma API da MolduraDeConta do design system Dani Moscatelli. A moldura de Entrar, Criar conta, Recuperar acesso, Redefinir senha, Minha conta e Área administrativa: página inteira no cinza da página (--muted), com o logo oficial (link para o início): no celular, dentro do card, centralizado no alto; do 768 px em diante, centralizado no topo, fora do card;
- **Componentes:**
  - `MolduraDeConta` (props: `titulo`, `descricao`, `selo`, `logo`, `inicioHref`, `rotuloInicio`, `rodape`, `telaCheia`, `lateral`, `comoLink`, `fundo`, `children`, `className`)
- **Onde ver:** Moldura do site › Moldura das telas de conta (`site#site-conta`) · Fundos › Gradiente animado (`backgrounds#gradient-anim-bg`) · Templates › Entrar e criar conta (`templates#template-auth`)

### movimento

- **Arquivo:** [src/app/components/ui/movimento.ts](src/app/components/ui/movimento.ts)
- **Quando usar:** Tokens de movimento em JavaScript: os mesmos valores de --duration-* e --ease-* (theme.css, documentados em Movimento › Tokens), para animações feitas com a biblioteca motion ou com a Web Animations API. Use estes nomes em vez de copiar números no produto; se o token mudar no tema, mude aqui também.
- **Funções e constantes:** `DURACAO`, `DURACAO_MS`, `CURVA`, `CURVA_SNAPPY`, `curvaCss`, `useMenosMovimento`
- **Onde ver:** Demonstrações animadas › Miniatura do painel (`demonstracoes#miniatura-do-painel`) · Demonstrações animadas › Cursor de demonstração (`demonstracoes#cursor-de-demonstracao`)

### navigation-menu

- **Arquivo:** [src/app/components/ui/navigation-menu.tsx](src/app/components/ui/navigation-menu.tsx)
- **Quando usar:** Navegação de site com submenus.
- **Componentes:**
  - `NavigationMenu` (props: `className`, `children`, `viewport`)
  - `NavigationMenuList` (props: `className`)
  - `NavigationMenuItem` (props: `className`)
  - `NavigationMenuTrigger` (props: `className`, `children`)
  - `NavigationMenuContent` (props: `className`)
  - `NavigationMenuViewport` (props: `className`)
  - `NavigationMenuLink` (props: `className`)
  - `NavigationMenuIndicator` (props: `className`)
- **Funções e constantes:** `navigationMenuTriggerStyle`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### nota

- **Arquivo:** [src/app/components/ui/nota.tsx](src/app/components/ui/nota.tsx)
- **Quando usar:** Nota: Texto de apoio curto ao lado de um conteúdo: uma dica de preenchimento, uma observação, um "Para quem" num card. Não é um alerta nem um aviso temporário: não conta um acontecimento nem um estado (sucesso, aviso, erro) e não some. Por isso não usa as cores de estado. - Card branco (--card) com cantos --radius-lg. - Três partes: ícone, termo em destaque e descrição.
- **Componentes:**
  - `Nota` (props: `tipo`, `rotulo`, `icone`, `borda`, `className`, `children`)
- **Onde ver:** Feedback › Nota (`feedback#nota`) · Feedback › Mensagem do alerta (`feedback#titulo-e-descricao`) · Rótulos (`badges`, fora das seções)

### numero-animado

- **Arquivo:** [src/app/components/ui/numero-animado.tsx](src/app/components/ui/numero-animado.tsx)
- **Quando usar:** Número animado: sobe de 0 até o valor quando aparece na tela e, depois, acompanha as mudanças do valor (por exemplo, as visualizações de uma demonstração "ao vivo"). Formato pt-BR (1.284) por padrão. Leitores de tela ouvem só o valor final (o número que corre fica oculto para eles). Com "menos movimento", o valor aparece direto. Números tabulares, para a largura não pular enquanto conta.
- **Componentes:**
  - `NumeroAnimado` (props: `valor`, `atraso`, `duracao`, `formatar`)
- **Onde ver:** Demonstrações animadas › Número animado (`demonstracoes#numero-animado`)

### pagination

- **Arquivo:** [src/app/components/ui/pagination.tsx](src/app/components/ui/pagination.tsx)
- **Quando usar:** Navegação entre páginas, com a ativa na cor primária.
- **Componentes:**
  - `Pagination` (props: `className`)
  - `PaginationContent` (props: `className`)
  - `PaginationItem`
  - `PaginationLink` (props: `className`, `isActive`, `size`)
  - `PaginationPrevious` (props: `className`)
  - `PaginationNext` (props: `className`)
  - `PaginationEllipsis` (props: `className`)
  - `PaginationStatus` (props: `atual`, `total`, `className`): Resumo da posição ("Página 4 de 12"), para o celular, entre as setas, no lugar dos números.
- **Onde ver:** Sobreposições › Paginação (`overlays#pagination`)

### painel-cabecalho

- **Arquivo:** [src/app/components/ui/painel-cabecalho.tsx](src/app/components/ui/painel-cabecalho.tsx)
- **Quando usar:** Cabeçalho da página (CabecalhoDaPagina): o cabeçalho único das telas administrativas, o mesmo componente e a mesma API nos dois design systems; só os tokens mudam. Todo cabeçalho tem pré-título, título e descrição; a trilha, as ações e as abas, quando não existem, saem sem deixar espaço vazio. Fica fora de qualquer card, direto no fundo da página; o conteúdo vem embaixo.
- **Componentes:**
  - `CabecalhoDaPagina` (props: `titulo`, `nomeDaPagina`, `subtitulo`, `ilustracao`, `fundo`, `preTitulo`, `saudacao`, `descricao`, `trilha`, `acaoPrincipal`, `acaoSecundaria`, `maisAcoes`, `acoes`, `abas`, `componenteDeLink`, `barraNoCelular`, `modo`, `nivel`, `idDoTitulo`, `textos`, `className`): CabecalhoDaPagina: a abertura das telas do painel. Trilha na primeira linha, pré-título com as ações à direita, título, descrição e abas sublinhadas; no celular e no tablet, "voltar" e a barra de ações no pé da tela.
  - `AbasDaPagina` (props: `abas`, `valor`, `onChange`, `rotulo`, `idBase`, `componenteDeLink`, `className`): AbasDaPagina: as abas sublinhadas do cabeçalho da página, com o mesmo desenho da TabsList estilo="sublinhado" (as classes abasSublinhadas de tabs.tsx).
  - `SeletorDePeriodo` (props: `valor`, `onChange`, `periodos`, `className`)
  - `BotaoDividido` (props: `rotulo`, `icone`, `onClick`, `acoes`, `rotuloMenu`, `className`)
  - `BannerPromocional` (props: `titulo`, `texto`, `acao`, `onAcao`, `onFechar`, `imagem`, `className`)
- **Funções e constantes:** `destacar`, `periodosPadrao`
- **Onde ver:** Cabeçalho interno › Cabeçalho da página (`cabecalho-interno#cabecalho-pagina`) · Botões › Botão dividido (`buttons#botao-dividido`) · Botões › Seletor de período (`buttons#seletor-periodo`) · e mais 8 seções (ver `catalogo.json`)

### painel-dados

- **Arquivo:** [src/app/components/ui/painel-dados.tsx](src/app/components/ui/painel-dados.tsx)
- **Quando usar:** Dados do painel administrativo: Formatação pt-BR, card de indicador (KPI), gráfico de desempenho com legenda que liga e desliga séries, item de atividade, item de ação (insight / próxima ação), lista de tendências, item de checklist, anel de pontuação, carrossel de dicas, faixa de benefícios, uso com limite (PainelDeUso, o destaque do topo, e CardDeUso, um card por tipo de uso) e andamento de uma tarefa …
- **Componentes:**
  - `IconeComBase` (props: `tom`, `tamanho`, `redonda`, `children`, `className`)
  - `Variacao` (props: `valor`, `comparacao`, `className`): Variação (seta + texto; nunca só cor)
  - `Explicacao` (props: `termo`, `children`): Explicação acessível (toque, teclado e mouse): a Dica longa do DS
  - `CardIndicador` (props: `icone`, `valor`, `semValor`, `rodape`, `total`, `rotulo`, `formato`, `formatar`, `apoio`, `variacao`, `comparacao`, `explicacao`, `grafico`, `href`, `onClick`, `comoLink`, `className`): Mesma anatomia dos Cards de KPI do DS: rótulo, número, ícone com base à direita e variação embaixo. Ícone pela regra dos três estados: card parado, informativo (colorido na base cinza);
  - `GraficoDeDesempenho` (props: `dados`, `chaveX`, `series`, `visiveisIniciais`, `altura`, `destacarUltimo`, `tetoY`, `className`)
  - `ItemDeAtividade` (props: `icone`, `iniciaisDe`, `titulo`, `detalhe`, `quando`, `className`): Item de atividade. icone: o ícone do tipo de evento; ou iniciais (o nome de quem aparece na lista), quando o título do card já diz o tipo e o ícone repetido não ajuda a diferenciar os itens.
  - `ItemDeAcao` (props: `midia`, `titulo`, `descricao`, `href`, `onClick`, `tom`, `variante`, `className`): Ícone pela regra dos três estados: o item com link ou clique é clicável (ícone colorido na base colorida); sem `href` e sem `onClick`, o item é só informativo (ícone colorido na base cinza, sem seta e sem estado de clique;
  - `ListaDeTendencias` (props: `itens`, `className`): Lista de tendências
  - `ItemDeChecklist` (props: `estado`, `texto`, `href`, `onClick`, `className`): estado: "ok" (em dia, check verde) e "atencao" (triângulo) para pendências do painel; "feito" (check cheio na cor da marca) e "pendente" (círculo vazio) para listas do que fazer, como "Como evoluir". Com onClick, vira botão.
  - `AnelDePontuacao` (props: `valor`, `tamanho`, `rotulo`, `className`)
  - `CarrosselDeDicas` (props: `dicas`, `onFechar`, `className`): Carrossel de dicas: a dica num card; embaixo dela, alinhados à esquerda com a borda do card da dica, os controles (anterior, "1 de 3", próxima). O botão de fechar fica no canto superior direito da dica, onde se espera um "fechar".
  - `FaixaDeBeneficios` (props: `icone`, `titulo`, `rotulo`, `texto`, `beneficios`, `acao`, `tom`, `variante`, `tituloGrande`, `className`): tom "marca" (padrão): fundo rosa claro. tom "neutro": card branco com borda, para fechar uma página com um convite. variante "linha" (com tom neutro): tudo numa linha só, separado por divisores, sem caixas nos itens, com o título grande ao …
  - `CardDeResumo` (props: `partes`, `destaque`, `className`): Card de resumo: duas ou três partes lado a lado, separadas por divisores (ex.: a classificação atual e o que já foi conquistado), e um destaque opcional à direita, em base rosa clara (ex.: o próximo objetivo ou uma tendência).
  - `CardDeNivel` (props: `icone`, `titulo`, `subtitulo`, `itens`, `situacao`, `atual`, `href`, `onClick`, `rotulos`, `className`): Um nível de um programa (ex.: de vantagens): ícone, nome e requisito à esquerda; a lista de itens no meio (com check quando liberado, círculo vazio quando não); e a situação à direita (ex.: "Conquistadas 3 de 3" ou "A conquistar").
  - `AnelDeProgresso` (props: `valor`, `total`, `rotulo`, `tamanho`, `className`): Anel de progresso genérico: quantos de um total já foram cumpridos (ex.: "1 de 4 requisitos cumpridos"), na cor da marca, com o número no centro. Sem as faixas fixas do AnelDePontuacao.
  - `ListaDeCondicoes` (props: `itens`, `rotulos`, `className`): Condições lado a lado, em cartões brancos de mesma largura, cada uma marcada como cumprida (check verde) ou não (relógio cinza). Em telas estreitas, uma embaixo da outra. Os textos e os prefixos lidos pelos leitores de tela vêm do produto.
  - `CardDeInformacao` (props: `icone`, `rotulo`, `valor`, `texto`, `tom`, `className`): Uma informação só, em destaque, com o ícone à esquerda (ex.: "Próxima avaliação · 1 de dezembro"). O card não se toca: ícone informativo; tom="desabilitado" para uma informação indisponível.
  - `CardDoPainel` (props: `icone`, `titulo`, `descricao`, `acao`, `children`, `className`, `id`, `nivel`): Card de seção do painel (título, descrição, ação)
  - `DivisorSuave` (props: `className`, `orientacao`): Linha de 1 px que some nas laterais: degradê transparente → --border-strong → transparente, com o esmaecimento nos últimos ~18% de cada lado. Separa partes de um card sem fechar uma caixa.
  - `CardComCabecalho` (props: `icone`, `titulo`, `descricao`, `acao`, `tom`, `cabecalho`, `fundo`, `iconeGrande`, `rodape`, `recorte`, `children`, `className`, `id`, `nivel`, `sangria`, `idDoTitulo`)
  - `ConteudoRecolhivel` (props: `children`, `titulo`, `descricao`, `altura`, `preencher`, `aberto`, `onAbertoChange`, `onMostrarMais`, `rotuloMais`, `className`): Conteúdo de card sem rolagem própria (cards com rolagem por dentro prendem a roda do mouse e dificultam rolar a página). O que não cabe fica escondido sob um degradê.
  - `LinkVerTudo` (props: `children`, `href`, `rotulo`, `onClick`, `tom`, `icone`, `as`): Link "ver tudo" com seta. tom="marca" ou "clicavel" (padrão) para o principal; tom="neutro" ou "informativo" (cinza) para o secundário, quando há dois lado a lado e um não pode competir com o outro.
  - `FaixaDeEstado` (props: `estado`, `titulo`, `texto`, `complemento`, `tom`, `className`): Faixa de estado: o chip do estado (ícone + texto, nunca só cor), uma divisória e, ao lado, o que está acontecendo e o que vem depois.
  - `ProgressoRotulado` (props: `rotulo`, `pct`, `texto`, `className`): Progresso com rótulo: o nome à esquerda, a porcentagem à direita e a barra fina (trilho cinza, preenchimento na primária).
  - `ResumoEmLinha` (props: `itens`, `className`): Resumo em linha: poucos números (2 a 4) lado a lado, cada um com o ícone informativo (colorido na base cinza), o valor e o rótulo embaixo, separados por divisórias. Em telas estreitas, um embaixo do outro.
  - `PainelDeUso` (props: `icone`, `sobretitulo`, `titulo`, `descricao`, `usado`, `limite`, `unidade`, `selo`, `className`): Destaque do uso do mês, no padrão clean dos templates: card branco, ícone informativo (colorido na base cinza: o card não se toca), a porcentagem grande com a barra e o estado do limite numa linha discreta (neutra) ou em alerta.
  - `CardDeUso` (props: `icone`, `rotulo`, `usado`, `limite`, `semLimite`, `className`): Um tipo de uso do mês, no formato do CardIndicador: rótulo, número e ícone informativo (colorido na base cinza); embaixo, a barra e a porcentagem do limite.
- **Funções e constantes:** `resolverTomDoIcone`, `tomSemClique`, `superficieDoCard`, `formatarNumero`, `formatarPreco`, `formatarVariacao`, `iniciais`, `faixaDaPontuacao`
- **Onde ver:** Cards › Faixa de benefícios (`cards#faixa-beneficios`) · Exibição de dados › Gráfico de desempenho (`data#grafico-desempenho`) · Quadro, conversa e tabela › Card de indicador clicável (`painel-e-admin#card-indicador-link`) · e mais 29 seções (ver `catalogo.json`)

### painel-produtos

- **Arquivo:** [src/app/components/ui/painel-produtos.tsx](src/app/components/ui/painel-produtos.tsx)
- **Quando usar:** No servidor (renderização no servidor) não existe layout: useEffect lá, useLayoutEffect no navegador.
- **Componentes:**
  - `AbasComContador` (props: `abas`, `valor`, `onChange`, `estilo`, `rotulo`, `idBase`, `className`): estilo "pilula" (padrão): só dentro de um card. "pagina" e "sublinhado": as abas sublinhadas do DS, com o mesmo desenho da TabsList estilo="sublinhado" e das AbasDaPagina (classes abasSublinhadas de tabs.tsx): linha divisória sutil na …
  - `CelulaDeProduto` (props: `nome`, `detalhes`, `icone`, `foto`, `className`)
  - `MedidorDeDesempenho` (props: `nivel`, `visualizacoes`, `favoritos`, `className`): nivel de 0 a 5. Sempre acompanhado do número em texto.
  - `StatusDePublicacao` (props: `status`, `motivo`, `className`)
  - `BarraDeAcoesEmLote` (props: `selecionados`, `onLimpar`, `acoes`, `className`, `itemNoSingular`, `itemNoPlural`, `selecionadaNoFeminino`, `textoDaContagem`, `rotuloDaRegiao`, `rotuloLimpar`, `children`)
  - `TabelaDeProdutos` (props: `produtos`, `titulo`, `descricao`, `total`, `limite`, `selecionavel`, `estiloAbas`, `contagens`, `onVerTodos`, `className`)
- **Funções e constantes:** `statusInfo`
- **Onde ver:** Feedback › Abas com contador (`feedback#abas-contador`) · Estados de informação › Status de publicação (`states#states-publicacao`) · Exibição de dados › Tabela de produtos (`data#tabela-produtos`) · e mais 5 seções (ver `catalogo.json`)

### painel-shell

- **Arquivo:** [src/app/components/ui/painel-shell.tsx](src/app/components/ui/painel-shell.tsx)
- **Quando usar:** Estrutura do painel administrativo: Peças do menu lateral e da barra superior do painel: seletor de loja, item de menu (com contador), grupo do menu, card de plano, card de ajuda, campo de busca que abre a busca global (Ctrl + K), botão de notificações e gatilho do menu da conta. Todas usam só tokens do DS.
- **Componentes:**
  - `MenuLateralProvider` (props: `children`, `chave`, `padrao`, `recolhido`, `onRecolhidoChange`)
  - `MenuLateral` (props: `midia`, `grudarAbaixoDe`, `className`, `style`, `children`): Coluna do menu lateral fixo (telas largas). Muda de largura entre 256 px e 72 px com os tokens de movimento; com "menos movimento", a troca é instantânea. Use dentro de um MenuLateralProvider.
  - `NavDoMenu` (props: `className`): <nav> do menu lateral, com o id que o BotaoRecolherMenu controla e a rolagem própria.
  - `DivisorDoMenu` (props: `className`): Linha fina entre grupos do menu.
  - `BotaoRecolherMenu` (props: `className`, `onClick`, `rotulo`, `rotuloRecolher`, `rotuloExpandir`)
  - `TopoDoMenu` (props: `className`, `children`): Topo do menu lateral (como no site do DS): o botão "≡ Menu", centralizado quando recolhido.
  - `BarraSuperiorDoPainel` (props: `className`, `children`): Faixa branca de ponta a ponta no alto do painel, acima do menu lateral, com linha fina embaixo. O logo fica à esquerda; busca e notificações à direita; o perfil (GatilhoDaConta) sempre na ponta direita.
  - `AvatarPainel` (props: `nome`, `foto`, `className`)
  - `SeletorDeLoja` (props: `loja`, `foto`, `verificada`, `className`)
  - `ItemDoMenu` (props: `icone`, `ativo`, `contador`, `rotuloContador`, `as`, `className`, `children`)
  - `GrupoDoMenu` (props: `titulo`, `children`, `className`, `expansivel`, `icone`, `padraoAberto`, `aberto`, `onAbertoChange`, `contador`, `rotuloContador`, `ativo`)
  - `CardDePlano` (props: `compacto`, `plano`, `preco`, `descricao`, `acao`, `onAcao`, `className`)
  - `CardDeAjuda` (props: `titulo`, `texto`, `href`, `className`): Card de ajuda (rodapé do menu)
  - `CampoDeBuscaGlobal` (props: `placeholder`, `atalho`, `onAbrir`, `className`): Barra superior
  - `BotaoDeNotificacoes` (props: `naoLidas`, `indicador`, `className`): indicador: "ponto" (padrão aqui) ou "numero" (a quantidade num círculo). Mesmas props do DS Dani Moscatelli. O ponto e o contador ficam acima e à direita do sino, encostados no canto superior direito do ícone, cobrindo só uma ponta dele (o …
  - `GatilhoDaConta` (props: `nome`, `papel`, `foto`, `rotulo`, `className`)
- **Funções e constantes:** `LARGURA_EXPANDIDO`, `LARGURA_RECOLHIDO`, `useMenuLateral`, `useMenuRecolhido`, `iniciais`
- **Onde ver:** Cards › Card de plano (`cards#card-plano`) · Menu lateral › Menu lateral (`menu-lateral#menu-lateral`) · Rótulos › Contadores (Badge) (`badges#badge-contador`) · e mais 6 seções (ver `catalogo.json`)

### parallax

- **Arquivo:** [src/app/components/ui/parallax.tsx](src/app/components/ui/parallax.tsx)
- **Quando usar:** Parallax (fundo que anda mais devagar que o conteúdo): Um bloco (faixa de foto, hero, seção de destaque) cuja camada de fundo desliza mais devagar que a página, dando profundidade. Só a camada de fundo se move, nunca o texto nem os botões, e o movimento é pequeno.
- **Componentes:**
  - `Parallax` (props: `imagem`, `posicaoImagem`, `fundo`, `velocidade`, `desligarNoToque`, `raiz`, `className`, `style`, `children`)
- **Onde ver:** Navegação de landing page › Parallax (`navegacao-landing#nav-parallax`) · Navegação de landing page › Classes de CSS puro (`navegacao-landing#nav-classes`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`)

### partner-card

- **Arquivo:** [src/app/components/ui/partner-card.tsx](src/app/components/ui/partner-card.tsx)
- **Quando usar:** PartnerCard (card de convite ao parceiro): Card que convida ao cadastro: selo, título com destaque, texto curto, ação principal (no horizontal, o visual fica à esquerda, como a mídia do Card, e as ações na ponta direita) e link secundário opcional. Vertical ou horizontal; tamanhos p, m e g. Sem orientation, segue a GradeDeCards: horizontal quando a grade virou lista.
- **Componentes:**
  - `PartnerCard` (props: `orientation`, `size`, `eyebrow`, `title`, `description`, `cta`, `secondary`, `visual`, `surface`, `numeros`, `divisorDaAcao`, `formato`, `className`)
- **Onde ver:** Cards › Arquitetura de informação (`cards#card-ia`) · Cards › Card de convite ao parceiro (`cards#card-partner`)

### password-field

- **Arquivo:** [src/app/components/ui/password-field.tsx](src/app/components/ui/password-field.tsx)
- **Quando usar:** Campo de senha com confirmação (PasswordField / PasswordConfirm): - Exibir/ocultar senha em cada campo (botão com aria-pressed e rótulo). - Força da senha em 4 barras + rótulo em texto (Fraca, Razoável, Boa, Forte), calculada pelos requisitos atendidos. - Dica de preenchimento: requisito ainda não atendido tem um ponto neutro (como o de uma lista) e texto cinza;
- **Componentes:**
  - `PasswordInput` (props: `label`, `value`, `onValueChange`, `textos`, `invalido`, `describedBy`, `id`, `className`): Um campo de senha com o botão de exibir/ocultar.
  - `PasswordConfirm` (props: `senha`, `confirmacao`, `onSenhaChange`, `onConfirmacaoChange`, `regras`, `textos`, `semConfirmacao`, `erroSenha`, `erroConfirmacao`, `idSenha`, `idConfirmacao`, `disabled`, `lado`, `className`): Senha + confirmação, com força da senha, dicas com check e verificação de coincidência.
- **Funções e constantes:** `regrasPadrao`, `textosPadrao`, `forcaDaSenha`
- **Onde ver:** Botões › Senha (`buttons#password`) · Padrões do produto › Cadastro do lojista (`produto#produto-cadastro`) · Janelas e folhas (`sobreposicoes`, fora das seções)

### pilula-de-destaque

- **Arquivo:** [src/app/components/ui/pilula-de-destaque.tsx](src/app/components/ui/pilula-de-destaque.tsx)
- **Quando usar:** PilulaDeDestaque e GrupoDePilulasDeDestaque (destaques que não são clicáveis): Os destaques curtos de uma seção de depoimentos ("35 recomendações", "Excelência e compromisso", "Líderes, clientes & pares"): pílula de fundo cinza bem claro, borda fina, texto em --foreground e um ícone Lucide de 18 px no vermelho do texto da marca (--primary-text), o mesmo tamanho em todas.
- **Componentes:**
  - `PilulaDeDestaque` (props: `icone`, `className`, `children`)
  - `GrupoDePilulasDeDestaque` (props: `alinhamento`, `className`): A lista das pílulas (<ul>); os filhos são PilulaDeDestaque. Dê um aria-label quando não houver título perto.
- **Funções e constantes:** `htmlDaPilulaDeDestaque`
- **Onde ver:** Rótulos › Pílula de destaque (`badges#pilula-de-destaque-tipo`) · Moldura do site › Pílulas de destaque (`site#site-pilulas-destaque`) · Rótulos › (`badges#badges`) · e mais 1 seções (ver `catalogo.json`)

### popover

- **Arquivo:** [src/app/components/ui/popover.tsx](src/app/components/ui/popover.tsx)
- **Quando usar:** Painel flutuante preso a um botão.
- **Componentes:**
  - `Popover`
  - `PopoverTrigger`
  - `PopoverContent` (props: `className`, `align`, `sideOffset`, `collisionPadding`)
  - `PopoverAnchor`
- **Onde ver:** Sobreposições › Diálogos (`overlays#dialogs`)

### product-card

- **Arquivo:** [src/app/components/ui/product-card.tsx](src/app/components/ui/product-card.tsx)
- **Quando usar:** ProductCard (card de peça): Card de uma peça na busca, nos favoritos ou na vitrine da loja. Segue a anatomia do Card do sistema: superfície `--card`, borda `--border`, raio `--radius`, sombra `--shadow-sm`; imagem em superfície de apoio (`--surface-tint`); ação principal com o Button padrão; favorito como botão de alternância com estado acessível (aria-pressed); estoque sempre com ícone + texto, nunca só cor.
- **Componentes:**
  - `ProductCard` (props: `nome`, `loja`, `estilo`, `preco`, `precoAntigo`, `novo`, `destaque`, `descricao`, `imagem`, `icone`, `favorito`, `onFavoritar`, `estoque`, `cta`, `mostrarFavorito`, `selecao`, `compacto`, `orientation`, `className`)
- **Onde ver:** Cards › Card de peça (`cards#card-produto`) · Padrões do produto › Vitrine da loja (`produto#produto-vitrine`)

### progress

- **Arquivo:** [src/app/components/ui/progress.tsx](src/app/components/ui/progress.tsx)
- **Quando usar:** Barra de progresso.
- **Componentes:**
  - `Progress` (props: `className`, `value`)
- **Onde ver:** Janelas e folhas (`sobreposicoes`, fora das seções)

### progresso-de-leitura

- **Arquivo:** [src/app/components/ui/progresso-de-leitura.tsx](src/app/components/ui/progresso-de-leitura.tsx)
- **Quando usar:** ProgressoDeLeitura (barra de leitura no topo): Uma barra fina (4 px) no topo da tela, na cor da marca, que enche da esquerda para a direita conforme a pessoa rola a página ou um texto longo (artigo, termos). É só um sinal visual: fica fora da leitura de tela (aria-hidden).
- **Componentes:**
  - `ProgressoDeLeitura` (props: `alvo`, `raiz`, `posicao`, `topo`, `className`)
- **Onde ver:** Navegação de landing page › Progresso de leitura (`navegacao-landing#nav-progresso`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) · Navegação de landing page › Classes de CSS puro (`navegacao-landing#nav-classes`)

### progresso-de-requisitos

- **Arquivo:** [src/app/components/ui/progresso-de-requisitos.tsx](src/app/components/ui/progresso-de-requisitos.tsx)
- **Quando usar:** Progresso de requisitos: quanto falta para cumprir uma lista de metas (por exemplo, para liberar um recurso). CardComCabecalho com um ProgressoRotulado por requisito e a contagem de requisitos cumpridos no canto. As metas e os textos vêm do produto.
- **Componentes:**
  - `ProgressoDeRequisitos` (props: `titulo`, `descricao`, `itens`, `icone`, `rotuloCumprido`, `className`)
  - `ContagemDeRequisitos` (props: `itens`, `rotulo`): Contagem de requisitos cumpridos, para o recorte do card: check verde enquanto falta algum, troféu quando todos estão cumpridos.
  - `ListaDeRequisitos` (props: `itens`, `aoCumprir`, `aoConcluir`, `rotulos`, `className`)
- **Onde ver:** Feedback › Lista de requisitos (`feedback#lista-de-requisitos`) · Padrões do produto › Termômetro, selo e relato (`produto#produto-termometro`) · Rótulos (`badges`, fora das seções)

### prosa

- **Arquivo:** [src/app/components/ui/prosa.tsx](src/app/components/ui/prosa.tsx)
- **Quando usar:** Prosa (texto longo: Termos de uso, Política de privacidade, páginas de ajuda): mesma API nos dois DS (FindLook e Dani Moscatelli). Aplica a tipografia do DS a um texto corrido em HTML simples (h1, h2, h3, p, ul, ol, a, strong, blockquote, table, hr), sem classes em cada elemento.
- **Componentes:**
  - `Prosa` (props: `tamanho`, `html`, `className`, `children`)
- **Onde ver:** Moldura do site › Prosa (textos longos) (`site#site-prosa`) · Princípios de design (`principles`, fora das seções)

### prova-social

- **Arquivo:** [src/app/components/ui/prova-social.tsx](src/app/components/ui/prova-social.tsx)
- **Quando usar:** Prova social do hero: círculos de avatares (AvatarCircles) e uma frase curta ao lado, com o número em destaque ("800 pessoas já encontraram seus looks"). O destaque fica em --primary-text e o resto em --muted-foreground. Na mesma linha quando cabe; no celular, a frase desce para baixo dos avatares, alinhada à mesma borda esquerda. Regra de conteúdo: número real (ou zerado no lançamento); nunca invente.
- **Componentes:**
  - `ProvaSocial` (props: `avatares`, `maisPessoas`, `destaque`, `texto`, `tamanho`, `className`)
- **Onde ver:** Moldura do site › Vantagens e prova social (`site#site-hero`)

### quadro

- **Arquivo:** [src/app/components/ui/quadro.tsx](src/app/components/ui/quadro.tsx)
- **Quando usar:** Quadro (colunas de etapas com cartões, estilo kanban). O mesmo arquivo nos dois DS (FindLook e Dani Moscatelli), com dois jeitos de usar e as mesmas props:
- **Componentes:**
  - `Quadro` (props: `colunas`, `rotulo`, `textos`, `className`, `itens`, `chave`)
- **Onde ver:** Quadro, conversa e tabela › Quadro (kanban) (`painel-e-admin#quadro`) · Quadro, conversa e tabela › Quadro com link esticado (`painel-e-admin#quadro-link-esticado`)

### radio-group

- **Arquivo:** [src/app/components/ui/radio-group.tsx](src/app/components/ui/radio-group.tsx)
- **Quando usar:** Escolha única entre poucas opções.
- **Componentes:**
  - `RadioGroup` (props: `className`)
  - `RadioGroupItem` (props: `className`): Opção de rádio: desenho de 20 px; no toque, área clicável de 44 × 44 px em volta, sem mudar o desenho.
  - `OpcaoDeRadio` (props: `valor`, `titulo`, `descricao`, `id`, `desabilitado`, `invalido`, `className`): Opção de rádio com título e descrição (lista de opções simples): o rádio à esquerda, o título em seminegrito na linha do rádio e a descrição embaixo, em cinza; sem borda e sem cartão.
- **Onde ver:** Botões › Senha (`buttons#password`) · Padrões do produto › Cadastro do lojista (`produto#produto-cadastro`) · Campos e formulários › Lista de opções (`campos#lista-de-opcoes`) · e mais 1 seções (ver `catalogo.json`)

### recorte-de-foto

- **Arquivo:** [src/app/components/ui/recorte-de-foto.tsx](src/app/components/ui/recorte-de-foto.tsx)
- **Quando usar:** RecorteDeFoto (enviar uma foto e enquadrar: quadrado ou redondo): Para uma foto de perfil ou de galeria: a pessoa escolhe a foto, arrasta para enquadrar o rosto, ajusta o zoom, vê a prévia e usa a foto. O recorte é feito no próprio aparelho, num canvas (sem biblioteca), e sai como um arquivo (Blob) do tamanho pedido, o que também tira os dados escondidos da foto, como a localização.
- **Componentes:**
  - `RecorteDeFoto` (props: `onRecortar`, `onCancelar`, `forma`, `tamanhoDeSaida`, `tipo`, `qualidade`, `tamanhoMaximoMb`, `minimoPx`, `formatos`, `zoomMaximo`, `textos`, `className`)
- **Onde ver:** Upload › Recorte de foto (`upload#recorte-de-foto`) · Upload › Área de soltar (`upload#upload-dropzone`)

### resizable

- **Arquivo:** [src/app/components/ui/resizable.tsx](src/app/components/ui/resizable.tsx)
- **Quando usar:** Painéis com alça para redimensionar.
- **Componentes:**
  - `ResizablePanelGroup` (props: `className`)
  - `ResizablePanel`
  - `ResizableHandle` (props: `withHandle`, `className`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### rodape-do-site

- **Arquivo:** [src/app/components/ui/rodape-do-site.tsx](src/app/components/ui/rodape-do-site.tsx)
- **Quando usar:** Rodapé do site (páginas públicas), do protótipo do produto (v8.87) com as regras do DS. Partes, todas opcionais menos a marca: - marca: logo, slogan (20 px, negrito), texto curto e um complemento (por exemplo, o Instagram). - colunas: grupos de links, cada um com título (um <nav> com o nome do grupo). No celular, duas colunas lado a lado.
- **Componentes:**
  - `RodapeDoSite` (props: `marca`, `superficie`, `inicioHref`, `colunas`, `convite`, `faixa`, `linhaFinal`, `creditos`, `comoLink`, `className`)
- **Onde ver:** Moldura do site › Rodapé do site (`site#site-rodape`)

### scroll-area

- **Arquivo:** [src/app/components/ui/scroll-area.tsx](src/app/components/ui/scroll-area.tsx)
- **Quando usar:** Área com barra de rolagem estilizada.
- **Componentes:**
  - `ScrollArea` (props: `className`, `children`)
  - `ScrollBar` (props: `className`, `orientation`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### secao-fixa

- **Arquivo:** [src/app/components/ui/secao-fixa.tsx](src/app/components/ui/secao-fixa.tsx)
- **Quando usar:** SecaoFixa (título ou imagem parado enquanto o texto rola): Uma seção em duas colunas para conteúdo longo (etapas de um método, perguntas, uma história em partes): no computador (a partir de 1024 px), a coluna `fixo` (o título com a introdução, ou uma imagem) fica parada ao lado enquanto a coluna de texto rola; quando a seção acaba, as duas saem juntas.
- **Componentes:**
  - `SecaoFixa` (props: `fixo`, `children`, `lado`, `topo`, `className`, `style`)
- **Onde ver:** Navegação de landing page › Seção fixa (`navegacao-landing#nav-secao-fixa`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) · Navegação de landing page › Classes de CSS puro (`navegacao-landing#nav-classes`)

### segmented-control

- **Arquivo:** [src/app/components/ui/segmented-control.tsx](src/app/components/ui/segmented-control.tsx)
- **Quando usar:** SegmentedControl (controle segmentado): Opções acopladas, uma selecionada por vez, que se tocam como botões. Use para escolhas curtas e exclusivas (2 a 5 opções, rótulos de uma ou duas palavras): filtro, condição, período, modo de exibição. Sempre há uma opção selecionada. Teclado: setas movem a seleção; Tab entra e sai do grupo.
- **Componentes:**
  - `SegmentedControl` (props: `options`, `value`, `defaultValue`, `onValueChange`, `variant`, `size`, `fullWidth`, `soIcone`, `className`)
- **Funções e constantes:** `useEscolhaSegmentada`
- **Onde ver:** Botões › Cartões de escolha (`buttons#cartoes-de-escolha`) · Cards › Cards com gráfico (`cards#card-graficos`) · Exibição de dados › Grade de miniaturas (`data#grade-de-miniaturas`) · e mais 16 seções (ver `catalogo.json`)

### selecao-em-grupos

- **Arquivo:** [src/app/components/ui/selecao-em-grupos.tsx](src/app/components/ui/selecao-em-grupos.tsx)
- **Quando usar:** Seleção em grupos: escolher vários itens de uma lista longa organizada em grupos (por exemplo, bairros por região). Busca por nome (sem acento), caixa de seleção do grupo inteiro (marcada, parcial ou vazia), contagem e o resumo do que já foi escolhido, com botão para tirar cada item. Os grupos começam fechados; a busca abre os que têm resultado. Os grupos e os itens vêm do produto.
- **Componentes:**
  - `SelecaoEmGrupos` (props: `grupos`, `valor`, `onChange`, `rotulo`, `maxResumo`, `textos`, `disabled`, `className`)
- **Onde ver:** Botões › Seleção em grupos (`buttons#selecao-em-grupos`) · Botões › Alternador compacto (`buttons#alternador-compacto`)

### select

- **Arquivo:** [src/app/components/ui/select.tsx](src/app/components/ui/select.tsx)
- **Quando usar:** Lista de seleção em campo de 40 px.
- **Componentes:**
  - `Select`
  - `SelectGroup`
  - `SelectValue`
  - `SelectTrigger` (props: `className`, `size`, `children`)
  - `SelectContent` (props: `className`, `children`, `position`)
  - `SelectLabel` (props: `className`)
  - `SelectItem` (props: `className`, `children`)
  - `SelectSeparator` (props: `className`)
  - `SelectScrollUpButton` (props: `className`)
  - `SelectScrollDownButton` (props: `className`)
- **Onde ver:** Botões › Senha (`buttons#password`) · Cards › Estados (`cards#card-states`) · Campos e formulários › Campo (o campo padrão) (`campos#campo-padrao`) · e mais 2 seções (ver `catalogo.json`)

### seletor-de-etapa

- **Arquivo:** [src/app/components/ui/seletor-de-etapa.tsx](src/app/components/ui/seletor-de-etapa.tsx)
- **Quando usar:** Seletor de etapa (igual nos dois DS): mostra em que etapa um processo está (Cadastro → Treinamento → Ativa) e deixa mudar para outra com um toque, como na ficha de um parceiro numa área administrativa. Por que não os que já existiam: o Stepper é o progresso de um assistente (as etapas futuras não abrem e não têm explicação); o SegmentedControl troca uma vista, sem ordem nem etapas já passadas.
- **Componentes:**
  - `SeletorDeEtapa` (props: `etapas`, `atual`, `onEscolher`, `salvando`, `feita`, `rotulo`, `textos`, `className`)
- **Onde ver:** Linha do tempo › Seletor de etapa (`timeline#seletor-de-etapa`)

### seletor-de-quantidade

- **Arquivo:** [src/app/components/ui/seletor-de-quantidade.tsx](src/app/components/ui/seletor-de-quantidade.tsx)
- **Quando usar:** Seletor de quantidade (estoque por tamanho, quantidade de peças): menos, o número e mais, numa caixa só de borda. Botões de 44 px no celular e 40 px no computador; o menos fica desabilitado no mínimo e o mais no máximo. O número pulsa de leve a cada mudança (parado com "menos movimento") e é anunciado aos leitores de tela.
- **Componentes:**
  - `SeletorDeQuantidade` (props: `valor`, `onValorChange`, `rotulo`, `min`, `max`, `passo`, `desabilitado`, `className`)
- **Onde ver:** Campos e formulários › Seletor de quantidade (`campos#seletor-de-quantidade`)

### selo

- **Arquivo:** [src/app/components/ui/selo.tsx](src/app/components/ui/selo.tsx)
- **Quando usar:** Selo (tag do hero): OBSOLETO. Use a EtiquetaComMarcador (ui/etiqueta.tsx): As etiquetas são tipos com um desenho só: todas as etiquetas do hero têm o mesmo tamanho de texto, a mesma altura e a mesma cor. O Selo continua existindo só para quem já o usa não quebrar: ele desenha a EtiquetaComMarcador, com o mesmo tamanho, cor e altura. - dot e icon viram o marcador (o ponto ou o ícone);
- **Componentes:**
  - `Selo` (props: `dot`, `icon`, `tone`, `size`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### selo-de-reconhecimento

- **Arquivo:** [src/app/components/ui/selo-de-reconhecimento.tsx](src/app/components/ui/selo-de-reconhecimento.tsx)
- **Quando usar:** Selo de reconhecimento: mostra que algo (uma loja, por exemplo) conquistou um reconhecimento. Montado com os componentes do DS: IconeComBase (informativo: o selo não se toca), Selo (pílula) e Badge (versão compacta). O nome, a frase e a validade vêm do produto; o DS não define critérios de concessão.
- **Componentes:**
  - `SeloDeReconhecimento` (props: `nome`, `frase`, `rotulo`, `validade`, `descricaoAcessivel`, `icone`, `variante`, `className`)
- **Onde ver:** Padrões do produto › Termômetro, selo e relato (`produto#produto-termometro`)

### selo-secao

- **Arquivo:** [src/app/components/ui/selo-secao.tsx](src/app/components/ui/selo-secao.tsx)
- **Quando usar:** SeloSecao (selo de seção): OBSOLETO. Use a EtiquetaDeSecao (ui/etiqueta.tsx): A etiqueta de seção tem um desenho só, o de "PROVA SOCIAL & RECONHECIMENTO", em dois tamanhos (25 px no celular, 30 px a partir de 640 px), sem ponto e sem ícone. O SeloSecao continua existindo só para quem já o usa não quebrar: ele desenha a EtiquetaDeSecao. - icon deixa de aparecer (o tipo não tem ícone);
- **Componentes:**
  - `SeloSecao` (props: `icon`, `size`)
- **Onde ver:** Hero › Hero (`hero#hero`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`)

### sem-viuvas

- **Arquivo:** [src/app/components/ui/sem-viuvas.ts](src/app/components/ui/sem-viuvas.ts)
- **Quando usar:** Sem viúvas: uma linha nunca termina com uma palavra curta solta (artigo, preposição, conjunção ou pronome curto, como "e", "a", "o", "ou", "de", "no", "para", "com"). A palavra curta fica presa à palavra seguinte por um espaço que não quebra (U+00A0), e as duas mudam de linha juntas: "Não foi possível importar a planilha" nunca quebra em "importar a / planilha".
- **Funções e constantes:** `semViuvas`, `semViuvasNos`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### separator

- **Arquivo:** [src/app/components/ui/separator.tsx](src/app/components/ui/separator.tsx)
- **Quando usar:** Linha divisória horizontal ou vertical.
- **Componentes:**
  - `Separator` (props: `className`, `orientation`, `decorative`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### sheet

- **Arquivo:** [src/app/components/ui/sheet.tsx](src/app/components/ui/sheet.tsx)
- **Quando usar:** Painel lateral sobre o conteúdo; prende o foco e fecha com Esc.
- **Componentes:**
  - `Sheet`
  - `SheetTrigger`
  - `SheetClose`
  - `SheetContent` (props: `className`, `children`, `side`)
  - `SheetHeader` (props: `className`)
  - `SheetFooter` (props: `className`): Ações no pé: juntas e alinhadas à direita, a principal na ponta (escreva a secundária primeiro); no celular, uma ação ocupa a largura toda e duas dividem a largura, lado a lado (a regra do alinhamento das ações).
  - `SheetTitle` (props: `className`)
  - `SheetDescription` (props: `className`)
- **Onde ver:** Sobreposições (`overlays`, fora das seções)

### shine-border

- **Arquivo:** [src/app/components/ui/shine-border.tsx](src/app/components/ui/shine-border.tsx)
- **Quando usar:** Combinações de cores prontas, só com tokens do design system. O dourado é o token `--warning` (âmbar), que fica mais vivo no tema escuro.
- **Componentes:**
  - `ShineBorder` (props: `borderWidth`, `duration`, `shineColor`, `preset`, `className`, `style`)
  - `BrilhoDeSelecionado` (props: `className`): Borda do card selecionado: o estado selecionado padrão de cards selecionáveis (CardDePreco, cartões de Cards › Estados) é a borda de 2 px na primária com o brilho do ShineBorder (preset "primaria": o --chart-2, #FF6F95, corre por cima da …
- **Funções e constantes:** `shinePresets`, `molduraDoSelecionavel`
- **Onde ver:** Cards › Estados (`cards#card-states`) · Cards › Mesma altura ou um por linha (`cards#card-mesma-altura`)

### side-panel

- **Arquivo:** [src/app/components/ui/side-panel.tsx](src/app/components/ui/side-panel.tsx)
- **Quando usar:** SidePanel (painel lateral / gaveta): o modelo "lateral" da Sobreposição (ui/sobreposicao.tsx), com nomes próprios.
- **Componentes:**
  - `SidePanel`: Raiz. Aceita também confirmarAoFechar e bloquearFechamento (da Sobreposição).
  - `SidePanelTrigger`
  - `SidePanelClose`: Fecha o painel (respeita a confirmação e o bloqueio da raiz).
  - `SidePanelContent` (props: `width`, `side`, `closeLabel`): Contêiner do painel: o modelo "lateral" da Sobreposição, com as zonas em `children`.
  - `SidePanelHeader` (props: `eyebrow`, `title`, `description`, `compactOnScroll`, `children`, `className`): Cabeçalho fixo: título (20 px no celular, 32 px a partir de 640 px), texto de apoio e um conteúdo extra opcional em `children` (por exemplo, o progresso de um cadastro).
  - `SidePanelBody`: Corpo rolável. Com a barra de ação depois dele, ganha respiro embaixo para o último campo sair de baixo do degradê.
  - `SidePanelActions`: Barra de ação fixa na base, a mesma das ações da Sobreposição: juntas e alinhadas à direita, a principal na ponta; no celular, lado a lado, dividindo a largura.
  - `SidePanelFooter`: Nota discreta abaixo da barra de ação, centralizada, na mesma faixa da barra (sem linha entre as duas) e sem nome de marca ao lado (classe .ds-painel-lateral__rodape do theme.css).
- **Onde ver:** Painel lateral › Comportamento (`sidepanel#sidepanel-behavior`) · Painel lateral › Formulário em painel (`sidepanel#sidepanel-store`)

### sidebar

- **Arquivo:** [src/app/components/ui/sidebar.tsx](src/app/components/ui/sidebar.tsx)
- **Quando usar:** Navegação lateral recolhível para aplicativos.
- **Componentes:**
  - `SidebarProvider` (props: `defaultOpen`, `open`, `onOpenChange`, `className`, `style`, `children`)
  - `Sidebar` (props: `side`, `variant`, `collapsible`, `className`, `children`)
  - `SidebarTrigger` (props: `className`, `onClick`)
  - `SidebarRail` (props: `className`)
  - `SidebarInset` (props: `className`)
  - `SidebarInput` (props: `className`)
  - `SidebarHeader` (props: `className`)
  - `SidebarFooter` (props: `className`)
  - `SidebarSeparator` (props: `className`)
  - `SidebarContent` (props: `className`)
  - `SidebarGroup` (props: `className`)
  - `SidebarGroupLabel` (props: `className`, `asChild`)
  - `SidebarGroupAction` (props: `className`, `asChild`)
  - `SidebarGroupContent` (props: `className`)
  - `SidebarMenu` (props: `className`)
  - `SidebarMenuItem` (props: `className`)
  - `SidebarMenuButton` (props: `asChild`, `isActive`, `variant`, `size`, `tooltip`, `className`)
  - `SidebarMenuAction` (props: `className`, `asChild`, `showOnHover`)
  - `SidebarMenuBadge` (props: `className`)
  - `SidebarMenuSkeleton` (props: `className`, `showIcon`)
  - `SidebarMenuSub` (props: `className`)
  - `SidebarMenuSubItem` (props: `className`)
  - `SidebarMenuSubButton` (props: `asChild`, `size`, `isActive`, `className`)
- **Funções e constantes:** `useSidebar`
- **Variantes:** `variant` = `default` · `outline`; `size` = `default` · `sm` · `lg`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### skeleton

- **Arquivo:** [src/app/components/ui/skeleton.tsx](src/app/components/ui/skeleton.tsx)
- **Quando usar:** Espaço de carregamento no formato do conteúdo.
- **Componentes:**
  - `Skeleton` (props: `className`)
- **Onde ver:** Feedback › Carregamento (skeleton) (`feedback#skeleton`) · Rótulos (`badges`, fora das seções) · Janelas e folhas (`sobreposicoes`, fora das seções)

### slider

- **Arquivo:** [src/app/components/ui/slider.tsx](src/app/components/ui/slider.tsx)
- **Quando usar:** Controle deslizante para escolher um valor ou intervalo.
- **Componentes:**
  - `Slider` (props: `className`, `defaultValue`, `value`, `min`, `max`)
- **Onde ver:** Cards › Testar o vidro (`cards#card-glass-teste`)

### sobreposicao

- **Arquivo:** [src/app/components/ui/sobreposicao.tsx](src/app/components/ui/sobreposicao.tsx)
- **Quando usar:** Sobreposição: os quatro modelos de janela que abrem sobre a página sem tirar a pessoa de onde ela está.
- **Componentes:**
  - `Sobreposicao` (props: `open`, `defaultOpen`, `onOpenChange`, `confirmarAoFechar`, `textosDaConfirmacao`, `bloquearFechamento`, `children`): Raiz: controla abrir e fechar (controlada com open/onOpenChange ou sozinha com defaultOpen).
  - `SobreposicaoGatilho`
  - `SobreposicaoFechar` (props: `onClick`, `asChild`): Botão ou link que fecha (respeita a confirmação e o bloqueio).
  - `SobreposicaoConteudo` (props: `modelo`, `modeloNoCelular`, `alturaFixa`, `lado`, `larguraDoLateral`, `rotuloFechar`, `className`, `children`, `onOpenAutoFocus`): A caixa: fundo escurecido + a caixa do modelo, com as zonas (cabeçalho, corpo, ações, rodapé) em `children`.
  - `SobreposicaoCabecalho` (props: `etiqueta`, `titulo`, `descricao`, `situacao`, `ilustracao`, `compactarAoRolar`, `esconderTituloAoRolar`, `children`, `className`): Cabeçalho fixo. Sem rolagem, fica limpo, no branco da janela; quando o conteúdo passa por baixo, ganha uma faixa cinza clara que se dissolve em branco sobre o corpo. Título 20 px no celular e 24 px a partir de 640 px;
  - `SobreposicaoRecolhivel` (props: `children`, `className`): Parte do conteúdo extra do cabeçalho que some quando ele encolhe (por exemplo, "Etapa 2 de 9" ou um aviso).
  - `SobreposicaoCorpo` (props: `className`, `onScroll`): Corpo: a única área que rola. Informa a rolagem ao cabeçalho (encolhe depois de 24 px rolados e volta perto do topo, com folga entre os dois para não ficar piscando;
  - `SobreposicaoAcoes` (props: `className`, `ambienteSeguro`, `rotuloDoAmbienteSeguro`): Ações fixas na base, a mesma regra do alinhamento das ações de formulários e janelas: juntas e alinhadas à direita, com a principal na ponta (escreva a secundária primeiro). No celular, uma ação ocupa a largura toda;
  - `SobreposicaoRodape` (props: `className`): Nota discreta embaixo das ações, centralizada; na faixa das ações quando ela aparece. Para a nota de segurança, use `ambienteSeguro` nas ações; o rodapé fica para outra nota curta que a janela precise.
- **Funções e constantes:** `useSobreposicaoCompacta`
- **Onde ver:** Janelas e folhas (`sobreposicoes`, fora das seções)

### sonner

- **Arquivo:** [src/app/components/ui/sonner.tsx](src/app/components/ui/sonner.tsx)
- **Quando usar:** Tema atual: segue a classe .dark do documento (sem depender de next-themes).
- **Componentes:**
  - `Toaster` (props: `duration`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### status-chip

- **Arquivo:** [src/app/components/ui/status-chip.tsx](src/app/components/ui/status-chip.tsx)
- **Quando usar:** Estados de informação da FindLook: de onde vem cada dado de peça e de loja. Regra: nunca usar apenas cor para comunicar um estado; sempre texto e ícone juntos. Documentação: Diretrizes > Estados de informação.
- **Componentes:**
  - `StatusChip` (props: `state`, `size`, `className`): Selo de estado de informação: ícone + texto, sempre juntos.
- **Funções e constantes:** `estadosDeInformacao`
- **Onde ver:** Estados de informação › Os cinco estados (`states#states-lista`) · Estados de informação › Chip de status (`states#states-componente`)

### stepper

- **Arquivo:** [src/app/components/ui/stepper.tsx](src/app/components/ui/stepper.tsx)
- **Quando usar:** Stepper (indicador de etapas) — progresso de um formulário em várias telas: Mostra em que etapa a pessoa está, o que já fez e o que vem depois, com etapas de mesma largura, em quatro desenhos (abas numeradas, trilha com ícones, barra de progresso e lista vertical) e no StepperAcordeao. O mesmo arquivo nos dois design systems (Dani Moscatelli e FindLook), com os tokens de cada marca.
- **Componentes:**
  - `Stepper` (props: `etapas`, `atual`, `concluidas`, `comAtencao`, `aguardando`, `desabilitadas`, `onIrPara`, `variante`, `rotulo`, `textos`, `className`)
  - `StepperAcordeao` (props: `etapas`, `atual`, `concluidas`, `comAtencao`, `aguardando`, `desabilitadas`, `onIrPara`, `rotulo`, `textos`, `acoes`, `nivel`, `children`, `className`): StepperAcordeao: todas as etapas numa página só, uma embaixo da outra, como um checkout. Cada etapa é um card. - Fechada, a etapa mostra sempre o título e a descrição curta (nunca os dados preenchidos), sem chevron.
- **Onde ver:** Etapas (Stepper) › Visão geral (`stepper#stepper-demo`) · Etapas (Stepper) › Estados das etapas (`stepper#stepper-estados`) · Etapas (Stepper) › Modelos (`stepper#stepper-modelos`) · e mais 1 seções (ver `catalogo.json`)

### surgir-ao-rolar

- **Arquivo:** [src/app/components/ui/surgir-ao-rolar.tsx](src/app/components/ui/surgir-ao-rolar.tsx)
- **Quando usar:** SurgirAoRolar e TituloQueSurge (entrada ao rolar): Os blocos entram quando chegam na tela. Mesma API do SurgirAoRolar do design system Dani Moscatelli, com os tokens de movimento da FindLook (Movimento › Tokens): subir — sobe 24 px e aparece em --duration-xslow (600 ms), curva --ease-snappy (o "Revelar" das landings). desfoque — sobe 24 px saindo de um desfoque de 6 px, no mesmo tempo.
- **Componentes:**
  - `SurgirAoRolar` (props: `as`, `efeito`, `escalonar`, `passo`, `atraso`, `raiz`, `limiar`, `margem`, `repetir`, `duracao`, `className`, `style`, `children`)
  - `TituloQueSurge` (props: `as`, `children`, `passo`, `atraso`, `destaque`, `raiz`, `limiar`, `margem`, `repetir`, `duracao`, `className`, `style`)
- **Funções e constantes:** `useSurgirAoRolar`
- **Onde ver:** Navegação de landing page › Surgir ao rolar e voltar ao topo (`navegacao-landing#nav-surgir`) · Demonstrações animadas › Entrada ao rolar (`demonstracoes#surgir-ao-rolar`) · Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`)

### switch

- **Arquivo:** [src/app/components/ui/switch.tsx](src/app/components/ui/switch.tsx)
- **Quando usar:** Interruptor: trilho de 44 × 24 px; no toque, a área clicável tem 44 px de altura, sem mudar o desenho.
- **Componentes:**
  - `Switch` (props: `className`)
- **Onde ver:** Botões › Alternador compacto (`buttons#alternador-compacto`) · Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) · Cards › Mesma altura ou um por linha (`cards#card-mesma-altura`) · e mais 4 seções (ver `catalogo.json`)

### tabela-adaptavel

- **Arquivo:** [src/app/components/ui/tabela-adaptavel.tsx](src/app/components/ui/tabela-adaptavel.tsx)
- **Quando usar:** Tabela adaptável: o mesmo componente nos dois DS (FindLook e Dani Moscatelli): seleção, ordem controlada (ordem + onOrdenar) ou da própria tabela, e as colunas que cabem pela medida da largura (`largura`). A tabela das listas do painel (lojas, peças, agendamentos) que nunca rola para o lado.
- **Componentes:**
  - `TabelaAdaptavel` (props: `colunas`, `linhas`, `chave`, `legenda`, `mostrarLegenda`, `ordemInicial`, `textos`, `rotuloDaLinha`, `selecionadas`, `onSelecionadasChange`, `linhaAtual`, `acoes`, `larguraDasAcoes`, `ordem`, `onOrdenar`, `moldura`, `larguraDaLista`, `vazio`, `className`)
  - `BarraDeFerramentasDaTabela` (props: `busca`, `children`, `filtrosAtivos`, `className`): Barra de ferramentas
- **Onde ver:** Quadro, conversa e tabela › Tabela adaptável (`painel-e-admin#tabela-adaptavel`) · Quadro, conversa e tabela › Tabela com linha atual (`painel-e-admin#tabela-linha-atual`) · Gráficos › Como escolher (`graficos#graficos-escolher`) · e mais 6 seções (ver `catalogo.json`)

### table

- **Arquivo:** [src/app/components/ui/table.tsx](src/app/components/ui/table.tsx)
- **Quando usar:** Tabela de dados com cabeçalho e linhas.
- **Componentes:**
  - `Table` (props: `className`)
  - `TableHeader` (props: `className`)
  - `TableBody` (props: `className`)
  - `TableFooter` (props: `className`)
  - `TableRow` (props: `className`)
  - `TableHead` (props: `className`)
  - `TableCell` (props: `className`)
  - `TableCaption` (props: `className`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### tabs

- **Arquivo:** [src/app/components/ui/tabs.tsx](src/app/components/ui/tabs.tsx)
- **Quando usar:** Dois estilos de abas, escolhidos pelo lugar onde ficam (regra do DS): - "pilula" (padrão): trilho cinza com a aba escolhida em branco. Só dentro de um card. - "sublinhado": rótulos soltos sobre uma linha divisória sutil, com a aba escolhida marcada por um indicador na cor da marca. Para abas direto no fundo da página, fora de cards.
- **Componentes:**
  - `Tabs` (props: `className`)
  - `TabsList` (props: `className`, `estilo`, `children`)
  - `TabsTrigger` (props: `className`, `children`)
  - `TabsContent` (props: `className`)
- **Funções e constantes:** `abasSublinhadas`
- **Onde ver:** Feedback › Abas (`feedback#tabs`) · Etapas (Stepper) › Área de conteúdo (`stepper#stepper-conteudo`) · Rótulos (`badges`, fora das seções)

### termometro

- **Arquivo:** [src/app/components/ui/termometro.tsx](src/app/components/ui/termometro.tsx)
- **Quando usar:** Termômetro: uma pontuação de 0 a 100 numa escala de até 5 faixas, da mais crítica à mais favorável (tokens --termometro-1..5). As faixas recebidas do produto podem ter tamanhos diferentes: o termômetro desenha cada uma proporcional ao intervalo de pontos e marca a posição real. Só a faixa atual fica em cor cheia, e o nome dela vem sempre escrito (BadgeDeFaixa), para a cor nunca ser a única pista.
- **Componentes:**
  - `BadgeDeFaixa` (props: `faixa`, `semFaixa`, `preenchida`, `className`): `preenchida`: fundo claro no tom da faixa, maior, para o destaque da nota (o nome continua escrito).
  - `Termometro` (props: `faixas`, `valor`, `rotulo`, `compacto`, `className`): Termômetro
  - `EscalaDeFaixas` (props: `faixas`, `intervalo`, `descricao`, `icone`, `atual`, `className`): Escala de faixas: todas as faixas de uma pontuação, uma por linha, no tom de cada faixa. À esquerda, o ícone num quadrado cheio no tom; depois o nome em destaque e o intervalo numa pílula; à direita, a explicação.
- **Funções e constantes:** `faixaDoValor`, `valorExibido`, `corDoTom`
- **Onde ver:** Padrões do produto › Termômetro, selo e relato (`produto#produto-termometro`) · Padrões do produto › Abertura de página de desempenho (`produto#produto-abertura-desempenho`)

### textarea

- **Arquivo:** [src/app/components/ui/textarea.tsx](src/app/components/ui/textarea.tsx)
- **Quando usar:** Textarea (área de texto): Altura: começa com 2 linhas (68 px) e cresce linha a linha enquanto a pessoa escreve, até 5 linhas (140 px); dali em diante para de crescer e o texto rola por dentro. O crescimento é suave (--duration-fast); com "menos movimento", a altura muda sem animação. `rows` maior que 2 começa mais alto; um max-h no className muda o limite;
- **Componentes:**
  - `Textarea` (props: `className`, `contador`, `crescer`, `maxLength`, `onChange`, `rows`): forwardRef: a ref chega ao <textarea> (Radix asChild, react-hook-form), como no Button e no Input.
- **Onde ver:** Botões › Senha (`buttons#password`) · Campos e formulários › Campo (o campo padrão) (`campos#campo-padrao`) · Campos e formulários › Texto longo com contador (`campos#campo-texto-longo`) · e mais 2 seções (ver `catalogo.json`)

### timeline

- **Arquivo:** [src/app/components/ui/timeline.tsx](src/app/components/ui/timeline.tsx)
- **Quando usar:** Timeline (linha do tempo) — para seções do tipo "Como funciona": Etapas em uma linha vertical com marcadores redondos (ícone de cada etapa) e cards. No celular, linha à esquerda e cards à direita; a partir de 768 px, linha no centro e cards alternando direita/esquerda, encaixados, com a setinha apontando para a linha.
- **Componentes:**
  - `Timeline` (props: `etapas`, `alternar`, `limite`, `checkNasFeitas`, `animar`, `nivel`, `className`)
- **Onde ver:** Linha do tempo › Demonstração (`timeline#timeline-demo`) · Linha do tempo › Uso (`timeline#timeline-usage`) · Início › Novidades (`overview#whats-new`) · e mais 2 seções (ver `catalogo.json`)

### titulo-de-grupo

- **Arquivo:** [src/app/components/ui/titulo-de-grupo.tsx](src/app/components/ui/titulo-de-grupo.tsx)
- **Quando usar:** Título de grupo com contador: separa os grupos de uma lista ("Atrasados 2", "Hoje 5", "Esta semana 12") e o topo das colunas de um quadro. Título em 14 px negrito e, ao lado, a quantidade numa pílula cinza (números tabulares). Os leitores de tela ouvem "Hoje, 5 itens" (o nome do item muda com `item`/`itens`). `icone` opcional à esquerda, em cinza.
- **Componentes:**
  - `TituloDeGrupo` (props: `titulo`, `quantidade`, `icone`, `item`, `itens`, `nivel`, `acao`, `className`)
- **Onde ver:** Chips e estados › Avaliação e título de grupo (`chips-e-estados#avaliacao-e-grupos`)

### toggle

- **Arquivo:** [src/app/components/ui/toggle.tsx](src/app/components/ui/toggle.tsx)
- **Quando usar:** Botão que fica pressionado (liga/desliga).
- **Componentes:**
  - `Toggle` (props: `className`, `variant`, `size`)
- **Funções e constantes:** `toggleVariants`
- **Variantes:** `variant` = `default` · `outline`; `size` = `default` · `sm` · `lg`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### toggle-group

- **Arquivo:** [src/app/components/ui/toggle-group.tsx](src/app/components/ui/toggle-group.tsx)
- **Quando usar:** Grupo de botões que ligam e desligam.
- **Componentes:**
  - `ToggleGroup` (props: `className`, `variant`, `size`, `children`)
  - `ToggleGroupItem` (props: `className`, `children`, `variant`, `size`)
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### tooltip

- **Arquivo:** [src/app/components/ui/tooltip.tsx](src/app/components/ui/tooltip.tsx)
- **Quando usar:** Tooltip e Dica: o padrão único dos balões, igual nos dois DS: todos são brancos, com borda fina e uma seta que liga o balão à informação que ele explica. Fundo --popover (branco no tema claro), borda de 1 px --border-strong (a --border some sobre o fundo cinza), cantos --radius-md (12 px: o token mais perto dos 10 px do modelo aprovado), sombra --shadow-md e uma seta com a mesma borda fina, que aponta para o que o …
- **Componentes:**
  - `SetaDoBalao` (props: `className`, `style`): A seta do balão: um losango com a mesma borda fina, recortado pela metade. Sobe 1 px para cobrir a borda do balão onde os dois se encontram, assim a borda do balão continua pela seta sem linha no meio. 16 × 8 px.
  - `TooltipProvider` (props: `delayDuration`)
  - `Tooltip` (props: `open`, `defaultOpen`, `onOpenChange`, `abrirNoToque`, `children`)
  - `TooltipTrigger` (props: `onPointerDown`, `onClick`)
  - `TooltipContent` (props: `className`, `sideOffset`, `collisionPadding`, `variante`, `seta`, `children`)
  - `Dica` (props: `texto`, `children`, `variante`, `lado`, `alinhar`, `abrirNoToque`, `aberto`, `onAbertoChange`, `className`): Dica (tipos 1 e 2): o jeito curto de pôr um balão num elemento. <Dica texto="Notificações"><Button size="icon" aria-label="Notificações"><Bell /></Button></Dica> <Dica variante="longa" texto="Buscas feitas por pessoas da sua região que …
  - `DicaDeAvatar` (props: `nome`, `papel`, `foto`, `children`, `lado`, `abrirNoToque`, `onAbertoChange`, `acompanhar`): Tipo 5, tooltip do avatar: ao passar o mouse, focar ou tocar no avatar, a foto, o nome e o papel da pessoa.
  - `BotaoComMotivo` (props: `motivo`, `ladoDoMotivo`, `varianteDoMotivo`, `onClick`, `className`): Motivo do botão desabilitado: no botão cinza (desabilitado), a mensagem aparece num tooltip padrão ao passar o mouse. Um botão desabilitado de verdade (disabled) não recebe o mouse nem o foco;
- **Funções e constantes:** `classeDoBalao`
- **Onde ver:** Sobreposições › Dica de contexto (tooltip) (`overlays#tooltips`) · Sobreposições › 1. Dica curta (`overlays#tooltip-curta`) · Sobreposições › 2. Dica longa (`overlays#tooltip-longa`) · e mais 61 seções (ver `catalogo.json`)

### tooltip-informacional

- **Arquivo:** [src/app/components/ui/tooltip-informacional.tsx](src/app/components/ui/tooltip-informacional.tsx)
- **Quando usar:** TooltipInformacional (tipo 3 do padrão de balões): um cartão pequeno com título, números e uma ação, preso ao que foi escolhido por uma seta. O modelo é um bairro escolhido num mapa ("Bairro selecionado / nome do bairro / região / quantas lojas há no bairro / quantas há para conferir / Ver lojas do bairro"). Mesmo desenho dos outros balões (branco, borda fina, cantos de 12 px, sombra média, seta com borda);
- **Componentes:**
  - `TooltipInformacional` (props: `rotulo`, `titulo`, `descricao`, `numeros`, `acoes`, `children`, `gatilho`, `ancora`, `aberto`, `abertoInicial`, `onAbertoChange`, `lado`, `alinhar`, `limite`, `acompanhar`, `manterAbertoEm`, `textoFechar`, `previa`, `className`)
- **Onde ver:** Sobreposições › 3. Tooltip informacional (`overlays#tooltip-informacional`) · Exibição de dados › Mapa com faixas e números (`data#mapa-com-faixas`) · Sobreposições › Dica de contexto (tooltip) (`overlays#tooltips`)

### upload

- **Arquivo:** [src/app/components/ui/upload.tsx](src/app/components/ui/upload.tsx)
- **Quando usar:** Upload Área de arrastar e soltar, lista de arquivos com progresso e estados, imagem única com prévia e galeria de imagens. Os componentes não enviam nada: recebem arquivos, validam e expõem callbacks. O envio é responsabilidade do produto.
- **Componentes:**
  - `UploadDropzone` (props: `onFiles`, `accept`, `maxSize`, `maxFiles`, `multiple`, `disabled`, `capture`, `title`, `description`, `actionLabel`, `error`, `onError`, `size`, `className`, `icon`)
  - `UploadItem` (props: `item`, `onRemove`, `onRetry`, `className`): Item e lista
  - `UploadList` (props: `items`, `onRemove`, `onRetry`, `className`)
  - `ImageUpload` (props: `value`, `onChange`, `shape`, `size`, `label`, `accept`, `maxSize`, `onError`, `className`, `capture`, `ocupado`, `textoOcupado`, `iniciais`): Imagem única com prévia
  - `ImageGrid` (props: `images`, `onAdd`, `onRemove`, `onSetCover`, `coverId`, `max`, `accept`, `maxSize`, `onError`, `className`, `addLabel`)
- **Funções e constantes:** `formatBytes`, `fileKind`, `validateFiles`
- **Onde ver:** Upload › Área de soltar (`upload#upload-dropzone`) · Upload › Imagem enviando e iniciais (`upload#imagem-enviando`) · Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) · e mais 4 seções (ver `catalogo.json`)

### use-mobile

- **Arquivo:** [src/app/components/ui/use-mobile.ts](src/app/components/ui/use-mobile.ts)
- **Quando usar:** Hook que diz se a tela tem tamanho de celular.
- **Funções e constantes:** `useIsMobile`
- **Onde ver:** nenhuma página do site importa este componente (sem demonstração).

### utils

- **Arquivo:** [src/app/components/ui/utils.ts](src/app/components/ui/utils.ts)
- **Quando usar:** O tailwind-merge precisa conhecer os tokens de tamanho de texto do DS (text-body, text-caption etc.); sem isso, ele os confundiria com cores (text-primary) e jogaria um deles fora ao juntar as classes.
- **Funções e constantes:** `cn`, `semViuvas`, `semViuvasNos`
- **Onde ver:** Grid e espaçamento › Grid de colunas (`grid#grid-colunas`) · Grid e espaçamento › Ritmo vertical (`grid#grid-ritmo`) · Cards › Borda, sombra e raio (`cards#card-layout`) · e mais 17 seções (ver `catalogo.json`)

### vitrine-da-loja

- **Arquivo:** [src/app/components/ui/vitrine-da-loja.tsx](src/app/components/ui/vitrine-da-loja.tsx)
- **Quando usar:** Vitrine da loja: a página pública da loja, com link próprio para a loja divulgar.
- **Componentes:**
  - `CabecalhoDaVitrine` (props: `nome`, `descricao`, `capa`, `logo`, `etiquetas`, `bairro`, `endereco`, `horario`, `instagram`, `acoes`, `nivel`, `className`)
  - `BarraDeSelecao` (props: `quantidade`, `rotulo`)
- **Onde ver:** Padrões do produto › Vitrine da loja (`produto#produto-vitrine`)

### voltar-ao-topo

- **Arquivo:** [src/app/components/ui/voltar-ao-topo.tsx](src/app/components/ui/voltar-ao-topo.tsx)
- **Quando usar:** Voltar ao topo: Botão redondo de 48 px, secundário (superfície branca, borda, seta na cor de texto da marca e a sombra dos elementos que flutuam, --shadow-lg), que aparece quando a pessoa chega ao fim da página e a leva de volta ao topo. É secundário de propósito: ao lado da barra de ação do celular, que é preenchida, só a ação principal fica cheia. Fica fixo no canto inferior direito.
- **Componentes:**
  - `VoltarAoTopo` (props: `rolagem`, `limiar`, `rotulo`, `focoEm`, `comBarraFixa`, `className`)
- **Onde ver:** Navegação de landing page › Surgir ao rolar e voltar ao topo (`navegacao-landing#nav-surgir`) · Templates › Botões flutuantes (`templates#template-flutuantes`) · Templates › Landing page para parceiros (`templates#template-landing`) · e mais 1 seções (ver `catalogo.json`)

## 2. Padrões ainda só em demonstração (não importáveis)

Templates e padrões que existem **só dentro das páginas de demonstração** (`src/app/components/showcase/`) e não são exportados de `ui/`. **Use exatamente este visual; se precisar no produto, peça para promover a componente.** Esta lista é o backlog de promoção a componente (seguindo o processo de `propostas/README.md`).

Como a lista é feita: componentes locais das páginas de demonstração (`function X(` ou `const X = (...) =>` que devolvem JSX) com elementos de estilo visual feito à mão (borda, fundo, raio ou sombra no `className`), mais todos os templates. Ficam de fora as peças da própria documentação (títulos, rótulos, molduras e tabelas de especificação: `Bullets`, `Callout`, `CardGrid`, `CodeBlock`, `ConteudoFalso`, `CopyBtn`, `CopyLinkButton`, `CustomTooltip`, `DataTable`, `DoDont`, `DownloadButton`, `Linhas`, `Moldura`, `MolduraCelular`, `Mono`, `NavCard`, `PageHeader`, `PageSection`, `PaginaFalsa`, `Panel`, `Parte`, `Pill`, `RegraDasLinhas`, `Rotulo`, `RotuloVariante`, `SectionBlock`, `SectionHeader`, `SectionLabel`, `ShowcaseCard`, `SpecCard`, `StepBadge`, `SubSection`, `SubTitle`, `Swatch`, `TemplateFrame`, `TemplateLabel`, `TextLink`, `Token`, `TokenRowItem`, `TokenTable`, `VejaEm`) e os componentes que só montam componentes do DS sem estilo próprio. "Marcação à mão" é o número de elementos com estilo visual próprio.

### 2.1 Templates (7)

Telas inteiras montadas nas páginas de demonstração. Para uma tela parecida no produto, parta do template (mesma estrutura e as mesmas peças).

| Padrão | Onde ver | Arquivo | Usa do DS | Marcação à mão |
|---|---|---|---|---|
| `SettingsTemplate` | Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) | [src/app/components/showcase/TemplatesShowcase.tsx:133](src/app/components/showcase/TemplatesShowcase.tsx#L133) | `AbasDaPagina`, `AcoesDoCard`, `Button`, `CabecalhoDaPagina`, `CardComCabecalho`, `CartaoDeEscolha`, `GrupoDeCartoesDeEscolha`, `Switch` | 10 |
| `AuthTemplate`<br>3. Entrar e criar conta (loja parceira) | Templates › Entrar e criar conta (`templates#template-auth`) | [src/app/components/showcase/TemplatesShowcase.tsx:360](src/app/components/showcase/TemplatesShowcase.tsx#L360) | `Button`, `Campo`, `Checkbox`, `EstadoFinal`, `LinkDeTexto`, `ListaDeVantagens`, `MolduraDeConta` | 0 |
| `TeamTemplate` | Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) | [src/app/components/showcase/TemplatesShowcase.tsx:481](src/app/components/showcase/TemplatesShowcase.tsx#L481) | `AcoesDoCard`, `Button`, `CabecalhoDaPagina`, `CardComCabecalho`, `Dica`, `SegmentedControl` | 13 |
| `InboxTemplate` | Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) | [src/app/components/showcase/TemplatesShowcase.tsx:742](src/app/components/showcase/TemplatesShowcase.tsx#L742) | `AbasDaPagina`, `CabecalhoDaPagina`, `CardComCabecalho` | 10 |
| `PricingTemplate` | Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) | [src/app/components/showcase/TemplatesShowcase.tsx:920](src/app/components/showcase/TemplatesShowcase.tsx#L920) | `CabecalhoDaPagina`, `CardDePreco`, `GradeDeCards`, `SegmentedControl` | 3 |
| `ContactTemplate` | Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) | [src/app/components/showcase/TemplatesShowcase.tsx:1018](src/app/components/showcase/TemplatesShowcase.tsx#L1018) | `AcoesDoCard`, `Button`, `CabecalhoDaPagina`, `CardComCabecalho`, `Checkbox` | 5 |
| `LandingTemplate` | Templates › Landing page para parceiros (`templates#template-landing`) | [src/app/components/showcase/TemplatesShowcase.tsx:1407](src/app/components/showcase/TemplatesShowcase.tsx#L1407) | `Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger`, `Campo`, `Checkbox`, `ConteudoDaDicaDeGrafico`, `GradeDeCards` +3 | 77 |

### 2.2 Padrões nas páginas de componentes (62)

Peças de interface (cards, painéis, menus, controles) desenhadas à mão dentro das páginas de componentes. São as primeiras candidatas a virar componente.

| Padrão | Onde ver | Arquivo | Usa do DS | Marcação à mão |
|---|---|---|---|---|
| `MolduraDoPainel`<br>Moldura (janela) do protótipo | Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) (+2) | [src/app/components/showcase/PainelTemplates.tsx:98](src/app/components/showcase/PainelTemplates.tsx#L98) |  | 6 |
| `ConteudoDoMenu` | Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) (+2) | [src/app/components/showcase/PainelTemplates.tsx:128](src/app/components/showcase/PainelTemplates.tsx#L128) | `CardDePlano`, `GrupoDoMenu`, `ItemDoMenu`, `NavDoMenu`, `SeletorDeLoja`, `TopoDoMenu` | 1 |
| `MenuDeNotificacoes` | Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) (+2) | [src/app/components/showcase/PainelTemplates.tsx:170](src/app/components/showcase/PainelTemplates.tsx#L170) | `BotaoDeNotificacoes`, `DropdownMenu`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuTrigger` | 6 |
| `PrototipoDoPainel` | Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) (+2) | [src/app/components/showcase/PainelTemplates.tsx:254](src/app/components/showcase/PainelTemplates.tsx#L254) | `AnelDePontuacao`, `BannerPromocional`, `BarraSuperiorDoPainel`, `BotaoDeNotificacoes`, `CabecalhoDaPagina`, `CampoDeBuscaGlobal`, `CardDePlano`, `CardDoPainel` +38 | 7 |
| `PaginaInicio`<br>Páginas | Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) (+2) | [src/app/components/showcase/PainelTemplates.tsx:366](src/app/components/showcase/PainelTemplates.tsx#L366) | `AnelDePontuacao`, `BannerPromocional`, `CabecalhoDaPagina`, `CardDoPainel`, `CardIndicador`, `CarrosselDeDicas`, `FaixaDeBeneficios`, `GradeDeCards` +10 | 1 |
| `PaginaEmBreve` | Templates › Painel de gestão (protótipo) (`templates#template-dashboard`) (+2) | [src/app/components/showcase/PainelTemplates.tsx:582](src/app/components/showcase/PainelTemplates.tsx#L582) | `CabecalhoDaPagina` | 3 |
| `DemoBotoesFlutuantes`<br>Botões flutuantes no celular: página rolada até o fim, com a barra de ação e o Voltar ao topo. | Templates › Botões flutuantes (`templates#template-flutuantes`) | [src/app/components/showcase/TemplatesShowcase.tsx:1179](src/app/components/showcase/TemplatesShowcase.tsx#L1179) | `BarraFixaDoCelular`, `VoltarAoTopo` | 1 |
| `AberturaDeDesempenho`<br>Abertura de uma página de desempenho: página de exemplo inteira, com dados fictícios e genéricos. Nomes, regras e textos de cada programa vêm do produto. | Padrões do produto › Abertura de página de desempenho (`produto#produto-abertura-desempenho`) | [src/app/components/showcase/AberturaDeDesempenho.tsx:39](src/app/components/showcase/AberturaDeDesempenho.tsx#L39) | `BadgeDeFaixa`, `Button`, `CabecalhoComIlustracao`, `CardComCabecalho`, `CardDeInformacao`, `CardDeNota`, `FaixaDeBeneficios`, `IconeEstrela` +4 | 6 |
| `CadastroEmEtapasDemo` | Padrões do produto › Cadastro do lojista (`produto#produto-cadastro`) | [src/app/components/showcase/CadastroEmEtapasDemo.tsx:206](src/app/components/showcase/CadastroEmEtapasDemo.tsx#L206) | `Alert`, `AlertDescription`, `AlertTitle`, `BarraDaEtapa`, `BlocoDeRevisao`, `Button`, `CampoDeCep`, `CampoDeEmail` +22 | 2 |
| `CombinacoesDoCadastro` | Padrões do produto › Cadastro do lojista (`produto#produto-cadastro`) | [src/app/components/showcase/CadastroEmEtapasDemo.tsx:796](src/app/components/showcase/CadastroEmEtapasDemo.tsx#L796) | `GradeDeCards` | 4 |
| `VitrineDeExemplo` | Padrões do produto › Vitrine da loja (`produto#produto-vitrine`) | [src/app/components/showcase/ProdutoShowcase.tsx:437](src/app/components/showcase/ProdutoShowcase.tsx#L437) | `BarraDeSelecao`, `CabecalhoDaVitrine`, `ProductCard` | 3 |
| `FormularioDeExemplo`<br>Formulário curto de exemplo, com a linha da ação no fim (Cancelar e Salvar). | Botões › Alinhamento das ações (`buttons#botoes-alinhamento`) | [src/app/components/showcase/shared/AlinhamentoDasAcoesDocs.tsx:34](src/app/components/showcase/shared/AlinhamentoDasAcoesDocs.tsx#L34) | `AcoesDoCard`, `Button`, `Campo` | 1 |
| `CampoComUmaAcao`<br>Um campo só com uma ação: o Campo com `acao` (o botão ao lado; no celular, embaixo). | Botões › Alinhamento das ações (`buttons#botoes-alinhamento`) | [src/app/components/showcase/shared/AlinhamentoDasAcoesDocs.tsx:57](src/app/components/showcase/shared/AlinhamentoDasAcoesDocs.tsx#L57) | `Button`, `Campo` | 1 |
| `MolduraDoExemplo`<br>Moldura de um exemplo ao vivo, com um rótulo opcional. | Botões › Alinhamento das ações (`buttons#botoes-alinhamento`) (+4) | [src/app/components/showcase/shared/DocDeComponente.tsx:98](src/app/components/showcase/shared/DocDeComponente.tsx#L98) |  | 1 |
| `EscolhaEmLista`<br>Escolha com mais de 3 opções nas demonstrações: rótulo em cima e a lista de seleção do DS (Select). | Cards › Testar o vidro (`cards#card-glass-teste`) | [src/app/components/showcase/CardShowcase.tsx:54](src/app/components/showcase/CardShowcase.tsx#L54) | `Select`, `SelectContent`, `SelectItem`, `SelectTrigger`, `SelectValue` | 1 |
| `CenaDoVidro`<br>Cena do seletor: usa o fundo escolhido; fora do seletor, é a cena padrão (GlassScene). | Cards › Vidro: acabamentos (`cards#card-glass`) (+3) | [src/app/components/showcase/CardShowcase.tsx:141](src/app/components/showcase/CardShowcase.tsx#L141) | `DoodleTexture`, `GlassScene` | 2 |
| `GlassTestCard`<br>Card de teste: título e subtítulo reais sobre o vidro, com avaliação de contraste (WCAG AA) e alerta dentro do card quando a configuração compromete a acessibilidade. | Cards › Vidro: acabamentos (`cards#card-glass`) (+2) | [src/app/components/showcase/CardShowcase.tsx:203](src/app/components/showcase/CardShowcase.tsx#L203) | `GlassCard` | 1 |
| `GlassFinishPicker` | Cards › Testar o vidro (`cards#card-glass-teste`) | [src/app/components/showcase/CardShowcase.tsx:241](src/app/components/showcase/CardShowcase.tsx#L241) | `Button`, `DoodleTexture`, `GlassCard`, `GlassScene`, `GradeDeCards`, `SegmentedControl`, `Select`, `SelectContent` +4 | 2 |
| `DemoCarrosselDeDicas` | Cards › Card de dica (`cards#card-dica`) | [src/app/components/showcase/CardShowcase.tsx:350](src/app/components/showcase/CardShowcase.tsx#L350) | `Button`, `CardDoPainel`, `CarrosselDeDicas` | 1 |
| `CardPorFundo` | Cards › Por fundo (`cards#card-fundos`) | [src/app/components/showcase/CardShowcase.tsx:393](src/app/components/showcase/CardShowcase.tsx#L393) | `Button`, `Card` | 2 |
| `DemoMesmaAltura`<br>Dois cards lado a lado; o interruptor põe muito conteúdo no segundo e a GradeDeCards troca para um por linha. | Cards › Mesma altura ou um por linha (`cards#card-mesma-altura`) | [src/app/components/showcase/CardShowcase.tsx:418](src/app/components/showcase/CardShowcase.tsx#L418) | `Badge`, `Button`, `Card`, `CardContent`, `CardDescription`, `CardFooter`, `CardHeader`, `CardMidia` +4 | 2 |
| `CardDeExemplo`<br>Card pequeno dos exemplos certo e errado. | Cards › Mesma altura ou um por linha (`cards#card-mesma-altura`) | [src/app/components/showcase/CardShowcase.tsx:490](src/app/components/showcase/CardShowcase.tsx#L490) | `Button`, `Card`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle` | 1 |
| `ShineBorderConteudo`<br>Shine Border: velocidades, combinações de cor, tokens e acessibilidade (usado na página Cards). | Cards › Mesma altura ou um por linha (`cards#card-mesma-altura`) | [src/app/components/showcase/MotionShowcase.tsx:1996](src/app/components/showcase/MotionShowcase.tsx#L1996) | `ShineBorder` | 5 |
| `CardExemplo`<br>Card de exemplo da regra: título, texto e a linha da ação. | Cards › A ação no card (`cards#card-acao`) | [src/app/components/showcase/shared/AcaoNoCardDocs.tsx:47](src/app/components/showcase/shared/AcaoNoCardDocs.tsx#L47) | `Card`, `CardContent`, `CardDescription`, `CardHeader`, `CardTitle` | 1 |
| `CardDeEtapaExemplo`<br>Card de etapa de cadastro (exemplo das ações em link): título, texto e o rodapé com Voltar e Salvar. | Cards › A ação no card (`cards#card-acao`) | [src/app/components/showcase/shared/AcaoNoCardDocs.tsx:60](src/app/components/showcase/shared/AcaoNoCardDocs.tsx#L60) | `AcoesDoCard`, `Card`, `CardDescription`, `CardHeader`, `CardTitle` | 1 |
| `ContornoRosaNoConvite`<br>Card de convite: ação em contorno rosa | Cards › Card de convite ao parceiro (`cards#card-partner`) | [src/app/components/showcase/shared/RevisaoDosCardsDocs.tsx:574](src/app/components/showcase/shared/RevisaoDosCardsDocs.tsx#L574) | `Button`, `GradeDeCards`, `ItemDaGrade`, `PartnerCard` | 5 |
| `RoscaAntiga`<br>Reprodução da rosca atual do admin, só para comparação (traço grosso, centro com o número de tipos, grafite como série). | Gráficos › Rosca (`graficos#graficos-rosca`) | [src/app/components/showcase/GraficosShowcase.tsx:40](src/app/components/showcase/GraficosShowcase.tsx#L40) |  | 1 |
| `TabelaQueQuebra`<br>Tabela que vira lista no celular (card nunca rola na horizontal): a TabelaAdaptavel do DS. | Gráficos › Como escolher (`graficos#graficos-escolher`) (+1) | [src/app/components/showcase/GraficosShowcase.tsx:390](src/app/components/showcase/GraficosShowcase.tsx#L390) | `TabelaAdaptavel` | 1 |
| `Cartao` | Gráficos › Cores dos gráficos (`graficos#graficos-cores`) (+3) | [src/app/components/showcase/GraficosShowcase.tsx:401](src/app/components/showcase/GraficosShowcase.tsx#L401) |  | 1 |
| `CartaoDoCatalogo`<br>Card do catálogo: nome, componente, quando usar, o gráfico, o cuidado de leitura e Ver dados. | Gráficos › (`graficos#graficos-catalogo-comparacao`) (+5) | [src/app/components/showcase/GraficosShowcase.tsx:626](src/app/components/showcase/GraficosShowcase.tsx#L626) | `TabelaDeDados` | 5 |
| `Familia` | Gráficos › (`graficos#graficos-catalogo-comparacao`) (+5) | [src/app/components/showcase/GraficosShowcase.tsx:660](src/app/components/showcase/GraficosShowcase.tsx#L660) | `GradeDeCards` | 1 |
| `Tag` | Exibição de dados › Linhas com tags e ações (`data#linhas-colunas`) | [src/app/components/showcase/shared/RegraDasLinhas.tsx:45](src/app/components/showcase/shared/RegraDasLinhas.tsx#L45) | `Badge` | 1 |
| `Celular`<br>Moldura com a largura de um celular (360 px), para mostrar a linha como ela fica no telefone. É moldura de aparelho, não card de conteúdo: o par certo/errado fica fora da regra de mesma altura (data-cards-ignorar na grade do par). | Exibição de dados › Linhas com tags e ações (`data#linhas-colunas`) | [src/app/components/showcase/shared/RegraDasLinhas.tsx:57](src/app/components/showcase/shared/RegraDasLinhas.tsx#L57) |  | 3 |
| `ListaCerta`<br>Exemplo certo, com LinhaDeLista: tags e ações numa linha própria embaixo do texto, hover e seleção na linha inteira, sem cantos. | Exibição de dados › Linhas com tags e ações (`data#linhas-colunas`) | [src/app/components/showcase/shared/RegraDasLinhas.tsx:85](src/app/components/showcase/shared/RegraDasLinhas.tsx#L85) | `Badge`, `Checkbox`, `LinhaDeLista` | 2 |
| `ListaErrada`<br>Exemplo errado (o erro que originou a regra): áreas de grid "l1 sit" / "res res" no celular. A segunda linha do texto passa por baixo da tag e da lixeira, e o hover é uma caixa cinza arredondada só no bloco do texto. | Exibição de dados › Linhas com tags e ações (`data#linhas-colunas`) | [src/app/components/showcase/shared/RegraDasLinhas.tsx:130](src/app/components/showcase/shared/RegraDasLinhas.tsx#L130) | `Badge` | 2 |
| `ListaDescricaoLonga` | Exibição de dados › Linhas com tags e ações (`data#linhas-colunas`) | [src/app/components/showcase/shared/RegraDasLinhas.tsx:196](src/app/components/showcase/shared/RegraDasLinhas.tsx#L196) | `Badge`, `LinhaDeLista` | 2 |
| `DemoInfoFechavel` | Feedback › Alerta com ação (`feedback#alerta-com-acao`) | [src/app/components/showcase/AlertaComAcaoShowcase.tsx:65](src/app/components/showcase/AlertaComAcaoShowcase.tsx#L65) | `AlertaComAcao`, `BotaoDoAlerta`, `LinkDoAlerta` | 1 |
| `DemoAbasComContador` | Feedback › Abas com contador (`feedback#abas-contador`) | [src/app/components/showcase/FeedbackShowcase.tsx:174](src/app/components/showcase/FeedbackShowcase.tsx#L174) | `AbasComContador` | 1 |
| `DemoBannerPromocional`<br>Banner promocional | Feedback › Banner promocional (`feedback#banner-promocional`) | [src/app/components/showcase/FeedbackShowcase.tsx:191](src/app/components/showcase/FeedbackShowcase.tsx#L191) | `BannerPromocional`, `IconeModa` | 2 |
| `ClaroEscuro`<br>Duas molduras lado a lado: o tema da página e o escuro (a classe .dark troca os tokens só dentro dela). | Rótulos › (`badges#badges`) (+5) | [src/app/components/showcase/shared/EtiquetasDocs.tsx:62](src/app/components/showcase/shared/EtiquetasDocs.tsx#L62) | `GradeDeCards`, `ItemDaGrade` | 1 |
| `RegraDoIconeComBase` | Ícones › Base do ícone (`icons#icon-base`) | [src/app/components/showcase/shared/RegraDoIconeComBase.tsx:27](src/app/components/showcase/shared/RegraDoIconeComBase.tsx#L27) | `Card`, `GlassCard`, `GlassScene`, `GradeDeCards`, `IconeComBase` | 1 |
| `DrawerDemo`<br>Drawer | Sobreposições | [src/app/components/showcase/OverlaysShowcase.tsx:111](src/app/components/showcase/OverlaysShowcase.tsx#L111) | `Button`, `Sheet`, `SheetContent`, `SheetDescription`, `SheetFooter`, `SheetHeader`, `SheetTitle` | 2 |
| `DataNaJanela`<br>Campo de data dentro de uma janela: o Popover com o Calendar abre ancorado no campo, por cima da janela. | Sobreposições › Diálogos (`overlays#dialogs`) | [src/app/components/showcase/OverlaysShowcase.tsx:305](src/app/components/showcase/OverlaysShowcase.tsx#L305) | `Button`, `Calendar`, `Dialog`, `DialogClose`, `DialogContent`, `DialogDescription`, `DialogFooter`, `DialogTitle` +3 | 1 |
| `Ficha`<br>Quando não usar, variações, estados e acessibilidade de um tipo, em lista de definição. | Sobreposições › 1. Dica curta (`overlays#tooltip-curta`) (+7) | [src/app/components/showcase/shared/TooltipsDocs.tsx:29](src/app/components/showcase/shared/TooltipsDocs.tsx#L29) |  | 1 |
| `Palco` | Sobreposições › 1. Dica curta (`overlays#tooltip-curta`) (+4) | [src/app/components/showcase/shared/TooltipsDocs.tsx:42](src/app/components/showcase/shared/TooltipsDocs.tsx#L42) |  | 1 |
| `DemoCurta`<br>1. Dica curta | Sobreposições › 1. Dica curta (`overlays#tooltip-curta`) | [src/app/components/showcase/shared/TooltipsDocs.tsx:49](src/app/components/showcase/shared/TooltipsDocs.tsx#L49) | `Button`, `Dica` | 1 |
| `DemoInformacional`<br>3. Tooltip informacional | Sobreposições › 3. Tooltip informacional (`overlays#tooltip-informacional`) | [src/app/components/showcase/shared/TooltipsDocs.tsx:107](src/app/components/showcase/shared/TooltipsDocs.tsx#L107) | `Button`, `TooltipInformacional` | 2 |
| `DemoMenuDaConta`<br>6. Tooltip do menu da conta | Sobreposições › 6. Tooltip do menu da conta (`overlays#tooltip-menu-da-conta`) | [src/app/components/showcase/shared/TooltipsDocs.tsx:213](src/app/components/showcase/shared/TooltipsDocs.tsx#L213) | `ItemDaConta`, `MenuDaConta` | 1 |
| `DemoDeEstados` | Janelas e folhas | [src/app/components/showcase/SobreposicoesShowcase.tsx:439](src/app/components/showcase/SobreposicoesShowcase.tsx#L439) | `Alert`, `AlertDescription`, `AlertTitle`, `Button`, `Campo`, `ChipFiltravel`, `EstadoFinal`, `EstadoVazio` +9 | 1 |
| `EsbocoDaAnatomia`<br>Anatomia: a caixa desenhada com as mesmas classes, parada na página | Janelas e folhas | [src/app/components/showcase/SobreposicoesShowcase.tsx:508](src/app/components/showcase/SobreposicoesShowcase.tsx#L508) | `Button`, `Progress`, `Skeleton` | 4 |
| `Miniatura`<br>Miniatura de cada modelo, para o comparativo | Janelas e folhas | [src/app/components/showcase/SobreposicoesShowcase.tsx:536](src/app/components/showcase/SobreposicoesShowcase.tsx#L536) |  | 8 |
| `StorePanelDemo`<br>Variante: formulário "Cadastrar loja" (demonstração) | Painel lateral › Comportamento (`sidepanel#sidepanel-behavior`) (+1) | [src/app/components/showcase/SidePanelShowcase.tsx:29](src/app/components/showcase/SidePanelShowcase.tsx#L29) | `Button`, `Campo`, `CampoDeTelefone`, `SidePanel`, `SidePanelActions`, `SidePanelBody`, `SidePanelClose`, `SidePanelContent` +2 | 5 |
| `PainelDeExemplo`<br>Painel parado, dentro da página, só para mostrar as faixas: role o corpo e veja os campos sumirem no degradê. | Painel lateral › Faixas do cabeçalho e da ação (`sidepanel#sidepanel-faixas`) | [src/app/components/showcase/shared/SecaoFaixasDoPainel.tsx:31](src/app/components/showcase/shared/SecaoFaixasDoPainel.tsx#L31) | `Button`, `Campo`, `GradeDeCampos` | 1 |
| `FluxoDeExemplo`<br>Fluxo de exemplo (um por modelo) | Etapas (Stepper) › Visão geral (`stepper#stepper-demo`) (+1) | [src/app/components/showcase/StepperShowcase.tsx:182](src/app/components/showcase/StepperShowcase.tsx#L182) | `AlertaComAcao`, `AnuncioDeErros`, `BarraDaEtapa`, `BlocoDeRevisao`, `Button`, `Campo`, `CampoDeCep`, `CamposDeUfECidade` +9 | 1 |
| `BarraDeExemplo`<br>Controles: os estados da barra | Etapas (Stepper) › Voltar e Continuar (`stepper#stepper-controles`) | [src/app/components/showcase/StepperShowcase.tsx:319](src/app/components/showcase/StepperShowcase.tsx#L319) |  | 1 |
| `CardComLuzDocs` | Moldura do site › Card com luz (`site#site-card-com-luz`) | [src/app/components/showcase/shared/CardComLuzDocs.tsx:49](src/app/components/showcase/shared/CardComLuzDocs.tsx#L49) | `Card`, `CardContent`, `CardDeFrente`, `CardDescription`, `CardHeader`, `CardTitle`, `GradeDeCards`, `GradeDeFrentes` +1 | 2 |
| `SecaoBeneficiosDosDoisLados` | Moldura do site › Benefícios dos dois lados (`site#site-beneficios`) | [src/app/components/showcase/shared/SecaoBeneficiosDosDoisLados.tsx:22](src/app/components/showcase/shared/SecaoBeneficiosDosDoisLados.tsx#L22) | `BeneficiosDosDoisLados`, `GradeDeCards` | 2 |
| `FundoDeExemplo`<br>Camada de fundo do parallax nas demonstrações: o rosa de destaque com a textura de moda. | Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) (+1) | [src/app/components/showcase/NavegacaoLandingShowcase.tsx:24](src/app/components/showcase/NavegacaoLandingShowcase.tsx#L24) | `DoodleTexture`, `Parallax` | 1 |
| `CaixaDeRolagem`<br>Caixa de demonstração com rolagem própria (região rolável, alcançável pelo teclado). | Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) (+5) | [src/app/components/showcase/NavegacaoLandingShowcase.tsx:52](src/app/components/showcase/NavegacaoLandingShowcase.tsx#L52) |  | 2 |
| `Recheio`<br>Blocos neutros para dar rolagem às demonstrações (decorativos). | Navegação de landing page › Parallax (`navegacao-landing#nav-parallax`) (+1) | [src/app/components/showcase/NavegacaoLandingShowcase.tsx:104](src/app/components/showcase/NavegacaoLandingShowcase.tsx#L104) |  | 2 |
| `Palco`<br>Palco cinza das demonstrações: a cápsula branca flutua sobre um fundo cinza claro. | Campos e formulários › Campo com botão (`campos#campo-com-botao`) | [src/app/components/showcase/shared/SecaoCampoComBotao.tsx:18](src/app/components/showcase/shared/SecaoCampoComBotao.tsx#L18) |  | 1 |
| `DemoDoCursor` | Demonstrações animadas › Cursor de demonstração (`demonstracoes#cursor-de-demonstracao`) | [src/app/components/showcase/DemonstracoesShowcase.tsx:21](src/app/components/showcase/DemonstracoesShowcase.tsx#L21) | `Button`, `CursorDeDemonstracao`, `Input` | 2 |

### 2.3 Demonstrações nas páginas de fundamentos e diretrizes (59)

Exemplos que ilustram uma regra (usabilidade, acessibilidade, movimento, marca, tokens). Normalmente não vão para o produto como estão; servem de referência de comportamento.

| Padrão | Onde ver | Arquivo | Usa do DS | Marcação à mão |
|---|---|---|---|---|
| `LogoCard`<br>Card de logo | Marca › Assinatura horizontal (`brand#brand-assinatura`) (+3) | [src/app/components/showcase/BrandShowcase.tsx:92](src/app/components/showcase/BrandShowcase.tsx#L92) | `Dica` | 3 |
| `ColorChip`<br>Amostra de cor | Marca › Identidade cromática (`brand#brand-paleta`) | [src/app/components/showcase/BrandShowcase.tsx:124](src/app/components/showcase/BrandShowcase.tsx#L124) |  | 2 |
| `RuleCard`<br>Certo / Errado | Marca › Regras para crescer (`brand#brand-regras`) | [src/app/components/showcase/BrandShowcase.tsx:153](src/app/components/showcase/BrandShowcase.tsx#L153) |  | 2 |
| `EmptyStateMock`<br>Esqueleto de estado vazio (web e mobile) com a ilustração no lugar: textos são marcadores, não copy do produto. | Mascote & Ilustrações › Estados vazios (`ilustracoes#mascote-estados-vazios`) (+1) | [src/app/components/showcase/IllustrationsShowcase.tsx:157](src/app/components/showcase/IllustrationsShowcase.tsx#L157) | `Button`, `EstadoVazio` | 5 |
| `IllustrationCard` | Mascote & Ilustrações › Estados vazios (`ilustracoes#mascote-estados-vazios`) (+1) | [src/app/components/showcase/IllustrationsShowcase.tsx:175](src/app/components/showcase/IllustrationsShowcase.tsx#L175) | `Button`, `EstadoVazio`, `GradeDeCards`, `ItemDaGrade` | 1 |
| `DemoDoGrid`<br>Demonstração do grid: as colunas, a margem e a calha da tela escolhida, em escala dentro da página. | Grid e espaçamento › Grid de colunas (`grid#grid-colunas`) | [src/app/components/showcase/GridShowcase.tsx:32](src/app/components/showcase/GridShowcase.tsx#L32) |  | 3 |
| `Bloco`<br>Exemplo de composição sobre o grid: blocos com span por tela. | Grid e espaçamento › Como usar (`grid#grid-uso`) | [src/app/components/showcase/GridShowcase.tsx:56](src/app/components/showcase/GridShowcase.tsx#L56) |  | 1 |
| `PaginaAbaixoDoCabecalho` | Grid e espaçamento › Espaço abaixo do cabeçalho (`grid#grid-cabecalho`) (+1) | [src/app/components/showcase/shared/PaginaAbaixoDoCabecalho.tsx:25](src/app/components/showcase/shared/PaginaAbaixoDoCabecalho.tsx#L25) | `Button`, `CabecalhoDoSite`, `PaginaDeErro`, `SegmentedControl` | 2 |
| `TargetDemo`<br>Touch targets | Usabilidade › Tamanho de alvo (`usability#ux-targets`) | [src/app/components/showcase/UsabilityShowcase.tsx:18](src/app/components/showcase/UsabilityShowcase.tsx#L18) |  | 1 |
| `UndoDemo` | Usabilidade › Ações destrutivas (`usability#ux-destructive`) | [src/app/components/showcase/UsabilityShowcase.tsx:83](src/app/components/showcase/UsabilityShowcase.tsx#L83) |  | 6 |
| `StatesDemo` | Usabilidade › Estados de conteúdo (`usability#ux-states`) | [src/app/components/showcase/UsabilityShowcase.tsx:147](src/app/components/showcase/UsabilityShowcase.tsx#L147) | `Button`, `EstadoVazio` | 4 |
| `HierarchyDemo`<br>Button hierarchy | Usabilidade › Hierarquia de ações (`usability#ux-hierarchy`) | [src/app/components/showcase/UsabilityShowcase.tsx:218](src/app/components/showcase/UsabilityShowcase.tsx#L218) | `Button` | 1 |
| `ContrastTable` | Acessibilidade › Contraste (`accessibility#a11y-contrast`) | [src/app/components/showcase/AccessibilityShowcase.tsx:73](src/app/components/showcase/AccessibilityShowcase.tsx#L73) |  | 3 |
| `ContrastChecker` | Acessibilidade › Contraste (`accessibility#a11y-contrast`) | [src/app/components/showcase/AccessibilityShowcase.tsx:127](src/app/components/showcase/AccessibilityShowcase.tsx#L127) |  | 1 |
| `FocusDemo`<br>Focus | Acessibilidade › Foco (`accessibility#a11y-focus`) | [src/app/components/showcase/AccessibilityShowcase.tsx:190](src/app/components/showcase/AccessibilityShowcase.tsx#L190) | `Button` | 1 |
| `TabsDemo`<br>Keyboard: roving tablist | Acessibilidade › Teclado (`accessibility#a11y-keyboard`) | [src/app/components/showcase/AccessibilityShowcase.tsx:214](src/app/components/showcase/AccessibilityShowcase.tsx#L214) |  | 2 |
| `MotionDemo`<br>Motion | Acessibilidade › Movimento (`accessibility#a11y-motion`) | [src/app/components/showcase/AccessibilityShowcase.tsx:332](src/app/components/showcase/AccessibilityShowcase.tsx#L332) |  | 2 |
| `Checklist` | Acessibilidade › Lista de verificação (checklist) (`accessibility#a11y-checklist`) | [src/app/components/showcase/AccessibilityShowcase.tsx:383](src/app/components/showcase/AccessibilityShowcase.tsx#L383) |  | 2 |
| `Descoberta` | Tom de voz | [src/app/components/showcase/EscritaDeInteligencia.tsx:32](src/app/components/showcase/EscritaDeInteligencia.tsx#L32) |  | 4 |
| `EscritaDeInteligencia` | Tom de voz | [src/app/components/showcase/EscritaDeInteligencia.tsx:75](src/app/components/showcase/EscritaDeInteligencia.tsx#L75) | `Dica`, `GradeDeCards` | 8 |
| `GradientControls`<br>Inline control panel — lives inside the card, outside the preview | Fundos › Gradiente animado (`backgrounds#gradient-anim-bg`) | [src/app/components/showcase/BackgroundsShowcase.tsx:139](src/app/components/showcase/BackgroundsShowcase.tsx#L139) | `Badge`, `Button`, `Dica` | 1 |
| `GradientAnimCard`<br>Dedicated card for Gradient Animation — combines preview + controls + docs | Fundos › Gradiente animado (`backgrounds#gradient-anim-bg`) | [src/app/components/showcase/BackgroundsShowcase.tsx:192](src/app/components/showcase/BackgroundsShowcase.tsx#L192) | `Badge`, `Button`, `Dica`, `GradienteAnimado`, `SegmentedControl` | 3 |
| `CanvasRevealCard`<br>Cards com revelação em canvas (usado na página Cards › Animação). | Fundos | [src/app/components/showcase/BackgroundsShowcase.tsx:486](src/app/components/showcase/BackgroundsShowcase.tsx#L486) | `SegmentedControl` | 4 |
| `BigBangCard`<br>BIG BANG CARD — previews with controls | Fundos › Vórtice (`backgrounds#vortex-bg`) | [src/app/components/showcase/BackgroundsShowcase.tsx:1096](src/app/components/showcase/BackgroundsShowcase.tsx#L1096) | `SegmentedControl` | 3 |
| `BgLinesCard`<br>BG LINES CARD — previews with controls | Fundos › Linhas de fundo (`backgrounds#bg-lines-bg`) | [src/app/components/showcase/BackgroundsShowcase.tsx:1163](src/app/components/showcase/BackgroundsShowcase.tsx#L1163) | `SegmentedControl` | 3 |
| `EffectCard` | Fundos | [src/app/components/showcase/BackgroundsShowcase.tsx:1376](src/app/components/showcase/BackgroundsShowcase.tsx#L1376) | `SegmentedControl` | 3 |
| `DoodleTextureCard`<br>DOODLE TEXTURE — textura de ícones de traço | Fundos › Textura doodle (`backgrounds#doodle-bg`) | [src/app/components/showcase/BackgroundsShowcase.tsx:1510](src/app/components/showcase/BackgroundsShowcase.tsx#L1510) | `Button`, `DoodleTexture`, `SegmentedControl` | 7 |
| `SecaoGradienteAnimadoUso`<br>Gradiente animado: regras, uso nas telas de conta, código e tokens. | Fundos › Gradiente animado (`backgrounds#gradient-anim-bg`) | [src/app/components/showcase/BackgroundsShowcase.tsx:1805](src/app/components/showcase/BackgroundsShowcase.tsx#L1805) | `Button`, `Campo`, `Dica`, `MolduraDeConta` | 1 |
| `SpringPlayground` | Movimento › Física de mola (`motion#spring`) | [src/app/components/showcase/MotionShowcase.tsx:310](src/app/components/showcase/MotionShowcase.tsx#L310) |  | 3 |
| `MagneticButton` | Movimento › Interações de hover (`motion#hover`) | [src/app/components/showcase/MotionShowcase.tsx:609](src/app/components/showcase/MotionShowcase.tsx#L609) |  | 1 |
| `DemoCarregando`<br>Carregamento de página (componente Carregando): como aparece e o aviso de demora, sem esperar 10 s. | Movimento › Loaders e progresso (`motion#loaders`) | [src/app/components/showcase/MotionShowcase.tsx:944](src/app/components/showcase/MotionShowcase.tsx#L944) | `Button`, `Carregando` | 2 |
| `StepIndicator` | Movimento › Loaders e progresso (`motion#loaders`) | [src/app/components/showcase/MotionShowcase.tsx:967](src/app/components/showcase/MotionShowcase.tsx#L967) |  | 3 |
| `DurationBars` | Movimento › Tokens de movimento (`motion#motion-tokens`) | [src/app/components/showcase/MotionShowcase.tsx:1132](src/app/components/showcase/MotionShowcase.tsx#L1132) |  | 1 |
| `OrbitCanvas` | Movimento › Círculos orbitais (`motion#orbiting-circles`) | [src/app/components/showcase/MotionShowcase.tsx:1479](src/app/components/showcase/MotionShowcase.tsx#L1479) |  | 1 |
| `AvatarOrbitCanvas` | Movimento › Círculos orbitais (`motion#orbiting-circles`) | [src/app/components/showcase/MotionShowcase.tsx:1622](src/app/components/showcase/MotionShowcase.tsx#L1622) | `DicaDeAvatar` | 1 |
| `WobbleCardConteudo`<br>Card com wobble: demonstração com controles (usada na página Cards). | Movimento | [src/app/components/showcase/MotionShowcase.tsx:1892](src/app/components/showcase/MotionShowcase.tsx#L1892) |  | 5 |
| `Segmentado`<br>Controles da demonstração com os componentes do DS: até 3 opções, Controle segmentado; mais que isso, lista de seleção (Select), que cabe em qualquer largura. O interruptor é o Switch. | Header global | [src/app/components/showcase/HeaderShowcase.tsx:103](src/app/components/showcase/HeaderShowcase.tsx#L103) | `Select`, `SelectContent`, `SelectItem`, `SelectTrigger`, `SelectValue` | 1 |
| `Capa`<br>Fundos por trás do header | Header global | [src/app/components/showcase/HeaderShowcase.tsx:150](src/app/components/showcase/HeaderShowcase.tsx#L150) | `GradienteAnimado` | 4 |
| `DemoHeader`<br>Demonstração: janela com rolagem própria | Header global | [src/app/components/showcase/HeaderShowcase.tsx:174](src/app/components/showcase/HeaderShowcase.tsx#L174) | `GradienteAnimado` | 39 |
| `CardOpcao`<br>Cards de explicação, com atalho para a demonstração | Header global | [src/app/components/showcase/HeaderShowcase.tsx:561](src/app/components/showcase/HeaderShowcase.tsx#L561) | `AcoesDoCard` | 3 |
| `PartesDoComponente`<br>As partes da página de um componente, na ordem padrão, com o índice "Nesta página" no topo. prefixo: o começo das âncoras de cada parte (por exemplo, "header-global-landing" → "header-global-landing-anatomia"). | Header global › Header global (`header-global#header-global`) (+3) | [src/app/components/showcase/shared/DocDeComponente.tsx:49](src/app/components/showcase/shared/DocDeComponente.tsx#L49) |  | 2 |
| `ContextosDeUso`<br>Contextos de uso: onde usar (com ícone) e, em separado, onde não usar. | Header global › Header global (`header-global#header-global`) (+3) | [src/app/components/showcase/shared/DocDeComponente.tsx:108](src/app/components/showcase/shared/DocDeComponente.tsx#L108) | `IconeComBase` | 2 |
| `AnatomiaInterativa`<br>Anatomia: o exemplo ao vivo e a lista numerada das partes. Ao apontar (mouse ou foco) uma parte da lista, ela ganha um contorno no exemplo; no toque, um toque fixa o destaque e outro solta. | Header global › Header global (`header-global#header-global`) (+3) | [src/app/components/showcase/shared/DocDeComponente.tsx:162](src/app/components/showcase/shared/DocDeComponente.tsx#L162) |  | 3 |
| `TabelaDeAtributos`<br>Tabela de atributos: nome, uso (obrigatório, opcional, condicional), o que faz e o padrão. Vira lista no celular. | Header global › Header global (`header-global#header-global`) (+3) | [src/app/components/showcase/shared/DocDeComponente.tsx:237](src/app/components/showcase/shared/DocDeComponente.tsx#L237) | `ChipDeEstado`, `TabelaAdaptavel` | 1 |
| `ListaVerificada`<br>Lista com marca de verificação (acessibilidade, especificações curtas). | Header global › Header global (`header-global#header-global`) (+3) | [src/app/components/showcase/shared/DocDeComponente.tsx:269](src/app/components/showcase/shared/DocDeComponente.tsx#L269) |  | 1 |
| `TabelaDeCombinacoes`<br>Combinações: cada linha diz quais atributos andam juntos e para que serve. | Header global › Header global (`header-global#header-global`) (+3) | [src/app/components/showcase/shared/DocDeComponente.tsx:284](src/app/components/showcase/shared/DocDeComponente.tsx#L284) |  | 2 |
| `MenuDeExemplo`<br>Menu de exemplo: grupos, contador, grupo que abre e fecha, divisor e card de ajuda. | Menu lateral › Menu lateral (`menu-lateral#menu-lateral`) | [src/app/components/showcase/MenuLateralShowcase.tsx:24](src/app/components/showcase/MenuLateralShowcase.tsx#L24) | `CardDeAjuda`, `DivisorDoMenu`, `GrupoDoMenu`, `ItemDoMenu`, `MenuLateral`, `MenuLateralProvider`, `NavDoMenu`, `TopoDoMenu` | 1 |
| `ExemploMenuRecolhivel`<br>Exemplo da moldura do painel, igual à do site do design system: barra superior branca de ponta a ponta (logo à esquerda, perfil à direita); embaixo, o menu lateral com o botão "≡ Menu" no topo, que recolhe e expande. | Menu lateral › Menu lateral (`menu-lateral#menu-lateral`) (+1) | [src/app/components/showcase/OverlaysShowcase.tsx:180](src/app/components/showcase/OverlaysShowcase.tsx#L180) | `BarraSuperiorDoPainel`, `GatilhoDaConta`, `GrupoDoMenu`, `ItemDoMenu`, `MenuLateral`, `MenuLateralProvider`, `NavDoMenu`, `TopoDoMenu` | 4 |
| `ExemploPadrao` | Cabeçalho interno › Cabeçalho interno (`cabecalho-interno#cabecalho-interno`) | [src/app/components/showcase/CabecalhoInternoShowcase.tsx:38](src/app/components/showcase/CabecalhoInternoShowcase.tsx#L38) | `AbasDaPagina`, `CabecalhoDaPagina` | 1 |
| `ExemploTematico` | Cabeçalho interno › Cabeçalho interno (`cabecalho-interno#cabecalho-interno`) | [src/app/components/showcase/CabecalhoInternoShowcase.tsx:68](src/app/components/showcase/CabecalhoInternoShowcase.tsx#L68) | `AbasDaPagina`, `CabecalhoDaPagina`, `IlustracaoEstrela` | 1 |
| `ExemploOpcaoA`<br>Cabeçalho da página fora do card (título, descrição e abas); conteúdo em cards com cabeçalho de ícone, um card por assunto. Sem linhas desnecessárias. | Cabeçalho interno › Cabeçalho interno (`cabecalho-interno#cabecalho-interno`) (+1) | [src/app/components/showcase/OverlaysShowcase.tsx:229](src/app/components/showcase/OverlaysShowcase.tsx#L229) | `AbasDaPagina`, `CabecalhoDaPagina`, `CardComCabecalho`, `Switch` | 1 |
| `FundoDaPagina`<br>Fundo da página do painel, onde o cabeçalho fica (sem card em volta). É também o lugar da barra de ações do celular e do tablet (data-destino-da-barra, com o próprio contexto de posição): cada exemplo segue a largura como uma tela de … | Cabeçalho interno | [src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx:81](src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx#L81) |  | 1 |
| `MolduraAjustavel`<br>Moldura de largura ajustável (demonstração): no computador, o controle estreita a área do cabeçalho, para ver a ordem em que ele se ajusta (trilha com 3, 2 e 1 nível e, abaixo de 768 px, as ações logo abaixo do texto). | Cabeçalho interno | [src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx:128](src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx#L128) | `Button`, `Slider` | 1 |
| `MiniaturaDeLargura`<br>Miniatura de uma largura (demonstração): o cabeçalho montado numa largura fixa, como numa tela daquele tamanho, e reduzido para caber no espaço da página. | Cabeçalho interno › Como ele se ajusta à largura (`cabecalho-interno#cabecalho-com-ilustracao-ajuste`) (+1) | [src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx:207](src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx#L207) | `Button`, `Dialog`, `DialogContent`, `DialogDescription`, `DialogHeader`, `DialogTitle`, `DialogTrigger` | 3 |
| `AreaQueArrasta`<br>Área da janela ampliada que rola para os lados: com o dedo, a rolagem do próprio aparelho; com o mouse, dá para arrastar (a mão aberta mostra que dá). Recebe o foco (as setas rolam) e tem nome para leitores de tela. | Cabeçalho interno › Como ele se ajusta à largura (`cabecalho-interno#cabecalho-com-ilustracao-ajuste`) (+1) | [src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx:290](src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx#L290) |  | 1 |
| `ConteudoDaAba`<br>Conteúdo de exemplo embaixo do cabeçalho (o painel da aba ativa). | Cabeçalho interno | [src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx:318](src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx#L318) | `Card`, `CardContent` | 3 |
| `TelaDeExemplo`<br>Tela de exemplo: o cabeçalho com abas e conteúdo, numa moldura com rolagem própria. A moldura é marcada com data-destino-da-barra (e cria o próprio contexto de posição), então a barra flutuante do celular fica no pé dela. | Cabeçalho interno | [src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx:338](src/app/components/showcase/shared/CabecalhoDaPaginaDocs.tsx#L338) | `AbasDaPagina`, `CabecalhoDaPagina`, `Card`, `CardContent` | 1 |
| `ImagemDeExemplo`<br>Imagem de exemplo (fictícia): um quadro nos tons da marca, no lugar da foto ou ilustração da página. | Hero › Hero (`hero#hero`) | [src/app/components/showcase/HeroShowcase.tsx:26](src/app/components/showcase/HeroShowcase.tsx#L26) |  | 2 |
| `ExemploDeHero`<br>Hero de exemplo, com rolagem própria: selo, título, frase, ação e foto; a seção seguinte fica no branco da aba. | Hero › Hero (`hero#hero`) | [src/app/components/showcase/HeroShowcase.tsx:37](src/app/components/showcase/HeroShowcase.tsx#L37) | `Button`, `CabecalhoDoSite`, `Heading`, `HeroComAba`, `SeloSecao` | 3 |

### 2.4 Seções com marcação feita à mão no próprio corpo (57)

Seções que montam peças direto na página, sem componente local, com 3 ou mais elementos de estilo próprio. Antes de copiar uma delas, confira se a peça já existe na seção 1.

| Seção | Arquivo | Usa do DS | Marcação à mão |
|---|---|---|---|
| Desenvolvimento › Plataformas (`develop#dev-platforms`) | [src/app/components/showcase/DevelopShowcase.tsx:228](src/app/components/showcase/DevelopShowcase.tsx#L228) |  | 3 |
| Marca › Quando usar o símbolo (`brand#brand-uso-simbolo`) | [src/app/components/showcase/BrandShowcase.tsx:329](src/app/components/showcase/BrandShowcase.tsx#L329) |  | 5 |
| Marca › Escala e legibilidade (`brand#brand-responsivo`) | [src/app/components/showcase/BrandShowcase.tsx:387](src/app/components/showcase/BrandShowcase.tsx#L387) |  | 7 |
| Marca › Área de proteção (`brand#brand-respiro`) | [src/app/components/showcase/BrandShowcase.tsx:553](src/app/components/showcase/BrandShowcase.tsx#L553) |  | 6 |
| Fundamentos › Paleta de cores (`colors#colors`) | [src/app/components/showcase/FoundationShowcase.tsx:128](src/app/components/showcase/FoundationShowcase.tsx#L128) |  | 8 |
| Fundamentos › Tipografia (`colors#typography`) | [src/app/components/showcase/FoundationShowcase.tsx:233](src/app/components/showcase/FoundationShowcase.tsx#L233) | `GradeDeCards`, `Heading` | 38 |
| Grid e espaçamento › Ritmo vertical (`grid#grid-ritmo`) | [src/app/components/showcase/GridShowcase.tsx:185](src/app/components/showcase/GridShowcase.tsx#L185) | `GradeDeCards` | 3 |
| Grid e espaçamento › Como usar (`grid#grid-uso`) | [src/app/components/showcase/GridShowcase.tsx:242](src/app/components/showcase/GridShowcase.tsx#L242) |  | 3 |
| Tokens de design › O que são tokens (`tokens#tokens-intro`) | [src/app/components/showcase/TokensShowcase.tsx:115](src/app/components/showcase/TokensShowcase.tsx#L115) | `GradeDeCards`, `ItemDaGrade` | 8 |
| Tokens de design › As três camadas (`tokens#tokens-hierarchy`) | [src/app/components/showcase/TokensShowcase.tsx:205](src/app/components/showcase/TokensShowcase.tsx#L205) |  | 21 |
| Tokens de design › Guia para designers (`tokens#tokens-design`) | [src/app/components/showcase/TokensShowcase.tsx:336](src/app/components/showcase/TokensShowcase.tsx#L336) |  | 3 |
| Tokens de design › IA e tokens (`tokens#tokens-ia`) | [src/app/components/showcase/TokensShowcase.tsx:415](src/app/components/showcase/TokensShowcase.tsx#L415) |  | 8 |
| Tokens de design › Implementação em código (`tokens#tokens-definition`) | [src/app/components/showcase/TokensShowcase.tsx:621](src/app/components/showcase/TokensShowcase.tsx#L621) |  | 12 |
| Tom de voz › Microcopy (`voice#voice-microcopy`) | [src/app/components/showcase/VoiceShowcase.tsx:154](src/app/components/showcase/VoiceShowcase.tsx#L154) |  | 3 |
| Estados de informação › Chip de status (`states#states-componente`) | [src/app/components/showcase/StatesShowcase.tsx:105](src/app/components/showcase/StatesShowcase.tsx#L105) | `StatusChip` | 4 |
| Estados de informação › Tokens (`states#states-tokens`) | [src/app/components/showcase/StatesShowcase.tsx:184](src/app/components/showcase/StatesShowcase.tsx#L184) |  | 3 |
| Fundos › Guia de composição (`backgrounds#section-backgrounds`) | [src/app/components/showcase/BackgroundsShowcase.tsx:1656](src/app/components/showcase/BackgroundsShowcase.tsx#L1656) |  | 8 |
| Movimento › Física de mola (`motion#spring`) | [src/app/components/showcase/MotionShowcase.tsx:271](src/app/components/showcase/MotionShowcase.tsx#L271) | `Button` | 3 |
| Movimento › Stagger e sequências (`motion#stagger`) | [src/app/components/showcase/MotionShowcase.tsx:408](src/app/components/showcase/MotionShowcase.tsx#L408) |  | 3 |
| Movimento › Interações de hover (`motion#hover`) | [src/app/components/showcase/MotionShowcase.tsx:468](src/app/components/showcase/MotionShowcase.tsx#L468) |  | 8 |
| Movimento › Microinterações (`motion#micro`) | [src/app/components/showcase/MotionShowcase.tsx:656](src/app/components/showcase/MotionShowcase.tsx#L656) | `Button` | 6 |
| Movimento › Loaders e progresso (`motion#loaders`) | [src/app/components/showcase/MotionShowcase.tsx:815](src/app/components/showcase/MotionShowcase.tsx#L815) | `BalaoDaConversa`, `Conversa`, `GradeDeCards`, `IndicadorDeDigitacao` | 11 |
| Movimento › Transições de layout (`motion#layout`) | [src/app/components/showcase/MotionShowcase.tsx:1039](src/app/components/showcase/MotionShowcase.tsx#L1039) |  | 6 |
| Movimento › Lista animada (`motion#animated-list`) | [src/app/components/showcase/MotionShowcase.tsx:1323](src/app/components/showcase/MotionShowcase.tsx#L1323) |  | 7 |
| Movimento › Círculos orbitais (`motion#orbiting-circles`) | [src/app/components/showcase/MotionShowcase.tsx:1669](src/app/components/showcase/MotionShowcase.tsx#L1669) |  | 6 |
| Catálogo de componentes › Todos os componentes (`catalogo#catalogo-lista`) | [src/app/components/showcase/CatalogoShowcase.tsx:159](src/app/components/showcase/CatalogoShowcase.tsx#L159) | `Input` | 5 |
| Padrões do produto › Termômetro, selo e relato (`produto#produto-termometro`) | [src/app/components/showcase/ProdutoShowcase.tsx:346](src/app/components/showcase/ProdutoShowcase.tsx#L346) | `BadgeDeFaixa`, `CardIndicador`, `FormularioDeRelato`, `MarcaFind`, `ProgressoDeRequisitos`, `SeloDeReconhecimento`, `Termometro` | 4 |
| Botões › Botão suave (`buttons#botao-suave`) | [src/app/components/showcase/FormShowcase.tsx:208](src/app/components/showcase/FormShowcase.tsx#L208) | `Button`, `Campo` | 5 |
| Cards › Cards aninhados (`cards#card-nested`) | [src/app/components/showcase/CardShowcase.tsx:786](src/app/components/showcase/CardShowcase.tsx#L786) | `Card`, `CardDescription`, `CardTitle`, `GradeDeCards` | 5 |
| Cards › Borda, sombra e raio (`cards#card-layout`) | [src/app/components/showcase/CardShowcase.tsx:837](src/app/components/showcase/CardShowcase.tsx#L837) | `Card`, `DivisorSuave`, `GradeDeCards` | 3 |
| Cards › Vidro no tema escuro (`cards#card-glass-escuro`) | [src/app/components/showcase/CardShowcase.tsx:1012](src/app/components/showcase/CardShowcase.tsx#L1012) | `Card`, `GlassCard`, `GradeDeCards`, `LuzesDifusas` | 6 |
| Cards › Foto e botão (`cards#card-variants`) | [src/app/components/showcase/CardShowcase.tsx:1074](src/app/components/showcase/CardShowcase.tsx#L1074) | `Button`, `Card`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle`, `GradeDeCards`, `ItemDaGrade` | 4 |
| Cards › A ação no card (`cards#card-acao`) | [src/app/components/showcase/shared/AcaoNoCardDocs.tsx:150](src/app/components/showcase/shared/AcaoNoCardDocs.tsx#L150) | `AcoesDoCard`, `BotaoDeAcoes`, `Button`, `Card`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle` +2 | 4 |
| Cards › O divisor (`cards#card-divisor`) | [src/app/components/showcase/shared/RevisaoDosCardsDocs.tsx:85](src/app/components/showcase/shared/RevisaoDosCardsDocs.tsx#L85) | `AcoesDoCard`, `Button`, `Card`, `CardContent`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle` +1 | 3 |
| Cards › Títulos: até duas linhas (`cards#card-titulos`) | [src/app/components/showcase/shared/RevisaoDosCardsDocs.tsx:140](src/app/components/showcase/shared/RevisaoDosCardsDocs.tsx#L140) | `Button`, `Card`, `CardDePromocao`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle`, `GradeDeCards` | 3 |
| Cards › Ícones nos cards (`cards#card-icones`) | [src/app/components/showcase/shared/RevisaoDosCardsDocs.tsx:192](src/app/components/showcase/shared/RevisaoDosCardsDocs.tsx#L192) | `Card`, `CardMidia`, `GradeDeCards`, `IconeComBase`, `ItemDaGrade` | 4 |
| Gráficos › Cores dos gráficos (`graficos#graficos-cores`) | [src/app/components/showcase/GraficosShowcase.tsx:258](src/app/components/showcase/GraficosShowcase.tsx#L258) | `BarrasEmpilhadas100`, `BarrasOrdenadas`, `GradeDeCards`, `GraficoDeLinhas`, `GraficoDeRosca`, `MapaDeCalorMatricial` | 9 |
| Gráficos › Como escolher (`graficos#graficos-escolher`) | [src/app/components/showcase/GraficosShowcase.tsx:824](src/app/components/showcase/GraficosShowcase.tsx#L824) | `GradeDeCards` | 4 |
| Gráficos › Card de insight (`graficos#graficos-insight`) | [src/app/components/showcase/GraficosShowcase.tsx:915](src/app/components/showcase/GraficosShowcase.tsx#L915) | `BarrasOrdenadas`, `BlocoDoInsight`, `CardDeInsight` | 3 |
| Gráficos › Design de inteligência (`graficos#graficos-inteligencia`) | [src/app/components/showcase/GraficosShowcase.tsx:1150](src/app/components/showcase/GraficosShowcase.tsx#L1150) | `BarrasOrdenadas`, `DescobertaVisual` | 3 |
| Exibição de dados › Gráficos (`data#charts`) | [src/app/components/showcase/DataShowcase.tsx:218](src/app/components/showcase/DataShowcase.tsx#L218) | `ConteudoDaDicaDeGrafico` | 3 |
| Exibição de dados › Tabela (`data#table`) | [src/app/components/showcase/DataShowcase.tsx:401](src/app/components/showcase/DataShowcase.tsx#L401) |  | 10 |
| Feedback › Progresso (`feedback#progress`) | [src/app/components/showcase/FeedbackShowcase.tsx:752](src/app/components/showcase/FeedbackShowcase.tsx#L752) | `MolduraDoCadastro` | 4 |
| Feedback › Carregamento (skeleton) (`feedback#skeleton`) | [src/app/components/showcase/FeedbackShowcase.tsx:878](src/app/components/showcase/FeedbackShowcase.tsx#L878) | `Skeleton` | 7 |
| Rótulos › Avatar (`badges#avatar`) | [src/app/components/showcase/FeedbackShowcase.tsx:960](src/app/components/showcase/FeedbackShowcase.tsx#L960) |  | 4 |
| Rótulos › Etiqueta com marcador (`badges#etiqueta-com-marcador`) | [src/app/components/showcase/shared/EtiquetasDocs.tsx:209](src/app/components/showcase/shared/EtiquetasDocs.tsx#L209) | `Badge`, `EtiquetaComMarcador`, `GradeDeCards`, `ItemDaGrade` | 6 |
| Ícones › Tamanhos e cores (`icons#icon-sizes`) | [src/app/components/showcase/IconsShowcase.tsx:134](src/app/components/showcase/IconsShowcase.tsx#L134) |  | 8 |
| Sobreposições › Menu suspenso (dropdown) (`overlays#dropdown`) | [src/app/components/showcase/OverlaysShowcase.tsx:381](src/app/components/showcase/OverlaysShowcase.tsx#L381) | `DropdownMenu`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuSeparator`, `DropdownMenuTrigger` | 4 |
| Sobreposições › Diálogos (`overlays#dialogs`) | [src/app/components/showcase/OverlaysShowcase.tsx:431](src/app/components/showcase/OverlaysShowcase.tsx#L431) | `Calendar`, `Dialog`, `Popover` | 3 |
| Sobreposições › Sanfona (accordion) (`overlays#accordion`) | [src/app/components/showcase/OverlaysShowcase.tsx:518](src/app/components/showcase/OverlaysShowcase.tsx#L518) | `Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger` | 8 |
| Header global › Logo no celular (`header-global#header-logo-celular`) | [src/app/components/showcase/shared/LogoNoCelularDocs.tsx:23](src/app/components/showcase/shared/LogoNoCelularDocs.tsx#L23) | `AlternadorCompacto` | 3 |
| Cabeçalho interno › Cabeçalho com ilustração (`cabecalho-interno#cabecalho-com-ilustracao`) | [src/app/components/showcase/AberturaDeDesempenho.tsx:168](src/app/components/showcase/AberturaDeDesempenho.tsx#L168) | `CabecalhoComIlustracao`, `IlustracaoEstrela` | 3 |
| Etapas (Stepper) › Voltar e Continuar (`stepper#stepper-controles`) | [src/app/components/showcase/StepperShowcase.tsx:778](src/app/components/showcase/StepperShowcase.tsx#L778) | `BarraDaEtapa`, `Campo`, `EtapaDoCadastro`, `MolduraDoCadastro` | 3 |
| Moldura do site › Botão do WhatsApp (`site#site-botao-whatsapp`) | [src/app/components/showcase/shared/SecoesRedesEDestaques.tsx:242](src/app/components/showcase/shared/SecoesRedesEDestaques.tsx#L242) | `AvisoDoWhatsApp`, `BotaoWhatsApp`, `Button` | 10 |
| Navegação de landing page › Página de exemplo (`navegacao-landing#nav-exemplo`) | [src/app/components/showcase/NavegacaoLandingShowcase.tsx:290](src/app/components/showcase/NavegacaoLandingShowcase.tsx#L290) | `CurvaSecao`, `HeroComAba`, `MenuDeAncoras`, `ProgressoDeLeitura`, `SecaoFixa`, `SurgirAoRolar` | 5 |
| Navegação de landing page › Curva entre seções (`navegacao-landing#nav-curva`) | [src/app/components/showcase/NavegacaoLandingShowcase.tsx:353](src/app/components/showcase/NavegacaoLandingShowcase.tsx#L353) | `CurvaSecao` | 4 |
| Navegação de landing page › Menu de âncoras (`navegacao-landing#nav-menu-ancoras`) | [src/app/components/showcase/NavegacaoLandingShowcase.tsx:453](src/app/components/showcase/NavegacaoLandingShowcase.tsx#L453) | `CabecalhoDoSite`, `MenuDeAncoras` | 4 |

## 3. Tokens

Todos em [src/styles/theme.css](src/styles/theme.css). No código, use sempre o token (classe do Tailwind ou `var(--token)`), nunca o valor solto. 

**Cor principal: qual token usar** (claro → escuro)

- `--primary`: `--pink-550 (#E8004E)` — botão principal: texto branco 4,6:1 (AA para texto normal)
- `--primary-hover`: `--pink-575 (#D20648)` — texto branco 5,4:1
- `--primary-foreground`: `#FFFFFF`
- `--primary-destaque`: `--pink-500 (#FC0256)` — texto grande: 5,3:1 sobre grafite-950
- `--primary-text`: `--pink-600 (#BC0A41)` → `--pink-300 (#F78BA7)` — texto colorido pequeno: links, item ativo, chips, rótulos
- `--primary-muted`: `--pink-100 (#FEDFE6)` → `rgba(252, 2, 86, 0.16)` — #FEDFE6 (antes #FFE6EE, 10% de pink-500 sobre branco)
- `--primary-muted-foreground`: `--pink-600 (#BC0A41)` → `--pink-300 (#F78BA7)` — pink para texto corrido: 6,4:1 sobre branco, 5,2:1 sobre --primary-muted
- `--ring`: `--foco-contorno (#19191C)`

### 3.1 Escalas de cor (primitivas)

Primitivas: servem de base para os tokens semânticos. Em componentes, prefira os semânticos (3.2).

- **graphite:** 50 `#F6F6F7` · 100 `#E9E9EC` · 200 `#D4D4D9` · 300 `#B3B3BC` · 400 `#888896` · 500 `#696977` · 600 `#51515C` · 700 `#3E3E46` · 800 `#2C2C33` · 900 `#19191C` · 950 `#000000`
- **pink:** 50 `#FFF2F5` · 100 `#FEDFE6` · 200 `#FBBACB` · 300 `#F78BA7` · 400 `#F34E7C` · 500 `#FC0256` · 550 `#E8004E` · 575 `#D20648` · 600 `#BC0A41` · 700 `#950333` · 800 `#6F0427` · 900 `#4C071D` · 950 `#2B0813`
  - `--pink-500`: rosa-cereja do lenço do gato: cor principal; texto branco só 3,98:1, então nunca leva texto branco
  - `--pink-550`: botão principal: texto branco 4,6:1
  - `--pink-575`: hover do botão principal: entre 550 e 600, ainda cereja; texto branco 5,4:1
  - `--pink-600`: texto colorido pequeno (links, item ativo, chips): 6,4:1 sobre branco

### 3.2 Cores semânticas (use estas no código)

| Token | Claro | Escuro | Papel |
|---|---|---|---|
| `--gradiente-animado-base` | `--muted (#F6F6F7)` | `--background (#000000)` |  |
| `--gradiente-animado-1` | `color-mix(in srgb, var(--graphite-300) 40%, transparent)` | `color-mix(in srgb, var(--graphite-600) 40%, transparent)` |  |
| `--gradiente-animado-2` | `#FFFFFF` | `--graphite-900 (#19191C)` |  |
| `--gradiente-animado-3` | `color-mix(in srgb, var(--graphite-200) 65%, transparent)` | `color-mix(in srgb, var(--graphite-700) 65%, transparent)` |  |
| `--gradiente-animado-4` | `--graphite-100 (#E9E9EC)` | `--graphite-800 (#2C2C33)` |  |
| `--gradiente-animado-5` | `color-mix(in srgb, #FFFFFF 90%, transparent)` | `color-mix(in srgb, var(--graphite-900) 90%, transparent)` |  |
| `--gradiente-animado-6` | `color-mix(in srgb, var(--graphite-300) 35%, transparent)` | `color-mix(in srgb, var(--graphite-600) 35%, transparent)` |  |
| `--background` | `#FFFFFF` | `--graphite-950 (#000000)` |  |
| `--foreground` | `--graphite-950 (#000000)` | `#F6F6F7` |  |
| `--foreground-muted` | `--graphite-500 (#696977)` | `--graphite-300 (#B3B3BC)` |  |
| `--foreground-subtle` | `--graphite-400 (#888896)` | igual |  |
| `--primary` | `--pink-550 (#E8004E)` | igual | botão principal: texto branco 4,6:1 (AA para texto normal) |
| `--primary-hover` | `--pink-575 (#D20648)` | igual | texto branco 5,4:1 |
| `--primary-foreground` | `#FFFFFF` | igual |  |
| `--primary-sutil` | `#FFF5F8` | `rgba(252, 2, 86, 0.08)` |  |
| `--primary-suave` | `#FFECF0` | `rgba(252, 2, 86, 0.12)` |  |
| `--primary-muted` | `--pink-100 (#FEDFE6)` | `rgba(252, 2, 86, 0.16)` | #FEDFE6 (antes #FFE6EE, 10% de pink-500 sobre branco) |
| `--primary-muted-foreground` | `--pink-600 (#BC0A41)` | `--pink-300 (#F78BA7)` | pink para texto corrido: 6,4:1 sobre branco, 5,2:1 sobre --primary-muted |
| `--primary-text` | `--pink-600 (#BC0A41)` | `--pink-300 (#F78BA7)` | texto colorido pequeno: links, item ativo, chips, rótulos |
| `--primary-destaque` | `--pink-500 (#FC0256)` | igual | texto grande: 5,3:1 sobre grafite-950 |
| `--surface-tint` | `--brand-rose (#FFF2F5)` | `rgba(252, 2, 86, 0.08)` | Rosa Claro: cards e faixas de apoio |
| `--etiqueta-secao-fundo` | `--pink-50 (#FFF2F5)` | `color-mix(in srgb, var(--primary) 15%, transparent)` |  |
| `--etiqueta-secao-borda` | `--pink-100 (#FEDFE6)` | `color-mix(in srgb, var(--primary-text) 35%, transparent)` |  |
| `--secondary` | `--graphite-100 (#E9E9EC)` | `rgba(44, 44, 51, 0.85)` |  |
| `--secondary-hover` | `--graphite-200 (#D4D4D9)` | `rgba(44, 44, 51, 1)` |  |
| `--secondary-foreground` | `--graphite-950 (#000000)` | `#F6F6F7` |  |
| `--disabled` | `color-mix(in srgb, var(--graphite-100) 50%, var(--graphite-50))` | `color-mix(in srgb, var(--graphite-700) 60%, var(--graphite-800))` |  |
| `--disabled-foreground` | `color-mix(in srgb, var(--graphite-500) 55%, var(--graphite-400))` | `color-mix(in srgb, var(--graphite-300) 60%, var(--graphite-400))` |  |
| `--muted` | `--graphite-50 (#F6F6F7)` | `rgba(44, 44, 51, 0.6)` |  |
| `--base-do-icone` | `color-mix(in oklab, var(--muted) 50%, var(--secondary))` | igual |  |
| `--row-hover` | `--graphite-50 (#F6F6F7)` | `rgba(255, 255, 255, 0.04)` |  |
| `--muted-foreground` | `--graphite-500 (#696977)` | `--graphite-300 (#B3B3BC)` |  |
| `--accent` | `--graphite-100 (#E9E9EC)` | `rgba(44, 44, 51, 0.6)` |  |
| `--accent-foreground` | `--graphite-950 (#000000)` | `#F6F6F7` |  |
| `--border` | `rgba(0, 0, 0, 0.10)` | `rgba(255, 255, 255, 0.07)` |  |
| `--border-strong` | `rgba(0, 0, 0, 0.18)` | `rgba(255, 255, 255, 0.12)` |  |
| `--success` | `#31835D` | `#41B47F` | texto branco 4,6:1 |
| `--success-foreground` | `#FFFFFF` | `#000000` |  |
| `--success-muted` | `rgba(49, 131, 93, 0.1)` | `rgba(65, 180, 127, 0.14)` |  |
| `--success-text` | `#2B7553` | `--success (#41B47F)` | verde escuro só para texto e ícone sobre fundo claro: 5,1:1 no fundo do Alerta com ação |
| `--warning` | `#F0B135` | igual | âmbar de sinalização: texto grafite 11:1 (nenhum âmbar aceita texto branco) |
| `--warning-foreground` | `--graphite-900 (#19191C)` | `#000000` |  |
| `--warning-muted` | `rgba(240, 177, 53, 0.14)` | igual |  |
| `--warning-text` | `#A15F00` | `--warning (#F0B135)` | âmbar escuro só para texto e ícone sobre fundo claro: 5,1:1 no branco, 4,8:1 no fundo do alerta, 4,6:1 no fundo do aviso temporário |
| `--error` | `--pink-500 (#FC0256)` | igual | erro em pink cereja, como a marca |
| `--error-foreground` | `#FFFFFF` | `#000000` | só para ícone ou texto grande sobre --error (3,98:1); botão cheio de erro usa --destructive |
| `--error-muted` | `rgba(252, 2, 86, 0.1)` | `rgba(252, 2, 86, 0.15)` |  |
| `--error-text` | `--primary-text (#BC0A41)` | igual | erro como texto e ícone sobre fundo claro (pink-600): 5,8:1 no fundo do Alerta com ação |
| `--mensagem-de-erro-fundo` | `rgba(252, 2, 86, 0.06)` | `rgba(252, 2, 86, 0.09)` | texto pink-300 sobre ele: 7,3:1 |
| `--info` | `#347BA9` | `#59A8DC` | texto branco 4,6:1 |
| `--info-foreground` | `#FFFFFF` | `#000000` |  |
| `--info-muted` | `rgba(52, 123, 169, 0.1)` | `rgba(89, 168, 220, 0.14)` |  |
| `--info-text` | `#2E6E98` | `--info (#59A8DC)` | azul escuro só para texto e ícone sobre fundo claro: 5,1:1 no fundo do Alerta com ação |
| `--violet` | `#ba69dc` | `#eb6cff` |  |
| `--violet-foreground` | `#FFFFFF` | igual |  |
| `--violet-muted` | `rgba(186, 105, 220, 0.1)` | `rgba(235, 108, 255, 0.12)` |  |
| `--orange` | `#fa9852` | `#ff8833` |  |
| `--orange-foreground` | `#FFFFFF` | igual |  |
| `--orange-muted` | `rgba(250, 152, 82, 0.1)` | `rgba(255, 136, 51, 0.12)` |  |
| `--card` | `#FFFFFF` | `rgba(25, 25, 28, 0.80)` |  |
| `--card-foreground` | `--graphite-950 (#000000)` | `#F6F6F7` |  |
| `--popover` | `#FFFFFF` | `rgba(25, 25, 28, 0.97)` |  |
| `--popover-foreground` | `--graphite-950 (#000000)` | `#F6F6F7` |  |
| `--input` | `--graphite-400 (#888896)` | `--graphite-500 (#696977)` |  |
| `--input-background` | `#FFFFFF` | `rgba(25, 25, 28, 0.6)` |  |
| `--input-fundo` | `#FFFFFF` | `rgba(25, 25, 28, 0.6)` |  |
| `--input-borda` | `--graphite-100 (#E9E9EC)` | `--graphite-800 (#2C2C33)` | borda dos campos no escuro: o mesmo tom suave do claro, 1,33:1 no card |
| `--input-borda-largura` | `2px` | igual |  |
| `--input-borda-foco` | `--graphite-500 (#696977)` | `--graphite-300 (#B3B3BC)` | selecionado no escuro: 8,4:1 sobre o grafite 900 |
| `--input-borda-erro` | `--error (#FC0256)` | igual |  |
| `--input-fundo-foco` | `--muted (#F6F6F7)` | igual |  |
| `--switch-background` | `--graphite-400 (#888896)` | `--graphite-500 (#696977)` | interruptor desligado: trilho 3,49:1 no branco; bolinha branca 3,49:1 no trilho |
| `--foco-contorno` | `--graphite-900 (#19191C)` | `--graphite-50 (#F6F6F7)` | foco no escuro: o grafite mais claro |
| `--ring` | `--foco-contorno (#19191C)` | igual |  |
| `--termometro-1` | `--pink-500 (#FC0256)` | igual |  |
| `--termometro-2` | `#F5871F` | igual |  |
| `--termometro-3` | `#F6CC3C` | igual |  |
| `--termometro-4` | `#86B83C` | igual |  |
| `--termometro-5` | `#2F8F45` | igual |  |
| `--mapa-vazio` | `--card (#FFFFFF)` | igual |  |
| `--mapa-1` | `--chart-7 (#EBEBEB)` | igual |  |
| `--mapa-2` | `--chart-6 (#D4D4D4)` | igual |  |
| `--mapa-3` | `--chart-4 (#E2919E)` | igual |  |
| `--mapa-4` | `--chart-2 (#FF6F95)` | igual |  |
| `--mapa-5` | `--chart-1 (#FC0256)` | igual |  |
| `--mapa-borda` | `--border-strong (rgba(0, 0, 0, 0.18))` | igual |  |
| `--mapa-escolhida` | `--foreground (#000000)` | igual |  |
| `--destructive` | `--pink-550 (#E8004E)` | igual | texto branco 4,6:1, como o botão principal |
| `--destructive-foreground` | `#FFFFFF` | `#000000` |  |
| `--sobreposicao` | `color-mix(in srgb, var(--graphite-950) 50%, transparent)` | igual |  |
| `--espaco-abaixo-do-cabecalho` | `--space-8 (32px)` | igual |  |
| `--campos-espaco-vertical` | `--space-6 (24px)` | igual |  |
| `--campos-espaco-colunas` | `--space-4 (16px)` | igual |  |
| `--marca-linkedin` | `#0A66C2` | igual |  |
| `--marca-instagram` | `#E1306C` | igual |  |
| `--marca-whatsapp` | `#25D366` | igual |  |
| `--marca-facebook` | `#1877F2` | igual |  |
| `--marca-youtube` | `#FF0000` | igual |  |
| `--marca-tiktok` | `#000000` | `#FFFFFF` |  |
| `--marca-behance` | `#1769FF` | igual |  |
| `--painel-lateral-faixa` | `--graphite-50 (#F6F6F7)` | `--graphite-800 (#2C2C33)` |  |
| `--painel-lateral-faixa-vidro` | `color-mix(in srgb, var(--painel-lateral-faixa) 85%, transparent)` | igual |  |
| `--painel-lateral-desfoque` | `12px` | igual |  |
| `--painel-lateral-degrade-topo` | `--space-12 (48px)` | igual |  |

### 3.3 Cores da marca (atalhos)

- `--brand-pink`: `--pink-500 (#FC0256)`
- `--brand-graphite`: `--graphite-950 (#000000)`
- `--brand-white`: `#FFFFFF`
- `--brand-rose`: `#FFF2F5` — Rosa Claro: apoio / superfícies

### 3.4 Gráficos

- `--chart-1`: `#FC0256`
- `--chart-2`: `#FF6F95`
- `--chart-3`: `#F9B5BF`
- `--chart-4`: `#E2919E`
- `--chart-5`: `#C29AA0`
- `--chart-6`: `#D4D4D4`
- `--chart-7`: `#EBEBEB`
- `--chart-8`: `--chart-7 (#EBEBEB)`
- `--chart-neutral`: `--chart-7 (#EBEBEB)`
- `--chart-grid`: `--graphite-100 (#E9E9EC)` (escuro: `--graphite-800 (#2C2C33)`)
- `--chart-seq-1`: `--chart-6 (#D4D4D4)`
- `--chart-seq-1-texto`: `--foreground (#000000)` (escuro: `--background (#000000)`)
- `--chart-seq-2`: `--chart-4 (#E2919E)`
- `--chart-seq-2-texto`: `--foreground (#000000)` (escuro: `--background (#000000)`)
- `--chart-seq-3`: `--chart-2 (#FF6F95)`
- `--chart-seq-3-texto`: `--foreground (#000000)` (escuro: `--background (#000000)`)
- `--chart-seq-4`: `--chart-1 (#FC0256)`
- `--chart-seq-4-texto`: `--foreground (#000000)` (escuro: `--background (#000000)`)
- `--chart-1-texto`: `--foreground (#000000)` (escuro: `--background (#000000)`)
- `--chart-2-texto`: `--foreground (#000000)` (escuro: `--background (#000000)`)
- `--chart-4-texto`: `--foreground (#000000)` (escuro: `--background (#000000)`)
- `--chart-5-texto`: `--foreground (#000000)` (escuro: `--background (#000000)`)

### 3.5 Menu lateral (sidebar)

- `--sidebar`: `#FFFFFF` (escuro: `rgba(0, 0, 0, 0.97)`)
- `--sidebar-foreground`: `--graphite-950 (#000000)` (escuro: `#F6F6F7`)
- `--sidebar-primary`: `--pink-550 (#E8004E)`
- `--sidebar-primary-foreground`: `#FFFFFF`
- `--sidebar-accent`: `--graphite-50 (#F6F6F7)` (escuro: `rgba(44, 44, 51, 0.6)`)
- `--sidebar-accent-foreground`: `--graphite-950 (#000000)` (escuro: `#F6F6F7`)
- `--sidebar-border`: `rgba(0, 0, 0, 0.10)` (escuro: `rgba(255, 255, 255, 0.07)`)
- `--sidebar-ring`: `rgba(252, 2, 86, 0.40)` (escuro: `rgba(252, 2, 86, 0.45)`)

### 3.6 Tipografia

- `--font-sans`: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- `--font-display`: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- `--font-accent`: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- `--font-mono`: `'JetBrains Mono', 'Fira Code', monospace`
- `--font-size`: `16px`
- `--font-weight-normal`: `400`
- `--font-weight-medium`: `500`
- `--font-weight-semibold`: `600`
- `--font-weight-bold`: `700`
- `--font-weight-extrabold`: `800`

### 3.7 Raio

- `--radius`: `0.75rem`
- `--radius-xs`: `calc(var(--radius) - 6px)` — classe rounded-xs
- `--radius-sm`: `calc(var(--radius) - 4px)` — classe rounded-sm
- `--radius-md`: `--radius (0.75rem)` — classe rounded-md
- `--radius-lg`: `calc(var(--radius) + 4px)` — classe rounded-lg
- `--radius-xl`: `calc(var(--radius) + 12px)` — classe rounded-xl

### 3.8 Sombras

- `--shadow-xs`: `0 1px 2px rgba(0, 0, 0, 0.05)` (escuro: `0 1px 2px rgba(0, 0, 0, 0.4)`)
- `--shadow-sm`: `0 1px 3px rgba(0, 0, 0, 0.07), 0 2px 6px rgba(0, 0, 0, 0.05)` (escuro: `0 1px 3px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.25)`)
- `--shadow`: `0 2px 6px rgba(0, 0, 0, 0.07), 0 6px 20px rgba(0, 0, 0, 0.05)` (escuro: `0 2px 8px rgba(0, 0, 0, 0.4), 0 8px 24px rgba(0, 0, 0, 0.25)`)
- `--shadow-md`: `0 4px 12px rgba(0, 0, 0, 0.08), 0 12px 36px rgba(0, 0, 0, 0.06)` (escuro: `0 4px 16px rgba(0, 0, 0, 0.45), 0 16px 48px rgba(0, 0, 0, 0.30)`)
- `--shadow-lg`: `0 8px 24px rgba(0, 0, 0, 0.09), 0 24px 64px rgba(0, 0, 0, 0.07)` (escuro: `0 8px 32px rgba(0, 0, 0, 0.50), 0 32px 80px rgba(0, 0, 0, 0.35)`)
- `--shadow-xl`: `0 16px 48px rgba(0, 0, 0, 0.10), 0 40px 96px rgba(0, 0, 0, 0.08)` (escuro: `0 16px 64px rgba(0, 0, 0, 0.55), 0 48px 100px rgba(0, 0, 0, 0.40)`)
- `--shadow-suave`: `0 10px 30px -5px color-mix(in srgb, var(--graphite-950) 4%, transparent), 0 4px 12px -2px color-mix(in srgb, var(--graphite-950) 2%, transparent)` (escuro: `0 10px 30px -5px rgba(0, 0, 0, 0.45), 0 4px 12px -2px rgba(0, 0, 0, 0.3)`)

### 3.9 Espaçamento, grid e larguras

- `--space-1`: `4px`
- `--space-2`: `8px`
- `--space-3`: `12px`
- `--space-4`: `16px`
- `--space-5`: `20px`
- `--space-6`: `24px`
- `--space-8`: `32px`
- `--space-10`: `40px`
- `--space-12`: `48px`
- `--space-16`: `64px`
- `--space-20`: `80px`
- `--space-24`: `96px`
- `--grid-columns`: `4`
- `--grid-margin`: `16px`
- `--grid-gutter`: `16px`
- `--content-reading`: `768px`
- `--content-default`: `1152px`
- `--content-wide`: `1280px`
- `--section-space`: `64px`
- `--section-space-hero`: `96px`

### 3.10 Movimento

- `--duration-instant`: `80ms`
- `--duration-fast`: `150ms`
- `--duration-normal`: `250ms`
- `--duration-slow`: `400ms`
- `--duration-xslow`: `600ms`
- `--ease-out`: `cubic-bezier(0, 0, 0.58, 1)`
- `--ease-in`: `cubic-bezier(0.42, 0, 1, 1)`
- `--ease-in-out`: `cubic-bezier(0.42, 0, 0.58, 1)`
- `--ease-snappy`: `cubic-bezier(0.16, 1, 0.3, 1)`
- `--ease-back`: `cubic-bezier(0.34, 1.56, 0.64, 1)`

### 3.11 Escala tipográfica (estilos base)

| Elemento | Tamanho | Peso | Altura da linha |
|---|---|---|---|
| `html` | var(--font-size) | — | — |
| `h1` | var(--text-h1) | var(--font-weight-extrabold) | 1.15 |
| `h2` | var(--text-h2) | var(--font-weight-extrabold) | 1.2 |
| `h3` | var(--text-h3) | var(--font-weight-semibold) | 1.3 |
| `h4` | var(--text-h4) | var(--font-weight-semibold) | 1.4 |
| `h5` | var(--text-subtitle) | var(--font-weight-semibold) | 1.4 |
| `h6` | var(--text-body) | var(--font-weight-semibold) | 1.5 |
| `label` | var(--text-body-sm) | var(--font-weight-medium) | 1.5 |
| `button` | — | var(--font-weight-semibold) | 1.5 |
| `input, textarea, select` | var(--text-body) | var(--font-weight-normal) | — |

## 4. Regras de uso

Regras documentadas no site. Antes de montar uma tela, leia as que valem para ela.

- **Um só botão principal (cheio) por área; o resto em contorno, ghost ou link** — Botões › Um botão principal (`buttons#botao-principal`)
- **Hierarquia de ações: principal, secundária e terciária** — Usabilidade › Hierarquia de ações (`usability#ux-hierarchy`) · [src/app/components/showcase/UsabilityShowcase.tsx:284](src/app/components/showcase/UsabilityShowcase.tsx#L284)
- **Como escolher o card: pelo fundo, com borda ou com sombra** — Cards › Como escolher (`cards#card-escolher`) · [src/app/components/showcase/CardShowcase.tsx:592](src/app/components/showcase/CardShowcase.tsx#L592)
- **Card: borda, sombra e raio** — Cards › Borda, sombra e raio (`cards#card-layout`) · [src/app/components/showcase/CardShowcase.tsx:837](src/app/components/showcase/CardShowcase.tsx#L837)
- **Card: o que evitar** — Cards › O que evitar (`cards#card-guidelines`) · [src/app/components/showcase/CardShowcase.tsx:1638](src/app/components/showcase/CardShowcase.tsx#L1638)
- **Alertas: tipos e quando usar cada um** — Feedback › Alertas (`feedback#alerts`) · [src/app/components/showcase/FeedbackShowcase.tsx:320](src/app/components/showcase/FeedbackShowcase.tsx#L320)
- **Alerta com ação: ações sempre embaixo do texto** — Feedback › Alerta com ação (`feedback#alerta-com-acao`) · [src/app/components/showcase/FeedbackShowcase.tsx:518](src/app/components/showcase/FeedbackShowcase.tsx#L518)
- **Grid de colunas: 4, 8 e 12 colunas por tela** — Grid e espaçamento › Grid de colunas (`grid#grid-colunas`) · [src/app/components/showcase/GridShowcase.tsx:141](src/app/components/showcase/GridShowcase.tsx#L141)
- **Grid e espaçamento: como usar** — Grid e espaçamento › Como usar (`grid#grid-uso`) · [src/app/components/showcase/GridShowcase.tsx:242](src/app/components/showcase/GridShowcase.tsx#L242)
- **Grid e espaçamento: o que evitar** — Grid e espaçamento › O que evitar (`grid#grid-evitar`) · [src/app/components/showcase/GridShowcase.tsx:305](src/app/components/showcase/GridShowcase.tsx#L305)
- **Estado nunca só por cor: ícone e texto juntos** — Estados de informação › Nunca só cor (`states#states-regras`) · [src/app/components/showcase/StatesShowcase.tsx:161](src/app/components/showcase/StatesShowcase.tsx#L161)
- **Contraste mínimo (WCAG 2.2 AA)** — Acessibilidade › Contraste (`accessibility#a11y-contrast`) · [src/app/components/showcase/AccessibilityShowcase.tsx:445](src/app/components/showcase/AccessibilityShowcase.tsx#L445)
- **Respeitar a preferência por menos movimento** — Acessibilidade › Movimento (`accessibility#a11y-motion`) · [src/app/components/showcase/AccessibilityShowcase.tsx:551](src/app/components/showcase/AccessibilityShowcase.tsx#L551)
- **Durações e curvas oficiais de movimento** — Movimento › Tokens de movimento (`motion#motion-tokens`) · [src/app/components/showcase/MotionShowcase.tsx:1103](src/app/components/showcase/MotionShowcase.tsx#L1103)
- **Ações destrutivas: confirmação e desfazer** — Usabilidade › Ações destrutivas (`usability#ux-destructive`) · [src/app/components/showcase/UsabilityShowcase.tsx:370](src/app/components/showcase/UsabilityShowcase.tsx#L370)
- **Microcopy: textos de botões, erros e estados** — Tom de voz › Microcopy (`voice#voice-microcopy`) · [src/app/components/showcase/VoiceShowcase.tsx:154](src/app/components/showcase/VoiceShowcase.tsx#L154)
- **Gráficos: como escolher** — Gráficos › Como escolher (`graficos#graficos-escolher`) · [src/app/components/showcase/GraficosShowcase.tsx:824](src/app/components/showcase/GraficosShowcase.tsx#L824)
- **Gráficos: cores e ordem dos tons** — Gráficos › Cores dos gráficos (`graficos#graficos-cores`) · [src/app/components/showcase/GraficosShowcase.tsx:258](src/app/components/showcase/GraficosShowcase.tsx#L258)

Regras de trabalho do repositório: [`CLAUDE.md`](CLAUDE.md), [`guidelines/Guidelines.md`](guidelines/Guidelines.md), [`propostas/README.md`](propostas/README.md).

Outras seções de uso, cuidados e checklists:

- Marca › Quando usar o símbolo (`brand#brand-uso-simbolo`)
- Marca › Regras para crescer (`brand#brand-regras`)
- Tokens de design › As três camadas (`tokens#tokens-hierarchy`)
- Usabilidade › Revisão rápida (`usability#ux-checklist`)
- Acessibilidade › Lista de verificação (checklist) (`accessibility#a11y-checklist`)
- Cards › Uso com limite (`cards#card-uso`)
- Cards › O que evitar (`cards#card-evitar`)
- Painel lateral › Uso (`sidepanel#sidepanel-usage`)
- Linha do tempo › Uso (`timeline#timeline-usage`)
- Etapas (Stepper) › Uso (`stepper#stepper-usage`)

## 5. Propostas de componente

Peças novas pedidas por um produto, no processo de [`propostas/README.md`](propostas/README.md).

| Proposta | Componente | Status |
|---|---|---|
| [Alert com tom](propostas/2026-11-27-alert-tom.md) | `Alert (props tom e icone) em src/app/components/ui/alert.tsx` | proposta |
| [Avaliação](propostas/2026-11-27-avaliacao.md) | `Avaliacao em src/app/components/ui/avaliacao.tsx` | proposta |
| [Tons do Badge e do IconeComBase](propostas/2026-11-27-badge-tons.md) | `Badge (variantes marca, neutro, sucesso, aviso, erro, info) e IconeComBase (tons sucesso, aviso, erro, info) em src/app/components/ui/badge.tsx e painel-dados.tsx` | proposta |
| [Textos da barra de ações em lote e card de indicador clicável](propostas/2026-11-27-barra-de-acoes-em-lote.md) | `BarraDeAcoesEmLote (itemNoSingular, itemNoPlural, selecionadaNoFeminino, textoDaContagem, rotuloDaRegiao, rotuloLimpar, children) e CardIndicador (href, onClick, comoLink) em src/app/components/ui/painel-produtos.tsx e painel-dados.tsx` | proposta |
| [Botão de envio](propostas/2026-11-27-botao-de-envio.md) | `BotaoDeEnvio, useEstadoDoEnvio em src/app/components/ui/botao-de-envio.tsx` | proposta |
| [Cabeçalho do site e menu do celular](propostas/2026-11-27-cabecalho-do-site.md) | `CabecalhoDoSite, MenuDoCelular, useRolagemDoCabecalho em src/app/components/ui/cabecalho-do-site.tsx` | proposta |
| [Caixa de código](propostas/2026-11-27-caixa-de-codigo.md) | `CaixaDeCodigo em src/app/components/ui/caixa-de-codigo.tsx` | proposta |
| [Campo de busca](propostas/2026-11-27-campo-de-busca.md) | `CampoDeBusca em src/app/components/ui/campo-de-busca.tsx` | proposta |
| [CampoDeEndereco (endereço com sugestões)](propostas/2026-11-27-campo-de-endereco.md) | `CampoDeEndereco, buscaNoPhoton, enderecoDoPhoton, textoDaSugestao em src/app/components/ui/campo-de-endereco.tsx (mesmo arquivo nos dois DS)` | proposta |
| [Campo (o campo padrão)](propostas/2026-11-27-campo.md) | `Campo, MensagemDeErro (CampoDoCadastro é o mesmo componente) em src/app/components/ui/campo.tsx` | proposta |
| [Cartão de escolha](propostas/2026-11-27-cartao-de-escolha.md) | `CartaoDeEscolha e GrupoDeCartoesDeEscolha em src/app/components/ui/cartao-de-escolha.tsx` | proposta |
| [Chip de estado](propostas/2026-11-27-chip-de-estado.md) | `ChipDeEstado em src/app/components/ui/chip-de-estado.tsx` | proposta |
| [Chips de filtro](propostas/2026-11-27-chip-filtravel.md) | `ChipFiltravel, GrupoDeChipsFiltraveis, GrupoDeChips, ChipDeFiltro, ListaDeFiltrosAtivos em src/app/components/ui/chip-filtravel.tsx` | proposta |
| [Consistência entre os dois design systems](propostas/2026-11-27-consistencia-entre-ds.md) | — | proposta |
| [Conversa e moldura de celular](propostas/2026-11-27-conversa.md) | `Conversa, BalaoDaConversa, SeparadorDaConversa, IndicadorDeDigitacao, MolduraDeCelular, CabecalhoDaConversa, BotaoDeResposta, CampoDeMensagem, FolhaDeOpcoes em src/app/components/ui/conversa.tsx` | proposta |
| [Entrada ao rolar, número animado, cursor e miniatura do painel](propostas/2026-11-27-demonstracoes.md) | `SurgirAoRolar, TituloQueSurge, NumeroAnimado, CursorDeDemonstracao (moverCursor, clicarCursor), MiniaturaDoPainel (IndicadoresDaMiniatura, GraficoDaMiniatura, TabelaDaMiniatura) e os tokens de movimento em JS (movimento.ts) em src/app/components/ui/surgir-ao-rolar.tsx, numero-animado.tsx, cursor-de-demonstracao.tsx, miniatura-do-painel.tsx, movimento.ts` | proposta |
| [Estado vazio, estado final e página de erro](propostas/2026-11-27-estado-vazio.md) | `EstadoVazio, EstadoFinal, PaginaDeErro em src/app/components/ui/estado-vazio.tsx` | proposta |
| [Grupo de opções e linha com interruptor](propostas/2026-11-27-grupo-de-opcoes.md) | `GrupoDeOpcoes, LinhaDeInterruptor em src/app/components/ui/grupo-de-opcoes.tsx` | proposta |
| [Links de texto e alça Saiba mais](propostas/2026-11-27-links.md) | `LinkDeTexto, LinkDeVoltar, LinkPularConteudo (ui/links) e LinkSaibaMais (ui/link-saiba-mais) em src/app/components/ui/links.tsx e link-saiba-mais.tsx` | proposta |
| [Lista de vantagens](propostas/2026-11-27-lista-de-vantagens.md) | `ListaDeVantagens em src/app/components/ui/lista-de-vantagens.tsx` | proposta |
| [Logo](propostas/2026-11-27-logo.md) | `Logo em src/app/components/ui/logo.tsx` | proposta |
| [Moldura das telas de conta](propostas/2026-11-27-moldura-de-conta.md) | `MolduraDeConta em src/app/components/ui/moldura-de-conta.tsx` | proposta |
| [Prosa (textos longos)](propostas/2026-11-27-prosa.md) | `Prosa em src/app/components/ui/prosa.tsx` | proposta |
| [Prova social](propostas/2026-11-27-prova-social.md) | `ProvaSocial em src/app/components/ui/prova-social.tsx` | proposta |
| [Quadro (kanban)](propostas/2026-11-27-quadro.md) | `Quadro em src/app/components/ui/quadro.tsx` | proposta |
| [Rodapé do site](propostas/2026-11-27-rodape-do-site.md) | `RodapeDoSite em src/app/components/ui/rodape-do-site.tsx` | proposta |
| [Seletor de quantidade](propostas/2026-11-27-seletor-de-quantidade.md) | `SeletorDeQuantidade em src/app/components/ui/seletor-de-quantidade.tsx` | proposta |
| [Tokens --sobreposicao e --mapa-*](propostas/2026-11-27-sobreposicao-e-tons-do-mapa.md) | — | proposta |
| [Tabela adaptável e barra de ferramentas](propostas/2026-11-27-tabela-adaptavel.md) | `TabelaAdaptavel, BarraDeFerramentasDaTabela em src/app/components/ui/tabela-adaptavel.tsx` | proposta |
| [Contador de caracteres no Textarea](propostas/2026-11-27-textarea-contador.md) | `Textarea (prop contador) em src/app/components/ui/textarea.tsx` | proposta |
| [Título de grupo](propostas/2026-11-27-titulo-de-grupo.md) | `TituloDeGrupo em src/app/components/ui/titulo-de-grupo.tsx` | proposta |
| [A ação no card (AcoesDoCard) e o botão de ações (BotaoDeAcoes)](propostas/2026-11-28-acao-no-card-e-botao-de-acoes.md) | — | proposta |
| [Alternador compacto](propostas/2026-11-28-alternador-compacto.md) | `AlternadorCompacto em src/app/components/ui/alternador-compacto.tsx (o mesmo arquivo nos dois DS)` | proposta |
| [Barras com link por linha](propostas/2026-11-28-barras-com-link.md) | `BarrasOrdenadas (graficos-inteligencia.tsx, nos dois DS) e BarrasHorizontais (graficos.tsx, só no FindLook): href/onClick por item e comoLink` | proposta |
| [Benefícios dos dois lados](propostas/2026-11-28-beneficios-dos-dois-lados.md) | `BeneficiosDosDoisLados em src/app/components/ui/beneficios-dos-dois-lados.tsx (o mesmo arquivo nos dois DS); classes .ds-beneficios-lados em src/styles/theme.css (bloco @ds-css-puro:beneficios-dos-dois-lados, igual nos dois DS)` | proposta (prévia aprovada pela dona do produto em 28/11/2026; publicação com o "sim" dela) |
| [Botão do WhatsApp nos dois DS](propostas/2026-11-28-botao-whatsapp.md) | `BotaoWhatsApp, IconeWhatsApp, linkWhatsApp, htmlDoBotaoWhatsApp em src/app/components/ui/botao-whatsapp.tsx. Mesma API nos dois DS; os arquivos só diferem no bloco dos valores padrão (número e mensagem do estúdio no DM; sem número no FindLook).` | pedido da dona do produto (28/11/2026): "O botão do WhatsApp também já está nos botões das redes sociais no design system; precisa estar em ambos os DS." |
| [Caixa de consentimento](propostas/2026-11-28-caixa-de-consentimento.md) | `CaixaDeConsentimento em src/app/components/ui/caixa-de-consentimento.tsx (mesmo arquivo e API no DS Dani Moscatelli)` | aprovada (dona do produto, 28/11/2026; publicação com o "sim" dela) |
| [Calendário no react-day-picker 9](propostas/2026-11-28-calendario-v9.md) | `Calendar em src/app/components/ui/calendar.tsx` | proposta |
| [Campo de mensagem com ref, anexar desligado e fotos](propostas/2026-11-28-campo-de-mensagem-fotos.md) | `CampoDeMensagem (forwardRef, anexarDesativado, fotos, onRemoverFoto, tituloDasFotos, descricaoDasFotos, rotuloRemoverFoto) em src/app/components/ui/conversa.tsx` | proposta |
| [Card de depoimento (padrão dos dois DS)](propostas/2026-11-28-card-de-depoimento.md) | `CardDeDepoimento em src/app/components/ui/card-de-depoimento.tsx (arquivo idêntico nos dois DS); Avaliacao (ui/avaliacao.tsx) agora também no DS Dani Moscatelli, idêntica` | decisão da dona do produto (28/11/2026): "Use o componente de depoimento do Design System … leve o componente de depoimento para o FindLook, adaptado para feedbacks de clientes que usaram a plataforma." |
| [Card de publicação](propostas/2026-11-28-card-de-publicacao.md) | `CardDePublicacao e htmlDoCardDePublicacao em src/app/components/ui/card-de-publicacao.tsx` | proposta |
| [Cartão de peça do painel](propostas/2026-11-28-cartao-de-peca-do-painel.md) | `CartaoDePecaDoPainel em src/app/components/ui/cartao-de-peca-do-painel.tsx` | proposta |
| [Confete](propostas/2026-11-28-confete.md) | `Confete, dispararConfete e EstadoFinal comemorar em src/app/components/ui/confete.tsx` | proposta |
| [Escala de notas](propostas/2026-11-28-escala-de-notas.md) | `EscalaDeNotas e GrupoDeEscalas em src/app/components/ui/escala-de-notas.tsx` | proposta |
| [Escolha ordenada](propostas/2026-11-28-escolha-ordenada.md) | `EscolhaOrdenada (e proximaOrdem) em src/app/components/ui/escolha-ordenada.tsx` | proposta |
| [Etiquetas "Online" e "Offline" com bolinha](propostas/2026-11-28-etiqueta-no-ar.md) | `ChipDeEstado, nova prop ponto em src/app/components/ui/chip-de-estado.tsx (mesma API no DS Dani Moscatelli)` | aprovada (decisões da dona do produto, 28 e 29/11/2026) |
| [Grade de miniaturas](propostas/2026-11-28-grade-de-miniaturas.md) | `GradeDeMiniaturas em src/app/components/ui/grade-de-miniaturas.tsx` | proposta |
| [Ícone com base: três estados (desabilitado, informativo, clicável)](propostas/2026-11-28-icone-com-base-tres-estados.md) | `IconeComBase em src/app/components/ui/painel-dados.tsx (bloco igual nos dois DS; só os tamanhos mudam de um DS para o outro)` | decisão da dona do produto (28/11/2026) |
| [ImageUpload enviando e com iniciais](propostas/2026-11-28-image-upload-ocupado.md) | `ImageUpload (ocupado, textoOcupado, iniciais) em src/app/components/ui/upload.tsx` | proposta |
| [Item marcável](propostas/2026-11-28-item-marcavel.md) | `ItemMarcavel e ListaMarcavel em src/app/components/ui/item-marcavel.tsx` | proposta |
| [Fechar das janelas, busca de comandos, cabeçalho sem itens e nome do arquivo no recorte](propostas/2026-11-28-janela-busca-cabecalho-recorte.md) | `DialogContent (ui/dialog.tsx), CommandDialog (ui/command.tsx), CabecalhoDoSite (ui/cabecalho-do-site.tsx), RecorteDeFoto (ui/recorte-de-foto.tsx)` | proposta |
| [Link de rede social](propostas/2026-11-28-link-de-rede-social.md) | — | aprovado (dona do produto, 28/11/2026; publicação com o "sim" dela) |
| [Lista de passos](propostas/2026-11-28-lista-de-passos.md) | `ListaDePassos, PassoDaLista e NumeroDoPasso em src/app/components/ui/lista-de-passos.tsx` | proposta |
| [Mapa coroplético com faixas fixas e números](propostas/2026-11-28-mapa-com-faixas.md) | `MapaCoropletico (faixas, etiquetas, semDado, mostrarLegenda), LegendaDoMapa e corDoMapa em src/app/components/ui/graficos.tsx` | proposta |
| [Menu da conta](propostas/2026-11-28-menu-da-conta.md) | — | aprovada (pedido da dona do produto, 28/11/2026) |
| [Navegação de landing page](propostas/2026-11-28-navegacao-landing.md) | `HeroComAba e AbaSaibaMais (ui/hero-com-aba.tsx), Parallax (ui/parallax.tsx), MenuDeAncoras e useSecaoAtiva (ui/menu-de-ancoras.tsx), ProgressoDeLeitura (ui/progresso-de-leitura.tsx), SecaoFixa (ui/secao-fixa.tsx), CurvaSecao (ui/curva-secao.tsx, nova aqui, mesma API do DS Dani Moscatelli); classes de CSS puro no bloco @ds-css-puro:navegacao-landing do src/styles/theme.css` | em revisão |
| [Página 404 padrão e espaço abaixo do cabeçalho](propostas/2026-11-28-pagina-404-padrao.md) | `PaginaDeErro (nova prop abaixoDoCabecalho; a variante moldura="card" é o modelo do Dani Moscatelli) em src/app/components/ui/estado-vazio.tsx; token --espaco-abaixo-do-cabecalho e classe .ds-abaixo-do-cabecalho em src/styles/theme.css` | aprovada (decisões da dona do produto de 28/11/2026; publicação com o "sim" dela) |
| [Pílula de destaque](propostas/2026-11-28-pilula-de-destaque.md) | — | aprovada (dona do produto, 28/11/2026; prévia `mock-pilulas/pilulas.png`, linha "Proposta") |
| [Quadro com link esticado](propostas/2026-11-28-quadro-link-esticado.md) | `Quadro em src/app/components/ui/quadro.tsx` | proposta |
| [Recorte de foto](propostas/2026-11-28-recorte-de-foto.md) | `RecorteDeFoto em src/app/components/ui/recorte-de-foto.tsx` | proposta |
| [Seletor de etapa](propostas/2026-11-28-seletor-de-etapa.md) | `SeletorDeEtapa em src/app/components/ui/seletor-de-etapa.tsx` | proposta |
| [Linha atual na tabela adaptável](propostas/2026-11-28-tabela-linha-atual.md) | `TabelaAdaptavel (linhaAtual) em src/app/components/ui/tabela-adaptavel.tsx` | proposta |
| [Campo com botão (inscrição por e-mail) e botão suave](propostas/2026-11-29-campo-com-botao.md) | — | aprovada (dona do produto, 29/11/2026: "Opção B" do modelo `notificar/campo-com-botao.png`) |
| [Tipos de etiqueta](propostas/2026-11-29-tipos-de-etiqueta.md) | — | decidida pela dona do produto (28 e 29/11/2026); prévia para aprovação: `etiquetas/visao-geral-fl.png` da pasta de trabalho |
| [Aviso do WhatsApp no modelo dos balões do DS](propostas/2026-11-30-aviso-whatsapp.md) | — | aprovada (dona do produto, 30/11/2026) |
| [Busca do site do design system: a correspondência exata primeiro](propostas/2026-11-30-busca-do-site.md) | — | implementada no branch, aguardando o "sim" da dona do produto |
| [Cabeçalho da página (CabecalhoDaPagina e AbasDaPagina)](propostas/2026-11-30-cabecalho-da-pagina.md) | — | proposta |
| [Card com luz](propostas/2026-11-30-card-com-luz.md) | — | proposta (decisão da dona do produto em 30/11/2026; publicação com o "sim" dela) |
| [Card de depoimento: borda animada, aspas em cinza, mesma altura e cargo em até duas linhas](propostas/2026-11-30-card-de-depoimento-borda-e-altura.md) | `CardDeDepoimento em src/app/components/ui/card-de-depoimento.tsx (arquivo idêntico nos dois DS); classes .ds-card-depoimento no bloco @ds-css-puro do theme.css (igual nos dois DS).` | decisão da dona do produto (30/11/2026): "Era para o card de depoimento ter uma borda animada no hover e o ícone 'aspas' do canto inferior esquerdo ser cinza. E tem que ter uma regra: os cards sempre têm a mesma altura, que é definida a partir do comentário maior, desta forma não fica um card menor e outro maior. E o cargo da pessoa é sempre no máximo uma linha, aplicando reticências se ultrapassar." Depois, ela confirmou a posição das aspas: "É canto superior esquerdo". Correção de 01/12/2026: "Vamos deixar o cargo da pessoa em 2 linhas com reticências aplicado, porém não tem necessidade de mostrar um tooltip com o cargo completo." |
| [Card de resultado e resumo de resultado](propostas/2026-11-30-card-de-resultado.md) | — | aprovada (dona do produto, 30/11/2026: "Modelo A" do modelo `resumo/opcoes-resumo.png`) |
| [Comparação com referência](propostas/2026-11-30-comparacao-com-referencia.md) | — | sem status |
| [Tooltip do menu da conta, "Mais ações", ícone sobre vidro e um balão por vez](propostas/2026-11-30-tooltip-menu-da-conta.md) | `MenuDaConta em src/app/components/ui/menu-da-conta.tsx · BotaoDeAcoes em src/app/components/ui/botao-de-acoes.tsx · IconeComBase (tom vidro) em src/app/components/ui/painel-dados.tsx · TooltipInformacional em src/app/components/ui/tooltip-informacional.tsx` | em revisão |
| [Tooltips: um padrão só (cinco tipos), motivo do botão desabilitado e mensagem abaixo](propostas/2026-11-30-tooltips.md) | — | aprovada (dona do produto, 29 e 30/11/2026: modelo `tooltip-modelo/tooltips-modelo.png` e as decisões do botão cinza e da mensagem abaixo) |
| [Cartão sobre o mapa](propostas/2026-12-01-cartao-sobre-o-mapa.md) | `CartaoSobreOMapa em src/app/components/ui/cartao-sobre-o-mapa.tsx · MapaCoropletico (prop cartao, etiqueta sem texto) e LegendaDoMapa (prop pontas, escala contínua) em src/app/components/ui/graficos.tsx` | em revisão |
| [Mais ações (BotaoMaisAcoes e JanelaDeAcoes)](propostas/2026-12-01-mais-acoes.md) | — | proposta |
| [Mapa com zoom e região escolhida pintada de preto](propostas/2026-12-01-mapa-com-zoom.md) | `MapaCoropletico em src/app/components/ui/graficos.tsx (props zoom, dicas, rotulosDoZoom; escolhida pintada) · TooltipInformacional em src/app/components/ui/tooltip-informacional.tsx (props acompanhar, manterAbertoEm)` | em revisão |
| [Cartão da região já no hover, fixo no clique](propostas/2026-12-01-previa-no-mapa.md) | `MapaCoropletico (props previa, onPrevia, teclado) em src/app/components/ui/graficos.tsx · TooltipInformacional (prop previa) em src/app/components/ui/tooltip-informacional.tsx (igual no DS Dani Moscatelli)` | em revisão |
| [Etapas (Stepper): padronização e quatro modelos](propostas/2026-12-01-stepper-modelos.md) | `Stepper (variantes abas, icones, barra, vertical), StepperAcordeao em src/app/components/ui/stepper.tsx; MolduraDoCadastro e BarraDaEtapa em src/app/components/ui/cadastro-lojista.tsx` | proposta |
| [Trilha (breadcrumb)](propostas/2026-12-01-trilha.md) | `Trilha em src/app/components/ui/breadcrumb.tsx (o mesmo código nos dois DS), sobre as peças do Breadcrumb que já existiam` | proposta |
| [Botão de contorno rosa](propostas/2026-12-02-botao-contorno-marca.md) | `Button variant="contorno-marca" em src/app/components/ui/button.tsx` | proposta |
| [Cabeçalho com ilustração: trilha (CabecalhoComIlustracao)](propostas/2026-12-02-cabecalho-com-ilustracao-trilha.md) | `CabecalhoComIlustracao (evolução), em src/app/components/ui/cabecalho-com-ilustracao.tsx. Só no FindLook Design System (o DS Dani Moscatelli não tem este componente).` | proposta |
| [Card de perfil da loja (ampliação do CardDeLoja)](propostas/2026-12-02-card-de-perfil-da-loja.md) | `CardDeLoja em src/app/components/ui/card-loja.tsx` | proposta |
| [Card de promoção](propostas/2026-12-02-card-de-promocao.md) | `CardDePromocao em src/app/components/ui/card-de-promocao.tsx` | proposta |
| [Esqueleto do card](propostas/2026-12-02-esqueleto-do-card.md) | `EsqueletoDoCard em src/app/components/ui/esqueleto-do-card.tsx` | proposta |
| [Mapa no celular: card enxuto, seletor só com ícones e mapa travado](propostas/2026-12-02-mapa-no-celular.md) | `PartnerCard (prop formato="enxuto") em src/app/components/ui/partner-card.tsx · SegmentedControl (prop soIcone) em src/app/components/ui/segmented-control.tsx · MapaCoropletico (props travado, onDestravar, avisoDaTrava) em src/app/components/ui/graficos.tsx` | em revisão |
| [Mapa: nomes no zoom e ir até a região · Card de convite com números](propostas/2026-12-02-mapa-nomes-e-convite-com-numeros.md) | `MapaCoropletico (props nomesNoZoom, escalaDosNomes, focar) em src/app/components/ui/graficos.tsx · PartnerCard (props numeros, divisorDaAcao, cta.variante, cta.desabilitado) em src/app/components/ui/partner-card.tsx · Button (variant contorno-marca, o mesmo da revisão dos cards) em src/app/components/ui/button.tsx` | em revisão |
| [Minigráfico](propostas/2026-12-02-mini-grafico.md) | `MiniGrafico em src/app/components/ui/mini-grafico.tsx` | proposta |
| [Ações do card: links no celular](propostas/2026-12-10-acoes-em-link.md) | `AcoesDoCard (nova prop linksNoCelular) e o novo LinkDaAcao, em src/app/components/ui/acoes-do-card.tsx; classes .ds-acoes-do-card-links (+ __largo, __estreito) no theme.css (bloco @ds-css-puro:cards-acao)` | proposta |
| [Alerta: "x" opcional e tamanho compacto](propostas/2026-12-10-alerta-compacto-e-fechar.md) | `Alert em src/app/components/ui/alert.tsx (novas props onFechar, rotuloFechar e tamanho)` | proposta |
| [Alerta: revisão (um tamanho só, descrição em cinza, acordeão no celular)](propostas/2026-12-11-alerta-revisao.md) | `Alert em src/app/components/ui/alert.tsx e AlertaComAcao (com BotaoDoAlerta e LinkDoAlerta) em src/app/components/ui/alerta-com-acao.tsx` | proposta |
| [Aviso temporário (toast): faixa no topo e barra no rodapé](propostas/2026-12-11-aviso-temporario.md) | `Toaster em src/app/components/ui/sonner.tsx (chamadas toast.success, toast.error, toast.warning, toast.info e toast.loading de "sonner")` | proposta |
| [Lista de requisitos, contagem e recorte do card](propostas/2026-12-11-lista-de-requisitos.md) | `ListaDeRequisitos e ContagemDeRequisitos (novo) em src/app/components/ui/progresso-de-requisitos.tsx; prop recorte (nova) do CardComCabecalho em src/app/components/ui/painel-dados.tsx` | proposta |
| [Nota](propostas/2026-12-11-nota.md) | `Nota em src/app/components/ui/nota.tsx` | proposta |
| [Campos de formulário: espaço entre campos e campos com formato próprio (12/12/2026)](propostas/2026-12-12-campos-de-formulario.md) | — | sem status |
| [Sem viúvas (12/12/2026)](propostas/2026-12-12-sem-viuvas.md) | — | sem status |
| [Sobreposição (Janelas e folhas)](propostas/2026-12-12-sobreposicao.md) | `Sobreposicao e partes em src/app/components/ui/sobreposicao.tsx` | em revisão |
| [Ícone ilustrado e linha de dado com ícone (13/12/2026)](propostas/2026-12-13-icone-ilustrado.md) | — | sem status |
| [Gradiente animado vira componente (26 a 28/12/2026)](propostas/2026-12-26-gradiente-animado.md) | — | sem status |
| [Card de peça: peça sugerida (28/12/2026)](propostas/2026-12-28-card-de-peca-sugerida.md) | — | sem status |

## 6. Páginas e âncoras do site

- **Início** (`overview`): `home-publicos` · `whats-new` Novidades · `home-explore` Tudo no sistema
- **Primeiros passos** (`get-started`): `gs-overview` O que é o FindLook Design System? · `gs-structure` Usando o sistema · `gs-design` Design · `gs-develop` Desenvolvimento
- **Princípios de design** (`principles`)
- **Desenvolvimento** (`develop`): `dev-catalogo` Consulte o catálogo antes de montar qualquer peça · `dev-announcements` As últimas do desenvolvimento · `dev-platforms` Plataformas · `dev-setup` Como os tokens são definidos no código · `dev-reference` Referência de tokens · `dev-workflow` Mantendo design e código em sincronia · `dev-ai` Construindo com IA
- **Marca** (`brand`): `brand` · `brand-assinatura` Assinatura horizontal · `brand-vertical` Assinatura vertical · `brand-simbolo` Símbolo · `brand-wordmark` Wordmark · `brand-slogan` Assinatura com slogan · `brand-uso-simbolo` Quando usar o símbolo · `brand-responsivo` Escala e legibilidade · `brand-fundos` Fundo e contraste · `brand-paleta` Identidade cromática · `brand-tipografia` Tipografia · `brand-regras` Regras para crescer · `brand-respiro` Área de proteção
- **Mascote & Ilustrações** (`ilustracoes`): `mascote-personagem` Personagem (Nyx) · `mascote-expressoes` Expressões e poses · `mascote-estilo` Estilo de ilustração · `mascote-estados-vazios` Estados vazios · `mascote-estados-erro` Estados de erro · `mascote-diretrizes` Diretrizes de uso · `mascote-ativos` Ativos e nomenclatura
- **Fundamentos** (`colors`): `colors` Paleta de cores · `typography` Tipografia · `spacing` · `radius` Raio · `shadows` Sombras · `colors-tokens` Tokens
- **Grid e espaçamento** (`grid`): `grid-visao` Visão geral · `grid-escala` Escala de espaçamento · `grid-colunas` Grid de colunas · `grid-larguras` Larguras máximas · `grid-ritmo` Ritmo vertical · `grid-cabecalho` Espaço abaixo do cabeçalho · `grid-uso` Como usar · `grid-celular` Celular: alinhamento e toque · `grid-evitar` O que evitar · `grid-tokens` Tokens
- **Tokens de design** (`tokens`): `tokens-intro` O que são tokens · `tokens-hierarchy` As três camadas · `tokens-design` Guia para designers · `tokens-ia` IA e tokens · `tokens-bridge` Mapeamento Design ↔ Dev · `tokens-definition` Implementação em código
- **Integração** (`integration`)
- **Usabilidade** (`usability`): `ux-principles` Princípios · `ux-hierarchy` Hierarquia de ações · `ux-targets` Tamanho de alvo · `ux-feedback` Status do sistema · `ux-states` Estados de conteúdo · `ux-errors` Erros e microcopy · `ux-destructive` Ações destrutivas · `ux-checklist` Revisão rápida
- **Acessibilidade** (`accessibility`): `a11y-principles` Princípios · `a11y-contrast` Contraste · `a11y-focus` Foco · `a11y-keyboard` Teclado · `a11y-forms` Formulários e rótulos · `a11y-structure` Estrutura e ARIA · `a11y-motion` Movimento · `a11y-checklist` Lista de verificação (checklist)
- **Tom de voz** (`voice`): `voice-principios` Três pilares · `voice-mensagens` Arquitetura de mensagens · `voice-microcopy` Microcopy
- **Estados de informação** (`states`): `states-lista` Os cinco estados · `states-componente` Chip de status · `states-publicacao` Status de publicação · `states-regras` Nunca só cor · `states-tokens` Tokens
- **Fundos** (`backgrounds`): `gradient-anim-bg` Gradiente animado · `canvas-reveal-bg` · `vortex-bg` Vórtice · `bg-lines-bg` Linhas de fundo · `doodle-bg` Textura doodle · `section-backgrounds` Guia de composição · `backgrounds-tokens` Tokens
- **Movimento** (`motion`): `enter-presets` Presets de entrada e saída · `easing` Referência de easing · `spring` Física de mola · `stagger` Stagger e sequências · `hover` Interações de hover · `micro` Microinterações · `loaders` Loaders e progresso · `layout` Transições de layout · `motion-tokens` Tokens de movimento · `marquee` Faixa rolante (marquee) · `animated-list` Lista animada · `orbiting-circles` Círculos orbitais · `wobble-card` Card com wobble · `shine-border` Shine Border
- **Templates** (`templates`): `template-dashboard` Painel de gestão (protótipo) · `template-auth` Entrar e criar conta · `template-landing` Landing page para parceiros · `template-flutuantes` Botões flutuantes · `templates-tokens` Tokens
- **Catálogo de componentes** (`catalogo`): `catalogo-lista` Todos os componentes
- **Padrões do produto** (`produto`): `produto-busca` Busca do hero · `produto-loja-mapa` Card de loja e mapa · `produto-cadastro` Cadastro do lojista · `produto-abertura-desempenho` Abertura de página de desempenho · `produto-termometro` Termômetro, selo e relato · `produto-vitrine` Vitrine da loja
- **Botões** (`buttons`): `linha-interruptor` Linha com interruptor · `grade-semanal` Grade semanal · `selecao-em-grupos` Seleção em grupos · `lista-de-etapas` Lista de etapas · `campo-de-valor` Campo de valor · `buttons` Variantes de botão · `botao-suave` Botão suave · `botoes-alinhamento` Alinhamento das ações · `inputs` Controles de formulário · `password` Senha · `cartoes-de-escolha` Cartões de escolha · `botao-dividido` Botão dividido · `seletor-periodo` Seletor de período · `alternador-compacto` Alternador compacto · `buttons-tokens` Tokens · `botao-quebra` Texto do botão: duas palavras · `mais-acoes` Mais ações
- **Cards** (`cards`): `card-parte-fundamentos` Fundamentos · `card-escolher` Como escolher · `card-anatomy` Anatomia do card · `card-actions` Botões em cards · `card-ia` Arquitetura de informação · `card-uso` Uso com limite · `card-andamento` Andamento de tarefa · `card-nested` Cards aninhados · `card-solido` Card sólido · `card-fundos` Por fundo · `card-layout` Borda, sombra e raio · `card-vidro` Card de vidro · `card-glass` Vidro: acabamentos · `card-glass-fundos` Vidro por fundo · `card-glass-conteudo` Vidro com conteúdo · `card-glass-escuro` Vidro no tema escuro · `card-testar` Testar o vidro · `card-glass-teste` Testar o vidro · `card-parte-tipos` Tipos de card · `card-variants` Foto e botão · `card-partner` Card de convite ao parceiro · `card-produto` Card de peça · `card-plano` Card de plano · `card-dica` Card de dica · `card-mostrar-mais` Card com Mostrar mais · `faixa-beneficios` Faixa de benefícios · `card-parte-estados` Estados · `card-states` Estados · `card-parte-comportamentos` Comportamentos · `card-orientacao` Vertical e horizontal · `card-mesma-altura` Mesma altura ou um por linha · `card-evitar` O que evitar · `card-guidelines` O que evitar · `card-accessibility` Acessibilidade do card · `card-tokens` Tokens de card · `card-acao` A ação no card · `card-publicacao` Card de publicação · `card-perfil-loja` Card de perfil da loja · `card-mapa` Como esta página se organiza · `card-divisor` O divisor · `card-titulos` Títulos: até duas linhas · `card-icones` Ícones nos cards · `card-promocao` Card de promoção · `card-graficos` Cards com gráfico · `card-carregando` Carregando (esqueleto)
- **Gráficos** (`graficos`): `graficos-cores` Cores dos gráficos · `graficos-catalogo` Catálogo completo · `graficos-catalogo-comparacao` · `graficos-catalogo-tempo` · `graficos-catalogo-composicao` · `graficos-catalogo-relacoes` · `graficos-catalogo-distribuicao` · `graficos-catalogo-geografia` · `graficos-escolher` Como escolher · `graficos-rosca` Rosca · `graficos-insight` Card de insight · `graficos-recomendados` Gráficos recomendados · `graficos-comparacao` Comparação com referência · `graficos-inteligencia` Design de inteligência · `graficos-componentes` Componentes e props · `graficos-acessibilidade` Acessibilidade dos gráficos · `card-de-resultado` Card de resultado · `resumo-de-resultado` Resumo de resultado · `barras-destaque-e-funil` Escala em ordem e funil · `barras-com-link` Barras ordenadas com link
- **Exibição de dados** (`data`): `kpi-cards` Cards de KPI · `kpi-painel` Indicador do painel · `charts` Gráficos · `grafico-desempenho` Gráfico de desempenho · `grafico-participacao` Rosca, barras e mapa · `grafico-anel` Gráfico de anel · `table` Tabela · `linhas-colunas` Linhas com tags e ações · `tabela-produtos` Tabela de produtos · `data-tokens` Tokens · `mapa-com-faixas` Mapa com faixas e números · `cartao-sobre-o-mapa` Cartão sobre o mapa · `barras-horizontais-com-link` Barras horizontais com link · `grade-de-miniaturas` Grade de miniaturas
- **Feedback** (`feedback`): `abas-contador` Abas com contador · `alerts` Alertas · `titulo-e-descricao` Mensagem do alerta · `alerta-com-acao` Alerta com ação · `banner-promocional` Banner promocional · `nota` Nota · `toasts` Aviso temporário (toast) · `progress` Progresso · `lista-de-requisitos` Lista de requisitos · `skeleton` Carregamento (skeleton) · `feedback-tokens` Tokens · `tabs` Abas · `confete` Confete na conquista · `avatar-decorativo` Avatares de enfeite
- **Rótulos** (`badges`): `badges` · `chips-filtraveis` Chips filtráveis · `rotulos-timeline` · `avatar` Avatar · `avatar-circles` Círculos de avatares · `empty-states` Estados vazios · `listas-painel` Listas de atividade e ações · `badges-tokens` Tokens · `etiquetas` Etiquetas: os tipos · `etiqueta-com-marcador` Etiqueta com marcador · `etiqueta-de-secao` Etiqueta de seção · `pilula-de-destaque-tipo` Pílula de destaque · `etiqueta-de-tema` Etiqueta de tema · `etiqueta-de-estado` Etiqueta de estado · `badge-contador` Contadores (Badge)
- **Ícones** (`icons`): `icon-sizes` Tamanhos e cores · `icon-base` Base do ícone · `icone-ilustrado` Ícone ilustrado · `icon-library` Biblioteca · `icons-tokens` Tokens
- **Sobreposições** (`overlays`): `pagination` Paginação · `dropdown` Menu suspenso (dropdown) · `dialogs` Diálogos · `accordion` Sanfona (accordion) · `overlays-tokens` Tokens · `janelas-e-cabecalho` Janela e busca de comandos · `tooltips` Dica de contexto (tooltip) · `tooltip-curta` 1. Dica curta · `tooltip-longa` 2. Dica longa · `tooltip-informacional` 3. Tooltip informacional · `tooltip-grafico` 4. Tooltip de gráfico · `tooltip-avatar` 5. Tooltip do avatar · `tooltip-menu-da-conta` 6. Tooltip do menu da conta · `bloqueio-e-validacao` Botão cinza e mensagem abaixo · `botao-com-motivo` Motivo do botão desabilitado · `mensagem-abaixo` Mensagem abaixo (validação) · `breadcrumb` Trilha de navegação (breadcrumb)
- **Header global** (`header-global`): `header-global` Header global · `site-cabecalho` Cabeçalho do site e menu do celular · `header-logo-celular` Logo no celular · `menu-da-conta` Menu da conta · `cabecalho-sem-itens` Cabeçalho sem itens
- **Menu lateral** (`menu-lateral`): `menu-lateral` Menu lateral · `menu-painel` Menu do painel · `barra-superior` Barra superior
- **Cabeçalho interno** (`cabecalho-interno`): `cabecalho-com-ilustracao` Cabeçalho com ilustração · `cabecalho-com-ilustracao-ajuste` Como ele se ajusta à largura · `cabecalho-com-ilustracao-ilustracao` A ilustração · `cabecalho-com-ilustracao-props` Propriedades · `cabecalho-interno` Cabeçalho interno · `cabecalho-pagina-cards` Página com abas e cards · `cabecalho-pagina` Cabeçalho da página
- **Hero** (`hero`): `hero` Hero
- **Janelas e folhas** (`sobreposicoes`)
- **Painel lateral** (`sidepanel`): `sidepanel-anatomy` Anatomia · `sidepanel-behavior` Comportamento · `sidepanel-store` Formulário em painel · `sidepanel-faixas` Faixas do cabeçalho e da ação · `sidepanel-qual-usar` Qual painel usar · `sidepanel-a11y` Checklist de acessibilidade · `sidepanel-usage` Uso · `sidepanel-tokens` Tokens
- **Linha do tempo** (`timeline`): `timeline-demo` Demonstração · `timeline-anatomy` Anatomia · `timeline-motion` Movimento: indicador de etapas · `timeline-usage` Uso · `lista-de-passos` Lista de passos · `seletor-de-etapa` Seletor de etapa
- **Etapas (Stepper)** (`stepper`): `stepper-demo` Visão geral · `stepper-estados` Estados das etapas · `stepper-modelos` Modelos · `stepper-controles` Voltar e Continuar · `stepper-conteudo` Área de conteúdo · `stepper-a11y` Acessibilidade · `stepper-usage` Uso
- **Upload** (`upload`): `upload-dropzone` Área de soltar · `recorte-de-foto` Recorte de foto · `imagem-enviando` Imagem enviando e iniciais
- **Moldura do site** (`site`): `site-rodape` Rodapé do site · `site-conta` Moldura das telas de conta · `site-erro` Página de erro (404) · `site-hero` Vantagens e prova social · `site-beneficios` Benefícios dos dois lados · `site-card-com-luz` Card com luz · `site-logo` Logo · `site-links` Links de texto · `site-prosa` Prosa (textos longos) · `site-carrossel-depoimentos` Carrossel de depoimentos · `site-redes-sociais` Links de redes sociais · `site-pilulas-destaque` Pílulas de destaque · `site-depoimentos` Card de depoimento · `site-botao-whatsapp` Botão do WhatsApp
- **Navegação de landing page** (`navegacao-landing`): `nav-exemplo` Página de exemplo · `nav-curva` Curva entre seções · `nav-parallax` Parallax · `nav-menu-ancoras` Menu de âncoras · `nav-progresso` Progresso de leitura · `nav-secao-fixa` Seção fixa · `nav-surgir` Surgir ao rolar e voltar ao topo · `nav-classes` Classes de CSS puro
- **Campos e formulários** (`campos`): `campo-padrao` Campo (o campo padrão) · `campo-de-busca` Campo de busca · `campo-texto-longo` Texto longo com contador · `grupo-de-opcoes` Grupo de opções e interruptor · `lista-de-opcoes` Lista de opções · `seletor-de-quantidade` Seletor de quantidade · `caixa-de-codigo` Caixa de código · `botao-de-envio` Botão de envio · `calendario` Seletor de data (Calendar) · `campo-de-endereco` Endereço com sugestões (CampoDeEndereco) · `campo-com-prefixo` Prefixo, sufixo e desabilitado · `escolha-ordenada` Escolha ordenada · `escala-de-notas` Escala de notas · `item-marcavel` Item marcável · `caixa-de-consentimento` Caixa de consentimento · `campo-com-botao` Campo com botão · `espaco-entre-campos` Espaço entre campos · `campos-com-formato` Telefone, e-mail, site e CEP
- **Chips e estados** (`chips-e-estados`): `chip-de-estado` Chip de estado · `chips-filtro` Chips de filtro · `etiquetas-tons` Etiquetas e bases por tom · `alerta-tom` Alerta com tom · `estado-vazio` Estado vazio · `avaliacao-e-grupos` Avaliação e título de grupo
- **Quadro, conversa e tabela** (`painel-e-admin`): `quadro` Quadro (kanban) · `conversa` Conversa e celular · `tabela-adaptavel` Tabela adaptável · `card-indicador-link` Card de indicador clicável · `cartao-de-peca-do-painel` Cartão de peça do painel · `campo-de-mensagem-fotos` Campo de mensagem com fotos · `tabela-linha-atual` Tabela com linha atual · `quadro-link-esticado` Quadro com link esticado
- **Demonstrações animadas** (`demonstracoes`): `surgir-ao-rolar` Entrada ao rolar · `numero-animado` Número animado · `cursor-de-demonstracao` Cursor de demonstração · `miniatura-do-painel` Miniatura do painel
