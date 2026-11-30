# Busca do site do design system: a correspondência exata primeiro

- **Status:** implementada no branch, aguardando o "sim" da dona do produto
- **Arquivo:** `src/app/BuscaDoSite.tsx` (igual nos dois DS; não é componente de `ui/`, é a busca do próprio site do DS)
- **Usa do DS:** `Dialog`, `DialogContent`, `DialogTitle`, `DialogDescription` (`ui/dialog.tsx`); `Command`, `CommandInput`, `CommandList`, `CommandGroup`, `CommandItem` (`ui/command.tsx`); `Button` (`ui/button.tsx`, o botão Buscar no menu do celular)
- **Data:** 2026-11-30
- **Branch:** `claude/busca-ds`

## Motivo
Pedido da dona do produto (30/11/2026): "A busca dos DS também precisa melhorar. Se eu digito 'Aba' tem que me mostrar exatamente a correspondência de aba pra facilitar a encontrabilidade dos itens."

O que acontecia antes (medido nos dois sites no ar):
- os resultados saíam na ordem do menu, sem relevância; "aba" casava com "abaixo" e "acabamentos", que vinham antes de "Abas";
- o texto pesquisado incluía o nome da página e do grupo, e por isso subseções apareciam pelo nome da página;
- a página e a primeira subseção tinham o mesmo identificador (por exemplo "buttons"), e "Fundamentos" e "Botões" ficavam presos no topo de toda busca, mesmo sem corresponder (o rodapé dizia 5 resultados e a lista mostrava 7);
- não achava nomes de componentes (Tabs, Dica, MenuDaConta), nem seções fora do menu; "abas" não achava "aba";
- as setas não andavam pelos resultados, e no celular (abaixo de 768 px) não havia como abrir a busca.

## O que entra na busca
- Páginas e seções do menu lateral, nos dois idiomas (Dani Moscatelli).
- Todas as seções que o catálogo encontra nas páginas (`catalogo.json`, `paginas[].ancoras`), inclusive as que não estão no menu.
- Componentes do catálogo: nome do componente, todos os nomes exportados, arquivo e o texto "quando usar". O componente leva à seção onde ele é mostrado.
- Sinônimos só entre nomes que já existem no DS: Abas/Tabs, Dica/Tooltip, Contador/Badge, Etiqueta de estado/Chip de estado, Botão/Button.
- O catálogo só é baixado na primeira vez que a busca abre (arquivo separado), para não pesar na abertura do site.

## Como compara
Sem diferença de maiúsculas e acentos ("botao" = "botão"), com plural e singular simples ("abas" = "aba", "botões" = "botão", "pilares" = "pilar", "contadores" = "contador") e nomes de código separados em palavras ("MenuDaConta" = "menu da conta").

## Ordem
1. o nome é exatamente o que foi digitado;
2. o nome começa com o que foi digitado;
3. uma palavra do nome é o que foi digitado (antes) ou começa com ele (depois);
4. todas as palavras digitadas aparecem no nome, em qualquer ordem;
5. o nome de código do componente corresponde só em parte;
6. só a descrição ("quando usar") corresponde.

Pedaço no meio de uma palavra só conta a partir de 4 letras e fica por último ("aba" não acha mais "acabamentos"). No empate, vale a ordem do menu (a visão geral antes dos detalhes). Os resultados vêm em grupos (Páginas, Seções, Componentes), o grupo com o melhor resultado primeiro; cada linha mostra onde fica (grupo › página, ou página › seção · arquivo) e a parte encontrada fica destacada na base rosa clara (`--primary-muted`). Quando o que correspondeu foi outro nome (o outro idioma, um sinônimo ou um nome de código), ele aparece entre parênteses ao lado, destacado.

## Interação e acessibilidade
- Abre pelo botão Buscar do cabeçalho, por Ctrl + K (⌘K) e, no celular, pelo botão Buscar no topo do menu (no cabeçalho do celular não há espaço sem apertar os seletores de idioma e tema).
- O primeiro resultado (o mais exato) já vem selecionado: Enter abre. Setas andam pela lista (volta ao início no fim), e a lista rola junto. Esc fecha. No toque, tocar no resultado abre.
- A janela é o Dialog do DS (foco preso dentro, Esc, fundo `bg-sobreposicao`, entrada com fade e zoom do DS, sem animação com "menos movimento"); a lista é o Command do DS (caixa de combinação com lista, item ativo anunciado).
- Sem resultado: "Nada encontrado para “…”", uma sugestão de palavra mais curta e o atalho para o Catálogo de componentes.
- O número de resultados é anunciado aos leitores de tela. Item selecionado em cinza claro (`bg-muted`), como o hover; texto de apoio com contraste de 4,5:1 ou mais nele.
- Ao abrir um resultado, a janela fecha e a página rola até a seção, que para abaixo do cabeçalho e da trilha fixos (antes o título de algumas seções ficava escondido atrás deles, também pelo menu).

## Testes
Build, catálogo `--check`, comparação dos DS, todas as páginas sem erro (390 e 1280), cabeçalho de 320 a 1280 sem sobreposição nem rolagem lateral, axe 0 com a busca aberta (390 e 1280, claro e escuro, vazia, "Aba" e sem resultado) e as buscas de referência (Aba, abas, aba saiba mais, Tooltip, dica, etiqueta, botão, botao, card, menu da conta, contador, pilares, online, campo, erro) com os três primeiros resultados conferidos.
