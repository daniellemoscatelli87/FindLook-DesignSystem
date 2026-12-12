import * as React from "react";

import { cn } from "./utils";

/**
 * Input (campo de digitar). Repassa a ref (forwardRef), como o Button: funciona dentro de um Radix com
 * asChild (PopoverTrigger, FormControl) e com react-hook-form.
 *
 * prefixo / sufixo: um texto fixo antes ou depois do que a pessoa digita ("https://", "R$", "@", "kg").
 * Ele fica dentro da mesma caixa, em --muted-foreground, e não entra no valor do campo (o valor salvo é só o digitado).
 * Leitores de tela leem o prefixo e o sufixo como descrição do campo (aria-describedby). Com prefixo ou sufixo, o
 * className vai para a caixa (a borda, a altura e o fundo); sem eles, para o próprio campo, como sempre. O hover, o foco,
 * o erro (aria-invalid) e o desabilitado aparecem na caixa inteira, com os mesmos estados de todo campo (estadosDoCampo).
 */
type InputProps = React.ComponentProps<"input"> & {
  /** Texto fixo antes do valor ("https://", "R$"). Não entra no valor. */
  prefixo?: React.ReactNode;
  /** Texto fixo depois do valor ("kg", ".com.br"). Não entra no valor. */
  sufixo?: React.ReactNode;
};

/**
 * Estados de todo campo do DS (campo de texto, área de texto, seleção, senha, busca, valor…), um lugar só:
 * - hover: nada muda (o cursor já indica que dá para clicar);
 * - selecionado (em foco): a própria borda passa para --input-borda-foco, sem anel por fora (nada de borda dupla), e o
 *   fundo fica cinza claro (--input-fundo-foco), para o campo em uso se destacar dos outros;
 * - erro (aria-invalid): a própria borda passa para --input-borda-erro e o fundo continua branco; com erro e foco, a
 *   borda fica 1 px mais grossa (sombra interna da mesma cor), para o foco continuar visível.
 * Movimento: --duration-fast; com "menos movimento", sem transição. Outros controles do DS importam estas classes.
 */
const estadosDoCampo = cn(
  "transition-[color,background-color,border-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none",
  "focus-visible:border-input-borda-foco focus-visible:bg-input-fundo-foco",
  "aria-invalid:border-input-borda-erro aria-invalid:focus-visible:border-input-borda-erro aria-invalid:focus-visible:shadow-[inset_0_0_0_1px_var(--input-borda-erro)]",
);

const classesDoCampo = cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input-fundo/30 border-input-borda flex h-10 w-full min-w-0 toque:h-11 rounded-md border-(length:--input-borda-largura) px-3 py-1 text-body bg-input-background outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-body-sm file:leading-5 file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:border-[var(--border-strong)]",
        estadosDoCampo,
);

const ehTexto = (no: React.ReactNode) => typeof no === "string" || typeof no === "number";

const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input({ className, type, prefixo, sufixo, "aria-describedby": descritos, ...props }, ref) {
  const id = React.useId();
  if (prefixo == null && sufixo == null) {
    return <input ref={ref} type={type} data-slot="input" aria-describedby={descritos} className={cn(classesDoCampo, className)} {...props} />;
  }
  const idPrefixo = prefixo != null ? `${id}-prefixo` : undefined;
  const idSufixo = sufixo != null ? `${id}-sufixo` : undefined;
  const afixo = "flex shrink-0 select-none items-center whitespace-nowrap text-body text-muted-foreground";
  return (
    <div
      data-slot="input-com-afixo"
      // O prefixo e o sufixo fazem parte do campo: desabilitado, ficam apagados junto (isentos de contraste, como ele).
      aria-disabled={props.disabled || undefined}
      className={cn(
        classesDoCampo,
        // items-baseline: um prefixo ou sufixo de texto se alinha pela linha de base do texto digitado (o navegador posiciona
        // o texto de dentro do campo do jeito dele; centralizar os dois deixa o prefixo 1 px acima). Um ícone continua
        // centralizado na altura (self-stretch).
        "cursor-text items-baseline gap-0 p-0",
        "has-[input:focus-visible]:border-input-borda-foco has-[input:focus-visible]:bg-input-fundo-foco",
        "has-[input[aria-invalid=true]]:border-input-borda-erro has-[input[aria-invalid=true]:focus-visible]:shadow-[inset_0_0_0_1px_var(--input-borda-erro)]",
        "has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50 has-[input:disabled]:border-[var(--border-strong)]",
        className,
      )}
      onPointerDown={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); e.currentTarget.querySelector("input")?.focus(); } }}
    >
      {prefixo != null && <span id={idPrefixo} className={cn(afixo, !ehTexto(prefixo) && "self-stretch", "pl-3 pr-1")}>{prefixo}</span>}
      <input
        ref={ref}
        type={type}
        data-slot="input"
        aria-describedby={[idPrefixo, idSufixo, descritos].filter(Boolean).join(" ") || undefined}
        className={cn(
          // min-h-0: o alvo de toque de 44 px é a caixa inteira; o campo de dentro não cresce além dela (o texto
          // ficaria abaixo do prefixo).
          "h-full min-h-0 min-w-0 flex-1 bg-transparent py-1 text-body text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed",
          prefixo != null ? "pl-0" : "pl-3",
          sufixo != null ? "pr-0" : "pr-3",
        )}
        {...props}
      />
      {sufixo != null && <span id={idSufixo} className={cn(afixo, !ehTexto(sufixo) && "self-stretch", "pl-1 pr-3")}>{sufixo}</span>}
    </div>
  );
});

export { Input, estadosDoCampo };
export type { InputProps };
