# Sobreposição (Janelas e folhas)

- **Status:** em revisão
- **Componente:** `Sobreposicao` e partes em `src/app/components/ui/sobreposicao.tsx`
- **Data:** 2026-12-12
- **Branch:** `componente/sobreposicoes`
- **Documentação:** Janelas e folhas (`sobreposicoes#sobreposicoes-visao-geral`)

## Motivo
Proposta espelhada do DS Dani Moscatelli (mesma API e mesma anatomia). O DS tinha só o painel lateral (SidePanel) e o Dialog curto. Faltavam a janela grande no centro, a tela cheia e a folha inferior, com a mesma anatomia, a troca de modelo pela tela e um cabeçalho que encolhe ao rolar. O card de sobreposições do quadro pede os quatro modelos (janela grande/extra grande, tela cheia, painel lateral e folha inferior), com casos de uso, anatomia, estados, comportamento, acessibilidade, comparativo e exemplos interativos.

## Tela de origem
Cadastro em etapas aberto numa janela: no computador, janela grande no centro; no celular, painel lateral na tela inteira. Neste DS, a tela cheia mostra o cadastro da loja em 5 etapas (Responsável, Dados da loja, Plano, Revisão e Pagamento), com o Stepper no topo. Pedidos da dona do produto de 12/12/2026: cabeçalho com etiqueta, título, progresso e aviso de obrigatórios; título e etiqueta menores no celular (etiqueta tamanho P); cabeçalho mais baixo; ao rolar, o cabeçalho encolhe e fica só a barra de progresso com o nome da etapa; o mesmo comportamento no SidePanel.

## API
- `Sobreposicao`: `open`, `defaultOpen`, `onOpenChange`, `confirmarAoFechar`, `textosDaConfirmacao`, `bloquearFechamento`.
- `SobreposicaoGatilho`, `SobreposicaoFechar` (`asChild`).
- `SobreposicaoConteudo`: `modelo` ("grande" padrão, "extra-grande", "tela-cheia", "lateral", "inferior"), `modeloNoCelular` (abaixo de 1024 px), `alturaFixa`, `lado`, `larguraDoLateral` ("md", "lg"), `rotuloFechar`.
- `SobreposicaoCabecalho`: `titulo`, `descricao`, `situacao` (um ChipDeEstado acima do título), `compactarAoRolar` (ligado por padrão), `children` (conteúdo extra, como o progresso ou uma barra de ferramentas). `etiqueta` fica obsoleta: janelas e painéis não têm etiqueta.
- `SobreposicaoRecolhivel`, `SobreposicaoCorpo`, `SobreposicaoAcoes`, `SobreposicaoRodape`, `useSobreposicaoCompacta()`.
- Cadastro em etapas (`ui/cadastro-lojista.tsx`): `ProgressoDoCadastro`, `AvisoDeObrigatorios`, `MolduraDoCadastro dentroDeJanela`.
- Demonstração do cadastro da loja (`CadastroEmEtapasDemo`): `dentroDeJanela`, `onPendenteChange` e `onSalvandoChange`, para abrir em tela cheia e perguntar antes de fechar.
- SidePanel: mesma API de antes, desenhado pela Sobreposição (modelo lateral); `SidePanelHeader` ganha `compactOnScroll` e `children`.
- Etiqueta com marcador: tamanhos `p` (24 px), `m` (28 px), `g` (32 px), `auto` e `auto-p`.

```tsx
<Sobreposicao open={aberto} onOpenChange={setAberto} confirmarAoFechar={preenchido}>
  <SobreposicaoConteudo modelo="grande" alturaFixa modeloNoCelular="lateral" rotuloFechar="Fechar cadastro">
    <SobreposicaoCabecalho titulo="Quero ser parceiro">
      <ProgressoDoCadastro etapas={etapas} atual={atual} />
      <SobreposicaoRecolhivel><AvisoDeObrigatorios /></SobreposicaoRecolhivel>
    </SobreposicaoCabecalho>
    <SobreposicaoCorpo className="px-0 sm:px-0">
      <MolduraDoCadastro dentroDeJanela etapas={etapas} atual={atual}>…</MolduraDoCadastro>
    </SobreposicaoCorpo>
  </SobreposicaoConteudo>
</Sobreposicao>
```

## Revisão de 12/12/2026 (lote de correções)
- **Campos:** a própria borda muda de cor no foco (grafite, `--input-borda-foco`) e no erro (cor de erro), sem anel por fora e sem fundo rosa no erro; o rosa na borda do campo significa só erro, e o erro em foco mantém a borda de erro; o campo selecionado (em foco) ganha fundo cinza claro (`--input-fundo-foco`); o hover não muda nada; o rótulo muda de cor no erro e a mensagem fica embaixo. Vale para campo de texto, área de texto, seleção, senha, busca, valor, código, caixa de marcar, opção e escala de notas.
- **Faixas só com rolagem:** a caixa leva `data-rolagem`; o corpo marca `data-rolado-acima` e `data-mais-abaixo`. Sem rolagem, cabeçalho e ações ficam no branco; a faixa do cabeçalho aparece quando há conteúdo passando por baixo dele e a das ações enquanto há conteúdo embaixo. Degradê sutil do cinza claro ao branco, com `--duration-normal` e sem transição com "menos movimento".
- **Cabeçalho encolhe ao rolar:** a descrição e a situação somem e fica só o título, menor (18 px no celular, 20 px a partir de 640 px).
- **Sem etiqueta** dentro de janelas e painéis (exemplos e documentação).
- **Altura:** acompanha o conteúdo até 90% da tela; o cadastro em etapas tem altura fixa (`alturaFixa`). A extra grande passa a ir até 90% da altura.
- **Ações:** sempre duas, secundária na ponta esquerda e principal na ponta direita, rótulos de até duas palavras; no celular, lado a lado, metade da largura cada (grade de colunas iguais). A barra das etapas, dentro de uma janela, põe Voltar na ponta esquerda.
- **Pedido 1042:** situação "Entregue" no lugar da etiqueta; Fechar (secundária) e Editar (principal); Comprovante como botão link com ícone, em duas variações (no cabeçalho, como barra de ferramentas, e no fim do conteúdo). A faixa do cabeçalho chega até os cantos de cima; a alça da folha inferior volta a aparecer (a cor dela não existia).
- **Sair sem salvar?:** "Sair" (secundária, à esquerda) e "Continuar" (principal, à direita), lado a lado no celular; título e texto à esquerda (AlertDialog e Dialog com o rodapé do DS).
- **Etiquetas:** sem sombra e com o texto centralizado na altura.
- **Responsividade** dos cinco modelos documentada e testada em 390, 768 e 1280 px.

## Variações e estados
Quatro modelos estruturais (a janela grande tem a versão extra grande, de 1200 px). No painel lateral, os cantos de dentro são de 24 px (rounded-3xl), como no SidePanel deste DS. Estados documentados: carregando, vazio, erro, validação, processando (fechar bloqueado) e sucesso; confirmação ao fechar com dados preenchidos. Cabeçalho cheio e encolhido. Temas claro e escuro pelos tokens.

## Acessibilidade
Radix Dialog: `role="dialog"`, `aria-modal`, título e descrição ligados; foco preso dentro e devolvido a quem abriu; Esc, clique fora e X fecham (respeitando a confirmação e o bloqueio); rolagem da página travada. Partes escondidas do cabeçalho encolhido ficam com `aria-hidden`. Barra de progresso com nome acessível ("Etapa X de N: nome"). X com nome próprio (`rotuloFechar`) e alvo de 36 px. A alça da folha inferior é só visual; o X e o Esc continuam fechando. Com "menos movimento", a caixa aparece sem deslizar e o cabeçalho encolhe sem animação.

## Testes
- Revisão de 12/12/2026: Playwright em 390, 768 e 1280 px, nos cinco modelos e em todos os exemplos: sem rolagem horizontal, sem etiqueta, faixas ausentes sem rolar e presentes ao rolar, cabeçalho que encolhe, ações lado a lado (secundária à esquerda, metade da largura cada no celular), confirmação de sair, campos com erro só com a borda colorida e fundo branco, campo em foco com fundo cinza claro, hover sem mudança, etiquetas sem sombra, console sem erros.
- `pnpm build` sem erros; `pnpm catalogo:check` ok.
- Checagem de tipos dos arquivos novos e alterados: sem erros.
- Navegador (Playwright), 390 px e 1280 px: cadastro em 9 etapas aberto, cadastro da loja em tela cheia, erros de validação, confirmação ao fechar, detalhes (folha inferior no celular), análise (tela cheia no celular), edição no painel, configurações na folha inferior, anatomia e variações. Nenhum erro no console.
- Cabeçalho encolhido: com conteúdo para rolar, encolhe e fica estável (sem piscar) e volta no topo; com pouco conteúdo, não encolhe.
- Painel de contato existente (SidePanel) conferido no celular e no computador.

## Capturas
Entregues no card de sobreposições do quadro.

## Revisão das capturas

- **Foco grafite:** o campo selecionado usa borda grafite (`--input-borda-foco`, 5,4:1 no branco) e o fundo cinza claro; o rosa fica só para o erro.
- **Contorno de foco:** um só, grafite (`--foco-contorno`, via `--ring`), encostado no elemento, sem vão nem halo rosa; vale para todos os botões.
- **Sair sem salvar?:** o foco inicial vai para Continuar, a ação segura.
- **Testes:** `teste-sobreposicoes.cjs` confere a cor da borda em foco, a borda de erro em foco, o foco inicial em Continuar e o contorno único, em 390, 768 e 1280 px.
