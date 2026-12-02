import React, { useEffect, useRef, useState } from "react";
import { Archive, Download, FileSpreadsheet, Link2, Plus, Send, Trash2 } from "lucide-react";
import { useI18n } from "../../../i18n";
import { CabecalhoDaPagina, AbasDaPagina, type AcaoDoMenuDaPagina } from "../../ui/painel-cabecalho";
import { Card, CardContent } from "../../ui/card";
import { Slider } from "../../ui/slider";
import { cn } from "../../ui/utils";
import { SectionBlock } from "./SectionBlock";
import { DataTable, Mono } from "./Guidance";

/*
 * Documentação do Cabeçalho da página (CabecalhoDaPagina e AbasDaPagina). O mesmo arquivo nos dois design systems;
 * marca escolhe os exemplos (estúdio ou FindLook). Os exemplos são fictícios.
 */
export type Marca = "dm" | "fl";
type Tr = (en: string, pt: string) => string;

function useExemplo(marca: Marca, t: Tr) {
  if (marca === "fl") {
    return {
      trilha: [{ rotulo: "Painel", onClick: () => {} }, { rotulo: "Peças da loja" }],
      trilhaCurta: [{ rotulo: "Painel", onClick: () => {} }, { rotulo: "Peças da loja" }],
      pre: "Olá, Ana! 👋",
      titulo: "Peças da loja",
      descricao: "Todas as peças cadastradas na sua loja. Busque, filtre e abra uma peça para editar as fotos, o preço e a disponibilidade.",
      principal: { rotulo: "Cadastrar peça", icone: <Plus /> },
      secundaria: { rotulo: "Exportar lista", icone: <Download /> },
      mais: [
        { rotulo: "Importar planilha", icone: <FileSpreadsheet /> },
        { rotulo: "Arquivar esgotadas", icone: <Archive /> },
        { rotulo: "Excluir rascunhos", icone: <Trash2 />, destrutiva: true, confirmacao: { titulo: "Excluir os rascunhos?", descricao: "Os rascunhos somem da sua lista e não podem ser recuperados.", confirmar: "Excluir rascunhos" } },
      ] as AcaoDoMenuDaPagina[],
      abas: [
        { valor: "todas", rotulo: "Todas" }, { valor: "publicadas", rotulo: "Publicadas" }, { valor: "rascunhos", rotulo: "Rascunhos" },
        { valor: "reservadas", rotulo: "Reservadas" }, { valor: "esgotadas", rotulo: "Esgotadas" }, { valor: "arquivadas", rotulo: "Arquivadas" },
      ],
      longo: "Como a sua loja aparece para quem procura peças parecidas com as suas na **região**",
      modulo: "Central de inteligência",
    };
  }
  return {
    trilha: [{ rotulo: t("Restricted area", "Área restrita"), onClick: () => {} }, { rotulo: t("Partner network", "Rede de parceiros"), onClick: () => {} }, { rotulo: t("Partner applications", "Candidaturas de parceiros") }],
    trilhaCurta: [{ rotulo: t("Restricted area", "Área restrita"), onClick: () => {} }, { rotulo: t("Partner applications", "Candidaturas de parceiros") }],
    pre: t("Hello, Ana! 👋", "Olá, Ana! 👋"),
    titulo: t("Partner **applications**", "Candidaturas de **parceiros**"),
    descricao: t("Everyone who applied to the Partner network. Search, filter and open an application to review the profile and answer.", "Todas as pessoas que se candidataram à Rede de parceiros. Busque, filtre e abra uma candidatura para ver o perfil e responder."),
    principal: { rotulo: t("New announcement", "Novo comunicado"), icone: <Send /> },
    secundaria: { rotulo: t("Export", "Exportar"), icone: <Download /> },
    mais: [
      { rotulo: t("Copy the form link", "Copiar o link do formulário"), icone: <Link2 /> },
      { rotulo: t("Archive closed ones", "Arquivar encerradas"), icone: <Archive /> },
      { rotulo: t("Delete drafts", "Excluir rascunhos"), icone: <Trash2 />, destrutiva: true, confirmacao: { titulo: t("Delete the drafts?", "Excluir os rascunhos?"), descricao: t("The drafts leave your list and cannot be recovered.", "Os rascunhos saem da sua lista e não podem ser recuperados."), confirmar: t("Delete drafts", "Excluir rascunhos") } },
    ] as AcaoDoMenuDaPagina[],
    abas: [
      { valor: "todas", rotulo: t("All", "Todas") }, { valor: "novas", rotulo: t("New", "Novas") }, { valor: "analise", rotulo: t("In review", "Em análise") },
      { valor: "aprovadas", rotulo: t("Approved", "Aprovadas") }, { valor: "recusadas", rotulo: t("Declined", "Recusadas") }, { valor: "arquivadas", rotulo: t("Archived", "Arquivadas") },
    ],
    longo: t("How the people who answered the research describe their experience at the **reception**", "Como as pessoas que responderam à pesquisa descrevem a experiência na **recepção**"),
    modulo: t("Market intelligence", "Central de inteligência"),
  };
}

/** Rótulo curto acima de cada exemplo. */
function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</p>;
}

/** Fundo da página do painel, onde o cabeçalho fica (sem card em volta). */
function FundoDaPagina({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) {
  return <div id={id} className={cn("rounded-xl border border-border bg-background p-5 sm:p-8", className)}>{children}</div>;
}

/**
 * Moldura de largura ajustável (demonstração): no computador, o controle estreita a área do cabeçalho, para ver a ordem
 * em que a linha de cima se ajusta (três pontinhos, trilha com 3, 2 e 1 nível e, por fim, o desenho compacto, com a
 * barra no pé da moldura). Abaixo de 1280 px de tela o cabeçalho já é compacto, e o controle some.
 */
function MolduraAjustavel({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  const fora = useRef<HTMLDivElement>(null);
  const [maximo, setMaximo] = useState(0);
  const [largura, setLargura] = useState<number | null>(null);
  useEffect(() => {
    const el = fora.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setMaximo(Math.round(el.clientWidth)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const minimo = 400;
  const atual = Math.max(minimo, Math.min(largura ?? maximo, maximo));
  return (
    <div ref={fora} className="space-y-4">
      {maximo > minimo && (
        <div data-slot="controle-de-largura" className="flex items-center gap-4 max-xl:hidden">
          <span className="w-36 shrink-0 text-body-sm tabular-nums text-muted-foreground">{t("Width", "Largura")}: {atual} px</span>
          <Slider aria-label={t("Width of the header area", "Largura da área do cabeçalho")} min={minimo} max={maximo} step={4} value={[atual]} onValueChange={([v]) => setLargura(v ?? null)} className="max-w-sm" />
        </div>
      )}
      <div data-destino-da-barra className="relative isolate overflow-hidden rounded-xl border border-border bg-background [transform:translateZ(0)]" style={largura !== null ? { maxWidth: atual } : undefined}>
        {children}
      </div>
    </div>
  );
}

/** Conteúdo de exemplo embaixo do cabeçalho (o painel da aba ativa). */
function ConteudoDaAba({ idBase, aba, rotulo }: { idBase: string; aba: string; rotulo: string }) {
  return (
    <div id={`${idBase}-painel`} role="tabpanel" aria-labelledby={`${idBase}-aba-${aba}`} tabIndex={0} className="mt-6 space-y-4 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
      {[0, 1, 2, 3].map(i => (
        <Card key={i} className="gap-0">
          <CardContent className="space-y-3 py-5">
            {i === 0 && <p className="text-body-sm font-semibold text-foreground">{rotulo}</p>}
            <div aria-hidden className="h-3 w-2/3 rounded-full bg-muted" />
            <div aria-hidden className="h-3 w-1/2 rounded-full bg-muted" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

/**
 * Tela de exemplo: o cabeçalho com abas e conteúdo, numa moldura com rolagem própria. A moldura é marcada com
 * data-destino-da-barra (e cria o próprio contexto de posição), então a barra flutuante do celular fica no pé dela.
 */
function TelaDeExemplo({ marca, modo, idBase, altura, nome, className }: { marca: Marca; modo: "auto" | "compacto"; idBase: string; altura: string; nome: string; className?: string }) {
  const { t } = useI18n();
  const x = useExemplo(marca, t);
  const [aba, setAba] = useState("todas");
  const rotuloAba = x.abas.find(a => a.valor === aba)?.rotulo ?? "";
  return (
    <div data-destino-da-barra className={cn("relative isolate overflow-hidden rounded-xl border border-border bg-background [transform:translateZ(0)]", className)}>
      <div className={cn("overflow-y-auto overscroll-contain p-4 sm:p-6 xl:p-8", altura)}>
        <CabecalhoDaPagina
          modo={modo}
          nivel={3}
          trilha={x.trilha}
          preTitulo={x.pre}
          titulo={x.titulo}
          descricao={x.descricao}
          acaoPrincipal={x.principal}
          acaoSecundaria={x.secundaria}
          maisAcoes={x.mais}
          textos={{ maisAcoes: t("More actions", "Mais ações"), voltarPara: t("Back to", "Voltar para"), acoesDaPagina: t(`Page actions (${nome})`, `Ações da página (${nome})`), cancelar: t("Cancel", "Cancelar"), dicaDaJanela: t("↑ ↓ to move · Enter to choose · Esc to close", "↑ ↓ para andar · Enter para escolher · Esc para fechar"), trilha: t(`Trail (${nome})`, `Trilha (${nome})`), niveisAnteriores: t("Earlier levels", "Níveis anteriores") }}
          abas={<AbasDaPagina idBase={idBase} rotulo={t("Sections of the page (example)", "Seções da página (exemplo)")} abas={x.abas} valor={aba} onChange={setAba} />}
        />
        <ConteudoDaAba idBase={idBase} aba={aba} rotulo={t(`Content of the “${rotuloAba}” tab`, `Conteúdo da aba “${rotuloAba}”`)} />
      </div>
    </div>
  );
}

export function SecaoCabecalhoDaPagina({ marca }: { marca: Marca }) {
  const { t } = useI18n();
  const x = useExemplo(marca, t);
  const [abaVariacao, setAbaVariacao] = useState("todas");
  const textos = { maisAcoes: t("More actions", "Mais ações"), voltarPara: t("Back to", "Voltar para"), acoesDaPagina: t("Page actions", "Ações da página"), cancelar: t("Cancel", "Cancelar"), dicaDaJanela: t("↑ ↓ to move · Enter to choose · Esc to close", "↑ ↓ para andar · Enter para escolher · Esc para fechar"), niveisAnteriores: t("Earlier levels", "Níveis anteriores") };

  return (
    <SectionBlock
      id="cabecalho-pagina"
      titulo={t("Page header", "Cabeçalho da página")}
      quando={t(
        "The opening of every screen of the panel and of the restricted area: where the person is, what the page is for and the main action. One component, the same in both design systems: only the title is required and the trail always appears; every other part that is missing leaves no empty space. It sits on the page background, outside any card; the content comes below.",
        "A abertura de toda tela do painel e da área restrita: onde a pessoa está, para que serve a página e a ação principal. Um componente só, igual nos dois design systems: só o título é obrigatório e a trilha aparece sempre; cada outra parte que falta sai sem deixar espaço vazio. Fica no fundo da página, fora de qualquer card; o conteúdo vem embaixo.",
      )}
      arquivo="src/app/components/ui/painel-cabecalho.tsx"
      nomes={["CabecalhoDaPagina", "AbasDaPagina", "Trilha", "BotaoMaisAcoes", "Button", "Heading"]}
      api={`import { CabecalhoDaPagina, AbasDaPagina } from "@/components/ui/painel-cabecalho";

<CabecalhoDaPagina
  trilha={[{ rotulo: "Painel", href: "/painel" }, { rotulo: "Peças da loja" }]}   // a última é a página atual (mostra o título)
  preTitulo="Olá, Ana! 👋"                                                // opcional, na cor da marca
  titulo="Peças da **loja**"                                              // o único obrigatório; ** ** = destaque
  descricao="Todas as peças cadastradas na sua loja."
  acaoPrincipal={{ rotulo: "Cadastrar peça", icone: <Plus />, href: "/painel/pecas/nova" }}
  acaoSecundaria={{ rotulo: "Exportar lista", icone: <Download />, onClick: exportar }}
  maisAcoes={[
    { rotulo: "Importar planilha", icone: <FileSpreadsheet />, onSelect: importar },
    { rotulo: "Excluir rascunhos", icone: <Trash2 />, destrutiva: true, onSelect: excluir,
      confirmacao: { titulo: "Excluir os rascunhos?", descricao: "Não dá para desfazer.", confirmar: "Excluir" } },
  ]}
  abas={<AbasDaPagina idBase="pecas" abas={abas} valor={aba} onChange={setAba} />}
  componenteDeLink={Link}                                                 // Link do roteador do produto
/>
<div id="pecas-painel" role="tabpanel" aria-labelledby={\`pecas-aba-\${aba}\`}>…</div>

// Abas que trocam de página (uma rota por aba): dê href a cada uma; viram links numa <nav>, com aria-current.
<AbasDaPagina abas={[{ valor: "todas", rotulo: "Todas", href: "/pecas" }, …]} valor="todas" componenteDeLink={Link} />`}
      faca={[
        t("Always pass the trail: on a first-level page, the area (or home) and the page, like \"Panel › Pieces\". Leave out the other parts the page does not need.", "Passe sempre a trilha: numa página de primeiro nível, a área (ou o início) e a página, como \"Painel › Peças\". Deixe de fora as outras partes que a página não precisa."),
        t("The last level of the trail always has the same name as the page title (\"Pieces of the store\" in the trail when the title is \"Pieces of the store\"). The header does this by itself: it shows the title, without the highlight, in the last level.", "O último nível da trilha tem sempre o mesmo nome do título da página (\"Peças da loja\" na trilha quando o título é \"Peças da loja\"). O cabeçalho faz isso sozinho: mostra o título, sem o destaque, no último nível."),
        t("One main action per page, in the filled button, on the far right.", "Uma ação principal por página, no botão cheio, na ponta direita."),
        t("Extra actions in \"More actions\" (they open in a window); destructive ones last, with confirmation.", "Ações a mais em \"Mais ações\" (abrem numa janela); as destrutivas por último, com confirmação."),
        t("Actions of a card, table or form stay in that card, table or form.", "Ações de um card, tabela ou formulário ficam no card, na tabela ou no formulário."),
        t("Page tabs follow the tabs rule (Feedback › Tabs): AbasDaPagina has the same underlined design as TabsList estilo=\"sublinhado\"; pills only inside cards.", "As abas da página seguem a regra das abas (Feedback › Abas): as AbasDaPagina têm o mesmo desenho sublinhado da TabsList estilo=\"sublinhado\"; pílula só dentro de cards."),
        t("Page tabs always go in the abas prop, as AbasDaPagina, right below the description: never after a notice, a chip or a card.", "As abas da página vão sempre na prop abas, como AbasDaPagina, logo abaixo da descrição: nunca depois de um aviso, de uma etiqueta ou de um card."),
        t("A control that changes what the page shows (segmented control, filter chips, period) is part of the content, not an action: it goes outside the header, right below it and above the content it changes, or inside the card it filters.", "Um controle que muda o que a página mostra (controle segmentado, chips de filtro, período) faz parte do conteúdo, não é ação: fica fora do cabeçalho, logo abaixo dele e acima do conteúdo que muda, ou dentro do card que filtra."),
      ]}
      naoFaca={[
        t("Buttons only to fill the space, or a \"More actions\" menu with nothing extra.", "Botões só para preencher o espaço, ou um menu \"Mais ações\" sem nada a mais."),
        t("Three or more buttons side by side in the header.", "Três ou mais botões lado a lado no cabeçalho."),
        t("A trail touching the buttons: keep at least 60 px (the header does this by itself).", "Trilha encostada nos botões: mantenha pelo menos 60 px (o cabeçalho faz isso sozinho)."),
        t("Pushing the actions to the line below: the trail is what shrinks (3 → 2 → 1 level), and then the phone layout.", "Jogar as ações para a linha de baixo: quem encolhe é a trilha (3 → 2 → 1 nível) e, depois, vem o desenho do celular."),
        t("Cut the title with an ellipsis or shrink it to fit the actions.", "Cortar o título com reticências ou diminuí-lo para caber ao lado das ações."),
        t("Pill tabs or a header inside a card: the page tabs are always the underlined ones.", "Abas em pílula ou cabeçalho dentro de um card: as abas da página são sempre as sublinhadas."),
        t("Putting in the old acoes prop a segmented control, a filter or an information label: acoes is only for buttons, and in that old form they do not go to the bar at the foot of the screen. Use acaoPrincipal, acaoSecundaria and maisAcoes.", "Pôr na prop antiga acoes um controle segmentado, um filtro ou uma etiqueta de informação: acoes é só para botões, e nessa forma antiga eles não vão para a barra do pé da tela. Use acaoPrincipal, acaoSecundaria e maisAcoes."),
        t("A \"back\" link or a title made by hand above or below the header: the trail and the title are the header's.", "Link de \"voltar\" ou título feitos à mão acima ou abaixo do cabeçalho: a trilha e o título são do cabeçalho."),
      ]}
    >
      {/* Exemplo completo: segue a largura da tela (computador a partir de 1280 px). */}
      <div className="space-y-3">
        <Rotulo>{t("Complete example (follows the screen width)", "Exemplo completo (segue a largura da tela)")}</Rotulo>
        <TelaDeExemplo marca={marca} modo="auto" idBase="cabecalho-exemplo" altura="h-[40rem]" nome={t("complete example", "exemplo completo")} className="cabecalho-exemplo-completo" />
        <p className="text-body-sm leading-relaxed text-muted-foreground">
          {t(
            "From 1280 px of screen: the trail and the actions in the first line (when space is short, the trail shrinks down to 1 level). Below that (tablet and phone), or when not even 1 level fits next to the actions, the trail becomes \"back\", the tabs scroll sideways and the actions go to the floating bar at the foot of the screen.",
            "A partir de 1280 px de tela: a trilha e as ações na primeira linha (sem espaço, a trilha encolhe até 1 nível). Abaixo disso (tablet e celular), ou quando nem 1 nível cabe ao lado das ações, a trilha vira \"voltar\", as abas rolam para o lado e as ações vão para a barra flutuante no pé da tela.",
          )}
        </p>
      </div>

      {/* Variações (desenho do computador). */}
      <div className="space-y-6">
        <h3 className="text-body font-semibold text-foreground">{t("Variations", "Variações")}</h3>
        <div>
          <Rotulo>{t("The minimum: trail and title (first-level page: area and page)", "O mínimo: trilha e título (página de primeiro nível: área e página)")}</Rotulo>
          <FundoDaPagina id="cabecalho-variacao-titulo">
            <CabecalhoDaPagina modo="computador" nivel={3} trilha={x.trilhaCurta} titulo={x.titulo} textos={{ ...textos, trilha: t("Trail (minimum)", "Trilha (mínimo)") }} />
          </FundoDaPagina>
        </div>
        <div>
          <Rotulo>{t("Pre-title, description and one action (it stays on the right)", "Pré-título, descrição e uma ação (fica à direita)")}</Rotulo>
          <FundoDaPagina id="cabecalho-variacao-uma-acao">
            <CabecalhoDaPagina modo="computador" nivel={3} trilha={x.trilhaCurta} preTitulo={x.modulo} titulo={x.titulo} descricao={x.descricao} acaoPrincipal={x.principal} textos={{ ...textos, trilha: t("Trail (one action)", "Trilha (uma ação)") }} />
          </FundoDaPagina>
        </div>
        <div>
          <Rotulo>{t("Trail, two actions and \"More actions\" (the secondary goes into the menu)", "Trilha, duas ações e \"Mais ações\" (a secundária entra no menu)")}</Rotulo>
          <FundoDaPagina id="cabecalho-variacao-duas-acoes">
            <CabecalhoDaPagina
              modo="computador" nivel={3} trilha={x.trilha} titulo={x.titulo} descricao={x.descricao}
              acaoPrincipal={x.principal} acaoSecundaria={x.secundaria} maisAcoes={x.mais} textos={{ ...textos, trilha: t("Trail (two actions)", "Trilha (duas ações)") }}
            />
          </FundoDaPagina>
        </div>
        <div>
          <Rotulo>{t("Long trail and two actions: the actions never go down", "Trilha longa e duas ações: as ações nunca descem")}</Rotulo>
          {/* Segue a largura (da janela ou do controle): a moldura recebe a barra do pé quando nem 1 nível cabe com as ações. */}
          <MolduraAjustavel>
            <div id="cabecalho-variacao-trilha-longa" className="h-[20rem] overflow-y-auto overscroll-contain p-5 sm:p-8">
            <CabecalhoDaPagina
              modo="auto" nivel={3}
              trilha={marca === "fl"
                ? [{ rotulo: "Painel", onClick: () => {} }, { rotulo: "Coleções", onClick: () => {} }, { rotulo: "Outono e inverno", onClick: () => {} }, { rotulo: "Vestidos de festa", onClick: () => {} }, { rotulo: "Vestido" }]
                : [{ rotulo: t("Restricted area", "Área restrita"), onClick: () => {} }, { rotulo: t("Surveys", "Pesquisas"), onClick: () => {} }, { rotulo: t("Patient experience", "Experiência do paciente"), onClick: () => {} }, { rotulo: t("Reception interviews", "Entrevistas da recepção"), onClick: () => {} }, { rotulo: "" }]}
              titulo={marca === "fl" ? "Vestido midi de linho" : t("Interview 12", "Entrevista 12")}
              acaoPrincipal={x.principal} maisAcoes={x.mais}
              textos={{ ...textos, acoesDaPagina: t("Page actions (long trail)", "Ações da página (trilha longa)"), trilha: t("Trail (long)", "Trilha (longa)") }}
            />
            </div>
          </MolduraAjustavel>
          <p className="mt-3 text-body-sm leading-relaxed text-muted-foreground">
            {t(
              "The actions always stay on the trail's line, at least 60 px from it. When space runs short, first \"More actions\" becomes the three dots (the same name and the \"More actions\" hint); then the trail shrinks from 3 to 2 and to 1 level (the earlier ones go into the \"…\" menu); if not even 1 level fits, the header switches to the phone and tablet layout: \"back\" and the actions in the bar at the foot of the screen. Resize the window, or on the computer use the width control above the example.",
              "As ações ficam sempre na linha da trilha, a pelo menos 60 px dela. Quando falta espaço, primeiro \"Mais ações\" vira os três pontinhos (mesmo nome e a dica \"Mais ações\"); depois a trilha encolhe, de 3 para 2 e para 1 nível (os anteriores vão para o menu do \"…\"); se nem 1 nível couber, o cabeçalho passa ao desenho do celular e do tablet: \"voltar\" e as ações na barra do pé da tela. Mude a largura da janela ou, no computador, use o controle de largura acima do exemplo.",
            )}
          </p>
        </div>
        <div>
          <Rotulo>{t("Secondary and main action, without menu", "Ação secundária e principal, sem menu")}</Rotulo>
          <FundoDaPagina id="cabecalho-variacao-secundaria">
            <CabecalhoDaPagina modo="computador" nivel={3} trilha={x.trilha} titulo={x.titulo} acaoPrincipal={x.principal} acaoSecundaria={x.secundaria} textos={{ ...textos, trilha: t("Trail (secondary action)", "Trilha (ação secundária)") }} />
          </FundoDaPagina>
        </div>
        <div>
          <Rotulo>{t("Long title: wraps naturally, never cut", "Título longo: quebra a linha, nunca é cortado")}</Rotulo>
          <FundoDaPagina id="cabecalho-variacao-titulo-longo">
            <CabecalhoDaPagina
              modo="computador" nivel={3} trilha={x.trilha} preTitulo={x.pre} titulo={x.longo} descricao={x.descricao}
              acaoPrincipal={x.principal} textos={{ ...textos, trilha: t("Trail (long title)", "Trilha (título longo)") }}
              abas={<AbasDaPagina idBase="cabecalho-variacao" rotulo={t("Sections of the page (example)", "Seções da página (exemplo)")} abas={x.abas.slice(0, 4)} valor={abaVariacao} onChange={setAbaVariacao} />}
            />
            <div id="cabecalho-variacao-painel" role="tabpanel" aria-labelledby={`cabecalho-variacao-aba-${abaVariacao}`} className="sr-only">{abaVariacao}</div>
          </FundoDaPagina>
        </div>
      </div>

      {/* Celular e tablet (o desenho compacto, fixo, para ver em qualquer tela). */}
      <div className="space-y-3">
        <h3 className="text-body font-semibold text-foreground">{t("Phone and tablet", "Celular e tablet")}</h3>
        <div className="flex flex-wrap items-start gap-6">
          <div className="w-full max-w-[24.375rem]">
            <Rotulo>{t("Phone (390 px)", "Celular (390 px)")}</Rotulo>
            <TelaDeExemplo marca={marca} modo="compacto" idBase="cabecalho-celular" altura="h-[42rem]" nome={t("phone", "celular")} />
          </div>
          <div className="min-w-0 flex-1 basis-[32rem]">
            <Rotulo>{t("Tablet (up to 1279 px)", "Tablet (até 1279 px)")}</Rotulo>
            <TelaDeExemplo marca={marca} modo="compacto" idBase="cabecalho-tablet" altura="h-[42rem]" nome="tablet" />
          </div>
        </div>
      </div>

      <DataTable
        head={[t("Part", "Parte"), t("Computer (from 1280 px)", "Computador (a partir de 1280 px)"), t("Tablet and phone (or no room for 1 trail level)", "Tablet e celular (ou sem espaço para 1 nível da trilha)")]}
        rows={[
          [t("Trail and actions", "Trilha e ações"), t("Always on the same line, at least 60 px apart. When space runs short: \"More actions\" becomes the three dots, then the trail goes from 3 to 2 and to 1 level.", "Sempre na mesma linha, a pelo menos 60 px uma da outra. Quando falta espaço: \"Mais ações\" vira os três pontinhos e depois a trilha passa de 3 para 2 e para 1 nível."), t("When not even 1 level fits next to the actions: this layout, also on a computer screen.", "Quando nem 1 nível cabe ao lado das ações: este desenho, também em tela de computador.")],
          [t("Trail", "Trilha"), t("Always on the left of the first line; the last item is the current page. On a first-level page, the area (or home) and the page; without the trilha prop, only the current page.", "Sempre à esquerda da primeira linha; o último item é a página atual. Numa página de primeiro nível, a área (ou o início) e a página; sem a prop trilha, só a página atual."), t("Back arrow to the page above and the name of the current page; on a page without a page above, only its name.", "Seta de voltar para a página de cima e o nome da página atual; numa página sem página de cima, só o nome dela.")],
          [t("Pre-title", "Pré-título"), t("Greeting, module or category, in the brand colour, above the title.", "Saudação, módulo ou categoria, na cor da marca, acima do título."), t("The same.", "O mesmo.")],
          [t("Title", "Título"), t("Page title token (h1), the whole width, wraps naturally.", "Token de título da página (h1), na largura toda, quebra a linha natural."), t("The same, smaller on the phone.", "O mesmo, menor no celular.")],
          [t("Description", "Descrição"), t("Secondary text, up to about 65 characters per line.", "Texto secundário, até cerca de 65 caracteres por linha."), t("The same.", "O mesmo.")],
          [t("Actions", "Ações"), t("On the right of the first line: secondary (or \"More actions\") and the main one on the far right.", "À direita da primeira linha: secundária (ou \"Mais ações\") e a principal na ponta."), t("Floating bar at the foot of the screen. Tablet (768 to 1279 px): both buttons on the right. Phone (below 768 px): the bar takes the whole width, with the round \"More actions\" button on the left and the main action growing to the right edge.", "Barra flutuante no pé da tela. Tablet (768 a 1279 px): os dois botões à direita. Celular (abaixo de 768 px): a barra ocupa a largura toda, com o botão redondo de \"Mais ações\" à esquerda e a ação principal crescendo até a borda direita.")],
          [t("Tabs", "Abas"), t("Underlined, the whole width, with the divider line.", "Sublinhadas, na largura toda, com a linha divisória."), t("They scroll sideways when they do not fit; the active tab stays in view.", "Rolam para o lado quando não cabem; a aba ativa fica sempre à vista.")],
        ]}
      />

      <DataTable
        head={[t("Actions in the header", "Ações no cabeçalho"), t("What appears", "O que aparece")]}
        rows={[
          [t("None", "Nenhuma"), t("The action area disappears.", "A área das ações some.")],
          [t("Only the main one", "Só a principal"), t("The filled button, on the right.", "O botão cheio, à direita.")],
          [t("Main + secondary", "Principal + secundária"), t("Secondary button on the left of the main one.", "Botão secundário à esquerda da principal.")],
          [t("Main + secondary + more", "Principal + secundária + outras"), t("\"More actions\" (with the secondary at the top of the list) and the main one: never more than two buttons.", "\"Mais ações\" (com a secundária no topo da lista) e a principal: nunca mais de dois botões.")],
          [t("Little space next to the trail", "Pouco espaço ao lado da trilha"), t("The actions never go down; always 60 px between the trail and the buttons. In order: \"More actions\" becomes the three dots (same name and hint); the trail goes from 3 to 2 and to 1 level; if it still does not fit, the compact layout (\"back\" and the bar at the foot of the screen), by the width left.", "As ações nunca descem; sempre 60 px entre a trilha e os botões. Na ordem: \"Mais ações\" vira os três pontinhos (mesmo nome e dica); a trilha passa de 3 para 2 e para 1 nível; se ainda não couber, o desenho compacto (\"voltar\" e a barra no pé da tela), pela largura que sobra.")],
          [t("\"More actions\" options", "Opções de \"Mais ações\""), t("They open in a window in the style of the DS search (Dialog + Command): centred near the top on tablet and computer, a sheet at the foot of the screen, the whole width, on the phone. One row per action, with its icon; arrows move, Enter chooses, Esc or the X close, and the focus goes back to the button.", "Abrem numa janela no estilo da busca do DS (Dialog + Command): centralizada perto do alto no tablet e no computador, folha no pé da tela, na largura toda, no celular. Uma linha por ação, com o ícone; as setas andam, Enter escolhe, Esc ou o X fecham, e o foco volta para o botão.")],
          [t("Destructive (delete, erase)", "Destrutiva (excluir, apagar)"), t("In the window, last, after a line, in the error colour; confirmacao opens the confirmation before it runs.", "Na janela, por último, depois de uma linha, na cor de erro; confirmacao abre a confirmação antes de executar.")],
        ]}
      />

      <DataTable
        head={[t("State", "Estado"), t("How it looks", "Como fica")]}
        rows={[
          [t("Entrance", "Entrada"), t("The header appears rising 8 px and fading in (slow duration token); the floating bar rises from the foot. With reduced motion, everything appears in place.", "O cabeçalho aparece subindo 8 px e surgindo (token de duração lenta); a barra flutuante sobe do pé. Com menos movimento, tudo aparece no lugar.")],
          [t("Tab: hover, focus, active", "Aba: hover, foco, ativa"), t("Hover darkens the text; keyboard focus shows the DS ring inside the tab; the active one has the brand text and the indicator, which slides to it (normal duration, snappy curve).", "O hover escurece o texto; o foco pelo teclado mostra o anel do DS dentro da aba; a ativa tem o texto da marca e o indicador, que desliza até ela (duração normal, curva snappy).")],
          [t("Buttons", "Botões"), t("The states of the DS Button (hover, focus, disabled with desabilitada).", "Os estados do Button do DS (hover, foco, desabilitado com desabilitada).")],
          [t("Actions window", "Janela de ações"), t("Opens with the DS dialog movement (fades and grows on tablet and computer; rises from the foot on the phone); the row chosen with the keyboard or the mouse turns grey, as in the search.", "Abre com o movimento das janelas do DS (aparece e cresce no tablet e no computador; sobe do pé no celular); a linha escolhida pelo teclado ou pelo mouse fica cinza, como na busca.")],
          [t("Confirmation", "Confirmação"), t("The DS AlertDialog: Cancel and the action in the error colour.", "O AlertDialog do DS: Cancelar e a ação na cor de erro.")],
        ]}
      />

      <DataTable
        head={[t("Accessibility", "Acessibilidade"), t("How it works", "Como funciona")]}
        rows={[
          [t("Structure", "Estrutura"), <>{t("<header> with the title as the page h1 (nivel changes it); the trail is a <nav> with the current page marked (aria-current).", "<header> com o título como o h1 da página (nivel troca); a trilha é uma <nav> com a página atual marcada (aria-current).")}</>],
          [t("Back", "Voltar"), t("The back arrow is called \"Back to\" + the page above; the page name beside it is not repeated to screen readers.", "A seta de voltar se chama \"Voltar para\" + a página de cima; o nome da página ao lado não é repetido para leitores de tela.")],
          [t("Tabs", "Abas"), <>{t("Without href: role=\"tablist\", arrows, Home and End change the tab, and idBase links each tab to its panel. With href: links in a <nav>, with aria-current on the current one.", "Sem href: role=\"tablist\", setas, Home e End trocam de aba, e idBase liga cada aba ao seu painel. Com href: links numa <nav>, com aria-current na atual.")} <Mono>idBase</Mono></>],
          [t("Actions window", "Janela de ações"), t("Dialog with a title (\"More actions\") and the page name for screen readers; the list receives the focus (listbox with the chosen option announced), the focus stays inside the window and goes back to the button when it closes, also after the confirmation.", "Janela com título (\"Mais ações\") e o nome da página para leitores de tela; a lista recebe o foco (lista de opções com a escolhida anunciada), o foco fica preso na janela e volta para o botão quando ela fecha, também depois da confirmação.")],
          [t("Order", "Ordem"), t("Reading and Tab order: trail, actions, title, description, tabs. In the floating bar, the round button comes before the main action.", "Ordem de leitura e do Tab: trilha, ações, título, descrição, abas. Na barra flutuante, o botão redondo vem antes da ação principal.")],
          [t("Touch", "Toque"), t("Back arrow, tabs, the rows of the actions window and the floating buttons with 44 px or more.", "Seta de voltar, abas, as linhas da janela de ações e os botões flutuantes com 44 px ou mais.")],
          [t("Nothing hidden", "Nada escondido"), t("The floating bar respects the device safe area and adds space at the end of the scroll, so the end of the page is never under it.", "A barra flutuante respeita a área segura do aparelho e soma espaço no fim da rolagem, para o fim da página nunca ficar embaixo dela.")],
        ]}
      />
    </SectionBlock>
  );
}
