import * as React from "react";
import { CabecalhoDaPagina } from "./painel-cabecalho";
import { type ItemDaTrilha } from "./breadcrumb";

/**
 * Cabeçalho com ilustração: nome antigo da variação temática do CabecalhoDaPagina (ui/painel-cabecalho.tsx), mantido
 * para o que já usa este componente. Em telas novas, use o CabecalhoDaPagina com ilustracao, subtitulo e fundo: o
 * mesmo desenho, com trilha, ações e abas iguais aos das outras telas administrativas.
 *
 * modoDaTrilha: "auto" (padrão) segue a tela; "trilha" fixa o desenho do computador e "voltar" o do celular e do tablet.
 * Sem a prop trilha, com o título em texto, a trilha mostra só a página atual; com o título em elemento (uma marca, por
 * exemplo) e sem trilha, não há trilha.
 */
export function CabecalhoComIlustracao({ titulo, subtitulo, descricao, ilustracao, abas, trilha, modoDaTrilha = "auto", componenteDeLink, textos, nivel = 1, fundo = "suave", className }: {
  titulo: React.ReactNode;
  /** Da página mais alta até a atual; o último item é a página atual, com o mesmo nome do título. */
  trilha?: ItemDaTrilha[];
  /** "auto" (padrão): a trilha a partir de 1280 px de tela e "voltar" abaixo disso; "trilha" ou "voltar" fixam um dos dois. */
  modoDaTrilha?: "auto" | "trilha" | "voltar";
  /** Componente de link do roteador do produto (ex.: Link do Next.js), para a trilha. */
  componenteDeLink?: React.ElementType;
  /** Nome da trilha para leitores de tela, começo do nome do "voltar" e nome do "…" dos níveis anteriores. */
  textos?: { trilha?: string; voltarPara?: string; niveisAnteriores?: string };
  /** Frase de apoio; use <strong> para destacar um trecho. */
  subtitulo?: React.ReactNode;
  descricao?: React.ReactNode;
  ilustracao?: React.ReactNode;
  abas?: React.ReactNode;
  nivel?: 1 | 2;
  fundo?: "suave" | "pagina" | "nenhum";
  className?: string;
}) {
  const modo = modoDaTrilha === "trilha" ? "computador" : modoDaTrilha === "voltar" ? "compacto" : "auto";
  // A marca antiga (data-slot) continua, para quem já procura por ela; display: contents não muda o layout.
  return (
    <div data-slot="cabecalho-com-ilustracao" className="contents">
    <CabecalhoDaPagina
      titulo={titulo}
      subtitulo={subtitulo}
      descricao={descricao}
      ilustracao={ilustracao}
      fundo={fundo}
      abas={abas}
      trilha={trilha}
      modo={modo}
      componenteDeLink={componenteDeLink}
      textos={textos}
      nivel={nivel}
      className={className}
    />
    </div>
  );
}
