# Cabeçalho com ilustração: trilha (CabecalhoComIlustracao)

- **Status:** proposta
- **Componente:** `CabecalhoComIlustracao` (evolução), em `src/app/components/ui/cabecalho-com-ilustracao.tsx`. Só no FindLook Design System (o DS Dani Moscatelli não tem este componente).
- **Data:** 2026-12-02
- **Branch:** `claude/cabecalho-padrao`
- **Documentação:** Padrões do produto › Abertura de página de desempenho (`produto#produto-abertura-desempenho`).

## Motivo
Card da dona do produto (02/12/2026), "Inconsistência no Header que já foi publicado": o cabeçalho das telas administrativas precisa seguir o modelo publicado em 01/12 (trilha sempre visível, até 3 níveis, "voltar" no celular e no tablet). As páginas do FindScore no painel da loja abrem com o `CabecalhoComIlustracao`, que não tinha trilha: a abertura ficava sem caminho e as páginas de segundo nível (Critérios, Recomendações etc.) usavam um botão "Voltar" feito à mão no produto. Em vez de recriar a trilha no produto, o componente do DS passa a recebê-la.

## Tela de origem
Painel da loja do FindLook: `/painel/findscore/` e as sete páginas de `/painel/findscore/<parte>/`.

## API
Props novas (todas opcionais; sem elas, nada muda):
- `trilha`: `{ rotulo, href?, onClick? }[]`, da página mais alta até a atual. O último item é a página atual e deve ter o mesmo nome do título (o título pode ser um elemento, como a marca, então o nome vem na trilha);
- `componenteDeLink`: o link do roteador do produto;
- `textos`: `{ trilha?, voltarPara?, niveisAnteriores? }`.

A trilha é a `Trilha` do DS (`ui/breadcrumb.tsx`), a mesma do `CabecalhoDaPagina`, no modo automático.

## Variações
- Sem trilha (como antes).
- Com trilha de 2 níveis (página de primeiro nível: a área e a página).
- Com trilha de 3 níveis ou mais (os anteriores no "…").
- Fundos "suave", "pagina" e "nenhum": a trilha fica acima do cabeçalho em todos.

## Comportamento e acessibilidade
- Computador (a partir de 1280 px): a trilha inteira, no máximo 3 níveis, numa `<nav>` com a página atual marcada (`aria-current`).
- Tablet e celular (abaixo de 1280 px): seta de voltar ("Voltar para" + a página de cima) e o nome da página; o nome não é repetido para leitores de tela.
- 24 px entre a trilha e o título, como no `CabecalhoDaPagina`. Alvo de toque da seta com 44 px.

## Testes
- `pnpm build` e `pnpm catalogo:check`.
- No produto (FindLook), `tests/navegador/findscore.cjs` com a trilha na abertura e nas páginas de segundo nível, em 1280, 768 e 390 px, axe sem violações e sem erro no console.

## Capturas
Antes e depois da abertura do FindScore e da página Critérios a 1280, 768 e 390 px, entregues junto desta proposta (pasta de capturas da sessão).

## Depois
- Depois (04/12/2026): a documentação do cabeçalho fica em Componentes › Cabeçalhos e menus › Tipos, aba Páginas temáticas (`cabecalhos-e-menus#cabecalho-com-ilustracao`), só com o cabeçalho (título, frase de apoio, descrição, ilustração e a trilha). A página de exemplo inteira (card de nota, lista de progresso, checklist de ações e faixa de benefícios) continua em Padrões do produto › Abertura de página de desempenho (`produto#produto-abertura-desempenho`), com um aviso que leva à documentação do cabeçalho.
