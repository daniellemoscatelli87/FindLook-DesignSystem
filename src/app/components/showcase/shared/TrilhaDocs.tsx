import React from "react";
import { useI18n } from "../../../i18n";
import { Trilha, type ItemDaTrilha } from "../../ui/breadcrumb";
import { SectionBlock } from "./SectionBlock";
import { DataTable, Mono } from "./Guidance";

/*
 * Documentação da Trilha (breadcrumb): ui/breadcrumb.tsx. O mesmo arquivo nos dois design systems; marca escolhe os
 * exemplos. Os exemplos são fictícios.
 */
export type Marca = "dm" | "fl";

function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</p>;
}

export function SecaoTrilha({ marca }: { marca: Marca }) {
  const { t } = useI18n();
  const nada = () => {};
  const curta: ItemDaTrilha[] = marca === "fl"
    ? [{ rotulo: "Painel", onClick: nada }, { rotulo: "Peças" }]
    : [{ rotulo: t("Admin area", "Área administrativa"), onClick: nada }, { rotulo: t("Partners", "Parceiros") }];
  const longa: ItemDaTrilha[] = marca === "fl"
    ? [{ rotulo: "Painel", onClick: nada }, { rotulo: "Coleção de outono e inverno das lojas parceiras do bairro", onClick: nada }, { rotulo: "Vestido midi de linho" }]
    : [{ rotulo: t("Admin area", "Área administrativa"), onClick: nada }, { rotulo: t("Patient experience research in the reception of the clinics", "Pesquisa de experiência do paciente na recepção das clínicas"), onClick: nada }, { rotulo: t("Interview 12", "Entrevista 12") }];
  const textos = { voltarPara: t("Back to", "Voltar para"), niveisAnteriores: t("Earlier levels", "Níveis anteriores") };
  const comprida: ItemDaTrilha[] = marca === "fl"
    ? [{ rotulo: "Painel", onClick: nada }, { rotulo: "Coleções", onClick: nada }, { rotulo: "Outono e inverno", onClick: nada }, { rotulo: "Vestidos", onClick: nada }, { rotulo: "Vestido midi de linho" }]
    : [{ rotulo: t("Admin area", "Área administrativa"), onClick: nada }, { rotulo: t("Surveys", "Pesquisas"), onClick: nada }, { rotulo: t("Patient experience", "Experiência do paciente"), onClick: nada }, { rotulo: t("Interviews", "Entrevistas"), onClick: nada }, { rotulo: t("Interview 12", "Entrevista 12") }];

  return (
    <SectionBlock
      id="breadcrumb"
      titulo={t("Breadcrumb trail", "Trilha (breadcrumb)")}
      quando={t(
        "Shows the way back up: the pages above the current one, so the person can go up one or more levels. It only appears when the page sits inside another one and the person reached it from there (an item in a list, a card, a link). A page opened straight from the menu has no trail: the menu already shows where the person is. The current page is never in the trail, because its title is right below.",
        "Mostra o caminho de volta: as páginas acima da atual, para a pessoa subir um ou mais níveis. Só aparece quando a página fica dentro de outra e a pessoa chegou a ela a partir dessa outra (um item de uma lista, um card, um link). Página aberta direto pelo menu não tem trilha: o menu já mostra onde a pessoa está. A página atual nunca entra na trilha, porque o título dela está logo abaixo.",
      )}
      arquivo="src/app/components/ui/breadcrumb.tsx"
      nomes={["Trilha", "Breadcrumb", "BreadcrumbList", "BreadcrumbItem", "BreadcrumbLink", "BreadcrumbPage", "BreadcrumbSeparator", "BreadcrumbEllipsis"]}
      api={`import { Trilha } from "@/components/ui/breadcrumb";

<Trilha
  itens={[{ rotulo: "Painel", href: "/painel" }, { rotulo: "Peças", href: "/painel/pecas" }, { rotulo: "Vestido midi" }]}
  // o último item é a página atual: não aparece, só dá o nome à tela; à vista: "Painel › Peças"
  modo="auto"               // "auto" (padrão) | "trilha" | "voltar"
  componenteDeLink={Link}   // Link do roteador do produto
  rotulo="Trilha"           // nome para leitores de tela, único na página
/>

// No cabeçalho da página, basta a prop trilha:
<CabecalhoDaPagina trilha={[…]} titulo="Vestido midi" />`}
      faca={[
        t("Show the trail only on a page that sits inside another one and is reached from it.", "Mostre a trilha só numa página que fica dentro de outra e é aberta a partir dela."),
        t("Pass the path down to the current page: the last item names the screen and does not appear.", "Passe o caminho até a página atual: o último item dá o nome à tela e não aparece."),
        t("At most 3 levels in view; the earlier ones stay in the \"…\" menu, in order.", "No máximo 3 níveis à vista; os anteriores ficam no menu do \"…\", na ordem."),
        t("Short names, the same ones used in the menu and in the page titles.", "Nomes curtos, os mesmos do menu e dos títulos das páginas."),
        t("Inside the page header, pass trilha to the header instead of placing a Trilha by hand.", "Dentro do cabeçalho da página, passe trilha para o cabeçalho em vez de pôr uma Trilha à mão."),
      ]}
      naoFaca={[
        t("A trail on a page opened straight from the menu, like \"Panel › Pieces\" on the Pieces page.", "Trilha numa página aberta direto pelo menu, como \"Painel › Peças\" na página Peças."),
        t("Repeat the page title in the trail.", "Repetir o título da página na trilha."),
        t("Use the trail as the main navigation or as tabs.", "Usar a trilha como navegação principal ou como abas."),
        t("Cut the first item: only the long names after it are cut.", "Cortar o primeiro item: só os nomes longos depois dele são cortados."),
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <Rotulo>{t("Computer: the path above the page", "Computador: o caminho acima da página")}</Rotulo>
          <div className="space-y-4 rounded-xl border border-border bg-background p-6">
            <Trilha modo="trilha" itens={curta} rotulo={t("Trail (short example)", "Trilha (exemplo curto)")} />
            <Trilha modo="trilha" itens={longa} rotulo={t("Trail (long example)", "Trilha (exemplo longo)")} />
            <Trilha modo="trilha" itens={comprida} textos={textos} rotulo={t("Trail (five levels: three shown)", "Trilha (cinco níveis: três à vista)")} />
            <p className="text-body-sm text-muted-foreground">{t("Four pages above: the first one goes into the \"…\" menu.", "Quatro páginas acima: a primeira fica no menu do \"…\".")}</p>
          </div>
        </div>
        <div className="min-w-0">
          <Rotulo>{t("Phone and tablet: back", "Celular e tablet: voltar")}</Rotulo>
          <div className="space-y-4 rounded-xl border border-border bg-background p-6">
            <Trilha modo="voltar" itens={curta} textos={textos} rotulo={t("Trail (back example)", "Trilha (exemplo de voltar)")} />
            <Trilha modo="voltar" itens={longa} textos={textos} rotulo={t("Trail (back example, long)", "Trilha (exemplo de voltar, longo)")} />
            <p className="text-body-sm text-muted-foreground">{t("The arrow and the name of the page above, in one link.", "A seta e o nome da página de cima, num link só.")}</p>
          </div>
        </div>
      </div>

      <DataTable
        head={[t("Rule", "Regra"), t("How it works", "Como funciona")]}
        rows={[
          [t("When it appears", "Quando aparece"), t("Only when the page sits inside another one and the person reached it from there (an item in a list, a card, a link). A page opened straight from the menu has no trail; in the page header, without trail and actions, the first line does not appear.", "Só quando a página fica dentro de outra e a pessoa chegou a ela a partir dessa outra (um item de uma lista, um card, um link). Página aberta direto pelo menu não tem trilha; no cabeçalho da página, sem trilha e sem ações, a primeira linha não aparece.")],
          [t("What it shows", "O que mostra"), t("Only the pages above the current one, all with links. The last item passed is the current page: it does not appear, because the title is right below, and it only names the screen. With nothing above the current page, the trail does not appear.", "Só as páginas acima da atual, todas com link. O último item passado é a página atual: ele não aparece, porque o título está logo abaixo, e só dá o nome à tela. Sem nada acima da página atual, a trilha não aparece.")],
          [t("At most 3 levels", "No máximo 3 níveis"), <>{t("With more levels, the earliest ones collapse into a \"…\" at the start: a button named \"Earlier levels\", with the hint, that opens a menu with the hidden levels, in order. The limit is the", "Com mais níveis, os primeiros entram num \"…\" no começo: um botão chamado \"Níveis anteriores\", com a dica, que abre um menu com os níveis escondidos, na ordem. O limite é a prop")} <Mono>maximo</Mono> {t("prop (3 by default; the page header lowers it to 2 and 1 when space runs short next to the actions).", "(3 por padrão; o cabeçalho da página baixa para 2 e para 1 quando falta espaço ao lado das ações).")}</>],
          [t("Long names", "Nomes longos"), t("Long names after the first are cut with an ellipsis at 12rem and show the whole name on hover; the first is never cut.", "Os nomes longos depois do primeiro são cortados com reticências a 12rem e mostram o nome inteiro com o mouse em cima; o primeiro nunca é cortado.")],
          [t("Below 1280 px", "Abaixo de 1280 px"), <>{t("In the auto mode (and in the page header), the trail becomes \"back\": the arrow and the name of the page above, together in one link, in small text (14 px, medium weight).", "No modo auto (e no cabeçalho da página), a trilha vira \"voltar\": a seta e o nome da página de cima, juntos num link só, no texto pequeno (14 px, peso médio).")} <Mono>modo</Mono></>],
          [t("Separator", "Separador"), t("The DS chevron, in a lighter grey, hidden from screen readers.", "O chevron do DS, num cinza mais claro, escondido dos leitores de tela.")],
          [t("Accessibility", "Acessibilidade"), t("A <nav> with a name (rotulo); links with a 44 px target on touch; the back link is called \"Back to\" + the page above.", "Uma <nav> com nome (rotulo); links com alvo de 44 px no toque; o link de voltar se chama \"Voltar para\" + a página de cima.")],
        ]}
      />
    </SectionBlock>
  );
}
