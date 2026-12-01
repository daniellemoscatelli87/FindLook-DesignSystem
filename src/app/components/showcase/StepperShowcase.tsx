import React, { useEffect, useRef, useState } from "react";
import {
  Bell, Building2, ClipboardCheck, Footprints, Layers, ListChecks, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, UserRound, Users, UsersRound, Lightbulb,
} from "lucide-react";
import { useI18n } from "../../i18n";
import { Stepper, StepperAcordeao, type StepperEtapa, type StepperVariante } from "../ui/stepper";
import { MolduraDoCadastro, EtapaDoCadastro, BarraDaEtapa, LateralDaEtapa, ListaDeRevisao, BlocoDeRevisao, LinhaDeDado } from "../ui/cadastro-lojista";
import { Campo, GradeDeCampos } from "../ui/campo";
import { GrupoDeCartoesDeEscolha, CartaoDeEscolha } from "../ui/cartao-de-escolha";
import { EstadoFinal } from "../ui/estado-vazio";
import { Button } from "../ui/button";
import { Slider } from "../ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Callout, DataTable, DoDont, PrincipleGrid } from "./shared/Guidance";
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

function perguntas(t: T) {
  return [
    { titulo: t("What should we call you?", "Como podemos chamar você?"), explicacao: t("We use your name and e-mail only to talk about this sign-up.", "Usamos seu nome e e-mail só para falar sobre este cadastro.") },
    { titulo: t("Tell us about your company", "Conte sobre a sua empresa"), explicacao: t("This helps us suggest what fits the size of your team.", "Isso ajuda a sugerir o que combina com o tamanho da sua equipe.") },
    { titulo: t("Where do you work?", "Onde você atende?"), explicacao: t("The address appears only to people you choose.", "O endereço aparece só para quem você escolher.") },
    { titulo: t("How would you like to hear from us?", "Como prefere receber os avisos?"), explicacao: t("You can change this whenever you like.", "Dá para mudar quando quiser.") },
    { titulo: t("Check before sending", "Confira antes de enviar"), explicacao: t("Open each block to see what you filled in. Edit takes you back to the step.", "Abra cada bloco para ver o que preencheu. Editar leva de volta à etapa.") },
  ];
}

/** Campos de cada etapa: só componentes do DS (Campo, GradeDeCampos, cartões de escolha, lista de revisão). */
function CamposDaEtapa({ indice, longo = false, onIrPara }: { indice: number; longo?: boolean; onIrPara?: (i: number) => void }) {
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
        <Campo rotulo={t("Postcode", "CEP")} obrigatorio defaultValue="00000-000" inputMode="numeric" />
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
    setFeitas((f) => (f.includes(atual) ? f : [...f, atual]));
    setAtual((a) => a + 1);
  };
  const voltar = () => setAtual((a) => Math.max(0, a - 1));
  const recomecar = () => { setFeitas([]); setAtual(0); };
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
    <MolduraDoCadastro variante={modelo} etapas={etapas} atual={atual} concluidas={feitas} onIrPara={setAtual} rotulo={rotulo} tituloDaLista={t("Sign-up", "Cadastro")}>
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
          <CamposDaEtapa indice={atual} longo={longo} onIrPara={setAtual} />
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
      <form onSubmit={(e) => e.preventDefault()} className="@container/etapa rounded-xl border border-border bg-card">
        {children}
      </form>
    </div>
  );
}

/* ── Responsividade: largura ao vivo ──────────────────────────────── */
function LarguraAoVivo() {
  const { t } = useI18n();
  const etapas = etapasDeExemplo(t);
  const [largura, setLargura] = useState(100);
  const faixa = largura < 45 ? t("phone", "celular") : largura < 75 ? t("tablet", "tablet") : t("desktop", "computador");
  return (
    <ShowcaseCard>
      <div className="flex flex-wrap items-center gap-4">
        <p id="largura-stepper-rotulo" className="text-body-sm font-semibold text-foreground">{t("Width of the space", "Largura do espaço")}</p>
        <Slider className="min-w-48 flex-1" min={30} max={100} step={1} value={[largura]} onValueChange={(v) => setLargura(v[0] ?? 100)} aria-label={t("Width of the space", "Largura do espaço")} />
        <p className="shrink-0 whitespace-nowrap text-right text-body-sm tabular-nums text-muted-foreground" aria-live="polite">{largura}% · {faixa}</p>
      </div>
      <div className="mt-6 space-y-8 transition-[width] duration-[var(--duration-fast)] motion-reduce:transition-none" style={{ width: `${largura}%` }}>
        <div>
          <p className="mb-3 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Numbered tabs", "Abas numeradas")}</p>
          <Stepper etapas={etapas} atual={2} rotulo={t("Steps, numbered tabs", "Etapas, abas numeradas")} />
        </div>
        <div>
          <p className="mb-3 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Icon trail", "Trilha com ícones")}</p>
          <Stepper variante="icones" etapas={etapas} atual={2} rotulo={t("Steps, icon trail", "Etapas, trilha com ícones")} />
        </div>
        <div>
          <p className="mb-3 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Progress bar", "Barra de progresso")}</p>
          <Stepper variante="barra" etapas={etapas} atual={2} rotulo={t("Steps, progress bar", "Etapas, barra de progresso")} />
        </div>
      </div>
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

/* ── Página ───────────────────────────────────────────────────────── */
export function StepperShowcase() {
  const { t } = useI18n();
  const etapas = etapasDeExemplo(t);
  const [estadosAtual, setEstadosAtual] = useState(2);

  const modelos: { id: string; modelo: Modelo; titulo: string; ideia: string; melhor: string[]; evite: string[]; movimento: string; inicio?: number }[] = [
    {
      id: "stepper-modelo-icones", modelo: "icones",
      titulo: t("1. Icon trail", "1. Trilha com ícones"),
      ideia: t("One icon per step, linked by a line that fills as the person moves forward. The icon says the subject of the step before the name is read.", "Um ícone por etapa, ligados por uma linha que se preenche conforme a pessoa avança. O ícone diz o assunto da etapa antes de o nome ser lido."),
      melhor: [t("Flows for the general public, with 3 to 5 steps of clearly different subjects.", "Fluxos para o público em geral, com 3 a 5 etapas de assuntos bem diferentes."), t("When the page has room on top (full page, wide card).", "Quando a página tem espaço no topo (página inteira, card largo).")],
      evite: [t("Steps without a clear icon (do not force a symbol).", "Etapas sem um ícone claro (não force um símbolo)."), t("More than 5 steps.", "Mais de 5 etapas.")],
      movimento: t("The line fills from left to right; the check enters with a small bounce; the current step has a halo.", "A linha se preenche da esquerda para a direita; o check entra com um pequeno salto; a etapa atual tem um halo."),
    },
    {
      id: "stepper-modelo-barra", modelo: "barra",
      titulo: t("2. Progress bar", "2. Barra de progresso"),
      ideia: t("“Step 2 of 5”, the name of the step and the next one, over a bar split into equal parts. Takes one line of height.", "“Etapa 2 de 5”, o nome da etapa e a próxima, sobre uma barra dividida em partes iguais. Ocupa uma linha de altura."),
      melhor: [t("Phones, drawers, dialogs and side panels.", "Celular, gavetas, janelas e painéis laterais."), t("Short flows where going back is done with the Back button.", "Fluxos curtos, em que voltar é pelo botão Voltar.")],
      evite: [t("When the person needs to jump to a done step (the parts are not buttons).", "Quando a pessoa precisa pular para uma etapa feita (as partes não são botões)."), t("More than 7 steps: the parts get too thin.", "Mais de 7 etapas: as partes ficam finas demais.")],
      movimento: t("The part of the current step fills on entry; the name of the step rises a little when it changes.", "A parte da etapa atual se preenche ao entrar; o nome da etapa sobe um pouco quando muda."),
    },
    {
      id: "stepper-modelo-lateral", modelo: "vertical",
      titulo: t("3. Side list with summary", "3. Lista lateral com resumo"),
      ideia: t("The steps in a column on the left, with a description; done steps show what was filled in. The form takes the right.", "As etapas numa coluna à esquerda, com descrição; as feitas mostram o que foi preenchido. O formulário fica à direita."),
      melhor: [t("Long forms on a computer (5 to 8 steps), filled in more than one sitting.", "Formulários longos no computador (5 a 8 etapas), preenchidos em mais de uma vez."), t("When seeing what was already filled in avoids going back.", "Quando ver o que já foi preenchido evita voltar.")],
      evite: [t("Narrow spaces: below 896 px it becomes the progress bar on top.", "Espaços estreitos: abaixo de 896 px ele vira a barra de progresso no topo.")],
      movimento: t("The line between steps fills from top to bottom; the check enters with a small bounce; the column stays put while the form scrolls.", "A linha entre as etapas se preenche de cima para baixo; o check entra com um pequeno salto; a coluna fica parada enquanto o formulário rola."),
      inicio: 2,
    },
    {
      id: "stepper-modelo-acordeao", modelo: "acordeao",
      titulo: t("4. Accordion", "4. Acordeão"),
      ideia: t("All steps on one page, one under the other. The current one opens with its fields; done ones close with a summary and Edit.", "Todas as etapas numa página só, uma embaixo da outra. A atual abre com os campos; as feitas fecham com um resumo e Editar."),
      melhor: [t("Checkout-like flows with 3 to 5 short steps.", "Fluxos como um checkout, com 3 a 5 etapas curtas."), t("Phones: the page grows down, as people expect.", "Celular: a página cresce para baixo, como a pessoa espera.")],
      evite: [t("Steps with many fields (the page gets too long).", "Etapas com muitos campos (a página fica comprida demais).")],
      movimento: t("The open step enters with a short fade and slide; the focus goes to its title.", "A etapa aberta entra com um esmaecer e um deslizar curtos; o foco vai para o título dela."),
      inicio: 1,
    },
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* 1. Demonstração */}
      <section id="stepper-demo" className="scroll-mt-32 space-y-4">
        <SectionHeader
          title={t("Steps (Stepper)", "Etapas (Stepper)")}
          description={t(
            "Shows where the person is in a form split into screens: which steps are done, the current one and what comes next. All steps have the same width, whatever the name. Back and Continue sit together in the bottom-right corner.",
            "Mostra onde a pessoa está num formulário dividido em telas: quais etapas já foram feitas, a atual e o que vem depois. Todas as etapas têm a mesma largura, seja qual for o nome. Voltar e Continuar ficam juntos no canto inferior direito.",
          )}
        />
        <FluxoDeExemplo modelo="abas" rotulo={t("Steps of the sign-up", "Etapas do cadastro")} inicio={1} />
        <p className="text-body-sm text-muted-foreground">
          {t(
            "Try it: Continue and Back move between steps; a done step opens again with a click (nothing typed is lost). When the names do not fit with equal widths, the Stepper shows “Step X of N”, the current name and only the numbers.",
            "Experimente: Continuar e Voltar mudam de etapa; uma etapa feita abre de novo com um clique (nada do que foi digitado se perde). Quando os nomes não cabem com a mesma largura, o Stepper mostra “Etapa X de N”, o nome da atual e só os números.",
          )}
        </p>
      </section>

      {/* 2. Estados */}
      <section id="stepper-estados" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("States", "Estados")}
          description={t(
            "Every step is in one of these states. The marker always means the same thing in every model: filled in the text color (dark in the light theme) is done, red is where you are, amber needs attention, light gray is still ahead. The state never depends on color alone.",
            "Cada etapa está num destes estados. O marcador significa sempre a mesma coisa em todos os modelos: cheio na cor do texto (escuro no tema claro) é feita, vermelho é onde a pessoa está, âmbar precisa de atenção, cinza claro ainda vem. O estado nunca depende só da cor.",
          )}
        />
        <ShowcaseCard rotulo={t("All states at once (click the done steps)", "Todos os estados de uma vez (clique nas etapas feitas)")}>
          <Stepper etapas={etapas} atual={estadosAtual} concluidas={[0, 1, 2].filter((i) => i !== estadosAtual)} comAtencao={estadosAtual === 1 ? [] : [1]} onIrPara={setEstadosAtual} rotulo={t("Steps showing every state", "Etapas com todos os estados")} />
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-12">
            <Stepper variante="vertical" etapas={etapas} atual={estadosAtual} concluidas={[0, 1, 2].filter((i) => i !== estadosAtual)} comAtencao={estadosAtual === 1 ? [] : [1]} onIrPara={setEstadosAtual} rotulo={t("Same states, side list", "Os mesmos estados, lista lateral")} />
            <div className="flex min-w-0 flex-col gap-12">
              <Stepper variante="icones" etapas={etapas} atual={estadosAtual} concluidas={[0, 1, 2].filter((i) => i !== estadosAtual)} comAtencao={estadosAtual === 1 ? [] : [1]} onIrPara={setEstadosAtual} rotulo={t("Same states, icon trail", "Os mesmos estados, trilha com ícones")} />
              <Stepper variante="barra" etapas={etapas} atual={estadosAtual} concluidas={[0, 1, 2].filter((i) => i !== estadosAtual)} comAtencao={estadosAtual === 1 ? [] : [1]} rotulo={t("Same states, progress bar", "Os mesmos estados, barra de progresso")} />
            </div>
          </div>
        </ShowcaseCard>
        <DataTable
          head={[t("State", "Estado"), t("How it looks", "Como aparece"), t("What it means", "O que significa"), t("What the person can do", "O que a pessoa pode fazer")]}
          rows={[
            [t("Done", "Feita"), t("Marker filled in the text color (number, or a check in the models with icons)", "Marcador cheio na cor do texto (número, ou check nos modelos com ícone)"), t("The step was completed.", "A etapa foi preenchida."), t("Open it again to review or change, without losing anything.", "Abrir de novo para conferir ou mudar, sem perder nada.")],
            [t("Done, mouse over or keyboard focus", "Feita, com o mouse em cima ou o foco do teclado"), t("Light gray background (hover) or a focus ring", "Fundo cinza claro (hover) ou anel de foco"), t("It is clickable.", "Ela é clicável."), t("Click, Enter or Space opens the step.", "Clique, Enter ou Espaço abre a etapa.")],
            [t("Current", "Atual"), t("Red filled marker, dark bold name and the step highlight (underline, halo or selected background)", "Marcador cheio vermelho, nome em negrito escuro e o destaque da etapa (sublinhado, halo ou fundo de selecionado)"), t("Where the person is now.", "Onde a pessoa está agora."), t("Fill in the fields and press Continue.", "Preencher os campos e apertar Continuar.")],
            [t("Needs attention", "Precisa de atenção"), t("Amber marker with “!” and the text “Needs attention” where there is room", "Marcador âmbar com “!” e o texto “Precisa de atenção” onde há espaço"), t("A done step with something to fix (for example, the review found a missing field).", "Uma etapa feita com algo a corrigir (por exemplo, a revisão encontrou um campo faltando)."), t("Open it and fix it.", "Abrir e corrigir.")],
            [t("Next (blocked)", "Próxima (bloqueada)"), t("Light gray marker and gray name", "Marcador cinza claro e nome cinza"), t("Still ahead; this is the disabled state of the Stepper.", "Ainda vem; é o estado desabilitado do Stepper."), t("Nothing yet: it opens after the previous steps.", "Nada ainda: ela abre depois das anteriores.")],
            [t("All done", "Todas feitas"), t("Every marker filled in the text color; “All steps completed” in the compact header", "Todos os marcadores na cor do texto; “Todas as etapas concluídas” no cabeçalho compacto"), t("The flow ended.", "O fluxo terminou."), t("Read the completion message.", "Ler a mensagem de conclusão.")],
            [t("Compact", "Compacto"), t("“Step X of N · name” above, only the markers below", "“Etapa X de N · nome” em cima, só os marcadores embaixo"), t("The names do not fit with equal widths.", "Os nomes não cabem com a mesma largura."), t("The same as above; the other names stay for screen readers.", "O mesmo de cima; os outros nomes continuam para leitores de tela.")],
          ]}
        />
      </section>

      {/* 3. Controles */}
      <section id="stepper-controles" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Controls: Back and Continue", "Controles: Voltar e Continuar")}
          description={t(
            "The controls are part of the pattern. Both sit together in the bottom-right corner: Back (secondary) first and Continue (primary) last, closest to the hand. When the form is taller than the screen, the bar stays fixed at the foot of the screen, with a shadow, and returns to its place at the end of the form.",
            "Os controles fazem parte do padrão. Os dois ficam juntos no canto inferior direito: Voltar (secundário) primeiro e Continuar (principal) por último, mais perto da mão. Quando o formulário é mais alto que a tela, a barra fica presa ao pé da tela, com sombra, e volta ao lugar no fim do formulário.",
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
              <p id="motivo-desativado" className="px-4 pt-4 text-body-sm text-muted-foreground @min-[40rem]/etapa:px-8">{t("Choose a channel to continue.", "Escolha um canal para continuar.")}</p>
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
            [t("One primary button per step (Continue); Back is the secondary (outline).", "Um só botão principal por etapa (Continuar); Voltar é o secundário (contorno)."), t("The right action is obvious.", "A ação certa fica óbvia.")],
            [t("Fixed at the foot when the form is taller than the screen, with a shadow; in place at the end.", "Presa ao pé quando o formulário é mais alto que a tela, com sombra; no lugar no fim."), t("Continue is always at hand, without hiding fields: the bar has its own background.", "Continuar sempre à mão, sem esconder campos: a barra tem fundo próprio.")],
            [t("Respects the safe area of the phone (the bar on the bottom of the iPhone).", "Respeita a área segura do celular (a barrinha da base do iPhone)."), t("The buttons are never under the system bar.", "Os botões nunca ficam embaixo da barra do sistema.")],
            [t("On phones the two share the line; if the labels do not fit, each takes the full width, with Continue on top.", "No celular, os dois dividem a linha; se os rótulos não cabem, cada um ocupa a largura toda, com Continuar em cima."), t("Touch targets of 44 px and no button cut at the edge.", "Alvos de toque de 44 px e nenhum botão cortado na borda.")],
            [t("The last step names the result (“Send sign-up”, “Pay”), never just “Continue”.", "A última etapa diz o resultado (“Enviar cadastro”, “Pagar”), nunca só “Continuar”."), t("The person knows what the click does.", "A pessoa sabe o que o clique faz.")],
            [t("Disabled only with the reason written next to it; prefer showing the errors on Continue.", "Desativado só com o motivo escrito ao lado; prefira mostrar os erros ao Continuar."), t("A gray button without explanation is a dead end.", "Botão cinza sem explicação é um beco sem saída.")],
          ]}
        />
      </section>

      {/* 4. Responsividade */}
      <section id="stepper-responsivo" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Responsiveness", "Responsividade")}
          description={t(
            "The Stepper adapts to the width of its own space, not of the screen: the same component works on a full page, in a narrow card, in a drawer or beside another column. Drag to see it change.",
            "O Stepper se adapta à largura do próprio espaço, não da tela: o mesmo componente funciona na página inteira, num card estreito, numa gaveta ou ao lado de outra coluna. Arraste para ver a mudança.",
          )}
        />
        <LarguraAoVivo />
        <DataTable
          head={[t("Piece", "Peça"), t("Phone (up to 639 px)", "Celular (até 639 px)"), t("Tablet (640 to 1023 px)", "Tablet (640 a 1023 px)"), t("Computer (1024 px or more)", "Computador (a partir de 1024 px)")]}
          rows={[
            [t("Numbered tabs", "Abas numeradas"), t("“Step X of N · name” and 32 px numbers", "“Etapa X de N · nome” e números de 32 px"), t("Names when all fit with equal widths; otherwise compact", "Nomes quando todos cabem com a mesma largura; senão, compacto"), t("Names, 40 px markers, larger names from 960 px", "Nomes, marcadores de 40 px, nomes maiores a partir de 960 px")],
            [t("Icon trail", "Trilha com ícones"), t("Icons only (32 px) and the compact header", "Só os ícones (32 px) e o cabeçalho compacto"), t("Names under the icons when they fit", "Nomes embaixo dos ícones quando cabem"), t("48 px icons with names", "Ícones de 48 px com nomes")],
            [t("Progress bar", "Barra de progresso"), t("Same; “Next” hides below 384 px", "Igual; “Próxima” some abaixo de 384 px"), t("Same", "Igual"), t("Same", "Igual")],
            [t("Side list", "Lista lateral"), t("Becomes the progress bar on top", "Vira a barra de progresso no topo"), t("Progress bar on top (below 896 px)", "Barra de progresso no topo (abaixo de 896 px)"), t("Column of 288 px on the left, fixed while scrolling", "Coluna de 288 px à esquerda, parada ao rolar")],
            [t("Accordion", "Acordeão"), t("Full width, one step under the other", "Largura toda, uma etapa embaixo da outra"), t("Same", "Igual"), t("Same; use a max width of about 768 px", "Igual; use largura máxima de uns 768 px")],
            [t("Side card of the step", "Card lateral da etapa"), t("Below the form", "Embaixo do formulário"), t("Below the form", "Embaixo do formulário"), t("Beside the form from 896 px", "Ao lado do formulário a partir de 896 px")],
            [t("Back and Continue", "Voltar e Continuar"), t("Share the line (44 px tall); fixed at the foot when the form is long", "Dividem a linha (44 px de altura); presos ao pé quando o formulário é longo"), t("Bottom-right corner, at least 160 px each", "Canto inferior direito, cada um com pelo menos 160 px"), t("Bottom-right corner", "Canto inferior direito")],
          ]}
        />
      </section>

      {/* 5. Modelos */}
      <section id="stepper-modelos" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Four models", "Quatro modelos")}
          description={t(
            "Besides the numbered tabs, four other ways to show the steps. Same states, same controls and the same way to use; what changes is the shape and where the steps sit. Choose by the space and by how long the form is.",
            "Além das abas numeradas, quatro outros jeitos de mostrar as etapas. Os mesmos estados, os mesmos controles e o mesmo jeito de usar; muda o desenho e onde as etapas ficam. Escolha pelo espaço e pelo tamanho do formulário.",
          )}
        />
        <DataTable
          head={[t("Model", "Modelo"), t("Space", "Espaço"), t("Steps", "Etapas"), t("Go back to a done step", "Voltar a uma etapa feita"), t("Best for", "Melhor para")]}
          rows={[
            [t("Numbered tabs (standard)", "Abas numeradas (padrão)"), t("Top, full width", "Topo, largura toda"), "3–6", t("Click the step", "Clique na etapa"), t("Most forms", "A maioria dos formulários")],
            [t("Icon trail", "Trilha com ícones"), t("Top, full width", "Topo, largura toda"), "3–5", t("Click the icon", "Clique no ícone"), t("Public flows with distinct subjects", "Fluxos do público com assuntos distintos")],
            [t("Progress bar", "Barra de progresso"), t("One line", "Uma linha"), "3–7", t("Back button", "Botão Voltar"), t("Phone, drawer, dialog", "Celular, gaveta, janela")],
            [t("Side list with summary", "Lista lateral com resumo"), t("Column of 288 px", "Coluna de 288 px"), "4–8", t("Click the step", "Clique na etapa"), t("Long forms on a computer", "Formulários longos no computador")],
            [t("Accordion", "Acordeão"), t("The whole page", "A página toda"), "3–5", t("Edit", "Editar"), t("Checkout-like flows", "Fluxos como um checkout")],
          ]}
        />
        {modelos.map((m) => (
          <div key={m.id} id={m.id} className="scroll-mt-32 space-y-4 pt-6">
            <div className="space-y-2">
              <h3 className="text-h4 font-bold tracking-[-0.01em] text-foreground">{m.titulo}</h3>
              <p className="max-w-3xl text-body leading-relaxed text-muted-foreground">{m.ideia}</p>
            </div>
            <FluxoDeExemplo modelo={m.modelo} rotulo={m.titulo.replace(/^\d\.\s/, "")} inicio={m.inicio ?? 0} />
            <DoDont dos={m.melhor} donts={m.evite} />
            <Callout title={t("Motion", "Movimento")}>
              <p>{m.movimento} {t("With “reduce motion”, everything changes without animation.", "Com “menos movimento”, tudo muda sem animação.")}</p>
            </Callout>
          </div>
        ))}
      </section>

      {/* 6. Área de conteúdo */}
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
            [t("Completion", "Conclusão"), "EstadoFinal", t("After sending, in the same frame.", "Depois de enviar, na mesma moldura.")],
          ]}
        />
      </section>

      {/* 7. Acessibilidade */}
      <section id="stepper-a11y" className="scroll-mt-32">
        <SectionHeader title={t("Accessibility", "Acessibilidade")} description={t("The state never depends on color alone.", "O estado nunca depende só da cor.")} />
        <Callout title={t("Checklist", "Checklist")}>
          <ul className="list-disc space-y-1 pl-5">
            <li>{t("A nav with a name (rotulo) and an ordered list: the order is the reading order.", "Uma navegação com nome (rotulo) e uma lista ordenada: a ordem é a da leitura.")}</li>
            <li>{t("Each step says its position and state in text for screen readers (“Step 2 of 5, Company (current step)”).", "Cada etapa diz a posição e o estado em texto para leitores de tela (“Etapa 2 de 5, Empresa (etapa atual)”).")}</li>
            <li>{t("States differ by shape and text too: fill, check, “!”, underline or halo.", "Os estados também se diferenciam por forma e texto: preenchimento, check, “!”, sublinhado ou halo.")}</li>
            <li>{t("Done steps are buttons, reached with Tab, with a visible focus ring; future steps are not focusable.", "Etapas feitas são botões, alcançados com Tab, com anel de foco visível; as futuras não recebem foco.")}</li>
            <li>{t("On each change, the focus goes to the title of the step (the screen reader announces it).", "A cada troca, o foco vai para o título da etapa (o leitor de tela anuncia).")}</li>
            <li>{t("Touch targets of at least 44 px; the bar never covers a field (it has its own background) and respects the safe area.", "Alvos de toque de pelo menos 44 px; a barra nunca cobre um campo (tem fundo próprio) e respeita a área segura.")}</li>
            <li>{t("With “reduce motion”, lines, checks and entries change without animation.", "Com “menos movimento”, linhas, checks e entradas mudam sem animação.")}</li>
          </ul>
        </Callout>
      </section>

      {/* 8. Uso */}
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
  variante="abas"           // "abas" | "icones" | "barra" | "vertical"
/>

// Com o formulário: a moldura, a etapa e a barra de Voltar e Continuar
<MolduraDoCadastro variante="vertical" etapas={etapas} atual={atual} onIrPara={setEtapa}>
  <EtapaDoCadastro titulo="Onde você atende?" tituloRef={ref} barra={<BarraDaEtapa onVoltar={voltar} />} onSubmit={avancar}>
    …campos…
  </EtapaDoCadastro>
</MolduraDoCadastro>`}</CodeBlock>
        <DataTable
          head={[t("Token", "Token"), t("Use", "Uso")]}
          rows={[
            ["--primary · --primary-foreground", t("Current marker, underline and the current part of the bar", "Marcador da atual, sublinhado e a parte atual da barra")],
            ["--primary-muted · --primary-suave", t("Halo of the current icon · background of the current step in the side list", "Halo do ícone atual · fundo da etapa atual na lista lateral")],
            ["--foreground · --background", t("Done marker and filled line", "Marcador feito e linha preenchida")],
            ["--warning · --warning-foreground · --warning-text", t("Needs attention", "Precisa de atenção")],
            ["--secondary · --border", t("Next marker · empty line and base line", "Marcador da próxima · linha vazia e linha de base")],
            ["--accent · --ring", t("Hover · focus ring", "Hover · anel de foco")],
            ["--duration-normal · --duration-slow · --ease-snappy · --ease-back", t("Color changes · lines filling · check entering", "Troca de cor · linhas se preenchendo · check entrando")],
            ["--shadow-lg · env(safe-area-inset-bottom)", t("Shadow of the fixed bar · safe area of the phone", "Sombra da barra presa · área segura do celular")],
          ]}
        />
      </section>
    </div>
  );
}
