import React from "react";
import { Ban, CheckCircle2, AlertCircle, ClipboardCheck, Heart, MapPin, MessageCircle, Store, Trophy } from "lucide-react";
import { SectionHeader } from "./shared/SectionHeader";
import { DoDont, Mono } from "./shared/Guidance";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { ChipDeEstado } from "../ui/chip-de-estado";
import { MapaCoropletico, LegendaDoMapa, BarrasHorizontais, corDoMapa, type FaixaDoMapa } from "../ui/graficos";
import { CartaoDePecaDoPainel } from "../ui/cartao-de-peca-do-painel";
import { CartaoSobreOMapa } from "../ui/cartao-sobre-o-mapa";
import { FaixaDeDestaques, DestaqueDaFaixa } from "../ui/faixa-de-destaques";
import { SectionBlock } from "./shared/SectionBlock";
import { MolduraDeCelular, CabecalhoDaConversa, Conversa, BalaoDaConversa, CampoDeMensagem, type FotoDoCampo } from "../ui/conversa";

/*
 * Documentação das peças do FindLook que o produto ainda fazia à mão: MapaCoropletico com faixas fixas,
 * números e "+N"; BarrasHorizontais com link por linha; CartaoDePecaDoPainel; CampoDeMensagem com a ref, o anexar
 * desligado e a prévia das fotos. Todos os dados são de exemplo.
 */

function Cabecalho({ titulo, quando, arquivo, nomes }: { titulo: string; quando: string; arquivo: string; nomes: string[] }) {
  return (
    <div>
      <SectionHeader title={titulo} description={quando} />
      <dl className="-mt-6 grid gap-2 text-body-sm text-muted-foreground sm:grid-cols-[auto_minmax(0,1fr)] sm:items-baseline sm:gap-x-3">
        <dt>Arquivo</dt>
        <dd className="m-0 flex flex-wrap gap-2"><Mono>{arquivo}</Mono></dd>
        <dt>Componentes</dt>
        <dd className="m-0 flex flex-wrap gap-2">{nomes.map(n => <Mono key={n}>{n}</Mono>)}</dd>
      </dl>
    </div>
  );
}

function ComoUsar({ children }: { children: string }) {
  return (
    <div className="space-y-2">
      <h3 className="text-body-sm font-semibold text-foreground">Como usar</h3>
      <pre className="m-0 whitespace-pre-wrap break-words rounded-md bg-muted p-3 text-label text-muted-foreground"><code>{children}</code></pre>
    </div>
  );
}

function Regras({ itens }: { itens: string[] }) {
  return <ul className="m-0 list-disc space-y-1 pl-5 text-body-sm text-muted-foreground">{itens.map(i => <li key={i}>{i}</li>)}</ul>;
}

const foto = (id: string) => `https://images.unsplash.com/photo-${id}?w=360&q=60&auto=format&fit=crop`;

/* ── Mapa com faixas fixas e números ── */

const FAIXAS: FaixaDoMapa[] = [
  { ate: 25, rotulo: "0 – 25 lojas" },
  { ate: 75, rotulo: "26 – 75 lojas" },
  { ate: 150, rotulo: "76 – 150 lojas" },
  { ate: 300, rotulo: "151 – 300 lojas" },
  { ate: Infinity, rotulo: "300+ lojas" },
];

export function SecaoMapaComFaixas() {
  const regioes = Array.from({ length: 9 }, (_, i) => {
    const x = (i % 3) * 200, y = Math.floor(i / 3) * 140;
    return { nome: `Região ${i + 1}`, d: `M${x + 6} ${y + 6}h188v128h-188z`, cx: x + 100, cy: y + 70 };
  });
  // Região 9 fica fora dos dados (não está em valores): pintada com semDado.
  const dados: [string, number, number][] = [["Região 1", 0, 0], ["Região 2", 18, 0], ["Região 3", 60, 2], ["Região 4", 120, 0], ["Região 5", 340, 5], ["Região 6", 210, 1], ["Região 7", 9, 0], ["Região 8", 90, 0]];
  const valores = new Map(dados.map(([n, v]) => [n, v]));
  const novas = new Map(dados.map(([n, , c]) => [n, c]));
  const [escolhida, setEscolhida] = React.useState<string | null>("Região 5");
  return (
    <section id="mapa-com-faixas" className="scroll-mt-32 space-y-6">
      <Cabecalho
        titulo="Mapa com faixas fixas e números"
        quando="O MapaCoropletico do mapa de bairros da Visão geral: faixas fixas (0–25, 26–75…) com legenda em lista, o total de cada região numa pílula, o “+N” das empresas para conferir no vermelho da marca, a região escolhida pintada de preto, uma cor para quem está fora dos dados e, com zoom, os botões + e −, a pinça e o arrasto para escolher uma região pequena no celular."
        arquivo="ui/graficos.tsx"
        nomes={["MapaCoropletico (faixas, etiquetas, semDado, mostrarLegenda, zoom, dicas, cartao)", "LegendaDoMapa (faixas ou pontas)", "corDoMapa"]}
      />
      <Card>
        <CardContent className="grid gap-6 p-6 md:grid-cols-[13rem_minmax(0,1fr)]">
          <div className="order-2 space-y-2 md:order-none">
            <p className="m-0 text-body-sm font-semibold text-foreground">Como ler o mapa</p>
            <LegendaDoMapa faixas={FAIXAS} />
            <p className="m-0 pt-2 text-label text-muted-foreground">A Região 9 está fora dos dados (cinza do --accent).</p>
          </div>
          <div className="mx-auto w-full max-w-md">
            <MapaCoropletico
              viewBox="0 0 600 420"
              regioes={regioes}
              valores={valores}
              faixas={FAIXAS}
              mostrarLegenda={false}
              semDado="var(--accent)"
              etiquetas={(nome, n) => (n > 0 ? { texto: String(n), extra: novas.get(nome) ? `+${novas.get(nome)}` : undefined } : null)}
              rotulo="Mapa de exemplo com 9 regiões, pintado pelo total de lojas em faixas fixas; os números estão na lista ao lado."
              rotuloDoValor={(n, nome) => `${n} lojas${novas.get(nome) ? `, ${novas.get(nome)} para conferir` : ""}`}
              escolhida={escolhida}
              onEscolher={setEscolhida}
              zoom
            />
            <p aria-live="polite" className="m-0 mt-2 min-h-5 text-center text-body-sm text-muted-foreground">
              {escolhida ? `${escolhida}: ${valores.get(escolhida) ?? "fora dos dados"}${valores.has(escolhida) ? " lojas" : ""}` : "Toque numa região. Use + e − (ou dois dedos) para aproximar."}
            </p>
          </div>
        </CardContent>
      </Card>
      <ComoUsar>{`<MapaCoropletico
  viewBox={geo.viewBox} regioes={geo.bairros} valores={lojasPorBairro}
  faixas={[{ ate: 25, rotulo: "0 – 25 lojas" }, …, { ate: Infinity, rotulo: "300+ lojas" }]}
  mostrarLegenda={false} // legenda em outro lugar: <LegendaDoMapa faixas={…} />
  semDado="var(--accent)" // bairros que não estão em valores
  etiquetas={(bairro, n) => n > 0 ? { texto: String(n), extra: conferir(bairro) ? \`+\${conferir(bairro)}\` : undefined } : null}
  rotuloDoValor={(n, bairro) => \`\${n} lojas\`}
  escolhida={escolhido} onEscolher={setEscolhido}
  zoom                    // botões + e −, "Ver o mapa inteiro", pinça e arrasto quando aproximado
  dicas={!cartaoAberto}   // um balão por vez: sem a dica curta enquanto o cartão do bairro está aberto
/>
// Cartão do bairro preso à região escolhida, seguindo o zoom:
// <TooltipInformacional ancora={{ getBoundingClientRect: () => mapa.querySelector("path[data-escolhida]")!.getBoundingClientRect() }}
//   acompanhar manterAbertoEm={mapa} lado="bottom" aberto … />
// Ponto de cor numa lista: corDoMapa(n, 0, faixas)`}</ComoUsar>
      <Regras itens={[
        "Faixas fixas, até 5, da menor para a maior: cada uma num token --mapa-1 a --mapa-5 (do cinza ao rosa). Valor 0 em --mapa-vazio; fora de valores, a cor de semDado (padrão --mapa-vazio).",
        "Pílula do número no card com borda --border-strong (na escolhida, grafite com o número claro); “+N” no vermelho da marca (--primary) com texto branco; com texto vazio, só o “+N”. As pílulas são decorativas: o número vai na dica de cada região e na lista equivalente.",
        "cartao: um CartaoSobreOMapa fixo no canto de cima, à esquerda (os botões de zoom ficam à direita). LegendaDoMapa sem faixas mostra a escala contínua entre duas pontas (pontas, padrão “Menos” e “Mais”).",
        "A escolhida é pintada de --mapa-escolhida (preto), com borda branca, e desenhada por último; a pílula dela fica grafite com borda branca e o número claro. O mapa aparece com um esmaecer; com “menos movimento”, aparece pronto.",
        "Zoom (zoom): botões + e − no canto do mapa (contorno, 44 px no toque, com a dica do nome), “Ver o mapa inteiro” quando aproximado, até 4×. Pinça com dois dedos; aproximado, um dedo arrasta o mapa (sem aproximação, o dedo rola a página). Um arrasto não escolhe região; o toque parado escolhe. Pílulas e linhas ficam do mesmo tamanho na tela. Os botões animam em 200 ms; com “menos movimento”, mudam na hora.",
      ]} />
      <DoDont
        dos={["Ofereça a mesma informação em lista (TabelaAdaptavel) para teclado e leitores de tela.", "Escreva as faixas com a unidade (“26 – 75 lojas”).", "Ligue o zoom quando as regiões forem pequenas demais para o dedo no celular."]}
        donts={["Não use mais de 5 faixas.", "Não escreva o número direto sobre a cor da região: use a pílula, que garante o contraste."]}
      />
    </section>
  );
}

/* ── Cartão sobre o mapa ── */

export function SecaoCartaoSobreOMapa() {
  const regioes = Array.from({ length: 9 }, (_, i) => {
    const x = (i % 3) * 200, y = Math.floor(i / 3) * 140;
    return { nome: `Região ${i + 1}`, d: `M${x + 6} ${y + 6}h188v128h-188z`, cx: x + 100, cy: y + 70 };
  });
  const dados: [string, number, number][] = [["Região 1", 12, 0], ["Região 2", 18, 0], ["Região 3", 60, 2], ["Região 4", 120, 0], ["Região 5", 340, 5], ["Região 6", 210, 1], ["Região 7", 9, 0], ["Região 8", 90, 3], ["Região 9", 40, 0]];
  const lojas = new Map(dados.map(([n, v]) => [n, v]));
  const novas = new Map(dados.map(([n, , c]) => [n, c]));
  const totalNovas = dados.reduce((s, [, , c]) => s + c, 0);
  const [conferir, setConferir] = React.useState(false);
  return (
    <SectionBlock
      id="cartao-sobre-o-mapa"
      titulo="Cartão sobre o mapa"
      quando="Um cartão pequeno fixo no canto de cima do mapa, com um número em destaque e uma ação que muda o que o mapa mostra (por exemplo, “Conferir”: o mapa passa a mostrar só as empresas para conferir, e o cartão oferece voltar). Fica dentro do mapa, então não parece um card de navegação solto. Não use para o detalhe de uma região escolhida (Tooltip informacional) nem para textos longos ou formulários."
      arquivo="ui/cartao-sobre-o-mapa.tsx · ui/graficos.tsx"
      nomes={["CartaoSobreOMapa", "MapaCoropletico (cartao)", "LegendaDoMapa (pontas)"]}
      api={`import { CartaoSobreOMapa } from "@/app/components/ui/cartao-sobre-o-mapa";

<MapaCoropletico
  …
  valores={conferir ? empresasNovasPorBairro : lojasPorBairro}
  faixas={conferir ? undefined : faixas}            // no modo conferir, a escala contínua (Menos → Mais)
  etiquetas={(b) => conferir ? (novas(b) ? { texto: "", extra: \`+\${novas(b)}\` } : null) : …}
  cantoDoCartao="inferior"   // o canto com menos regiões importantes
  cartao={
    <CartaoSobreOMapa titulo="Para conferir" numero="+46" ativo={conferir}
      texto={conferir ? "O mapa mostra onde estão as 46 empresas." : "Empresas novas ainda não conferidas."}
      acoes={conferir
        ? <Button size="sm" variant="outline" onClick={() => setConferir(false)}>Ver todas as lojas</Button>
        : <Button size="sm" onClick={() => setConferir(true)}>Conferir</Button>} />
  }
/>
<LegendaDoMapa pontas={["Menos", "Mais"]} semValor="Sem empresas para conferir" />  // legenda do modo conferir`}
      faca={[
        "Uma ação que muda o mapa (Conferir) e, no modo dela, o caminho de volta (Ver todas as lojas).",
        "O mesmo número no cartão e nas regiões: a pílula vermelha “+N”.",
        "Troque a legenda junto com o modo (faixas fixas ↔ escala contínua).",
      ]}
      naoFaca={[
        "Não ponha o cartão fora do mapa: solto na página, ele parece um card de navegação.",
        "Não deixe o cartão em cima das regiões que a ação destaca: mude o canto (cantoDoCartao) ou encurte o texto no estado ativo.",
        "Não use mais de duas ações nem textos longos: o cartão cobre parte do mapa.",
      ]}
    >
      <Card>
        <CardContent className="grid gap-6 p-6 md:grid-cols-[minmax(0,1fr)_13rem]">
          <div className="mx-auto w-full max-w-md" data-demo="cartao-sobre-o-mapa">
            <MapaCoropletico
              viewBox="0 0 600 420"
              regioes={regioes}
              valores={conferir ? novas : lojas}
              faixas={conferir ? undefined : FAIXAS}
              mostrarLegenda={false}
              etiquetas={(nome) => (conferir ? (novas.get(nome) ? { texto: "", extra: `+${novas.get(nome)}` } : null) : { texto: String(lojas.get(nome)), extra: novas.get(nome) ? `+${novas.get(nome)}` : undefined })}
              rotulo={conferir ? "Mapa de exemplo mostrando as empresas para conferir em cada região." : "Mapa de exemplo com o total de lojas de cada região."}
              rotuloDoValor={(_, nome) => (conferir ? `${novas.get(nome) ?? 0} para conferir` : `${lojas.get(nome)} lojas`)}
              zoom
              cantoDoCartao="inferior"
              cartao={
                <CartaoSobreOMapa
                  titulo="Para conferir"
                  numero={`+${totalNovas}`}
                  ativo={conferir}
                  texto={conferir ? `O mapa mostra onde estão as ${totalNovas} empresas.` : "Empresas novas ainda não conferidas."}
                  acoes={conferir
                    ? <Button size="sm" variant="outline" onClick={() => setConferir(false)}>Ver todas as lojas</Button>
                    : <Button size="sm" onClick={() => setConferir(true)}>Conferir</Button>}
                />
              }
            />
          </div>
          <div className="space-y-2">
            <p className="m-0 text-body-sm font-semibold text-foreground">Como ler o mapa</p>
            {conferir ? <LegendaDoMapa pontas={["Menos", "Mais"]} semValor="Sem empresas para conferir" /> : <LegendaDoMapa faixas={FAIXAS} />}
            <p aria-live="polite" className="m-0 pt-2 text-label text-muted-foreground">{conferir ? "Modo conferir: só as empresas novas." : "Todas as lojas (números de exemplo)."}</p>
          </div>
        </CardContent>
      </Card>
      <dl className="m-0 grid gap-x-6 gap-y-4 rounded-lg border border-border p-4 text-body-sm sm:grid-cols-2 sm:p-6">
        {[
          ["Variações", "Com ou sem número; com uma ação (Conferir) ou duas (Ver todas as lojas e um link para a lista); dentro do MapaCoropletico (prop cartao, num canto da esquerda: cantoDoCartao \"superior\" ou \"inferior\", longe dos botões de zoom) ou solto num bloco com position relative. Escolha o canto com menos regiões importantes, para o cartão não esconder o resultado da ação."],
          ["Estados", "Normal (branco, borda fina, sombra média) e ativo (o mapa está no modo da ação: fundo e borda da marca, bem leves). Entra com um esmaecer; com menos movimento, aparece pronto."],
          ["Acessibilidade", "Região com o nome do título; o número também vai no texto; ações são Button do DS (44 px no toque). O mapa troca o aria-label junto com o modo, e a lista equivalente continua disponível."],
          ["Medidas", "Até 240 px de largura (no celular, a largura do mapa menos os botões de zoom); texto de 12 px; espaços de 4 e 8 px."],
        ].map(([t, d]) => (
          <div key={t} className="min-w-0"><dt className="font-semibold text-foreground">{t}</dt><dd className="m-0 mt-1 leading-relaxed text-muted-foreground">{d}</dd></div>
        ))}
      </dl>
    </SectionBlock>
  );
}

/* ── Faixa de destaques ── */

export function SecaoFaixaDeDestaques() {
  const [ligado, setLigado] = React.useState(false);
  const [aviso, setAviso] = React.useState("Toque num destaque.");
  return (
    <SectionBlock
      id="faixa-de-destaques"
      titulo="Faixa de destaques"
      quando="Uma faixa de ponta a ponta, no rosa claro de apoio, com dois ou três destaques curtos lado a lado (ícone, frase com a parte importante na cor da marca e, se preciso, uma linha de apoio). Fica no topo de um card, acima do mapa ou do gráfico que resume, para mostrar primeiro o que importa. Um destaque pode ligar um modo do conteúdo (por exemplo, mostrar no mapa só as empresas novas) ou levar a um ponto dele. Não use para números que são o foco da página (Card de indicador) nem para avisos (Alerta)."
      arquivo="ui/faixa-de-destaques.tsx"
      nomes={["FaixaDeDestaques", "DestaqueDaFaixa"]}
      api={`import { FaixaDeDestaques, DestaqueDaFaixa } from "@/app/components/ui/faixa-de-destaques";

<FaixaDeDestaques
  rotulo="Destaques do mapa"
  itens={[
    { id: "novas", icone: <ClipboardCheck />, ativo: soNovas, onClick: () => setSoNovas(!soNovas),
      titulo: <><DestaqueDaFaixa>+12</DestaqueDaFaixa> empresas novas para conferir</>,
      texto: soNovas ? "No mapa agora. Toque de novo para ver tudo." : undefined },
    { id: "maior", icone: <Trophy />, onClick: () => escolher("Região 5"),
      titulo: <>A <DestaqueDaFaixa>Região 5</DestaqueDaFaixa> é a que tem mais lojas</> },
  ]}
/>`}
      faca={[
        "Frases curtas, com uma só parte na cor da marca (o número ou o nome).",
        "Um destaque com ação faz algo no conteúdo logo abaixo (ligar um modo, escolher uma região), e o texto de apoio diz o estado ligado.",
        "Dois destaques lado a lado; três só quando as frases são bem curtas.",
      ]}
      naoFaca={[
        "Não misture destaques com e sem ação na mesma faixa sem necessidade: a seta mostra quem se toca.",
        "Não use a faixa como menu de navegação nem com mais de três destaques.",
        "Não pinte a frase inteira de rosa: a cor marca só a parte importante.",
      ]}
    >
      <Card>
        <CardContent className="space-y-6 p-6">
          <div data-demo="faixa-de-destaques">
            <FaixaDeDestaques
              rotulo="Destaques do mapa de exemplo"
              itens={[
                {
                  id: "novas",
                  icone: <ClipboardCheck />,
                  ativo: ligado,
                  onClick: () => { setLigado(!ligado); setAviso(ligado ? "O mapa voltou a mostrar todas as lojas." : "O mapa mostra só as 12 empresas novas."); },
                  titulo: <><DestaqueDaFaixa>+12</DestaqueDaFaixa> empresas novas para conferir</>,
                  texto: ligado ? "No mapa agora. Toque de novo para ver tudo." : undefined,
                },
                {
                  id: "maior",
                  icone: <Trophy />,
                  onClick: () => setAviso("A Região 5 foi escolhida no mapa."),
                  titulo: <>A <DestaqueDaFaixa>Região 5</DestaqueDaFaixa> é a que tem mais lojas</>,
                },
              ]}
            />
            <p aria-live="polite" className="m-0 mt-3 text-center text-body-sm text-muted-foreground">{aviso}</p>
          </div>
          <div>
            <p className="m-0 mb-2 text-body-sm font-semibold text-foreground">Só informativa (sem ação), com três destaques</p>
            <FaixaDeDestaques
              rotulo="Resumo de exemplo"
              itens={[
                { id: "lojas", icone: <Store />, titulo: <><DestaqueDaFaixa>240</DestaqueDaFaixa> lojas</>, texto: "Em 9 regiões." },
                { id: "regioes", icone: <MapPin />, titulo: <><DestaqueDaFaixa>3</DestaqueDaFaixa> regiões novas</>, texto: "Neste mês." },
                { id: "conferir", icone: <ClipboardCheck />, titulo: <><DestaqueDaFaixa>+12</DestaqueDaFaixa> para conferir</>, texto: "Empresas de exemplo." },
              ]}
            />
          </div>
        </CardContent>
      </Card>
      <dl className="m-0 grid gap-x-6 gap-y-4 rounded-lg border border-border p-4 text-body-sm sm:grid-cols-2 sm:p-6">
        {[
          ["Variações", "Dois ou três destaques; com ação (onClick: botão; href: link; com ativo, botão de ligar e desligar) ou só informativos; com ou sem linha de apoio. A partir de 672 px de largura da faixa, lado a lado com a divisória vertical curta; abaixo disso, um embaixo do outro, com a divisória horizontal."],
          ["Estados", "Parado (no rosa claro), hover (sobe para o branco do card com a sombra xs; a seta anda um pouco), foco pelo teclado (anel), pressionado (encolhe de leve) e ligado (branco com a borda da marca e o X no lugar da seta). Entra com um esmaecer; com menos movimento, sem animação nem deslocamento."],
          ["Acessibilidade", "Lista com nome (rotulo); destaque com ação é botão ou link com o nome da frase; o modo ligado usa aria-pressed e o texto de apoio diz o estado; a cor nunca é o único sinal (seta e X); alvo de 44 px ou mais; texto da marca em --primary-text (4,5:1 ou mais sobre o rosa claro)."],
          ["Medidas", "Faixa com 8 px de respiro e cantos de 16 px; destaque com 16 px de respiro (12 px em telas estreitas) e cantos de 12 px; ícone na base de 44 px; frase de 18 px (20 px a partir de 1024 px de largura da faixa), em negrito; apoio de 14 px."],
        ].map(([t, d]) => (
          <div key={t} className="min-w-0"><dt className="font-semibold text-foreground">{t}</dt><dd className="m-0 mt-1 leading-relaxed text-muted-foreground">{d}</dd></div>
        ))}
      </dl>
    </SectionBlock>
  );
}

/* ── Barras horizontais com link ── */

export function SecaoBarrasHorizontaisComLink() {
  const [aberto, setAberto] = React.useState<string | null>(null);
  const linhas = [["Centro", 12], ["Batel", 9], ["Água Verde", 6], ["Portão", 3]] as const;
  return (
    <section id="barras-horizontais-com-link" className="scroll-mt-32 space-y-6">
      <Cabecalho
        titulo="Barras horizontais com link"
        quando="Cada linha das BarrasHorizontais pode levar a outra tela (href) ou fazer uma ação (onClick): a linha inteira vira link ou botão."
        arquivo="ui/graficos.tsx"
        nomes={["BarrasHorizontais (href, onClick, comoLink)"]}
      />
      <Card>
        <CardContent className="grid gap-4 p-6">
          <BarrasHorizontais
            rotulo="Lojas por bairro (exemplo)"
            linhas={linhas.map(([b, n], i) => ({ rotulo: b, texto: `${n} lojas`, partes: [{ rotulo: b, valor: n, cor: i === 0 ? "var(--chart-1)" : "var(--chart-2)" }], onClick: () => setAberto(b) }))}
          />
          <p aria-live="polite" className="m-0 min-h-5 text-body-sm text-muted-foreground">{aberto ? `Abriria as lojas de ${aberto}.` : "Toque numa linha."}</p>
        </CardContent>
      </Card>
      <ComoUsar>{`<BarrasHorizontais rotulo="Lojas por bairro" comoLink={Link}
  linhas={[{ rotulo: "Centro", texto: "12 lojas", partes: [...], href: "/admin/lojas/?bairro=Centro" }]} />`}</ComoUsar>
      <Regras itens={["Nome do link: o texto da linha (“Centro 12 lojas”); a barra é decorativa. Hover cinza de ponta a ponta (--row-hover, sem cantos), foco por dentro, 44 px no toque."]} />
      <DoDont dos={["Leve à lista filtrada pelo que a linha conta."]} donts={["Não misture linhas com e sem link."]} />
    </section>
  );
}

/* ── Cartão de peça do painel ── */

const SITUACAO = {
  publicada: <ChipDeEstado tom="sucesso" icone={<CheckCircle2 />}>Publicada</ChipDeEstado>,
  pausada: <ChipDeEstado tom="aviso" icone={<AlertCircle />}>Pausada</ChipDeEstado>,
  vendida: <ChipDeEstado tom="neutro" icone={<Ban />}>Vendida</ChipDeEstado>,
};

export function SecaoCartaoDePecaDoPainel() {
  const [salva, setSalva] = React.useState<string | null>(null);
  const [aberta, setAberta] = React.useState("Toque numa peça.");
  const abrir = (id: string, nome: string) => {
    setAberta(`Abriria ${nome} para editar. Ao salvar, o cartão fica em destaque.`);
    setSalva(id);
    setTimeout(() => setSalva(s => (s === id ? null : s)), 1800);
  };
  const interesse = (contatos: number, salvas: number) => [
    { icone: <MessageCircle aria-hidden />, valor: contatos, rotulo: `${contatos} ${contatos === 1 ? "pessoa pediu" : "pessoas pediram"} contato` },
    { icone: <Heart aria-hidden />, valor: salvas, rotulo: `${salvas} ${salvas === 1 ? "pessoa salvou" : "pessoas salvaram"}` },
  ];
  return (
    <section id="cartao-de-peca-do-painel" className="scroll-mt-32 space-y-6">
      <Cabecalho
        titulo="Cartão de peça do painel"
        quando="A peça como a loja a vê no painel: foto com a situação por cima, preço com promoção, tamanhos e o interesse (contatos e favoritos). O cartão inteiro abre a peça para editar; depois de salvar, fica em destaque por um momento. O ProductCard é a vitrine de quem compra."
        arquivo="ui/cartao-de-peca-do-painel.tsx"
        nomes={["CartaoDePecaDoPainel", "IndicadorDaPeca"]}
      />
      <Card>
        <CardContent className="grid gap-4 p-6">
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-4">
            <li><CartaoDePecaDoPainel titulo="Vestido midi florido" foto={foto("1595777457583-95e059d581b8")} situacao={SITUACAO.publicada} preco="R$ 159,90" precoPromocional="R$ 129,90" detalhes="P (1), M (2)" indicadores={interesse(3, 5)} destaque={salva === "1"} onAbrir={() => abrir("1", "Vestido midi florido")} /></li>
            <li><CartaoDePecaDoPainel titulo="Calça jeans reta de cintura alta" foto={foto("1542272604-787c3835535d")} situacao={SITUACAO.pausada} preco="R$ 89,90" detalhes="38, 40, 42" indicadores={interesse(0, 1)} destaque={salva === "2"} onAbrir={() => abrir("2", "Calça jeans reta")} /></li>
            <li><CartaoDePecaDoPainel titulo="Jaqueta de couro" foto={foto("1551028719-00167b16eac5")} situacao={SITUACAO.vendida} vendida preco="R$ 249,00" detalhes="M" destaque={salva === "3"} onAbrir={() => abrir("3", "Jaqueta de couro")} /></li>
            <li><CartaoDePecaDoPainel titulo="Peça sem foto e sem preço" situacao={SITUACAO.publicada} destaque={salva === "4"} onAbrir={() => abrir("4", "Peça sem foto")} /></li>
          </ul>
          <p aria-live="polite" className="m-0 text-body-sm text-muted-foreground">{aberta}</p>
          <div className="border-t border-border pt-4">
            <h3 className="mb-3 text-body-sm font-semibold text-foreground">Só de leitura (ficha da loja parceira)</h3>
            <div className="grid max-w-[11rem] grid-cols-1">
              <CartaoDePecaDoPainel titulo="Vestido midi florido" foto={foto("1595777457583-95e059d581b8")} situacao={SITUACAO.publicada} preco="R$ 129,90" detalhes="P, M" indicadores={interesse(3, 5)} />
            </div>
          </div>
        </CardContent>
      </Card>
      <ComoUsar>{`<CartaoDePecaDoPainel
  titulo={peca.titulo} foto={url}
  situacao={<ChipDaPeca situacao={peca.situacao} />} // um ChipDeEstado
  preco={reais(peca.preco)} precoPromocional={promocao ? reais(promocao) : null}
  detalhes={textoTamanhos(peca.tamanhos)}
  indicadores={[{ icone: <MessageCircle />, valor: 3, rotulo: "3 pessoas pediram contato" }]}
  vendida={peca.situacao === "vendida"}
  destaque={acabouDeSalvar === peca.id}
  onAbrir={() => abrir(peca.id)} // ou href + comoLink; sem os dois, só leitura
/>`}</ComoUsar>
      <Regras itens={[
        "Foto 4:5 no cinza de apoio; sem foto, a camiseta. A situação é um ChipDeEstado numa base branca, sobre a foto.",
        "Nome em até 2 linhas (text-body-sm), preço em text-body negrito (promoção: o antigo riscado em text-label cinza e o novo em --primary-text, “em promoção” para leitores de tela), tamanhos em text-label cinza numa linha.",
        "O nome do cartão é o próprio conteúdo, na ordem em que aparece, começando por “Editar” (escondido na tela); o interesse vai por extenso no fim (“3 pessoas pediram contato · 5 pessoas salvaram”) e os números do rodapé ficam escondidos dos leitores.",
        "Hover: borda mais forte, sombra pequena e subida de 2 px; toque encolhe um pouco. Com “menos movimento”, só a borda e a sombra mudam. Destaque de sucesso: borda e anel verdes. Vendida: foto esmaecida (o chip diz em texto).",
      ]} />
      <DoDont
        dos={["Ponha os cartões numa grade de 2 a 4 colunas, todos com a mesma altura.", "Limpe o destaque depois de 1,5 a 2 s."]}
        donts={["Não ponha botões dentro do cartão: ele inteiro já é o botão.", "Não use na vitrine para quem compra (é o ProductCard)."]}
      />
    </section>
  );
}

/* ── Campo de mensagem com fotos ── */

export function SecaoCampoDeMensagemComFotos() {
  const campo = React.useRef<HTMLInputElement>(null);
  const [texto, setTexto] = React.useState("");
  const [fotos, setFotos] = React.useState<FotoDoCampo[]>([]);
  const [enviadas, setEnviadas] = React.useState<{ id: number; texto?: string; imagem?: string }[]>([]);
  const banco = [foto("1595777457583-95e059d581b8"), foto("1542272604-787c3835535d"), foto("1551028719-00167b16eac5")];
  const MAX = 3;
  return (
    <section id="campo-de-mensagem-fotos" className="scroll-mt-32 space-y-6">
      <Cabecalho
        titulo="Campo de mensagem com fotos"
        quando="O CampoDeMensagem do simulador do WhatsApp: prévia das fotos escolhidas acima do campo, com remover em cada uma; o clipe desliga quando já há o máximo de fotos; e a ref do campo, para devolver o foco depois de enviar."
        arquivo="ui/conversa.tsx"
        nomes={["CampoDeMensagem (ref, anexarDesativado, fotos, onRemoverFoto, tituloDasFotos, descricaoDasFotos)", "FotoDoCampo"]}
      />
      <div className="grid gap-6 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:items-start">
        <MolduraDeCelular rotulo="Celular simulado (exemplo)" className="h-136" data-cards-ignorar>
          <CabecalhoDaConversa nome="FindLook" status="Robô em teste" />
          <Conversa rotulo="Conversa de exemplo" alinhamento="lados" rolagem>
            {enviadas.map(m => <BalaoDaConversa key={m.id} autor="eu" estado="enviada" imagem={m.imagem ? { src: m.imagem, alt: "Foto enviada" } : undefined}>{m.texto}</BalaoDaConversa>)}
          </Conversa>
          <CampoDeMensagem
            ref={campo}
            valor={texto}
            onValorChange={setTexto}
            placeholder={fotos.length ? "Descreva a peça (opcional)" : "Mensagem"}
            onAnexar={() => setFotos(f => [...f, { id: String(Date.now()), url: banco[f.length % banco.length]! }])}
            anexarDesativado={fotos.length >= MAX}
            rotuloAnexar={fotos.length ? "Adicionar mais fotos da peça" : "Escolher fotos de uma peça"}
            fotos={fotos}
            onRemoverFoto={id => setFotos(f => f.filter(x => x.id !== id))}
            tituloDasFotos={fotos.length > 1 ? `${fotos.length} fotos prontas para enviar` : "Foto pronta para enviar"}
            descricaoDasFotos={fotos.length < MAX ? `Pode juntar até ${MAX} fotos da mesma peça.` : "Máximo de fotos. Se quiser, escreva a descrição."}
            rotuloEnviar={fotos.length > 1 ? "Enviar fotos" : fotos.length ? "Enviar foto" : "Enviar mensagem"}
            onEnviar={() => {
              setEnviadas(m => [...m, ...fotos.map((f, i) => ({ id: Date.now() + i, imagem: f.url, texto: i === 0 && texto ? texto : undefined })), ...(fotos.length === 0 ? [{ id: Date.now(), texto }] : [])]);
              setFotos([]);
              setTexto("");
              campo.current?.focus();
            }}
          />
        </MolduraDeCelular>
        <div className="space-y-4">
          <p className="m-0 text-body-sm text-muted-foreground">Toque no clipe para juntar fotos de exemplo (até 3). Depois do envio, o foco volta ao campo pela ref.</p>
          <Button type="button" variant="outline" size="sm" onClick={() => campo.current?.focus()}>Pôr o foco no campo (ref)</Button>
        </div>
      </div>
      <ComoUsar>{`const campo = useRef<HTMLInputElement>(null);
<CampoDeMensagem
  ref={campo}
  valor={texto} onValorChange={setTexto}
  onAnexar={() => seletorDeArquivo.current?.click()}
  anexarDesativado={fotos.length >= 3}
  fotos={fotos.map(f => ({ id: f.id, url: f.previa }))}
  onRemoverFoto={(id) => tirar(id)} // o foco volta sozinho ao campo
  tituloDasFotos="Foto pronta para enviar"
  descricaoDasFotos="Pode juntar até 3 fotos da mesma peça."
  onEnviar={() => { enviar(); campo.current?.focus(); }}
/>`}</ComoUsar>
      <Regras itens={[
        "Miniaturas de 56 px com o botão de remover de 24 px no canto, com 44 × 44 px de área de toque (um ::after invisível); o nome é “Remover foto 2”.",
        "Com fotos, o enviar fica livre sem texto. O clipe desligado (anexarDesativado) não trava o campo nem o enviar.",
        "A faixa desliza de baixo e cada miniatura aparece com uma pequena escala; com “menos movimento”, só aparecem.",
      ]} />
      <DoDont
        dos={["Diga quantas fotos ainda cabem em descricaoDasFotos.", "Devolva o foco ao campo depois de enviar (ref)."]}
        donts={["Não esconda o clipe no máximo: desligue (anexarDesativado), para a pessoa entender o limite.", "Não ponha a prévia fora da moldura do campo."]}
      />
    </section>
  );
}
