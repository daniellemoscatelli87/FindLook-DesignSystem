import * as React from "react";
import { Quote } from "lucide-react";
import { cn } from "./utils";
import { Avaliacao } from "./avaliacao";
import { LuzDoCursor, useLuzDoCursor } from "./luz-do-cursor";

/**
 * CardDeDepoimento (depoimento de cliente, par ou de quem usou a plataforma)
 *
 * O cartão padrão de depoimento nos dois design systems: o ícone de aspas, o
 * depoimento em cima e, depois de um divisor, a pessoa (foto ou iniciais, nome, cargo e, opcional, a origem, como
 * "Recomendação no LinkedIn"). No Dani Moscatelli, os depoimentos da página inicial (`testimonial-card`) e das páginas
 * de apresentação; no FindLook, o feedback de quem usou a plataforma, com o perfil ("Cliente" ou "Loja parceira"), a
 * loja e a nota. Use dentro do Carousel (um por vez no celular, dois no tablet, três no computador) ou numa GradeDeCards.
 *
 * Uma fonte só do desenho: as classes .ds-card-depoimento e suas partes (theme.css, bloco "@ds-css-puro"). Este
 * componente só monta o HTML com elas; as páginas em HTML puro usam as mesmas classes (ver a documentação).
 *
 * - Card do DS só com borda (sem sombra parada). Mesma altura: os cards lado a lado (grade, trilha ou carrossel) têm
 *   sempre a altura do maior depoimento; a pessoa fica presa embaixo, então os divisores ficam na mesma linha. Numa
 *   GradeDeCards, use layout="grade" (a troca automática para lista não vale para depoimentos).
 * - Aspas em cinza (ícone decorativo). Hover: a animação do card com luz (LuzDoCursor, a mesma do CardDeFrente do
 *   "Escopo de atuação"): a luz suave na cor da marca segue o cursor e o card sobe 6 px com a sombra --shadow-xl, sem
 *   contorno aceso (a borda não muda). Só com mouse; no toque, nada; foco pelo teclado num link dentro do card acende
 *   a luz parada; com "menos movimento", o card não sobe e a luz fica parada. Com setas, use o
 *   CarrosselDeDepoimentos, que já deixa o respiro da subida e da sombra.
 * - Cargo em até duas linhas, com reticências no fim da segunda; sem dica com o cargo inteiro. O texto completo fica
 *   no HTML, então leitores de tela leem o cargo inteiro. A pessoa reserva a altura de um nome e de um cargo em duas
 *   linhas cada, para os divisores ficarem alinhados.
 * - Depoimento num <blockquote>; trechos em <strong> ficam no texto principal. Pessoa num <figcaption>.
 * - perfil: "consumidor" (selo "Cliente") ou "lojista" (selo "Loja parceira"), na etiqueta de tema (.ds-etiqueta-tema).
 * - loja: o nome da loja, na linha do cargo. nota: a nota de 1 a 5 que a pessoa deu, na Avaliacao do DS (estrela e
 *   número), no alto à direita.
 * - Não invente depoimentos nem notas: o conteúdo vem do produto, com autorização de quem escreveu.
 * - A linha de apoio (cargo e loja; partes separadas por " · " no cargo também contam) é montada em partes: o "·" fica
 *   preso à parte seguinte, então nunca sobra solto no fim de uma linha.
 *
 * Variante horizontal (`orientacao="horizontal"`): para textos longos numa lista, um card embaixo do outro (relatos de
 * uma pesquisa, respostas abertas, comentários). A pessoa fica numa coluna à esquerda, presa no alto, e o texto à
 * direita, separados por um divisor vertical; o texto corrido ganha a largura e o card fica mais baixo. Quem decide é a
 * largura do próprio card (não a da tela): abaixo de 36rem (576 px) ele volta a ser o card vertical de sempre, com a
 * pessoa embaixo. Nas duas colunas, cada parte da linha de apoio ("Participação #48" e a data, ou o cargo e a loja)
 * fica numa linha própria, sem o separador. Não use lado a lado nem no carrossel (lá, o vertical). Mesmo hover, mesmas partes e mesma ordem para
 * leitores de tela (o depoimento primeiro, depois quem escreveu).
 */

export type PerfilDoDepoimento = "consumidor" | "lojista";

export type CardDeDepoimentoProps = Omit<React.ComponentProps<"figure">, "children"> & {
  nome: string;
  cargo?: string;
  /** URL da foto (quadrada). Sem foto, aparecem as iniciais. */
  foto?: string;
  /** Origem do depoimento ("Recomendação no LinkedIn"). */
  origem?: React.ReactNode;
  /** Quem escreveu: "consumidor" (selo "Cliente") ou "lojista" (selo "Loja parceira"). */
  perfil?: PerfilDoDepoimento;
  /** Nome da loja (para lojistas), na linha do cargo. */
  loja?: string;
  /** Nota de 1 a 5 dada pela pessoa (Avaliacao do DS). */
  nota?: number;
  /**
   * "vertical" (padrão): a pessoa embaixo, para grades e carrossel. "horizontal": a pessoa à esquerda e o texto à
   * direita, para textos longos numa lista; abaixo de 36rem de largura do card, volta ao vertical.
   */
  orientacao?: "vertical" | "horizontal";
  children: React.ReactNode;
};

const SELO_DO_PERFIL: Record<PerfilDoDepoimento, string> = { consumidor: "Cliente", lojista: "Loja parceira" };

const iniciais = (nome: string) => nome.split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]).join("").toUpperCase();

function CardDeDepoimento({ nome, cargo, foto, origem, perfil, loja, nota, orientacao = "vertical", children, className, onPointerMove, ...props }: CardDeDepoimentoProps) {
  // A linha de apoio em partes (cargo, loja e o que vier separado por " · "): o separador fica preso à parte que vem
  // depois, então nunca sobra um "·" solto no fim de uma linha. No card horizontal, cada parte vai para uma linha
  // própria, sem o separador.
  const partes = [cargo, loja].filter((x): x is string => Boolean(x)).flatMap((x) => x.split(" · ")).filter(Boolean);
  const luz = useLuzDoCursor<HTMLElement>(onPointerMove, { contorno: false });
  const horizontal = orientacao === "horizontal";
  const conteudo = (
    <>
      <blockquote className="ds-card-depoimento__texto">
        <span className="ds-card-depoimento__topo">
          <Quote aria-hidden="true" className="ds-card-depoimento__aspas" />
          {typeof nota === "number" && <Avaliacao nota={nota} fonte="dada por quem escreveu" />}
        </span>
        {children}
      </blockquote>
      <figcaption className="ds-card-depoimento__pessoa">
        {foto ? (
          <img src={foto} alt="" loading="lazy" className="ds-card-depoimento__foto" />
        ) : (
          <span aria-hidden="true" className="ds-card-depoimento__iniciais">{iniciais(nome)}</span>
        )}
        <span className="ds-card-depoimento__quem">
          <span className="ds-card-depoimento__nome">{nome}</span>
          {partes.length > 0 && (
            <span className="ds-card-depoimento__cargo">
              {partes.map((p, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span className="ds-card-depoimento__separador"> ·{"\u00A0"}</span>}
                  <span className="ds-card-depoimento__parte">{p}</span>
                </React.Fragment>
              ))}
            </span>
          )}
          {origem && <span className="ds-card-depoimento__origem">{origem}</span>}
          {perfil && (
            <span className="ds-card-depoimento__perfil">
              {/* Quem escreveu é uma categoria, não um estado: etiqueta de tema. */}
              <span className="ds-etiqueta-tema">{SELO_DO_PERFIL[perfil]}</span>
            </span>
          )}
        </span>
      </figcaption>
    </>
  );
  return (
    <figure data-slot="card-de-depoimento" data-orientacao={horizontal ? "horizontal" : undefined} {...props} className={cn("ds-card-depoimento", horizontal && "ds-card-depoimento--horizontal", luz.className, className)} onPointerMove={luz.onPointerMove}>
      <LuzDoCursor />
      {/* Horizontal: o card mede a própria largura (container) e o __corpo vira duas colunas quando cabe. */}
      {horizontal ? <div className="ds-card-depoimento__corpo">{conteudo}</div> : conteudo}
    </figure>
  );
}

export { CardDeDepoimento };
