import React from "react";
import { SecaoCabecalhoDaPagina } from "./shared/CabecalhoDaPaginaDocs";
import { SecaoPaginaComAbasECards } from "./OverlaysShowcase";

/** Página Componentes › Cabeçalho da página: a abertura das telas do painel e a página com abas e cards. */
export function CabecalhoDaPaginaShowcase() {
  return (
    <div className="space-y-20 pb-16">
      <SecaoCabecalhoDaPagina marca="fl" />
      <SecaoPaginaComAbasECards />
    </div>
  );
}
