# Aviso temporário (toast): faixa no topo e barra no rodapé

- **Status:** proposta
- **Componente:** `Toaster` em `src/app/components/ui/sonner.tsx` (chamadas `toast.success`, `toast.error`, `toast.warning`, `toast.info` e `toast.loading` de "sonner")
- **Data:** 2026-12-11
- **Branch:** `componente/alerta`
- **Documentação:** Feedback › Aviso temporário (`feedback#toasts`)

## Motivo
O aviso temporário era um cartão branco no canto da tela, sem a linguagem de cor dos alertas, e a documentação desenhava as variantes à mão. Na revisão dos alertas, o aviso ganhou a mesma linguagem de cor do alerta e um formato próprio para cada tela: no computador, uma faixa que cobre o cabeçalho; no celular, uma barra perto do polegar, com regra de escrita para caber em duas linhas.

## Tela de origem
Revisão dos alertas (card "alerta-revisao"): retorno de salvar, enviar e carregar em formulários e painéis.

## API
- `<Toaster />` uma vez na raiz do app; `duration` (padrão 5000 ms) e as demais props do Sonner continuam aceitas.
- `toast.success | error | warning | info | loading(titulo, { description, id })`. Prefira sempre um tipo; sem tipo, o aviso usa o tom de informação.

## Variações e estados
- Computador e tablet: faixa de ponta a ponta no topo, da altura do cabeçalho (medida ao rolar e ao mudar o tamanho da tela; sem cabeçalho, `--altura-cabecalho` ou 64 px); ícone e frase única em negrito, centralizados, com o título e a descrição juntos e um ponto entre eles; borda só embaixo e `--shadow-md`; desce de cima e sai subindo.
- Celular (abaixo de 640 px): barra no rodapé com 16 px de margem, cantos retos, borda discreta e `--shadow-xl`; título em negrito em cima e descrição em cinza embaixo; ícone alinhado com o título; sobe de baixo e sai descendo.
- Cores por tipo: sucesso, erro, aviso e informação com os tokens do alerta; carregando no tom de informação, com o ícone girando.
- Linha do tempo de 3 px no pé, que cresce da esquerda para a direita e para com o mouse em cima; sem ela no carregando e com "menos movimento".
- Regra de escrita: no celular, no máximo duas linhas; título e descrição com até 30 caracteres cada, contando os espaços; título sem ponto final; o aviso não corta o texto.

## Acessibilidade
- Cor nunca sozinha: ícone e texto dizem o tipo; o ícone fica escondido dos leitores de tela.
- "x" com nome, 32 px de desenho e 44 px de área de toque no celular.
- "Menos movimento": sem deslizar, sem a linha do tempo e com o ícone do carregando parado.

- **Cores e contraste:** dentro do aviso, a biblioteca sonner declara as próprias `--success-text`, `--info-text`, `--warning-text` e `--error-text`, que valiam no lugar dos tokens (título de 2,8:1 a 4,0:1). O `Toaster` passa `inherit` nesses quatro nomes, e o aviso usa os tokens do DS. O `--warning-text` do tema claro passou de `#A66200` para `#A15F00` (opção 1 aprovada em 11/12/2026). Título medido no navegador, no computador e no celular: sucesso 4,78:1, erro 5,24:1, aviso 4,63:1, informação 4,74:1.

## Testes
- `pnpm build` sem erros e `pnpm catalogo:check` OK.
- Feedback › Aviso temporário conferida com Playwright em 1280 e 390 px, clicando no botão Erro do Experimente: no computador, faixa de 1280 × 64 px no topo com "Não foi possível salvar. Verifique a conexão." numa linha; no celular, barra de 358 px de largura no rodapé (16 px de margem) com o título e a descrição em duas linhas. Sem erros no console e sem rolagem horizontal.

## Capturas
Entregues no card "alerta-revisao" do quadro.
