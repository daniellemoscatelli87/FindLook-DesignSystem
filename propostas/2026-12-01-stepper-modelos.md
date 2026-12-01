# Etapas (Stepper): padronização e quatro modelos

- **Status:** proposta
- **Componente:** `Stepper` (variantes `abas`, `icones`, `barra`, `vertical`), `StepperAcordeao` em `src/app/components/ui/stepper.tsx`; `MolduraDoCadastro` e `BarraDaEtapa` em `src/app/components/ui/cadastro-lojista.tsx`
- **Data:** 2026-12-01
- **Branch:** `componente/stepper`
- **Documentação:** Etapas (Stepper) (`stepper#stepper-demo`, `stepper-estados`, `stepper-controles`, `stepper-responsivo`, `stepper-modelos`, `stepper-conteudo`)

## Motivo
Pedido de padronização do Stepper: todas as etapas com a mesma largura, seja qual for o nome; todos os estados documentados e explicados; os controles como parte do padrão (Continuar principal e Voltar secundário, os dois no canto inferior direito, presos ao pé quando o formulário é mais alto que a tela); a responsividade definida; outros modelos, com ícones e animação, para escolher; e sugestões para a área de conteúdo de cada etapa.

## Tela de origem
Etapas (Stepper) › Demonstração (imagem enviada com Voltar à esquerda e Continuar à direita).

## API
- `Stepper`: as props de antes (`etapas`, `atual`, `concluidas`, `onIrPara`, `rotulo`, `textos`, `className`) e as novas `variante` ("abas" padrão, "icones", "barra", "vertical") e `comAtencao` (etapas feitas com algo a corrigir). `StepperEtapa` ganhou `icone` e `resumo`; `textos` ganhou `atencao`, `proxima` e `editar`.
- `StepperAcordeao`: as mesmas props (sem `variante`) e `children` (o conteúdo da etapa atual), `nivel` do título.
- `MolduraDoCadastro`: novas `variante`, `comAtencao` e `tituloDaLista`. Com `variante="vertical"`, a lista fica numa coluna de 18rem à esquerda, presa no topo ao rolar, a partir de 56rem; abaixo disso, vira a barra de progresso no topo.
- `BarraDaEtapa`: mesma API. Voltar (secundário) e Continuar (principal) juntos à direita a partir de 30rem; no celular, dividem a linha com a mesma largura (ou ficam um embaixo do outro, Continuar em cima, se os rótulos não cabem). Presa ao pé quando o formulário é mais alto que a tela, com sombra, e com a área segura do celular.
- Tudo compatível com o uso de antes: sem as props novas, o Stepper é o de abas.

## Variações e estados
- Modelos: abas numeradas (padrão), trilha com ícones, barra de progresso, lista lateral com resumo e acordeão.
- Estados, iguais em todos: feita (marcador cheio na cor do texto; botão com hover cinza e anel de foco quando reabre), atual (marcador na primária e o destaque do modelo), precisa de atenção (marcador âmbar com "!", o sinal do Alerta de aviso), próxima/bloqueada (cinza claro), todas feitas e compacto ("Etapa X de N · nome").
- Movimento com os tokens do DS (`--duration-normal`, `--duration-slow`, `--ease-snappy`, `--ease-back`): linhas que se preenchem, check que entra com um pequeno salto, sublinhado e etapa aberta que entram suavemente. Tudo parado com "menos movimento".

## Acessibilidade
Navegação com nome e lista ordenada; cada etapa diz posição e estado em texto ("Etapa 2 de 5, Empresa (etapa atual)"); estados por forma e texto, não só por cor; etapas feitas são botões com anel de foco; as futuras não recebem foco; foco no título da etapa a cada troca (o acordeão faz isso sozinho); alvos de 44 px no toque; a barra presa tem fundo próprio e respeita a área segura.

## Testes
`pnpm build` e `node scripts/gerar-catalogo.mjs --check`. Playwright em 390, 768 e 1280 px, temas claro e escuro: nenhum erro no console, sem rolagem horizontal, as cinco etapas com a mesma largura, Continuar e Voltar trocam de etapa com o foco no título, anel de foco visível numa etapa feita, barra presa no meio de um formulário longo e solta no fim, axe sem violações na página Etapas (Stepper). Regressão sem erros e sem violações nas demonstrações de cadastro que já existiam.

## Capturas
Vídeos e capturas da entrega na pasta de trabalho (`stepper/videos/` e `stepper/cap/`), em celular e computador.
