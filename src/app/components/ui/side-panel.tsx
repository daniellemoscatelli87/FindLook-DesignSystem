"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";

import { Sobreposicao, SobreposicaoFechar, SobreposicaoConteudo, SobreposicaoCabecalho, SobreposicaoCorpo, SobreposicaoAcoes, SobreposicaoRodape } from "./sobreposicao";

/**
 * SidePanel (painel lateral / gaveta): o modelo "lateral" da Sobreposição (ui/sobreposicao.tsx), com nomes próprios.
 *
 * Padrão de um formulário de contato, generalizado:
 * - abre pela direita; largura total no celular, 500 px no tablet e 540 px no desktop;
 * - fundo escurecido com desfoque; cantos arredondados à esquerda a partir do tablet;
 * - três zonas: cabeçalho fixo, corpo rolável e barra de ação fixa (mais a nota "Ambiente seguro." opcional,
 *   desligada por padrão: `ambienteSeguro` na barra de ação, só com dados pessoais ou pagamento);
 * - cabeçalho e barra de ação limpos sem rolagem; quando o conteúdo passa por baixo, ganham uma faixa clara que se
 *   dissolve em degradê no conteúdo, sem linha divisória (classes .ds-painel-lateral__… do theme.css);
 * - sem etiqueta (pré-título) no cabeçalho: título e descrição;
 * - fecha por Esc, clique fora ou botão; prende o foco, trava a rolagem da página e devolve
 *   o foco ao elemento que abriu (tudo pelo Radix Dialog); com confirmarAoFechar, pergunta antes de fechar;
 * - o cabeçalho encolhe ao rolar (compactOnScroll, ligado por padrão): some a descrição e o título fica menor.
 */

type SidePanelProps = React.ComponentProps<typeof Sobreposicao>;

/** Raiz. Aceita também confirmarAoFechar e bloquearFechamento (da Sobreposição). */
function SidePanel(props: SidePanelProps) {
  return <Sobreposicao {...props} />;
}

function SidePanelTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="side-panel-trigger" {...props} />;
}

/** Fecha o painel (respeita a confirmação e o bloqueio da raiz). */
function SidePanelClose(props: React.ComponentProps<typeof SobreposicaoFechar>) {
  return <SobreposicaoFechar data-slot="side-panel-close" {...props} />;
}

type SidePanelContentProps = Omit<React.ComponentProps<typeof SobreposicaoConteudo>, "modelo" | "lado" | "larguraDoLateral" | "rotuloFechar"> & {
  /** Largura a partir do tablet. No celular é sempre a tela inteira. */
  width?: "md" | "lg";
  /** Texto do botão fechar para leitores de tela. */
  closeLabel?: string;
  /** Lado de onde o painel entra. */
  side?: "right" | "left";
};

/** Contêiner do painel: o modelo "lateral" da Sobreposição, com as zonas em `children`. */
function SidePanelContent({ width = "md", side = "right", closeLabel = "Fechar", ...props }: SidePanelContentProps) {
  return (
    <SobreposicaoConteudo
      data-slot="side-panel-content"
      modelo="lateral"
      lado={side === "right" ? "direita" : "esquerda"}
      larguraDoLateral={width}
      rotuloFechar={closeLabel}
      {...props}
    />
  );
}

/**
 * Cabeçalho fixo: título (20 px no celular, 32 px a partir de 640 px), texto de apoio e um conteúdo extra opcional em
 * `children` (por exemplo, o progresso de um cadastro). Encolhe quando a pessoa rola o corpo (`compactOnScroll`,
 * ligado por padrão): some o texto de apoio e o título fica menor. `eyebrow` é obsoleto (janelas não têm etiqueta).
 */
function SidePanelHeader({
  eyebrow,
  title,
  description,
  compactOnScroll,
  children,
  className,
}: {
  /** @deprecated Janelas e painéis não têm etiqueta (pré-título). */
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  compactOnScroll?: boolean;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <SobreposicaoCabecalho data-slot="side-panel-header" etiqueta={eyebrow} titulo={title} descricao={description} compactarAoRolar={compactOnScroll} className={className}>
      {children}
    </SobreposicaoCabecalho>
  );
}

/** Corpo rolável. Com a barra de ação depois dele, ganha respiro embaixo para o último campo sair de baixo do degradê. */
const SidePanelBody = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(function SidePanelBody(props, ref) {
  return <SobreposicaoCorpo ref={ref} data-slot="side-panel-body" {...props} />;
});

/**
 * Barra de ação fixa na base, a mesma das ações da Sobreposição: juntas e alinhadas à direita, a principal na ponta;
 * no celular, lado a lado, dividindo a largura. A faixa (do transparente à cor cheia, com o conteúdo rolando por baixo do
 * degradê) só aparece enquanto ainda há conteúdo abaixo. Só os botões recebem o clique. `ambienteSeguro` (desligada por
 * padrão) põe a nota "Ambiente seguro." embaixo: só em painéis que pedem dados pessoais ou pagamento.
 */
function SidePanelActions(props: React.ComponentProps<typeof SobreposicaoAcoes>) {
  return <SobreposicaoAcoes data-slot="side-panel-actions" {...props} />;
}

/**
 * Nota discreta abaixo da barra de ação, centralizada, na mesma faixa da barra (sem linha entre as duas) e sem nome de
 * marca ao lado (classe .ds-painel-lateral__rodape do theme.css). Para a nota de segurança, prefira `ambienteSeguro`
 * na barra de ação.
 */
function SidePanelFooter(props: React.ComponentProps<"div">) {
  return <SobreposicaoRodape data-slot="side-panel-footer" {...props} />;
}

export {
  SidePanel,
  SidePanelTrigger,
  SidePanelClose,
  SidePanelContent,
  SidePanelHeader,
  SidePanelBody,
  SidePanelActions,
  SidePanelFooter,
};
