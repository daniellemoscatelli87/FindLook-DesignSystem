import React, { useRef, useState } from "react";
import { CalendarDays, CalendarPlus, Check, MessageCircle, Filter, Info, Lock, MoreHorizontal, Sparkles, Star, Store, TriangleAlert, UserRoundCog, ListChecks } from "lucide-react";
import { useI18n } from "../../i18n";
import { PageHeader } from "./GetStartedShowcase";
import { SectionHeader } from "./shared/SectionHeader";
import { Callout, SubTitle } from "./shared/Guidance";
import { Button } from "../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { CardDoPainel, ItemDeAtividade } from "../ui/painel-dados";
import { BarraFixaDoCelular } from "../ui/barra-fixa-celular";
import { BuscaDePecas, BuscaNoCelular, type ValoresDaBusca } from "../ui/busca-pecas";
import { CardDeLoja } from "../ui/card-loja";
import { ProductCard } from "../ui/product-card";
import { CabecalhoDaVitrine, BarraDeSelecao } from "../ui/vitrine-da-loja";
import { MapaDeLojas, MapaIlustrativo, ConviteAoMapa, type PinoIlustrativo } from "../ui/mapa-lojas";
import { FaixaDeParceiros } from "../ui/faixa-parceiros";
import { GradeDeCards, ItemDaGrade } from "../ui/grade-de-cards";
import { GavetaApresentarLoja } from "../ui/cadastro-lojista";
import { CadastroEmEtapasDemo, CombinacoesDoCadastro } from "./CadastroEmEtapasDemo";
import { MolduraCelular, ConteudoFalso } from "./shared/MolduraCelular";
import { MarcaFind } from "../ui/marca-find";
import { BadgeDeFaixa, Termometro, faixaDoValor, valorExibido, type FaixaDoTermometro } from "../ui/termometro";
import { SeloDeReconhecimento } from "../ui/selo-de-reconhecimento";
import { ProgressoDeRequisitos } from "../ui/progresso-de-requisitos";
import { FormularioDeRelato } from "../ui/formulario-de-relato";
import { CardIndicador } from "../ui/painel-dados";
import { Gauge } from "lucide-react";
import { AberturaDeDesempenho } from "./AberturaDeDesempenho";
import { VejaEm } from "./shared/VejaEm";

/* Termômetro de exemplo (fictício): faixas genéricas, só para demonstrar o componente. */
const FAIXAS_EXEMPLO: FaixaDoTermometro[] = [
  { id: "n1", nome: "Nível 1", inicio: 0, fim: 30, tom: 1 },
  { id: "n2", nome: "Nível 2", inicio: 30, fim: 50, tom: 2 },
  { id: "n3", nome: "Nível 3", inicio: 50, fim: 70, tom: 3 },
  { id: "n4", nome: "Nível 4", inicio: 70, fim: 90, tom: 4 },
  { id: "n5", nome: "Nível 5", inicio: 90, fim: 100, tom: 5 },
];

/* Padrões do produto: componentes de produto (busca do hero, loja e mapa e cadastro do lojista), prontos para
   usar. As telas do admin entram só quando o desenho final estiver decidido. Todos os dados desta página são exemplos fictícios. */

const codigo = "whitespace-pre-wrap [overflow-wrap:anywhere] rounded-md bg-muted/60 p-3 text-label text-muted-foreground";

/* ── Dados de exemplo (fictícios) ── */
const PINOS: PinoIlustrativo[] = [
  { id: "aurora", nome: "Brechó Aurora", estilo: "Vintage e segunda mão", bairro: "São Francisco", x: 38, y: 30 },
  { id: "lume", nome: "Ateliê Lume", estilo: "Moda autoral", bairro: "Batel", x: 26, y: 58 },
  { id: "trama", nome: "Casa Trama", estilo: "Casual", bairro: "Centro", x: 56, y: 46 },
  { id: "sol", nome: "Garimpo Sol", estilo: "Streetwear", bairro: "Água Verde", x: 64, y: 74 },
  { id: "vertice", nome: "Marca Vértice", estilo: "Social e alfaiataria", bairro: "Bigorrilho", x: 78, y: 36 },
];

type LojaDemo = { id: string; nome: string; detalhe: string; etapa: EtapaDaLoja; proximo?: string };
const LOJAS_QUADRO: LojaDemo[] = [
  { id: "aurora", nome: "Brechó Aurora", detalhe: "Brechó · São Francisco", etapa: "a_contatar" },
  { id: "lume", nome: "Ateliê Lume", detalhe: "Ateliê · Batel", etapa: "a_contatar" },
  { id: "trama", nome: "Casa Trama", detalhe: "Loja de roupas · Centro", etapa: "contato", proximo: "Visita qui, 20/11 · 14:00" },
  { id: "sol", nome: "Garimpo Sol", detalhe: "Brechó · Água Verde", etapa: "visita" },
  { id: "vertice", nome: "Marca Vértice", detalhe: "Marca própria · Bigorrilho", etapa: "cadastro" },
];
const COLUNAS_FUNIL: EtapaDaLoja[] = ["a_contatar", "contato", "visita", "cadastro", "sem_interesse"];
const VAZIO_FUNIL: Partial<Record<EtapaDaLoja, string>> = {
  a_contatar: "Todas as lojas já foram contatadas.",
  contato: "Arraste para cá as lojas que você contatou.",
  visita: "Nenhuma visita em andamento.",
  cadastro: "Nenhuma loja em cadastro.",
  sem_interesse: "Nenhuma loja sem interesse.",
};


export function ProdutoShowcase() {
  const { t } = useI18n();
  const [buscaEnviada, setBuscaEnviada] = useState<ValoresDaBusca | null>(null);
  const [lojaSelecionada, setLojaSelecionada] = useState<string | null>("trama");
  const [gaveta, setGaveta] = useState(false);
  const [cadastroEnviado, setCadastroEnviado] = useState<string | null>(null);
  const [lojasQuadro, setLojasQuadro] = useState(LOJAS_QUADRO);
  const [agenda, setAgenda] = useState<Record<string, StatusDoAgendamento>>({ a1: "agendado", a2: "agendado", a3: "feito" });
  const [marcadas, setMarcadas] = useState<string[]>([]);
  const pinoAtual = PINOS.find((p) => p.id === lojaSelecionada);

  const condicao = { novo: "Nova", usado: "Segunda mão", ambos: "Tanto faz" } as const;

  return (
    <div className="min-w-0 space-y-16 pb-16">
      <PageHeader
        eyebrow={t("Components", "Componentes")}
        title={t("Product **patterns**", "Padrões do **produto**")}
        description={t(
          "Componentes de produto prontos para usar: a busca do hero, o card de loja e o mapa, e o cadastro do lojista. Eles só apresentam: dados, gravação e regras de negócio ficam no produto. Todos os dados desta página são exemplos fictícios.",
          "Componentes de produto prontos para usar: a busca do hero, o card de loja e o mapa, e o cadastro do lojista. Eles só apresentam: dados, gravação e regras de negócio ficam no produto. Todos os dados desta página são exemplos fictícios.",
        )}
      />

      {/* ── Busca do hero ── */}
      <section id="produto-busca" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Hero search", "Busca do hero")}
          description={t(
            "The “What do you want to find?” box: description of the piece, optional reference photo, Item condition and the Find pieces button. On phones, a fixed button opens the same search in a bottom drawer, with the Garimpar button.",
            "A caixa “O que você quer encontrar?”: descrição da peça, foto de referência opcional, Condição da peça e o botão Encontrar peças. No celular, um botão fixo abre a mesma busca numa gaveta inferior, com o botão Garimpar.",
          )}
        />
        <div data-cards-ignorar className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <div className="min-w-0 space-y-3">
            <SubTitle>{t("Computer and tablet: BuscaDePecas", "Computador e tablet: BuscaDePecas")}</SubTitle>
            <div className="rounded-xl bg-[var(--surface-tint)] p-4 sm:p-6">
              <BuscaDePecas elevada onBuscar={setBuscaEnviada} />
            </div>
            <p role="status" className="text-body-sm text-muted-foreground">
              {buscaEnviada
                ? t(`Sent: “${buscaEnviada.descricao}” · ${condicao[buscaEnviada.condicao]}${buscaEnviada.foto ? " · with photo" : ""}`, `Enviado: “${buscaEnviada.descricao}” · ${condicao[buscaEnviada.condicao]}${buscaEnviada.foto ? " · com foto" : ""}`)
                : t("Try it: submit empty to see the error; fill it in to see what onBuscar receives.", "Experimente: envie vazio para ver o erro; preencha para ver o que o onBuscar recebe.")}
            </p>
          </div>
          <div className="min-w-0 space-y-3">
            <SubTitle>{t("Phone: BuscaNoCelular", "Celular: BuscaNoCelular")}</SubTitle>
            <MolduraCelular rotulo={t("Phone demo of the search", "Demonstração da busca no celular")}>
              {(moldura) => (
                <>
                  <ConteudoFalso titulo="Diga o que procura. A gente mostra onde encontrar." texto={t("Home page content (example).", "Conteúdo da página inicial (exemplo).")} />
                  <BuscaNoCelular somenteCelular={false} container={moldura} onBuscar={setBuscaEnviada} />
                </>
              )}
            </MolduraCelular>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Callout title={t("When to use", "Quando usar")}>
            <ul className="list-disc space-y-1 pl-5">
              <li>{t("Card variant in the home page hero; elevada only on a colored or photo background.", "Variante card no hero da página inicial; elevada só sobre fundo com cor ou foto.")}</li>
              <li>{t("Below 768 px, BuscaNoCelular replaces the open card: fixed bar Find pieces and the drawer with Garimpar.", "Abaixo de 768 px, BuscaNoCelular substitui o card aberto: barra fixa Encontrar peças e a gaveta com Garimpar.")}</li>
              <li>{t("Leave 96 px free at the end of the page on phones so the bar does not cover the footer.", "Deixe 96 px livres no fim da página, no celular, para a barra não cobrir o rodapé.")}</li>
            </ul>
          </Callout>
          <Callout title={t("Accessibility", "Acessibilidade")}>
            <ul className="list-disc space-y-1 pl-5">
              <li>{t("The form is named by its title; the description is required (aria-required) and the error is linked to the field and announced (role=alert); focus returns to the field.", "O formulário é nomeado pelo título; a descrição é obrigatória (aria-required) e o erro fica ligado ao campo e é anunciado (role=alert); o foco volta ao campo.")}</li>
              <li>{t("Item condition is a fieldset with legend; arrows change the option.", "Condição da peça é um fieldset com legenda; as setas mudam a opção.")}</li>
              <li>{t("The fixed button says it opens a dialog (aria-haspopup); the drawer traps focus and closes with Esc or Close.", "O botão fixo avisa que abre uma janela (aria-haspopup); a gaveta prende o foco e fecha com Esc ou Fechar.")}</li>
            </ul>
          </Callout>
        </div>
        <pre className={codigo}><code>{`import { BuscaDePecas, BuscaNoCelular } from "@/app/components/ui/busca-pecas";

<div className="hidden md:block">
  <BuscaDePecas elevada onBuscar={({ descricao, condicao, foto }) => buscar(descricao, condicao, foto)} />
</div>
<BuscaNoCelular onBuscar={buscar} />   {/* só abaixo de 768 px */}`}</code></pre>
      </section>

      {/* ── Card de loja e mapa ── */}
      <section id="produto-loja-mapa" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Store card and map", "Card de loja e mapa")}
          description={t(
            "The stores network on the map: the map, the “Stores on the map” list, the store card and the “Is your store not on the map?” invitation. The map comes in as a slot: the product uses an interactive map; here, an illustrative drawing.",
            "A rede de lojas no mapa: o mapa, a lista “Lojas no mapa”, o card da loja e o convite “Sua loja não está no mapa?”. O mapa entra como slot: o produto usa um mapa interativo; aqui, um desenho ilustrativo.",
          )}
        />
        <MapaDeLojas
          rotuloDoAviso={t("Fictitious example:", "Exemplo fictício:")}
          aviso={t("illustrative stores and positions.", "lojas e posições ilustrativas.")}
          lojas={PINOS}
          selecionada={lojaSelecionada}
          onSelecionar={setLojaSelecionada}
          mapa={
            <MapaIlustrativo
              pinos={PINOS}
              selecionada={lojaSelecionada}
              onSelecionar={setLojaSelecionada}
              onFecharDetalhe={() => setLojaSelecionada(null)}
              detalhe={pinoAtual && (
                <CardDeLoja nome={pinoAtual.nome} estilo={pinoAtual.estilo} bairro={pinoAtual.bairro} exemplo acao={{ rotulo: "Ver perfil", indisponivel: "Perfil disponível quando a loja entrar na rede" }} />
              )}
            />
          }
          convite={<ConviteAoMapa link={{ rotulo: "Conhecer a plataforma para lojas", href: "#produto-loja-mapa" }} />}
        />
        <GradeDeCards className="min-w-0 gap-4 sm:grid-cols-2">
          <ItemDaGrade className="min-w-0 space-y-2">
            <SubTitle>{t("Store card: action available", "Card de loja: ação disponível")}</SubTitle>
            <CardDeLoja nome="Ateliê Lume" estilo="Moda autoral" bairro="Batel" exemplo acao={{ rotulo: "Ver perfil", onClick: () => undefined }} />
          </ItemDaGrade>
          <ItemDaGrade className="min-w-0 space-y-2">
            <SubTitle>{t("Store card: action not yet available", "Card de loja: ação ainda indisponível")}</SubTitle>
            <CardDeLoja nome="Brechó Aurora" estilo="Vintage e segunda mão" bairro="São Francisco" exemplo acao={{ rotulo: "Ver perfil", indisponivel: "Perfil disponível quando a loja entrar na rede" }} />
          </ItemDaGrade>
        </GradeDeCards>
        <div className="min-w-0 space-y-3">
          <SubTitle>{t("Partners strip (no partners yet: “Your store here” invitations)", "Faixa de parceiros (ainda sem parceiros: convites “Sua loja aqui”)")}</SubTitle>
          <div className="overflow-hidden rounded-xl">
            <FaixaDeParceiros />
          </div>
          <div className="dark overflow-hidden rounded-xl bg-[var(--graphite-950)]">
            <FaixaDeParceiros tom="escuro" titulo="Lojas e marcas parceiras" />
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Callout title={t("When to use", "Quando usar")}>
            <ul className="list-disc space-y-1 pl-5">
              <li>{t("MapaDeLojas with the product's interactive map in the mapa slot; MapaIlustrativo only for demos and prototypes, always with the “Illustrative map” seal.", "MapaDeLojas com o mapa interativo do produto no slot mapa; MapaIlustrativo só em demonstrações e protótipos, sempre com o selo “Mapa ilustrativo”.")}</li>
              <li>{t("Every store that is not real uses exemplo (“Fictitious example” seal).", "Toda loja que não é real usa exemplo (selo “Exemplo fictício”).")}</li>
              <li>{t("Partners strip: only logos; without partners, the “Your store here” invitations.", "Faixa de parceiros: só os logos; sem parceiros, os convites “Sua loja aqui”.")}</li>
            </ul>
          </Callout>
          <Callout title={t("Accessibility", "Acessibilidade")}>
            <ul className="list-disc space-y-1 pl-5">
              <li>{t("Pins and list items are buttons with aria-pressed; the selected store also gets a check, not only color.", "Pinos e itens da lista são botões com aria-pressed; a loja selecionada também ganha um check, não só cor.")}</li>
              <li>{t("An unavailable action keeps its name and the reason in text, linked by aria-describedby.", "Ação indisponível mantém o nome e o motivo em texto, ligado por aria-describedby.")}</li>
              <li>{t("The strip pauses on hover, has a Pause button and stays still with reduced motion; the moving part is hidden from screen readers, which get the title and the partner names.", "A faixa para sob o mouse, tem botão Pausar e fica parada com menos movimento; a parte que se move fica oculta para leitores de tela, que recebem o título e os nomes dos parceiros.")}</li>
            </ul>
          </Callout>
        </div>
        <pre className={codigo}><code>{`import { MapaDeLojas, ConviteAoMapa } from "@/app/components/ui/mapa-lojas";
import { CardDeLoja } from "@/app/components/ui/card-loja";
import { FaixaDeParceiros } from "@/app/components/ui/faixa-parceiros";

<MapaDeLojas
  mapa={<MapaInterativo selecionada={id} onSelecionar={setId} />}   // o mapa do produto
  lojas={lojas} selecionada={id} onSelecionar={setId}
  convite={<ConviteAoMapa link={{ rotulo: "Conhecer a plataforma para lojas", href: "/para-parceiros/" }} />}
/>
<CardDeLoja nome={l.nome} estilo={l.estilo} bairro={l.bairro} acao={{ rotulo: "Ver perfil", href: l.url }} />
<FaixaDeParceiros parceiros={[{ nome: "Loja", logo: "/parceiros/loja.svg" }]} />`}</code></pre>
      </section>

      {/* ── Cadastro do lojista ── */}
      <section id="produto-cadastro" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Store registration", "Cadastro do lojista")}
          description={t(
            "The first step in the “Shall we present your store?” drawer (store name and e-mail) and the pieces of the 5-step registration: frame with the Stepper, step layout with side column, action bar and the review summary.",
            "O 1º passo na gaveta “Vamos apresentar sua loja?” (nome da loja e e-mail) e as peças do cadastro em 5 etapas: moldura com o Stepper, layout da etapa com coluna lateral, barra de ações e o resumo da revisão.",
          )}
        />
        {/* A gaveta fica na linha dela e o cadastro em 5 etapas ganha a largura toda. */}
        <div data-cards-ignorar className="grid min-w-0 gap-6 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] md:items-start">
          <div className="min-w-0 space-y-3">
            <SubTitle>{t("Gaveta (página para parceiros, tema escuro)", "Gaveta (página para parceiros, tema escuro)")}</SubTitle>
            <MolduraCelular escuro rotulo={t("Phone demo of the registration drawer", "Demonstração da gaveta de cadastro no celular")}>
              {(moldura) => (
                <>
                  <ConteudoFalso titulo="Título da página de exemplo." texto={t("Conteúdo da página para parceiros (exemplo).", "Conteúdo da página para parceiros (exemplo).")} />
                  <BarraFixaDoCelular icone={<Store />} somenteCelular={false} oculta={gaveta} onClick={() => setGaveta(true)}>Cadastrar minha loja</BarraFixaDoCelular>
                  <GavetaApresentarLoja
                    tom="escuro"
                    aberta={gaveta}
                    onAbertaChange={setGaveta}
                    container={moldura}
                    onContinuar={(d) => { setCadastroEnviado(d.loja); setGaveta(false); }}
                  />
                </>
              )}
            </MolduraCelular>
          </div>
          <div className="min-w-0 space-y-4 md:pt-9">
            <p className="text-body leading-relaxed text-foreground">O 1º passo acontece na gaveta “Vamos apresentar sua loja?”: só o nome da loja e o e-mail. Ao continuar, o produto abre o cadastro em 5 etapas, logo abaixo.</p>
            <ul className="space-y-2 text-body-sm leading-5 text-muted-foreground">
              <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-success" aria-hidden /> Abre por todos os botões “Cadastrar minha loja”; em página no tema escuro, tom escuro.</li>
              <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-success" aria-hidden /> No celular, a barra fixa “Cadastrar minha loja” abre a mesma gaveta.</li>
              <li className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-success" aria-hidden /> Continuar vazio mostra os erros e leva o foco ao primeiro campo.</li>
            </ul>
            <p role="status" className="text-body-sm text-muted-foreground">
              {cadastroEnviado ? `onContinuar recebeu “${cadastroEnviado}”. O produto abre então o cadastro em 5 etapas.` : "Experimente: toque em Cadastrar minha loja na moldura."}
            </p>
          </div>
        </div>

        <div className="min-w-0 space-y-3">
          <SubTitle>{t("5-step registration: MolduraDoCadastro + EtapaDoCadastro", "Cadastro em 5 etapas: MolduraDoCadastro + EtapaDoCadastro")}</SubTitle>
          <div className="rounded-xl bg-muted p-2 sm:p-4">
            <CadastroEmEtapasDemo />
          </div>
        </div>

        <div id="produto-cadastro-combinacoes" className="min-w-0 scroll-mt-32 space-y-3">
          <SubTitle>Combinações</SubTitle>
          <p className="max-w-3xl text-body-sm leading-relaxed text-muted-foreground">Quais componentes do design system cada etapa combina, e por quê. Cada nome leva à documentação do componente.</p>
          <CombinacoesDoCadastro />
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Callout title={t("When to use", "Quando usar")}>
            <ul className="list-disc space-y-1 pl-5">
              <li>{t("GavetaApresentarLoja abre por todos os botões “Cadastrar minha loja”; em página no tema escuro, tom=\"escuro\". No celular, acrescente a BarraFixaDoCelular com “Cadastrar minha loja”.", "GavetaApresentarLoja abre por todos os botões “Cadastrar minha loja”; em página no tema escuro, tom=\"escuro\". No celular, acrescente a BarraFixaDoCelular com “Cadastrar minha loja”.")}</li>
              <li>{t("Each step of the registration is an EtapaDoCadastro inside MolduraDoCadastro; the side column is optional.", "Cada etapa do cadastro é uma EtapaDoCadastro dentro da MolduraDoCadastro; a coluna lateral é opcional.")}</li>
              <li>Tudo se adapta à largura do próprio cadastro (container queries): a coluna lateral só fica ao lado com 896 px ou mais; os campos, dentro da GradeDeCampos, ficam dois por linha só quando cada um tem 240 px ou mais.</li>
              <li>Coluna lateral (LateralDaEtapa): ícone com base, título e explicação. Uma explicação curta que não é aviso (por exemplo, “Seus dados pessoais não aparecem no perfil público.”) vai na propriedade nota e aparece numa Nota do tipo observação. Um destaque que é aviso vai em destaque e aparece num Alerta (info; com tom="aviso", no Alerta de aviso).</li>
              <li>{t("Data, CNPJ lookup, account creation and payment stay in the product.", "Dados, consulta do CNPJ, criação da conta e pagamento ficam no produto.")}</li>
            </ul>
          </Callout>
          <Callout title={t("Accessibility", "Acessibilidade")}>
            <ul className="list-disc space-y-1 pl-5">
              <li>{t("On each step change, move focus to the step title (tituloRef): screen readers announce the new step.", "A cada troca de etapa, leve o foco ao título da etapa (tituloRef): leitores de tela anunciam a nova etapa.")}</li>
              <li>{t("Field errors are linked by aria-describedby and the first invalid field gets focus.", "Erros dos campos ficam ligados por aria-describedby e o primeiro campo inválido recebe o foco.")}</li>
              <li>Os erros aparecem só embaixo de cada campo, mesmo com 2 ou mais, sem resumo no topo da etapa; o leitor de tela ouve quantos campos conferir (AnuncioDeErros, invisível na tela).</li>
              <li>{t("Edit reads with the step name (“Edit store data”); the loading button says so in text and is disabled.", "Editar é lido com o nome da etapa (“Editar dados da loja”); o botão em carregamento diz isso em texto e fica desativado.")}</li>
            </ul>
          </Callout>
        </div>
        <pre className={codigo}><code>{`import { GavetaApresentarLoja, MolduraDoCadastro, EtapaDoCadastro, GradeDeCampos, CampoDoCadastro, BarraDaEtapa, LateralDaEtapa } from "@/app/components/ui/cadastro-lojista";
import { CampoDeCep, buscaNoViaCep } from "@/app/components/ui/campos-de-formulario";

<GavetaApresentarLoja tom="escuro" aberta={aberta} onAbertaChange={setAberta} onContinuar={({ loja, email }) => seguir(loja, email)} />

<MolduraDoCadastro etapas={etapas} atual={etapa} concluidas={feitas} onIrPara={ir}>
  <EtapaDoCadastro titulo="Agora, queremos conhecer sua loja." tituloRef={titulo} obrigatorios
    resumoDeErros={erros}   // [{ id, rotulo, mensagem }]; só para o leitor de tela ouvir quantos campos conferir
    lateral={<LateralDaEtapa icone={<Store />} titulo="Seu cadastro, sua vitrine." nota="…" />}   // destaque="…" para um aviso (Alerta)
    barra={<BarraDaEtapa onVoltar={() => ir(0)} carregando={salvando} />} onSubmit={continuar}>
    <GradeDeCampos>
      <CampoDoCadastro id="loja" rotulo="Nome da loja *" erro={erroLoja} />
      <CampoDeCep id="cep" rotulo="CEP *" valor={cep} onValorChange={setCep} buscar={buscaNoViaCep} onEndereco={preencher} inteiro />
      <CampoDoCadastro inteiro rotulo="Rua" />
    </GradeDeCampos>
  </EtapaDoCadastro>
</MolduraDoCadastro>`}</code></pre>
      </section>



      {/* ── Abertura de página de desempenho ── */}
      <section id="produto-abertura-desempenho" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Performance page opening", "Abertura de página de desempenho")}
          description={t(
            "A whole example page: the header with illustration at the top, score card, progress list, action checklist (done and to do) and a closing benefits strip with an action. Generic components; names, rules and texts come from the product. Fictitious data.",
            "Uma página de exemplo inteira: o cabeçalho com ilustração no topo, card de nota, lista de progresso, checklist de ações (feito e a fazer) e faixa de benefícios com ação para fechar a página. Componentes genéricos; nomes, regras e textos vêm do produto. Dados fictícios.",
          )}
        />
        <VejaEm
          secao="cabecalho-interno"
          ancora="cabecalho-com-ilustracao"
          titulo={t("The header has its own documentation", "O cabeçalho tem documentação própria")}
          texto={t(
            "O cabeçalho com ilustração (título, frase de apoio, descrição, ilustração e a trilha) é a variação Temática do cabeçalho interno, documentada em Estrutura de página › Cabeçalho interno.",
            "O cabeçalho com ilustração (título, frase de apoio, descrição, ilustração e a trilha) é a variação Temática do cabeçalho interno, documentada em Estrutura de página › Cabeçalho interno.",
          )}
          rotuloBotao={t("See the header", "Ver o cabeçalho")}
        />
        <AberturaDeDesempenho />
      </section>

      {/* ── Termômetro, selo de reconhecimento e relato ── */}
      <section id="produto-termometro" className="scroll-mt-32 space-y-10">
        <SectionHeader
          title={t("Thermometer, recognition seal and report", "Termômetro, selo de reconhecimento e relato")}
          description={t(
            "Generic components: the bands, names, limits, criteria and texts always come from the product. All data here is fictitious.",
            "Componentes genéricos: as faixas, os nomes, os limites, os critérios e os textos vêm sempre do produto. Todos os dados aqui são fictícios.",
          )}
        />

        <div className="space-y-3">
          <SubTitle>{t("Brand name: MarcaFind", "Nome da marca: MarcaFind")}</SubTitle>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 rounded-lg border border-border bg-card p-5 text-[1.5rem]">
            <MarcaFind palavra="Look" />
            <MarcaFind palavra="Exemplo" />
          </div>
          <Callout title={t("Always MarcaFind", "Sempre MarcaFind")}>{t("Any “Find + word” name in the interface uses MarcaFind: “Find” in black and the second word in brand pink, ExtraBold, like the logo.", "Qualquer nome “Find + palavra” na interface usa o MarcaFind: “Find” em preto e a segunda palavra no rosa da marca, em ExtraBold, como no logo.")}</Callout>
        </div>

        <div className="space-y-3">
          <SubTitle>{t("Thermometer and band badge", "Termômetro e badge da faixa")}</SubTitle>
          <div className="space-y-4 rounded-lg border border-border bg-card p-4 lg:max-w-2xl">
            {[12, 41, 63, 84, 96].map((v) => (
              <div key={v} className="space-y-1">
                <div className="flex items-center justify-between text-[0.8125rem]">
                  <span className="font-bold tabular-nums text-foreground">{valorExibido(v)} <span className="font-medium text-muted-foreground">de 100</span></span>
                  <BadgeDeFaixa faixa={faixaDoValor(FAIXAS_EXEMPLO, v)} />
                </div>
                <Termometro faixas={FAIXAS_EXEMPLO} valor={v} rotulo="Pontuação de exemplo" />
              </div>
            ))}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[0.8125rem]"><span className="text-muted-foreground">Sem pontuação</span><BadgeDeFaixa faixa={null} /></div>
              <Termometro faixas={FAIXAS_EXEMPLO} valor={null} rotulo="Pontuação de exemplo" />
            </div>
          </div>
          <Callout title={t("Colour is never the only cue", "A cor nunca é a única pista")}>{t("Five tones from the most critical (pink) to the most favourable (leaf green). Bands are proportional to their point range; only the current band is in full colour, and its name is always written.", "Cinco tons, do mais crítico (rosa) ao mais favorável (verde-folha). As faixas são proporcionais ao intervalo de pontos; só a faixa atual fica em cor cheia, e o nome dela vem sempre escrito.")}</Callout>
        </div>

        <div className="space-y-3">
          <SubTitle>{t("Indicator without a value and requirements progress", "Indicador sem valor e progresso de requisitos")}</SubTitle>
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <CardIndicador icone={<Gauge />} rotulo="Indicador de exemplo" valor={82} total={100} rodape="Linha de apoio do indicador" explicacao="Explicação do indicador." />
            <CardIndicador icone={<Gauge />} rotulo="Indicador sem dados" semValor="Motivo de não haver valor ainda." rodape="Linha de apoio do indicador" explicacao="Explicação do indicador." />
            <ProgressoDeRequisitos
              className="sm:col-span-2 lg:col-span-1"
              titulo="Requisitos de exemplo"
              descricao="Descrição do que os requisitos liberam."
              itens={[{ rotulo: "Requisito A", atual: 7, meta: 10 }, { rotulo: "Requisito B", atual: 12, meta: 10 }, { rotulo: "Requisito C", atual: 3, meta: 5, unidade: "dias" }]}
            />
          </div>
        </div>

        <div className="space-y-3">
          <SubTitle>{t("Recognition seal", "Selo de reconhecimento")}</SubTitle>
          <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-[var(--surface-tint)] p-5">
            <SeloDeReconhecimento variante="compacto" nome={<MarcaFind palavra="Exemplo" />} descricaoAcessivel="Selo de exemplo" />
            <SeloDeReconhecimento nome={<MarcaFind palavra="Exemplo" />} frase="Frase do reconhecimento" rotulo="Reconhecimento" descricaoAcessivel="Selo de exemplo: frase do reconhecimento" />
            <SeloDeReconhecimento variante="vertical" nome={<MarcaFind palavra="Exemplo" />} frase="Frase do reconhecimento" rotulo="Reconhecimento" validade="Válido até 31/12/2026" descricaoAcessivel="Selo de exemplo: frase do reconhecimento" />
          </div>
        </div>

        <div className="space-y-3">
          <SubTitle>{t("Report form", "Formulário de relato")}</SubTitle>
          <div className="max-w-3xl rounded-lg border border-border bg-card p-5">
            <FormularioDeRelato
              categorias={["Opção de exemplo 1", "Opção de exemplo 2", "Opção de exemplo 3", "Outra situação"]}
              contexto={<p className="m-0">Contexto já conhecido: <span className="font-semibold text-foreground">Exemplo fictício</span></p>}
              rodape="Nota sobre quem analisa o relato e a privacidade."
              onEnviar={() => new Promise((r) => setTimeout(r, 900))}
            />
          </div>
        </div>
      </section>
      <section id="produto-vitrine" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title="Vitrine da loja"
          description="A página pública da loja, com link próprio para a loja divulgar no Instagram e no status do WhatsApp: cabeçalho com capa e logo, as peças publicadas (cada uma com Falar com a loja e Marcar) e a barra que junta as peças marcadas numa mensagem só. Loja, peças e preços são dados de exemplo."
        />
        <VitrineDeExemplo />
      </section>
    </div>
  );
}

/* Vitrine de exemplo: dados fictícios só para mostrar os componentes. */
const PECAS_DA_VITRINE = [
  { id: "p1", nome: "Vestido midi preto", preco: 289.9, tamanhos: "Tamanhos P, M e G", dias: "Publicada há 2 dias", icone: "vestido" as const },
  { id: "p2", nome: "Blazer alfaiataria areia", preco: 349.9, precoAntigo: 399.9, tamanhos: "Tamanho M", dias: "Publicada hoje", icone: "jaqueta" as const },
  { id: "p3", nome: "Calça wide leg jeans", preco: 219.9, tamanhos: "Tamanhos 38 e 40", dias: "Publicada há 5 dias", icone: "calca" as const },
];

function VitrineDeExemplo() {
  const [marcadas, setMarcadas] = useState<string[]>([]);
  return (
    <div className="relative space-y-5 rounded-lg border border-dashed border-border p-3 sm:p-5">
      {/* Prévia dentro da página do DS: o nome da loja fica no nível 3, embaixo do título da seção (ordem dos títulos). */}
      <CabecalhoDaVitrine
        nivel={3}
        nome="Ateliê Aurora"
        descricao="Moda feminina autoral e peças de brechó selecionadas. Do PP ao GG."
        etiquetas={["Loja multimarcas", "Peças novas", "Segunda mão"]}
        bairro="Batel"
        horario="Seg. a sáb., das 10h às 19h"
        instagram="atelie.ficticio"
        acoes={<span className="inline-flex h-7 items-center rounded-full border border-border px-2.5 text-[0.6875rem] font-semibold text-muted-foreground">Exemplo fictício</span>}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PECAS_DA_VITRINE.map((p) => (
          <ProductCard
            key={p.id}
            nome={p.nome}
            loja="Ateliê Aurora"
            preco={p.preco}
            precoAntigo={p.precoAntigo}
            icone={p.icone}
            mostrarFavorito={false}
            estoque={{ quantidade: 1, atualizadoHa: "", poucasAte: 0, texto: p.tamanhos, legenda: p.dias }}
            cta={{ label: "Falar com a loja", onClick: () => {}, icone: <MessageCircle aria-hidden /> }}
            selecao={{ marcada: marcadas.includes(p.id), onMarcar: (v) => setMarcadas((m) => (v ? [...m, p.id] : m.filter((x) => x !== p.id))) }}
          />
        ))}
      </div>
      <p className="text-[0.8125rem] text-muted-foreground">Marque duas peças para ver a barra de seleção.</p>
      <BarraDeSelecao className="absolute bottom-2 left-0 right-0" quantidade={marcadas.length} acao={{ rotulo: "Tenho interesse", onClick: () => {} }} onLimpar={() => setMarcadas([])} />
      <div className="h-16" aria-hidden />
    </div>
  );
}
