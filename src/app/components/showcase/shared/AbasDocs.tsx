import React, { useState } from "react";
import { useI18n } from "../../../i18n";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { CabecalhoDaPagina } from "../../ui/painel-cabecalho";
import { SectionBlock, Moldura } from "./SectionBlock";
import { DataTable, Mono } from "./Guidance";

/**
 * Abas: os dois estilos e a regra de onde cada um vai (pílula dentro de cards; sublinhadas direto no fundo da página),
 * com a diferença para o Controle segmentado. Mesmo arquivo nos dois DS; em Feedback › Abas.
 * fundo: a classe do fundo da página do painel em cada DS (bg-background ou bg-muted).
 */

function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</p>;
}

/** Uma página de exemplo: abas sublinhadas logo abaixo do título, no fundo; um card embaixo, com abas em pílula. */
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
    { valor: "ano", rotulo: t("Year", "Ano"), texto: t("Visits in the last 12 months.", "Visitas dos últimos 12 meses.") },
  ];
  return (
    <Moldura>
      <div className={`${fundo} p-4 sm:p-6`}>
        <Tabs value={secao} onValueChange={setSecao} className="gap-6">
          <CabecalhoDaPagina
            nivel={3}
            titulo={t("Report (example)", "Relatório (exemplo)")}
            descricao={t("The page tabs sit on the background, right below the title: underlined.", "As abas da página ficam no fundo, logo abaixo do título: sublinhadas.")}
            abas={
              <TabsList estilo="sublinhado" aria-label={t("Report sections (example)", "Seções do relatório (exemplo)")}>
                {secoes.map(s => <TabsTrigger key={s.valor} value={s.valor}>{s.rotulo}</TabsTrigger>)}
              </TabsList>
            }
          />
          {secoes.map(s => (
            <TabsContent key={s.valor} value={s.valor}>
              <Card orientacao="vertical" className="max-w-xl">
                <CardHeader>
                  <CardTitle className="text-body font-semibold text-foreground">{t("Visits", "Visitas")} · {s.rotulo}</CardTitle>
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
            </TabsContent>
          ))}
        </Tabs>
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
        "Tabs switch between content panels of the same page, without leaving it. There are two styles, chosen by where the tabs sit: pills only inside a card; underlined when the tabs sit right on the page background, outside cards.",
        "As abas alternam entre painéis de conteúdo da mesma página, sem sair dela. São dois estilos, escolhidos pelo lugar onde as abas ficam: em pílula só dentro de um card; sublinhadas quando as abas ficam direto no fundo da página, fora de cards.",
      )}
      arquivo="src/app/components/ui/tabs.tsx"
      nomes={["Tabs", "TabsList", "TabsTrigger", "TabsContent"]}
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

/* TabsList: estilo ("pilula" | "sublinhado"; padrão "pilula"). As TabsTrigger seguem o estilo da lista. */`}
      faca={[
        t("Inside a card, use pill tabs (the default TabsList).", "Dentro de um card, use as abas em pílula (a TabsList padrão)."),
        t("Right on the page background, outside cards, use underlined tabs (TabsList estilo=\"sublinhado\"), right below the page title.", "Direto no fundo da página, fora de cards, use as abas sublinhadas (TabsList estilo=\"sublinhado\"), logo abaixo do título da página."),
        t("To pick a value in a form or a filter, use the Segmented control: it keeps a choice, it does not switch the content.", "Para escolher um valor num formulário ou num filtro, use o Controle segmentado: ele guarda uma escolha, não troca o conteúdo."),
      ]}
      naoFaca={[
        t("Pill tabs loose on the page background, outside a card.", "Abas em pílula soltas no fundo da página, fora de um card."),
        t("A Segmented control in place of tabs to switch content panels.", "Controle segmentado no lugar de abas para trocar painéis de conteúdo."),
        t("Tabs that scroll sideways: they wrap to the next line.", "Abas que rolam para o lado: elas quebram de linha."),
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
          <Rotulo>{t("Pills: inside a card", "Em pílula: dentro de um card")}</Rotulo>
          <Moldura>
            <div className={`${fundo} p-4 sm:p-6`}>
              <Card orientacao="vertical">
                <CardContent className="pt-6">
                  <Tabs value={pilula} onValueChange={setPilula}>
                    <TabsList aria-label={t("Pill tabs (example)", "Abas em pílula (exemplo)")}>
                      {opcoes.map(o => <TabsTrigger key={o.valor} value={o.valor}>{o.rotulo}</TabsTrigger>)}
                    </TabsList>
                    {opcoes.map(o => <TabsContent key={o.valor} value={o.valor} className="pt-2 text-body-sm text-muted-foreground">{t("Content of", "Conteúdo de")} {o.rotulo}.</TabsContent>)}
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </Moldura>
        </div>
      </div>

      <DataTable
        head={[t("Style", "Estilo"), t("Use", "Quando usar"), t("Don't use", "Quando não usar")]}
        rows={[
          [
            <><strong className="text-foreground">{t("Pill", "Pílula")}</strong> <Mono>TabsList</Mono></>,
            t("Inside a card: views or filters of that card's content.", "Dentro de um card: visões ou filtros do conteúdo daquele card."),
            t("Right on the page background, outside cards.", "Direto no fundo da página, fora de cards."),
          ],
          [
            <><strong className="text-foreground">{t("Underlined", "Sublinhada")}</strong> <Mono>estilo="sublinhado"</Mono></>,
            t("Right on the page background, outside cards: the page sections, right below the title.", "Direto no fundo da página, fora de cards: as seções da página, logo abaixo do título."),
            t("To pick a value in a form: that is the Segmented control.", "Para escolher um valor num formulário: isso é o Controle segmentado."),
          ],
          [
            <><strong className="text-foreground">{t("Segmented control", "Controle segmentado")}</strong> <Mono>SegmentedControl</Mono></>,
            t("Not a tab: a field that keeps one choice (condition, monthly or yearly, list or grid).", "Não é aba: um campo que guarda uma escolha (condição, mensal ou anual, lista ou grade)."),
            t("To switch content panels: use tabs.", "Para trocar painéis de conteúdo: use abas."),
          ],
        ]}
      />

      <ul className="space-y-2 text-body-sm leading-relaxed text-muted-foreground">
        <li>• {t("Keyboard: one Tab stop for the list; the arrows switch tabs, Home and End go to the first and last.", "Teclado: uma única parada de Tab para a lista; as setas trocam de aba, Home e End vão para a primeira e a última.")}</li>
        <li>• {t("The chosen tab never depends on colour alone: a 2 px underline and semibold text (underlined) or a white box with shadow (pill).", "A aba escolhida nunca depende só da cor: sublinhado de 2 px e texto em seminegrito (sublinhada) ou caixa branca com sombra (pílula).")}</li>
        <li>• {t("Give the TabsList a name (aria-label). On touch, every tab is 44 px tall.", "Dê nome à TabsList (aria-label). No toque, cada aba tem 44 px de altura.")}</li>
      </ul>

      {children}
    </SectionBlock>
  );
}
