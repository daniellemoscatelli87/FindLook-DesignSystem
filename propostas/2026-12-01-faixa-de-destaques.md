# Faixa de destaques

- **Status:** em revisão
- **Componente:** `FaixaDeDestaques` e `DestaqueDaFaixa` em `src/app/components/ui/faixa-de-destaques.tsx`
- **Data:** 2026-12-01
- **Branch:** `claude/findlook-correcoes`
- **Documentação:** Exibição de dados › Faixa de destaques (`data#faixa-de-destaques`)

## Motivo
Nova proposta para o mapa de bairros da FindLook: no topo do card, uma faixa rosa clara dividida em duas metades por uma divisória curta, cada uma com um ícone na base e uma frase com a parte importante na cor da marca ("+N empresas novas para conferir"; "O bairro X é o que tem mais lojas"). Ela substitui o cartão sobre o mapa ("Para conferir") e o card de destaque ao lado do mapa ("Bairro com mais lojas"). O catálogo não tinha uma faixa com destaques lado a lado: o CardDeResumo é um card branco com partes e um destaque à direita; o ResumoEmLinha mostra números com rótulo embaixo, sem fundo da marca e sem ação; a FaixaDeBeneficios lista benefícios com título.

## Tela de origem
FindLook › Mapeamento › card "Mapa dos bairros".

## API
- `FaixaDeDestaques`: `itens`, `rotulo` (nome da lista para leitores de tela), `className`.
- Item: `id`, `icone`, `titulo` (a frase; a parte importante em `DestaqueDaFaixa`), `texto` (linha de apoio), `onClick` ou `href` (com `comoLink` para o Link do roteador), `ativo` (com `onClick`: botão de ligar e desligar), `rotulo` (nome lido, quando a frase não diz o que o toque faz).
- `DestaqueDaFaixa`: a parte importante da frase, em `--primary-text`.

## Variações e estados
Dois ou três destaques; com ação (botão, link, ligar e desligar) ou só informativos; com ou sem linha de apoio. Lado a lado a partir de 672 px de largura da faixa (divisória vertical curta), empilhados abaixo disso (divisória horizontal). Estados: parado, hover (branco do card com a sombra xs, a seta anda), foco (anel), pressionado (encolhe de leve), ligado (branco, borda da marca, X no lugar da seta). Entra com esmaecer; com menos movimento, sem animação.

## Acessibilidade
Lista com nome; destaque com ação é botão ou link com o nome da frase; `aria-pressed` no modo ligado e o texto de apoio diz o estado; seta e X além da cor; alvo de 44 px ou mais; `--primary-text` sobre o rosa claro (4,5:1 ou mais) e cinza de apoio escurecido para manter 4,5:1.

## Testes
`pnpm build` e `pnpm catalogo:check`; a seção aberta a 1280 e 390 px, sem erros no console. No produto: a faixa do mapa liga e desliga o modo das empresas para conferir e escolhe o bairro com mais lojas (390, 768 e 1280 px), nos testes de navegador do Mapeamento.

## Capturas
Na conversa da revisão: o mapa no computador, no tablet e no celular, nos dois modos, e o vídeo do fluxo.
