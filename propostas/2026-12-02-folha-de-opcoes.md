# Folha de opções

- **Status:** proposta
- **Componente:** `FolhaDeOpcoes` em `src/app/components/ui/folha-de-opcoes.tsx`
- **Data:** 2026-12-02
- **Branch:** `componente/tabela-mestre`
- **Documentação:** Sobreposições › Folha de opções (`overlays#folha-de-opcoes`)

## Motivo
"O botão ordenar abre aquela modal que sai do footer; ela já está sendo usada em algum dos produtos [...] se não for [parte do DS], precisa ser padronizada." O DS FindLook já tinha a FolhaDeOpcoes dentro de `ui/conversa.tsx` (a lista que abre por baixo na conversa simulada); ela vira um componente próprio, igual nos dois DS.

## Tela de origem
Tabela mestre no celular: o botão Ordenar.

## API
`titulo`, `opcoes` ({ id, titulo, descricao? }), `aberta`, `onFechar`, `onEscolher` (a API de antes), mais `selecionada` (o id da opção atual), `moldura` ("contida", padrão: dentro de uma moldura; "tela": a folha da tela inteira, a gaveta do DS, que fecha arrastando), `descricao` e `textos` ({ fechar, atual }).

## Variações e estados
Moldura "tela" e "contida". Fechada, aberta, opção atual marcada (visto e negrito), opção tocada (fundo cinza), foco pelo teclado.

## Acessibilidade
Janela com nome (o título); o foco fica dentro e volta a quem abriu (moldura "tela"); a opção atual é lida como atual; Esc, o fundo e o X fecham; linhas de 56 px; com menos movimento, aparece sem deslizar.

## Testes
`pnpm build`, catálogo em dia, tipos sem erro; no celular (390 px): abrir pelo Ordenar, axe sem violações na folha, escolher reordena e fecha, a opção atual marcada ao reabrir, Esc fecha, arrastar para baixo fecha, console sem erros.

## Capturas
Vídeo da tabela no celular (linha aberta e Ordenar).
