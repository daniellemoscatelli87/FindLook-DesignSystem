import * as React from "react";
import { cn } from "./utils";
import { Trilha, type ItemDaTrilha } from "./breadcrumb";

/**
 * Cabeçalho com ilustração: a abertura de uma página do painel que precisa acolher e explicar antes dos números
 * (reconhecimento, programa, conquista). Título grande, uma frase de apoio em destaque, uma descrição curta e, à direita,
 * uma ilustração sobre um degradê suave da marca. Celular (cabeçalho abaixo de 576 px): ilustração centralizada acima do
 * texto, 20% menor. Tablet (576 a 767 px): ilustração à direita, como no computador, e título menor, tudo na mesma linha.
 * As abas da página (opcional) ficam logo abaixo, como no CabecalhoDaPagina.
 * Trilha (trilha): a mesma do CabecalhoDaPagina, acima do título. Aparece sempre numa tela administrativa: no computador
 * (a partir de 1280 px), o caminho até a página, com no máximo 3 níveis; abaixo disso, vira "voltar" (seta para a
 * página de cima e o nome da página atual). O último nível tem sempre o nome da página: com o título em texto, o
 * componente usa o próprio título no último item (e, sem a prop trilha, mostra só ele, para a trilha nunca faltar); com o
 * título em elemento (uma marca, por exemplo), passe o último item com o nome da página.
 * modoDaTrilha: "auto" (padrão) segue a tela; "trilha" ou "voltar" fixam um dos desenhos (demonstrações).
 * fundo "nenhum": sem degradê, sobre o fundo padrão da página.
 * fundo "pagina": o degradê rosa se espalha pela largura toda da área de conteúdo e desce por trás dos primeiros cards,
 * como uma abertura de página. Precisa de um contêiner com `isolate` (contexto de empilhamento) e `overflow-x: hidden`
 * na área de rolagem, para o degradê ficar atrás dos cards e não criar rolagem lateral.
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
  const Titulo = `h${nivel}` as "h1" | "h2";
  // Trilha sempre à vista e o último nível com o nome do título (quando o título é texto).
  const nomeDaPagina = typeof titulo === "string" ? titulo.replace(/\*\*/g, "") : undefined;
  const itensDaTrilha: ItemDaTrilha[] | undefined = trilha?.length
    ? nomeDaPagina ? [...trilha.slice(0, -1), { ...trilha[trilha.length - 1]!, rotulo: nomeDaPagina }] : trilha
    : nomeDaPagina ? [{ rotulo: nomeDaPagina }] : undefined;
  return (
    <div data-slot="cabecalho-com-ilustracao" data-fundo={fundo} className={cn("@container relative space-y-4", className)}>
      {fundo === "pagina" && (
        <span
          aria-hidden
          data-slot="degrade-da-pagina"
          className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-[calc(100%+14rem)] w-[100vw] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(42% 70% at 78% 28%, var(--pink-100) 0%, color-mix(in srgb, var(--pink-100) 45%, transparent) 45%, transparent 75%), linear-gradient(180deg, color-mix(in srgb, var(--pink-50) 92%, transparent) 0%, color-mix(in srgb, var(--pink-50) 55%, transparent) 55%, transparent 100%)",
          }}
        />
      )}
      {itensDaTrilha?.length ? (
        // 24 px até o título, como no CabecalhoDaPagina (8 px aqui + os 16 px do espaço entre as partes).
        <Trilha itens={itensDaTrilha} modo={modoDaTrilha} componenteDeLink={componenteDeLink} rotulo={textos?.trilha} textos={{ voltarPara: textos?.voltarPara, niveisAnteriores: textos?.niveisAnteriores }} className="relative pb-2" />
      ) : null}
      <header className={cn("relative rounded-xl px-1 py-2 @3xl:py-3", fundo === "suave" && "isolate overflow-hidden")}>
        {/* Degradê suave da marca, à direita, atrás da ilustração */}
        {fundo === "suave" && <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full bg-[radial-gradient(ellipse_at_82%_40%,var(--pink-100)_0%,var(--primary-muted)_32%,transparent_68%)] @3xl:w-3/4" />}
        <div className="flex flex-col-reverse gap-4 @xl:flex-row @xl:items-center @xl:justify-between @xl:gap-6 @3xl:gap-8">
          <div className="min-w-0 max-w-2xl">
            <Titulo className="font-[family-name:var(--font-display)] text-[2rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-foreground @3xl:text-[2.75rem]">{titulo}</Titulo>
            {subtitulo && <p className="m-0 mt-2 text-[1.0625rem] leading-snug text-foreground @3xl:text-[1.25rem] [&_strong]:font-bold">{subtitulo}</p>}
            {descricao && <p className="m-0 mt-2 max-w-[60ch] text-[0.9375rem] leading-relaxed text-muted-foreground">{descricao}</p>}
          </div>
          {ilustracao && (
            // Celular: centralizada e 20% menor (o tamanho dela, ou a largura disponível, vezes 0,8). Tablet: à direita, até
            // 40% da largura, ao lado do texto. Computador: à direita, no tamanho dela.
            <div data-slot="lugar-da-ilustracao" className="flex justify-center @xl:max-w-[40%] @xl:shrink-0 @3xl:max-w-none">
              <div className="flex max-w-[80%] justify-center [zoom:0.8] [&>*]:max-w-full [&_img]:max-w-full [&_svg]:h-auto [&_svg]:max-w-full @xl:max-w-full @xl:[zoom:1]">{ilustracao}</div>
            </div>
          )}
        </div>
      </header>
      {abas}
    </div>
  );
}
