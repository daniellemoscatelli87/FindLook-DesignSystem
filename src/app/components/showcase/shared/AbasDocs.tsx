import React, { useState } from "react";
import { useI18n } from "../../../i18n";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { AbasDaPagina, CabecalhoDaPagina } from "../../ui/painel-cabecalho";
import { SectionBlock, Moldura } from "./SectionBlock";
import { DataTable, Mono } from "./Guidance";
import { AbasOuAcordeao } from "../../ui/abas-ou-acordeao";
import { Badge } from "../../ui/badge";

/**
 * Abas: os dois estilos e a regra de onde cada um vai (pílula dentro de cards; sublinhadas direto no fundo da página),
 * com a diferença para o Controle segmentado. Mesmo arquivo nos dois DS; em Feedback › Abas.
 * fundo: a classe do fundo da página do painel em cada DS (bg-background ou bg-muted).
 */

function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</p>;
}

/** Uma página de exemplo: abas sublinhadas logo abaixo do título (AbasDaPagina), no fundo; um card embaixo, com abas em pílula. */
/** Três abas dentro de um card: pílula no computador e no tablet, sanfona no celular (AbasOuAcordeao). */
function CardComTresAbas({ fundo, modo, nome }: { fundo: string; modo: "abas" | "acordeao"; nome: string }) {
  const { t } = useI18n();
  const itens = [
    { valor: "fortes", rotulo: t("Strengths", "Pontos fortes"), n: 3 },
    { valor: "lacunas", rotulo: t("Gaps", "Lacunas"), n: 2 },
    { valor: "recomendacoes", rotulo: t("Recommendations", "Recomendações"), n: 4 },
  ];
  return (
    <Moldura>
      <div className={`${fundo} p-4 sm:p-6`}>
        <Card orientacao="vertical">
          <CardContent className="pt-6">
            <AbasOuAcordeao
              modo={modo}
              rotulo={`${t("Analysis (example)", "Análise (exemplo)")} · ${nome}`}
              itens={itens.map(i => ({
                valor: i.valor,
                rotulo: i.rotulo,
                selo: <Badge variant="outline">{i.n}</Badge>,
                conteudo: <p className="text-body-sm text-muted-foreground">{t("Content of", "Conteúdo de")} {i.rotulo}.</p>,
              }))}
            />
          </CardContent>
        </Card>
      </div>
    </Moldura>
  );
}

function PaginaDeExemplo({ fundo }: { fundo: string }) {
  const { t } = useI18n();
  const [secao, setSecao] = useState("resumo");
  const [periodo, setPeriodo] = useState("semana");
  const secoes = [
    { valor: "resumo", rotulo: t("Summary", "Resumo") },
    { valor: "detalhes", rotulo: t("Details", "Detalhes") },
    { valor: "historico", rotulo: t("History", "Histórico") },
  ];
  const periodos = [
    { valor: "semana", rotulo: t("Week", "Semana"), texto: t("Visits in the last 7 days.", "Visitas dos últimos 7 dias.") },
    { valor: "mes", rotulo: t("Month", "Mês"), texto: t("Visits in the last 30 days.", "Visitas dos últimos 30 dias.") },
  ];
  return (
    <Moldura>
      <div className={`${fundo} p-4 sm:p-6`}>
        <div className="space-y-6">
          <CabecalhoDaPagina
            nivel={3}
            trilha={[{ rotulo: t("Panel", "Painel"), onClick: () => {} }, { rotulo: t("Report (example)", "Relatório (exemplo)") }]}
            textos={{ trilha: t("Trail (tabs example)", "Trilha (exemplo de abas)"), voltarPara: t("Back to", "Voltar para") }}
            preTitulo={t("Reports", "Relatórios")}
            titulo={t("Report (example)", "Relatório (exemplo)")}
            descricao={t("The page tabs sit on the background, right below the title: underlined.", "As abas da página ficam no fundo, logo abaixo do título: sublinhadas.")}
            abas={<AbasDaPagina idBase="abas-exemplo" rotulo={t("Report sections (example)", "Seções do relatório (exemplo)")} valor={secao} onChange={setSecao} abas={secoes} />}
          />
          <div id="abas-exemplo-painel" role="tabpanel" aria-labelledby={`abas-exemplo-aba-${secao}`}>
            <Card orientacao="vertical" className="max-w-xl">
              <CardHeader>
                <CardTitle className="text-body font-semibold text-foreground">{t("Visits", "Visitas")} · {secoes.find(x => x.valor === secao)!.rotulo}</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={periodo} onValueChange={setPeriodo}>
                  <TabsList aria-label={t("Period (example)", "Período (exemplo)")}>
                    {periodos.map(p => <TabsTrigger key={p.valor} value={p.valor}>{p.rotulo}</TabsTrigger>)}
                  </TabsList>
                  {periodos.map(p => (
                    <TabsContent key={p.valor} value={p.valor} className="pt-2 text-body-sm text-muted-foreground">
                      {p.texto} {t("Inside the card, the tabs are pills.", "Dentro do card, as abas são em pílula.")}
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Moldura>
  );
}

export function SecaoAbas({ fundo = "bg-background", children }: { fundo?: string; children?: React.ReactNode }) {
  const { t } = useI18n();
  const [sublinhada, setSublinhada] = useState("visao");
  const [pilula, setPilula] = useState("visao");
  const opcoes = [
    { valor: "visao", rotulo: t("Overview", "Visão geral") },
    { valor: "atividade", rotulo: t("Activity", "Atividade") },
    { valor: "ajustes", rotulo: t("Settings", "Ajustes") },
  ];
  return (
    <SectionBlock
      id="tabs"
      titulo={t("Tabs", "Abas")}
      quando={t(
        "Tabs switch between content panels of the same page, without leaving it. There are two styles, chosen by where the tabs sit: pills only inside a card (on phones, up to 2; with 3 or more they become an accordion); underlined when the tabs sit right on the page background, outside cards. The underlined style is one design across the DS: a subtle divider line the whole width, the chosen tab in the brand colour and semibold, with a 2 px indicator that slides to it. The page header tabs (AbasDaPagina) use the same design.",
        "As abas alternam entre painéis de conteúdo da mesma página, sem sair dela. São dois estilos, escolhidos pelo lugar onde as abas ficam: em pílula só dentro de um card (no celular, até 2; com 3 ou mais, viram sanfona); sublinhadas quando as abas ficam direto no fundo da página, fora de cards. O estilo sublinhado é um desenho só no DS: linha divisória sutil na largura toda, a aba escolhida na cor da marca e em seminegrito, com um indicador de 2 px que desliza até ela. As abas do cabeçalho da página (AbasDaPagina) usam o mesmo desenho.",
      )}
      arquivo="src/app/components/ui/tabs.tsx · src/app/components/ui/painel-cabecalho.tsx · src/app/components/ui/abas-ou-acordeao.tsx"
      nomes={["Tabs", "TabsList", "TabsTrigger", "TabsContent", "AbasDaPagina", "AbasOuAcordeao"]}
      api={`import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/app/components/ui/tabs";

/* Direto no fundo da página, fora de cards: sublinhadas */
<Tabs defaultValue="resumo">
  <TabsList estilo="sublinhado" aria-label="Seções do relatório">
    <TabsTrigger value="resumo">Resumo</TabsTrigger>
    <TabsTrigger value="detalhes">Detalhes</TabsTrigger>
  </TabsList>
  <TabsContent value="resumo">…</TabsContent>
</Tabs>

/* Dentro de um card: pílula (o padrão) */
<Card>
  <Tabs defaultValue="semana">
    <TabsList aria-label="Período">…</TabsList>
  </Tabs>
</Card>

/* Abas da página, no cabeçalho: AbasDaPagina (mesmo desenho sublinhado) */
<CabecalhoDaPagina trilha={[{ rotulo: "Painel", href: "/painel" }, { rotulo: "Relatório" }]} titulo="Relatório" abas={<AbasDaPagina abas={secoes} valor={secao} onChange={setSecao} idBase="relatorio" />} />

/* Dentro de um card, com 3 abas ou mais: pílula no tablet e no computador, sanfona no celular */
<AbasOuAcordeao rotulo="Análise da rede" itens={[
  { valor: "fortes", rotulo: "Pontos fortes", selo: <Badge variant="outline">3</Badge>, conteudo: <ListaDeFortes /> },
  …
]} />

/* TabsList: estilo ("pilula" | "sublinhado"; padrão "pilula"). As TabsTrigger seguem o estilo da lista. */
/* AbasOuAcordeao: itens ({ valor, rotulo, selo?, conteudo }), rotulo, valor ou valorInicial, onValueChange, modo. */`}
      faca={[
        t("Tabs of the page header (AbasDaPagina): always in the abas prop of CabecalhoDaPagina, on the left, the whole width, right below the description (or the last text of the header); only underlined; the chosen one with the text and the indicator in the brand colour, the others in a neutral colour, over a subtle divider line.", "Abas do cabeçalho da página (AbasDaPagina): sempre na prop abas do CabecalhoDaPagina, à esquerda, na largura toda, logo abaixo da descrição (ou do último texto do cabeçalho); só sublinhadas; a escolhida com o texto e o indicador na cor da marca, as outras em cor neutra, sobre uma linha divisória sutil."),
        t("On the phone and the tablet, the header tabs scroll sideways when they do not fit, with the chosen tab always in view; the faded edge shows there is more.", "No celular e no tablet, as abas do cabeçalho rolam para o lado quando não cabem, com a aba escolhida sempre à vista; a borda esmaecida mostra que há mais."),
        t("Inside a card, use pill tabs (the default TabsList).", "Dentro de um card, use as abas em pílula (a TabsList padrão)."),
        t("Inside a card with 3 tabs or more, use AbasOuAcordeao: on phones (below 640 px) they become an accordion, with the chosen item open.", "Dentro de um card com 3 abas ou mais, use o AbasOuAcordeao: no celular (abaixo de 640 px) elas viram sanfona, com o item escolhido aberto."),
        t("Right below the page title, use AbasDaPagina in the page header; other tabs right on the page background use TabsList estilo=\"sublinhado\". Both have the same underlined design.", "Logo abaixo do título da página, use as AbasDaPagina no cabeçalho da página; outras abas direto no fundo da página usam a TabsList estilo=\"sublinhado\". As duas têm o mesmo desenho sublinhado."),
        t("Exceção: na tabela mestre (exibição de dados), as abas são sublinhadas mesmo dentro do card (são as AbasDaPagina com distribuir) e dividem a largura da tabela em partes iguais; a linha delas fecha o topo da tabela e, quando não cabem (no celular), deslizam para o lado como um carrossel.", "Exceção: na tabela mestre (exibição de dados), as abas são sublinhadas mesmo dentro do card (são as AbasDaPagina com distribuir) e dividem a largura da tabela em partes iguais; a linha delas fecha o topo da tabela e, quando não cabem (no celular), deslizam para o lado como um carrossel."),
        t("To pick a value in a form or a filter, use the Segmented control: it keeps a choice, it does not switch the content.", "Para escolher um valor num formulário ou num filtro, use o Controle segmentado: ele guarda uma escolha, não troca o conteúdo."),
      ]}
      naoFaca={[
        t("Pill tabs loose on the page background, outside a card.", "Abas em pílula soltas no fundo da página, fora de um card."),
        t("On phones, 3 or more pill tabs breaking into uneven rows: use the accordion.", "No celular, 3 abas ou mais em pílula, quebrando em linhas tortas: use a sanfona."),
        t("Treat filters as tabs: filters (filter chips, a segmented control or pill filters that choose what the content shows) keep their place and design.", "Tratar filtros como abas: filtros (chips de filtro, controle segmentado ou pílulas de filtro que escolhem o que o conteúdo mostra) ficam no lugar e no desenho deles."),
        t("A Segmented control in place of tabs to switch content panels.", "Controle segmentado no lugar de abas para trocar painéis de conteúdo."),
        t("A second underlined design (without the divider, another thickness or colour): there is only one.", "Um segundo desenho de abas sublinhadas (sem a divisória, com outra espessura ou cor): existe um só."),
        t("Tabs that scroll sideways: they wrap to the next line. The exceptions are AbasDaPagina on phones and the tabs of the master table (the same AbasDaPagina), which slide with the chosen tab always in view.", "Abas que rolam para o lado: elas quebram de linha. As exceções são as AbasDaPagina no celular e as abas da tabela mestre (as mesmas AbasDaPagina), que deslizam com a aba escolhida sempre à vista."),
      ]}
    >
      <div>
        <Rotulo>{t("Example: one page, both styles", "Exemplo: uma página, os dois estilos")}</Rotulo>
        <PaginaDeExemplo fundo={fundo} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <Rotulo>{t("Underlined: on the page background", "Sublinhadas: no fundo da página")}</Rotulo>
          <Moldura>
            <div className={`${fundo} p-4 sm:p-6`}>
              <Tabs value={sublinhada} onValueChange={setSublinhada}>
                <TabsList estilo="sublinhado" aria-label={t("Underlined tabs (example)", "Abas sublinhadas (exemplo)")}>
                  {opcoes.map(o => <TabsTrigger key={o.valor} value={o.valor}>{o.rotulo}</TabsTrigger>)}
                </TabsList>
                {opcoes.map(o => <TabsContent key={o.valor} value={o.valor} className="pt-2 text-body-sm text-muted-foreground">{t("Content of", "Conteúdo de")} {o.rotulo}.</TabsContent>)}
              </Tabs>
            </div>
          </Moldura>
        </div>
        <div className="min-w-0">
          <Rotulo>{t("Pills: inside a card (up to 2 on phones)", "Em pílula: dentro de um card (até 2 no celular)")}</Rotulo>
          <Moldura>
            <div className={`${fundo} p-4 sm:p-6`}>
              <Card orientacao="vertical">
                <CardContent className="pt-6">
                  <Tabs value={pilula} onValueChange={setPilula}>
                    <TabsList aria-label={t("Pill tabs (example)", "Abas em pílula (exemplo)")}>
                      {opcoes.slice(0, 2).map(o => <TabsTrigger key={o.valor} value={o.valor}>{o.rotulo}</TabsTrigger>)}
                    </TabsList>
                    {opcoes.slice(0, 2).map(o => <TabsContent key={o.valor} value={o.valor} className="pt-2 text-body-sm text-muted-foreground">{t("Content of", "Conteúdo de")} {o.rotulo}.</TabsContent>)}
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </Moldura>
        </div>
      </div>

      <div>
        <Rotulo>{t("Pills inside a card on phones: up to 2; with 3 or more, an accordion", "Pílula dentro de card no celular: até 2; com 3 ou mais, sanfona")}</Rotulo>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <p className="text-body-sm text-muted-foreground">{t("Tablet and desktop (640 px or more): pills.", "Tablet e computador (640 px ou mais): pílula.")}</p>
            <CardComTresAbas fundo={fundo} modo="abas" nome={t("pills", "pílula")} />
          </div>
          <div className="min-w-0 space-y-2">
            <p className="text-body-sm text-muted-foreground">{t("Phone (below 640 px), 3 items or more: accordion, one open at a time.", "Celular (abaixo de 640 px), 3 itens ou mais: sanfona, um aberto por vez.")}</p>
            <CardComTresAbas fundo={fundo} modo="acordeao" nome={t("accordion", "sanfona")} />
          </div>
        </div>
        <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">{t("The cut is 640 px, the same one the DS uses for phones (buttons, fields, pill tabs in two columns). Below it, three pills no longer fit on one line and break into uneven rows; the accordion keeps every label readable and one tap away. With up to 2 items, the pills fit side by side and stay.", "O corte é 640 px, o mesmo que o DS usa para o celular (botões, campos, abas em pílula em duas colunas). Abaixo dele, três pílulas já não cabem numa linha e quebram em linhas tortas; a sanfona deixa todos os rótulos legíveis e a um toque. Com até 2 itens, as pílulas cabem lado a lado e ficam.")}</p>
      </div>

      <DataTable
        head={[t("Style", "Estilo"), t("Use", "Quando usar"), t("Don't use", "Quando não usar")]}
        rows={[
          [
            <><strong className="text-foreground">{t("Pill", "Pílula")}</strong> <Mono>TabsList</Mono></>,
            t("Inside a card: views of that card's content. On phones, up to 2; with 3 or more, AbasOuAcordeao turns them into an accordion.", "Dentro de um card: visões do conteúdo daquele card. No celular, até 2; com 3 ou mais, o AbasOuAcordeao vira sanfona."),
            t("Right on the page background, outside cards.", "Direto no fundo da página, fora de cards."),
          ],
          [
            <><strong className="text-foreground">{t("Underlined", "Sublinhada")}</strong> <Mono>estilo="sublinhado"</Mono> <Mono>AbasDaPagina</Mono></>,
            t("Right on the page background, outside cards: the page sections, right below the title.", "Direto no fundo da página, fora de cards: as seções da página, logo abaixo do título."),
            t("To pick a value in a form: that is the Segmented control.", "Para escolher um valor num formulário: isso é o Controle segmentado."),
          ],
          [
            <><strong className="text-foreground">{t("Segmented control", "Controle segmentado")}</strong> <Mono>SegmentedControl</Mono></>,
            t("Not a tab: a field that keeps one choice (condition, monthly or yearly, list or grid).", "Não é aba: um campo que guarda uma escolha (condição, mensal ou anual, lista ou grade)."),
            t("To switch content panels: use tabs.", "Para trocar painéis de conteúdo: use abas."),
          ],
          [
            <><strong className="text-foreground">{t("Filters", "Filtros")}</strong> <Mono>ChipFiltravel</Mono> <Mono>SegmentedControl</Mono></>,
            t("Not tabs: they choose what the content shows (for example, \"Compare by\" above a chart). They keep their place and design; this rule does not move or restyle them.", "Não são abas: escolhem o que o conteúdo mostra (por exemplo, \"Comparar por\" acima de um gráfico). Ficam no lugar e no desenho deles; esta regra não os muda."),
            t("To switch whole content panels: use tabs.", "Para trocar painéis inteiros de conteúdo: use abas."),
          ],
        ]}
      />

      <ul className="space-y-2 text-body-sm leading-relaxed text-muted-foreground">
        <li>• {t("Keyboard: one Tab stop for the list; the arrows switch tabs, Home and End go to the first and last.", "Teclado: uma única parada de Tab para a lista; as setas trocam de aba, Home e End vão para a primeira e a última.")}</li>
        <li>• {t("The chosen tab never depends on colour alone: the 2 px indicator and semibold text (underlined) or a white box with shadow (pill). With reduced motion, the indicator changes without sliding.", "A aba escolhida nunca depende só da cor: o indicador de 2 px e o texto em seminegrito (sublinhada) ou a caixa branca com sombra (pílula). Com \"menos movimento\", o indicador muda sem deslizar.")}</li>
        <li>• {t("Give the TabsList a name (aria-label). On touch, every tab is 44 px tall.", "Dê nome à TabsList (aria-label). No toque, cada aba tem 44 px de altura.")}</li>
        <li>• {t("Page tabs (AbasDaPagina) go in the page header, below the description, aligned to the left and the whole width, with the divider line. When each tab is a page of its own (its own address), give each one an href: they become links in a <nav>, with the current one marked; otherwise they are a tab list linked to the panel below (idBase).", "As abas da página (AbasDaPagina) ficam no cabeçalho da página, abaixo da descrição, alinhadas à esquerda e na largura toda, com a linha divisória. Quando cada aba é uma página própria (com endereço próprio), dê href a cada uma: elas viram links numa <nav>, com a atual marcada; senão, são uma lista de abas ligada ao painel embaixo (idBase).")}</li>
        <li>• {t("When the page tabs do not fit (usually on the phone), they scroll sideways: the faded edge shows there are more, and the chosen tab is always brought into view. This is the only tab that scrolls; the TabsList wraps to the next line.", "Quando as abas da página não cabem (em geral, no celular), elas rolam para o lado: o canto esmaecido mostra que há mais, e a aba escolhida sempre volta para a vista. É a única aba que rola; a TabsList quebra de linha.")}</li>
        <li>• {t("Never a tab for an action (Export, New): actions go in the page header buttons or in More actions.", "Nunca uma aba para uma ação (Exportar, Novo): ações ficam nos botões do cabeçalho da página ou no Mais ações.")}</li>
      </ul>

      {children}
    </SectionBlock>
  );
}
