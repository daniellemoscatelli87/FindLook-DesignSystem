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
- `SobreposicaoCabecalho`: `etiqueta`, `titulo`, `descricao`, `compactarAoRolar`, `children` (conteúdo extra).
- `SobreposicaoRecolhivel`, `SobreposicaoCorpo`, `SobreposicaoAcoes`, `SobreposicaoRodape`, `useSobreposicaoCompacta()`.
- Cadastro em etapas (`ui/cadastro-lojista.tsx`): `ProgressoDoCadastro`, `AvisoDeObrigatorios`, `MolduraDoCadastro dentroDeJanela`.
- Demonstração do cadastro da loja (`CadastroEmEtapasDemo`): `dentroDeJanela`, `onPendenteChange` e `onSalvandoChange`, para abrir em tela cheia e perguntar antes de fechar.
- SidePanel: mesma API de antes, desenhado pela Sobreposição (modelo lateral); `SidePanelHeader` ganha `compactOnScroll` e `children`.
- Etiqueta com marcador: tamanhos `p` (24 px), `m` (28 px), `g` (32 px), `auto` e `auto-p`.

```tsx
<Sobreposicao open={aberto} onOpenChange={setAberto} confirmarAoFechar={preenchido}>
  <SobreposicaoConteudo modelo="grande" alturaFixa modeloNoCelular="lateral" rotuloFechar="Fechar cadastro">
    <SobreposicaoCabecalho etiqueta="Parceiros" titulo="Quero ser parceiro" compactarAoRolar>
      <ProgressoDoCadastro etapas={etapas} atual={atual} />
      <SobreposicaoRecolhivel><AvisoDeObrigatorios /></SobreposicaoRecolhivel>
    </SobreposicaoCabecalho>
    <SobreposicaoCorpo className="px-0 sm:px-0">
      <MolduraDoCadastro dentroDeJanela etapas={etapas} atual={atual}>…</MolduraDoCadastro>
    </SobreposicaoCorpo>
  </SobreposicaoConteudo>
</Sobreposicao>
```

## Variações e estados
Quatro modelos estruturais (a janela grande tem a versão extra grande, de 1200 px). No painel lateral, os cantos de dentro são de 24 px (rounded-3xl), como no SidePanel deste DS. Estados documentados: carregando, vazio, erro, validação, processando (fechar bloqueado) e sucesso; confirmação ao fechar com dados preenchidos. Cabeçalho cheio e encolhido. Temas claro e escuro pelos tokens.

## Acessibilidade
Radix Dialog: `role="dialog"`, `aria-modal`, título e descrição ligados; foco preso dentro e devolvido a quem abriu; Esc, clique fora e X fecham (respeitando a confirmação e o bloqueio); rolagem da página travada. Partes escondidas do cabeçalho encolhido ficam com `aria-hidden`. Barra de progresso com nome acessível ("Etapa X de N: nome"). X com nome próprio (`rotuloFechar`) e alvo de 36 px. A alça da folha inferior é só visual; o X e o Esc continuam fechando. Com "menos movimento", a caixa aparece sem deslizar e o cabeçalho encolhe sem animação.

## Testes
- `pnpm build` sem erros; `pnpm catalogo:check` ok.
- Checagem de tipos dos arquivos novos e alterados: sem erros.
- Navegador (Playwright), 390 px e 1280 px: cadastro em 9 etapas aberto, cadastro da loja em tela cheia, erros de validação, confirmação ao fechar, detalhes (folha inferior no celular), análise (tela cheia no celular), edição no painel, configurações na folha inferior, anatomia e variações. Nenhum erro no console.
- Cabeçalho encolhido: com conteúdo para rolar, encolhe e fica estável (sem piscar) e volta no topo; com pouco conteúdo, não encolhe.
- Painel de contato existente (SidePanel) conferido no celular e no computador.

## Capturas
Entregues no card de sobreposições do quadro.
