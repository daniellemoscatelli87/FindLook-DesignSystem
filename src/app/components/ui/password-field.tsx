"use client";

import * as React from "react";
import { Eye, EyeOff, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "./utils";
import { estadosDoCampo } from "./input";
import { MensagemDeErro } from "./campo";

/**
 * Campo de senha com confirmação (PasswordField / PasswordConfirm)
 *
 * - Exibir/ocultar senha em cada campo (botão com aria-pressed e rótulo).
 * - Força da senha em 4 barras + rótulo em texto (Fraca, Razoável, Boa, Forte), calculada pelos requisitos atendidos.
 * - Dica de preenchimento: requisito ainda não atendido tem um ponto neutro (como o de uma lista) e texto cinza; atendido
 *   ganha o check de sucesso do design system (CheckCircle2 em --success-text) e texto no tom principal. A forma muda
 *   (ponto → check) e o leitor de tela ouve "atendido" ou "não atendido", então a cor nunca é o único sinal. Nada ali
 *   parece um controle: o círculo vazado de antes lembrava um botão de rádio.
 * - Confirmação: avisa "As senhas não coincidem" (erro) ou "As senhas coincidem" (sucesso) depois que a pessoa digita.
 * - Erros do formulário (opcionais): erroSenha e erroConfirmacao marcam o campo (aria-invalid: a borda e o rótulo
 *   na cor de erro, como em todo campo) e mostram a MensagemDeErro do DS logo abaixo dele, ligada por aria-describedby; idSenha e idConfirmacao permitem levar o foco ao campo
 *   (por exemplo, pelo resumo de erros do cadastro). Sem essas props, nada muda.
 */

export type PasswordRule = { id: string; label: string; test: (v: string) => boolean };

export const regrasPadrao: PasswordRule[] = [
  { id: "tamanho", label: "8 caracteres ou mais", test: (v) => v.length >= 8 },
  { id: "caixa", label: "Maiúsculas e minúsculas", test: (v) => /[a-zà-ú]/.test(v) && /[A-ZÀ-Ú]/.test(v) },
  { id: "numero", label: "Pelo menos um número", test: (v) => /\d/.test(v) },
  { id: "simbolo", label: "Um símbolo especial", test: (v) => /[^A-Za-zÀ-ú0-9\s]/.test(v) },
];

export type PasswordTexts = {
  senha: string;
  confirmar: string;
  mostrar: string;
  ocultar: string;
  forca: string;
  niveis: [string, string, string, string, string];
  dicaTitulo: string;
  atendido: string;
  naoAtendido: string;
  naoCoincidem: string;
  coincidem: string;
};

export const textosPadrao: PasswordTexts = {
  senha: "Senha",
  confirmar: "Confirmar senha",
  mostrar: "Mostrar senha",
  ocultar: "Ocultar senha",
  forca: "Força da senha",
  niveis: ["—", "Fraca", "Razoável", "Boa", "Forte"],
  dicaTitulo: "Para criar sua senha, use:",
  atendido: "atendido",
  naoAtendido: "não atendido",
  naoCoincidem: "As senhas não coincidem",
  coincidem: "As senhas coincidem",
};

const inputCls = cn(
  "h-10 toque:h-11 w-full rounded-md border-(length:--input-borda-largura) border-input-borda bg-card pl-3 pr-11 text-body text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 disabled:border-[var(--border-strong)]",
  estadosDoCampo,
);

type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "onChange"> & {
  label: string;
  value: string;
  onValueChange: (v: string) => void;
  textos: Pick<PasswordTexts, "mostrar" | "ocultar">;
  invalido?: boolean;
  describedBy?: string;
};

/** Um campo de senha com o botão de exibir/ocultar. */
export function PasswordInput({ label, value, onValueChange, textos, invalido, describedBy, id, className, ...props }: InputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const [visivel, setVisivel] = React.useState(false);
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={inputId} className={cn("text-body-sm font-semibold transition-colors duration-[var(--duration-fast)] motion-reduce:transition-none", invalido ? "text-error-text" : "text-foreground")}>{label}</label>
      <div className="relative">
        <input
          id={inputId}
          type={visivel ? "text" : "password"}
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          aria-invalid={invalido || undefined}
          aria-describedby={describedBy}
          spellCheck={false}
          autoCapitalize="none"
          className={inputCls}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisivel((v) => !v)}
          aria-pressed={visivel}
          aria-label={visivel ? textos.ocultar : textos.mostrar}
          aria-controls={inputId}
          className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 toque:right-0 toque:h-11 toque:w-11 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {visivel ? <EyeOff className="h-5 w-5" aria-hidden /> : <Eye className="h-5 w-5" aria-hidden />}
        </button>
      </div>
    </div>
  );
}

/** Força (0 a 4) = quantidade de requisitos atendidos, limitada a 4. */
export function forcaDaSenha(valor: string, regras: PasswordRule[] = regrasPadrao): number {
  if (!valor) return 0;
  return Math.min(4, regras.filter((r) => r.test(valor)).length);
}

export type PasswordConfirmProps = {
  senha: string;
  confirmacao: string;
  onSenhaChange: (v: string) => void;
  onConfirmacaoChange: (v: string) => void;
  regras?: PasswordRule[];
  textos?: Partial<PasswordTexts>;
  /** Esconde o campo de confirmação (uso como campo único de criação de senha). */
  semConfirmacao?: boolean;
  /** Erro do formulário no campo de senha (por exemplo, ao tentar continuar sem senha). */
  erroSenha?: string | null;
  /** Erro do formulário no campo de confirmação. */
  erroConfirmacao?: string | null;
  idSenha?: string;
  idConfirmacao?: string;
  disabled?: boolean;
  /**
   * Senha e Confirmar senha lado a lado quando há espaço (31 rem, o mesmo ponto da GradeDeCampos): cada uma com a
   * largura de um campo da grade, a força e as dicas embaixo da Senha. Sem espaço, uma embaixo da outra.
   */
  lado?: boolean;
  className?: string;
};

/** Senha + confirmação, com força da senha, dicas com check e verificação de coincidência. */
export function PasswordConfirm({ senha, confirmacao, onSenhaChange, onConfirmacaoChange, regras = regrasPadrao, textos: tx, semConfirmacao = false, erroSenha, erroConfirmacao, idSenha, idConfirmacao, disabled, lado = false, className }: PasswordConfirmProps) {
  const textos = { ...textosPadrao, ...tx };
  const base = React.useId();
  const forcaId = `${base}-forca`, dicasId = `${base}-dicas`, confId = `${base}-conf`, erroId = `${base}-erro`, erroConfId = `${base}-erro-conf`;
  const forca = forcaDaSenha(senha, regras);
  const atendidas = regras.map((r) => r.test(senha));
  const mostrarConf = !semConfirmacao && confirmacao.length > 0;
  const coincidem = mostrarConf && confirmacao === senha;

  return (
    <div className={cn(lado && "@container/senha", className)}>
    <div className={cn("grid items-start gap-x-[var(--campos-espaco-colunas)] gap-y-[var(--campos-espaco-vertical)]", lado && !semConfirmacao && "@min-[31rem]/senha:grid-cols-2")}>
      <div className="flex min-w-0 flex-col gap-2">
        <PasswordInput
          id={idSenha}
          label={textos.senha}
          value={senha}
          onValueChange={onSenhaChange}
          textos={textos}
          autoComplete="new-password"
          invalido={Boolean(erroSenha)}
          describedBy={[erroSenha ? erroId : null, forcaId, dicasId].filter(Boolean).join(" ")}
          disabled={disabled}
        />
        {erroSenha && <MensagemDeErro id={erroId}>{erroSenha}</MensagemDeErro>}

        {/* Força da senha */}
        <div className="flex gap-1" aria-hidden>
          {[1, 2, 3, 4].map((n) => (
            <span key={n} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-300", n <= forca ? "bg-primary" : "bg-[color-mix(in_srgb,var(--graphite-100)_65%,var(--graphite-200))] dark:bg-[var(--graphite-700)]")} />
          ))}
        </div>
        <p id={forcaId} className="text-body-sm text-muted-foreground" aria-live="polite">
          {textos.forca}: <span className={cn("font-semibold", forca >= 4 ? "text-foreground" : "text-muted-foreground")}>{textos.niveis[forca]}</span>
        </p>

        {/* Dicas de preenchimento */}
        {/* Caixa de dicas no cinza bem claro da faixa das janelas (--painel-lateral-faixa, grafite 50): é orientação,
            não destaque da marca. As barras vazias da força usam o cinza seguinte da escala (grafite 100). */}
        <div id={dicasId} className="rounded-md bg-[var(--painel-lateral-faixa)] p-4">
          <p className="mb-2 text-body-sm font-semibold text-foreground">{textos.dicaTitulo}</p>
          <ul className="flex flex-col gap-1">
            {regras.map((r, i) => (
              <li key={r.id} data-atendido={atendidas[i] ? "sim" : "nao"} className={cn("flex items-center gap-2 text-body-sm transition-colors duration-200 motion-reduce:transition-none", atendidas[i] ? "text-foreground" : "text-[color:color-mix(in_oklab,var(--muted-foreground)_85%,var(--foreground))]")}>
                {/* Sinais que não parecem controles: "ainda não" é um ponto neutro, como o de uma lista; "atendido" é o
                    check de sucesso do design system (CheckCircle2 em --success-text). O círculo vazado parecia um botão de rádio. */}
                {atendidas[i] ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--success-text)] motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-200" aria-hidden />
                ) : (
                  <span aria-hidden className="inline-flex h-4 w-4 shrink-0 items-center justify-center"><span className="h-1.5 w-1.5 rounded-full bg-current" /></span>
                )}
                <span>{r.label}</span>
                <span className="sr-only">, {atendidas[i] ? textos.atendido : textos.naoAtendido}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {!semConfirmacao && (
        <div className="flex min-w-0 flex-col gap-1">
          <PasswordInput
            id={idConfirmacao}
            label={textos.confirmar}
            value={confirmacao}
            onValueChange={onConfirmacaoChange}
            textos={textos}
            autoComplete="new-password"
            invalido={(mostrarConf && !coincidem) || Boolean(erroConfirmacao)}
            describedBy={[erroConfirmacao && !mostrarConf ? erroConfId : null, confId].filter(Boolean).join(" ")}
            disabled={disabled}
          />
          {erroConfirmacao && !mostrarConf && <MensagemDeErro id={erroConfId}>{erroConfirmacao}</MensagemDeErro>}
          <p id={confId} aria-live="polite" className="min-h-[1.25rem] text-body-sm">
            {mostrarConf && (coincidem ? (
              <span className="inline-flex items-center gap-1 text-foreground"><CheckCircle2 className="h-4 w-4 text-[var(--success-text)]" aria-hidden />{textos.coincidem}</span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[var(--error-text)]"><XCircle className="h-4 w-4" aria-hidden />{textos.naoCoincidem}</span>
            ))}
          </p>
        </div>
      )}
    </div>
    </div>
  );
}
