import React, { useEffect, useRef, useState } from "react";
import {
  Bell, Building2, CircleAlert, Clock, FileText, Monitor, Smartphone, Tablet, ClipboardCheck, Footprints, Layers, ListChecks, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, UserRound, Users, UsersRound, Lightbulb,
} from "lucide-react";
import { useI18n } from "../../i18n";
import { cn } from "../ui/utils";
import { Stepper, StepperAcordeao, type StepperEtapa, type StepperLigacao, type StepperVariante } from "../ui/stepper";
import { MolduraDoCadastro, EtapaDoCadastro, BarraDaEtapa, LateralDaEtapa, ListaDeRevisao, BlocoDeRevisao, LinhaDeDado } from "../ui/cadastro-lojista";
import { Campo, GradeDeCampos, irAoPrimeiroErro } from "../ui/campo";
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

/* ── Dados de exemplo ─────────────────────────────────────────────── */
function etapasDeExemplo(t: T): StepperEtapa[] {
  return [
    { titulo: t("Your details", "Seus dados"), descricao: t("Name and contact", "Nome e contato"), icone: <UserRound />, resumo: "Ana Souza · ana@exemplo.com" },
    { titulo: t("Company", "Empresa"), descricao: t("Name and team size", "Nome e tamanho da equipe"), icone: <Building2 />, resumo: t("Ateliê Exemplo · 2 to 5 people", "Ateliê Exemplo · 2 a 5 pessoas") },
    { titulo: t("Address", "Endereço"), descricao: t("Where you work", "Onde você atende"), icone: <MapPin />, resumo: t("Rua Exemplo, 100 · Centro", "Rua Exemplo, 100 · Centro") },
    { titulo: t("Preferences", "Preferências"), descricao: t("How we reach you", "Como falamos com você"), icone: <Bell />, resumo: t("Notices by e-mail", "Avisos por e-mail") },
    { titulo: t("Review", "Revisão"), descricao: t("Check before sending", "Confira antes de enviar"), icone: <ClipboardCheck /> },
  ];
}

/** Seis etapas para mostrar os seis estados de uma vez (feita, atenção, aguardando, atual, próxima e desabilitada). Nomes
 *  curtos, para as seis abas caberem com a mesma largura no computador. */
function etapasDosEstados(t: T): StepperEtapa[] {
  const [dados, empresa, endereco, preferencias, revisao] = etapasDeExemplo(t);
  const anexos: StepperEtapa = { titulo: t("Files", "Anexos"), descricao: t("Proof of address", "Comprovante de endereço"), icone: <FileText />, resumo: t("proof.pdf · under review", "comprovante.pdf · em análise") };
  return [{ ...dados!, titulo: t("Details", "Dados") }, empresa!, anexos, endereco!, { ...preferencias!, titulo: t("Notices", "Avisos") }, revisao!];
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
        <AlertaComAcao tom="erro" icone={<CircleAlert />} titulo={t("We could not save the address", "Não conseguimos salvar o endereço")} onFechar={onFecharErro} rotuloFechar={t("Close notice", "Fechar aviso")} className={entradaDoAviso}>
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

/** CEP do exemplo, com o erro embaixo do campo (Campo com erro), na própria etapa. */
type CepDoExemplo = { valor: string; erro?: string; onChange: (v: string) => void };

/** Campos de cada etapa: só componentes do DS (Campo, GradeDeCampos, cartões de escolha, lista de revisão). */
function CamposDaEtapa({ indice, longo = false, onIrPara, cep }: { indice: number; longo?: boolean; onIrPara?: (i: number) => void; cep?: CepDoExemplo }) {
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
        {cep ? (
          <Campo
            rotulo={t("Postcode", "CEP")}
            obrigatorio
            value={cep.valor}
            onChange={(e) => cep.onChange(e.target.value)}
            erro={cep.erro}
            ajuda={t("In this example, any postcode other than 00000-000 is accepted.", "Neste exemplo, qualquer CEP diferente de 00000-000 é aceito.")}
            manterAjudaNoErro
            inputMode="numeric"
            autoComplete="postal-code"
          />
        ) : (
          <Campo rotulo={t("Postcode", "CEP")} obrigatorio defaultValue="00000-000" inputMode="numeric" />
        )}
        <Campo rotulo={t("Number", "Número")} obrigatorio defaultValue="100" inputMode="numeric" />
        <Campo rotulo={t("Street", "Rua")} obrigatorio defaultValue="Rua Exemplo" inteiro />
        <Campo rotulo={t("District", "Bairro")} obrigatorio defaultValue="Centro" />
        <Campo rotulo={t("Complement", "Complemento")} opcional placeholder={t("Room, floor", "Sala, andar")} />
        {longo && (
          <>
            <Campo rotulo={t("City", "Cidade")} obrigatorio defaultValue={t("Sample city", "Cidade Exemplo")} />
            <Campo rotulo={t("State", "Estado")} obrigatorio defaultValue="EX" />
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
  // a pessoa fechar. O CEP não encontrado é erro de campo: aparece embaixo do CEP e a etapa não avança.
  const comAvisos = modelo !== "acordeao";
  const [cep, setCep] = useState("00000-000");
  const [erroCep, setErroCep] = useState<string | undefined>();
  const formRef = useRef<HTMLDivElement>(null);
  const [espera, setEspera] = useState<number[]>([]);
  const [atencao, setAtencao] = useState<number[]>([]);
  const [avisoErro, setAvisoErro] = useState(false);
  const [avisoEspera, setAvisoEspera] = useState(false);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const primeira = useRef(true);
  const ultima = etapas.length - 1;
  const fim = atual > ultima;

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
      if (problema) {
        setErroCep(problema);
        // Depois que o erro aparece, a tela e o foco vão ao campo.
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
  const recomecar = () => { setFeitas([]); setEspera([]); setAtencao([]); setAvisoErro(false); setAvisoEspera(false); setCep("00000-000"); setErroCep(undefined); setAtual(0); };
  const campoCep: CepDoExemplo | undefined = comAvisos ? { valor: cep, erro: erroCep, onChange: (v) => { setCep(v); setErroCep(undefined); } } : undefined;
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
        <StepperAcordeao etapas={etapas} atual={atual} concluidas={feitas} onIrPara={setAtual} rotulo={rotulo}>
          <form onSubmit={avancar} noValidate className="@container/etapa">
            <div className="px-4 pb-8 pt-6 @min-[40rem]/etapa:px-6">
              {textos[atual] && <p className="mb-6 max-w-2xl text-body-sm leading-relaxed text-muted-foreground">{textos[atual]!.explicacao}</p>}
              <CamposDaEtapa indice={atual} longo={longo} onIrPara={setAtual} />
            </div>
            {barra}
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
          obrigatorios={atual < 4 ? t("* Required fields", "* Campos obrigatórios") : undefined}
          barra={barra}
          onSubmit={avancar}
        >
          <div ref={formRef}>
            <CamposDaEtapa indice={atual} longo={longo} onIrPara={setAtual} cep={campoCep} />
          </div>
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
/** Um modelo com todos os estados ao mesmo tempo, num espaço do tamanho de um celular, de um tablet ou de um computador. */
function EstadosELargura({ modelo, nome }: { modelo: Modelo; nome: string }) {
  const { t } = useI18n();
  // Fora do acordeão, seis etapas com os seis estados: feita, atenção, aguardando, atual, próxima e desabilitada.
  const seis = modelo !== "acordeao";
  const etapas = seis ? etapasDosEstados(t) : etapasDeExemplo(t);
  const [tela, setTela] = useState<"celular" | "tablet" | "computador">("computador");
  const [atual, setAtual] = useState(seis ? 3 : 2);
  const concluidas = (seis ? [0, 1, 2, 3] : [0, 1, 2]).filter((i) => i !== atual);
  const comAtencao = atual === 1 ? [] : [1];
  const aguardando = seis && atual !== 2 ? [2] : [];
  const desabilitadas = seis ? [5] : [];
  const indice = seis ? indiceDoExemplo[atual] ?? -1 : atual;
  const rotulo = `${t("Every state", "Todos os estados")} · ${nome}`;
  const larguras = { celular: "min(360px, 100%)", tablet: "min(720px, 100%)", computador: "100%" } as const;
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
      <div className="mx-auto mt-6 transition-[width] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none" style={{ width: larguras[tela] }}>
        {modelo === "acordeao" ? (
          <StepperAcordeao etapas={etapas} atual={atual} concluidas={concluidas} comAtencao={comAtencao} onIrPara={setAtual} rotulo={rotulo}>{conteudo}</StepperAcordeao>
        ) : modelo === "vertical" ? (
          <MolduraDoCadastro variante="vertical" etapas={etapas} atual={atual} concluidas={concluidas} comAtencao={comAtencao} aguardando={aguardando} desabilitadas={desabilitadas} onIrPara={setAtual} rotulo={rotulo} tituloDaLista={t("Sign-up", "Cadastro")}>
            <EtapaDoCadastro titulo={indice >= 0 ? perguntas(t)[indice]!.titulo : t("Send a proof of address", "Envie um comprovante de endereço")} explicacao={indice >= 0 ? perguntas(t)[indice]!.explicacao : t("A recent bill in your name or the company's.", "Uma conta recente no seu nome ou no da empresa.")}>
              {indice >= 0 ? <CamposDaEtapa indice={indice} onIrPara={setAtual} /> : conteudo}
            </EtapaDoCadastro>
          </MolduraDoCadastro>
        ) : (
          <Stepper variante={modelo} etapas={etapas} atual={atual} concluidas={concluidas} comAtencao={comAtencao} aguardando={aguardando} desabilitadas={desabilitadas} onIrPara={modelo === "barra" ? undefined : setAtual} rotulo={rotulo} />
        )}
      </div>
    </ShowcaseCard>
  );
}

/* ── Proposta: ligação entre as etapas ─────────────────────────────── */
/**
 * As duas propostas de ligação entre as etapas, lado a lado com o desenho de hoje, nos modelos com marcadores: a trilha
 * com ícones, as abas numeradas e a lista lateral. Os seis estados de uma vez; no celular, as três lado a lado na
 * largura de um celular; no computador, uma embaixo da outra, na largura toda.
 */
function PropostaDeLigacao() {
  const { t } = useI18n();
  const [tela, setTela] = useState<"celular" | "computador">("computador");
  const etapas = etapasDosEstados(t);
  const estados = { etapas, atual: 3, concluidas: [0, 1, 2], comAtencao: [1], aguardando: [2], desabilitadas: [5], onIrPara: () => undefined };
  const opcoes: { ligacao: StepperLigacao; selo: string; nome: string }[] = [
    { ligacao: "linha", selo: t("Today", "Hoje"), nome: t("Gray line that gets darker as the person moves on", "Linha cinza que escurece conforme a pessoa avança") },
    { ligacao: "suave", selo: t("Proposal A", "Proposta A"), nome: t("Soft divider: one tone, fading at the ends", "Divisor suave: um tom só, que some nas pontas") },
    { ligacao: "embaixo", selo: t("Proposal B", "Proposta B"), nome: t("Line below, as in the numbered tabs", "Linha embaixo, como nas abas numeradas") },
  ];
  const modelos: { variante: StepperVariante; nome: string; opcoes: StepperLigacao[]; hoje?: string }[] = [
    { variante: "icones", nome: t("Icon trail", "Trilha com ícones"), opcoes: ["linha", "suave", "embaixo"] },
    { variante: "abas", nome: t("Numbered tabs", "Abas numeradas"), opcoes: ["linha", "suave"], hoje: t("Gray base line from end to end, with the underline of the current step", "Linha cinza de base de ponta a ponta, com o sublinhado da etapa atual") },
    { variante: "vertical", nome: t("Side list", "Lista lateral"), opcoes: ["linha", "suave", "embaixo"] },
  ];
  const celular = tela === "celular";
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-body-sm font-semibold text-foreground">{t("See it on", "Ver no")}</p>
        <SegmentedControl
          aria-label={t("Screen size of the proposals", "Tamanho da tela das propostas")}
          size="sm"
          value={tela}
          onValueChange={(v) => setTela(v)}
          options={[
            { value: "celular", label: t("Phone", "Celular"), icon: <Smartphone aria-hidden /> },
            { value: "computador", label: t("Computer", "Computador"), icon: <Monitor aria-hidden /> },
          ]}
        />
      </div>
      {modelos.map((m) => {
        const vertical = m.variante === "vertical";
        return (
          <ShowcaseCard key={m.variante}>
            <div data-proposta={m.variante} className="space-y-5">
              <p className="text-body font-bold text-foreground">{m.nome}</p>
              {vertical && celular ? (
                <p className="text-body-sm text-muted-foreground">{t("On the phone, the side list becomes the progress bar, which has no line between steps: nothing changes there.", "No celular, a lista lateral vira a barra de progresso, que não tem linha entre as etapas: nada muda ali.")}</p>
              ) : (
                <div className={cn("grid gap-6", celular || vertical ? "md:grid-cols-3" : "grid-cols-1")}>
                  {m.opcoes.map((lig) => {
                    const o = opcoes.find((x) => x.ligacao === lig)!;
                    return (
                      <div key={lig} data-ligacao={lig} className="min-w-0 space-y-3">
                        <p className="text-body-sm">
                          <span className={cn("font-semibold", lig === "linha" ? "text-muted-foreground" : "text-primary-text")}>{o.selo}</span>
                          <span className="text-muted-foreground"> · {lig === "linha" && m.hoje ? m.hoje : o.nome}</span>
                        </p>
                        <div className="mx-auto" style={{ width: celular ? "min(360px, 100%)" : vertical ? "min(288px, 100%)" : "100%" }}>
                          <Stepper variante={m.variante} ligacao={lig} {...estados} rotulo={`${m.nome} · ${o.selo}`} />
                        </div>
                      </div>
                    );
                  })}
                  {m.variante === "abas" && (
                    <p className={cn("self-center text-body-sm text-muted-foreground", !celular && "-mt-2")}>{t("Proposal B is already the design of the numbered tabs: the base line with the underline of the current step.", "A proposta B já é o desenho das abas numeradas: a linha de base com o sublinhado da etapa atual.")}</p>
                  )}
                </div>
              )}
            </div>
          </ShowcaseCard>
        );
      })}
    </div>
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
                obrigatorios={c.etapa < 3 ? t("* Required fields", "* Campos obrigatórios") : undefined}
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
  /* Os seis estados de uma vez: feita, atenção, aguardando, atual, próxima e desabilitada. */
  const seisEstados = { etapas: etapasDosEstados(t), atual: 3, concluidas: [0, 1, 2], comAtencao: [1], aguardando: [2], desabilitadas: [5] };

  const modelos: FichaDoModelo[] = [
    {
      id: "stepper-modelo-abas", modelo: "abas", selo: t("Standard", "Padrão"),
      titulo: t("Numbered tabs", "Abas numeradas"),
      ideia: t("Numbered tabs side by side over a line, all with the same width. The underline of the current step slides from one tab to the next.", "Abas numeradas lado a lado sobre uma linha, todas com a mesma largura. O sublinhado da etapa atual desliza de uma aba para a outra."),
      estados: [
        [t("Next", "Próxima"), t("Gray outline, gray number and gray name.", "Contorno cinza, número cinza e nome cinza.")],
        [t("Current", "Atual"), t("Number in a red circle, dark bold name and the red underline.", "Número em círculo vermelho, nome em negrito escuro e o sublinhado vermelho.")],
        [t("Done (already passed)", "Feita (já passou)"), t("Light green circle with a green check in place of the number; “Step 1” stays under the name; with the mouse over, the outline turns green and the name is underlined.", "Círculo verde clarinho com check verde no lugar do número; “Etapa 1” continua embaixo do nome; com o mouse em cima, o contorno fica verde e o nome ganha sublinhado.")],
        [t("Needs attention", "Precisa de atenção"), t("Light pink circle with a solid red outline and “!” in place of the number, with the pulse of the pillar dots; “Step 2” stays under the name.", "Círculo rosa claro com contorno vermelho contínuo e “!” no lugar do número, com o pulso das bolinhas da Lista de pilares; “Etapa 2” continua embaixo do nome.")],
        [t("Waiting", "Aguardando"), t("Light amber circle with an amber clock in place of the number; “Step 3” stays under the name. Opens again with a click.", "Círculo âmbar claro com relógio âmbar no lugar do número; “Etapa 3” continua embaixo do nome. Abre de novo com um clique.")],
        [t("Disabled", "Desabilitada"), t("Gray base with a gray lock in place of the number; the name and “Step 6” in the disabled gray; no click.", "Base cinza com cadeado cinza no lugar do número; o nome e “Etapa 6” no cinza de desabilitado; sem clique.")],
      ],
      larguras: [
        t("“Step X of N · name” above and only the 32 px numbers.", "“Etapa X de N · nome” em cima e só os números de 32 px."),
        t("Names when all fit with equal widths; otherwise, the same as the phone.", "Nomes quando todos cabem com a mesma largura; senão, igual ao celular."),
        t("Names and 40 px markers; larger names from 960 px.", "Nomes e marcadores de 40 px; nomes maiores a partir de 960 px."),
      ],
      melhor: [t("Most forms of 3 to 6 steps.", "A maioria dos formulários de 3 a 6 etapas."), t("When the step names say enough on their own.", "Quando os nomes das etapas já dizem o bastante.")],
      evite: [t("Long names: the tabs go compact sooner.", "Nomes longos: as abas ficam compactas mais cedo.")],
      movimento: t("The underline slides to the next tab; the check enters with a small bounce; the step that needs attention pulses like the pillar dots.", "O sublinhado desliza para a próxima aba; o check entra com um pequeno salto; a etapa que precisa de atenção pulsa como as bolinhas da Lista de pilares."),
      inicio: 1,
    },
    {
      id: "stepper-modelo-icones", modelo: "icones", selo: t("Model 1", "Modelo 1"),
      titulo: t("Icon trail", "Trilha com ícones"),
      ideia: t("One icon per step, joined by a line. It moves like the Timeline: the line fills up to the next step and only then its marker lights up and grows.", "Um ícone por etapa, ligados por uma linha. Anda como a Timeline: a linha se preenche até a próxima etapa e só então o marcador dela acende e cresce."),
      estados: [
        [t("Next", "Próxima"), t("Gray outline with the gray icon; light gray line.", "Contorno cinza com o ícone cinza; linha cinza clara.")],
        [t("Current", "Atual"), t("Red circle with the white icon, a little bigger and with a shadow.", "Círculo vermelho com o ícone branco, um pouco maior e com sombra.")],
        [t("Done (already passed)", "Feita (já passou)"), t("Light green circle with a green check; the line up to the next step fills in a slightly darker gray.", "Círculo verde clarinho com check verde; a linha até a próxima etapa se preenche num cinza um pouco mais forte.")],
        [t("Needs attention", "Precisa de atenção"), t("Light pink circle with a solid red outline and “!” inside, pulsing like the pillar dots.", "Círculo rosa claro com contorno vermelho contínuo e “!” dentro, pulsando como as bolinhas da Lista de pilares.")],
        [t("Waiting", "Aguardando"), t("Light amber circle with an amber clock in place of the icon. Opens again with a click.", "Círculo âmbar claro com relógio âmbar no lugar do ícone. Abre de novo com um clique.")],
        [t("Disabled", "Desabilitada"), t("Gray base with a gray lock in place of the icon and the name in the disabled gray; no click.", "Base cinza com cadeado cinza no lugar do ícone e o nome no cinza de desabilitado; sem clique.")],
      ],
      larguras: [
        t("Only the 32 px icons and “Step X of N · name” above.", "Só os ícones de 32 px e “Etapa X de N · nome” em cima."),
        t("Names under the icons when all fit.", "Nomes embaixo dos ícones quando todos cabem."),
        t("48 px icons with names.", "Ícones de 48 px com nomes."),
      ],
      melhor: [t("Flows for the general public, with 3 to 5 steps of clearly different subjects.", "Fluxos para o público em geral, com 3 a 5 etapas de assuntos bem diferentes.")],
      evite: [t("Steps without a clear icon (do not force a symbol). More than 5 steps.", "Etapas sem um ícone claro (não force um símbolo). Mais de 5 etapas.")],
      movimento: t("The line travels to the next step, the marker lights up afterwards with a small spring and the check enters with a small bounce: the same motion as the Timeline.", "A linha vai até a próxima etapa, o marcador acende depois, com uma pequena mola, e o check entra com um pequeno salto: o mesmo movimento da Timeline."),
    },
    {
      id: "stepper-modelo-barra", modelo: "barra", selo: t("Model 2", "Modelo 2"),
      titulo: t("Progress bar", "Barra de progresso"),
      ideia: t("“Step 2 of 5”, the name of the step and the next one, over a bar split into equal parts: light green (passed), light pink (active), red (error), light amber with the clock (waiting), gray (not reached yet) and gray with the lock in a circle (disabled).", "“Etapa 2 de 5”, o nome da etapa e a próxima, sobre uma barra dividida em partes iguais: verde claro (passou), rosa claro (ativa), vermelho (erro), âmbar claro com o relógio (aguardando), cinza (ainda não chegou) e cinza com o cadeado num círculo (desabilitada)."),
      estados: [
        [t("Next", "Próxima"), t("Gray part (not reached yet).", "Parte cinza (ainda não chegou).")],
        [t("Current", "Atual"), t("Light pink part, and the name above.", "Parte rosa clara, e o nome em cima.")],
        [t("Done (already passed)", "Feita (já passou)"), t("Light green part.", "Parte verde clara.")],
        [t("Error / needs attention", "Erro / precisa de atenção"), t("Red part with the alert sign in the middle, which pulses like the pillar dots.", "Parte vermelha com o sinal de alerta no meio, que pulsa como as bolinhas da Lista de pilares.")],
        [t("Waiting", "Aguardando"), t("Light amber part with the clock in a light amber circle in the middle, the same as the marker of the other models; without a pulse.", "Parte âmbar clara com o relógio num círculo âmbar claro no meio, igual ao marcador dos outros modelos; sem pulso.")],
        [t("Disabled", "Desabilitada"), t("Gray part with the lock in a gray circle in the middle, the same as the marker of the other models.", "Parte cinza com o cadeado num círculo cinza no meio, igual ao marcador dos outros modelos.")],
      ],
      larguras: [
        t("The same; “Next” hides below 384 px; the signs in the middle of the bar are 24 px (32 px from 640 px).", "Igual; “Próxima” some abaixo de 384 px; os sinais no meio da barra têm 24 px (32 px a partir de 640 px)."),
        t("The same.", "Igual."),
        t("The same.", "Igual."),
      ],
      melhor: [t("Phones, drawers, dialogs and side panels.", "Celular, gavetas, janelas e painéis laterais.")],
      evite: [t("When the person needs to jump to a done step (the parts are not buttons). More than 7 steps.", "Quando a pessoa precisa pular para uma etapa feita (as partes não são botões). Mais de 7 etapas.")],
      movimento: t("The part of the step that ends turns light green, then the next one lights up in light pink; the name rises a little when it changes.", "A parte da etapa que termina fica verde clara e depois a próxima se acende em rosa claro; o nome sobe um pouco quando muda."),
    },
    {
      id: "stepper-modelo-lateral", modelo: "vertical", selo: t("Model 3", "Modelo 3"),
      titulo: t("Side list with summary", "Lista lateral com resumo"),
      ideia: t("The steps in a column on the left, with a description; done steps show what was filled in. It moves like the Timeline, from top to bottom.", "As etapas numa coluna à esquerda, com descrição; as feitas mostram o que foi preenchido. Anda como a Timeline, de cima para baixo."),
      estados: [
        [t("Next", "Próxima"), t("Gray outline with the gray icon; gray name and description.", "Contorno cinza com o ícone cinza; nome e descrição em cinza.")],
        [t("Current", "Atual"), t("Red circle, a little bigger, and the name in bold.", "Círculo vermelho, um pouco maior, e o nome em negrito.")],
        [t("Done (already passed)", "Feita (já passou)"), t("Light green circle with a green check and the summary of what was filled in; with the mouse over, the outline turns green and the name is underlined.", "Círculo verde clarinho com check verde e o resumo do que foi preenchido; com o mouse em cima, o contorno fica verde e o nome ganha sublinhado.")],
        [t("Needs attention", "Precisa de atenção"), t("Light pink circle with a solid red outline, “!” inside (pulsing) and the text “! Needs attention” in red.", "Círculo rosa claro com contorno vermelho contínuo, “!” dentro (pulsando) e o texto “! Precisa de atenção” em vermelho.")],
        [t("Waiting", "Aguardando"), t("Light amber circle with the clock, the summary and the text “Waiting” in amber, with the clock.", "Círculo âmbar claro com o relógio, o resumo e o texto “Aguardando” em âmbar, com o relógio.")],
        [t("Disabled", "Desabilitada"), t("Gray base with the lock, the name in the disabled gray and the text “Unavailable for now”, with the lock; no click.", "Base cinza com o cadeado, o nome no cinza de desabilitado e o texto “Indisponível por enquanto”, com o cadeado; sem clique.")],
      ],
      larguras: [
        t("Becomes the progress bar on top.", "Vira a barra de progresso no topo."),
        t("Progress bar on top (below 896 px of space).", "Barra de progresso no topo (abaixo de 896 px de espaço)."),
        t("Column of 288 px on the left, fixed while the form scrolls.", "Coluna de 288 px à esquerda, parada enquanto o formulário rola."),
      ],
      melhor: [t("Long forms on a computer (5 to 8 steps), filled in more than one sitting.", "Formulários longos no computador (5 a 8 etapas), preenchidos em mais de uma vez.")],
      evite: [t("Narrow spaces as the main layout: there it is the progress bar.", "Espaços estreitos como desenho principal: ali ele é a barra de progresso.")],
      movimento: t("The line travels from one step to the next, top to bottom, and the next marker lights up afterwards: the same motion as the Timeline.", "A linha vai de uma etapa para a próxima, de cima para baixo, e o marcador seguinte acende depois: o mesmo movimento da Timeline."),
      inicio: 2,
    },
    {
      id: "stepper-modelo-acordeao", modelo: "acordeao", selo: t("Model 4", "Modelo 4"),
      titulo: t("Accordion", "Acordeão"),
      ideia: t("All steps on one page, one under the other. The current one opens with its fields; done ones close with a summary and Edit.", "Todas as etapas numa página só, uma embaixo da outra. A atual abre com os campos; as feitas fecham com um resumo e Editar."),
      estados: [
        [t("Next", "Próxima"), t("Closed card, gray outline marker and gray title.", "Card fechado, marcador de contorno cinza e título cinza.")],
        [t("Current", "Atual"), t("Open card with a slightly stronger border, red marker and the fields.", "Card aberto com borda um pouco mais forte, marcador vermelho e os campos.")],
        [t("Done (already passed)", "Feita (já passou)"), t("Closed card, light green circle with a green check, the summary and Edit.", "Card fechado, círculo verde clarinho com check verde, o resumo e Editar.")],
        [t("Needs attention", "Precisa de atenção"), t("Light pink circle with a solid red outline and “!” (pulsing), the text “! Needs attention” in red and Edit.", "Círculo rosa claro com contorno vermelho contínuo e “!” (pulsando), o texto “! Precisa de atenção” em vermelho e Editar.")],
      ],
      larguras: [
        t("Full width, one step under the other.", "Largura toda, uma etapa embaixo da outra."),
        t("The same.", "Igual."),
        t("The same; use a maximum width of about 768 px.", "Igual; use largura máxima de uns 768 px."),
      ],
      melhor: [t("Checkout-like flows with 3 to 5 short steps. Phones: the page grows down.", "Fluxos como um checkout, com 3 a 5 etapas curtas. Celular: a página cresce para baixo.")],
      evite: [t("Steps with many fields (the page gets too long).", "Etapas com muitos campos (a página fica comprida demais).")],
      movimento: t("The open step enters with a short fade and slide; the focus goes to its title.", "A etapa aberta entra com um esmaecer e um deslizar curtos; o foco vai para o título dela."),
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
            [t("State", "Estado"), t("The situation of each step: next, current, done, needs attention, waiting or disabled. The same six in every model.", "A situação de cada etapa: próxima, atual, feita, precisa de atenção, aguardando ou desabilitada. Os mesmos seis em todos os modelos.")],
            [t("Responsiveness", "Responsividade"), t("How each model changes with the width of its space (phone, tablet, computer). Shown inside each model.", "Como cada modelo muda com a largura do espaço (celular, tablet, computador). Aparece dentro de cada modelo.")],
            [t("Controls", "Controles"), t("Back and Continue, the same bar in every model.", "Voltar e Continuar, a mesma barra em todos os modelos.")],
          ]}
        />
        <FluxoDeExemplo modelo="abas" rotulo={t("Steps of the sign-up", "Etapas do cadastro")} inicio={1} />
        <p className="text-body-sm text-muted-foreground">
          {t(
            "Try it: Continue and Back move between steps; a done step opens again with a click (nothing typed is lost). After Company and Address, a notice appears above the title and stays on the next steps until you close it.",
            "Experimente: Continuar e Voltar mudam de etapa; uma etapa feita abre de novo com um clique (nada do que foi digitado se perde). Depois de Empresa e de Endereço, um aviso aparece acima do título e fica nas etapas seguintes até você fechar.",
          )}
        </p>
      </section>

      {/* 2. Estados: o que cada um significa */}
      <section id="stepper-estados" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("States: what each one means", "Estados: o que cada um significa")}
          description={t(
            "The six states are the same in every model and use only DS tokens. Green means the person already passed the step; red, that it needs attention; amber, that it waits for something that does not depend on the person; the filled brand color, where the person is; gray outline, what is still ahead; gray base with a lock, what cannot be opened now. The line between steps is always gray. The state never depends on color alone: check, “!”, clock, lock, the “Step N” caption and a sentence; the step that needs attention pulses.",
            "Os seis estados são os mesmos em todos os modelos e usam só tokens do DS. Verde quer dizer que a pessoa já passou pela etapa; vermelho, que ela precisa de atenção; âmbar, que ela espera algo que não depende da pessoa; a cor da marca cheia, onde a pessoa está; contorno cinza, o que ainda vem; base cinza com cadeado, o que não pode ser aberto agora. A linha entre as etapas é sempre cinza. O estado nunca depende só da cor: check, “!”, relógio, cadeado, a legenda “Etapa N” e uma frase; a etapa que precisa de atenção pulsa.",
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
            [t("Next", "Próxima"), t("Still ahead; it opens after the previous ones.", "Ainda vem; abre depois das anteriores."), t("Gray outline, gray number", "Contorno cinza, número cinza"), t("Gray outline, gray icon", "Contorno cinza, ícone cinza"), t("Gray", "Cinza"), tokens("--graphite-200 · --muted-foreground · --secondary")],
            [t("Current", "Atual"), t("Where the person is now.", "Onde a pessoa está agora."), t("Red circle, white number, underline", "Círculo vermelho, número branco, sublinhado"), t("Red circle, white icon, a little bigger", "Círculo vermelho, ícone branco, um pouco maior"), t("Light pink", "Rosa claro"), tokens("--primary · --primary-foreground · --primary-muted")],
            [t("Done (already passed)", "Feita (já passou)"), t("Completed; opens again with a click.", "Preenchida; abre de novo com um clique."), t("Light green, check in place of the number; “Step N” under the name", "Verde clarinho, check no lugar do número; “Etapa N” embaixo do nome"), t("Light green, check in place of the icon", "Verde clarinho, check no lugar do ícone"), t("Light green", "Verde claro"), tokens("--success-muted · --success-text · --success/40")],
            [t("Needs attention", "Precisa de atenção"), t("Passed, but something must be fixed.", "Já passou, mas algo precisa ser corrigido."), t("Light pink, solid red outline, “!” in place of the number, pulsing", "Rosa claro, contorno vermelho contínuo, “!” no lugar do número, pulsando"), t("Light pink, solid red outline, “!” in place of the icon, pulsing", "Rosa claro, contorno vermelho contínuo, “!” no lugar do ícone, pulsando"), t("Red, with the pulsing alert sign", "Vermelho, com o sinal de alerta pulsando"), tokens("--error-muted · --error-text · --error · --error-foreground")],
            [t("Waiting", "Aguardando"), t("Passed, but waits for something that does not depend on the person (a review, a confirmation). Opens again with a click.", "Já passou, mas espera algo que não depende da pessoa (uma análise, uma confirmação). Abre de novo com um clique."), t("Light amber, clock in place of the number", "Âmbar claro, relógio no lugar do número"), t("Light amber, clock in place of the icon", "Âmbar claro, relógio no lugar do ícone"), t("Light amber, clock in a circle", "Âmbar claro, relógio num círculo"), tokens("--warning-muted · --warning-text")],
            [t("Disabled", "Desabilitada"), t("The person cannot open it or move on to it now. Say near the Stepper when it opens.", "A pessoa não pode abrir nem avançar para ela agora. Diga perto do Stepper quando ela abre."), t("Gray base, gray lock in place of the number, name in the disabled gray", "Base cinza, cadeado cinza no lugar do número, nome no cinza de desabilitado"), t("Gray base, gray lock in place of the icon", "Base cinza, cadeado cinza no lugar do ícone"), t("Gray, lock in a circle", "Cinza, cadeado num círculo"), tokens("--disabled · --disabled-foreground")],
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
            {m.modelo === "icones" && (
              <div id="stepper-proposta-ligacao" className="scroll-mt-32 space-y-3">
                <p className="text-label font-semibold uppercase tracking-[0.08em] text-primary-text">{t("Proposal being chosen", "Proposta em escolha")}</p>
                <p className="text-subtitle font-bold text-foreground">{t("Line between the steps: two proposals", "Linha entre as etapas: duas propostas")}</p>
                <p className="max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
                  {t(
                    "Two ways to link the steps without the line getting darker as the person moves on: one tone only, in both. A: the soft divider of the DS (fades at the ends), passing behind the markers, the same on the computer and on the phone. B: no line between the markers; the base line below and the stretch of the current step, as in the numbered tabs. Today's design stays as it is until one of them is chosen.",
                    "Dois jeitos de ligar as etapas sem a linha escurecer conforme a pessoa avança: um tom só, nas duas. A: o divisor suave do DS (some nas pontas), passando por trás dos marcadores, igual no computador e no celular. B: sem linha entre os marcadores; a linha de base embaixo e o trecho da etapa atual, como nas abas numeradas. O desenho de hoje continua como está até uma delas ser escolhida.",
                  )}
                </p>
                <PropostaDeLigacao />
                <DataTable
                  head={[t("Model", "Modelo"), t("Proposal A · soft divider", "Proposta A · divisor suave"), t("Proposal B · line below", "Proposta B · linha embaixo")]}
                  rows={[
                    [t("Icon trail", "Trilha com ícones"), t("One line through the whole trail, behind the icons, fading at the two ends. On the phone it stays whole instead of short dashes.", "Uma linha pela trilha toda, por trás dos ícones, que some nas duas pontas. No celular continua inteira, sem os tracinhos."), t("No line between the icons; the gray base line below and the stretch of the current step in the brand color, sliding when the step changes. The same on the phone.", "Sem linha entre os ícones; a linha cinza de base embaixo e o trecho da etapa atual na cor da marca, que desliza quando a etapa muda. Igual no celular.")],
                    [t("Numbered tabs", "Abas numeradas"), t("The base line under the tabs fades at the ends; the underline of the current step stays.", "A linha de base embaixo das abas some nas pontas; o sublinhado da etapa atual continua."), t("It is already the design of the tabs.", "Já é o desenho das abas.")],
                    [t("Side list", "Lista lateral"), t("The same line, from top to bottom, behind the markers. On the phone the list becomes the bar: nothing changes there.", "A mesma linha, de cima para baixo, por trás dos marcadores. No celular a lista vira a barra: nada muda ali."), t("The base line beside the list and the stretch of the current step in the brand color. On the phone, nothing changes.", "A linha de base ao lado da lista e o trecho da etapa atual na cor da marca. No celular, nada muda.")],
                    [t("Progress bar · Accordion", "Barra de progresso · Acordeão"), t("Not applicable: they have no line between steps.", "Não se aplica: não têm linha entre as etapas."), t("Not applicable.", "Não se aplica.")],
                  ]}
                />
              </div>
            )}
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
                      obrigatorios={t("* Required fields", "* Campos obrigatórios")}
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
            [t("Form + side card", "Formulário + card ao lado"), "EtapaDoCadastro lateral · LateralDaEtapa · Alert", t("Data that needs a reason (document, address).", "Dado que precisa de motivo (documento, endereço).")],
            [t("Choice cards", "Cartões de escolha"), "GrupoDeCartoesDeEscolha · CartaoDeEscolha", t("2 to 4 options, one sentence each.", "2 a 4 opções, uma frase cada.")],
            [t("Short choice", "Escolha curta"), "SegmentedControl", t("2 or 3 options of one or two words.", "2 ou 3 opções de uma ou duas palavras.")],
            [t("Review", "Revisão"), "ListaDeRevisao · BlocoDeRevisao · LinhaDeDado", t("Last step before sending.", "Última etapa antes de enviar.")],
            [t("Errors", "Erros"), "Campo erro · ResumoDeErros", t("On Continue: error in each field and, with 2 or more, the summary on top.", "Ao Continuar: erro em cada campo e, com 2 ou mais, o resumo no topo.")],
            [t("Step notices", "Avisos da etapa"), "MolduraDoCadastro aviso · AlertaComAcao", t("A step needs attention (error) or is waiting (warning, with the clock): above the title, until the person closes it.", "Uma etapa precisa de atenção (erro) ou está aguardando (aviso, com o relógio): acima do título, até a pessoa fechar.")],
            [t("Completion", "Conclusão"), "EstadoFinal", t("After sending, in the same frame.", "Depois de enviar, na mesma moldura.")],
          ]}
        />
        <div id="stepper-avisos" className="scroll-mt-32 space-y-3">
          <p className="text-subtitle font-bold text-foreground">{t("Step notices", "Avisos da etapa")}</p>
          <p className="max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
            {t(
              "The Stepper only marks the step; the message goes in the content area. A notice box, the Alert with action of the DS, sits above the title of the step: red with the “!” when a step needs attention, amber with the clock when a step is waiting. It stays on the next steps until the person closes it with the X. The box is only for situations of the whole step; field validation stays below the field, never in the box on top.",
              "O Stepper só marca a etapa; a mensagem vai na área de conteúdo. Uma caixa de aviso, o Alerta com ação do DS, fica acima do título da etapa: vermelha com o “!” quando uma etapa precisa de atenção, âmbar com o relógio quando uma etapa está aguardando. Ela fica nas etapas seguintes até a pessoa fechar no X. A caixa é só para situações da etapa inteira; validação de campo fica abaixo do campo, nunca na caixa do topo.",
            )}
          </p>
          <AvisosNaEtapa />
          <DataTable
            head={[t("Rule", "Regra"), t("Why", "Por quê")]}
            rows={[
              [t("Above the title of the step, in the content area; never as a sentence inside the Stepper.", "Acima do título da etapa, na área de conteúdo; nunca como frase dentro do Stepper."), t("The Stepper says where the person is; the content says what happened and what to do.", "O Stepper diz onde a pessoa está; o conteúdo diz o que aconteceu e o que fazer.")],
              [t("Field validation stays below the field, never in the box on top: the error of a required or invalid field (Field with error), in the step itself, and the step does not move on.", "Validação de campo fica abaixo do campo, nunca na caixa do topo: o erro de um campo obrigatório ou inválido (Campo com erro), na própria etapa, e a etapa não avança."), t("The message stays next to what must be fixed. The box on top is for situations of the whole step: something that could not be saved, a review in progress.", "A mensagem fica junto do que precisa ser corrigido. A caixa do topo é para situações da etapa inteira: algo que não foi salvo, uma análise em andamento.")],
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
            <li>{t("States differ by shape and text too: filled, outline, red outline, check, “!”, clock, lock, the “Step N” caption and the underline. The pulse stops with “reduce motion”.", "Os estados também se diferenciam por forma e texto: cheio, contorno, contorno vermelho, check, “!”, relógio, cadeado, a legenda “Etapa N” e o sublinhado. O pulso para com “menos movimento”.")}</li>
            <li>{t("Done, attention and waiting steps are buttons, reached with Tab, with a visible focus ring; future and disabled steps are not focusable. A disabled step has aria-disabled and says “unavailable for now”.", "Etapas feitas, com atenção e aguardando são botões, alcançados com Tab, com anel de foco visível; as futuras e as desabilitadas não recebem foco. A desabilitada tem aria-disabled e diz “indisponível por enquanto”.")}</li>
            <li>{t("Step notices are announced once, when they appear (role alert); closing one takes the focus to the title of the step.", "Os avisos da etapa são anunciados uma vez, quando aparecem (role alert); ao fechar um, o foco vai para o título da etapa.")}</li>
            <li>{t("On each change, the focus goes to the title of the step (the screen reader announces it).", "A cada troca, o foco vai para o título da etapa (o leitor de tela anuncia).")}</li>
            <li>{t("Touch targets of at least 44 px; the fields scroll under the gradient of the bar and come out whole at the end; the bar respects the safe area. With “reduce transparency”, the band is solid, without blur.", "Alvos de toque de pelo menos 44 px; os campos rolam por baixo do degradê da barra e saem inteiros no fim; a barra respeita a área segura. Com “menos transparência”, a faixa fica sólida, sem desfoque.")}</li>
            <li>{t("With “reduce motion”, lines, checks and entries change without animation.", "Com “menos movimento”, linhas, checks e entradas mudam sem animação.")}</li>
          </ul>
        </Callout>
      </section>

      {/* 7. Uso */}
      <section id="stepper-usage" className="scroll-mt-32 space-y-6">
        <SectionHeader title={t("Usage", "Uso")} description={t("For forms split into three to eight screens.", "Para formulários divididos em três a oito telas.")} />
        <DoDont
          dos={[
            t("Short step names (one or two words); the question goes in the title of the screen.", "Nomes curtos (uma ou duas palavras); a pergunta vai no título da tela."),
            t("Let the person go back to done steps without losing what was typed.", "Deixe a pessoa voltar às etapas feitas sem perder o que digitou."),
            t("Back and Continue together in the bottom-right corner, Continue last.", "Voltar e Continuar juntos no canto inferior direito, Continuar por último."),
            t("Choose one model per product and keep it in every flow.", "Escolha um modelo por produto e mantenha em todos os fluxos."),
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
            ["--primary · --primary-foreground", t("Current marker and the underline", "Marcador da atual e o sublinhado")],
            ["--primary-muted · --primary/50", t("Current part of the bar and its outline", "Parte atual da barra e o contorno dela")],
            ["--success-muted · --success-text · --success/40", t("Done: light green circle with the check and parts of the bar", "Feita: círculo verde clarinho com o check e partes da barra")],
            [tokens("--error-muted · --error-text · --error · --error-foreground"), t("Needs attention: light pink circle, solid outline and “!”, the red part of the bar and its alert sign; the pulse uses the keyframes of the pillar dots (ds-pilares-pulso)", "Precisa de atenção: círculo rosa claro, contorno contínuo e “!”, a parte vermelha da barra e o sinal de alerta; o pulso usa a animação das bolinhas da Lista de pilares (ds-pilares-pulso)")],
            [tokens("--warning-muted · --warning-text"), t("Waiting: light amber circle and clock, in every model; in the bar, the part and the circle of the clock in the same light amber", "Aguardando: círculo âmbar claro e relógio, em todos os modelos; na barra, a parte e o círculo do relógio no mesmo âmbar claro")],
            ["--disabled · --disabled-foreground", t("Disabled: gray base, lock and name; in the bar, the lock in a gray circle", "Desabilitada: base cinza, cadeado e nome; na barra, o cadeado num círculo cinza")],
            ["--graphite-200 · --graphite-700 (dark) · --muted-foreground", t("Next step: outline and number or icon (the same gray as the Timeline)", "Próxima etapa: contorno e número ou ícone (o mesmo cinza da Timeline)")],
            ["--muted-foreground/50", t("Traveled part of the line between steps (always gray)", "Parte percorrida da linha entre etapas (sempre cinza)")],
            ["--border · --secondary · --ring", t("Line between steps · empty part of the bar · focus ring", "Linha entre etapas · parte vazia da barra · anel de foco")],
            ["--duration-normal · --duration-slow · --ease-snappy · --ease-back", t("Color changes · lines traveling to the next step and the underline sliding · marker growing and check entering", "Troca de cor · linha indo até a próxima etapa e sublinhado deslizando · marcador crescendo e check entrando")],
            [tokens(".ds-painel-lateral__acoes · --painel-lateral-faixa · --painel-lateral-faixa-vidro · --painel-lateral-desfoque · env(safe-area-inset-bottom)"), t("Band, gradient and blur of the fixed bar (the same as the side panel action bar) · safe area of the phone", "Faixa, degradê e desfoque da barra presa (os mesmos da barra de ação do painel lateral) · área segura do celular")],
          ]}
        />
      </section>
    </div>
  );
}
