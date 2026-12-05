/*
 * Para onde foram as seções de cabeçalho, menu e hero (o mesmo arquivo nos dois design systems). As páginas Header
 * global, Menu lateral, Cabeçalho interno e Hero substituem a antiga Cabeçalhos e menus; um link antigo (página +
 * âncora) continua levando ao lugar certo.
 */
export type PaginaDaNavegacao = "header-global" | "menu-lateral" | "cabecalho-interno" | "hero";

const HERO = /^(hero(-.*)?|nav-hero-aba|site-hero)$/;
const HEADER_GLOBAL = /^(header(-.*)?|cabecalhos-e-menus|cabecalhos-site|site-cabecalho|molduras-cabecalho|cabecalho-sem-itens|cabecalhos-area-logada|barra-superior|menu-da-conta)$/;
const MENU_LATERAL = /^(menu-lateral(-.*)?|menu-painel|menu-recolhivel|casca-do-painel)$/;
const CABECALHO_INTERNO = /^(cabecalho-interno(-.*)?|cabecalho-.*|itens-painel|pagina-opcao-a|cabecalhos-paginas-tematicas)$/;

/** A página de uma âncora de cabeçalho, menu ou hero (ou null, se a âncora não é dessas). */
export function paginaDaAncoraDeNavegacao(ancora?: string | null): PaginaDaNavegacao | null {
  if (!ancora) return null;
  if (HERO.test(ancora)) return "hero";
  if (HEADER_GLOBAL.test(ancora)) return "header-global";
  if (MENU_LATERAL.test(ancora)) return "menu-lateral";
  if (CABECALHO_INTERNO.test(ancora)) return "cabecalho-interno";
  return null;
}

/** Páginas antigas que deixaram de existir e a página nova de cada uma. */
export const PAGINAS_ANTIGAS: Record<string, PaginaDaNavegacao> = {
  header: "header-global",
  "cabecalhos-e-menus": "header-global",
  "cabecalho-da-pagina": "cabecalho-interno",
};
