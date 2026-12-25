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
- Estados, iguais em todos e só com a paleta da marca e os cinzas do DS: próxima/bloqueada (contorno cinza, o da Timeline), atual (cheia na primária, a única forte), feita (círculo rosa claro --primary-muted com check ou número na cor de texto da primária; linhas na primária a 40%; hover com contorno rosa e nome na cor de texto da primária, sem fundo), precisa de atenção (o mesmo rosa claro da feita com "!" e frase em cinza), todas feitas e compacto ("Etapa X de N · nome").
- Movimento da Timeline nos modelos ícones e vertical: a linha vai até a próxima etapa e só então o marcador dela acende e cresce. Abas com sublinhado que desliza; barra fina (4 px) com só a parte atual forte.
- Movimento com os tokens do DS (`--duration-normal`, `--duration-slow`, `--ease-snappy`, `--ease-back`): linhas que se preenchem, check que entra com um pequeno salto, sublinhado e etapa aberta que entram suavemente. Tudo parado com "menos movimento".

## Acessibilidade
Navegação com nome e lista ordenada; cada etapa diz posição e estado em texto ("Etapa 2 de 5, Empresa (etapa atual)"); estados por forma e texto, não só por cor; etapas feitas são botões com anel de foco; as futuras não recebem foco; foco no título da etapa a cada troca (o acordeão faz isso sozinho); alvos de 44 px no toque; a barra presa tem fundo próprio e respeita a área segura.

## Testes
`pnpm build` e `node scripts/gerar-catalogo.mjs --check`. Playwright em 390, 768 e 1280 px, temas claro e escuro: nenhum erro no console, sem rolagem horizontal, as cinco etapas com a mesma largura, Continuar e Voltar trocam de etapa com o foco no título, anel de foco visível numa etapa feita, barra presa no meio de um formulário longo e solta no fim, axe sem violações na página Etapas (Stepper). Regressão sem erros e sem violações nas demonstrações de cadastro que já existiam.

## Capturas
Vídeos e capturas da entrega na pasta de trabalho (`stepper/videos/` e `stepper/cap/`), em celular e computador.

## Revisão (rodada 2, 2026-12-01)
Pedido: cores dos estados dentro da paleta, etapas feitas mais leves, um modelo com a animação da Timeline, hover sem bloco de fundo e documentação mais organizada. Feito: estados refeitos (ver Variações e estados); hover só muda a cor dos elementos; movimento da Timeline nos modelos ícones e vertical; página reorganizada em visão geral, estados, modelos (cada um com experimente, estados e largura juntos), controles, conteúdo, acessibilidade e uso. Mesmos testes da primeira entrega, de novo.

## Revisão (rodada 3, 2026-12-02)
| Pedido | O que mudou | Onde ver |
|---|---|---|
| Cores dos estados dentro da paleta | Só primária, rosa claro da marca (--primary-muted), cor de texto da primária e os cinzas do DS; saiu o vermelho de erro tracejado | Estados: o que cada um significa |
| Etapa feita leve (menos a barra) | Feita = círculo rosa claro com check; linhas feitas na primária a 40%; barra fina (4 px) com só a parte atual forte | Estados e cada modelo (Estados e largura neste modelo) |
| "Precisa de atenção" sem confundir com erro ou atual | O mesmo rosa claro da feita, com "!" no lugar do check e frase em cinza | Estados; cada modelo |
| Animação no estilo da Timeline | Trilha com ícones e lista lateral: a linha vai até a próxima etapa e só então ela acende e cresce; abas com sublinhado que desliza | Modelo 1 e Modelo 3 (Experimente) |
| Documentação organizada | Visão geral com as palavras; estados; modelos com experimente, estados e largura juntos; controle de largura agora é o Controle segmentado (Celular, Tablet, Computador), que não parece a barra | Página Etapas (Stepper) |
| Hover sem bloco | Contorno rosa no marcador e nome em vermelho | Visão geral (passe o mouse na etapa feita) |
| Abas com a mesma largura | Grade de colunas iguais (mantido) | Padrão: abas numeradas |
| Voltar e Continuar no canto inferior direito, fixos em formulário longo | BarraDaEtapa (mantido) | Voltar e Continuar |
| Responsividade definida | Tabela por modelo e prévia Celular, Tablet, Computador | Cada modelo |
| Área de conteúdo | Regras e combinações (mantido) | Área de conteúdo |

## Proposta da rodada 4 (2026-12-02), para validar
| Estado | Com ícones | Com números | Barra | Tokens |
|---|---|---|---|---|
| Próxima | Contorno cinza, ícone cinza | Contorno cinza, número cinza | Cinza | --graphite-200 (--graphite-700 no escuro), --muted-foreground, --secondary |
| Atual | Vermelho cheio, ícone branco | Vermelho cheio, número branco, sublinhado | Rosa claro com contorno | --primary, --primary-foreground, --primary-muted, --primary a 50% |
| Feita (já passou) | Verde clarinho, check no lugar do ícone | Verde clarinho, o número fica, selo verde com check no canto inferior direito | Verde claro | --success-muted, --success-text, --success, --success-foreground; linhas --success a 40% |
| Precisa de atenção | Rosa claro, borda tracejada vermelha, "!" dentro | Rosa claro, borda tracejada vermelha, o número fica, selo vermelho com "!" no canto inferior direito | Vermelho e a frase em vermelho | --error-muted, --error-text, --error, --background |

Contraste medido (texto e sinais sobre o próprio fundo): de 4,55:1 a 9,21:1 nos dois DS e nos dois temas. O selo "!" usa --error-text (e não --error) porque o --error do FindLook com branco dá 3,98:1.

## Rodada 5 (2026-12-02)
Selos do stepper de números (check verde e "!" vermelho) no canto inferior direito do círculo, fora do número. Borda tracejada da atenção no stepper de ícones confirmada.

## Rodada 6 (2026-12-02)
| Estado | Com ícones | Com números | Barra |
|---|---|---|---|
| Próxima | Contorno cinza, ícone cinza | Contorno cinza, número cinza | Cinza |
| Atual | Vermelho cheio, ícone branco | Vermelho cheio, número branco, sublinhado | Rosa claro (--primary-muted), sem contorno |
| Feita | Verde clarinho, check no lugar do ícone | Verde clarinho, check no lugar do número | Verde claro (--success a 40%) |
| Precisa de atenção | Rosa claro, tracejado vermelho, "!" no lugar do ícone, pulsando | Rosa claro, tracejado vermelho, "!" no lugar do número, pulsando | Vermelho (--error) com o sinal de alerta no meio, pulsando |

- Abas numeradas: legenda "Etapa N" (text-caption, o menor tamanho do DS) embaixo do nome; os selos saíram.
- Pulso: a animação `ds-pilares-pulso` da Lista de pilares (as bolinhas da seção do Programa Projeto Piloto), 2,8 s, no vermelho de erro (22%), halo de 6 px; parada com "menos movimento". No FindLook, a mesma animação foi acrescentada ao `theme.css`.
- Barra conforme a imagem de referência, sem a frase embaixo (o estado continua para leitores de tela).
## Rodada 7 (2026-12-06)
| Pedido | O que mudou | Onde ver |
|---|---|---|
| Voltar com seta para a esquerda | ArrowLeft sempre visível no Voltar da BarraDaEtapa | Voltar e Continuar |
| Rodapé dos botões como o do painel lateral | BarraDaEtapa com a classe `.ds-painel-lateral__acoes`: faixa clara com degradê, sem linha nem sombra | Voltar e Continuar |
| Linha sólida na etapa com "!" | Contorno contínuo (--error-text) no marcador de atenção, em todos os modelos; o pulso continua | Estados |
| Estados aguardando e desabilitado | `aguardando`: âmbar claro com relógio (--warning-muted, --warning-text; barra --warning). `desabilitadas`: base cinza com cadeado (--disabled, --disabled-foreground), aria-disabled, sem clique | Estados e cada modelo |
| Linha entre etapas sempre cinza | Trilho --border; parte percorrida --muted-foreground a 50%, com o mesmo movimento da Timeline | Trilha com ícones e lista lateral |
| Espaço do Stepper ao conteúdo no celular | 24 px acima do Stepper; até o título: 32 px nas abas (da linha), 40 px nos ícones e na barra (do marcador e do trilho) | Cada modelo no celular |
| Alerta menor no celular | Sinal no meio da barra com 24 px e ícone de 16 px abaixo de 40rem (32 e 24 px a partir daí) | Barra de progresso |
| Caixa de notificação na área de conteúdo | MolduraDoCadastro `aviso`: AlertaComAcao erro ou aviso (com relógio) e onFechar, acima do título; fica nas etapas seguintes até a pessoa fechar | Área de conteúdo › Avisos da etapa |

O acordeão e os formatos de conteúdo ficaram como estavam (o marcador do acordeão é o mesmo, então o contorno da atenção também ficou contínuo nele).

## Rodada 8 (2026-12-08)
| Pedido | O que mudou | Onde ver |
|---|---|---|
| Caixa vermelha com o mesmo "!" | O aviso vermelho do exemplo usa `icone={<CircleAlert />}` do AlertaComAcao; o ícone de erro do DS não mudou | Área de conteúdo › Avisos da etapa |
| Cadeado num círculo na barra | Na barra, relógio e cadeado ficam num círculo como os marcadores dos outros modelos: cinza (--disabled, --disabled-foreground) e âmbar claro | Barra de progresso |
| Mesmo amarelo da barra e dos outros modelos | A parte aguardando e o círculo do relógio usam o âmbar claro opaco (bg-card com --warning-muted por cima) e o ícone --warning-text, iguais ao marcador dos outros modelos | Barra de progresso |
| Desfoque no rodapé, como padrão | `.ds-painel-lateral__acoes` ganhou desfoque de 12 px (--painel-lateral-desfoque) atrás dos botões, com a faixa a 85% (--painel-lateral-faixa-vidro); com "menos transparência" volta à faixa cheia. Vale para SidePanelActions, o Sheet com as classes e a BarraDaEtapa | Painel lateral › Faixas; Voltar e Continuar |
| Validação de campo embaixo do campo | O CEP do exemplo valida no próprio campo (Campo com `erro`, mensagem com "!", foco no campo) e a etapa não avança. A caixa do topo ficou só para situações da etapa: o vermelho virou "Não conseguimos salvar o endereço" (fictício) e o amarelo continua ("Estamos conferindo os dados da empresa", também da etapa). Regra: "Validação de campo fica abaixo do campo, nunca na caixa do topo" | Área de conteúdo › Avisos da etapa |
| Linha entre as etapas | Duas propostas, lado a lado, sem decidir: A, o divisor suave (DivisorSuave, um tom só, que some nas pontas; ganhou a orientação vertical) passando por trás dos ícones; B, a linha de base embaixo com o trecho da etapa atual, como nas abas numeradas. Prop `ligacao` no Stepper ("linha", o desenho de hoje e o padrão até a escolha; "suave"; "embaixo") | Trilha com ícones › Linha entre as etapas: duas propostas |

Avaliação nos outros modelos: nas abas numeradas, a proposta A deixa a linha de base sumir nas pontas, e a B já é o desenho delas; na lista lateral, a A é a mesma linha na vertical e a B é a linha de base ao lado da lista com o trecho da etapa atual; no celular, a lista vira a barra e nada muda. A barra e o acordeão não têm linha entre as etapas.

## Rodada 9 (2026-12-09)
| Pedido | O que mudou | Onde ver |
|---|---|---|
| s9 "Proposta B" | A linha embaixo virou o desenho oficial e único: trilha com ícones e abas numeradas sobre a linha cinza de base (--border), com o trecho da etapa atual na primária, que desliza; lista lateral com a linha de base ao lado da lista e o trecho da etapa atual. A linha nunca escurece. Saíram a prop `ligacao` (e o tipo `StepperLigacao`), o desenho de hoje (linha entre os marcadores, com a parte percorrida mais escura) e a proposta A (DivisorSuave); o DivisorSuave continua no DS, com a orientação vertical. A seção "Linha entre as etapas: duas propostas" saiu da página | Trilha com ícones; Abas numeradas; Lista lateral; Estados |
| s10 "Só abaixo do campo." | No Stepper, os erros de campo aparecem só embaixo de cada campo, mesmo com 2 ou mais, sem resumo no topo. `EtapaDoCadastro` não mostra mais o ResumoDeErros; `resumoDeErros` continua aceito e só faz o leitor de tela ouvir quantos campos conferir (AnuncioDeErros, invisível). Ao Continuar, o foco vai ao primeiro campo com erro (irAoPrimeiroErro). O exemplo do Endereço mostra 2 erros juntos (CEP e Número). O ResumoDeErros continua no DS (Campos) | Área de conteúdo › tabela de conteúdos e Avisos da etapa |
| s11 "Sim iguale!" | O "!" de precisa de atenção é o ExclamationMark (novo, em `ui/icones-complementares`, sem círculo; a Lucide 1.70.0 não tem o ponto de exclamação sozinho) no marcador de todos os modelos, nos textos "Precisa de atenção" da lista e do acordeão e no aviso vermelho (AlertaComAcao `icone`). Na barra, a parte com problema ficou rosa claro (--error-muted opaco sobre o card) com contorno --error-text, e o sinal ficou num círculo igual ao marcador dos outros modelos (rosa claro, borda e "!" em --error-text), com o pulso | Barra de progresso; Estados; Avisos da etapa |

Mantido até a resposta da dona do produto: a frase de ajuda do CEP ("Neste exemplo, qualquer CEP diferente de 00000-000 é aceito.").
