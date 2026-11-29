# Tipos de etiqueta

- **Status:** decidida pela dona do produto (28 e 29/11/2026); prévia para aprovação: `etiquetas/visao-geral-fl.png` da pasta de trabalho
- **Componentes:** `EtiquetaComMarcador`, `EtiquetaDeSecao`, `EtiquetaDeTema`, `GrupoDeEtiquetasDeTema`, `htmlDaEtiquetaComMarcador`, `htmlDaEtiquetaDeSecao`, `htmlDasEtiquetasDeTema` em `src/app/components/ui/etiqueta.tsx` (arquivo idêntico no DS Dani Moscatelli); `ChipDeEstado` (tom `novo`, sempre com ícone); `PilulaDeDestaque` (só documentação)
- **Classes:** `.ds-etiqueta-marcador` (+ `__ponto`, `__icone`, `--pequena`, `--contorno`), `.ds-etiqueta-secao`, `.ds-etiqueta-tema`, `.ds-grupo-etiquetas-tema`, `.ds-etiqueta__texto` (bloco `@ds-css-puro` do theme.css, igual nos dois DS)
- **Tokens novos:** `--etiqueta-secao-fundo` e `--etiqueta-secao-borda` (claro: pink-50 e pink-100; escuro: marca a 15% e pink-300 a 35%). São de componente porque a escala da marca tem outro nome em cada DS (crimson e pink) e o bloco de CSS puro é o mesmo nos dois.
- **Branch:** `claude/tipos-de-etiqueta`

## Motivo
"A gente não vai levar por exemplo tag do Hero, a gente vai levar tipos ... e explicar em que situações eles são usados, ou seja criando um modelo a ser replicado." "Padronize as etiquetas do Hero para que todas tenham o mesmo tamanho de tipografia altura cor." Havia um Selo (hero), um SeloSecao, o "Novo" do ProductCard feito com o Selo, tags feitas à mão na documentação e chips de estado sem ícone, com o rosa suave de "pede ação" parecido com o vermelho de erro.

## Os cinco tipos
| Tipo | Situação | Desenho |
|---|---|---|
| Etiqueta com marcador | a) abertura do topo da página, uma por página; b) destaque sobre a foto de um card, uma por card, sempre pequena | branco 95%, borda graphite-200, sombra pequena, texto graphite-700 negrito em caixa alta, ponto de 8 px na cor da marca (parado) ou ícone Lucide; celular 28 px / 11 px / 0,18em / 12 px; computador (640 px ou mais) 32 px / 12 px / 0,2em / 16 px; `variante="contorno"` para fundo escuro |
| Etiqueta de seção | acima do título de uma seção, uma por seção, sem clique | modelo "PROVA SOCIAL & RECONHECIMENTO": tom 50/100 da marca, texto `--primary-text`, sem ponto; celular 25 px / 11 px / 12 px; computador 30 px / 12 px / 16 px |
| Pílula de destaque | credenciais e prova social | a PilulaDeDestaque (já existia) |
| Etiqueta de tema | área, segmento, assunto; várias por item; sem clique (filtro = ChipFiltravel) | retângulo de 8 px, 24 px, `--muted` / `--border` / `--foreground`, 12 px médio, como escrito |
| Etiqueta de estado | o estado de um item | ChipDeEstado sempre com ícone (Online/Offline com o ponto); cores dos alertas; `tom="novo"` (e `"marca"`) é o único preenchido, cor da marca com texto branco |

Contadores (números em abas e listas) ficam no Badge neutro (`variant="secondary"`); o sino do painel é a exceção na cor da marca.

## Decisões tomadas aqui
- Nome dos tipos e da API: `marcador` ("ponto" ou um ícone), `variante` ("clara" | "contorno"), `tamanho` ("auto" | "pequena").
- Corte de celular: 640 px, o mesmo do DS (variante `toque:` e `sm:`).
- O marcador (ponto e ícone) usa `--primary` nas duas variantes, para o mesmo sinal ter a mesma cor.
- Etiqueta de tema como retângulo (a pílula fica para estado e filtro) e componente novo: não havia componente, e o Badge fica para contadores.
- `Selo` e `SeloSecao` continuam (obsoletos) e desenham os tipos novos, para os produtos não quebrarem na sincronização.
- O ícone do ChipDeEstado continua opcional no código, só por compatibilidade; a regra é usar sempre.

## Acessibilidade
Marcadores e ícones `aria-hidden`; o texto diz tudo. Contraste medido no navegador (texto sobre o fundo efetivo): com marcador 10,6:1 (escuro 11,8; contorno 14,2), marcador 4,6:1 (escuro 3,8); seção 5,9:1 (escuro 6,9 a 8,6); tema 19,4:1 (escuro 14,2); pílula 20,3:1; estado: novo 4,62:1, sucesso 4,7, aviso 6,3, erro 5,4, info 4,9, neutro 19,4 (escuro: 5,3 / 8,1 / 7,3 / 5,7 / 14,7).

## FindLook: a decidir pela dona do produto
- A etapa "Cadastro" da ativação de lojas usa `tom="marca"`, que agora é preenchido (o mesmo que "novo").
- O Badge com tons (etiquetas de atributo: "Nova" em rosa suave, "Revisar tipo", "Editada à mão") e o StatusChip ("A confirmar" em rosa, "Sugerido por IA") seguem o desenho antigo.
- As etiquetas de estoque do ProductCard ("Última peça" preenchida em pink, "Esgotada") ficaram como estavam.

## Testes (29/11/2026)
Build sem erro; catálogo `--check` em dia; `comparar-ds.mjs` com saída 0; `todas-paginas.js` (34 páginas) e `quebras-paginas.js` sem falha; `cab-check.cjs` só com as sobreposições esperadas dos seletores de idioma e tema; `grid-colunas-check.cjs` sem falha; `cards-altura-check.cjs` sem falha; axe sem violações na página nova a 390 e 1280 px, claro e escuro. Capturas em `etiquetas/` da pasta de trabalho.

## Documentação no padrão (29/11/2026)
Pedido da dona do produto ("Vc precisa seguir o padrão de documentação dos componentes"): cada tipo virou um bloco no padrão das páginas de componente (`SectionBlock`): quando usar e quando não usar, arquivo, componentes, exemplo ao vivo, variações, estados, props, HTML puro, acessibilidade, como usar e faça/não faça. A acessibilidade de cada tipo traz o contraste medido neste DS; o da etiqueta de estado foi medido de novo sobre o card da documentação, no claro e no escuro (axe, 29/11/2026). Mesmas âncoras; nenhum componente mudou.
