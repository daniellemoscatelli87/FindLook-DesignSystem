import React, { useEffect, useState } from "react";
import { useI18n } from "../../../i18n";
import { AbasDaPagina } from "../../ui/painel-cabecalho";
import { SectionHeader } from "./SectionHeader";

/*
 * Página Cabeçalhos e menus › Tipos (o mesmo arquivo nos dois design systems): os cabeçalhos e os menus de cada lugar,
 * em partes que não se misturam, escolhidas pelas abas da página (AbasDaPagina): Sites e landing pages, Painel
 * administrativo e, quando o design system tem, Páginas temáticas. Cada parte abre com uma frase sobre quando usar; o
 * conteúdo de cada uma vem de quem monta a página.
 */
export type ParteDosCabecalhos = "site" | "area-logada" | "paginas-tematicas";

/**
 * Âncora da parte Páginas temáticas, que só existe no design system que a usa: fica numa constante (e não escrita na
 * marcação) para o catálogo de quem não tem a parte não listar uma seção que não aparece.
 */
const ID_DAS_PAGINAS_TEMATICAS = "cabecalhos-paginas-tematicas";

/** Âncoras de cada parte: um link (página + âncora) abre a parte certa antes de rolar até a seção. */
const ANCORAS_DAS_PAGINAS_TEMATICAS = /^(cabecalhos-paginas-tematicas|cabecalho-com-ilustracao)$/;
const ANCORAS_DO_SITE = /^(cabecalhos-site|site-cabecalho|molduras-cabecalho|header(-.*)?|cabecalho-sem-itens)$/;
const ANCORAS_DA_AREA_LOGADA = /^(cabecalhos-area-logada|menu-painel|barra-superior|menu-da-conta|casca-do-painel|pagina-opcao-a|cabecalho-.*)$/;

export function parteDaAncora(ancora?: string | null): ParteDosCabecalhos | null {
  if (!ancora) return null;
  if (ANCORAS_DAS_PAGINAS_TEMATICAS.test(ancora)) return "paginas-tematicas";
  if (ANCORAS_DO_SITE.test(ancora)) return "site";
  if (ANCORAS_DA_AREA_LOGADA.test(ancora)) return "area-logada";
  return null;
}

/** Âncoras que mudaram de página para Cabeçalhos e menus: os links antigos continuam levando ao ponto certo. */
export function ancoraDeCabecalhosEMenus(ancora?: string | null) {
  return parteDaAncora(ancora) !== null;
}

/**
 * Abertura de cada parte, logo abaixo das abas: só a frase sobre quando usar (o nome já está na aba), com a âncora da
 * parte. O titulo não aparece na tela (a aba já mostra o nome); é o nome da âncora no catálogo e na busca do site.
 */
function AberturaDaParte({ id, quando }: { id: string; titulo: string; quando: string }) {
  return (
    <p id={id} className="mb-12 max-w-[65ch] scroll-mt-32 text-body leading-relaxed text-muted-foreground">
      {quando}
    </p>
  );
}

export function PaginaCabecalhosEMenus({
  ancora, site, areaLogada, paginasTematicas,
}: { ancora?: string | null; site: React.ReactNode; areaLogada: React.ReactNode; paginasTematicas?: React.ReactNode }) {
  const { t } = useI18n();
  const temTematicas = paginasTematicas != null;
  const parteValida = (p: ParteDosCabecalhos | null) => (p === "paginas-tematicas" && !temTematicas ? null : p);
  const [parte, setParte] = useState<ParteDosCabecalhos>(() => parteValida(parteDaAncora(ancora)) ?? "site");
  useEffect(() => {
    const p = parteValida(parteDaAncora(ancora));
    if (p) setParte(p);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ancora]);
  const abas = [
    { valor: "site", rotulo: t("Sites and landing pages", "Sites e landing pages") },
    { valor: "area-logada", rotulo: t("Admin panel", "Painel administrativo") },
    ...(temTematicas ? [{ valor: "paginas-tematicas", rotulo: t("Themed pages", "Páginas temáticas") }] : []),
  ];
  return (
    <div id="cabecalhos-e-menus" className="scroll-mt-32 pb-16">
      <div className="space-y-6">
        <SectionHeader
          title={t("Headers & menus", "Cabeçalhos e menus")}
          description={t(
            "The types of header and menu, each in the place where it is used. Choose the type below.",
            "Os tipos de cabeçalho e de menu, cada um no lugar em que é usado. Escolha o tipo abaixo.",
          )}
        />
        <AbasDaPagina idBase="cabecalhos" rotulo={t("Types of header and menu", "Tipos de cabeçalho e menu")} abas={abas} valor={parte} onChange={(v) => setParte(v as ParteDosCabecalhos)} />
      </div>
      <div id="cabecalhos-painel" role="tabpanel" aria-labelledby={`cabecalhos-aba-${parte}`} className="mt-6 outline-none">
        {parte === "site" ? (
          <>
            <AberturaDaParte
              id="cabecalhos-site"
              titulo={t("Sites and landing pages", "Sites e landing pages")}
              quando={t(
                "For the public pages, before login: the site header and the phone menu.",
                "Para as páginas públicas, antes do login: o cabeçalho do site e o menu do celular.",
              )}
            />
            <div className="space-y-16">{site}</div>
          </>
        ) : parte === "area-logada" ? (
          <>
            <AberturaDaParte
              id="cabecalhos-area-logada"
              titulo={t("Admin panel", "Painel administrativo")}
              quando={t(
                "For the screens of the panels, after login: the top bar, the side menu, the account menu and the header of each page.",
                "Para as telas dos painéis, depois do login: a barra superior, o menu lateral, o menu da conta e o cabeçalho de cada página.",
              )}
            />
            <div className="space-y-16">{areaLogada}</div>
          </>
        ) : (
          <>
            <AberturaDaParte
              id={ID_DAS_PAGINAS_TEMATICAS}
              titulo={t("Themed pages", "Páginas temáticas")}
              quando={t(
                "For pages of the panel that need to welcome and explain before the numbers (recognition, programme, achievement): the header with illustration.",
                "Para as páginas do painel que precisam acolher e explicar antes dos números (reconhecimento, programa, conquista): o cabeçalho com ilustração.",
              )}
            />
            <div className="space-y-16">{paginasTematicas}</div>
          </>
        )}
      </div>
    </div>
  );
}
