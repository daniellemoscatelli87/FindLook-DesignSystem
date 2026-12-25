"use client";

import * as React from "react";
import { ExternalLink, Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { cn } from "./utils";
import { Campo, MensagemDeErro, type CampoProps } from "./campo";
import { Input } from "./input";
import { Label } from "./label";
import { Button } from "./button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

/**
 * Campos de formulário com formato próprio: e-mail com sugestão de provedor, LinkedIn, site (URL), CEP que preenche o
 * endereço e UF + Cidade. Todos usam o Campo do DS (rótulo, ajuda, erro embaixo, obrigatório, opcional) e os mesmos
 * estados de todo campo. O telefone com país e a opção "Este número é WhatsApp" ficam no CampoDeTelefone (ui/campo.tsx).
 *
 * - O DS não chama nenhum serviço sozinho: o CEP e as cidades vêm de funções que o produto passa (`buscar`,
 *   `buscarCidades`). Para usar pronto: buscaNoViaCep() e buscaCidadesNoIbge(), serviços públicos e gratuitos.
 * - O valor guardado é só o que a pessoa digita: o prefixo ("https://", "linkedin.com/in/") não entra no valor. Para
 *   o endereço completo, use urlCompleta() e linkedinCompleto().
 */

const digitos = (v: string) => v.replace(/\D/g, "");

/** Separa o que é do Campo (rótulo, ajuda, erro…) do que vai para o controle (name, onBlur, maxLength…). */
function separarDoCampo<T extends Partial<CampoProps>>(props: T) {
  const { rotulo, ajuda, erro, obrigatorio, inteiro, depois, classeDoBloco, opcional, acaoDoRotulo, manterAjudaNoErro, required, "aria-describedby": descritos, ...controle } = props;
  return { campo: { rotulo: rotulo!, ajuda, erro, obrigatorio, inteiro, depois, classeDoBloco, opcional, acaoDoRotulo, manterAjudaNoErro, required, "aria-describedby": descritos }, controle };
}

/* ── E-mail com sugestão de provedor ─────────────────────────────── */

/** Provedores sugeridos ao digitar o e-mail, na ordem em que aparecem. */
export const PROVEDORES_DE_EMAIL = ["gmail.com", "hotmail.com", "outlook.com", "yahoo.com.br", "icloud.com"];

/** As sugestões para o texto digitado: "ana" → ana@gmail.com…; "ana@ho" → ana@hotmail.com. Vazio quando já está completo. */
export function sugestoesDeEmail(texto: string, provedores = PROVEDORES_DE_EMAIL): string[] {
  const t = texto.trim();
  if (!t || /\s/.test(t)) return [];
  const [nome, dominio, ...resto] = t.split("@");
  if (!nome || resto.length) return [];
  if (dominio === undefined) return provedores.map((p) => `${nome}@${p}`);
  const d = dominio.toLowerCase();
  return provedores.filter((p) => p.startsWith(d) && p !== d).map((p) => `${nome}@${p}`);
}

export const emailValido = (v: string) => /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v.trim());

export type CampoDeEmailProps = Omit<CampoProps, "children" | "value" | "onChange" | "type"> & {
  valor: string;
  onValorChange: (valor: string) => void;
  /** Troca a lista de provedores sugeridos. */
  provedores?: string[];
};

/**
 * CampoDeEmail: teclado de e-mail no celular e, enquanto a pessoa digita, a sugestão para completar com os provedores
 * mais usados (@gmail.com, @hotmail.com, @outlook.com, @yahoo.com.br, @icloud.com). Padrão combobox (ARIA 1.2): setas
 * escolhem, Enter ou Tab completam, Esc fecha; a pessoa pode ignorar e escrever qualquer outro endereço.
 */
function CampoDeEmail({ valor, onValorChange, provedores, icone, id: idProp, className, placeholder = "nome@exemplo.com.br", autoComplete = "email", ...resto }: CampoDeEmailProps) {
  const { campo, controle } = separarDoCampo(resto);
  const autoId = React.useId();
  const id = idProp ?? autoId;
  const idLista = `${id}-sugestoes`;
  const raiz = React.useRef<HTMLDivElement>(null);
  const [aberta, setAberta] = React.useState(false);
  const [ativa, setAtiva] = React.useState(-1);
  const lista = aberta ? sugestoesDeEmail(valor, provedores) : [];
  const mostrar = lista.length > 0;
  const escolher = (s: string) => { onValorChange(s); setAberta(false); setAtiva(-1); };
  const aoTeclar = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!mostrar) return;
    if (e.key === "Escape") { e.preventDefault(); setAberta(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setAtiva((a) => (a + 1) % lista.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setAtiva((a) => (a <= 0 ? lista.length - 1 : a - 1)); }
    else if ((e.key === "Enter" || e.key === "Tab") && ativa >= 0) { if (e.key === "Enter") e.preventDefault(); escolher(lista[ativa]!); }
  };
  return (
    <Campo id={id} {...campo} classeDoBloco={cn(campo.classeDoBloco, className)}>
      {(p) => (
        <div ref={raiz} className="relative" onBlur={(e) => { if (!raiz.current?.contains(e.relatedTarget as Node)) setAberta(false); }}>
          <span aria-hidden className="pointer-events-none absolute left-3 top-1/2 flex -translate-y-1/2 text-muted-foreground [&>svg]:size-4">{icone ?? <Mail />}</span>
          <Input
            {...controle}
            {...p}
            type="email"
            inputMode="email"
            autoComplete={autoComplete}
            autoCapitalize="none"
            spellCheck={false}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={mostrar}
            aria-controls={idLista}
            aria-activedescendant={mostrar && ativa >= 0 ? `${idLista}-${ativa}` : undefined}
            value={valor}
            onChange={(e) => { onValorChange(e.target.value); setAberta(true); setAtiva(-1); }}
            onKeyDown={(e) => { aoTeclar(e); controle.onKeyDown?.(e); }}
            className="h-10 bg-card pl-10 toque:h-11"
            placeholder={placeholder}
          />
          <ul
            id={idLista}
            role="listbox"
            aria-label="Sugestões de e-mail"
            hidden={!mostrar}
            className="absolute inset-x-0 top-full z-50 mt-1 max-h-72 list-none overflow-y-auto rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-[var(--shadow-md)] motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-top-1"
          >
            {lista.map((s, i) => {
              const arroba = s.indexOf("@");
              return (
                <li
                  key={s}
                  id={`${idLista}-${i}`}
                  role="option"
                  aria-selected={i === ativa}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => escolher(s)}
                  onMouseMove={() => setAtiva(i)}
                  className={cn("flex min-h-11 cursor-pointer items-center truncate rounded-sm px-3 text-body-sm text-foreground", i === ativa && "bg-accent")}
                >
                  <span className="truncate">{s.slice(0, arroba)}<span className="font-semibold">{s.slice(arroba)}</span></span>
                </li>
              );
            })}
          </ul>
          <span className="sr-only" aria-live="polite">{mostrar ? (lista.length === 1 ? "1 sugestão de e-mail." : `${lista.length} sugestões de e-mail. Use as setas para escolher.`) : ""}</span>
        </div>
      )}
    </Campo>
  );
}

/* ── LinkedIn e site (URL) ──────────────────────────────────────── */

type CampoComPrefixoProps = Omit<CampoProps, "children" | "value" | "onChange" | "prefixo"> & { valor: string; onValorChange: (valor: string) => void };

/** Tira o endereço do LinkedIn, se a pessoa colar o link inteiro: fica só o nome do perfil. */
export const perfilDoLinkedin = (v: string) =>
  v.trim().replace(/^(https?:\/\/)?([a-z]{2,3}\.)?linkedin\.com\/in\//i, "").replace(/[/?#].*$/, "").replace(/\s/g, "");
export const linkedinCompleto = (perfil: string) => (perfil ? `https://www.linkedin.com/in/${perfil}` : "");

/** CampoDeLinkedin: prefixo fixo "linkedin.com/in/"; a pessoa digita só o nome do perfil (ou cola o link inteiro). */
function CampoDeLinkedin({ valor, onValorChange, placeholder = "seu-perfil", ...props }: CampoComPrefixoProps) {
  return (
    <Campo
      type="text"
      inputMode="url"
      autoComplete="off"
      autoCapitalize="none"
      spellCheck={false}
      prefixo="linkedin.com/in/"
      placeholder={placeholder}
      value={valor}
      onChange={(e) => onValorChange(perfilDoLinkedin(e.target.value))}
      {...props}
    />
  );
}

/** Tira o "https://" (ou "http://") do que a pessoa digita ou cola: o prefixo já está no campo. */
export const semProtocolo = (v: string) => v.trim().replace(/^https?:\/\//i, "").replace(/\s/g, "");
export const urlCompleta = (v: string) => (v ? `https://${semProtocolo(v)}` : "");

/** CampoDeSite: prefixo fixo "https://"; teclado de endereço no celular. */
function CampoDeSite({ valor, onValorChange, placeholder = "www.sualoja.com.br", ...props }: CampoComPrefixoProps) {
  return (
    <Campo
      type="text"
      inputMode="url"
      autoComplete="url"
      autoCapitalize="none"
      spellCheck={false}
      prefixo="https://"
      placeholder={placeholder}
      value={valor}
      onChange={(e) => onValorChange(semProtocolo(e.target.value))}
      {...props}
    />
  );
}

/* ── CEP que preenche o endereço ─────────────────────────────────── */

export type EnderecoDoCep = { cep: string; logradouro: string; bairro: string; cidade: string; uf: string };

/** 80020-310, enquanto a pessoa digita. */
export function mascaraCep(valor: string) {
  const d = digitos(valor).slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}

/** Busca pronta no ViaCEP (serviço público e gratuito). Devolve null quando o CEP não existe. */
export async function buscaNoViaCep(cep: string, sinal?: AbortSignal): Promise<EnderecoDoCep | null> {
  const d = digitos(cep);
  if (d.length !== 8) return null;
  const r = await fetch(`https://viacep.com.br/ws/${d}/json/`, { signal: sinal });
  if (!r.ok) throw new Error(`CEP: ${r.status}`);
  const j = (await r.json()) as { erro?: boolean; cep?: string; logradouro?: string; bairro?: string; localidade?: string; uf?: string };
  if (j.erro) return null;
  return { cep: j.cep ?? mascaraCep(d), logradouro: j.logradouro ?? "", bairro: j.bairro ?? "", cidade: j.localidade ?? "", uf: j.uf ?? "" };
}

/** Endereço do site dos Correios para quem não sabe o CEP. */
export const BUSCA_DE_CEP_DOS_CORREIOS = "https://buscacepinter.correios.com.br/app/endereco/index.php";

export type CampoDeCepProps = Omit<CampoProps, "children" | "value" | "onChange"> & {
  valor: string;
  onValorChange: (valor: string) => void;
  /** Busca o endereço do CEP completo (por exemplo, buscaNoViaCep). Devolve null quando não existe. */
  buscar?: (cep: string, sinal: AbortSignal) => Promise<EnderecoDoCep | null>;
  /** Chamado com o endereço encontrado: preencha endereço, bairro, cidade e UF. */
  onEndereco?: (endereco: EnderecoDoCep) => void;
  /** Mostra o link "Não sei meu CEP" ao lado do campo (padrão: sim). */
  linkDosCorreios?: boolean;
  /**
   * encontrado e encontradoDetalhe: o título e a frase do aviso temporário quando o endereço é preenchido (até 30
   * caracteres cada, para caber numa linha no celular).
   */
  textos?: { procurando?: string; encontrado?: string; encontradoDetalhe?: string; naoEncontrado?: string; erro?: string; naoSei?: string; novaAba?: string };
};

const TEXTOS_DO_CEP = {
  procurando: "Buscando o endereço…",
  encontrado: "Endereço preenchido",
  encontradoDetalhe: "Confira número e complemento.",
  naoEncontrado: "Não encontramos esse CEP. Confira os números ou preencha o endereço.",
  erro: "Não foi possível buscar o endereço agora. Preencha os campos abaixo.",
  naoSei: "Não sei meu CEP",
  novaAba: "(abre o site dos Correios em uma nova aba)",
};

/**
 * CampoDeCep: máscara 00000-000 e, com os 8 números, busca o endereço e entrega em `onEndereco` (o formulário preenche
 * endereço, bairro, cidade e UF). Ao lado do campo, centralizado na altura da caixa, o botão link "Não sei meu CEP"
 * abre a busca dos Correios em uma nova aba, a 8 px do campo; o campo encolhe até caber os dois na mesma linha (cabe
 * em 390 px).
 * Enquanto busca, um giro dentro do campo; quando acha, um aviso temporário de sucesso (toast, do <Toaster /> montado
 * na raiz do app): no topo da tela no computador e no tablet, embaixo no celular. Ele some sozinho, não empurra os
 * campos e é lido pelos leitores de tela. Sem resultado, a mensagem embaixo do campo, e a pessoa preenche à mão.
 */
function CampoDeCep({ valor, onValorChange, buscar, onEndereco, linkDosCorreios = true, textos, erro, placeholder = "00000-000", id: idProp, className, ...resto }: CampoDeCepProps) {
  const { campo, controle } = separarDoCampo(resto);
  const tx = { ...TEXTOS_DO_CEP, ...textos };
  const autoId = React.useId();
  const id = idProp ?? autoId;
  const [estado, setEstado] = React.useState<"parado" | "procurando" | "achou" | "naoEncontrado" | "erro">("parado");
  const pedido = React.useRef<AbortController | null>(null);
  React.useEffect(() => () => pedido.current?.abort(), []);
  const mudar = async (texto: string) => {
    const v = mascaraCep(texto);
    onValorChange(v);
    pedido.current?.abort();
    if (digitos(v).length !== 8 || !buscar) { setEstado("parado"); return; }
    const ctrl = new AbortController();
    pedido.current = ctrl;
    setEstado("procurando");
    try {
      const e = await buscar(v, ctrl.signal);
      if (ctrl.signal.aborted) return;
      if (e) {
        setEstado("achou");
        onEndereco?.(e);
        // Um aviso só por campo: digitar outro CEP troca o aviso em vez de empilhar.
        toast.success(tx.encontrado, { id: `cep-${id}`, description: tx.encontradoDetalhe });
      } else setEstado("naoEncontrado");
    } catch (err) {
      if (ctrl.signal.aborted || (err as Error)?.name === "AbortError") return;
      setEstado("erro");
    }
  };
  const aviso = estado === "naoEncontrado" ? tx.naoEncontrado : estado === "erro" ? tx.erro : null;
  return (
    <Campo id={id} {...campo} erro={erro ?? aviso}>
      {(p) => (
        // O link fica ao lado do campo, a 8 px (o que pertence ao campo fica junto dele), e no meio da altura da caixa
        // (items-center): o campo encolhe de 160 até 144 px, que ainda cabe o CEP inteiro com o giro, para os dois
        // caberem na mesma linha (em 390 px sobra espaço). Só num espaço menor que 288 px o link desce para baixo, colado
        // ao campo (4 px), para ler como parte dele; a área de toque do link continua para baixo, sem cobrir o campo.
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <div className="relative min-w-36 max-w-40 flex-1">
            <Input
              {...controle}
              {...p}
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder={placeholder}
              value={valor}
              onChange={(e) => void mudar(e.target.value)}
              aria-busy={estado === "procurando" || undefined}
              className={cn("h-10 bg-card toque:h-11", estado === "procurando" && "pr-8", className)}
            />
            {estado === "procurando" && <Loader2 aria-hidden className="absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground motion-safe:animate-spin" />}
          </div>
          {linkDosCorreios && (
            <Button asChild variant="link" className="relative h-auto shrink-0 whitespace-nowrap px-0 toque:h-auto max-sm:h-auto pointer-coarse:h-auto has-[>svg]:px-0 after:absolute after:inset-x-0 after:top-0 after:-bottom-3 after:content-['']">
              <a href={BUSCA_DE_CEP_DOS_CORREIOS} target="_blank" rel="noopener noreferrer">
                {tx.naoSei}
                <ExternalLink aria-hidden />
                <span className="sr-only"> {tx.novaAba}</span>
              </a>
            </Button>
          )}
          {/* "Buscando…" é lido aqui; o "Endereço preenchido" é lido pelo próprio aviso temporário. */}
          <span className="sr-only" aria-live="polite">{estado === "procurando" ? tx.procurando : ""}</span>
        </div>
      )}
    </Campo>
  );
}

/* ── UF e Cidade ──────────────────────────────────────────────────── */

/** As 27 unidades da federação, em ordem alfabética da sigla. */
export const UFS = ["AC", "AL", "AM", "AP", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT", "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO"];

/** Busca pronta das cidades de uma UF no IBGE (serviço público e gratuito), em ordem alfabética. */
export async function buscaCidadesNoIbge(uf: string, sinal?: AbortSignal): Promise<string[]> {
  const r = await fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios`, { signal: sinal });
  if (!r.ok) throw new Error(`IBGE: ${r.status}`);
  const j = (await r.json()) as { nome: string }[];
  return j.map((c) => c.nome).sort((a, b) => a.localeCompare(b, "pt-BR"));
}

export type CamposDeUfECidadeProps = {
  uf: string;
  onUfChange: (uf: string) => void;
  cidade: string;
  onCidadeChange: (cidade: string) => void;
  /** As cidades da UF escolhida (por exemplo, buscaCidadesNoIbge). */
  buscarCidades: (uf: string, sinal: AbortSignal) => Promise<string[]>;
  obrigatorio?: boolean;
  erroUf?: React.ReactNode | null;
  erroCidade?: React.ReactNode | null;
  rotulos?: { uf?: string; cidade?: string };
  textos?: { escolhaSigla?: string; escolhaUf?: string; carregando?: string; escolhaCidade?: string; erro?: string };
  /** Dentro da GradeDeCampos, ocupa a linha inteira (padrão: sim). */
  inteiro?: boolean;
  idBase?: string;
  className?: string;
};

const TEXTOS_DA_CIDADE = {
  escolhaSigla: "Escolha",
  escolhaUf: "Escolha a UF",
  carregando: "Carregando…",
  escolhaCidade: "Selecione",
  erro: "Não foi possível carregar as cidades. Escreva o nome da cidade.",
};

/**
 * CamposDeUfECidade: UF (as siglas) e Cidade lado a lado, a UF estreita e a Cidade com o resto da linha. A Cidade fica
 * bloqueada até a UF ser escolhida e então traz as cidades daquela UF; se a lista não carregar, vira um campo de
 * digitar. Cada um tem o próprio erro: um obrigatório não preenchido fica marcado, com a mensagem embaixo dele.
 * Trocar a UF limpa a cidade.
 */
function CamposDeUfECidade({
  uf, onUfChange, cidade, onCidadeChange, buscarCidades, obrigatorio, erroUf, erroCidade, rotulos, textos, inteiro = true, idBase, className,
}: CamposDeUfECidadeProps) {
  const tx = { ...TEXTOS_DA_CIDADE, ...textos };
  const autoId = React.useId();
  const base = idBase ?? autoId;
  const [cidades, setCidades] = React.useState<string[]>([]);
  const [estado, setEstado] = React.useState<"vazio" | "carregando" | "pronto" | "erro">("vazio");
  React.useEffect(() => {
    if (!uf) { setCidades([]); setEstado("vazio"); return; }
    const ctrl = new AbortController();
    setEstado("carregando");
    buscarCidades(uf, ctrl.signal)
      .then((l) => { if (!ctrl.signal.aborted) { setCidades(l); setEstado("pronto"); } })
      .catch((e) => { if (!ctrl.signal.aborted && (e as Error)?.name !== "AbortError") setEstado("erro"); });
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uf]);
  const idUf = `${base}-uf`;
  const idCidade = `${base}-cidade`;
  const rotulo = (texto: string, id: string, erro: unknown) => (
    <Label htmlFor={id} className={cn("inline text-body-sm font-semibold leading-snug", Boolean(erro) && "text-error-text")}>
      {texto}
      {obrigatorio && <span aria-hidden className="text-primary-text">{" *"}</span>}
    </Label>
  );
  // A cidade que veio do CEP pode não estar na lista ainda (carregando): entra como opção para o Select mostrar.
  const opcoes = cidade && !cidades.includes(cidade) ? [cidade, ...cidades] : cidades;
  return (
    <div data-slot="campos-de-uf-e-cidade" className={cn("grid min-w-0 grid-cols-[7rem_minmax(0,1fr)] items-start gap-x-[var(--campos-espaco-colunas)] gap-y-2", inteiro && "col-span-full", className)}>
      <div className="min-w-0 space-y-2">
        {rotulo(rotulos?.uf ?? "UF", idUf, erroUf)}
        {/* O Select dentro de um formulário pode avisar um valor vazio quando a lista muda: só vale o que a pessoa escolhe. */}
        <Select value={uf} onValueChange={(v) => { if (!v) return; onUfChange(v); if (v !== uf) onCidadeChange(""); }}>
          <SelectTrigger id={idUf} aria-invalid={erroUf ? true : undefined} aria-required={obrigatorio || undefined} aria-describedby={erroUf ? `${idUf}-erro` : undefined} className="h-10 w-full bg-card toque:h-11">
            <SelectValue placeholder={tx.escolhaSigla} />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            {UFS.map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="min-w-0 space-y-2">
        {rotulo(rotulos?.cidade ?? "Cidade", idCidade, erroCidade)}
        {estado === "erro" ? (
          <Input id={idCidade} value={cidade} onChange={(e) => onCidadeChange(e.target.value)} autoComplete="address-level2" aria-invalid={erroCidade ? true : undefined} aria-required={obrigatorio || undefined} aria-describedby={[erroCidade ? `${idCidade}-erro` : null, `${idCidade}-aviso`].filter(Boolean).join(" ")} className="h-10 bg-card toque:h-11" />
        ) : (
          <Select value={cidade} onValueChange={(v) => { if (v) onCidadeChange(v); }} disabled={estado !== "pronto" && !cidade}>
            <SelectTrigger id={idCidade} aria-invalid={erroCidade ? true : undefined} aria-required={obrigatorio || undefined} aria-describedby={erroCidade ? `${idCidade}-erro` : undefined} aria-busy={estado === "carregando" || undefined} className="h-10 w-full bg-card toque:h-11">
              <SelectValue placeholder={estado === "vazio" ? tx.escolhaUf : estado === "carregando" ? tx.carregando : tx.escolhaCidade} />
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {opcoes.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        )}
      </div>
      {erroUf ? <MensagemDeErro id={`${idUf}-erro`} className="col-span-full">{erroUf}</MensagemDeErro> : null}
      {erroCidade ? <MensagemDeErro id={`${idCidade}-erro`} className="col-span-full">{erroCidade}</MensagemDeErro> : null}
      {estado === "erro" && <p id={`${idCidade}-aviso`} className="col-span-full m-0 text-body-sm leading-5 text-muted-foreground">{tx.erro}</p>}
    </div>
  );
}

export { CampoDeEmail, CampoDeLinkedin, CampoDeSite, CampoDeCep, CamposDeUfECidade };
