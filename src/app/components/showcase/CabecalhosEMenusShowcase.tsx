import React from "react";
import { PaginaCabecalhosEMenus } from "./shared/CabecalhosEMenus";
import { SecaoCabecalhoDoSite } from "./SiteShowcase";
import { HeaderShowcase } from "./HeaderShowcase";
import { SecaoCabecalhoSemItens } from "./shared/PecasDoProdutoDocs";
import { SecaoMenuDeAncoras } from "./NavegacaoLandingShowcase";
import { SecaoMenuEBarraDoPainel, SecaoPaginaComAbasECards } from "./OverlaysShowcase";
import { MenuDaContaDocs } from "./shared/MenuDaContaDocs";
import { SecaoCabecalhoDaPagina } from "./shared/CabecalhoDaPaginaDocs";
import { VejaEm } from "./shared/VejaEm";

/**
 * Página Componentes › Cabeçalhos e menus. Site (landing pages): cabeçalho do site e menu do celular, os modelos e a
 * rolagem, o cabeçalho sem itens e o menu de âncoras. Área logada (painéis): barra superior, menu lateral, menu da
 * conta, cabeçalho da página e a página com abas e cards.
 */
export function CabecalhosEMenusShowcase({ ancora }: { ancora?: string | null }) {
  return (
    <PaginaCabecalhosEMenus
      ancora={ancora}
      site={
        <>
          <SecaoCabecalhoDoSite />
          <HeaderShowcase />
          <SecaoCabecalhoSemItens />
          <SecaoMenuDeAncoras />
        </>
      }
      areaLogada={
        <>
          <SecaoMenuEBarraDoPainel />
          <MenuDaContaDocs />
          <SecaoCabecalhoDaPagina marca="fl" />
          <SecaoPaginaComAbasECards />
          <VejaEm
            secao="produto"
            ancora="produto-abertura-desempenho"
            titulo="Cabeçalho com ilustração"
            texto="A abertura de uma página que precisa acolher e explicar antes dos números (reconhecimento, programa, conquista) fica em Padrões do produto › Abertura de página de desempenho."
            rotuloBotao="Ver Abertura de página de desempenho"
          />
        </>
      }
    />
  );
}
