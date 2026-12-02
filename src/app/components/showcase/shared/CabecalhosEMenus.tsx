import React, { useEffect, useState } from "react";
import { useI18n } from "../../../i18n";
import { AbasDaPagina } from "../../ui/painel-cabecalho";
import { SectionHeader } from "./SectionHeader";

/*
 * Página Cabeçalhos e menus (o mesmo arquivo nos dois design systems): os cabeçalhos e os menus de cada lugar, em
 * duas partes que não se misturam, escolhidas pelas abas da página (AbasDaPagina): Site (landing pages) e Área logada
 * (painéis). Cada parte abre com uma frase sobre quando usar; o conteúdo de cada uma vem de quem monta a página.
 */
export type ParteDosCabecalhos = "site" | "area-logada";

/** Âncoras de cada parte: um link (página + âncora) abre a parte certa antes de rolar até a seção. */
const ANCORAS_DO_SITE = /^(cabecalhos-site|site-cabecalho|molduras-cabecalho|header(-.*)?|cabecalho-sem-itens|nav-menu-ancoras)$/;
const ANCORAS_DA_AREA_LOGADA = /^(cabecalhos-area-logada|menu-painel|barra-superior|menu-da-conta|casca-do-painel|pagina-opcao-a|cabecalho-.*)$/;

export function parteDaAncora(ancora?: string | null): ParteDosCabecalhos | null {
  if (!ancora) return null;
  if (ANCORAS_DO_SITE.test(ancora)) return "site";
  if (ANCORAS_DA_AREA_LOGADA.test(ancora)) return "area-logada";
  return null;
}

/** Âncoras que mudaram de página para Cabeçalhos e menus: os links antigos continuam levando ao ponto certo. */
export function ancoraDeCabecalhosEMenus(ancora?: string | null) {
  return parteDaAncora(ancora) !== null;
}

/** Abertura de cada parte: título (com a âncora da parte) e uma frase sobre quando usar. */
function AberturaDaParte({ id, titulo, quando }: { id: string; titulo: string; quando: string }) {
  return (
    <div id={id} className="scroll-mt-32">
      <SectionHeader title={titulo} description={quando} />
    </div>
  );
}

export function PaginaCabecalhosEMenus({ ancora, site, areaLogada }: { ancora?: string | null; site: React.ReactNode; areaLogada: React.ReactNode }) {
  const { t } = useI18n();
  const [parte, setParte] = useState<ParteDosCabecalhos>(() => parteDaAncora(ancora) ?? "site");
  useEffect(() => {
    const p = parteDaAncora(ancora);
    if (p) setParte(p);
  }, [ancora]);
  const abas = [
    { valor: "site", rotulo: t("Site (landing pages)", "Site (landing pages)") },
    { valor: "area-logada", rotulo: t("Logged-in area (panels)", "Área logada (painéis)") },
  ];
  return (
    <div className="space-y-10 pb-16">
      <div className="space-y-6">
        <SectionHeader
          title={t("Headers & menus", "Cabeçalhos e menus")}
          description={t(
            "The headers and menus of the product, each in the place where it is used. Choose the part below.",
            "Os cabeçalhos e os menus do produto, cada um no lugar em que é usado. Escolha a parte abaixo.",
          )}
        />
        <AbasDaPagina idBase="cabecalhos" rotulo={t("Parts of the page", "Partes da página")} abas={abas} valor={parte} onChange={(v) => setParte(v as ParteDosCabecalhos)} />
      </div>
      <div id="cabecalhos-painel" role="tabpanel" aria-labelledby={`cabecalhos-aba-${parte}`} className="space-y-16 outline-none">
        {parte === "site" ? (
          <>
            <AberturaDaParte
              id="cabecalhos-site"
              titulo={t("Site (landing pages)", "Site (landing pages)")}
              quando={t(
                "For the public pages, before login: the site header, the phone menu and the menu of the sections of a long page.",
                "Para as páginas públicas, antes do login: o cabeçalho do site, o menu do celular e o menu das seções de uma página longa.",
              )}
            />
            {site}
          </>
        ) : (
          <>
            <AberturaDaParte
              id="cabecalhos-area-logada"
              titulo={t("Logged-in area (panels)", "Área logada (painéis)")}
              quando={t(
                "For the screens of the panels, after login: the top bar, the side menu, the account menu and the header of each page.",
                "Para as telas dos painéis, depois do login: a barra superior, o menu lateral, o menu da conta e o cabeçalho de cada página.",
              )}
            />
            {areaLogada}
          </>
        )}
      </div>
    </div>
  );
}
