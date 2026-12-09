import React, { createContext, useContext } from "react";

const display = "font-[family-name:var(--font-display)]";

/**
 * Nível dos títulos de seção: 2 numa página comum; dentro de uma parte das páginas de componente (DocDeComponente),
 * 3, para a ordem dos títulos continuar certa para os leitores de tela.
 */
export const NivelDoTituloDaSecao = createContext<2 | 3>(2);

/** Título de seção das páginas do DS: um estilo só, com a fonte de títulos. */
export function SectionHeader({ title, description }: { title: string; description?: string }) {
  const nivel = useContext(NivelDoTituloDaSecao);
  const Titulo = nivel === 3 ? "h3" : "h2";
  return (
    <div className={nivel === 3 ? "mb-6" : "mb-8"}>
      <Titulo className={`${display} ${nivel === 3 ? "text-h4" : "text-h3"} font-semibold tracking-[-0.02em] text-foreground mb-1`}>{title}</Titulo>
      {description && <p className="max-w-3xl text-body leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}
