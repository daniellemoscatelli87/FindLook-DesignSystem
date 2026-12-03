import React from "react";
import { PaginaCabecalhosEMenus } from "./shared/CabecalhosEMenus";
import { SecaoCabecalhoDoSite } from "./SiteShowcase";
import { HeaderShowcase } from "./HeaderShowcase";
import { SecaoCabecalhoSemItens } from "./shared/PecasDoProdutoDocs";
import { SecaoMenuEBarraDoPainel, SecaoPaginaComAbasECards } from "./OverlaysShowcase";
import { MenuDaContaDocs } from "./shared/MenuDaContaDocs";
import { SecaoCabecalhoDaPagina } from "./shared/CabecalhoDaPaginaDocs";
import { SecaoCabecalhoComIlustracao } from "./AberturaDeDesempenho";

/**
 * Página Componentes › Cabeçalhos e menus › Tipos. Sites e landing pages: cabeçalho do site e menu do celular, os
 * modelos e a rolagem e o cabeçalho sem itens. Painel administrativo: barra superior, menu lateral, menu da conta,
 * cabeçalho da página e a página com abas e cards. Páginas temáticas: o cabeçalho com ilustração.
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
        </>
      }
      areaLogada={
        <>
          <SecaoMenuEBarraDoPainel />
          <MenuDaContaDocs />
          <SecaoCabecalhoDaPagina marca="fl" />
          <SecaoPaginaComAbasECards />
        </>
      }
      paginasTematicas={<SecaoCabecalhoComIlustracao />}
    />
  );
}
