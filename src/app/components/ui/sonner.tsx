"use client";

import * as React from "react";
import { CheckCircle2, AlertCircle, Info, Loader2, XCircle, X } from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

import { cn } from "./utils";
import { baseDoIconeDoAlerta } from "./alert";
import { variaveisDoAlerta } from "./alerta-com-acao";

/** Tema atual: segue a classe .dark do documento (sem depender de next-themes). */
function useTemaDoDocumento(): "light" | "dark" {
  const ler = () => (typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light");
  const [tema, setTema] = React.useState<"light" | "dark">(ler);
  React.useEffect(() => {
    const obs = new MutationObserver(() => setTema(ler()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return tema;
}

/** Celular (abaixo de 640 px): o aviso fica no rodapé, perto do polegar; do tablet em diante, no topo. */
function useCelular() {
  const consulta = "(max-width: 639px)";
  const ler = () => typeof window !== "undefined" && window.matchMedia(consulta).matches;
  const [celular, setCelular] = React.useState(ler);
  React.useEffect(() => {
    const mq = window.matchMedia(consulta);
    const mudou = () => setCelular(mq.matches);
    mudou();
    mq.addEventListener("change", mudou);
    return () => mq.removeEventListener("change", mudou);
  }, []);
  return celular;
}

/**
 * Aviso temporário (toast)
 *
 * Conta o resultado de uma ação e some sozinho. Monte <Toaster /> uma vez na raiz do app e chame toast.success(),
 * toast.error(), toast.warning(), toast.info() ou toast.loading() de "sonner" (prefira sempre um tipo: o tipo dá a cor
 * e o ícone).
 *  - Lugar: no computador e no tablet, no topo da tela, centralizado, por cima do cabeçalho, entrando de cima para
 *    baixo; no celular, no rodapé, na largura da tela (com 16 px de margem), entrando de baixo para cima.
 *  - Cor: a mesma linguagem do alerta, com o mesmo sentido: sucesso verde, erro vermelho, aviso âmbar, informação azul
 *    (fundo com a tinta do tom, borda no tom, ícone na base do tom e título na cor de texto do tom). O carregando usa o
 *    tom de informação.
 *  - Partes: ícone na base de 40 px, título em 14 px negrito, descrição opcional em cinza, Fechar ("x") no canto.
 *  - Tempo: uma linha fina no pé, na cor do tom, vai encolhendo até o aviso sumir; para enquanto o mouse está em cima.
 *    Sem a linha no carregando (não tem prazo) e com "menos movimento".
 *  - Movimento: entra e sai deslizando, com os tempos do DS; com "menos movimento", só aparece e some.
 * Tudo vem dos tokens do alerta (--success, --error, --warning, --info e as cores de texto), --popover, --shadow-lg e
 * os tokens de movimento. O arquivo é o mesmo nos dois design systems.
 */
const tom = (t: "sucesso" | "erro" | "aviso" | "info") => variaveisDoAlerta({ tom: t });

const Toaster = ({ duration = 5000, ...props }: ToasterProps) => {
  const tema = useTemaDoDocumento();
  const celular = useCelular();

  return (
    <Sonner
      theme={tema}
      className="toaster group/toaster"
      position={celular ? "bottom-center" : "top-center"}
      offset={{ top: 16 }}
      mobileOffset={{ bottom: 16, left: 16, right: 16 }}
      duration={duration}
      closeButton
      icons={{
        success: <CheckCircle2 aria-hidden />,
        error: <XCircle aria-hidden />,
        warning: <AlertCircle aria-hidden />,
        info: <Info aria-hidden />,
        loading: <Loader2 aria-hidden className="animate-spin motion-reduce:animate-none" />,
        close: <X aria-hidden />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: cn(
            "[--alerta-tinta:color-mix(in_oklab,var(--alerta-cor)_var(--alerta-fundo),transparent)]",
            "relative flex w-full items-center gap-3 overflow-hidden rounded-xl border border-[color:color-mix(in_oklab,var(--alerta-cor)_28%,transparent)] bg-popover bg-[image:linear-gradient(var(--alerta-tinta),var(--alerta-tinta))] py-3 pr-12 pl-3 text-left font-sans text-body-sm leading-5 shadow-[var(--shadow-lg)]",
            // Linha do tempo: encolhe da direita para a esquerda no tempo do aviso e para com o mouse em cima.
            "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:bg-[color:var(--alerta-cor)] after:opacity-70 after:content-['']",
            "after:animate-[ds-progresso_var(--aviso-duracao)_linear_reverse_both] group-hover/toaster:after:[animation-play-state:paused] motion-reduce:after:hidden",
          ),
          icon: cn(baseDoIconeDoAlerta, "!m-0 !size-10 [&>svg]:!size-5"),
          content: "flex min-w-0 flex-1 flex-col gap-1",
          title: "font-bold text-[color:var(--alerta-texto)]",
          description: "text-muted-foreground",
          closeButton:
            "!absolute !top-1/2 !right-2 !left-auto !flex !size-8 !-translate-y-1/2 !transform-none items-center justify-center rounded-full !border-0 !bg-transparent text-[color:var(--alerta-texto)] transition-colors duration-[var(--duration-fast)] hover:!bg-[color:color-mix(in_oklab,var(--alerta-cor)_12%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none toque:!size-11 toque:!right-0.5 [&>svg]:size-4",
          actionButton:
            "!ml-auto shrink-0 rounded-full bg-[color:color-mix(in_srgb,var(--alerta-cor)_var(--alerta-base),var(--card))] px-3 py-1 text-body-sm font-semibold text-[color:color-mix(in_srgb,var(--alerta-texto)_70%,var(--foreground))]",
          success: tom("sucesso"),
          error: tom("erro"),
          warning: tom("aviso"),
          info: tom("info"),
          loading: cn(tom("info"), "after:hidden"),
          // Sem tipo: tom de informação, só nesse caso (uma classe "default" somaria com a do tipo e misturaria as cores).
          default:
            "data-[type=default]:[--alerta-cor:var(--info)] data-[type=default]:[--alerta-texto:var(--info-text)] data-[type=default]:[--alerta-icone:var(--info)] data-[type=default]:[--alerta-fundo:7%] data-[type=default]:[--alerta-base:18%]",
        },
      }}
      style={
        {
          "--width": "26rem",
          "--aviso-duracao": `${duration}ms`,
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
