# Tabela mestre: nome, preço e selo no título da coluna (comparação de planos)

- **Status:** proposta
- **Componente:** opção `cabecalho` da coluna em `TabelaAdaptavel` (`src/app/components/ui/tabela-adaptavel.tsx`), que a `TabelaMestre` repassa; novo `SeloDeDestaque` em `src/app/components/ui/selo-de-destaque.tsx`
- **Data:** 2026-12-02
- **Branch:** `componente/tabela-colunas-planos` (criada a partir de `componente/tabela-mestre`)
- **Documentação:** Exibição de dados › Tabela mestre, modelo "3.1 Comparação de planos" (`data#tabela-mestre`, bloco `data-modelo="planos"`)

## Motivo
Card tm-extra-6 "Tabela padrão: título da coluna com preço ou selo". Hoje, a comparação de planos do template de landing para lojistas tem nome, preço e selo no título da coluna, cada coluna com as partes numa altura; no cadastro do lojista, o título mostra só o nome. Resposta da dona do produto (02/12/2026): "Sim, mas tem que ter harmonia e alinhamento, e nesse print a proposta está ruim. Sugira outra mais estética, atraente e alinhada horizontalmente entre as colunas."

## O que já existia no catálogo
`TabelaMestre` com o modelo 3 (comparação: coluna em destaque e botões na linha de totais) e o `destaque` da coluna; o selo "Recomendado" com estrela existia só como marcação à mão dentro do card de preço e do template de preços. Por isso: uma opção nova na tabela que já existe e o selo promovido a componente (mesmo visual).

## API
```tsx
<TabelaMestre
  colunas={[
    { id: "recurso", titulo: "Recurso", principal: true, celula: … },
    { id: "pro", titulo: "Profissional", destaque: true, alinhar: "centro",
      cabecalho: { selo: "Recomendado", valor: "R$ 149,00", complemento: "/mês" }, celula: … },
  ]}
  linhaDeTotal={{ rotulo: "", celulas: { pro: <Button size="sm">Escolher</Button> } }}
  somenteLeitura mostrarTotal={false} paginar={false}
/>
<SeloDeDestaque>Recomendado</SeloDeDestaque>
```

## Variações e estados
- **Computador e tablet (tabela):** o cabeçalho tem três linhas. 1) Selos, acima da barra cinza, com o espaço reservado em todas as colunas (com selo ou não). 2) Nomes, em negrito, dentro da barra. 3) Preços (valor grande e complemento menor), dentro da barra. Como cada parte é uma linha da tabela, nomes, preços e selos ficam alinhados entre as colunas, mesmo quando um nome quebra de linha. A coluna sem partes ("Recurso") ocupa as duas linhas da barra, centrada na altura.
- **Coluna em destaque:** a faixa rosa (`--primary-suave`) vai contínua do título ao botão: sem fresta entre as linhas, no respiro abaixo da barra nem na linha dos botões.
- **Celular (largura de lista):** a comparação continua lado a lado e o card não rola para o lado. As opções ficam em colunas iguais (8 px entre elas); nomes e preços alinhados pela grade (subgrid); cada recurso numa linha inteira e, embaixo, a marca de cada opção na sua coluna; a faixa rosa da coluna em destaque vai da barra ao botão; os botões Escolher no fim, nas mesmas colunas. Até 4 opções.
- Sem seleção, ações da linha nem linhas que abrem (é uma tabela de leitura com escolha no fim).

- **Check e traço:** ficam numa caixa da altura de uma linha de texto, com o conteúdo centralizado, para o centro do ícone coincidir com o centro do nome do recurso na mesma linha (no computador e no celular).

## Acessibilidade
Tabela de verdade: o nome é o `th scope="col"`; selo e preço ficam no cabeçalho (`thead`), lidos ao percorrer os títulos. No celular, a lista das opções diz selo, nome e preço; cada recurso é um item com a marca de cada opção num `dl` (o nome da opção como `dt`, escondido na tela e lido pelos leitores). Estrela decorativa; o selo diz o texto. Contraste: texto `--primary-text` sobre o rosa ≥ 4,5:1. Botões com o nome do plano no rótulo.

## Testes
`pnpm build` e `node scripts/gerar-catalogo.mjs --check` sem erro nos dois DS; navegador em 1280 e 390 px: axe sem violações no modelo, sem erro no console, sem rolagem lateral; o modelo 3 (comparação sem partes) conferido sem mudança visual.

## Capturas
Capturas da sessão do modelo 3.1 em 1280 e 390 px.
