import React, { useEffect, useId, useRef, useState } from "react";
import {
  Bell, Building2, Clock, FileText, Monitor, Smartphone, Tablet, ClipboardCheck, Footprints, Layers, ListChecks, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, UserRound, Users, UsersRound, Lightbulb,
} from "lucide-react";
import { useI18n } from "../../i18n";
import { cn } from "../ui/utils";
import { Stepper, StepperAcordeao, type StepperEtapa, type StepperVariante } from "../ui/stepper";
import { ExclamationMark } from "../ui/icones-complementares";
import { MolduraDoCadastro, EtapaDoCadastro, BarraDaEtapa, LateralDaEtapa, ListaDeRevisao, BlocoDeRevisao, LinhaDeDado } from "../ui/cadastro-lojista";
import { AnuncioDeErros, Campo, GradeDeCampos, irAoPrimeiroErro } from "../ui/campo";
import { CampoDeCep, CamposDeUfECidade } from "../ui/campos-de-formulario";
import { GrupoDeCartoesDeEscolha, CartaoDeEscolha } from "../ui/cartao-de-escolha";
import { EstadoFinal } from "../ui/estado-vazio";
import { Button } from "../ui/button";
import { AlertaComAcao } from "../ui/alerta-com-acao";
import { SegmentedControl } from "../ui/segmented-control";
import { GradeDeCards } from "../ui/grade-de-cards";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Callout, DataTable, DoDont, Mono, PrincipleGrid } from "./shared/Guidance";
import { SectionHeader } from "./shared/SectionHeader";
import { CodeBlock, ShowcaseCard } from "./shared/SectionBlock";
import { MolduraCelular } from "./shared/MolduraCelular";

/* Etapas (Stepper): o componente padronizado, os estados, os controles, a responsividade, os quatro modelos e a área de
   conteúdo. Todos os dados são de exemplo (fictícios). A mesma página nos dois design systems. */

type Modelo = StepperVariante | "acordeao";
type T = (en: string, pt: string) => string;
/** Etapa dos exemplos, com o que foi preenchido nela (usado só na etapa Revisão; o Stepper não mostra o que foi preenchido). */
type EtapaDoExemplo = StepperEtapa & { resumo?: string };

/* ── Dados de exemplo ─────────────────────────────────────────────── */
function etapasDeExemplo(t: T): EtapaDoExemplo[] {
  return [
    { titulo: t("Your details", "Seus dados"), descricao: t("Name and contact", "Nome e contato"), icone: <UserRound />, resumo: "Ana Souza · ana@exemplo.com" },
    { titulo: t("Company", "Empresa"), descricao: t("Name and team size", "Nome e tamanho da equipe"), icone: <Building2 />, resumo: t("Ateliê Exemplo · 2 to 5 people", "Ateliê Exemplo · 2 a 5 pessoas"), contexto: t("We are checking the details.", "Estamos conferindo os dados.") },
    { titulo: t("Address", "Endereço"), descricao: t("Where you work", "Onde você atende"), icone: <MapPin />, resumo: t("Rua Exemplo, 100 · Centro", "Rua Exemplo, 100 · Centro"), contexto: t("The address was not saved.", "O endereço não foi salvo.") },
    { titulo: t("Preferences", "Preferências"), descricao: t("How we reach you", "Como falamos com você"), icone: <Bell />, resumo: t("Notices by e-mail", "Avisos por e-mail") },
    { titulo: t("Review", "Revisão"), descricao: t("Check before sending", "Confira antes de enviar"), icone: <ClipboardCheck /> },
  ];
}

/** Contexto breve da etapa de empresa quando ela precisa de atenção (nos exemplos de todos os estados). */
const empresaComAtencao = (t: T, e: EtapaDoExemplo): EtapaDoExemplo => ({ ...e, contexto: t("Check the company name.", "Confira o nome da empresa.") });

/** Seis etapas para mostrar os seis estados de uma vez (preenchida, em alerta, em análise, em preenchimento, a preencher e
 *  bloqueada). Nomes
 *  curtos, para as seis abas caberem com a mesma largura no computador. */
function etapasDosEstados(t: T): EtapaDoExemplo[] {
  const [dados, empresa, endereco, preferencias, revisao] = etapasDeExemplo(t);
  const anexos: EtapaDoExemplo = { titulo: t("Files", "Anexos"), descricao: t("Proof of address", "Comprovante de endereço"), icone: <FileText />, resumo: t("proof.pdf · under review", "comprovante.pdf · em análise"), contexto: t("The proof is under review.", "O comprovante está em análise.") };
  return [{ ...dados!, titulo: t("Details", "Dados") }, empresaComAtencao(t, empresa!), anexos, endereco!, { ...preferencias!, titulo: t("Notices", "Avisos") }, { ...revisao!, contexto: t("It opens after the previous steps.", "Abre depois das etapas anteriores.") }];
}
/** Etapa de cada uma das seis (a de documentos não tem campos no exemplo). */
const indiceDoExemplo = [0, 1, -1, 2, 3, 4];

/** Entrada dos avisos da etapa: esmaecer e descer um pouco; sem animação com "menos movimento". */
const entradaDoAviso = "animate-in fade-in slide-in-from-top-2 duration-[var(--duration-slow)] ease-[var(--ease-snappy)] motion-reduce:animate-none";

/** Os dois avisos de exemplo, ambos sobre a etapa inteira (nunca sobre um campo; o erro de um campo fica embaixo dele):
 *  erro com o "!" (a etapa que precisa de atenção) e aviso com o relógio (a etapa que está aguardando). */
function AvisosDoExemplo({ erro, espera, onFecharErro, onFecharEspera }: { erro: boolean; espera: boolean; onFecharErro: () => void; onFecharEspera: () => void }) {
  const { t } = useI18n();
  if (!erro && !espera) return null;
  return (
    <>
      {erro && (
        <AlertaComAcao tom="erro" icone={<ExclamationMark strokeWidth={3} />} titulo={t("We could not save the address", "Não conseguimos salvar o endereço")} onFechar={onFecharErro} rotuloFechar={t("Close notice", "Fechar aviso")} className={entradaDoAviso}>
          {t("Your answers are still here. You can keep going; we will try again in a moment (example).", "Suas respostas continuam aqui. Você pode seguir; tentamos de novo em instantes (exemplo).")}
        </AlertaComAcao>
      )}
      {espera && (
        <AlertaComAcao tom="aviso" icone={<Clock />} titulo={t("We are checking your company", "Estamos conferindo os dados da empresa")} onFechar={onFecharEspera} rotuloFechar={t("Close notice", "Fechar aviso")} className={entradaDoAviso}>
          {t("It takes up to 1 business day (example). You can continue meanwhile.", "Leva até 1 dia útil (exemplo). Você pode continuar enquanto isso.")}
        </AlertaComAcao>
      )}
    </>
  );
}

function perguntas(t: T) {
  return [
    { titulo: t("What should we call you?", "Como podemos chamar você?"), explicacao: t("We use your name and e-mail only to talk about this sign-up.", "Usamos seu nome e e-mail só para falar sobre este cadastro.") },
    { titulo: t("Tell us about your company", "Conte sobre a sua empresa"), explicacao: t("This helps us suggest what fits the size of your team.", "Isso ajuda a sugerir o que combina com o tamanho da sua equipe.") },
    { titulo: t("Where do you work?", "Onde você atende?"), explicacao: t("The address appears only to people you choose.", "O endereço aparece só para quem você escolher.") },
    { titulo: t("How would you like to hear from us?", "Como prefere receber os avisos?"), explicacao: t("You can change this whenever you like.", "Dá para mudar quando quiser.") },
    { titulo: t("Check before sending", "Confira antes de enviar"), explicacao: t("Open each block to see what you filled in. Edit takes you back to the step.", "Abra cada bloco para ver o que preencheu. Editar leva de volta à etapa.") },
  ];
}

/** CEP e número do exemplo, cada um com o erro embaixo do próprio campo (Campo com erro), na própria etapa. */
/* CEP e UF + Cidade do DS (ui/campos-de-formulario), com valores de exemplo e sem consultar nenhum serviço. */
function CepDoExemplo() {
  const [cep, setCep] = useState("00000-000");
  return <CampoDeCep rotulo="CEP" obrigatorio valor={cep} onValorChange={setCep} />;
}
const cidadesDoExemplo = (uf: string) => Promise.resolve(["Cidade Exemplo", "Vila Exemplo", `Outra Cidade (${uf})`]);
function UfECidadeDoExemplo() {
  const [uf, setUf] = useState("PR");
  const [cidade, setCidade] = useState("Cidade Exemplo");
  return <CamposDeUfECidade obrigatorio uf={uf} onUfChange={setUf} cidade={cidade} onCidadeChange={setCidade} buscarCidades={cidadesDoExemplo} />;
}

type EnderecoDoExemplo = { cep: string; numero: string; erroCep?: string; erroNumero?: string; onCep: (v: string) => void; onNumero: (v: string) => void };

/** Campos de cada etapa: só componentes do DS (Campo, GradeDeCampos, cartões de escolha, lista de revisão). */
function CamposDaEtapa({ indice, longo = false, onIrPara, endereco }: { indice: number; longo?: boolean; onIrPara?: (i: number) => void; endereco?: EnderecoDoExemplo }) {
  const { t } = useI18n();
  const etapas = etapasDeExemplo(t);
  if (indice === 0)
    return (
      <GradeDeCampos>
        <Campo rotulo={t("Full name", "Nome completo")} obrigatorio defaultValue="Ana Souza" autoComplete="name" inteiro />
        <Campo rotulo="E-mail" type="email" obrigatorio defaultValue="ana@exemplo.com" icone={<Mail />} autoComplete="email" />
        <Campo rotulo={t("Phone", "Celular")} type="tel" opcional placeholder="(00) 00000-0000" icone={<Phone />} autoComplete="tel" />
      </GradeDeCampos>
    );
  if (indice === 1)
    return (
      <div className="space-y-8">
        <Campo rotulo={t("Company name", "Nome da empresa")} obrigatorio defaultValue="Ateliê Exemplo" />
        <fieldset className="min-w-0">
          <legend className="mb-3 text-body-sm font-semibold text-foreground">{t("How many people work with you?", "Quantas pessoas trabalham com você?")}</legend>
          <GrupoDeCartoesDeEscolha defaultValue="pequena" colunas={2}>
            <CartaoDeEscolha valor="so-eu" titulo={t("Just me", "Só eu")} descricao={t("I run everything myself.", "Cuido de tudo sozinha ou sozinho.")} icone={<UserRound />} />
            <CartaoDeEscolha valor="pequena" titulo={t("2 to 5 people", "2 a 5 pessoas")} descricao={t("A small team.", "Uma equipe pequena.")} icone={<Users />} />
            <CartaoDeEscolha valor="maior" titulo={t("6 or more", "6 ou mais")} descricao={t("Several areas or shifts.", "Várias áreas ou turnos.")} icone={<UsersRound />} />
          </GrupoDeCartoesDeEscolha>
        </fieldset>
      </div>
    );
  if (indice === 2)
    return (
      <GradeDeCampos>
        {endereco ? (
          <>
            <CampoDeCep rotulo={t("CEP", "CEP")} obrigatorio valor={endereco.cep} onValorChange={endereco.onCep} erro={endereco.erroCep} />
            <Campo rotulo={t("Number", "Número")} obrigatorio value={endereco.numero} onChange={(e) => endereco.onNumero(e.target.value)} erro={endereco.erroNumero} inputMode="numeric" />
          </>
        ) : (
          <>
            <CepDoExemplo />
            <Campo rotulo={t("Number", "Número")} obrigatorio defaultValue="100" inputMode="numeric" />
          </>
        )}
        <Campo rotulo={t("Street", "Rua")} obrigatorio defaultValue="Rua Exemplo" inteiro />
        <Campo rotulo={t("District", "Bairro")} obrigatorio defaultValue="Centro" />
        <Campo rotulo={t("Complement", "Complemento")} opcional placeholder={t("Room, floor", "Sala, andar")} />
        {longo && (
          <>
            <UfECidadeDoExemplo />
            <Campo rotulo={t("Landmark", "Ponto de referência")} opcional inteiro ajuda={t("Helps people find you.", "Ajuda a encontrar você.")} />
            <Campo rotulo={t("Opening hours", "Horário de atendimento")} opcional inteiro placeholder={t("Mon to Fri, 9am to 6pm", "Seg. a sex., 9h às 18h")} />
          </>
        )}
      </GradeDeCampos>
    );
  if (indice === 3)
    return (
      <fieldset className="min-w-0">
        <legend className="mb-3 text-body-sm font-semibold text-foreground">{t("Choose one channel", "Escolha um canal")}</legend>
        <GrupoDeCartoesDeEscolha defaultValue="email">
          <CartaoDeEscolha valor="email" titulo="E-mail" descricao={t("A summary once a week.", "Um resumo por semana.")} icone={<Mail />} />
          <CartaoDeEscolha valor="mensagem" titulo={t("Message", "Mensagem")} descricao={t("Only what is urgent.", "Só o que for urgente.")} icone={<MessageCircle />} />
          <CartaoDeEscolha valor="ligacao" titulo={t("Call", "Ligação")} descricao={t("We call when needed.", "Ligamos quando precisar.")} icone={<Phone />} />
        </GrupoDeCartoesDeEscolha>
      </fieldset>
    );
  return (
    <ListaDeRevisao valoresAbertos={["e0"]}>
      {etapas.slice(0, 4).map((e, i) => (
        <BlocoDeRevisao key={i} valor={`e${i}`} titulo={`0${i + 1} · ${e.titulo}`} nomeEtapa={e.titulo} resumo={[e.resumo]} onEditar={onIrPara ? () => onIrPara(i) : undefined}>
          <LinhaDeDado rotulo={t("Summary", "Resumo")} valor={e.resumo} />
          <LinhaDeDado rotulo={t("Step", "Etapa")} valor={e.descricao} />
        </BlocoDeRevisao>
      ))}
    </ListaDeRevisao>
  );
}

/* ── Fluxo de exemplo (um por modelo) ────────────────────────────── */
function FluxoDeExemplo({ modelo, rotulo, longo = true, inicio = 0 }: { modelo: Modelo; rotulo: string; longo?: boolean; inicio?: number }) {
  const { t } = useI18n();
  const etapas = etapasDeExemplo(t);
  const textos = perguntas(t);
  const [atual, setAtual] = useState(inicio);
  const [feitas, setFeitas] = useState<number[]>(() => Array.from({ length: inicio }, (_, i) => i));
  // Avisos (fora do acordeão): ao sair de Empresa, ela fica aguardando (aviso âmbar); ao sair de Endereço, ela precisa de
  // atenção (aviso vermelho: o endereço não foi salvo, uma situação da etapa). Os avisos ficam nas etapas seguintes até
  // a pessoa fechar. O CEP não encontrado e o número vazio são erros de campo: cada um aparece só embaixo do seu campo,
  // mesmo os dois juntos (sem resumo no topo), o foco vai ao primeiro e a etapa não avança.
  const comAvisos = modelo !== "acordeao";
  const [cep, setCep] = useState("00000-000");
  const [erroCep, setErroCep] = useState<string | undefined>();
  const [numero, setNumero] = useState("");
  const [erroNumero, setErroNumero] = useState<string | undefined>();
  const [tentativa, setTentativa] = useState(0);
  const formRef = useRef<HTMLDivElement>(null);
  const [espera, setEspera] = useState<number[]>([]);
  const [atencao, setAtencao] = useState<number[]>([]);
  const [avisoErro, setAvisoErro] = useState(false);
  const [avisoEspera, setAvisoEspera] = useState(false);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const primeira = useRef(true);
  const ultima = etapas.length - 1;
  const fim = atual > ultima;
  const idDoFormulario = useId();

  // A cada troca de etapa, o foco vai ao título da etapa (o leitor de tela anuncia a nova etapa) e a etapa volta à vista.
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    if (modelo === "acordeao") return; // o acordeão cuida do próprio foco
    const el = tituloRef.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    if (el.getBoundingClientRect().top < 96) el.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [atual, modelo]);

  const avancar = (e: React.FormEvent) => {
    e.preventDefault();
    if (comAvisos && atual === 2) {
      const digitos = cep.replace(/\D/g, "");
      const problema = digitos.length !== 8 ? t("Type the 8 digits of the postcode.", "Digite os 8 números do CEP.") : digitos === "00000000" ? t("We could not find this postcode. Check the numbers.", "Não encontramos este CEP. Confira os números.") : undefined;
      const semNumero = numero.trim() ? undefined : t("Type the number of the address.", "Digite o número do endereço.");
      if (problema || semNumero) {
        setErroCep(problema);
        setErroNumero(semNumero);
        setTentativa((v) => v + 1);
        // Depois que os erros aparecem, a tela e o foco vão ao primeiro campo com erro.
        requestAnimationFrame(() => irAoPrimeiroErro(formRef.current));
        return;
      }
    }
    setFeitas((f) => (f.includes(atual) ? f : [...f, atual]));
    if (comAvisos && atual === 1 && !espera.includes(1)) { setEspera((l) => [...l, 1]); setAvisoEspera(true); }
    if (comAvisos && atual === 2 && !atencao.includes(2)) { setAtencao((l) => [...l, 2]); setAvisoErro(true); }
    setAtual((a) => a + 1);
  };
  const voltar = () => setAtual((a) => Math.max(0, a - 1));
  const recomecar = () => { setFeitas([]); setEspera([]); setAtencao([]); setAvisoErro(false); setAvisoEspera(false); setCep("00000-000"); setErroCep(undefined); setNumero(""); setErroNumero(undefined); setAtual(0); };
  const campos: EnderecoDoExemplo | undefined = comAvisos
    ? { cep, numero, erroCep, erroNumero, onCep: (v) => { setCep(v); setErroCep(undefined); }, onNumero: (v) => { setNumero(v); setErroNumero(undefined); } }
    : undefined;
  const quantosErros = atual === 2 ? [erroCep, erroNumero].filter(Boolean).length : 0;
  // Ao fechar um aviso, o foco volta ao título da etapa (o botão Fechar some).
  const fechar = (setar: (v: boolean) => void) => () => { setar(false); tituloRef.current?.focus({ preventScroll: true }); };
  const barra = (
    <BarraDaEtapa
      onVoltar={atual > 0 ? voltar : undefined}
      rotuloContinuar={atual === ultima ? t("Send", "Enviar") : undefined}
    />
  );
  const final = (
    <div className="px-4 py-10 @min-[40rem]/moldura:px-8">
      <EstadoFinal
        titulo={t("Sign-up sent", "Cadastro enviado")}
        descricao={t("This is an example: nothing was saved. In a real flow, say what happens next and when.", "Isto é um exemplo: nada foi salvo. Num fluxo de verdade, diga o que acontece depois e quando.")}
        acoes={<Button variant="secondary" onClick={recomecar}>{t("Start again", "Recomeçar")}</Button>}
        focarAoAparecer={!primeira.current}
      />
    </div>
  );

  if (modelo === "acordeao") {
    return (
      <div className="@container/moldura space-y-3">
        <StepperAcordeao
          etapas={etapas}
          atual={atual}
          concluidas={feitas}
          onIrPara={setAtual}
          rotulo={rotulo}
          acoes={{ onVoltar: atual > 0 ? voltar : undefined, formulario: idDoFormulario, rotuloSalvar: atual === ultima ? t("Send", "Enviar") : undefined }}
        >
          <form id={idDoFormulario} onSubmit={avancar} noValidate className="p-4 @min-[40rem]/etapa:p-6">
            {textos[atual] && <p className="mb-6 max-w-2xl text-body-sm leading-relaxed text-muted-foreground">{textos[atual]!.explicacao}</p>}
            <CamposDaEtapa indice={atual} longo={longo} onIrPara={setAtual} />
          </form>
        </StepperAcordeao>
        {fim && <div className="rounded-xl border border-border bg-card">{final}</div>}
      </div>
    );
  }

  return (
    <MolduraDoCadastro
      variante={modelo}
      etapas={etapas}
      atual={atual}
      concluidas={feitas}
      comAtencao={atencao}
      aguardando={espera}
      onIrPara={setAtual}
      rotulo={rotulo}
      tituloDaLista={t("Sign-up", "Cadastro")}
      aviso={!fim && (avisoErro || avisoEspera) ? <AvisosDoExemplo erro={avisoErro} espera={avisoEspera} onFecharErro={fechar(setAvisoErro)} onFecharEspera={fechar(setAvisoEspera)} /> : undefined}
    >
      {fim ? final : (
        <EtapaDoCadastro
          key={atual}
          titulo={textos[atual]!.titulo}
          explicacao={textos[atual]!.explicacao}
          tituloRef={tituloRef}
          obrigatorios={atual < 4 ? t("Campo(s) marcado(s) com (*) são obrigatório(s).", "Campo(s) marcado(s) com (*) são obrigatório(s).") : undefined}
          barra={barra}
          onSubmit={avancar}
        >
          <div ref={formRef}>
            <CamposDaEtapa indice={atual} longo={longo} onIrPara={setAtual} endereco={campos} />
          </div>
          {comAvisos && <AnuncioDeErros quantidade={quantosErros} vez={tentativa} textos={{ um: t("Check the field marked in red.", "Confira o campo marcado em vermelho."), varios: (n) => t(`Check ${n} fields marked in red.`, `Confira ${n} campos marcados em vermelho.`) }} />}
        </EtapaDoCadastro>
      )}
    </MolduraDoCadastro>
  );
}

/* ── Controles: os estados da barra ───────────────────────────────── */
function BarraDeExemplo({ rotulo, children }: { rotulo: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="mb-2 text-body-sm font-semibold text-foreground">{rotulo}</p>
      <form onSubmit={(e) => e.preventDefault()} className="@container/etapa rounded-xl border border-border bg-card pt-8">
        {children}
      </form>
    </div>
  );
}

/* ── Estados e largura de um modelo ───────────────────────────────── */
type Tela = "celular" | "tablet" | "computador";

/** Mostra o exemplo na largura do aparelho escolhido: 360 px no celular, 720 px no tablet e o espaço todo no computador
 *  (1024 px quando o espaço é menor que um computador). Quando o espaço é menor que essa largura (por exemplo, Computador
 *  escolhido no celular), o exemplo é montado na largura do aparelho e reduzido para caber, para mostrar o formato certo.
 *  As mensagens de estado que só aparecem no celular seguem o aparelho escolhido, não a tela de quem está vendo. */
function TelaDoExemplo({ tela, children }: { tela: Tela; children: React.ReactNode }) {
  const foraRef = useRef<HTMLDivElement>(null);
  const dentroRef = useRef<HTMLDivElement>(null);
  const [espaco, setEspaco] = useState(0);
  const [altura, setAltura] = useState(0);
  useEffect(() => {
    const fora = foraRef.current;
    const dentro = dentroRef.current;
    if (!fora || !dentro) return;
    const medir = () => {
      setEspaco(fora.clientWidth);
      setAltura(dentro.offsetHeight);
    };
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(fora);
    observador.observe(dentro);
    return () => observador.disconnect();
  }, []);
  const alvo = tela === "celular" ? 360 : tela === "tablet" ? 720 : espaco >= 768 ? espaco : 1024;
  const escala = espaco > 0 && alvo > espaco ? espaco / alvo : 1;
  const reduzido = escala < 1;
  return (
    <div
      ref={foraRef}
      className={cn(
        "mt-6",
        reduzido && "overflow-hidden",
        tela === "celular" ? "[&_[data-slot=stepper-mensagem]]:!flex" : "[&_[data-slot=stepper-mensagem]]:!hidden",
      )}
      style={{ height: reduzido ? Math.ceil(altura * escala) : undefined }}
    >
      <div
        ref={dentroRef}
        className={cn("transition-[width] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none", reduzido ? "origin-top-left" : "mx-auto")}
        style={{ width: espaco ? alvo : "100%", transform: reduzido ? `scale(${escala})` : undefined }}
      >
        {children}
      </div>
    </div>
  );
}

/** Um modelo com os seis estados ao mesmo tempo, num espaço do tamanho de um celular, de um tablet ou de um computador. */
function EstadosELargura({ modelo, nome }: { modelo: Modelo; nome: string }) {
  const { t } = useI18n();
  // Seis etapas com os seis estados: preenchida, em alerta, em análise, em preenchimento, a preencher e bloqueada.
  const etapas = etapasDosEstados(t);
  const [tela, setTela] = useState<Tela>("computador");
  const [atual, setAtual] = useState(3);
  const concluidas = [0, 1, 2, 3].filter((i) => i !== atual);
  const comAtencao = atual === 1 ? [] : [1];
  const aguardando = atual !== 2 ? [2] : [];
  const desabilitadas = [5];
  const indice = indiceDoExemplo[atual] ?? -1;
  const rotulo = `${t("Every state", "Todos os estados")} · ${nome}`;
  const conteudo = <p className="px-4 py-6 text-body-sm text-muted-foreground @min-[40rem]/etapa:px-6">{t("Content of the current step.", "Conteúdo da etapa atual.")}</p>;
  return (
    <ShowcaseCard>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-body-sm font-semibold text-foreground">{t("See it on", "Ver no")}</p>
        <SegmentedControl
          aria-label={`${t("Screen size", "Tamanho da tela")} · ${nome}`}
          size="sm"
          value={tela}
          onValueChange={(v) => setTela(v)}
          options={[
            { value: "celular", label: t("Phone", "Celular"), icon: <Smartphone aria-hidden /> },
            { value: "tablet", label: t("Tablet", "Tablet"), icon: <Tablet aria-hidden /> },
            { value: "computador", label: t("Computer", "Computador"), icon: <Monitor aria-hidden /> },
          ]}
        />
      </div>
      <TelaDoExemplo tela={tela}>
        {modelo === "acordeao" ? (
          <StepperAcordeao
            etapas={etapas}
            atual={atual}
            concluidas={concluidas}
            comAtencao={comAtencao}
            aguardando={aguardando}
            desabilitadas={desabilitadas}
            onIrPara={setAtual}
            rotulo={rotulo}
            acoes={{ onVoltar: atual > 0 ? () => setAtual((a) => a - 1) : undefined, onSalvar: () => setAtual((a) => Math.min(a + 1, 4)) }}
          >
            {indice >= 0 ? <div className="p-4 @min-[40rem]/etapa:p-6"><CamposDaEtapa indice={indice} onIrPara={setAtual} /></div> : conteudo}
          </StepperAcordeao>
        ) : modelo === "vertical" ? (
          <MolduraDoCadastro variante="vertical" etapas={etapas} atual={atual} concluidas={concluidas} comAtencao={comAtencao} aguardando={aguardando} desabilitadas={desabilitadas} onIrPara={setAtual} rotulo={rotulo} tituloDaLista={t("Sign-up", "Cadastro")}>
            <EtapaDoCadastro titulo={indice >= 0 ? perguntas(t)[indice]!.titulo : t("Send a proof of address", "Envie um comprovante de endereço")} explicacao={indice >= 0 ? perguntas(t)[indice]!.explicacao : t("A recent bill in your name or the company's.", "Uma conta recente no seu nome ou no da empresa.")}>
              {indice >= 0 ? <CamposDaEtapa indice={indice} onIrPara={setAtual} /> : conteudo}
            </EtapaDoCadastro>
          </MolduraDoCadastro>
        ) : (
          <Stepper variante={modelo} etapas={etapas} atual={atual} concluidas={concluidas} comAtencao={comAtencao} aguardando={aguardando} desabilitadas={desabilitadas} onIrPara={modelo === "barra" ? undefined : setAtual} rotulo={rotulo} />
        )}
      </TelaDoExemplo>
    </ShowcaseCard>
  );
}

/* ── Área de conteúdo: combinações ────────────────────────────────── */
function CombinacoesDeConteudo() {
  const { t } = useI18n();
  const etapas = etapasDeExemplo(t);
  const textos = perguntas(t);
  const vazio = () => undefined;
  const combos = [
    { id: "formulario", rotulo: t("Form", "Formulário"), etapa: 0, quando: t("Few related fields, one question per step. The most common.", "Poucos campos ligados entre si, uma pergunta por etapa. O mais comum.") },
    { id: "lateral", rotulo: t("Form + side card", "Formulário + card ao lado"), etapa: 2, quando: t("When the person needs to know why the data is asked or how it will be used.", "Quando a pessoa precisa saber por que o dado é pedido ou como será usado.") },
    { id: "cartoes", rotulo: t("Choice cards", "Cartões de escolha"), etapa: 3, quando: t("One choice among 2 to 4 options that need a sentence each.", "Uma escolha entre 2 a 4 opções que precisam de uma frase cada.") },
    { id: "revisao", rotulo: t("Review", "Revisão"), etapa: 4, quando: t("Before sending: one block per step, with Edit.", "Antes de enviar: um bloco por etapa, com Editar.") },
    { id: "final", rotulo: t("Completion", "Conclusão"), etapa: 5, quando: t("After sending: what happened and what comes next.", "Depois de enviar: o que aconteceu e o que vem depois.") },
  ];
  return (
    <Tabs defaultValue="formulario" className="min-w-0">
      <TabsList aria-label={t("Content combinations", "Combinações de conteúdo")}>
        {combos.map((c) => <TabsTrigger key={c.id} value={c.id}>{c.rotulo}</TabsTrigger>)}
      </TabsList>
      {combos.map((c) => (
        <TabsContent key={c.id} value={c.id} className="mt-6 space-y-4">
          <p className="text-body-sm text-muted-foreground">{c.quando}</p>
          <MolduraDoCadastro etapas={etapas} atual={c.etapa} onIrPara={vazio} rotulo={t("Steps of the example", "Etapas do exemplo")}>
            {c.etapa === 5 ? (
              <div className="px-4 py-10 @min-[40rem]/moldura:px-8">
                <EstadoFinal
                  titulo={t("Sign-up sent", "Cadastro enviado")}
                  descricao={t("We reply by e-mail within 2 business days (example). Meanwhile, you can complete your profile.", "Respondemos por e-mail em até 2 dias úteis (exemplo). Enquanto isso, você pode completar o seu perfil.")}
                  acoes={<><Button>{t("Complete profile", "Completar perfil")}</Button><Button variant="secondary">{t("Go to home", "Ir para o início")}</Button></>}
                  focarAoAparecer={false}
                />
              </div>
            ) : (
              <EtapaDoCadastro
                titulo={textos[c.etapa]!.titulo}
                explicacao={textos[c.etapa]!.explicacao}
                obrigatorios={c.etapa < 3 ? t("Campo(s) marcado(s) com (*) são obrigatório(s).", "Campo(s) marcado(s) com (*) são obrigatório(s).") : undefined}
                lateral={c.id === "lateral" ? (
                  <LateralDaEtapa
                    icone={<ShieldCheck />}
                    titulo={t("Why we ask", "Por que pedimos")}
                    paragrafos={[t("The address helps people find you and shows only on your page.", "O endereço ajuda a encontrar você e aparece só na sua página.")]}
                    destaque={t("You can hide the number later.", "Dá para esconder o número depois.")}
                  />
                ) : undefined}
                barra={<BarraDaEtapa onVoltar={c.etapa > 0 ? vazio : undefined} rotuloContinuar={c.etapa === 4 ? t("Send", "Enviar") : undefined} />}
              >
                <CamposDaEtapa indice={c.etapa} onIrPara={vazio} />
              </EtapaDoCadastro>
            )}
          </MolduraDoCadastro>
        </TabsContent>
      ))}
    </Tabs>
  );
}

/* ── Área de conteúdo: avisos da etapa ────────────────────────────── */
function AvisosNaEtapa() {
  const { t } = useI18n();
  const etapas = etapasDeExemplo(t);
  const textos = perguntas(t);
  const [erro, setErro] = useState(true);
  const [espera, setEspera] = useState(true);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const vazio = () => undefined;
  const fechar = (setar: (v: boolean) => void) => () => { setar(false); tituloRef.current?.focus({ preventScroll: true }); };
  return (
    <div className="space-y-4">
      <MolduraDoCadastro
        etapas={etapas}
        atual={3}
        concluidas={[0, 1, 2]}
        comAtencao={[2]}
        aguardando={[1]}
        onIrPara={vazio}
        rotulo={t("Steps of the notices example", "Etapas do exemplo de avisos")}
        aviso={erro || espera ? <AvisosDoExemplo erro={erro} espera={espera} onFecharErro={fechar(setErro)} onFecharEspera={fechar(setEspera)} /> : undefined}
      >
        <EtapaDoCadastro titulo={textos[3]!.titulo} explicacao={textos[3]!.explicacao} tituloRef={tituloRef} barra={<BarraDaEtapa onVoltar={vazio} />}>
          <CamposDaEtapa indice={3} />
        </EtapaDoCadastro>
      </MolduraDoCadastro>
      {!erro && !espera && (
        <Button variant="secondary" onClick={() => { setErro(true); setEspera(true); }}>
          {t("Show the notices again", "Mostrar os avisos de novo")}
        </Button>
      )}
    </div>
  );
}

/** Lista de tokens que não quebra no meio do nome. */
const tokens = (lista: string) => <span className="flex flex-wrap gap-1">{lista.split(" · ").map((n) => <Mono key={n}>{n}</Mono>)}</span>;

/* ── Página ───────────────────────────────────────────────────────── */
type FichaDoModelo = {
  id: string;
  modelo: Modelo;
  selo: string;
  titulo: string;
  ideia: string;
  estados: [string, string][];
  larguras: [string, string, string];
  melhor: string[];
  evite: string[];
  movimento: string;
  inicio?: number;
};

export function StepperShowcase() {
  const { t } = useI18n();
  const etapas = etapasDeExemplo(t);
  /* Os seis estados de uma vez: preenchida, em alerta, em análise, em preenchimento, a preencher e bloqueada. */
  const seisEstados = { etapas: etapasDosEstados(t), atual: 3, concluidas: [0, 1, 2], comAtencao: [1], aguardando: [2], desabilitadas: [5] };

  const modelos: FichaDoModelo[] = [
    {
      id: "stepper-modelo-abas", modelo: "abas", selo: t("Standard", "Padrão"),
      titulo: t("Numbered tabs", "Abas numeradas"),
      ideia: t("Numbered tabs side by side over a gray base line, all with the same width. The underline of the current step slides from one tab to the next.", "Abas numeradas lado a lado sobre uma linha cinza de base, todas com a mesma largura. O sublinhado da etapa atual desliza de uma aba para a outra."),
      estados: [
        [t("To fill in", "A preencher"), t("Light blue circle, blue number and gray name.", "Círculo azul claro, número azul e nome cinza.")],
        [t("Being filled in", "Em preenchimento"), t("Number in a red circle that pulses like the pillar dots, dark bold name and the red underline.", "Número em círculo vermelho que pulsa como as bolinhas da Lista de pilares, nome em negrito escuro e o sublinhado vermelho.")],
        [t("Filled in", "Preenchida"), t("Light green circle with a green check in place of the number; “Step 1” stays under the name; with the mouse over, the outline turns green and the name is underlined.", "Círculo verde clarinho com check verde no lugar do número; “Etapa 1” continua embaixo do nome; com o mouse em cima, o contorno fica verde e o nome ganha sublinhado.")],
        [t("Alert", "Em alerta"), t("Solid light pink circle, without an outline, with “!” in place of the number; “Step 2” stays under the name.", "Círculo rosa claro sólido, sem contorno, com “!” no lugar do número; “Etapa 2” continua embaixo do nome.")],
        [t("Under review", "Em análise"), t("Light amber circle with an amber clock in place of the number; “Step 3” stays under the name. Opens again with a click.", "Círculo âmbar claro com relógio âmbar no lugar do número; “Etapa 3” continua embaixo do nome. Abre de novo com um clique.")],
        [t("Blocked", "Bloqueada"), t("Gray base with a gray lock in place of the number; the name and “Step 6” in the disabled gray; no click.", "Base cinza com cadeado cinza no lugar do número; o nome e “Etapa 6” no cinza de desabilitado; sem clique.")],
      ],
      larguras: [
        t("“Step X of N · name” above and only the 32 px numbers.", "“Etapa X de N · nome” em cima e só os números de 32 px."),
        t("Names when all fit with equal widths; otherwise, the same as the phone.", "Nomes quando todos cabem com a mesma largura; senão, igual ao celular."),
        t("Names and 40 px markers; larger names from 960 px.", "Nomes e marcadores de 40 px; nomes maiores a partir de 960 px."),
      ],
      melhor: [t("Most forms of 3 to 6 steps.", "A maioria dos formulários de 3 a 6 etapas."), t("When the step names say enough on their own.", "Quando os nomes das etapas já dizem o bastante.")],
      evite: [t("Long names: the tabs go compact sooner.", "Nomes longos: as abas ficam compactas mais cedo.")],
      movimento: t("The underline slides to the next tab; the check enters with a small bounce; the current step pulses like the pillar dots.", "O sublinhado desliza para a próxima aba; o check entra com um pequeno salto; a etapa atual pulsa como as bolinhas da Lista de pilares."),
      inicio: 1,
    },
    {
      id: "stepper-modelo-icones", modelo: "icones", selo: t("Model 1", "Modelo 1"),
      titulo: t("Icon trail", "Trilha com ícones"),
      ideia: t("One icon per step, over a gray base line, as in the numbered tabs; no line between the icons. The stretch of the current step, in the brand color, slides to the next step and then its marker lights up and grows.", "Um ícone por etapa, sobre uma linha cinza de base, como nas abas numeradas; sem linha entre os ícones. O trecho da etapa atual, na cor da marca, desliza até a próxima etapa e então o marcador dela acende e cresce."),
      estados: [
        [t("To fill in", "A preencher"), t("Light blue circle with the blue icon.", "Círculo azul claro com o ícone azul.")],
        [t("Being filled in", "Em preenchimento"), t("Red circle with the white icon, a little bigger, pulsing like the pillar dots; the stretch of the base line under it in red.", "Círculo vermelho com o ícone branco, um pouco maior, pulsando como as bolinhas da Lista de pilares; o trecho da linha de base embaixo dele em vermelho.")],
        [t("Filled in", "Preenchida"), t("Light green circle with a green check; the base line stays the same gray.", "Círculo verde clarinho com check verde; a linha de base continua no mesmo cinza.")],
        [t("Alert", "Em alerta"), t("Solid light pink circle, without an outline, with the “!” inside, without a circle around it.", "Círculo rosa claro sólido, sem contorno, com o “!” dentro, sem círculo em volta.")],
        [t("Under review", "Em análise"), t("Light amber circle with an amber clock in place of the icon. Opens again with a click.", "Círculo âmbar claro com relógio âmbar no lugar do ícone. Abre de novo com um clique.")],
        [t("Blocked", "Bloqueada"), t("Gray base with a gray lock in place of the icon and the name in the disabled gray; no click.", "Base cinza com cadeado cinza no lugar do ícone e o nome no cinza de desabilitado; sem clique.")],
      ],
      larguras: [
        t("Only the 32 px icons and “Step X of N · name” above.", "Só os ícones de 32 px e “Etapa X de N · nome” em cima."),
        t("Names under the icons when all fit.", "Nomes embaixo dos ícones quando todos cabem."),
        t("48 px icons with names.", "Ícones de 48 px com nomes."),
      ],
      melhor: [t("Flows for the general public, with 3 to 5 steps of clearly different subjects.", "Fluxos para o público em geral, com 3 a 5 etapas de assuntos bem diferentes.")],
      evite: [t("Steps without a clear icon (do not force a symbol). More than 5 steps: use the Progress bar.", "Etapas sem um ícone claro (não force um símbolo). Mais de 5 etapas: use a Barra de progresso.")],
      movimento: t("The stretch of the base line slides to the next step, the marker lights up afterwards with a small spring and pulses, and the check enters with a small bounce.", "O trecho da linha de base desliza até a próxima etapa, o marcador acende depois, com uma pequena mola, e pulsa, e o check entra com um pequeno salto."),
    },
    {
      id: "stepper-modelo-barra", modelo: "barra", selo: t("Model 2", "Modelo 2"),
      titulo: t("Progress bar", "Barra de progresso"),
      ideia: t("“Step 2 of 5” and the name of the step, over a bar split into equal parts. Only the colored parts, without icons, each one solid and in the color of the state: light green (done), light pink (needs attention), light amber (waiting), the filled brand color, pulsing (current), light blue (next) and light gray (disabled). The notice in the content area explains the state.", "“Etapa 2 de 5” e o nome da etapa, sobre uma barra dividida em partes iguais. Só as partes coloridas, sem ícones, cada uma sólida e na cor do estado: verde claro (feita), rosa claro (precisa de atenção), âmbar claro (aguardando), a cor da marca cheia, pulsando (atual), azul claro (próxima) e cinza claro (desabilitada). Quem explica o estado é o aviso da área de conteúdo."),
      estados: [
        [t("To fill in", "A preencher"), t("Light blue part.", "Parte azul clara.")],
        [t("Being filled in", "Em preenchimento"), t("Part in the filled brand color, pulsing like the pillar dots, and the name above.", "Parte na cor da marca cheia, pulsando como as bolinhas da Lista de pilares, e o nome em cima.")],
        [t("Filled in", "Preenchida"), t("Light green part.", "Parte verde clara.")],
        [t("Alert", "Em alerta"), t("Light pink part.", "Parte rosa clara.")],
        [t("Under review", "Em análise"), t("Light amber part.", "Parte âmbar clara.")],
        [t("Blocked", "Bloqueada"), t("Part in the same light gray as the disabled marker of the other models.", "Parte no mesmo cinza claro do marcador desabilitado dos outros modelos.")],
      ],
      larguras: [
        t("The same; the signs in the middle of the bar are 24 px (32 px from 640 px).", "Igual; os sinais no meio da barra têm 24 px (32 px a partir de 640 px)."),
        t("The same.", "Igual."),
        t("The same.", "Igual."),
      ],
      melhor: [t("Phones, drawers, dialogs and side panels.", "Celular, gavetas, janelas e painéis laterais.")],
      evite: [t("When the person needs to jump to a done step (the parts are not buttons). More than 5 steps: use the Progress bar.", "Quando a pessoa precisa pular para uma etapa feita (as partes não são botões). Mais de 5 etapas: use a Barra de progresso.")],
      movimento: t("The part of the step that ends turns light green, then the next one lights up in the brand color and starts to pulse; the name rises a little when it changes.", "A parte da etapa que termina fica verde clara e depois a próxima se acende na cor da marca e começa a pulsar; o nome sobe um pouco quando muda."),
    },
    {
      id: "stepper-modelo-lateral", modelo: "vertical", selo: t("Model 3", "Modelo 3"),
      titulo: t("Side list", "Lista lateral"),
      ideia: t("The steps in a column on the left, each with its icon, title and short description (never what was filled in). A light gray line connects one marker to the next and never changes color.", "As etapas numa coluna à esquerda, cada uma com o ícone, o título e a descrição curta (nunca o que foi preenchido). Uma linha cinza clara liga um marcador ao seguinte e nunca muda de cor."),
      estados: [
        [t("To fill in", "A preencher"), t("Light blue circle with the blue icon; gray name and description.", "Círculo azul claro com o ícone azul; nome e descrição em cinza.")],
        [t("Being filled in", "Em preenchimento"), t("Red circle, a little bigger, pulsing like the pillar dots, and the name in bold; the line stays gray.", "Círculo vermelho, um pouco maior, pulsando como as bolinhas da Lista de pilares, e o nome em negrito; a linha continua cinza.")],
        [t("Filled in", "Preenchida"), t("Light green circle with a green check, the name and the short description; with the mouse over, the outline turns green and the name is underlined.", "Círculo verde clarinho com check verde, o nome e a descrição curta; com o mouse em cima, o contorno fica verde e o nome ganha sublinhado.")],
        [t("Alert", "Em alerta"), t("Solid light pink circle, without an outline, with the “!” inside. On the phone, a box in the format of the alerts, in light pink, with “Needs attention.” in red and a brief context, without an icon.", "Círculo rosa claro sólido, sem contorno, com o “!” dentro. No celular, uma caixa no formato dos alertas, rosa clara, com “Precisa de atenção.” em vermelho e um contexto breve, sem ícone.")],
        [t("Under review", "Em análise"), t("Light amber circle with the clock, the name and the short description. On the phone, a box in the format of the alerts, in light amber, with “Under review.” in amber and a brief context, without an icon.", "Círculo âmbar claro com o relógio, o nome e a descrição curta. No celular, uma caixa no formato dos alertas, âmbar clara, com “Em análise.” em âmbar e um contexto breve, sem ícone.")],
        [t("Blocked", "Bloqueada"), t("Gray base with the lock and the name in the disabled gray; no click. On the phone, a gray box with “Unavailable for now.” and a brief context, without an icon.", "Base cinza com o cadeado e o nome no cinza de desabilitado; sem clique. No celular, uma caixa cinza com “Indisponível por enquanto.” e um contexto breve, sem ícone.")],
      ],
      larguras: [
        t("Becomes the progress bar on top.", "Vira a barra de progresso no topo."),
        t("Progress bar on top (below 896 px of space).", "Barra de progresso no topo (abaixo de 896 px de espaço)."),
        t("Column of 288 px on the left, fixed while the form scrolls.", "Coluna de 288 px à esquerda, parada enquanto o formulário rola."),
      ],
      melhor: [t("Long forms on a computer (5 to 8 steps), filled in more than one sitting.", "Formulários longos no computador (5 a 8 etapas), preenchidos em mais de uma vez.")],
      evite: [t("Narrow spaces as the main layout: there it is the progress bar.", "Espaços estreitos como desenho principal: ali ele é a barra de progresso.")],
      movimento: t("The marker of the current step lights up with a small spring and pulses, and the check enters with a small bounce.", "O marcador da etapa atual acende com uma pequena mola e pulsa, e o check entra com um pequeno salto."),
      inicio: 2,
    },
    {
      id: "stepper-modelo-acordeao", modelo: "acordeao", selo: t("Model 4", "Modelo 4"),
      titulo: t("Accordion", "Acordeão"),
      ideia: t("All steps on one page, one under the other, each in a card. Closed, a step shows only its title and short description (never what was filled in), without a chevron. The current one is always open, with the fields, Back and Save. Edit is the only way back to a filled step, which then becomes the current one.", "Todas as etapas numa página só, uma embaixo da outra, cada uma num card. Fechada, a etapa mostra só o título e a descrição curta (nunca o que foi preenchido), sem chevron. A atual fica sempre aberta, com os campos, Voltar e Salvar. Editar é o único jeito de voltar a uma etapa preenchida, que passa a ser a atual."),
      estados: [
        [t("To fill in", "A preencher"), t("Closed card, light blue marker, gray title and the short description; no action.", "Card fechado, marcador azul claro, título cinza e a descrição curta; sem ação.")],
        [t("Being filled in", "Em preenchimento"), t("Always open, with a slightly stronger border, red marker pulsing, the fields and, at the foot, Back and Save.", "Sempre aberta, com borda um pouco mais forte, marcador vermelho pulsando, os campos e, no pé, Voltar e Salvar.")],
        [t("Filled in", "Preenchida"), t("Closed card, light green circle with a green check, the title, the short description and Edit, with the pencil icon.", "Card fechado, círculo verde clarinho com check verde, o título, a descrição curta e Editar, com o ícone de lápis.")],
        [t("Alert", "Em alerta"), t("Solid light pink circle with the “!” and Edit. Under the title, a box in the format of the alerts, without the “x”, with “Needs attention.” in red and a brief context.", "Círculo rosa claro sólido com o “!” e Editar. Embaixo do título, uma caixa no formato dos alertas, sem o “x”, com “Precisa de atenção.” em vermelho e um contexto breve.")],
        [t("Under review", "Em análise"), t("Light amber circle with the clock and Edit. Under the title, an amber box in the same format, without the “x”, with “Under review.” and a brief context.", "Círculo âmbar claro com o relógio e Editar. Embaixo do título, uma caixa âmbar no mesmo formato, sem o “x”, com “Em análise.” e um contexto breve.")],
        [t("Blocked", "Bloqueada"), t("Gray base with the lock; title and description in the disabled gray; no action and no box.", "Base cinza com o cadeado; título e descrição no cinza de desabilitado; sem ação e sem caixa.")],
      ],
      larguras: [
        t("Edit centered below (after a divider, or right under the box); the box takes the whole width; at the foot, a divider and Back and Save as link buttons, spread out.", "Editar centralizado embaixo (depois de uma linha divisória, ou logo abaixo da caixa); a caixa na largura toda; no pé, uma linha divisória e Voltar e Salvar em botões de link, espaçados."),
        t("Like the computer when the card has 640 px or more.", "Como no computador quando o card tem 640 px ou mais."),
        t("Edit on the right, on the line of the title; the box aligned with the title; Back as a link with the chevron and Save as a pill button, together in the bottom-right corner, without a line above them. Use a maximum width of about 768 px.", "Editar à direita, na linha do título; a caixa alinhada ao título; Voltar em link com o chevron e Salvar no botão cápsula, juntos no canto inferior direito, sem linha acima. Use largura máxima de uns 768 px."),
      ],
      melhor: [t("Checkout-like flows with 3 to 5 short steps. Phones: the page grows down.", "Fluxos como um checkout, com 3 a 5 etapas curtas. Celular: a página cresce para baixo.")],
      evite: [t("Steps with many fields (the page gets too long).", "Etapas com muitos campos (a página fica comprida demais).")],
      movimento: t("The open step enters with a short fade and slide; the focus goes to its title. The dividers inside the card never touch its edge.", "A etapa aberta entra com um esmaecer e um deslizar curtos; o foco vai para o título dela. As linhas divisórias dentro do card nunca encostam na borda."),
      inicio: 1,
    },
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* 1. Visão geral */}
      <section id="stepper-demo" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Steps (Stepper)", "Etapas (Stepper)")}
          description={t(
            "Shows where the person is in a form split into screens: which steps are done, the current one and what comes next. Back and Continue sit together in the bottom-right corner.",
            "Mostra onde a pessoa está num formulário dividido em telas: quais etapas já foram feitas, a atual e o que vem depois. Voltar e Continuar ficam juntos no canto inferior direito.",
          )}
        />
        <DataTable
          head={[t("Word", "Palavra"), t("What it means on this page", "O que quer dizer nesta página")]}
          rows={[
            [t("Model", "Modelo"), t("The design of the Stepper. There are five: the standard (numbered tabs) and four options. In the code, the prop variante.", "O desenho do Stepper. São cinco: o padrão (abas numeradas) e quatro opções. No código, a prop variante.")],
            [t("State", "Estado"), t("The situation of each step: to fill in, being filled in, filled in, alert, under review or blocked. The same six in every model. In a product, each step keeps its own name, from the rules of the business; the state only defines how it looks.", "A situação de cada etapa: a preencher, em preenchimento, preenchida, em alerta, em análise ou bloqueada. Os mesmos seis em todos os modelos. No produto, cada etapa leva o nome da regra do negócio; o estado só define como ela aparece.")],
            [t("Responsiveness", "Responsividade"), t("How each model changes with the width of its space (phone, tablet, computer). Shown inside each model.", "Como cada modelo muda com a largura do espaço (celular, tablet, computador). Aparece dentro de cada modelo.")],
            [t("Controls", "Controles"), t("Back and Continue, the same bar in every model.", "Voltar e Continuar, a mesma barra em todos os modelos.")],
          ]}
        />
        <FluxoDeExemplo modelo="abas" rotulo={t("Steps of the sign-up", "Etapas do cadastro")} inicio={1} />
        <p className="text-body-sm text-muted-foreground">
          {t(
            "Try it: Continue and Back move between steps; a done step opens again with a click (nothing typed is lost). After Company and Address, a notice appears at the top of the step and stays on the next steps until you close it.",
            "Experimente: Continuar e Voltar mudam de etapa; uma etapa feita abre de novo com um clique (nada do que foi digitado se perde). Depois de Empresa e de Endereço, um aviso aparece no topo da etapa e fica nas etapas seguintes até você fechar.",
          )}
        </p>
      </section>

      {/* 2. Estados: o que cada um significa */}
      <section id="stepper-estados" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("States: what each one means", "Estados: o que cada um significa")}
          description={t(
            "The six states are the same in every model and use only DS tokens. Green means the person already passed the step; red, that it needs attention; amber, that it waits for something that does not depend on the person; the filled brand color, where the person is; light blue, what is still ahead; gray base with a lock, what cannot be opened now. The base line under the steps is always the same gray, with the stretch of the current step in the brand color. With numbers, icons and in the list, the state never depends on color alone: check, “!”, clock, lock, the “Step N” caption; the bar has only the colors, and the notice in the content area says the state in words. The current step pulses.",
            "Os seis estados são os mesmos em todos os modelos e usam só tokens do DS. Verde quer dizer que a pessoa já passou pela etapa; vermelho, que ela precisa de atenção; âmbar, que ela espera algo que não depende da pessoa; a cor da marca cheia, onde a pessoa está; azul claro, o que ainda vem; base cinza com cadeado, o que não pode ser aberto agora. A linha de base das etapas é sempre do mesmo cinza, com o trecho da etapa atual na cor da marca. Com números, com ícones e na lista, o estado nunca depende só da cor: check, “!”, relógio, cadeado e a legenda “Etapa N”; a barra tem só as cores, e o aviso da área de conteúdo diz o estado em palavras. A etapa atual pulsa.",
          )}
        />
        <ShowcaseCard rotulo={t("The six states with numbers, with icons and in the bar", "Os seis estados com números, com ícones e na barra")}>
          <div className="space-y-10">
            <Stepper {...seisEstados} onIrPara={() => undefined} rotulo={t("Steps with numbers showing the six states", "Etapas com números e os seis estados")} />
            <Stepper variante="icones" {...seisEstados} onIrPara={() => undefined} rotulo={t("Steps with icons showing the six states", "Etapas com ícones e os seis estados")} />
            <Stepper variante="barra" {...seisEstados} rotulo={t("Progress bar showing the six states", "Barra de progresso com os seis estados")} />
          </div>
        </ShowcaseCard>
        <DataTable
          head={[t("State", "Estado"), t("What it means", "O que significa"), t("With numbers", "Com números"), t("With icons", "Com ícones"), t("Bar", "Barra"), t("DS tokens", "Tokens do DS")]}
          rows={[
            [t("To fill in", "A preencher"), t("Still ahead; it opens after the previous ones.", "Ainda vem; abre depois das anteriores."), t("Light blue, blue number", "Azul claro, número azul"), t("Light blue, blue icon", "Azul claro, ícone azul"), t("Light blue", "Azul claro"), tokens("--info-muted · --info-text · --info")],
            [t("Being filled in", "Em preenchimento"), t("Where the person is now.", "Onde a pessoa está agora."), t("Red circle, white number, underline, pulsing", "Círculo vermelho, número branco, sublinhado, pulsando"), t("Red circle, white icon, a little bigger, pulsing", "Círculo vermelho, ícone branco, um pouco maior, pulsando"), t("Filled brand color, pulsing", "Cor da marca cheia, pulsando"), tokens("--primary · --primary-foreground")],
            [t("Filled in", "Preenchida"), t("Completed; opens again with a click.", "Preenchida; abre de novo com um clique."), t("Light green, check in place of the number; “Step N” under the name", "Verde clarinho, check no lugar do número; “Etapa N” embaixo do nome"), t("Light green, check in place of the icon", "Verde clarinho, check no lugar do ícone"), t("Light green", "Verde claro"), tokens("--success-muted · --success-text · --success")],
            [t("Alert", "Em alerta"), t("Passed, but something must be fixed.", "Já passou, mas algo precisa ser corrigido."), t("Solid light pink, no outline, “!” in place of the number", "Rosa claro sólido, sem contorno, “!” no lugar do número"), t("Solid light pink, no outline, “!” in place of the icon", "Rosa claro sólido, sem contorno, “!” no lugar do ícone"), t("Light pink", "Rosa claro"), tokens("--error-muted · --error-text · --error")],
            [t("Under review", "Em análise"), t("Passed, but waits for something that does not depend on the person (a review, a confirmation). Opens again with a click.", "Já passou, mas espera algo que não depende da pessoa (uma análise, uma confirmação). Abre de novo com um clique."), t("Light amber, clock in place of the number", "Âmbar claro, relógio no lugar do número"), t("Light amber, clock in place of the icon", "Âmbar claro, relógio no lugar do ícone"), t("Light amber", "Âmbar claro"), tokens("--warning-muted · --warning-text · --warning")],
            [t("Blocked", "Bloqueada"), t("The person cannot open it or move on to it now. Say near the Stepper when it opens.", "A pessoa não pode abrir nem avançar para ela agora. Diga perto do Stepper quando ela abre."), t("Gray base, gray lock in place of the number, name in the disabled gray", "Base cinza, cadeado cinza no lugar do número, nome no cinza de desabilitado"), t("Gray base, gray lock in place of the icon", "Base cinza, cadeado cinza no lugar do ícone"), t("Light gray, the same as the disabled marker", "Cinza claro, o mesmo do marcador desabilitado"), tokens("--disabled · --disabled-foreground")],
          ]}
        />
      </section>

      {/* 3. Modelos */}
      <section id="stepper-modelos" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Models", "Modelos")}
          description={t(
            "Five designs with the same states, the same controls and the same way to use. Choose by the space and by how long the form is; then keep the same model in every flow of the product.",
            "Cinco desenhos com os mesmos estados, os mesmos controles e o mesmo jeito de usar. Escolha pelo espaço e pelo tamanho do formulário; depois, mantenha o mesmo modelo em todos os fluxos do produto.",
          )}
        />
        <DataTable
          head={[t("Model", "Modelo"), t("Space", "Espaço"), t("Steps", "Etapas"), t("Go back to a done step", "Voltar a uma etapa feita"), t("Best for", "Melhor para")]}
          rows={modelos.map((m, i) => [
            `${m.selo} · ${m.titulo}`,
            [t("Top, full width", "Topo, largura toda"), t("Top, full width", "Topo, largura toda"), t("One line", "Uma linha"), t("Column of 288 px", "Coluna de 288 px"), t("The whole page", "A página toda")][i]!,
            ["3–6", "3–5", "3–7", "4–8", "3–5"][i]!,
            [t("Click the step", "Clique na etapa"), t("Click the icon", "Clique no ícone"), t("Back button", "Botão Voltar"), t("Click the step", "Clique na etapa"), t("Edit", "Editar")][i]!,
            m.melhor[0]!,
          ])}
        />
        {modelos.map((m) => (
          <article key={m.id} id={m.id} className="scroll-mt-32 space-y-6 border-t border-border pt-10">
            <header className="space-y-2">
              <p className="text-label font-semibold uppercase tracking-[0.08em] text-primary-text">{m.selo}</p>
              <h3 className="text-h3 font-bold tracking-[-0.02em] text-foreground">{m.titulo}</h3>
              <p className="max-w-3xl text-body leading-relaxed text-muted-foreground">{m.ideia}</p>
            </header>
            <div className="space-y-3">
              <p className="text-subtitle font-bold text-foreground">{t("Try it", "Experimente")}</p>
              <FluxoDeExemplo modelo={m.modelo} rotulo={m.titulo} inicio={m.inicio ?? 0} />
            </div>
            <div className="space-y-3">
              <p className="text-subtitle font-bold text-foreground">{t("States and width in this model", "Estados e largura neste modelo")}</p>
              <p className="text-body-sm text-muted-foreground">{m.modelo === "barra" ? t("All states at once. Choose phone, tablet or computer to see how it adapts.", "Todos os estados de uma vez. Escolha celular, tablet ou computador para ver como ele se adapta.") : t("All states at once. Click a done step; choose phone, tablet or computer to see how it adapts.", "Todos os estados de uma vez. Clique numa etapa feita; escolha celular, tablet ou computador para ver como ele se adapta.")}</p>
              <EstadosELargura modelo={m.modelo} nome={m.titulo} />
            </div>
            <GradeDeCards colunas={{ base: 1, lg: 2 }} className="gap-6">
              <DataTable head={[t("State", "Estado"), t("How it looks in this model", "Como aparece neste modelo")]} rows={m.estados} />
              <DataTable
                head={[t("Width", "Largura"), t("How it looks", "Como fica")]}
                rows={[
                  [t("Phone (up to 639 px)", "Celular (até 639 px)"), m.larguras[0]],
                  [t("Tablet (640 to 1023 px)", "Tablet (640 a 1023 px)"), m.larguras[1]],
                  [t("Computer (1024 px or more)", "Computador (a partir de 1024 px)"), m.larguras[2]],
                ]}
              />
            </GradeDeCards>
            <DoDont dos={m.melhor} donts={m.evite} />
            <Callout title={t("Motion", "Movimento")}>
              <p>{m.movimento} {t("With “reduce motion”, everything changes without animation.", "Com “menos movimento”, tudo muda sem animação.")}</p>
            </Callout>
          </article>
        ))}
      </section>

      {/* 4. Controles */}
      <section id="stepper-controles" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Controls: Back and Continue", "Controles: Voltar e Continuar")}
          description={t(
            "The controls are part of the pattern. Both sit together in the bottom-right corner: Back (secondary, arrow to the left) first and Continue (primary, arrow to the right) last, closest to the hand. The bar has no line on top: like the side panel action bar, it sits on a light band that dissolves in a gradient, with what scrolls underneath blurred behind the buttons. When the form is taller than the screen, the bar stays fixed at the foot of the screen, the form scrolls under the gradient, and it returns to its place at the end.",
            "Os controles fazem parte do padrão. Os dois ficam juntos no canto inferior direito: Voltar (secundário, seta para a esquerda) primeiro e Continuar (principal, seta para a direita) por último, mais perto da mão. A barra não tem linha em cima: como a barra de ação do painel lateral, fica numa faixa clara que se dissolve em degradê, com o que rola por baixo desfocado atrás dos botões. Quando o formulário é mais alto que a tela, a barra fica presa ao pé da tela, o formulário rola por baixo do degradê, e ela volta ao lugar no fim.",
          )}
        />
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,22.5rem)_minmax(0,1fr)]">
          <div className="space-y-3">
            <MolduraCelular rotulo={t("Phone example with a long form", "Exemplo no celular com formulário longo")}>
              {() => (
                <div className="h-full overflow-y-auto" tabIndex={0} aria-label={t("Long form, scroll to see the bar move", "Formulário longo, role para ver a barra")}>
                  <MolduraDoCadastro variante="barra" className="rounded-none border-0" etapas={etapas} atual={2} rotulo={t("Steps of the phone example", "Etapas do exemplo no celular")}>
                    <EtapaDoCadastro
                      titulo={perguntas(t)[2]!.titulo}
                      explicacao={perguntas(t)[2]!.explicacao}
                      obrigatorios={t("Campo(s) marcado(s) com (*) são obrigatório(s).", "Campo(s) marcado(s) com (*) são obrigatório(s).")}
                      barra={<BarraDaEtapa onVoltar={() => undefined} className="rounded-none" />}
                    >
                      <CamposDaEtapa indice={2} longo />
                    </EtapaDoCadastro>
                  </MolduraDoCadastro>
                </div>
              )}
            </MolduraCelular>
            <p className="text-center text-body-sm text-muted-foreground">{t("Scroll inside the phone: the bar stays at the foot.", "Role dentro do celular: a barra fica no pé.")}</p>
          </div>
          <div className="space-y-6">
            <BarraDeExemplo rotulo={t("First step: only Continue", "Primeira etapa: só Continuar")}><BarraDaEtapa /></BarraDeExemplo>
            <BarraDeExemplo rotulo={t("Middle steps: Back and Continue", "Etapas do meio: Voltar e Continuar")}><BarraDaEtapa onVoltar={() => undefined} /></BarraDeExemplo>
            <BarraDeExemplo rotulo={t("Continue disabled, with the reason", "Continuar desativado, com o motivo")}>
              <p id="motivo-desativado" className="-mt-4 px-4 pb-8 text-body-sm text-muted-foreground @min-[40rem]/etapa:px-8">{t("Choose a channel to continue.", "Escolha um canal para continuar.")}</p>
              <BarraDaEtapa onVoltar={() => undefined} desativado descricaoDoContinuar="motivo-desativado" />
            </BarraDeExemplo>
            <BarraDeExemplo rotulo={t("Saving", "Salvando")}><BarraDaEtapa onVoltar={() => undefined} carregando /></BarraDeExemplo>
            <BarraDeExemplo rotulo={t("Last step: the action says what happens", "Última etapa: a ação diz o que acontece")}><BarraDaEtapa onVoltar={() => undefined} rotuloContinuar={t("Send sign-up", "Enviar cadastro")} /></BarraDeExemplo>
          </div>
        </div>
        <DataTable
          head={[t("Rule", "Regra"), t("Why", "Por quê")]}
          rows={[
            [t("Back and Continue together in the bottom-right corner; Continue last.", "Voltar e Continuar juntos no canto inferior direito; Continuar por último."), t("The eye ends the form at the right; the main action is where the reading ends.", "O olho termina o formulário à direita; a ação principal fica onde a leitura acaba.")],
            [t("One primary button per step (Continue); Back is the secondary (outline). Both with an arrow: to the left on Back, to the right on Continue.", "Um só botão principal por etapa (Continuar); Voltar é o secundário (contorno). Os dois com seta: para a esquerda no Voltar, para a direita no Continuar."), t("The right action is obvious, and the arrows say the direction.", "A ação certa fica óbvia, e as setas dizem a direção.")],
            [t("No line on top: the light band, the gradient and the blur of the side panel action bar. Fixed at the foot when the form is taller than the screen; in place at the end.", "Sem linha em cima: a faixa clara, o degradê e o desfoque da barra de ação do painel lateral. Presa ao pé quando o formulário é mais alto que a tela; no lugar no fim."), t("Continue is always at hand; the fields scroll under the gradient, blurred behind the buttons, and come out whole at the end. The same pattern in every fixed action bar of the DS.", "Continuar sempre à mão; os campos rolam por baixo do degradê, desfocados atrás dos botões, e saem inteiros no fim. O mesmo padrão em toda barra de ação fixa do DS.")],
            [t("Respects the safe area of the phone (the bar on the bottom of the iPhone).", "Respeita a área segura do celular (a barrinha da base do iPhone)."), t("The buttons are never under the system bar.", "Os botões nunca ficam embaixo da barra do sistema.")],
            [t("On phones the two share the line; if the labels do not fit, each takes the full width, with Continue on top.", "No celular, os dois dividem a linha; se os rótulos não cabem, cada um ocupa a largura toda, com Continuar em cima."), t("Touch targets of 44 px and no button cut at the edge.", "Alvos de toque de 44 px e nenhum botão cortado na borda.")],
            [t("The last step names the result (“Send sign-up”, “Pay”), never just “Continue”.", "A última etapa diz o resultado (“Enviar cadastro”, “Pagar”), nunca só “Continuar”."), t("The person knows what the click does.", "A pessoa sabe o que o clique faz.")],
            [t("Disabled only with the reason written next to it; prefer showing the errors on Continue.", "Desativado só com o motivo escrito ao lado; prefira mostrar os erros ao Continuar."), t("A gray button without explanation is a dead end.", "Botão cinza sem explicação é um beco sem saída.")],
          ]}
        />
      </section>

      {/* 5. Área de conteúdo */}
      <section id="stepper-conteudo" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Content area", "Área de conteúdo")}
          description={t(
            "The Stepper says where the person is; the content says what to do. Rules of information architecture for each step and the combinations of DS pieces that work inside it.",
            "O Stepper diz onde a pessoa está; o conteúdo diz o que fazer. Regras de arquitetura de informação para cada etapa e as combinações de peças do DS que funcionam dentro dela.",
          )}
        />
        <PrincipleGrid
          items={[
            { icon: Lightbulb, title: t("The title is a question", "O título é uma pergunta"), desc: t("“Where do you work?” says what to answer; the step name in the Stepper stays short (“Address”).", "“Onde você atende?” diz o que responder; o nome da etapa no Stepper continua curto (“Endereço”).") },
            { icon: Layers, title: t("One subject per step", "Um assunto por etapa"), desc: t("Group by the person's mental model (who, what, where), not by the database. 3 to 7 fields per step.", "Agrupe pelo modelo mental da pessoa (quem, o quê, onde), não pelo banco de dados. De 3 a 7 campos por etapa.") },
            { icon: Footprints, title: t("From easy to hard", "Do fácil ao difícil"), desc: t("Start with what the person knows by heart (name); leave documents and choices for later.", "Comece pelo que a pessoa sabe de cor (nome); deixe documentos e escolhas para depois.") },
            { icon: ShieldCheck, title: t("Explain on the side, ask in the middle", "Explique ao lado, peça no meio"), desc: t("The side card says why and how the data is used; it never asks for data.", "O card lateral diz por que e como o dado é usado; ele nunca pede dados.") },
            { icon: ListChecks, title: t("Review before sending", "Revisão antes de enviar"), desc: t("One block per step, with Edit that goes and comes back. Nothing is saved without the person seeing it.", "Um bloco por etapa, com Editar que vai e volta. Nada é gravado sem a pessoa ver.") },
            { icon: Sparkles, title: t("Completion says what comes next", "A conclusão diz o que vem depois"), desc: t("What happened, when there will be an answer and the next action.", "O que aconteceu, quando haverá resposta e a próxima ação.") },
          ]}
        />
        <CombinacoesDeConteudo />
        <DataTable
          head={[t("Content", "Conteúdo"), t("DS pieces", "Peças do DS"), t("When", "Quando")]}
          rows={[
            [t("Form", "Formulário"), "Campo · GradeDeCampos", t("Up to 7 related fields; two per line only when each has 240 px or more.", "Até 7 campos ligados; dois por linha só quando cada um tem 240 px ou mais.")],
            [t("Form + side card", "Formulário + card ao lado"), "EtapaDoCadastro lateral · LateralDaEtapa · Alert (destaque) ou Nota (nota)", t("Data that needs a reason (document, address).", "Dado que precisa de motivo (documento, endereço).")],
            [t("Choice cards", "Cartões de escolha"), "GrupoDeCartoesDeEscolha · CartaoDeEscolha", t("2 to 4 options, one sentence each.", "2 a 4 opções, uma frase cada.")],
            [t("Short choice", "Escolha curta"), "SegmentedControl", t("2 or 3 options of one or two words.", "2 ou 3 opções de uma ou duas palavras.")],
            [t("Review", "Revisão"), "ListaDeRevisao · BlocoDeRevisao · LinhaDeDado", t("Last step before sending.", "Última etapa antes de enviar.")],
            [t("Errors", "Erros"), "Campo erro · irAoPrimeiroErro · AnuncioDeErros", t("On Continue: the error only below each field, even with 2 or more, and the focus on the first field with an error; screen readers hear how many fields to check.", "Ao Continuar: o erro só embaixo de cada campo, mesmo com 2 ou mais, e o foco no primeiro campo com erro; o leitor de tela ouve quantos campos conferir.")],
            [t("Step notices", "Avisos da etapa"), "MolduraDoCadastro aviso · AlertaComAcao", t("A step needs attention (error) or is waiting (warning, with the clock): at the top of the step, until the person closes it.", "Uma etapa precisa de atenção (erro) ou está aguardando (aviso, com o relógio): no topo da etapa, até a pessoa fechar.")],
            [t("Completion", "Conclusão"), "EstadoFinal", t("After sending, in the same frame.", "Depois de enviar, na mesma moldura.")],
          ]}
        />
        <div id="stepper-avisos" className="scroll-mt-32 space-y-3">
          <p className="text-subtitle font-bold text-foreground">{t("Step notices", "Avisos da etapa")}</p>
          <p className="max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
            {t(
              "The Stepper only marks the step; the message goes in the content area. A notice box, the Alert with action of the DS, sits at the top of the step, above the explanation: red with the “!” when a step needs attention, amber with the clock when a step is waiting. It stays on the next steps until the person closes it with the X. The box is only for situations of the whole step; field errors appear only below each field, even with 2 or more, never in a box or a summary on top.",
              "O Stepper só marca a etapa; a mensagem vai na área de conteúdo. Uma caixa de aviso, o Alerta com ação do DS, fica no topo da etapa, acima da explicação: vermelha com o “!” quando uma etapa precisa de atenção, âmbar com o relógio quando uma etapa está aguardando. Ela fica nas etapas seguintes até a pessoa fechar no X. A caixa é só para situações da etapa inteira; os erros de campo aparecem só embaixo de cada campo, mesmo com 2 ou mais, nunca numa caixa nem num resumo no topo.",
            )}
          </p>
          <AvisosNaEtapa />
          <DataTable
            head={[t("Rule", "Regra"), t("Why", "Por quê")]}
            rows={[
              [t("Above the title of the step, in the content area; inside the Stepper, only the short message on the phone (next rule).", "Acima do título da etapa, na área de conteúdo; dentro do Stepper, só a mensagem curta do celular (próxima regra)."), t("The Stepper says where the person is; the content says what happened and what to do.", "O Stepper diz onde a pessoa está; o conteúdo diz o que aconteceu e o que fazer.")],
              [t("On the phone (screens under 768 px), the vertical list and the accordion show, under the step, a box in the format of the alerts (border and background in the color of the state): the name of the state in bold, in its color, and, below it, a brief context in gray (the step's contexto, such as “Check the ZIP code.”), without an icon. In the accordion, the box takes the whole width of the step and Edit sits inside it, on the right, after a divider. On the computer, only the notice.", "No celular (telas com menos de 768 px), a lista vertical e o acordeão mostram, embaixo da etapa, uma caixa no formato dos alertas (borda e fundo na cor do estado): o nome do estado em negrito, na cor dele, e, embaixo, um contexto breve em cinza (o contexto da etapa, como “Confira o CEP.”), sem ícone. No acordeão, a caixa ocupa a largura toda da etapa e o Editar fica dentro dela, à direita, depois de um divisor. No computador, só o aviso."), t("On the computer, the notice gives the larger context; on the phone, the short sentence keeps the state next to the step.", "No computador, o aviso dá o contexto maior; no celular, a frase curta mantém o estado junto da etapa.")],
              [t("Field errors appear only below each field (Field with error), even with 2 or more: no summary of errors on top of the step. On Continue, the step does not move on and the focus goes to the first field with an error.", "Os erros de campo aparecem só embaixo de cada campo (Campo com erro), mesmo com 2 ou mais: sem resumo de erros no topo da etapa. Ao Continuar, a etapa não avança e o foco vai para o primeiro campo com erro."), t("The message stays next to what must be fixed, and the person does not read the same error twice. Screen readers hear how many fields to check (Error announcement, invisible on screen). The box on top is for situations of the whole step: something that could not be saved, a review in progress.", "A mensagem fica junto do que precisa ser corrigido, e a pessoa não lê o mesmo erro duas vezes. O leitor de tela ouve quantos campos conferir (Anúncio de erros, invisível na tela). A caixa do topo é para situações da etapa inteira: algo que não foi salvo, uma análise em andamento.")],
              [t("Red (error) with the “!” for a step that needs attention; amber with the clock (warning) for a step that is waiting.", "Vermelho (erro) com o “!” para a etapa que precisa de atenção; âmbar com o relógio (aviso) para a etapa que está aguardando."), t("The same color and the same sign as the step in the Stepper: the red one shows the “!” (the icon property of the Alert with action), the waiting one, the clock.", "A mesma cor e o mesmo sinal da etapa no Stepper: a vermelha mostra o “!” (a propriedade de ícone do Alerta com ação), a de aguardando, o relógio.")],
              [t("It stays on the next steps until the person closes it; it does not blink or repeat when the step changes.", "Fica nas etapas seguintes até a pessoa fechar; não pisca nem se repete quando a etapa muda."), t("The person decides when they have read it; screen readers announce it only once.", "A pessoa decide quando já leu; o leitor de tela anuncia só uma vez.")],
              [t("Bold title with what happened and a description with what the person can do.", "Título em negrito com o que aconteceu e descrição com o que a pessoa pode fazer."), t("The pattern of every DS alert.", "O padrão de todo alerta do DS.")],
              [t("Error first, then warning; 16 px between them.", "Erro primeiro, depois aviso; 16 px entre eles."), t("The most urgent comes first.", "O mais urgente vem primeiro.")],
              [t("Closing it takes the focus to the title of the step.", "Ao fechar, o foco vai para o título da etapa."), t("The keyboard does not get lost when the box disappears.", "O teclado não se perde quando a caixa some.")],
            ]}
          />
        </div>
      </section>

      {/* 6. Acessibilidade */}
      <section id="stepper-a11y" className="scroll-mt-32">
        <SectionHeader title={t("Accessibility", "Acessibilidade")} description={t("The state never depends on color alone.", "O estado nunca depende só da cor.")} />
        <Callout title={t("Checklist", "Checklist")}>
          <ul className="list-disc space-y-1 pl-5">
            <li>{t("A nav with a name (rotulo) and an ordered list: the order is the reading order.", "Uma navegação com nome (rotulo) e uma lista ordenada: a ordem é a da leitura.")}</li>
            <li>{t("Each step says its position and state in text for screen readers (“Step 2 of 5, Company (current step)”).", "Cada etapa diz a posição e o estado em texto para leitores de tela (“Etapa 2 de 5, Empresa (etapa atual)”).")}</li>
            <li>{t("With numbers, icons and in the list, states differ by shape and text too: filled, check, “!”, clock, lock, the “Step N” caption and the underline. The bar has only colors: the header says the current step, the notice in the content area says what happened, and screen readers hear the state of each part. The pulse of the current step stops with “reduce motion”.", "Com números, com ícones e na lista, os estados também se diferenciam por forma e texto: cheio, check, “!”, relógio, cadeado, a legenda “Etapa N” e o sublinhado. A barra tem só as cores: o cabeçalho diz a etapa atual, o aviso da área de conteúdo diz o que aconteceu e o leitor de tela ouve o estado de cada parte. O pulso da etapa atual para com “menos movimento”.")}</li>
            <li>{t("Done, attention and waiting steps are buttons, reached with Tab, with a visible focus ring; future and disabled steps are not focusable. A disabled step has aria-disabled and says “unavailable for now”.", "Etapas feitas, com atenção e aguardando são botões, alcançados com Tab, com anel de foco visível; as futuras e as desabilitadas não recebem foco. A desabilitada tem aria-disabled e diz “indisponível por enquanto”.")}</li>
            <li>{t("Step notices are announced once, when they appear (role alert); closing one takes the focus to the title of the step.", "Os avisos da etapa são anunciados uma vez, quando aparecem (role alert); ao fechar um, o foco vai para o título da etapa.")}</li>
            <li>{t("On each change, the focus goes to the title of the step (the screen reader announces it).", "A cada troca, o foco vai para o título da etapa (o leitor de tela anuncia).")}</li>
            <li>{t("Touch targets of at least 44 px; the fields scroll under the gradient of the bar and come out whole at the end; the bar respects the safe area. With “reduce transparency”, the band is solid, without blur.", "Alvos de toque de pelo menos 44 px; os campos rolam por baixo do degradê da barra e saem inteiros no fim; a barra respeita a área segura. Com “menos transparência”, a faixa fica sólida, sem desfoque.")}</li>
            <li>{t("With “reduce motion”, the stretch of the line, checks and entries change without animation.", "Com “menos movimento”, o trecho da linha, os checks e as entradas mudam sem animação.")}</li>
          </ul>
        </Callout>
      </section>

      {/* 7. Uso */}
      <section id="stepper-usage" className="scroll-mt-32 space-y-6">
        <SectionHeader title={t("Usage", "Uso")} description={t("For forms split into three to five screens. With more than five, use the Progress bar (Feedback › Progress): the step-by-step form switches by itself.", "Para formulários divididos em três a cinco telas. Com mais de cinco, use a Barra de progresso (Feedback › Progresso): o cadastro em etapas troca sozinho.")} />
        <DoDont
          dos={[
            t("Short step names (one or two words); the question goes in the title of the screen.", "Nomes curtos (uma ou duas palavras); a pergunta vai no título da tela."),
            t("Let the person go back to done steps without losing what was typed.", "Deixe a pessoa voltar às etapas feitas sem perder o que digitou."),
            t("Back and Continue together in the bottom-right corner, Continue last.", "Voltar e Continuar juntos no canto inferior direito, Continuar por último."),
            t("Choose one model per product and keep it in every flow.", "Escolha um modelo por produto e mantenha em todos os fluxos."),
            t("Up to 5 steps. With more, the Progress bar with “Step X of N” and the name of the step on top.", "Até 5 etapas. Com mais, a Barra de progresso, com “Etapa X de N” e o nome da etapa em cima."),
          ]}
          donts={[
            t("Do not let the person jump to future steps before finishing the current one.", "Não deixe a pessoa pular para etapas futuras antes de concluir a atual."),
            t("Do not put Back on the left and Continue on the right, far from each other.", "Não deixe Voltar à esquerda e Continuar à direita, longe um do outro."),
            t("Do not use it to explain a process: that is the Timeline.", "Não use para explicar um processo: isso é a Linha do tempo."),
            t("Do not cut names with ellipses or give steps different widths.", "Não corte nomes com reticências nem dê larguras diferentes às etapas."),
          ]}
        />
        <CodeBlock>{`import { Stepper, StepperAcordeao } from "@/app/components/ui/stepper";

<Stepper
  rotulo="Etapas do cadastro"
  etapas={[{ titulo: "Seus dados", icone: <UserRound /> }, { titulo: "Empresa" }, { titulo: "Revisão" }]}
  atual={1}                 // índice da etapa atual
  onIrPara={setEtapa}       // opcional: reabrir etapas feitas
  comAtencao={[0]}          // opcional: etapas feitas com algo a corrigir
  aguardando={[1]}          // opcional: etapas esperando algo que não depende da pessoa
  desabilitadas={[2]}       // opcional: etapas que não abrem agora
  variante="abas"           // "abas" | "icones" | "barra" | "vertical"
/>

// Com o formulário: a moldura, a etapa e a barra de Voltar e Continuar
<MolduraDoCadastro
  variante="vertical" etapas={etapas} atual={atual} onIrPara={setEtapa}
  aviso={avisoAberto && <AlertaComAcao tom="erro" titulo="Não encontramos este CEP" onFechar={fecharAviso}>Você pode seguir e corrigir depois.</AlertaComAcao>}
>
  <EtapaDoCadastro titulo="Onde você atende?" tituloRef={ref} barra={<BarraDaEtapa onVoltar={voltar} />} onSubmit={avancar}>
    …campos…
  </EtapaDoCadastro>
</MolduraDoCadastro>`}</CodeBlock>
        <DataTable
          head={[t("Token", "Token"), t("Use", "Uso")]}
          rows={[
            ["--primary · --primary-foreground", t("Current marker, the underline and the part of the current step in the bar; the pulse uses the keyframes of the pillar dots (ds-pilares-pulso) with --primary", "Marcador da atual, o sublinhado e a parte da atual na barra; o pulso usa a animação das bolinhas da Lista de pilares (ds-pilares-pulso) com --primary")],
            [tokens("--info-muted · --info-text · --info"), t("To fill in: light blue circle with the number or icon in blue, in every model; in the bar, the part in the --info mixed with the card background", "A preencher: círculo azul claro com o número ou o ícone em azul, em todos os modelos; na barra, a parte no --info misturado ao fundo do card")],
            ["--success-muted · --success-text · --success", t("Filled in: light green circle with the check; in the bar, the part in the --success mixed with the card background", "Preenchida: círculo verde clarinho com o check; na barra, a parte no --success misturado ao fundo do card")],
            [tokens("--error-muted · --error-text · --error"), t("Alert: solid light pink circle, without an outline, and the “!” (ExclamationMark), in every model; in the bar, the part in the same light pink; on the phone (and always in the accordion), the box in the format of the alerts, with the name of the state in --error-text", "Em alerta: círculo rosa claro sólido, sem contorno, e o “!” (ExclamationMark), em todos os modelos; na barra, a parte no mesmo rosa claro; no celular (e sempre no acordeão), a caixa no formato dos alertas, com o nome do estado em --error-text")],
            [tokens("--warning-muted · --warning-text"), t("Under review: light amber circle and clock, in every model; in the bar, the part in the same light amber; on the phone (and always in the accordion), the box in the format of the alerts, with the name of the state in --warning-text", "Em análise: círculo âmbar claro e relógio, em todos os modelos; na barra, a parte no mesmo âmbar claro; no celular (e sempre no acordeão), a caixa no formato dos alertas, com o nome do estado em --warning-text")],
            ["--disabled · --disabled-foreground", t("Blocked: gray base, lock and name; in the bar, the part in the same light gray (--disabled)", "Bloqueada: base cinza, cadeado e nome; na barra, a parte no mesmo cinza claro (--disabled)")],
                        ["--border · --secondary · --ring", t("Base line under the steps and the line connecting the markers in the side list, always the same gray · empty part of the bar · focus ring", "Linha de base embaixo das etapas e linha que liga os marcadores na lista lateral, sempre do mesmo cinza · parte vazia da barra · anel de foco")],
            ["--duration-normal · --duration-slow · --ease-snappy · --ease-back", t("Color changes · the stretch of the current step sliding and the bar parts filling · marker growing and check entering", "Troca de cor · o trecho da etapa atual deslizando e as partes da barra se preenchendo · marcador crescendo e check entrando")],
            [tokens(".ds-painel-lateral__acoes · --painel-lateral-faixa · --painel-lateral-faixa-vidro · --painel-lateral-desfoque · env(safe-area-inset-bottom)"), t("Band, gradient and blur of the fixed bar (the same as the side panel action bar) · safe area of the phone", "Faixa, degradê e desfoque da barra presa (os mesmos da barra de ação do painel lateral) · área segura do celular")],
          ]}
        />
      </section>
    </div>
  );
}
