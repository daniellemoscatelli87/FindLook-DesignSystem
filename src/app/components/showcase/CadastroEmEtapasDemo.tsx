import React, { useEffect, useId, useRef, useState } from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import {
  ArrowRight, AtSign, Camera, Check, CheckCircle2, ClipboardCheck, CreditCard, Info, ListChecks, Lock, MailCheck, QrCode, RotateCcw, Layers, Shirt, Store, UserRound, UserRoundCog, Wand2,
} from "lucide-react";
import { cn } from "../ui/utils";
import { Button, buttonVariants } from "../ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Heading } from "../ui/heading";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { RadioGroup } from "../ui/radio-group";
import { CartaoDeEscolha, GrupoDeCartoesDeEscolha } from "../ui/cartao-de-escolha";
import { SegmentedControl } from "../ui/segmented-control";
import { CardDePreco } from "../ui/card-de-preco";
import { GradeDeCards } from "../ui/grade-de-cards";
import { BrilhoDeSelecionado, molduraDoSelecionavel } from "../ui/shine-border";
import { DivisorSuave, ItemDeAcao } from "../ui/painel-dados";
import { plans, pricingFeatures } from "./shared/planos";
import { ImageUpload } from "../ui/upload";
import { PasswordConfirm, regrasPadrao } from "../ui/password-field";
import {
  CampoDoCadastro, MensagemDeErro, GradeDeCampos, MolduraDoCadastro, EtapaDoCadastro, BarraDaEtapa, LateralDaEtapa, ListaDeRevisao, BlocoDeRevisao,
  LinhaDeDado, type ErroDoResumo,
} from "../ui/cadastro-lojista";
import { ChipFiltravel } from "../ui/chip-filtravel";
import { CampoDeTelefone } from "../ui/campo";
import { CampoDeCep, CampoDeEmail, CampoDeSite, CamposDeUfECidade, type EnderecoDoCep } from "../ui/campos-de-formulario";
import { navegarPara } from "./shared/VejaEm";

/*
 * Demonstração do cadastro do lojista em 5 etapas: cada etapa combina
 * componentes do design system. Só apresentação: nada é gravado, a consulta do CEP é simulada e planos e preços
 * são exemplos (R$ 00,00). As regras de negócio (planos, preços, CNPJ, pagamento) ficam no produto.
 */

/* Stepper com ícones: um ícone por etapa, da mesma família (Lucide) e do mesmo tamanho. */
const ETAPAS = [
  { titulo: "Responsável", icone: <UserRound /> },
  { titulo: "Dados da loja", icone: <Store /> },
  { titulo: "Plano", icone: <Layers /> },
  { titulo: "Revisão", icone: <ClipboardCheck /> },
  { titulo: "Pagamento", icone: <CreditCard /> },
];

/* ── Máscaras do cartão e do CNPJ desta demonstração (telefone, CEP, e-mail e site usam os campos do DS) ── */
const digitos = (v: string) => v.replace(/\D/g, "");
const mascaraCnpj = (v: string) =>
  digitos(v).slice(0, 14)
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
const mascaraCartao = (v: string) => digitos(v).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
const mascaraValidade = (v: string) => digitos(v).slice(0, 4).replace(/^(\d{2})(\d)/, "$1/$2");

/** Dígitos verificadores do CNPJ (formato, não consulta a Receita). */
function cnpjValido(v: string) {
  const d = digitos(v);
  if (d.length !== 14 || /^(\d)\1+$/.test(d)) return false;
  const dv = (base: string) => {
    let soma = 0, peso = base.length - 7;
    for (const n of base) { soma += Number(n) * peso--; if (peso < 2) peso = 9; }
    const r = soma % 11;
    return r < 2 ? 0 : 11 - r;
  };
  const d1 = dv(d.slice(0, 12));
  const d2 = dv(d.slice(0, 12) + d1);
  return d.endsWith(`${d1}${d2}`);
}

/* ── Dados ── */
type Tipo = "loja" | "brecho" | "ambos";
type Periodo = "mensal" | "anual";
type Forma = "cartao" | "pix";
type Dados = {
  nome: string; email: string; celular: string; celularWhatsapp: boolean; senha: string; confirmacao: string;
  loja: string; cnpj: string; semCnpj: boolean; tipo: Tipo; categorias: string[]; cep: string; rua: string; numero: string; complemento: string;
  bairro: string; cidade: string; uf: string; logo: string | null; instagram: string; site: string;
  plano: string; periodo: Periodo; termos: boolean;
  forma: Forma; cartaoNumero: string; cartaoNome: string; validade: string; cvv: string;
};
type Campo = keyof Dados;
type Erros = Partial<Record<Campo, string>>;

const VAZIO: Dados = {
  nome: "", email: "", celular: "", celularWhatsapp: true, senha: "", confirmacao: "",
  loja: "", cnpj: "", semCnpj: false, tipo: "loja", categorias: [], cep: "", rua: "", numero: "", complemento: "", bairro: "", cidade: "", uf: "", logo: null, instagram: "", site: "",
  plano: "", periodo: "mensal", termos: false,
  forma: "cartao", cartaoNumero: "", cartaoNome: "", validade: "", cvv: "",
};
/** Dados de exemplo (fictícios) para percorrer a demonstração sem digitar. */
const EXEMPLO: Dados = {
  ...VAZIO,
  nome: "Ana Exemplo", email: "ana@aurora.exemplo.com.br", celular: "(41) 90000-0000", senha: "Exemplo@2026", confirmacao: "Exemplo@2026",
  loja: "Brechó Aurora", cnpj: "11.222.333/0001-81", tipo: "brecho", categorias: ["Feminino", "Acessórios"], cep: "80000-000", rua: "Rua Exemplo", numero: "100",
  bairro: "Centro", cidade: "Cidade Exemplo", uf: "PR", instagram: "brechoaurora", plano: "intermediario",
};

const TIPOS = [
  { value: "loja" as const, label: "Loja" },
  { value: "brecho" as const, label: "Brechó" },
  { value: "ambos" as const, label: "Os dois" },
];
const NOME_DO_TIPO: Record<Tipo, string> = { loja: "Loja", brecho: "Brechó", ambos: "Loja e brechó" };
const CATEGORIAS = ["Feminino", "Masculino", "Infantil", "Plus size", "Acessórios", "Calçados", "Moda praia", "Festa"];

/* Planos: os mesmos do template Planos e assinatura (shared/planos.ts). Preços aqui são só exemplo. */
const PRECO_EXEMPLO = "R$ 00,00";

const ORDEM: Campo[][] = [
  ["nome", "email", "celular", "senha", "confirmacao"],
  ["loja", "cnpj", "categorias", "cep", "numero", "uf", "cidade"],
  ["plano"],
  ["termos"],
  ["cartaoNumero", "cartaoNome", "validade", "cvv"],
];
const ROTULOS: Partial<Record<Campo, string>> = {
  nome: "Nome completo", email: "E-mail de acesso", celular: "Celular", senha: "Senha", confirmacao: "Confirmar senha",
  loja: "Nome da loja", cnpj: "CNPJ", categorias: "Categorias", cep: "CEP", numero: "Número", uf: "UF", cidade: "Cidade",
  plano: "Plano", termos: "Termos de uso", cartaoNumero: "Número do cartão", cartaoNome: "Nome impresso no cartão", validade: "Validade", cvv: "Código de segurança",
};

function validar(etapa: number, d: Dados): Erros {
  const e: Erros = {};
  if (etapa === 0) {
    if ((d.nome.trim().match(/\p{L}/gu) ?? []).length < 2) e.nome = "Informe seu nome completo.";
    const email = d.email.trim();
    if (!email) e.email = "Informe seu e-mail.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Confira o e-mail. Ele precisa ter o formato nome@exemplo.com.";
    if (digitos(d.celular).length < 10) e.celular = "Informe o celular com DDD, como (41) 99999-9999.";
    if (!d.senha) e.senha = "Crie uma senha.";
    else if (!regrasPadrao.every((r) => r.test(d.senha))) e.senha = "A senha ainda não atende a todos os itens da lista.";
    if (!d.confirmacao) e.confirmacao = "Repita a senha para confirmar.";
    else if (d.confirmacao !== d.senha) e.confirmacao = "As senhas não coincidem.";
  }
  if (etapa === 1) {
    if ((d.loja.trim().match(/\p{L}/gu) ?? []).length < 2) e.loja = "Informe o nome da loja.";
    if (!d.semCnpj) {
      if (!digitos(d.cnpj)) e.cnpj = "Informe o CNPJ ou marque “Ainda não tenho CNPJ”.";
      else if (!cnpjValido(d.cnpj)) e.cnpj = "Confira o CNPJ: os números não conferem.";
    }
    if (!d.categorias.length) e.categorias = "Escolha pelo menos uma categoria.";
    if (digitos(d.cep).length !== 8) e.cep = "Informe o CEP com 8 números.";
    if (!d.numero.trim()) e.numero = "Informe o número (ou “s/n”).";
    if (!d.uf) e.uf = "Escolha a UF.";
    if (!d.cidade.trim()) e.cidade = "Escolha a cidade.";
  }
  if (etapa === 2 && !d.plano) e.plano = "Escolha um plano para continuar.";
  if (etapa === 3 && !d.termos) e.termos = "Para continuar, aceite os Termos de uso e a Política de privacidade.";
  if (etapa === 4 && d.forma === "cartao") {
    if (digitos(d.cartaoNumero).length !== 16) e.cartaoNumero = "Informe os 16 números do cartão.";
    if ((d.cartaoNome.trim().match(/\p{L}/gu) ?? []).length < 2) e.cartaoNome = "Informe o nome como está no cartão.";
    const [mm] = d.validade.split("/");
    if (digitos(d.validade).length !== 4 || Number(mm) < 1 || Number(mm) > 12) e.validade = "Informe a validade no formato MM/AA.";
    if (digitos(d.cvv).length < 3) e.cvv = "Informe o código de 3 ou 4 números.";
  }
  return e;
}

/* ── Busca simulada (o produto usa buscaNoViaCep e buscaCidadesNoIbge, ou o próprio serviço) ── */
const esperar = <T,>(ms: number, valor: () => T, sinal: AbortSignal) =>
  new Promise<T>((ok, falha) => {
    const t = window.setTimeout(() => ok(valor()), ms);
    sinal.addEventListener("abort", () => { window.clearTimeout(t); falha(new DOMException("Cancelado", "AbortError")); });
  });
/** CEP de exemplo: 00000-000 simula um CEP que não existe; qualquer outro traz um endereço fictício. */
const buscaDeExemplo = (cep: string, sinal: AbortSignal) =>
  esperar<EnderecoDoCep | null>(700, () => (digitos(cep) === "00000000" ? null : { cep, logradouro: "Rua Exemplo", bairro: "Centro", cidade: "Cidade Exemplo", uf: "PR" }), sinal);
const cidadesDeExemplo = (uf: string, sinal: AbortSignal) =>
  esperar(400, () => ["Cidade Exemplo", "Vila Exemplo", `Outra Cidade (${uf})`], sinal);

/* ── Peças de composição (só padrões que já existem no design system) ── */

/** Bloco de assunto dentro de uma etapa longa: título (Heading, tamanho card) e descrição; os blocos são separados
    pelo DivisorSuave do painel. O título do bloco fica sempre menor que o título da etapa: 18 px no celular e 20 px
    do 640 px em diante. */
function Grupo({ titulo, descricao, children }: { titulo: string; descricao?: string; children: React.ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="min-w-0">
      <Heading id={id} level={3} size="card" className="text-subtitle @min-[40rem]/etapa:text-h4">{titulo}</Heading>
      {descricao && <p className="mt-1 text-body-sm leading-5 text-muted-foreground">{descricao}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

/* Chip filtrável: o ChipFiltravel do DS (ui/chip-filtravel). */
const Chip = ChipFiltravel;

/* ── Demonstração ── */
type CadastroEmEtapasDemoProps = {
  /**
   * Dentro de uma janela (Sobreposicao em tela cheia): sem a linha de instruções e sem a borda da moldura; a etapa
   * ocupa o corpo da janela e a barra de botões fica no pé dela.
   */
  dentroDeJanela?: boolean;
  /** Avisa quando há algo preenchido e o cadastro ainda não terminou, para a janela perguntar antes de fechar. */
  onPendenteChange?: (pendente: boolean) => void;
  /** Avisa enquanto uma etapa está sendo salva, para a janela não fechar no meio. */
  onSalvandoChange?: (salvando: boolean) => void;
};

export function CadastroEmEtapasDemo({ dentroDeJanela = false, onPendenteChange, onSalvandoChange }: CadastroEmEtapasDemoProps = {}) {
  const base = useId();
  const id = (c: Campo) => `${base}-${c}`;
  const [etapa, setEtapa] = useState(0);
  const [direcao, setDirecao] = useState<1 | -1>(1);
  const [concluidas, setConcluidas] = useState<number[]>([]);
  const [d, setD] = useState<Dados>(VAZIO);
  const [erros, setErros] = useState<Erros>({});
  const [tentou, setTentou] = useState<Record<number, boolean>>({});
  const [salvando, setSalvando] = useState(false);
  const [concluido, setConcluido] = useState(false);
  const [vindoDaRevisao, setVindoDaRevisao] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const raiz = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const depois = (ms: number, fn: () => void) => { timers.current.push(window.setTimeout(fn, ms)); };

  const focarTitulo = () => requestAnimationFrame(() => titulo.current?.focus({ preventScroll: true }));
  const rolarParaOTopo = () => {
    const el = raiz.current;
    if (!el) return;
    if (dentroDeJanela) {
      el.closest<HTMLElement>('[data-slot="sobreposicao-corpo"]')?.scrollTo({ top: 0 });
      return;
    }
    const topo = el.getBoundingClientRect().top;
    if (topo < 0 || topo > window.innerHeight * 0.6) el.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const irPara = (i: number) => {
    setDirecao(i >= etapa ? 1 : -1);
    setEtapa(i);
    setErros({});
    rolarParaOTopo();
    focarTitulo();
  };

  const mudar = <K extends Campo>(campo: K, valor: Dados[K]) => {
    setD((atual) => {
      const novo = { ...atual, [campo]: valor };
      if (tentou[etapa]) setErros(validar(etapa, novo));
      return novo;
    });
  };

  // CEP: o CampoDeCep do DS chama a busca ao completar 8 números; aqui ela é simulada e devolve um endereço de exemplo.
  const preencherPeloCep = (e: EnderecoDoCep) => {
    setD((a) => {
      const novo = { ...a, rua: e.logradouro || a.rua, bairro: e.bairro || a.bairro, cidade: e.cidade || a.cidade, uf: e.uf || a.uf };
      if (tentou[etapa]) setErros(validar(etapa, novo));
      return novo;
    });
  };

  const focarCampo = (campoId: string) => {
    const el = document.getElementById(campoId);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const continuar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (salvando) return;
    setTentou((t) => ({ ...t, [etapa]: true }));
    const novos = validar(etapa, d);
    setErros(novos);
    const primeiro = ORDEM[etapa].find((c) => novos[c]);
    if (primeiro) {
      requestAnimationFrame(() => focarCampo(id(primeiro)));
      return;
    }
    setSalvando(true);
    const final = etapa === ETAPAS.length - 1;
    depois(final ? 1600 : 450, () => {
      setSalvando(false);
      setConcluidas((c) => Array.from(new Set([...c, etapa])));
      if (final) {
        setConcluido(true);
        rolarParaOTopo();
        focarTitulo();
        return;
      }
      const proxima = vindoDaRevisao ? 3 : etapa + 1;
      setVindoDaRevisao(false);
      irPara(proxima);
    });
  };

  const editar = (i: number) => {
    setVindoDaRevisao(true);
    irPara(i);
  };

  const preencher = () => {
    setD(EXEMPLO);
    setErros({});
  };
  const recomecar = () => {
    setD(VAZIO);
    setErros({});
    setTentou({});
    setConcluidas([]);
    setConcluido(false);
    setVindoDaRevisao(false);
    irPara(0);
  };

  const pendente = !concluido && (Object.keys(VAZIO) as Campo[]).some((c) => d[c] !== VAZIO[c]);
  useEffect(() => { onPendenteChange?.(pendente); }, [pendente, onPendenteChange]);
  useEffect(() => { onSalvandoChange?.(salvando); }, [salvando, onSalvandoChange]);

  const resumo: ErroDoResumo[] = ORDEM[etapa].filter((c) => erros[c]).map((c) => ({ id: id(c), rotulo: ROTULOS[c] ?? c, mensagem: erros[c]! }));
  const plano = plans.find((p) => p.id === d.plano);
  const nomeDoPlano = plano?.name.pt;
  const [recursosAbertos, setRecursosAbertos] = useState(false);
  const barra = (onVoltar?: () => void, rotuloFinal?: React.ReactNode, textoCarregando = "Salvando…") => (
    <BarraDaEtapa
      onVoltar={onVoltar}
      carregando={salvando}
      textoCarregando={textoCarregando}
      rotuloContinuar={vindoDaRevisao && etapa < 3 ? <>Salvar e voltar à revisão <ArrowRight aria-hidden /></> : rotuloFinal}
    />
  );
  const entrada = cn(
    "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-[var(--duration-normal)] motion-safe:ease-[var(--ease-out)]",
    direcao === 1 ? "motion-safe:slide-in-from-right-3" : "motion-safe:slide-in-from-left-3",
  );

  return (
    <div ref={raiz} className={dentroDeJanela ? "flex min-w-0 flex-1 flex-col" : "min-w-0 scroll-mt-32 space-y-3"} data-demo-cadastro>
      {!dentroDeJanela && <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="min-w-0 flex-1 text-body-sm text-muted-foreground">
          Experimente: Continuar com campos vazios mostra os erros; o Stepper reabre as etapas concluídas; na Revisão, Editar volta à etapa.
        </p>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" onClick={preencher}><Wand2 aria-hidden /> Preencher com exemplo</Button>
          <Button type="button" variant="ghost" size="sm" onClick={recomecar}><RotateCcw aria-hidden /> Recomeçar</Button>
        </div>
      </div>}

      <MolduraDoCadastro dentroDeJanela={dentroDeJanela} variante="icones" etapas={ETAPAS} atual={concluido ? ETAPAS.length : etapa} concluidas={concluido ? [0, 1, 2, 3, 4] : concluidas} onIrPara={concluido ? undefined : irPara}>
        <div key={concluido ? "fim" : etapa} className={cn(entrada, dentroDeJanela && "flex flex-1 flex-col")}>
          {concluido ? (
            <Sucesso tituloRef={titulo} email={d.email} onRecomecar={recomecar} />
          ) : (
            <>
              {etapa === 0 && (
                <EtapaDoCadastro
                  titulo="Primeiro, seu acesso."
                  explicacao="Informe os dados de quem será responsável pela conta e pelo contato com a plataforma."
                  tituloRef={titulo}
                  obrigatorios
                  resumoDeErros={resumo}
                  onSubmit={continuar}
                  lateral={
                    <LateralDaEtapa
                      icone={<UserRoundCog />}
                      titulo="Quem deve ser o responsável?"
                      paragrafos={["A pessoa que vai administrar a conta da loja: configurações, assinatura e cobrança."]}
                      nota="Seus dados pessoais não aparecem no perfil público da loja."
                    />
                  }
                  barra={barra()}
                >
                  <GradeDeCampos>
                    <CampoDoCadastro id={id("nome")} rotulo="Nome completo *" placeholder="Seu nome completo" autoComplete="name" maxLength={120} aria-required value={d.nome} onChange={(e) => mudar("nome", e.target.value)} erro={erros.nome} />
                    <CampoDeEmail id={id("email")} rotulo="E-mail de acesso *" maxLength={254} aria-required valor={d.email} onValorChange={(v) => mudar("email", v)} erro={erros.email} ajuda="Vamos enviar um link para confirmar que o e-mail é seu." />
                    <CampoDeTelefone
                      id={id("celular")}
                      rotulo="Celular *"
                      aria-required
                      valor={d.celular}
                      onValorChange={(v) => mudar("celular", v)}
                      erro={erros.celular}
                      ajuda="Usamos para avisos importantes da conta."
                      inteiro
                      whatsapp={{ marcado: d.celularWhatsapp, onMarcadoChange: (v) => mudar("celularWhatsapp", v) }}
                    />
                    {/* Senha e Confirmar senha lado a lado no computador, cada uma com a largura de um campo da grade. */}
                    <div className="col-span-full min-w-0">
                      <PasswordConfirm
                        lado

                        senha={d.senha}
                        confirmacao={d.confirmacao}
                        onSenhaChange={(v) => mudar("senha", v)}
                        onConfirmacaoChange={(v) => mudar("confirmacao", v)}
                        textos={{ senha: "Senha *", confirmar: "Confirmar senha *" }}
                        idSenha={id("senha")}
                        idConfirmacao={id("confirmacao")}
                        erroSenha={erros.senha}
                        erroConfirmacao={erros.confirmacao}
                      />
                    </div>
                  </GradeDeCampos>
                </EtapaDoCadastro>
              )}

              {etapa === 1 && (
                <EtapaDoCadastro
                  titulo="Agora, queremos conhecer sua loja."
                  explicacao="Comece pelas informações que identificam a loja e ajudam as pessoas a encontrá-la."
                  tituloRef={titulo}
                  obrigatorios
                  resumoDeErros={resumo}
                  onSubmit={continuar}
                  lateral={
                    <LateralDaEtapa
                      icone={<Store />}
                      tom="marca"
                     
                      titulo="Seu cadastro, sua vitrine."
                      paragrafos={["Nome, tipo, categorias, endereço e logo aparecem no perfil público da loja."]}
                      destaque="O CNPJ serve só para formalizar o cadastro e não aparece para o público."
                    />
                  }
                  barra={barra(() => irPara(0))}
                >
                  <div className="space-y-8">
                    <Grupo titulo="Identificação">
                      <GradeDeCampos>
                        <CampoDoCadastro id={id("loja")} rotulo="Nome da loja *" placeholder="Ex.: Ateliê Aurora" autoComplete="organization" maxLength={80} aria-required value={d.loja} onChange={(e) => mudar("loja", e.target.value)} erro={erros.loja} ajuda="Como os clientes conhecem a loja." />
                        <CampoDoCadastro
                          id={id("cnpj")}
                          rotulo={d.semCnpj ? "CNPJ" : "CNPJ *"}
                          placeholder="00.000.000/0000-00"
                          inputMode="numeric"
                          aria-required={!d.semCnpj}
                          disabled={d.semCnpj}
                          value={d.cnpj}
                          onChange={(e) => mudar("cnpj", mascaraCnpj(e.target.value))}
                          erro={d.semCnpj ? null : erros.cnpj}
                          depois={
                            <label className="flex w-fit cursor-pointer items-center gap-2 pt-1 text-body-sm leading-5 text-foreground">
                              <Checkbox checked={d.semCnpj} onCheckedChange={(v) => { mudar("semCnpj", v === true); if (v === true) mudar("cnpj", ""); }} />
                              Ainda não tenho CNPJ
                            </label>
                          }
                        />
                      </GradeDeCampos>
                      <div className="mt-6 min-w-0 space-y-2">
                        <p id={`${base}-tipo`} className="text-body-sm leading-5 font-semibold text-foreground">Tipo de loja *</p>
                        <SegmentedControl<Tipo> aria-labelledby={`${base}-tipo`} fullWidth="celular" options={TIPOS} value={d.tipo} onValueChange={(v) => mudar("tipo", v)} />
                      </div>
                    </Grupo>
                    <DivisorSuave />
                    <Grupo titulo="Categorias *" descricao="Escolha uma ou mais. Elas ajudam a loja a aparecer nas buscas certas.">
                      <div role="group" aria-label="Categorias" aria-describedby={erros.categorias ? `${base}-categorias-erro` : undefined} className="flex flex-wrap gap-2">
                        {CATEGORIAS.map((c, i) => (
                          <Chip
                            key={c}
                            id={i === 0 ? id("categorias") : undefined}
                            ativo={d.categorias.includes(c)}
                            onClick={() => mudar("categorias", d.categorias.includes(c) ? d.categorias.filter((x) => x !== c) : [...d.categorias, c])}
                          >
                            {c}
                          </Chip>
                        ))}
                      </div>
                      <p className="sr-only" aria-live="polite">{d.categorias.length ? `${d.categorias.length} selecionadas` : ""}</p>
                      {erros.categorias && <MensagemDeErro id={`${base}-categorias-erro`} className="mt-3">{erros.categorias}</MensagemDeErro>}
                    </Grupo>
                    <DivisorSuave />
                    <Grupo titulo="Endereço" descricao="Digite o CEP: preenchemos a rua, o bairro, a cidade e a UF.">
                      <GradeDeCampos>
                        <CampoDeCep
                          id={id("cep")}
                          rotulo="CEP *"
                          aria-required
                          inteiro
                          valor={d.cep}
                          onValorChange={(v) => mudar("cep", v)}
                          buscar={buscaDeExemplo}
                          onEndereco={preencherPeloCep}
                          erro={erros.cep}
                        />
                        <CampoDoCadastro rotulo="Rua" placeholder="Preenchida pelo CEP" autoComplete="address-line1" value={d.rua} onChange={(e) => mudar("rua", e.target.value)} />
                        <CampoDoCadastro id={id("numero")} rotulo="Número *" placeholder="Ex.: 120 ou s/n" aria-required value={d.numero} onChange={(e) => mudar("numero", e.target.value)} erro={erros.numero} />
                        <CampoDoCadastro rotulo="Complemento" placeholder="Ex.: Loja 2" autoComplete="address-line2" value={d.complemento} onChange={(e) => mudar("complemento", e.target.value)} />
                        <CampoDoCadastro rotulo="Bairro" placeholder="Preenchido pelo CEP" value={d.bairro} onChange={(e) => mudar("bairro", e.target.value)} />
                        <CamposDeUfECidade
                          idBase={base}
                          obrigatorio
                          uf={d.uf}
                          onUfChange={(v) => mudar("uf", v)}
                          cidade={d.cidade}
                          onCidadeChange={(v) => mudar("cidade", v)}
                          buscarCidades={cidadesDeExemplo}
                          erroUf={erros.uf}
                          erroCidade={erros.cidade}
                        />
                      </GradeDeCampos>
                    </Grupo>
                    <DivisorSuave />
                    <Grupo titulo="Presença online" descricao="Opcional. Você pode completar depois.">
                      <div className="flex min-w-0 flex-wrap items-start gap-x-6 gap-y-6">
                        <div className="space-y-2">
                          <p className="text-body-sm leading-5 font-semibold text-foreground">Logo da loja</p>
                          <ImageUpload value={d.logo} onChange={(_f, url) => mudar("logo", url)} label="Logo" size={112} maxSize={2 * 1024 * 1024} />
                        </div>
                        <div className="min-w-0 flex-[1_1_15rem]">
                          <GradeDeCampos>
                            <CampoDoCadastro rotulo="Instagram" placeholder="nomedaloja" icone={<AtSign />} autoCapitalize="none" spellCheck={false} value={d.instagram} onChange={(e) => mudar("instagram", e.target.value.replace(/^@/, ""))} ajuda="Sem o @." />
                            <CampoDeSite rotulo="Site" valor={d.site} onValorChange={(v) => mudar("site", v)} />
                          </GradeDeCampos>
                        </div>
                      </div>
                    </Grupo>
                  </div>
                </EtapaDoCadastro>
              )}

              {etapa === 2 && (
                <EtapaDoCadastro
                  titulo="Escolha como deseja crescer."
                  explicacao="Compare os planos e escolha o que combina com o momento da loja. Planos e preços desta página são exemplos."
                  tituloRef={titulo}
                  resumoDeErros={resumo}
                  onSubmit={continuar}
                  barra={barra(() => irPara(1))}
                >
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <p id={`${base}-periodo`} className="text-body-sm leading-5 font-semibold text-foreground">Cobrança</p>
                      <SegmentedControl<Periodo>
                        aria-labelledby={`${base}-periodo`}
                        size="sm"
                        fullWidth="celular"
                        options={[{ value: "mensal", label: "Mensal" }, { value: "anual", label: "Anual" }]}
                        value={d.periodo}
                        onValueChange={(v) => mudar("periodo", v)}
                      />
                    </div>
                    {/* Os cards de preço do template Planos e assinatura (CardDePreco), em modo rádio. */}
                    <div className="@container/planos">
                      <RadioGroup
                        aria-label="Planos"
                        aria-invalid={erros.plano ? true : undefined}
                        aria-describedby={erros.plano ? `${base}-plano-erro` : undefined}
                        value={d.plano}
                        onValueChange={(v) => mudar("plano", v)}
                        className="block"
                      >
                        {/* Cards lado a lado com a mesma altura (GradeDeCards); o card selecionado
                            (borda de 2 px e BrilhoDeSelecionado) funciona dentro da grade sem overflow-hidden. */}
                        <GradeDeCards className="gap-5 @min-[48rem]/planos:grid-cols-3">
                        {plans.map((p, i) => {
                          const Icone = p.icon;
                          return (
                            <CardDePreco
                              key={p.id}
                              selecao="radio"
                              valor={p.id}
                              idDaAcao={i === 0 ? id("plano") : undefined}
                              nome={p.name.pt}
                              descricao={p.desc.pt}
                              icone={<Icone aria-hidden />}
                              destaque={p.highlight}
                              paraQuem={p.forWhom?.pt}
                              recursos={pricingFeatures.map((f, j) => ({ texto: f.pt, incluido: j < p.included }))}
                              recursosAbertos={recursosAbertos}
                              onRecursosAbertosChange={setRecursosAbertos}
                              preco={PRECO_EXEMPLO}
                              periodo={d.periodo === "mensal" ? "/ mês · exemplo" : "/ ano · exemplo"}
                              selecionado={d.plano === p.id}
                            />
                          );
                        })}
                        </GradeDeCards>
                      </RadioGroup>
                    </div>
                    {erros.plano && <MensagemDeErro id={`${base}-plano-erro`}>{erros.plano}</MensagemDeErro>}
                    <Alert variant="info">
                      <Info aria-hidden />
                      <AlertTitle>Confira as condições do plano antes de escolher.</AlertTitle>
                      <AlertDescription>Você pode trocar de plano depois, pelo painel.</AlertDescription>
                    </Alert>
                  </div>
                </EtapaDoCadastro>
              )}

              {etapa === 3 && (
                <EtapaDoCadastro
                  titulo="Revise sua contratação."
                  explicacao="Confira os dados do responsável, da loja e o plano antes de seguir para o pagamento."
                  tituloRef={titulo}
                  resumoDeErros={resumo}
                  onSubmit={continuar}
                  lateral={<LateralDaEtapa icone={<ListChecks />} tom="marca" titulo="Tudo certo para continuar?" destaque="Encontrou algo errado? Use Editar para voltar à etapa. Nenhuma cobrança acontece nesta etapa." />}
                  barra={barra(() => irPara(2))}
                >
                  <ListaDeRevisao valoresAbertos={["responsavel", "loja", "plano"]}>
                    <BlocoDeRevisao valor="responsavel" titulo="01 · Responsável" nomeEtapa="Responsável" resumo={[d.nome, d.email]} onEditar={() => editar(0)}>
                      <LinhaDeDado rotulo="Nome" valor={d.nome} />
                      <LinhaDeDado rotulo="E-mail" valor={d.email} />
                      <LinhaDeDado rotulo="Celular" valor={d.celular ? `+55 ${d.celular}${d.celularWhatsapp ? " (WhatsApp)" : ""}` : undefined} />
                      <LinhaDeDado rotulo="Senha" valor={d.senha ? "Criada" : ""} />
                    </BlocoDeRevisao>
                    <BlocoDeRevisao valor="loja" titulo="02 · Dados da loja" nomeEtapa="Dados da loja" resumo={[d.loja, NOME_DO_TIPO[d.tipo]]} onEditar={() => editar(1)}>
                      <LinhaDeDado rotulo="Nome da loja" valor={d.loja} />
                      <LinhaDeDado rotulo="CNPJ" valor={d.semCnpj ? "Ainda não tem" : d.cnpj} />
                      <LinhaDeDado rotulo="Tipo" valor={NOME_DO_TIPO[d.tipo]} />
                      <LinhaDeDado rotulo="Categorias" valor={d.categorias.join(", ")} />
                      <LinhaDeDado rotulo="Endereço" valor={[d.rua, d.numero, d.complemento].filter(Boolean).join(", ")} className="@min-[30rem]/revisao:col-span-2" />
                      <LinhaDeDado rotulo="Bairro e cidade" valor={[d.bairro, [d.cidade, d.uf].filter(Boolean).join(" · ")].filter(Boolean).join(", ")} />
                      <LinhaDeDado rotulo="Instagram" valor={d.instagram && `@${d.instagram}`} />
                    </BlocoDeRevisao>
                    <BlocoDeRevisao valor="plano" titulo="03 · Plano" nomeEtapa="Plano" resumo={[nomeDoPlano, d.periodo === "mensal" ? "Mensal" : "Anual"]} onEditar={() => editar(2)}>
                      <LinhaDeDado rotulo="Plano" valor={nomeDoPlano} />
                      <LinhaDeDado rotulo="Cobrança" valor={`${d.periodo === "mensal" ? "Mensal" : "Anual"} · ${PRECO_EXEMPLO} (exemplo)`} />
                    </BlocoDeRevisao>
                  </ListaDeRevisao>
                  <div className="mt-6 space-y-2">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id={id("termos")}
                        checked={d.termos}
                        onCheckedChange={(v) => mudar("termos", v === true)}
                        aria-invalid={erros.termos ? true : undefined}
                        aria-describedby={erros.termos ? `${base}-termos-erro` : undefined}
                        className="mt-1"
                      />
                      <Label htmlFor={id("termos")} className="block text-body-sm font-normal leading-relaxed text-foreground">
                        Li e aceito os{" "}
                        <a href="#produto-cadastro" onClick={(e) => e.preventDefault()} className="rounded-sm font-semibold text-primary-text underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Termos de uso</a>{" "}
                        e a{" "}
                        <a href="#produto-cadastro" onClick={(e) => e.preventDefault()} className="rounded-sm font-semibold text-primary-text underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Política de privacidade</a>. *
                      </Label>
                    </div>
                    {erros.termos && <MensagemDeErro id={`${base}-termos-erro`} className="pl-8">{erros.termos}</MensagemDeErro>}
                  </div>
                </EtapaDoCadastro>
              )}

              {etapa === 4 && (
                <EtapaDoCadastro
                  titulo="Pagamento"
                  explicacao="Conclua a assinatura e prepare a sua loja para ser descoberta."
                  tituloRef={titulo}
                  obrigatorios={d.forma === "cartao" ? true : undefined}
                  resumoDeErros={resumo}
                  onSubmit={continuar}
                  lateral={
                    <LateralDaEtapa
                      icone={<Lock />}
                      titulo="Resumo da assinatura"
                      paragrafos={[`Plano ${nomeDoPlano ?? "a escolher"} · ${d.periodo === "mensal" ? "mensal" : "anual"}`, `Total: ${PRECO_EXEMPLO} (valor de exemplo)`]}
                      destaque="Demonstração: não digite dados reais de cartão."
                      tom="aviso"
                     
                    />
                  }
                  barra={barra(() => irPara(3), <>Confirmar assinatura <Check aria-hidden /></>, "Confirmando…")}
                >
                  <div className="space-y-6">
                    <div className="@container/formas">
                      <p id={`${base}-forma`} className="mb-2 text-body-sm leading-5 font-semibold text-foreground">Forma de pagamento</p>
                      <GrupoDeCartoesDeEscolha aria-labelledby={`${base}-forma`} colunas={2} value={d.forma} onValueChange={(v) => { mudar("forma", v as Forma); setErros({}); }}>
                        <CartaoDeEscolha id={`${base}-forma-cartao`} valor="cartao" icone={<CreditCard />} titulo="Cartão de crédito" descricao="Cobrança automática a cada período." />
                        <CartaoDeEscolha id={`${base}-forma-pix`} valor="pix" icone={<QrCode />} titulo="Pix" descricao="Pagamento na hora, pelo app do banco." />
                      </GrupoDeCartoesDeEscolha>
                    </div>
                    {d.forma === "cartao" ? (
                      <GradeDeCampos>
                        <CampoDoCadastro inteiro id={id("cartaoNumero")} rotulo="Número do cartão *" placeholder="0000 0000 0000 0000" inputMode="numeric" autoComplete="off" icone={<CreditCard />} aria-required value={d.cartaoNumero} onChange={(e) => mudar("cartaoNumero", mascaraCartao(e.target.value))} erro={erros.cartaoNumero} />
                        <CampoDoCadastro inteiro id={id("cartaoNome")} rotulo="Nome impresso no cartão *" placeholder="Como aparece no cartão" autoComplete="off" aria-required value={d.cartaoNome} onChange={(e) => mudar("cartaoNome", e.target.value)} erro={erros.cartaoNome} />
                        <CampoDoCadastro id={id("validade")} rotulo="Validade *" placeholder="MM/AA" inputMode="numeric" autoComplete="off" aria-required value={d.validade} onChange={(e) => mudar("validade", mascaraValidade(e.target.value))} erro={erros.validade} />
                        <CampoDoCadastro id={id("cvv")} rotulo="Código de segurança *" placeholder="3 ou 4 números" inputMode="numeric" autoComplete="off" aria-required maxLength={4} value={d.cvv} onChange={(e) => mudar("cvv", digitos(e.target.value))} erro={erros.cvv} ajuda="No verso do cartão." />
                      </GradeDeCampos>
                    ) : (
                      <Alert variant="info">
                        <QrCode aria-hidden />
                        <AlertTitle>O QR Code aparece depois de confirmar.</AlertTitle>
                        <AlertDescription>Você paga pelo app do banco, com o QR Code ou o código copia e cola. A assinatura começa quando o pagamento é confirmado.</AlertDescription>
                      </Alert>
                    )}
                    <p role="status" className="sr-only">{salvando ? "Confirmando a assinatura…" : ""}</p>
                  </div>
                </EtapaDoCadastro>
              )}
            </>
          )}
        </div>
      </MolduraDoCadastro>
    </div>
  );
}

/* ── Tela de sucesso: a própria EtapaDoCadastro, com Alerta de sucesso, itens de ação e a barra da etapa ── */
function Sucesso({ tituloRef, email, onRecomecar }: { tituloRef: React.Ref<HTMLHeadingElement>; email: string; onRecomecar: () => void }) {
  const passos = [
    { icone: <MailCheck />, titulo: "Confirme seu e-mail", texto: email ? `Enviamos o link para ${email}.` : "Enviamos um link para o e-mail de acesso." },
    { icone: <Camera />, titulo: "Complete o perfil da loja", texto: "Horário, fotos e uma descrição curta." },
    { icone: <Shirt />, titulo: "Publique suas primeiras peças", texto: "Elas passam a aparecer nas buscas da região." },
  ];
  return (
    <div data-sucesso className="in-data-[janela]:flex in-data-[janela]:flex-1 in-data-[janela]:flex-col">
      <EtapaDoCadastro
        titulo="Pronto! Sua loja está cadastrada."
        explicacao="Agora faltam poucos passos para ela ser descoberta."
        tituloRef={tituloRef}
        onSubmit={(e) => e.preventDefault()}
        barra={
          <BarraDaEtapa>
            <Button type="button" variant="outline" size="lg" onClick={onRecomecar}><RotateCcw aria-hidden /> Recomeçar a demonstração</Button>
            <Button type="submit" size="lg">Ir para o painel <ArrowRight aria-hidden /></Button>
          </BarraDaEtapa>
        }
      >
        <div className="space-y-6">
          <Alert variant="success" className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-[var(--duration-slow)] motion-safe:ease-[var(--ease-back)]">
            <CheckCircle2 aria-hidden />
            <AlertTitle>Assinatura confirmada</AlertTitle>
            <AlertDescription>Demonstração: nada foi gravado nem cobrado.</AlertDescription>
          </Alert>
          <section aria-labelledby="proximos-passos-cadastro" className="space-y-3">
            <Heading id="proximos-passos-cadastro" level={3} size="card">Próximos passos</Heading>
            <ul className="grid gap-2">
              {passos.map((p) => (
                <li key={p.titulo}>
                  <ItemDeAcao midia={p.icone} titulo={p.titulo} descricao={p.texto} onClick={(e) => e.preventDefault()} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </EtapaDoCadastro>
    </div>
  );
}

/* ── Combinações: quais componentes cada etapa usa e por quê ── */
type Peca = { nome: string; por: string; secao?: string; ancora?: string };
const COMBINACOES: { etapa: string; titulo: string; formula: string; pecas: Peca[] }[] = [
  {
    etapa: "01", titulo: "Responsável", formula: "Campos + Senha com confirmação + Coluna lateral com Nota",
    pecas: [
      { nome: "Campo de texto (CampoDoCadastro)", por: "Rótulo, ajuda e erro ligados ao campo; celular com máscara.", secao: "buttons", ancora: "inputs" },
      { nome: "Senha com confirmação (PasswordConfirm)", por: "Força, dicas com check e confirmação em tempo real.", secao: "buttons", ancora: "password" },
      { nome: "Coluna lateral (LateralDaEtapa): Ícone com base + texto", por: "Explica para que servem os dados, sem tirar o foco do formulário.", secao: "icons", ancora: "icon-base" },
      { nome: "Nota (observação)", por: "“Seus dados pessoais não aparecem no perfil público da loja.” é uma explicação, não um aviso: vai na Nota (propriedade nota).", secao: "feedback", ancora: "nota" },
    ],
  },
  {
    etapa: "02", titulo: "Dados da loja", formula: "Campos + caixa de seleção + Controle segmentado + chips + Upload + Coluna lateral com Alerta",
    pecas: [
      { nome: "Caixa de seleção", por: "“Ainda não tenho CNPJ” desativa o campo, sem esconder a regra.", secao: "buttons", ancora: "inputs" },
      { nome: "Controle segmentado", por: "Três opções curtas e exclusivas: Loja, Brechó ou Os dois.", secao: "buttons", ancora: "segmented" },
      { nome: "Chips filtráveis", por: "Várias categorias ao mesmo tempo, com check.", secao: "badges", ancora: "badges" },
      { nome: "Campo com ícone", por: "CEP, Instagram e site reconhecidos pelo ícone.", secao: "buttons", ancora: "inputs" },
      { nome: "Imagem única (ImageUpload)", por: "Logo com prévia, troca e remoção.", secao: "upload", ancora: "upload-image" },
      { nome: "Coluna lateral com Alerta (info)", por: "Destaca que o CNPJ não aparece para o público (propriedade destaque).", secao: "feedback", ancora: "alerts" },
    ],
  },
  {
    etapa: "03", titulo: "Plano", formula: "Cards de preço + Controle segmentado + Alerta",
    pecas: [
      { nome: "Card de preço (CardDePreco)", por: "O mesmo card do template Planos e assinatura, em modo rádio: um plano por vez.", secao: "templates", ancora: "template-dashboard" },
      { nome: "Controle segmentado", por: "Mensal ou anual muda o período de todos os cards.", secao: "buttons", ancora: "segmented" },
      { nome: "Alerta (info)", por: "Um aviso tranquiliza antes da escolha.", secao: "feedback", ancora: "alerts" },
    ],
  },
  {
    etapa: "04", titulo: "Revisão", formula: "Lista de revisão (Accordion) + Editar por bloco + caixa de seleção com links + Coluna lateral com Alerta",
    pecas: [
      { nome: "ListaDeRevisao e BlocoDeRevisao", por: "Um bloco por etapa; Editar volta e retorna à revisão.", secao: "overlays", ancora: "accordion" },
      { nome: "Caixa de seleção com links", por: "Aceite dos termos, obrigatório e com erro no padrão.", secao: "buttons", ancora: "inputs" },
      { nome: "Coluna lateral com Alerta (info)", por: "Lembra que dá para voltar com Editar e que nada é cobrado nesta etapa.", secao: "feedback", ancora: "alerts" },
    ],
  },
  {
    etapa: "05", titulo: "Pagamento", formula: "Cartões de escolha + campos com máscara + Alertas + carregando e sucesso",
    pecas: [
      { nome: "Cartões de escolha (CartaoDeEscolha)", por: "Cartão de crédito ou Pix: ícone, título, uma frase e o rádio; a escolhida fica com a borda na primária.", secao: "buttons", ancora: "cartoes-de-escolha" },
      { nome: "Alerta (info) e coluna lateral com Alerta (aviso)", por: "Explica o Pix e avisa que é demonstração.", secao: "feedback", ancora: "alerts" },
      { nome: "Barra da etapa carregando", por: "Confirmando… com o botão desativado.", secao: "motion", ancora: "micro" },
      { nome: "Sucesso: Alerta de sucesso + Itens de ação", por: "Confirmação e os próximos passos, na mesma moldura.", secao: "badges", ancora: "listas-painel" },
    ],
  },
  {
    etapa: "✓", titulo: "Em todas as etapas", formula: "Stepper + erros só embaixo dos campos",
    pecas: [
      { nome: "Stepper", por: "Nomes inteiros quando cabem; senão, “Etapa X de N” e os números.", secao: "stepper", ancora: "stepper-demo" },
      { nome: "Erro no campo", por: "aria-invalid, texto com ícone e foco no primeiro erro.", secao: "buttons", ancora: "inputs" },
      { nome: "Aviso para o leitor de tela (AnuncioDeErros)", por: "Diz quantos campos conferir, sem aparecer na tela: cada erro fica só embaixo do seu campo, mesmo com 2 ou mais.", secao: "overlays", ancora: "mensagem-abaixo" },
      { nome: "Tokens de movimento", por: "Entrada de cada etapa e do sucesso; parados com menos movimento.", secao: "motion", ancora: "motion-tokens" },
    ],
  },
];

export function CombinacoesDoCadastro() {
  return (
    // GradeDeCards do DS: lado a lado com a mesma altura; se o conteúdo for muito diferente, vira lista
    <div className="min-w-0">
      <GradeDeCards role="list" colunas={{ base: 1, md: 2, xl: 3 }} className="gap-3">
        {COMBINACOES.map((c) => (
          <div role="listitem" key={c.titulo} className="min-w-0 rounded-xl border border-border bg-card p-5">
            <div className="flex items-start gap-3">
              <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-body-sm font-extrabold tabular-nums text-[var(--graphite-600)]">{c.etapa}</span>
              <div className="min-w-0 flex-1">
                <h4 className="text-body font-bold text-foreground">{c.titulo}</h4>
                <p className="mt-1 text-body-sm leading-snug text-muted-foreground">{c.formula}</p>
              </div>
            </div>
            <ul className="mt-4 space-y-3 border-t border-border pt-4">
              {c.pecas.map((p) => (
                <li key={p.nome} className="min-w-0 text-body-sm leading-snug">
                  {p.secao ? (
                    <button
                      type="button"
                      onClick={() => navegarPara(p.secao!, p.ancora)}
                      className="rounded-sm text-left font-semibold text-primary-text underline decoration-primary/30 underline-offset-4 transition-colors duration-[var(--duration-fast)] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {p.nome}
                    </button>
                  ) : (
                    <span className="font-semibold text-foreground">{p.nome}</span>
                  )}
                  <span className="block text-muted-foreground">{p.por}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </GradeDeCards>
    </div>
  );
}
