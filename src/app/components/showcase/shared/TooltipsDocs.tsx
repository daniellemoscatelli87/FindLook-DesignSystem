import React, { useState } from "react";
import { Bell, CircleCheck, HelpCircle, LogOut, Send, Settings, Store, ChevronRight, ClipboardCheck, Trash2, UserRound } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip as ReTooltip, XAxis, YAxis } from "recharts";
import { useI18n } from "../../../i18n";
import { Button } from "../../ui/button";
import { AcoesDoCard } from "../../ui/acoes-do-card";
import { Switch } from "../../ui/switch";
import { Label } from "../../ui/label";
import { Campo, AnuncioDeErros, irAoPrimeiroErro } from "../../ui/campo";
import { Dica, BotaoComMotivo } from "../../ui/tooltip";
import { TooltipInformacional } from "../../ui/tooltip-informacional";
import { ConteudoDaDicaDeGrafico, propsDaDicaDeGrafico } from "../../ui/dica-de-grafico";
import { GraficoDeLinhas } from "../../ui/graficos-inteligencia";
import { AvatarCircles } from "../../ui/avatar-circles";
import { MenuDaConta, ItemDaConta } from "../../ui/menu-da-conta";
import { Explicacao } from "../../ui/painel-dados";
import { SectionHeader } from "./SectionHeader";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { DataTable } from "./Guidance";

/**
 * Tooltips: o padrão único dos balões, os seis tipos, o motivo do botão
 * desabilitado e a mensagem abaixo (validação). Mesmo arquivo nos dois DS; em Overlays › Tooltips.
 */

type Item = [string, string];

/** Quando não usar, variações, estados e acessibilidade de um tipo, em lista de definição. */
function Ficha({ itens }: { itens: Item[] }) {
  return (
    <dl className="m-0 grid gap-x-6 gap-y-4 rounded-lg border border-border p-4 text-body-sm sm:grid-cols-2 sm:p-6">
      {itens.map(([t, d]) => (
        <div key={t} className="min-w-0">
          <dt className="font-semibold text-foreground">{t}</dt>
          <dd className="m-0 mt-1 leading-relaxed text-muted-foreground">{d}</dd>
        </div>
      ))}
    </dl>
  );
}

function Palco({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`flex min-h-40 flex-wrap items-center justify-center gap-4 rounded-lg bg-muted/60 px-4 py-12 ${className}`}>{children}</div>;
}

const Exemplo = ({ children }: { children: React.ReactNode }) => <p className="m-0 mt-3 text-center text-label text-muted-foreground">{children}</p>;

/* ── 1. Dica curta ── */
function DemoCurta() {
  const { t } = useI18n();
  const bairros = [
    { nome: "Mossunguê", lojas: 390 },
    { nome: "Batel", lojas: 86 },
    { nome: "Água Verde", lojas: 214 },
  ];
  return (
    <ShowcaseCard>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Palco>
            <Dica texto={t("Notifications", "Notificações")}>
              <Button variant="secondary" size="icon" aria-label={t("Notifications", "Notificações")}><Bell aria-hidden /></Button>
            </Dica>
            <Dica texto={t("Settings", "Configurações")}>
              <Button variant="secondary" size="icon" aria-label={t("Settings", "Configurações")}><Settings aria-hidden /></Button>
            </Dica>
            <Dica texto={t("Help", "Ajuda")}>
              <Button variant="secondary" size="icon" aria-label={t("Help", "Ajuda")}><HelpCircle aria-hidden /></Button>
            </Dica>
          </Palco>
          <Exemplo>{t("The name of an icon-only button", "O nome de um botão só de ícone")}</Exemplo>
        </div>
        <div>
          <Palco className="bg-primary-muted">
            {bairros.map(b => (
              <Dica key={b.nome} texto={t(`${b.nome}: ${b.lojas} stores`, `${b.nome}: ${b.lojas} lojas`)}>
                <Button variant="secondary" size="sm" className="bg-card tabular-nums" aria-label={t(`${b.nome}: ${b.lojas} stores`, `${b.nome}: ${b.lojas} lojas`)}>{b.lojas}</Button>
              </Dica>
            ))}
          </Palco>
          <Exemplo>{t("A quick datum on a map (sample numbers)", "Um dado rápido no mapa (números de exemplo)")}</Exemplo>
        </div>
      </div>
    </ShowcaseCard>
  );
}

/* ── 2. Dica longa ── */
function DemoLonga() {
  const { t } = useI18n();
  return (
    <ShowcaseCard>
      <Palco>
        <span className="inline-flex items-center gap-1 text-body-sm font-semibold text-foreground">
          {t("Matching searches", "Buscas compatíveis")}
          <Explicacao termo={t("matching searches", "buscas compatíveis")}>
            {t("Searches made by people in your region that match items in your store.", "Buscas feitas por pessoas da sua região que combinam com peças da sua loja.")}
          </Explicacao>
        </span>
      </Palco>
      <Exemplo>{t("The “i” of the indicator cards (Explicacao) uses this type", "O “i” dos cards de indicador (Explicacao) usa este tipo")}</Exemplo>
    </ShowcaseCard>
  );
}

/* ── 3. Tooltip informacional ── */
function DemoInformacional() {
  const { t } = useI18n();
  const bairros = [
    { nome: "Centro", regional: "Sul", lojas: 410, conferir: 11 },
    { nome: "Vila Nova", regional: "Sul", lojas: 262, conferir: 4 },
    { nome: "Bela Vista", regional: "Sul", lojas: 138, conferir: 0 },
  ];
  return (
    <ShowcaseCard>
      <Palco className="min-h-[24rem] content-start items-start bg-primary-muted pt-8">
        {bairros.map(b => (
          <TooltipInformacional
            key={b.nome}
            lado="bottom"
            gatilho={<Button variant="secondary" size="sm" className="bg-card">{b.nome}</Button>}
            rotulo={t("Selected neighbourhood", "Bairro selecionado")}
            titulo={b.nome}
            descricao={`Regional ${b.regional}`}
            textoFechar={t("Close", "Fechar")}
            numeros={[
              { valor: b.lojas.toLocaleString("pt-BR"), rotulo: t("stores in the area", "lojas no bairro") },
              { valor: `+${b.conferir}`, rotulo: t("to check", "para conferir"), destaque: b.conferir > 0 },
            ]}
            acoes={
              <>
                <Button className="w-full"><Store aria-hidden /> {t(`See stores in ${b.nome}`, `Ver lojas do ${b.nome}`)} <ChevronRight aria-hidden /></Button>
                {b.conferir > 0 && (
                  <Button variant="link" className="h-auto self-center p-0"><ClipboardCheck aria-hidden /> {t(`${b.conferir} companies to check`, `${b.conferir} empresas para conferir`)}</Button>
                )}
              </>
            }
          />
        ))}
      </Palco>
      <Exemplo>{t("Tap a neighbourhood (sample numbers). Close with the X, Esc or a tap outside.", "Toque num bairro (números de exemplo). Feche no X, no Esc ou tocando fora.")}</Exemplo>
    </ShowcaseCard>
  );
}

/* ── 4. Tooltip de gráfico ── */
function DemoGrafico() {
  const { t } = useI18n();
  const meses = [t("Aug", "Ago"), t("Sep", "Set"), t("Oct", "Out"), t("Nov", "Nov")];
  const barras = meses.map((m, i) => ({ mes: m, visualizacoes: [612, 840, 1284, 970][i]! }));
  return (
    <ShowcaseCard>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="min-w-0">
          <p className="m-0 mb-3 text-body-sm font-semibold text-foreground">{t("Views per month (Recharts)", "Visualizações por mês (Recharts)")}</p>
          <div data-demo="grafico-recharts" className="h-56" role="img" aria-label={t("Views per month: Aug 612, Sep 840, Oct 1,284, Nov 970.", "Visualizações por mês: ago 612, set 840, out 1.284, nov 970.")}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barras} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="mes" tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <ReTooltip {...propsDaDicaDeGrafico} cursor={{ fill: "var(--muted)", opacity: 0.6 }}
                  content={<ConteudoDaDicaDeGrafico nomes={{ visualizacoes: t("Views", "Visualizações") }} />} />
                <Bar dataKey="visualizacoes" name={t("Views", "Visualizações")} fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="min-w-0">
          <p className="m-0 mb-3 text-body-sm font-semibold text-foreground">{t("Searches and visits (DS chart)", "Buscas e visitas (gráfico do DS)")}</p>
          <div data-demo="grafico-ds">
            <GraficoDeLinhas
              rotulo={t("Searches and visits per month", "Buscas e visitas por mês")}
              rotulosX={meses}
              series={[
                { rotulo: t("Searches", "Buscas"), valores: [320, 410, 520, 610], destaque: true },
                { rotulo: t("Visits", "Visitas"), valores: [210, 260, 300, 380] },
              ]}
              altura={200}
            />
          </div>
        </div>
      </div>
      <Exemplo>{t("Sample numbers. Hover or tap a bar or a month.", "Números de exemplo. Passe o mouse ou toque numa barra ou num mês.")}</Exemplo>
    </ShowcaseCard>
  );
}

/* ── 5. Tooltip do avatar ── */
const FOTO = (id: string) => `https://images.unsplash.com/${id}?cs=tinysrgb&crop=faces&fit=crop&w=120&h=120&q=80`;

function DemoAvatar() {
  const { t } = useI18n();
  return (
    <ShowcaseCard>
      <Palco>
        <AvatarCircles
          size="lg"
          avatarUrls={[
            { imageUrl: FOTO("photo-1500648767791-00dcc994a43e"), name: "Marcos Silva", papel: "CTO @ TechBR" },
            { imageUrl: FOTO("photo-1494790108377-be9c29b29330"), name: "Ana Souza", papel: "Design @ Studio" },
            { imageUrl: FOTO("photo-1507003211169-0a1dd7228f2d"), name: "Pedro Lima", papel: "Eng @ Scale" },
          ]}
          numPeople={12}
        />
      </Palco>
      <Exemplo>{t("Sample people (already used in the DS)", "Pessoas de exemplo (já usadas no DS)")}</Exemplo>
    </ShowcaseCard>
  );
}

/* ── 6. Tooltip do menu da conta ── */
function DemoMenuDaConta() {
  const { t } = useI18n();
  return (
    <ShowcaseCard>
      <Palco className="min-h-[18rem] content-start items-start justify-end pt-8" >
        <div data-demo="menu-da-conta-balao" className="flex w-full max-w-md items-center justify-end rounded-lg border border-border bg-card px-3 py-2">
          <MenuDaConta nome="Ana Oliveira" email="ana@exemplo.com" papel={t("Admin", "Administração")}>
            <ItemDaConta icone={<UserRound />}>{t("My profile", "Meu perfil")}</ItemDaConta>
            <ItemDaConta icone={<Settings />}>{t("Settings", "Configurações")}</ItemDaConta>
            <ItemDaConta icone={<LogOut />}>{t("Sign out", "Sair")}</ItemDaConta>
          </MenuDaConta>
        </div>
      </Palco>
      <Exemplo>{t("Tap the avatar (sample person). Close with Esc or a tap outside.", "Toque no avatar (pessoa de exemplo). Feche no Esc ou tocando fora.")}</Exemplo>
    </ShowcaseCard>
  );
}

/* ── Motivo do botão desabilitado ── */
function DemoMotivo() {
  const { t } = useI18n();
  const [online, setOnline] = useState(true);
  const [apagada, setApagada] = useState(false);
  return (
    <ShowcaseCard>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="flex items-center gap-3">
          <Switch id="demo-pesquisa-online" checked={online} onCheckedChange={v => { setOnline(v); setApagada(false); }} />
          <Label htmlFor="demo-pesquisa-online" className="text-body-sm font-semibold">{t("Survey online", "Pesquisa online")}</Label>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <BotaoComMotivo
            variant="secondary"
            data-demo="botao-com-motivo"
            motivo={online ? t("To delete, first take the survey offline.", "Para apagar, primeiro deixe a pesquisa offline.") : null}
            onClick={() => setApagada(true)}
          >
            <Trash2 aria-hidden /> {t("Delete", "Apagar")}
          </BotaoComMotivo>
          {apagada && (
            <span role="status" className="inline-flex items-center gap-1 text-body-sm font-medium text-foreground motion-safe:animate-in motion-safe:fade-in">
              <CircleCheck aria-hidden className="size-4 text-success-text" /> {t("Deleted (example)", "Apagada (exemplo)")}
            </span>
          )}
        </div>
      </div>
      <Exemplo>{t("Turn the survey off and the button turns active.", "Desligue a pesquisa e o botão fica ativo.")}</Exemplo>
    </ShowcaseCard>
  );
}

/* ── Mensagem abaixo (validação) ── */
function DemoValidacao() {
  const { t } = useI18n();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [tentou, setTentou] = useState(false);
  const [vez, setVez] = useState(0);
  const [enviado, setEnviado] = useState(false);
  const form = React.useRef<HTMLFormElement>(null);
  const erroNome = tentou && nome.trim().length < 2 ? t("Tell us what to call you.", "Informe como podemos chamar você.") : null;
  const erroEmail = tentou && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? t("Enter an e-mail like name@example.com.", "Informe um e-mail como nome@exemplo.com.") : null;
  const quantos = [erroNome, erroEmail].filter(Boolean).length;
  React.useEffect(() => { if (vez > 0) irAoPrimeiroErro(form.current); }, [vez]);
  return (
    <ShowcaseCard>
      <form
        ref={form}
        noValidate
        data-demo="validacao"
        className="ds-campos max-w-md"
        onSubmit={e => {
          e.preventDefault();
          setTentou(true);
          const okNome = nome.trim().length >= 2, okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
          if (!okNome || !okEmail) { setEnviado(false); setVez(v => v + 1); return; }
          setEnviado(true);
        }}
      >
        <p className="m-0 text-body-sm text-muted-foreground">{t("Campo(s) marcado(s) com (*) são obrigatório(s).", "Campo(s) marcado(s) com (*) são obrigatório(s).").split("*").flatMap((parte, i) => (i === 0 ? [parte] : [<span key={i} className="text-primary-text">*</span>, parte]))}</p>
        <Campo id="demo-val-nome" rotulo={t("Your name", "Seu nome")} obrigatorio autoComplete="name" placeholder={t("What should we call you?", "Como podemos chamar você?")} value={nome} onChange={e => { setNome(e.target.value); setEnviado(false); }} erro={erroNome} />
        <Campo id="demo-val-email" rotulo="E-mail" type="email" obrigatorio autoComplete="email" value={email} onChange={e => { setEmail(e.target.value); setEnviado(false); }} erro={erroEmail} />
        <AcoesDoCard
          info={
            <span role="status" className="inline-flex items-center gap-1 text-body-sm font-medium text-foreground">
              {enviado && <span className="inline-flex items-center gap-1 motion-safe:animate-in motion-safe:fade-in"><CircleCheck aria-hidden className="size-4 text-success-text" /> {t("Sent (example)", "Enviado (exemplo)")}</span>}
            </span>
          }
        >
          <Button type="submit"><Send aria-hidden /> {t("Send", "Enviar")}</Button>
        </AcoesDoCard>
        <AnuncioDeErros quantidade={quantos} vez={vez} textos={{ um: t("Check the field marked in red.", "Confira o campo marcado em vermelho."), varios: n => t(`Check ${n} fields marked in red.`, `Confira ${n} campos marcados em vermelho.`) }} />
      </form>
    </ShowcaseCard>
  );
}

export function TooltipsDocs() {
  const { t } = useI18n();
  return (
    <div className="space-y-16">
      <section id="tooltips" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Tooltips", "Tooltips")}
          description={t(
            "One standard for every balloon: all of them are white, with a thin border and a small arrow that connects the balloon to the information it explains. Six types, the same look: white (--popover), 1 px border, 12 px corners, medium shadow and the arrow with the same border.",
            "Um padrão só para todos os balões: todos são brancos, com borda fina e uma setinha que liga o balão à informação que ele explica. Seis tipos, o mesmo desenho: branco (--popover), borda de 1 px, cantos de 12 px, sombra média e a seta com a mesma borda.",
          )}
        />
        <DataTable
          head={[t("Type", "Tipo"), t("What it shows", "O que mostra"), t("Opens", "Abre"), t("Component", "Componente")]}
          rows={[
            [t("1. Short hint", "1. Dica curta"), t("One line: the name of an icon-only button or a quick datum.", "Uma linha: o nome de um botão só de ícone ou um dado rápido."), t("Hover, focus, tap", "Mouse, foco, toque"), "Dica"],
            [t("2. Long hint", "2. Dica longa"), t("Up to 3 lines of explanation, no buttons inside.", "Até 3 linhas de explicação, sem botões dentro."), t("Hover, focus, tap", "Mouse, foco, toque"), 'Dica variante="longa"'],
            [t("3. Information tooltip", "3. Tooltip informacional"), t("A card with title, numbers and an action.", "Um cartão com título, números e ação."), t("Click or tap; closes on X", "Clique ou toque; fecha no X"), "TooltipInformacional"],
            [t("4. Chart tooltip", "4. Tooltip de gráfico"), t("The value of the point or bar, with the series colour.", "O valor do ponto ou da barra, com a cor da série."), t("Hover, tap", "Mouse, toque"), "DicaDeGrafico"],
            [t("5. Avatar tooltip", "5. Tooltip do avatar"), t("Name and role of the person.", "Nome e papel da pessoa."), t("Hover, focus, tap", "Mouse, foco, toque"), "DicaDeAvatar"],
            [t("6. Account menu tooltip", "6. Tooltip do menu da conta"), t("A light grey header with name and e-mail, and the list of account links below it, with no dividers.", "Um cabeçalho cinza claro com nome e e-mail e, embaixo, a lista de links da conta, sem divisórias."), t("Click or tap on the avatar; closes on Esc or outside", "Clique ou toque no avatar; fecha no Esc ou fora"), "MenuDaConta"],
          ]}
        />
        <ul className="m-0 grid list-disc gap-2 pl-5 text-body-sm leading-relaxed text-muted-foreground marker:text-muted-foreground sm:grid-cols-2">
          <li>{t("Rules for all: open on hover and on keyboard focus; on touch, open on tap and close on a tap outside; Esc closes.", "Regras para todos: abrem ao passar o mouse e no foco do teclado; no toque, abrem ao tocar e fecham ao tocar fora; Esc fecha.")}</li>
          <li>{t("Never the browser balloon (the title attribute): it doesn’t open on touch or keyboard and doesn’t follow the DS.", "Nunca o balão do navegador (atributo title): não abre no toque nem no teclado e não segue o DS.")}</li>
          <li>{t("Information the person needs to continue never lives only in a tooltip: it goes on the screen.", "Informação de que a pessoa precisa para seguir nunca fica só num balão: vai na tela.")}</li>
          <li>{t("One balloon at a time: while an information tooltip is open, the short hints of the same place are off.", "Um balão por vez: enquanto um tooltip informacional está aberto, as dicas curtas do mesmo lugar ficam desligadas.")}</li>
          <li>{t("The arrow always points at the centre of the element the balloon explains: the button, the chart point, the area of the map; in the account menu, the centre of the avatar (not of the whole button with the name). Only near the edge of the screen does it move, never leaving the balloon's corners.", "A seta aponta sempre para o centro do elemento que o balão explica: o botão, o ponto do gráfico, a área do mapa; no menu da conta, o centro do avatar (não o do botão inteiro, com o nome). Só perto da borda da tela ela se desloca, sem sair dos cantos do balão.")}</li>
          <li>{t("Plain HTML pages (no React): data-ds-dica=“…” with the theme.css classes, the same look.", "Páginas em HTML puro (sem React): data-ds-dica=“…” com as classes do theme.css, o mesmo desenho.")}</li>
        </ul>
      </section>

      <SectionBlock
        id="tooltip-curta"
        titulo={t("1. Short hint", "1. Dica curta")}
        quando={t("One line that names an icon-only button (“Notifications”) or gives a quick datum about what is under the cursor (“Mossunguê: 390 stores” on the map).", "Uma linha que dá nome a um botão só de ícone (“Notificações”) ou um dado rápido do que está embaixo do cursor (“Mossunguê: 390 lojas” no mapa).")}
        arquivo="src/app/components/ui/tooltip.tsx"
        nomes={["Dica", "Tooltip", "TooltipTrigger", "TooltipContent"]}
        api={`import { Dica } from "@/app/components/ui/tooltip";

<Dica texto="Notificações">
  <Button variant="secondary" size="icon" aria-label="Notificações"><Bell /></Button>
</Dica>

/* Props: texto, variante ("curta" | "longa"), lado ("top" | "right" | "bottom" | "left"), alinhar, */
/* abrirNoToque (padrão: sim), aberto + onAbertoChange (controlado). */`}
        faca={[
          t("Use it on every icon-only button, with the same text as the aria-label.", "Use em todo botão só de ícone, com o mesmo texto do aria-label."),
          t("Keep it to one short line: a name or “Name: number”.", "Mantenha numa linha curta: um nome ou “Nome: número”."),
        ]}
        naoFaca={[
          t("Don’t use the title attribute, and don’t build a balloon by hand.", "Não use o atributo title, nem faça um balão à mão."),
          t("Don’t repeat a text that is already visible next to the element.", "Não repita um texto que já está visível ao lado do elemento."),
        ]}
      >
        <DemoCurta />
        <Ficha itens={[
          [t("When not to use", "Quando não usar"), t("For explanations (Long hint), for anything with a button or link (Information tooltip) and for errors or reasons the person must read (message on the screen).", "Para explicações (Dica longa), para o que tem botão ou link (Tooltip informacional) e para erros ou avisos que a pessoa precisa ler (mensagem na tela).")],
          [t("Variations", "Variações"), t("Four sides (top by default); the arrow follows the side and stays on the target even when the balloon slides away from the edge of the screen.", "Quatro lados (em cima, por padrão); a seta acompanha o lado e continua no alvo mesmo quando o balão se afasta da borda da tela.")],
          [t("States", "Estados"), t("Closed, open (fade and zoom with the DS motion; none with reduced motion). Opens instantly, closes when the pointer leaves, on Esc, on blur or on a tap outside.", "Fechado, aberto (entra com fade e zoom do DS; sem animação com menos movimento). Abre na hora e fecha quando o mouse sai, no Esc, ao perder o foco ou num toque fora.")],
          [t("Accessibility", "Acessibilidade"), t("The trigger keeps its own name (aria-label); the balloon is linked by aria-describedby while open (role=“tooltip”). Text 14 px semibold, contrast of the --popover-foreground over white above 14:1.", "O gatilho tem o próprio nome (aria-label); o balão fica ligado por aria-describedby enquanto está aberto (role=“tooltip”). Texto de 14 px seminegrito, contraste do --popover-foreground sobre o branco acima de 14:1.")],
        ]} />
      </SectionBlock>

      <SectionBlock
        id="tooltip-longa"
        titulo={t("2. Long hint", "2. Dica longa")}
        quando={t("Up to three lines that explain a term or a number (“What are matching searches?”), opened by the “i” next to it. No buttons or links inside.", "Até três linhas que explicam um termo ou um número (“O que são buscas compatíveis?”), abertas pelo “i” ao lado. Sem botões nem links dentro.")}
        arquivo="src/app/components/ui/tooltip.tsx · src/app/components/ui/painel-dados.tsx"
        nomes={["Dica", "Explicacao"]}
        api={`<Dica variante="longa" texto="Buscas feitas por pessoas da sua região que combinam com peças da sua loja.">
  <button type="button" aria-label="O que são buscas compatíveis?"><Info /></button>
</Dica>

/* O "i" pronto dos cards de indicador: */
<Explicacao termo="buscas compatíveis">Buscas feitas por pessoas da sua região…</Explicacao>`}
        faca={[
          t("Write it like a short definition, in plain language.", "Escreva como uma definição curta, em linguagem simples."),
          t("Give the trigger a name that says what it explains (“What is…?”).", "Dê ao gatilho um nome que diz o que ele explica (“O que é…?”)."),
        ]}
        naoFaca={[
          t("Don’t go past three lines: a longer text goes on the page or in a side panel.", "Não passe de três linhas: texto maior vai na página ou num painel lateral."),
          t("Don’t put a link or button inside: the balloon closes when the pointer leaves.", "Não ponha link nem botão dentro: o balão fecha quando o mouse sai."),
        ]}
      >
        <DemoLonga />
        <Ficha itens={[
          [t("When not to use", "Quando não usar"), t("For something the person needs to complete the task (that goes visible on the screen) and for content with actions (Information tooltip).", "Para algo que a pessoa precisa para concluir a tarefa (isso fica visível na tela) e para conteúdo com ações (Tooltip informacional).")],
          [t("Variations", "Variações"), t("Same sides as the short hint; at most 256 px wide, 14 px regular text with 20 px lines.", "Os mesmos lados da dica curta; no máximo 256 px de largura, texto de 14 px regular com linhas de 20 px.")],
          [t("States", "Estados"), t("Closed and open, like the short hint; on touch, the “i” toggles it.", "Fechado e aberto, como a dica curta; no toque, o “i” abre e fecha.")],
          [t("Accessibility", "Acessibilidade"), t("The “i” is a real button with its own name and a 44 px touch area; the explanation is read as its description when it opens.", "O “i” é um botão de verdade, com nome próprio e área de toque de 44 px; a explicação é lida como descrição dele quando abre.")],
        ]} />
      </SectionBlock>

      <SectionBlock
        id="tooltip-informacional"
        titulo={t("3. Information tooltip", "3. Tooltip informacional")}
        quando={t("A small card tied by the arrow to what was chosen (a neighbourhood on the map): title, up to two numbers and an action. Opens on click or tap and stays open until the X, Esc or a tap outside.", "Um cartão pequeno preso pela seta ao que foi escolhido (o bairro no mapa): título, até dois números e uma ação. Abre no clique ou toque e fica aberto até o X, o Esc ou um toque fora.")}
        arquivo="src/app/components/ui/tooltip-informacional.tsx"
        nomes={["TooltipInformacional"]}
        api={`import { TooltipInformacional } from "@/app/components/ui/tooltip-informacional";

<TooltipInformacional
  gatilho={<Button variant="secondary" size="sm">Centro</Button>}   /* ou ancora={elemento} + aberto/onAbertoChange */
  rotulo="Bairro selecionado" titulo="Centro" descricao="Regional Sul"
  numeros={[{ valor: "410", rotulo: "lojas no bairro" }, { valor: "+11", rotulo: "para conferir", destaque: true }]}
  acoes={<Button asChild><Link href="/lojas/?bairro=Centro">Ver lojas do Centro</Link></Button>}
/>`}
        faca={[
          t("Point the arrow at the chosen element (gatilho, or ancora for an SVG area of a map).", "Aponte a seta para o elemento escolhido (gatilho, ou ancora para uma área em SVG de um mapa)."),
          t("Keep one main action; a second one as a link.", "Mantenha uma ação principal; uma segunda, como link."),
          t("On a map: open the card over the map, tied to the chosen area (lado=\"bottom\"); with zoom, use acompanhar (the card follows the area) and manterAbertoEm = the map (moving or zooming does not close it).", "Num mapa: abra o cartão por cima do mapa, preso à área escolhida (lado=\"bottom\"); com zoom, use acompanhar (o cartão segue a área) e manterAbertoEm = o mapa (mover ou dar zoom não fecha o cartão)."),
          t("Preview on hover: with previa, the same card opens while the mouse (or keyboard focus) is on the area, without taking the pointer or the focus and without the X; a click on the area pins it as the normal card.", "Prévia no hover: com previa, o mesmo cartão abre enquanto o mouse (ou o foco do teclado) está na área, sem receber o ponteiro nem o foco e sem o X; um clique na área o fixa como o cartão normal."),
          t("While it is open, turn off the short hints of the same chart or map (one balloon at a time).", "Enquanto ele está aberto, desligue as dicas curtas do mesmo gráfico ou mapa (um balão por vez)."),
        ]}
        naoFaca={[
          t("Don’t use it for a form or a long list: use a Dialog or a side panel.", "Não use para formulário nem lista longa: use um Dialog ou um painel lateral."),
          t("Don’t let it be the only way to reach the data: keep a list view (as the map’s “List”).", "Não deixe que seja o único caminho para os dados: mantenha uma vista em lista (como a “Lista” do mapa)."),
        ]}
      >
        <DemoInformacional />
        <Ficha itens={[
          [t("When not to use", "Quando não usar"), t("For a one-line hint (Short hint) or a definition (Long hint).", "Para uma dica de uma linha (Dica curta) ou uma definição (Dica longa).")],
          [t("Variations", "Variações"), t("With one or two numbers (one can be highlighted in --primary-muted with --primary-text), with free content (children) and with one or two actions. The anchor can be an element or a computed rectangle ({ getBoundingClientRect }) read on the fly (an area of a map that zooms); limite keeps the card inside a block when it has to slide to fit.", "Com um ou dois números (um pode ir em destaque, no --primary-muted com --primary-text), com conteúdo livre (children) e com uma ou duas ações. A âncora pode ser um elemento ou um retângulo calculado ({ getBoundingClientRect }) lido na hora (a área de um mapa com zoom); limite mantém o cartão dentro de um bloco quando ele precisa deslizar para caber.")],
          [t("States", "Estados"), t("Closed; open (fade and zoom; none with reduced motion). Closes on X, Esc and a click or tap outside; focus returns to the trigger.", "Fechado; aberto (fade e zoom; sem animação com menos movimento). Fecha no X, no Esc e num clique ou toque fora; o foco volta ao gatilho.")],
          [t("Accessibility", "Acessibilidade"), t("Non-modal window (role=“dialog”) named by its title; focus goes into the card when it opens; the X has a 44 px touch area and an accessible name.", "Janela não modal (role=“dialog”) com o nome do título; o foco entra no cartão quando ele abre; o X tem área de toque de 44 px e nome acessível.")],
        ]} />
      </SectionBlock>

      <SectionBlock
        id="tooltip-grafico"
        titulo={t("4. Chart tooltip", "4. Tooltip de gráfico")}
        quando={t("The value of the point, bar or slice under the cursor or finger, with the series colour. Every DS chart uses it: the Recharts ones (ConteudoDaDicaDeGrafico) and the DS SVG charts (data-dica + DicasDoGrafico).", "O valor do ponto, da barra ou da fatia embaixo do cursor ou do dedo, com a cor da série. Todo gráfico do DS usa: os do Recharts (ConteudoDaDicaDeGrafico) e os gráficos em SVG do DS (data-dica + DicasDoGrafico).")}
        arquivo="src/app/components/ui/dica-de-grafico.tsx"
        nomes={["DicaDeGrafico", "ConteudoDaDicaDeGrafico", "propsDaDicaDeGrafico", "DicasDoGrafico"]}
        api={`/* Recharts: o balão centrado acima do ponto, com a seta */
<Tooltip {...propsDaDicaDeGrafico} content={<ConteudoDaDicaDeGrafico formatar={v => \`\${v} lojas\`} />} />

// Gráfico em SVG ou HTML: cada parte diz o que mostra, e o bloco ganha <DicasDoGrafico />
<svg …>
  <DicasDoGrafico emSvg />
  <rect data-dica={"Novembro\\nVisualizações: 1.284"} data-dica-cor="var(--chart-1)" … />
</svg>`}
        faca={[
          t("Show the period as the title and one line per series: colour, name and value.", "Mostre o período como título e uma linha por série: cor, nome e valor."),
          t("Keep every number also written in the chart’s summary or data table.", "Mantenha todo número também escrito no resumo ou na tabela de dados do gráfico."),
        ]}
        naoFaca={[
          t("Don’t use SVG <title> or title: it is the browser balloon.", "Não use <title> do SVG nem title: é o balão do navegador."),
          t("Don’t style Recharts’ contentStyle by hand.", "Não estilize o contentStyle do Recharts à mão."),
        ]}
      >
        <DemoGrafico />
        <Ficha itens={[
          [t("When not to use", "Quando não usar"), t("For a value that must always be visible (write it on the chart, as the last value at the end of each line).", "Para um valor que precisa estar sempre visível (escreva no gráfico, como o último valor no fim de cada linha).")],
          [t("Variations", "Variações"), t("With or without a title; one or more lines; the arrow stays on the point when the balloon slides away from the edge of the screen.", "Com ou sem título; uma ou mais linhas; a seta continua no ponto quando o balão se afasta da borda da tela.")],
          [t("States", "Estados"), t("Hidden; visible on hover (mouse) or tap (touch); hides on leaving the chart, on a tap outside, on Esc and on scroll.", "Escondido; visível ao passar o mouse ou ao tocar; some ao sair do gráfico, num toque fora, no Esc e ao rolar.")],
          [t("Accessibility", "Acessibilidade"), t("The balloon repeats what the chart already says in text (aria-label summary and data table), so it is hidden from screen readers; colour is never alone: the series name is written.", "O balão repete o que o gráfico já diz por escrito (resumo no aria-label e tabela de dados), por isso fica fora dos leitores de tela; a cor nunca vem sozinha: o nome da série está escrito.")],
        ]} />
      </SectionBlock>

      <SectionBlock
        id="tooltip-avatar"
        titulo={t("5. Avatar tooltip", "5. Tooltip do avatar")}
        quando={t("Name and role of a person when the cursor, the focus or the finger is on their avatar: groups of avatars, team lists, comments.", "Nome e papel da pessoa quando o cursor, o foco ou o dedo está no avatar dela: grupos de avatares, listas de equipe, comentários.")}
        arquivo="src/app/components/ui/tooltip.tsx · src/app/components/ui/avatar-circles.tsx"
        nomes={["DicaDeAvatar", "AvatarCircles"]}
        api={`<AvatarCircles avatarUrls={[{ imageUrl, name: "Marcos Silva", papel: "CTO @ TechBR" }]} />

/* Num avatar solto: */
<DicaDeAvatar nome="Marcos Silva" papel="CTO @ TechBR" foto={url}>
  <a href={perfil}><Avatar>…</Avatar></a>
</DicaDeAvatar>`}
        faca={[
          t("Use name + role; the photo in the balloon is the same as the avatar.", "Use nome + papel; a foto do balão é a mesma do avatar."),
          t("For decorative avatars (social proof), use decorativo: no tooltip and no focus.", "Para avatares de enfeite (prova social), use decorativo: sem balão e sem foco."),
        ]}
        naoFaca={[
          t("Don’t use title on the avatar image or link.", "Não use title na foto nem no link do avatar."),
          t("Don’t put the only copy of the person’s name in the balloon when it is needed to continue.", "Não deixe o nome da pessoa só no balão quando ele é preciso para seguir."),
        ]}
      >
        <DemoAvatar />
        <Ficha itens={[
          [t("When not to use", "Quando não usar"), t("When the name is already written next to the avatar.", "Quando o nome já está escrito ao lado do avatar.")],
          [t("Variations", "Variações"), t("With photo or initials; with or without a role; acompanhar follows a moving avatar (the orbit in Motion).", "Com foto ou iniciais; com ou sem papel; acompanhar segue um avatar que se mexe (a órbita em Movimento).")],
          [t("States", "Estados"), t("Closed and open; the avatar gets the DS focus ring.", "Fechado e aberto; o avatar ganha o anel de foco do DS.")],
          [t("Accessibility", "Acessibilidade"), t("The avatar keeps the name in its alt or aria-label; an avatar without a link gets tabIndex 0 only so the tooltip opens from the keyboard.", "O avatar guarda o nome no alt ou no aria-label; o avatar sem link ganha tabIndex 0 só para o balão abrir pelo teclado.")],
        ]} />
      </SectionBlock>

      <SectionBlock
        id="tooltip-menu-da-conta"
        titulo={t("6. Account menu tooltip", "6. Tooltip do menu da conta")}
        quando={t("The menu that opens from the avatar in the header: a balloon with a light grey header (name and e-mail, plain text) and, below it, the account links with their icons, with no dividers. It opens on click or tap and closes on Esc, on a choice or on a tap outside.", "O menu que abre do avatar no cabeçalho: um balão com um cabeçalho cinza claro (nome e e-mail, como texto) e, embaixo, os links da conta com seus ícones, sem divisórias. Abre no clique ou toque e fecha no Esc, numa escolha ou num toque fora.")}
        arquivo="src/app/components/ui/menu-da-conta.tsx"
        nomes={["MenuDaConta", "CabecalhoDaConta", "ItemDaConta", "SeparadorDaConta"]}
        api={`import { MenuDaConta, ItemDaConta } from "@/app/components/ui/menu-da-conta";

<MenuDaConta nome="Ana Oliveira" email="ana@exemplo.com" papel="Administração">
  <ItemDaConta icone={<UserRound />} onSelect={abrirPerfil}>Meu perfil</ItemDaConta>
  <ItemDaConta icone={<LogOut />} onSelect={sair}>Sair</ItemDaConta>
</MenuDaConta>`}
        faca={[
          t("Keep the header for who is signed in (name and e-mail, or a support line) and the list only for links and actions of the account.", "Deixe o cabeçalho para quem entrou (nome e e-mail, ou uma linha de apoio) e a lista só para links e ações da conta."),
          t("Separate groups of actions by space (SeparadorDaConta), never by a line.", "Separe grupos de ações por espaço (SeparadorDaConta), nunca por linha."),
        ]}
        naoFaca={[
          t("Don’t put lines between the header and the list or between the links.", "Não ponha linhas entre o cabeçalho e a lista nem entre os links."),
          t("Don’t make the name or the e-mail a link, and don’t put a form inside.", "Não transforme o nome ou o e-mail em link, nem ponha formulário dentro."),
        ]}
      >
        <DemoMenuDaConta />
        <Ficha itens={[
          [t("When not to use", "Quando não usar"), t("For other menus (DropdownMenu, BotaoDeAcoes) and for the name of a person who is not the one signed in (Avatar tooltip).", "Para outros menus (DropdownMenu, BotaoDeAcoes) e para o nome de outra pessoa que não quem entrou (Tooltip do avatar).")],
          [t("Variations", "Variações"), t("Header with name and e-mail, name and support line (detalhe) or the three; one or more groups of links; trigger with photo or initials, with the role from 640 px. Full API and states in Overlays › Account menu.", "Cabeçalho com nome e e-mail, nome e linha de apoio (detalhe) ou os três; um ou mais grupos de links; gatilho com foto ou iniciais, com o papel a partir de 640 px. API e estados completos em Overlays › Menu da conta.")],
          [t("States", "Estados"), t("Closed; open (fade and zoom, none with reduced motion), the arrow in the header's grey pointing at the centre of the avatar; link highlighted in light grey on mouse and keyboard; keyboard focus with the DS ring; after a tap, no ring on the avatar.", "Fechado; aberto (fade e zoom, sem animação com menos movimento), a seta no cinza do cabeçalho apontando para o centro do avatar; link em destaque cinza claro no mouse e no teclado; foco do teclado com o anel do DS; depois de um toque, nenhum anel no avatar.")],
          [t("Accessibility", "Acessibilidade"), t("A menu (role=“menu”) opened by a button; arrows, Home and End move between links, Esc closes and returns focus to the avatar. Links 40 px tall (44 px on touch), header text above 4.5:1 on the grey.", "Um menu (role=“menu”) aberto por um botão; setas, Home e End passam pelos links, Esc fecha e devolve o foco ao avatar. Links de 40 px de altura (44 px no toque), texto do cabeçalho acima de 4,5:1 sobre o cinza.")],
        ]} />
      </SectionBlock>

      <section id="bloqueio-e-validacao" className="scroll-mt-32 space-y-16">
        <div className="space-y-6">
          <SectionHeader
            title={t("Grey button or message below?", "Botão cinza ou mensagem abaixo?")}
            description={t(
              "In both DS: on the grey (disabled) button, the message appears in a standard tooltip on hover. A message that appears after a tap means the person tapped the button, so the button stays active to show required-field messages and similar.",
              "Nos dois DS: no botão cinza (desabilitado), a mensagem aparece num tooltip padrão ao passar o mouse. Uma mensagem que aparece depois do toque quer dizer que a pessoa tocou no botão; por isso, o botão fica ativo para mostrar a mensagem de campos obrigatórios e similares.",
            )}
          />
          <DataTable
            head={[t("Situation", "Situação"), t("Button", "Botão"), t("Where the message goes", "Onde vai a mensagem"), t("Example", "Exemplo")]}
            rows={[
              [t("The action is blocked by something the person fixes elsewhere", "A ação está bloqueada por algo que a pessoa resolve em outro lugar"), t("Grey (BotaoComMotivo), still reachable by keyboard", "Cinza (BotaoComMotivo), alcançável pelo teclado"), t("In a standard tooltip, on hover, focus and tap", "Num tooltip padrão, no mouse, no foco e no toque"), t("“To delete, first take the survey offline.”", "“Para apagar, primeiro deixe a pesquisa offline.”")],
              [t("Required fields, invalid data and similar", "Campos obrigatórios, dados inválidos e parecidos"), t("Active: the person taps it and validation runs", "Ativo: a pessoa toca e a validação acontece"), t("Below each field (MensagemDeErro), after the tap", "Embaixo de cada campo (MensagemDeErro), depois do toque"), t("“Tell us what to call you.”", "“Informe como podemos chamar você.”")],
            ]}
          />
        </div>

        <SectionBlock
          id="botao-com-motivo"
          titulo={t("Reason for the disabled button", "Motivo do botão desabilitado")}
          quando={t("The action exists but can’t be done now, for a reason the person solves elsewhere (take the survey offline, finish a previous step). The button stays grey and shows why in a standard tooltip.", "A ação existe, mas não pode ser feita agora, por um motivo que a pessoa resolve em outro lugar (deixar a pesquisa offline, concluir uma etapa anterior). O botão fica cinza e mostra o porquê num tooltip padrão.")}
          arquivo="src/app/components/ui/tooltip.tsx"
          nomes={["BotaoComMotivo"]}
          api={`import { BotaoComMotivo } from "@/app/components/ui/tooltip";

<BotaoComMotivo
  variant="secondary"
  motivo={online ? "Para apagar, primeiro deixe a pesquisa offline." : null}
  onClick={apagar}
>
  <Trash2 /> Apagar
</BotaoComMotivo>

/* Com motivo: cinza, aria-disabled, sem clique (nem envio de formulário), dica no mouse, foco e toque. */
/* Sem motivo (null): o Button de sempre. Props do Button + motivo, ladoDoMotivo, varianteDoMotivo. */`}
          faca={[
            t("Say what to do to unlock the action, in one sentence.", "Diga o que fazer para liberar a ação, numa frase."),
            t("Pass motivo={null} when the action is allowed: the same button becomes active.", "Passe motivo={null} quando a ação está liberada: o mesmo botão fica ativo."),
          ]}
          naoFaca={[
            t("Don’t use it for required fields: the button stays active and the message goes below the field.", "Não use para campos obrigatórios: o botão fica ativo e a mensagem vai embaixo do campo."),
            t("Don’t use the native disabled with a title: it gets no focus, no hover and no tap.", "Não use o disabled nativo com title: ele não recebe foco, mouse nem toque."),
          ]}
        >
          <DemoMotivo />
          <Ficha itens={[
            [t("When not to use", "Quando não usar"), t("For validation (message below) and for an action that will never be available to that person (hide the button).", "Para validação (mensagem abaixo) e para uma ação que nunca vai estar disponível para aquela pessoa (esconda o botão).")],
            [t("Variations", "Variações"), t("Any Button variant and size; reason as a long hint (default) or short; side of the tooltip.", "Qualquer variante e tamanho do Button; motivo como dica longa (padrão) ou curta; lado do balão.")],
            [t("States", "Estados"), t("Blocked (grey --disabled, cursor not-allowed, tooltip with the reason) and active (the normal Button).", "Bloqueado (cinza --disabled, cursor de proibido, balão com o motivo) e ativo (o Button de sempre).")],
            [t("Accessibility", "Acessibilidade"), t("aria-disabled instead of disabled: stays in the Tab order, the tooltip opens on focus, and the reason is its description (aria-describedby) for screen readers.", "aria-disabled no lugar de disabled: fica na ordem do Tab, o balão abre no foco e o motivo é a descrição dele (aria-describedby) para o leitor de tela.")],
          ]} />
        </SectionBlock>

        <SectionBlock
          id="mensagem-abaixo"
          titulo={t("Message below (validation)", "Mensagem abaixo (validação)")}
          quando={t("Required fields and invalid data. The button stays active; when the person taps it, each field with a problem shows its message below, the screen goes to the first one and screen readers hear how many to check. The model is the required field of a survey.", "Campos obrigatórios e dados inválidos. O botão fica ativo; quando a pessoa toca, cada campo com problema mostra a mensagem embaixo, a tela vai até o primeiro e o leitor de tela ouve quantos conferir. O modelo é o campo obrigatório de uma pesquisa.")}
          arquivo="src/app/components/ui/campo.tsx · src/app/components/ui/input.tsx"
          nomes={["Campo", "MensagemDeErro", "irAoPrimeiroErro", "AnuncioDeErros"]}
          api={`const [tentou, setTentou] = useState(false);
const [vez, setVez] = useState(0);
const erro = tentou && !nome.trim() ? "Informe como podemos chamar você." : null;
useEffect(() => { if (vez) irAoPrimeiroErro(form.current); }, [vez]);

<form ref={form} noValidate onSubmit={e => { e.preventDefault(); setTentou(true); if (!valido) setVez(v => v + 1); }}>
  <Campo rotulo="Seu nome" obrigatorio erro={erro} value={nome} onChange={…} />
  <AcoesDoCard divisor={false}><Button type="submit">Enviar</Button></AcoesDoCard>  {/* sempre ativo, à direita */}
  <AnuncioDeErros quantidade={quantosErros} vez={vez} />
</form>`}
          faca={[
            t("Validate on the tap and keep the button active; clear each message as soon as the field is fixed.", "Valide no toque e mantenha o botão ativo; tire cada mensagem assim que o campo for corrigido."),
            t("Write what to do (“Tell us…”, “Choose…”), not only what is wrong.", "Escreva o que fazer (“Informe…”, “Escolha…”), não só o que está errado."),
          ]}
          naoFaca={[
            t("Don’t grey out the button until the form is complete: the person doesn’t know what is missing.", "Não deixe o botão cinza até o formulário estar completo: a pessoa não sabe o que falta."),
            t("Don’t show the errors before the first tap, and don’t use a floating notice over the fields.", "Não mostre os erros antes do primeiro toque, nem um aviso flutuante sobre os campos."),
          ]}
        >
          <DemoValidacao />
          <Ficha itens={[
            [t("When not to use", "Quando não usar"), t("For a blocked action with a reason outside the form (BotaoComMotivo) and for a failure of the whole submission (Alert above the button).", "Para uma ação bloqueada por motivo fora do formulário (BotaoComMotivo) e para uma falha do envio inteiro (Alerta acima do botão).")],
            [t("Variations", "Variações"), t("Any field of the DS (Input, Textarea, Select, choice groups) gets the same message and the same field state; with 2 or more errors, the ResumoDeErros can go at the top.", "Qualquer campo do DS (Input, Textarea, Select, grupos de escolha) ganha a mesma mensagem e o mesmo estado do campo; com 2 erros ou mais, o ResumoDeErros pode ir no topo.")],
            [t("States", "Estados"), t("Before the tap: no message. After the tap with a problem: label in --error-text, field with a 2 px error border, tinted background and halo, and the message below (light error box, 14 px semibold, filled “!” circle). Fixed: the message disappears.", "Antes do toque: sem mensagem. Depois do toque com problema: rótulo em --error-text, campo com borda de erro de 2 px, fundo tingido e halo, e a mensagem embaixo (caixa clara de erro, 14 px seminegrito, círculo cheio com “!”). Corrigido: a mensagem some.")],
            [t("Accessibility", "Acessibilidade"), t("aria-invalid and aria-describedby on the field; focus and scroll to the first error (no smooth scroll with reduced motion); an aria-live notice with how many fields to check; the error is never colour alone (icon + text).", "aria-invalid e aria-describedby no campo; foco e rolagem até o primeiro erro (sem rolagem suave com menos movimento); aviso aria-live com quantos campos conferir; o erro nunca é só cor (ícone + texto).")],
          ]} />
        </SectionBlock>
      </section>
    </div>
  );
}
