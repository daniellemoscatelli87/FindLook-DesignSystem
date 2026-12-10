import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AlertCircle, CheckCircle2, Info, XCircle, X } from "lucide-react";

import { cn } from "./utils";

/**
 * Alerta (padrão de todos os alertas)
 *
 * Mesma aparência do Alerta com ação (ui/alerta-com-acao): cantos de 16 px, respiro de 20 × 22 px, borda na cor do
 * estado a 22%, fundo do card com a cor do estado a 7% (9% no aviso), o svg filho vira o ícone com base
 * (caixa de 44 px, cantos --radius-md, base na cor do estado a 18% ou 30% no aviso, ícone de 20 px na cor de ícone
 * do estado), título de 15 px em negrito e o resto em 14 px. A base do ícone mistura a cor do estado com o card em sRGB
 * (como a tinta do fundo): misturada em oklab, o rosa do FindLook puxava para o vermelho e parecia de outra paleta. A API não muda: <Alert> com um svg, <AlertTitle> e
 * <AlertDescription>. Para pedir uma ação de quem lê, use o AlertaComAcao.
 * role: "alert" para aviso, erro e destructive; "status" para os demais (dá para trocar pela prop role).
 *
 * Cor do texto: a do tom do alerta, no título e na descrição: erro --error-text, aviso --warning-text, informação
 * --info-text e sucesso --success-text (4,5:1 ou mais no fundo de cada alerta, nos temas claro e escuro). O alerta
 * neutro continua com --foreground no título e --muted-foreground na descrição. Peso: o título em negrito (o peso
 * dos títulos do DS), para se separar bem da descrição, que fica em peso regular; um <strong> dentro da descrição
 * também em negrito. Igual em todos os alertas e no AlertaComAcao.
 * Mensagem (o padrão de todo alerta): um TÍTULO curto, em negrito, que diz o que aconteceu (AlertTitle), e uma
 * DESCRIÇÃO em peso regular, que diz o que a pessoa pode fazer (AlertDescription). Exemplo: "Sem conexão com o
 * servidor" + "Confira sua internet e tente novamente." Uma frase só, em negrito ou em peso regular, não é o padrão.
 * Exceções (a API continua aceitando as duas):
 *  - só o título: quando não há nada a fazer e uma descrição inventaria conteúdo ("Alterações salvas"). O título
 *    ocupa as duas linhas da grade e fica centralizado na altura do ícone;
 *  - só a descrição: para uma nota de apoio que não conta um acontecimento (por exemplo, o destaque da lateral do
 *    cadastro). A frase fica em peso regular, na cor da mensagem principal, centralizada na altura do ícone, com
 *    quebra de linha equilibrada (text-pretty).
 * Texto de apoio do alerta neutro: --muted-foreground.
 *
 * Fechar ("x"): sem "x" por padrão. Com `onFechar`, o alerta mostra o "x" no canto superior direito (botão de 32 px,
 * com o nome `rotuloFechar`, padrão "Fechar"); quem usa o alerta esconde o alerta no onFechar. Use o "x" só quando
 * fechar não esconde nada que a pessoa ainda precisa resolver: um aviso sobre um problema que continua (uma etapa que
 * precisa de atenção, um dado em análise) fica sem "x" e some sozinho quando o problema é resolvido.
 *
 * Tamanho (`tamanho`): "padrao" (o de sempre) ou "compacto", para alertas dentro de outra peça (um card, uma etapa,
 * uma lista), onde o padrão pesaria demais: respiro de 12 × 16 px, título e descrição de 14 px com linhas de 20 px,
 * a descrição em --muted-foreground e, com ícone, a base de 36 px com o ícone de 20 px. Mesmos cantos, mesma borda,
 * mesmo fundo e mesma cor de título do padrão. A mensagem segue a mesma regra (título curto e descrição).
 */
const alertVariants = cva(
  [
    "[--alerta-tinta:color-mix(in_oklab,var(--alerta-cor)_var(--alerta-fundo),transparent)]",
    "[--alerta-texto-apoio:color-mix(in_oklab,var(--muted-foreground)_85%,var(--foreground))]",
    "relative w-full rounded-lg border border-[color:color-mix(in_oklab,var(--alerta-cor)_22%,transparent)] bg-card bg-[image:linear-gradient(var(--alerta-tinta),var(--alerta-tinta))] px-6 py-5 text-left text-body-sm leading-5 text-foreground",
    "grid grid-cols-[0_1fr] items-start has-[>svg]:grid-cols-[2.75rem_1fr] has-[>svg]:gap-x-4",
    "[&>svg]:row-span-2 [&>svg]:box-border [&>svg]:size-11 [&>svg]:shrink-0 [&>svg]:rounded-md [&>svg]:p-3 [&>svg]:bg-[color:color-mix(in_srgb,var(--alerta-cor)_var(--alerta-base),var(--card))] [&>svg]:text-[color:var(--alerta-icone)]",
  ],
  {
    variants: {
      variant: {
        // Neutro: borda e fundo do card, base cinza com ícone cinza (padrão da base do ícone neutra)
        default:
          "border-border bg-none text-card-foreground [--alerta-texto-apoio:var(--muted-foreground)] [&>svg]:bg-muted [&>svg]:text-muted-foreground",
        destructive:
          "[--alerta-cor:var(--error)] [--alerta-icone:var(--error-text)] [--alerta-texto-principal:var(--error-text)] [--alerta-texto-apoio:var(--error-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
        success: "[--alerta-cor:var(--success)] [--alerta-icone:var(--success)] [--alerta-texto-principal:var(--success-text)] [--alerta-texto-apoio:var(--success-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
        info: "[--alerta-cor:var(--info)] [--alerta-icone:var(--info)] [--alerta-texto-principal:var(--info-text)] [--alerta-texto-apoio:var(--info-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
        warning: "[--alerta-cor:var(--warning)] [--alerta-icone:var(--warning-text)] [--alerta-texto-principal:var(--warning-text)] [--alerta-texto-apoio:var(--warning-text)] [--alerta-fundo:9%] [--alerta-base:30%]",
        error: "[--alerta-cor:var(--error)] [--alerta-icone:var(--error-text)] [--alerta-texto-principal:var(--error-text)] [--alerta-texto-apoio:var(--error-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
      },
      tamanho: {
        padrao: "",
        compacto:
          "px-4 py-3 has-[>svg]:grid-cols-[2.25rem_1fr] has-[>svg]:gap-x-3 [&>svg]:size-9 [&>svg]:p-2 [&>[data-slot=alert-title]]:pt-0 [&>[data-slot=alert-title]]:text-body-sm [&>[data-slot=alert-title]]:leading-5 [&>[data-slot=alert-description]]:leading-5 [&>[data-slot=alert-description]]:text-muted-foreground [&:has(>[data-slot=alert-description])>svg~[data-slot=alert-title]]:pt-2",
      },
    },
    defaultVariants: {
      variant: "default",
      tamanho: "padrao",
    },
  },
);

/**
 * tom (mesma API do DS Dani Moscatelli): neutro, info, sucesso, aviso e erro, ligados à variante e ao ícone de
 * cada estado, que o Alert põe sozinho como primeiro filho. Com tom, não ponha outro svg; `icone` troca o ícone
 * (ou `icone={false}` tira). Sem tom, continua como antes: variant + o svg filho.
 */
type TomDoAlerta = "neutro" | "info" | "sucesso" | "aviso" | "erro";
const VARIANTE_DO_TOM = { neutro: "default", info: "info", sucesso: "success", aviso: "warning", erro: "error" } as const;
// Ícones de estado (iguais nos dois DS e no AlertaComAcao, EstadoFinal e Conversa): aviso = AlertCircle
// ("!" no círculo, atenção), erro = XCircle ("X" no círculo, algo falhou). O triângulo não é usado para estado.
const ICONE_DO_TOM = { neutro: Info, info: Info, sucesso: CheckCircle2, aviso: AlertCircle, erro: XCircle } as const;

function Alert({
  className,
  variant,
  tamanho,
  tom,
  icone,
  onFechar,
  rotuloFechar = "Fechar",
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants> & { tom?: TomDoAlerta; icone?: React.ReactNode | false; onFechar?: () => void; rotuloFechar?: string }) {
  const v = tom ? VARIANTE_DO_TOM[tom] : variant;
  const urgente = v === "warning" || v === "error" || v === "destructive";
  const Icone = tom ? ICONE_DO_TOM[tom] : null;
  return (
    <div
      data-slot="alert"
      data-variant={v ?? "default"}
      data-tom={tom}
      role={urgente ? "alert" : "status"}
      className={cn(alertVariants({ variant: v, tamanho }), onFechar && (tamanho === "compacto" ? "pr-12" : "pr-[52px]"), className)}
      {...props}
    >
      {tom && icone !== false && (icone ?? (Icone && <Icone aria-hidden />))}
      {children}
      {onFechar && (
        <button
          type="button"
          aria-label={rotuloFechar}
          onClick={onFechar}
          className={cn(
            "absolute flex size-8 items-center justify-center rounded-sm text-muted-foreground transition-colors duration-[var(--duration-fast)] hover:bg-[color:color-mix(in_oklab,var(--alerta-cor,var(--foreground))_10%,transparent)] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none [&>svg]:size-4",
            tamanho === "compacto" ? "right-2 top-2" : "right-3 top-3",
          )}
        >
          <X aria-hidden />
        </button>
      )}
    </div>
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 pt-1 text-body font-bold leading-[1.35] text-[color:var(--alerta-texto-principal,var(--foreground))]",
        // Só o título (exceção: nada a fazer): ocupa as duas linhas da grade e fica centralizado na altura do ícone.
        "[[data-slot=alert]:not(:has(>[data-slot=alert-description]))>&]:row-span-2 [[data-slot=alert]:not(:has(>[data-slot=alert-description]))>&]:self-center [[data-slot=alert]:not(:has(>[data-slot=alert-description]))>&]:pt-0 [[data-slot=alert]:not(:has(>[data-slot=alert-description]))>&]:text-pretty",
        className,
      )}
      {...props}
    />
  );
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 mt-1 grid justify-items-start gap-1 text-body-sm leading-[1.6] text-[color:var(--alerta-texto-apoio,var(--muted-foreground))] [&_p]:leading-[1.6] [&_strong]:font-bold [&_strong]:text-current",
        // Sem AlertTitle (exceção: nota de apoio): a descrição é a mensagem principal (cor do texto principal, centralizada na altura do ícone).
        "[[data-slot=alert]:not(:has(>[data-slot=alert-title]))>&]:row-span-2 [[data-slot=alert]:not(:has(>[data-slot=alert-title]))>&]:mt-0 [[data-slot=alert]:not(:has(>[data-slot=alert-title]))>&]:self-center [[data-slot=alert]:not(:has(>[data-slot=alert-title]))>&]:text-[color:var(--alerta-texto-principal,var(--foreground))] [[data-slot=alert]:not(:has(>[data-slot=alert-title]))>&]:text-pretty",
        className,
      )}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription };
export type { TomDoAlerta };
