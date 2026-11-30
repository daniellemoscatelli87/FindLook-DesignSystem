import React from "react";
import { Star, Store, Users } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { DataTable } from "./Guidance";
import { GradeDeCards, ItemDaGrade } from "../../ui/grade-de-cards";
import { CardDeResultado, ResumoDeResultado } from "../../ui/card-de-resultado";
import { GraficoDeRosca } from "../../ui/graficos-inteligencia";

/* Card de resultado e resumo de resultado (decisão da dona do produto, 30/11/2026: "Modelo A, inclusive essa arquitetura
   de informação desse card como um todo, não só do card de resumo pode ser adotado no DS"). A mesma documentação nos
   dois design systems, no mesmo bloco do card de descoberta (Gráficos › Design de inteligência). Padrão de documentação
   de componente do DS (SectionBlock): quando usar e quando não usar, arquivo, componentes, exemplo ao vivo, variações,
   estados, acessibilidade, como usar e faça/não faça. Todos os números são de exemplo.
   Não é componente do DS (andaime de documentação). */

function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h3 className="text-body-sm font-semibold text-foreground">{children}</h3>;
}

/** Item da grade com um rótulo em cima do card (os rótulos da mesma linha ocupam a mesma faixa). */
function Item({ rotulo, children }: { rotulo: string; children: React.ReactNode }) {
  return (
    <ItemDaGrade>
      <p className="mb-2 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{rotulo}</p>
      {children}
    </ItemDaGrade>
  );
}

function Apoio({ children }: { children: React.ReactNode }) {
  return <p className="m-0 max-w-3xl text-body-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">{children}</p>;
}

/** Dados de exemplo (só para mostrar o formato; não descrevem pesquisa nenhuma). */
function useExemplos() {
  const { t } = useI18n();
  const pct = (k: number, n: number) => Math.round((k / n) * 100);
  const N = 48;
  const unica = [
    { rotulo: t("Better prices", "Preços mais atrativos"), valor: 29 },
    { rotulo: t("More variety", "Mais variedade"), valor: 12 },
    { rotulo: t("Shops closer to home", "Lojas mais perto de casa"), valor: 5 },
    { rotulo: t("Other", "Outro"), valor: 2 },
  ];
  const multipla = [
    { rotulo: "Instagram", valor: 31 },
    { rotulo: "Google", valor: 22 },
    { rotulo: t("Shops I already know", "Lojas que já conheço"), valor: 18 },
    { rotulo: t("Marketplaces", "Marketplaces"), valor: 9 },
  ];
  return {
    t, N, pct, unica, multipla,
    formatar: (v: number) => `${pct(v, N)}% · ${v}`,
    tabela: (itens: { rotulo: string; valor: number }[]) => ({
      colunas: [t("Answer", "Resposta"), t("People", "Pessoas"), "%"],
      linhas: itens.map(i => [i.rotulo, i.valor, `${pct(i.valor, N)}%`]),
    }),
  };
}

/* ── Card de resultado (o card inteiro) ── */

export function SecaoCardDeResultado() {
  const { t, N, pct, unica, multipla, formatar, tabela } = useExemplos();
  const EXEMPLO = t("Example data", "Dados de exemplo");
  const perguntaUnica = t("What would make you shop more in your city?", "O que faria você comprar mais em Curitiba?");
  const perguntaMultipla = t("Where do you start looking for a piece?", "Por onde você começa a procurar uma peça?");
  return (
    <SectionBlock
      id="card-de-resultado"
      titulo={t("Result card", "Card de resultado")}
      quando={t(
        "Use it to show the result of one question (a survey, a form) or of a comparison that has a clear winner, always in the same order: 1) header: a small label (\"Question 6\"), the question as the title and how many people answered; 2) the summary: the highlighted number in a CardIndicador (the Result summary below); 3) the chart: ranked bars with the top answer in the brand colour and the others in grey, the value written at the end, or another DS chart; 4) notes, extra content and \"See numbers\" (the table, collapsed). On phones it can collapse the chart and the numbers (the summary stays visible). Don't use it when the conclusion is a sentence that needs context and a next step (use the discovery card, DescobertaVisual, above), for a loose panel number (CardIndicador) or when no answer stands out (leave the summary out instead of making one up). The owner's decision (30/11/2026): \"Model A, including this information architecture of the card as a whole, not only the summary card, can be adopted in the DS.\"",
        "Use para mostrar o resultado de uma pergunta (pesquisa, formulário) ou de um comparativo com um vencedor claro, sempre na mesma ordem: 1) cabeçalho: um rótulo pequeno (\"Pergunta 6\"), a pergunta como título e quantas pessoas responderam; 2) o resumo: o número em destaque num CardIndicador (o Resumo de resultado, logo abaixo); 3) o gráfico: barras ordenadas com a resposta mais escolhida na cor da marca e as outras em cinza, o valor escrito no fim, ou outro gráfico do DS; 4) notas, um conteúdo extra e \"Ver números\" (a tabela, recolhida). No celular, pode recolher o gráfico e os números (o resumo fica sempre à vista). Não use quando a conclusão é uma frase que pede contexto e próximo passo (use o card de descoberta, DescobertaVisual, acima), para um número solto de painel (CardIndicador) nem quando nenhuma resposta se destaca (deixe sem resumo em vez de inventar um). Decisão da dona do produto (30/11/2026): \"Modelo A, inclusive essa arquitetura de informação desse card como um todo, não só do card de resumo pode ser adotado no DS.\"",
      )}
      arquivo="ui/card-de-resultado.tsx"
      nomes={["CardDeResultado", "ResumoDeResultado", "BarrasOrdenadas", "CardIndicador", "TabelaDeDados"]}
      api={`import { CardDeResultado } from "@/app/components/ui/card-de-resultado";

<CardDeResultado
  rotulo="Pergunta 6"
  titulo="${perguntaUnica}"
  respostas={${N}}                       // "${N} responderam"
  resumo={{ valor: ${pct(29, N)}, apoio: "${unica[0].rotulo}" }}   // rótulo padrão: "Resposta mais escolhida"
  itens={[{ rotulo: "${unica[0].rotulo}", valor: 29 }, …]}   // barras: a 1ª na cor da marca
  formatar={(v) => \`\${pct(v)}% · \${v}\`}
  notas={["Cada pessoa pode marcar mais de uma opção, por isso a soma passa de 100%."]}
  dados={{ colunas: ["Resposta", "Pessoas", "%"], linhas: [...] }}   // "Ver números"
  recolherNoCelular
/>

// Outro gráfico do DS no lugar das barras:
<CardDeResultado titulo="…" respostas={48} resumo={{ rotulo: "Compraram de segunda mão", valor: 42 }}>
  <GraficoDeRosca … />
</CardDeResultado>`}
      faca={[
        t("Keep the order: header, summary, chart, notes and numbers.", "Mantenha a ordem: cabeçalho, resumo, gráfico, notas e números."),
        t("The summary repeats the top bar: the same answer and the same number.", "O resumo repete a barra de cima: a mesma resposta e o mesmo número."),
        t("Say how many answered, and explain in a note when the total passes 100%.", "Diga quantos responderam e explique numa nota quando a soma passa de 100%."),
        t("Cards side by side in a GradeDeCards, with the same height.", "Cards lado a lado numa GradeDeCards, com a mesma altura."),
      ]}
      naoFaca={[
        t("Don't invent a summary when no answer stands out.", "Não invente um resumo quando nenhuma resposta se destaca."),
        t("Don't colour more than one bar with the brand colour.", "Não pinte mais de uma barra com a cor da marca."),
        t("Don't hide the summary on phones: only the chart and the numbers collapse.", "Não esconda o resumo no celular: só o gráfico e os números recolhem."),
        t("Don't put the conclusion as the title: the title is the question (that is the discovery card).", "Não ponha a conclusão como título: o título é a pergunta (isso é o card de descoberta)."),
      ]}
    >
      <GradeDeCards colunas={{ base: 1, lg: 2 }} className="gap-4">
        <Item rotulo={t("Single choice, with See numbers (example data)", "Escolha única, com Ver números (dados de exemplo)")}>
          <CardDeResultado
            rotulo={t("Question 6", "Pergunta 6")}
            titulo={perguntaUnica}
            respostas={N}
            resumo={{ valor: pct(29, N), apoio: unica[0].rotulo }}
            itens={unica}
            formatar={formatar}
            dados={tabela(unica)}
            recolherNoCelular
          />
        </Item>
        <Item rotulo={t("Multiple choice, with a note (example data)", "Escolha múltipla, com nota (dados de exemplo)")}>
          <CardDeResultado
            rotulo={t("Question 7", "Pergunta 7")}
            titulo={perguntaMultipla}
            respostas={N}
            contexto={t("up to 3 choices per person", "até 3 escolhas por pessoa")}
            resumo={{ valor: pct(31, N), apoio: "Instagram" }}
            itens={multipla}
            formatar={formatar}
            notas={[t("Each person can choose more than one option, so the total passes 100%.", "Cada pessoa pode marcar mais de uma opção, por isso a soma passa de 100%.")]}
            dados={tabela(multipla)}
            recolherNoCelular
          />
        </Item>
      </GradeDeCards>

      <div className="space-y-2">
        <Subtitulo>{t("Variations", "Variações")}</Subtitulo>
        <Apoio>{t(
          "With or without notes; single choice (the percentages add up to 100%) or multiple choice (with the note on the total); ranked bars (itens) or another DS chart in children (donut, 100% bars, lollipop); with or without a summary. On phones (below 768 px), with recolherNoCelular, the chart, the notes and the numbers are collapsed and open with the button in the header (arrow); open this page on a phone to see it. For printing or exporting, expandido shows everything and the table without buttons.",
          "Com ou sem notas; escolha única (os percentuais somam 100%) ou múltipla (com a nota sobre a soma); barras ordenadas (itens) ou outro gráfico do DS em children (rosca, barras 100%, pirulito); com ou sem resumo. No celular (abaixo de 768 px), com recolherNoCelular, o gráfico, as notas e os números ficam recolhidos e abrem pelo botão do cabeçalho (seta); abra esta página no celular para ver. Para imprimir ou exportar, expandido mostra tudo e a tabela, sem botões.",
        )}</Apoio>
      </div>
      <GradeDeCards colunas={{ base: 1, lg: 2 }} className="gap-4">
        <Item rotulo={t("Another chart in children (example data)", "Outro gráfico em children (dados de exemplo)")}>
          <CardDeResultado
            rotulo={t("Question 3", "Pergunta 3")}
            titulo={t("Did you buy second-hand pieces this year?", "Você comprou peças de segunda mão este ano?")}
            respostas={N}
            resumo={{ rotulo: t("Bought second-hand", "Compraram de segunda mão"), valor: pct(20, N), icone: <Users /> }}
          >
            <GraficoDeRosca
              rotulo={t("Second-hand purchases (example data)", "Compras de segunda mão (dados de exemplo)")}
              partes={[{ rotulo: t("Yes", "Sim"), valor: 20 }, { rotulo: t("No", "Não"), valor: 28, neutro: true }]}
              centro={{ valor: `${pct(20, N)}%`, rotulo: t("bought", "compraram") }}
              tamanho={160}
            />
          </CardDeResultado>
        </Item>
        <Item rotulo={t("Without summary or notes (example data)", "Sem resumo e sem notas (dados de exemplo)")}>
          <CardDeResultado
            rotulo={t("Profile", "Perfil")}
            titulo={t("Age group", "Faixa etária")}
            respostas={N}
            itens={[{ rotulo: "18 a 24", valor: 9 }, { rotulo: "25 a 34", valor: 17 }, { rotulo: "35 a 44", valor: 14 }, { rotulo: t("45 or more", "45 ou mais"), valor: 8 }]}
            ordenar={false}
            destaque="25 a 34"
            formatar={formatar}
          />
        </Item>
      </GradeDeCards>

      <div className="space-y-2">
        <Subtitulo>{t("States", "Estados")}</Subtitulo>
        <Apoio>{t(
          "No answers yet (respostas={0} or vazio): the empty state in place of the summary and the chart, saying when the chart appears. Loading (carregando): a skeleton of the summary and three bars, announced as \"Loading the result\". With few answers the card is the same: say how many answered in the header so the reader weighs it; the product decides from how many answers a summary is shown.",
          "Ainda sem respostas (respostas={0} ou vazio): o estado vazio no lugar do resumo e do gráfico, dizendo quando o gráfico aparece. Carregando (carregando): esqueleto do resumo e de três barras, anunciado como \"Carregando o resultado\". Com poucas respostas, o card é o mesmo: diga quantos responderam no cabeçalho, para quem lê pesar o resultado; o produto decide a partir de quantas respostas mostra um resumo.",
        )}</Apoio>
      </div>
      <GradeDeCards colunas={{ base: 1, lg: 2 }} className="gap-4">
        <Item rotulo={t("No answers yet", "Ainda sem respostas")}>
          <CardDeResultado rotulo={t("Question 8", "Pergunta 8")} titulo={perguntaMultipla} respostas={0} />
        </Item>
        <Item rotulo={t("Loading", "Carregando")}>
          <CardDeResultado rotulo={t("Question 8", "Pergunta 8")} titulo={perguntaMultipla} carregando />
        </Item>
      </GradeDeCards>

      <div className="space-y-2">
        <Subtitulo>{t("Accessibility", "Acessibilidade")}</Subtitulo>
        <ul className="m-0 max-w-3xl list-disc space-y-1 pl-5 text-body-sm leading-relaxed text-muted-foreground">
          <li>{t("The card is named by its title (aria-labelledby); the title is an h3 (nivel changes it).", "O card tem o nome do título (aria-labelledby); o título é um h3 (nivel muda o nível).")}</li>
          <li>{t("The summary is a group named \"Summary\": label, number and answer are read in that order.", "O resumo é um grupo chamado \"Resumo\": rótulo, número e resposta são lidos nessa ordem.")}</li>
          <li>{t("The bars are an image with a description of every value (BarrasOrdenadas); the top answer is also in bold, not only in colour; \"See numbers\" opens the same values in a table.", "As barras são uma imagem com a descrição de todos os valores (BarrasOrdenadas); a mais escolhida também vai em negrito, não só na cor; \"Ver números\" abre os mesmos valores numa tabela.")}</li>
          <li>{t("The phone button says what it does and for which question (\"Show chart and numbers: …\"), with aria-expanded and 44 px; the summary never collapses.", "O botão do celular diz o que faz e de qual pergunta (\"Mostrar gráfico e números: …\"), com aria-expanded e 44 px; o resumo nunca recolhe.")}</li>
          <li>{t("Entrances and the arrow turn use the DS motion tokens; with reduced motion, nothing moves.", "Entradas e o giro da seta usam os tokens de movimento do DS; com \"menos movimento\", nada se mexe.")}</li>
        </ul>
      </div>
      <DataTable
        head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
        rows={[
          ["rotulo · titulo · respostas · contexto", t("Header: small label, the question, \"N answered\" and the rest of the line.", "Cabeçalho: rótulo pequeno, a pergunta, \"N responderam\" e o resto da linha.")],
          ["resumo", t("The Result summary (ResumoDeResultadoProps). Without it, the card goes straight to the chart.", "O Resumo de resultado (ResumoDeResultadoProps). Sem ele, o card vai direto ao gráfico.")],
          ["itens · formatar · ordenar · destaque", t("Ready ranked bars (BarrasOrdenadas), top answer highlighted.", "Barras ordenadas prontas (BarrasOrdenadas), com a mais escolhida em destaque.")],
          ["children", t("Another DS chart in place of the bars.", "Outro gráfico do DS no lugar das barras.")],
          ["notas · extra · dados", t("Notes, extra content and the \"See numbers\" table.", "Notas, conteúdo extra e a tabela do \"Ver números\".")],
          ["recolherNoCelular · expandido", t("Collapse on phones · everything open (print).", "Recolher no celular · tudo aberto (impressão).")],
          ["vazio · carregando · nivel · rotulos", t("States, title level and the texts of the buttons and states.", "Estados, nível do título e os textos dos botões e estados.")],
        ]}
      />
    </SectionBlock>
  );
}

/* ── Resumo de resultado (só o resumo) ── */

export function SecaoResumoDeResultado() {
  const { t, N, pct, unica } = useExemplos();
  return (
    <SectionBlock
      id="resumo-de-resultado"
      titulo={t("Result summary", "Resumo de resultado")}
      quando={t(
        "The summary on its own: a CardIndicador with what the number measures on top (\"Most chosen answer\", the default), the big number (percentage by default) and, underneath, the answer it describes, in bold. The icon (Trophy by default) is coloured (--primary-text) on the light grey base (--muted): the owner's three-state icon rule (28/11/2026) says coloured on grey = informative, not clickable; coloured on a light coloured base = clickable; grey on grey = disabled. It is the summary inside the Result card and can also stand alone in a panel, next to other indicators. It exists as its own piece (a thin layer over CardIndicador) to fix this use: the same label, icon and format everywhere. Don't use it for a loose number with a trend (plain CardIndicador) or for a conclusion that needs a sentence (DescobertaVisual).",
        "O resumo sozinho: um CardIndicador com o que o número mede em cima (\"Resposta mais escolhida\", o padrão), o número grande (percentual por padrão) e, embaixo, a resposta que ele descreve, em negrito. O ícone (Trophy por padrão) é colorido (--primary-text) na base cinza clara (--muted): pela regra dos três estados da dona do produto (28/11/2026), colorido na base cinza = informativo, não se toca; colorido na base colorida clara = clicável; cinza na base cinza = desabilitado. É o resumo de dentro do Card de resultado e também pode ficar sozinho num painel, ao lado de outros indicadores. Existe como peça própria (uma camada fina sobre o CardIndicador) para fixar esse uso: o mesmo rótulo, ícone e formato em todo lugar. Não use para um número solto com variação (o CardIndicador simples) nem para uma conclusão que pede uma frase (DescobertaVisual).",
      )}
      arquivo="ui/card-de-resultado.tsx · ui/painel-dados.tsx (CardIndicador)"
      nomes={["ResumoDeResultado", "CardIndicador"]}
      api={`import { ResumoDeResultado } from "@/app/components/ui/card-de-resultado";

<ResumoDeResultado valor={${pct(29, N)}} apoio="${unica[0].rotulo}" />            // "Resposta mais escolhida", 60%
<ResumoDeResultado rotulo="Nota geral" valor={7.5} formatar={(n) => n.toLocaleString("pt-BR")} icone={<Star />} />
<ResumoDeResultado rotulo="Região com mais lojas" valor={23} apoio="Regional Matriz" icone={<Store />} />`}
      faca={[
        t("Label in a few words: what the number measures.", "Rótulo em poucas palavras: o que o número mede."),
        t("The answer in apoio, exactly as in the chart.", "A resposta em apoio, igual à do gráfico."),
        t("Change the icon only for another meaning (Star for a score, Store for shops).", "Troque o ícone só para outro sentido (Star para nota, Store para lojas)."),
      ]}
      naoFaca={[
        t("Don't use the pink base or a grey icon: the summary informs (coloured icon on grey), it is not clickable nor disabled.", "Não use a base rosa nem o ícone cinza: o resumo informa (ícone colorido na base cinza), não é clicável nem desabilitado."),
        t("Don't round to a number the chart doesn't show.", "Não arredonde para um número que o gráfico não mostra."),
        t("Don't put two numbers in the same summary.", "Não ponha dois números no mesmo resumo."),
      ]}
    >
      <GradeDeCards colunas={{ base: 1, md: 3 }} layout="grade" className="gap-4">
        <Item rotulo={t("Most chosen answer (default, example data)", "Resposta mais escolhida (padrão, dados de exemplo)")}>
          <ResumoDeResultado valor={pct(29, N)} apoio={unica[0].rotulo} />
        </Item>
        <Item rotulo={t("Score (example data)", "Nota (dados de exemplo)")}>
          <ResumoDeResultado rotulo={t("Overall score", "Nota geral")} valor={7.5} formatar={n => n.toLocaleString("pt-BR", { minimumFractionDigits: 1 })} apoio={t("from 1 to 10", "de 1 a 10")} icone={<Star />} />
        </Item>
        <Item rotulo={t("Comparison (example data)", "Comparativo (dados de exemplo)")}>
          <ResumoDeResultado rotulo={t("Region with most shops", "Região com mais lojas")} valor={23} apoio={t("Downtown region", "Regional Matriz")} icone={<Store />} />
        </Item>
      </GradeDeCards>
      <div className="space-y-2">
        <Subtitulo>{t("Variations and states", "Variações e estados")}</Subtitulo>
        <Apoio>{t(
          "Percentage (default), number or any format with formatar; the default icon (Trophy) or another Lucide icon with its own meaning. It is not interactive: no hover, focus or pressed state. Without data, don't show it (the Result card shows the empty state).",
          "Percentual (padrão), número ou qualquer formato com formatar; o ícone padrão (Trophy) ou outro ícone Lucide com sentido próprio. Não é interativo: não tem hover, foco nem pressionado. Sem dado, não mostre (o Card de resultado mostra o estado vazio).",
        )}</Apoio>
      </div>
      <ShowcaseCard rotulo={t("Accessibility", "Acessibilidade")}>
        <ul className="m-0 list-disc space-y-1 pl-5 text-body-sm leading-relaxed text-muted-foreground">
          <li>{t("Read in order: label, number, answer. The icon is decorative (aria-hidden): the label says what it is.", "Lido na ordem: rótulo, número, resposta. O ícone é decorativo (aria-hidden): quem diz o que é é o rótulo.")}</li>
          <li>{t("The coloured icon on the grey base passes 3:1 (non-text contrast), measured in both themes.", "O ícone colorido na base cinza passa de 3:1 (contraste de elemento gráfico), medido nos dois temas.")}</li>
          <li>{t("Grey text (--muted-foreground) and the answer in --foreground, both above 4.5:1 on the card; the number is large and bold.", "Texto cinza (--muted-foreground) e a resposta em --foreground, os dois acima de 4,5:1 no card; o número é grande e em negrito.")}</li>
          <li>{t("Inside the Result card, it is a group named \"Summary\".", "Dentro do Card de resultado, é um grupo chamado \"Resumo\".")}</li>
        </ul>
      </ShowcaseCard>
    </SectionBlock>
  );
}
