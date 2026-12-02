import { VejaEm } from "./shared/VejaEm";
import React, { useRef } from "react";
import { useI18n } from "../../i18n";
import { SectionHeader } from "./shared/SectionHeader";
import { Callout, DataTable, Mono } from "./shared/Guidance";
import { SectionBlock, CodeBlock } from "./shared/SectionBlock";
import { HeroComAba } from "../ui/hero-com-aba";
import { CabecalhoDoSite } from "../ui/cabecalho-do-site";
import { CurvaSecao } from "../ui/curva-secao";
import { Parallax } from "../ui/parallax";
import { MenuDeAncoras } from "../ui/menu-de-ancoras";
import { ProgressoDeLeitura } from "../ui/progresso-de-leitura";
import { SecaoFixa } from "../ui/secao-fixa";
import { SurgirAoRolar } from "../ui/surgir-ao-rolar";
import { SeloSecao } from "../ui/selo-secao";
import { Button } from "../ui/button";
import { VoltarAoTopo } from "../ui/voltar-ao-topo";
import { DoodleTexture } from "../ui/doodle-texture";

/* Navegação de landing page (mesma página do DS Dani Moscatelli): as peças que conduzem a leitura de uma página
   longa. Todo o conteúdo das demonstrações é de exemplo. Cada demonstração rola dentro da própria caixa (a página do
   DS tem o cabeçalho dela), passando a caixa como `raiz`. */

/** Camada de fundo do parallax nas demonstrações: o rosa de destaque com a textura de moda. */
function FundoDeExemplo({ velocidade = 0.2, raiz, className, children }: { velocidade?: number; raiz: React.RefObject<HTMLDivElement | null>; className?: string; children: React.ReactNode }) {
  return (
    <Parallax
      raiz={raiz}
      velocidade={velocidade}
      className={className}
      fundo={<div className="absolute inset-0 bg-primary-muted"><DoodleTexture scale="p" color="var(--primary)" className="z-0 opacity-25" /></div>}
    >
      {children}
    </Parallax>
  );
}

/** Fundo do hero nas demonstrações: um cinza mais escuro que o da página (grafite 100), que separa melhor o hero do
 *  cartão branco; no tema escuro, o fundo padrão. */
const FUNDO_DO_HERO = "[--hero-fundo:var(--graphite-100)] dark:[--hero-fundo:var(--muted)]";

/** Imagem do hero de exemplo: na FindLook, o hero de exemplo fica só com o texto. */
function MidiaDoHero() {
  return null;
}

/** Voltar ao topo dentro da caixa de demonstração. */
function SubirDaDemo({ raiz, focoEm }: { raiz: React.RefObject<HTMLDivElement | null>; rodape?: React.RefObject<HTMLElement | null>; focoEm: string }) {
  return <VoltarAoTopo rolagem={raiz} focoEm={focoEm} className="absolute right-4 bottom-4 sm:right-4 sm:bottom-4" />;
}

/** Caixa de demonstração com rolagem própria (região rolável, alcançável pelo teclado). */
function CaixaDeRolagem({ refCaixa, rotulo, altura = "h-120", children, depois }: { refCaixa: React.RefObject<HTMLDivElement | null>; rotulo: string; altura?: string; children: React.ReactNode; depois?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card">
      <div ref={refCaixa} role="region" aria-label={rotulo} tabIndex={0} className={`${altura} overflow-y-auto overscroll-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring`}>
        {children}
      </div>
      {depois}
    </div>
  );
}

function Bloco({ id, titulo, quando, arquivo, nomes, children, api, props, html, variacoes, estados, acessibilidade, faca, naoFaca }: {
  id: string; titulo: string; quando: string; arquivo: string; nomes: string[]; children: React.ReactNode;
  api?: string; props?: React.ReactNode[][]; html?: string; variacoes?: string; estados?: React.ReactNode[][]; acessibilidade?: string;
  faca: string[]; naoFaca: string[];
}) {
  const { t } = useI18n();
  /* Padrão de documentação de componente do DS (SectionBlock): exemplo ao vivo, variações, estados, props,
     HTML puro e acessibilidade; o SectionBlock põe o "Como usar" e o faça/não faça no fim. */
  return (
    <SectionBlock id={id} titulo={titulo} quando={quando} arquivo={arquivo} nomes={nomes} api={api} faca={faca} naoFaca={naoFaca}>
      {children}
      {variacoes && (
        <div className="space-y-2">
          <Subtitulo>{t("Variações", "Variações")}</Subtitulo>
          <p className="m-0 max-w-3xl text-body-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">{variacoes}</p>
        </div>
      )}
      {estados && (
        <div className="space-y-2">
          <Subtitulo>{t("Estados", "Estados")}</Subtitulo>
          <DataTable head={[t("Estado", "Estado"), t("O que acontece", "O que acontece")]} rows={estados} />
        </div>
      )}
      {props && <DataTable head={[t("Prop", "Prop"), t("O que faz", "O que faz")]} rows={props} />}
      {html && (
        <div className="space-y-2">
          <Subtitulo>{t("Em páginas de HTML puro (as mesmas classes)", "Em páginas de HTML puro (as mesmas classes)")}</Subtitulo>
          <CodeBlock>{html}</CodeBlock>
        </div>
      )}
      {acessibilidade && <Callout title={t("Acessibilidade", "Acessibilidade")}>{acessibilidade}</Callout>}
    </SectionBlock>
  );
}

/** Subtítulo dentro de um bloco de componente (o mesmo estilo do "Como usar" do SectionBlock). */
function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h3 className="text-body-sm font-semibold text-foreground">{children}</h3>;
}

/** Blocos neutros para dar rolagem às demonstrações (decorativos). */
function Recheio({ linhas = 3 }: { linhas?: number }) {
  return (
    <div aria-hidden className="space-y-4 px-6 py-8 sm:px-10">
      <div className="h-4 w-2/3 rounded-full bg-graphite-100" />
      {Array.from({ length: linhas }, (_, i) => <div key={i} className="h-16 rounded-lg border border-border bg-card" />)}
    </div>
  );
}

function ConteudoDoHero({ titulo, celular = false }: { titulo: string; celular?: boolean }) {
  const { t } = useI18n();
  return (
    <div className={celular ? "grid gap-8" : "grid items-center gap-8 lg:grid-cols-2"}>
      <div className="flex flex-col items-start gap-4">
        <SeloSecao size="sm">{t("Página de exemplo", "Página de exemplo")}</SeloSecao>
        <h3 className="text-h3 font-bold tracking-[-0.02em] text-foreground [text-wrap:pretty] sm:text-h2">{titulo}</h3>
        <p className="max-w-xl text-body leading-relaxed text-graphite-600 dark:text-muted-foreground">
          {t("Texto de exemplo: no site, uma frase que explica a página em palavras simples.", "Texto de exemplo: no site, uma frase que explica a página em palavras simples.")}
        </p>
        <Button>{t("Ação principal", "Ação principal")}</Button>
      </div>
      {!celular && <MidiaDoHero />}
    </div>
  );
}

export function NavegacaoLandingShowcase() {
  const { t } = useI18n();
  const caixaExemplo = useRef<HTMLDivElement>(null);
  const rodapeExemplo = useRef<HTMLElement>(null);
  const caixaHeroPc = useRef<HTMLDivElement>(null);
  const caixaHeroCel = useRef<HTMLDivElement>(null);
  const caixaParallax = useRef<HTMLDivElement>(null);
  const caixaProgresso = useRef<HTMLDivElement>(null);
  const artigo = useRef<HTMLElement>(null);
  const caixaFixa = useRef<HTMLDivElement>(null);
  const caixaSurgir = useRef<HTMLDivElement>(null);
  const rodapeSurgir = useRef<HTMLElement>(null);

  const itensExemplo = [
    { id: "ex-sobre", rotulo: t("Sobre", "Sobre") },
    { id: "ex-como", rotulo: t("Como funciona", "Como funciona") },
    { id: "ex-etapas", rotulo: t("Etapas", "Etapas") },
    { id: "ex-contato", rotulo: t("Contato", "Contato") },
  ];
  const etapas = [1, 2, 3, 4].map(n => ({
    titulo: t(`Etapa ${n}`, `Etapa ${n}`),
    texto: t("Texto de exemplo desta etapa. No site, o que acontece aqui, em uma ou duas frases.", "Texto de exemplo desta etapa. No site, o que acontece aqui, em uma ou duas frases."),
  }));

  return (
    <div className="space-y-20">
      <div className="space-y-4">
        <SectionHeader
          title={t("Navegação de landing page", "Navegação de landing page")}
          description={t("As peças que conduzem a leitura de uma página longa: o hero com a aba Saiba mais, as curvas entre seções, o parallax, o menu de âncoras com a seção em leitura, a barra de leitura, a seção fixa, a entrada ao rolar e o voltar ao topo. Cada uma é um componente (mesma API nos dois DS) e um conjunto de classes de CSS puro para as páginas em HTML do site, de uma fonte só: as classes ficam no theme.css e os componentes usam as mesmas.", "As peças que conduzem a leitura de uma página longa: o hero com a aba Saiba mais, as curvas entre seções, o parallax, o menu de âncoras com a seção em leitura, a barra de leitura, a seção fixa, a entrada ao rolar e o voltar ao topo. Cada uma é um componente (mesma API nos dois DS) e um conjunto de classes de CSS puro para as páginas em HTML do site, de uma fonte só: as classes ficam no theme.css e os componentes usam as mesmas.")}
        />
      </div>

      {/* 1. Página de exemplo: tudo junto */}
      <section id="nav-exemplo" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Página de exemplo", "Página de exemplo")}
          description={t("Todas as peças juntas, rolando dentro da caixa: a barra de leitura no topo, o hero com a aba (toque nela), o menu de âncoras que gruda e marca a seção em leitura, blocos que surgem ao rolar, uma faixa com parallax, a seção fixa, a curva para a seção escura e o botão de voltar ao topo no fim.", "Todas as peças juntas, rolando dentro da caixa: a barra de leitura no topo, o hero com a aba (toque nela), o menu de âncoras que gruda e marca a seção em leitura, blocos que surgem ao rolar, uma faixa com parallax, a seção fixa, a curva para a seção escura e o botão de voltar ao topo no fim.")}
        />
        <CaixaDeRolagem
          refCaixa={caixaExemplo}
          rotulo={t("Página de exemplo (rola por dentro)", "Página de exemplo (rola por dentro)")}
          altura="h-140 lg:h-160"
          depois={<SubirDaDemo raiz={caixaExemplo} rodape={rodapeExemplo} focoEm="#ex-topo" />}
        >
          <div id="ex-topo" className="bg-card">
            <ProgressoDeLeitura raiz={caixaExemplo} posicao="grudado" className="-mb-1" />
            <HeroComAba raiz={caixaExemplo} className={FUNDO_DO_HERO} rotulo={t("Saiba mais", "Saiba mais")} alvo="#ex-sobre" classNamePainel="flex flex-col justify-center px-6 pt-10 sm:px-10 lg:px-12 lg:pt-12">
              <ConteudoDoHero titulo={t("Título do hero de exemplo", "Título do hero de exemplo")} />
            </HeroComAba>
            <MenuDeAncoras raiz={caixaExemplo} fixo noCelular="seletor" itens={itensExemplo} rotulo={t("Nesta página", "Nesta página")} className="px-6 sm:px-10" />
            <div id="ex-sobre" className="px-6 py-12 sm:px-10">
              <SurgirAoRolar raiz={caixaExemplo} escalonar className="max-w-2xl space-y-3">
                <h3 className="text-h4 font-bold text-foreground">{t("Sobre", "Sobre")}</h3>
                <p className="text-body leading-relaxed text-muted-foreground">{t("Texto de exemplo. Os blocos surgem quando chegam na tela.", "Texto de exemplo. Os blocos surgem quando chegam na tela.")}</p>
                <p className="text-body leading-relaxed text-muted-foreground">{t("Segundo parágrafo de exemplo, entrando logo depois do primeiro.", "Segundo parágrafo de exemplo, entrando logo depois do primeiro.")}</p>
              </SurgirAoRolar>
            </div>
            <FundoDeExemplo raiz={caixaExemplo} className="px-6 py-20 sm:px-10 sm:py-24">
              <div id="ex-como" className="max-w-md rounded-lg border border-border bg-card p-6">
                <h3 className="text-h4 font-bold text-foreground">{t("Como funciona", "Como funciona")}</h3>
                <p className="mt-2 text-body leading-relaxed text-muted-foreground">{t("A textura atrás deste card anda mais devagar que a página.", "A textura atrás deste card anda mais devagar que a página.")}</p>
              </div>
            </FundoDeExemplo>
            <div id="ex-etapas" className="px-6 py-12 sm:px-10">
              <SecaoFixa
                topo={72}
                fixo={
                  <div className="space-y-2">
                    <h3 className="text-h4 font-bold text-foreground">{t("Etapas", "Etapas")}</h3>
                    <p className="text-body leading-relaxed text-muted-foreground">{t("Este título fica parado ao lado das etapas no computador.", "Este título fica parado ao lado das etapas no computador.")}</p>
                  </div>
                }
              >
                <ol className="m-0 list-none space-y-4 p-0">
                  {etapas.map(e => (
                    <li key={e.titulo} className="rounded-lg border border-border bg-card p-5">
                      <p className="text-body font-semibold text-foreground">{e.titulo}</p>
                      <p className="mt-1 text-body-sm leading-relaxed text-muted-foreground">{e.texto}</p>
                    </li>
                  ))}
                </ol>
              </SecaoFixa>
            </div>
            <div id="ex-contato" className="relative overflow-hidden bg-graphite-900 px-6 pb-12 pt-20 sm:px-10 sm:pt-28 lg:pt-32">
              <CurvaSecao posicao="topo" cor="var(--card)" />
              <h3 className="text-h4 font-bold text-white">{t("Contato", "Contato")}</h3>
              <p className="mt-2 max-w-xl text-body leading-relaxed text-graphite-100">{t("Seção escura de exemplo, aberta pela curva.", "Seção escura de exemplo, aberta pela curva.")}</p>
            </div>
            <footer ref={rodapeExemplo} className="border-t border-border px-6 py-6 text-body-sm text-muted-foreground sm:px-10">
              {t("Rodapé de exemplo: o botão de voltar ao topo aparece no fim da página.", "Rodapé de exemplo: o botão de voltar ao topo aparece no fim da página.")}
            </footer>
          </div>
        </CaixaDeRolagem>
      </section>

      {/* 2. Hero com a aba Saiba mais */}
      <Bloco
        id="nav-hero-aba"
        titulo={t("Hero com a aba Saiba mais", "Hero com a aba Saiba mais")}
        quando={t("O hero das páginas do site do estúdio Dani Moscatelli (página inicial, Projeto Piloto, Rede de Parceiros), trazido como está: um painel grande e arredondado com uma aba branca recortada no centro da base, com Saiba mais e a seta numa cápsula. A aba tem a cor da seção seguinte, então as duas viram uma peça só. Na abertura da página, o hero ocupa a primeira tela e termina exatamente na dobra: ali aparecem só a aba e a borda arredondada do cartão, nada da seção seguinte. No celular e no tablet, o cartão tem dois estados: tocar em Saiba mais ↓, ou deslizar para cima no hero, faz o cartão subir sozinho num movimento só e grudar 8 px abaixo do cabeçalho, e a aba vira Saiba mais ↑; tocar nela, ou voltar ao começo do conteúdo e puxar para baixo, devolve o hero. No computador, a aba leva à seção seguinte com rolagem suave.", "O hero das páginas do site do estúdio Dani Moscatelli (página inicial, Projeto Piloto, Rede de Parceiros), trazido como está: um painel grande e arredondado com uma aba branca recortada no centro da base, com Saiba mais e a seta numa cápsula. A aba tem a cor da seção seguinte, então as duas viram uma peça só. Na abertura da página, o hero ocupa a primeira tela e termina exatamente na dobra: ali aparecem só a aba e a borda arredondada do cartão, nada da seção seguinte. No celular e no tablet, o cartão tem dois estados: tocar em Saiba mais ↓, ou deslizar para cima no hero, faz o cartão subir sozinho num movimento só e grudar 8 px abaixo do cabeçalho, e a aba vira Saiba mais ↑; tocar nela, ou voltar ao começo do conteúdo e puxar para baixo, devolve o hero. No computador, a aba leva à seção seguinte com rolagem suave.")}
        arquivo="ui/hero-com-aba.tsx"
        nomes={["HeroComAba", "AbaSaibaMais"]}
        variacoes={t("Computador (a partir de 1024 px): painel arredondado com 16 px de respiro em volta e a aba subindo da base. Celular e tablet: de ponta a ponta, com a aba menor e a seção seguinte num cartão de cantos arredondados, em dois estados (na dobra ou grudado abaixo do cabeçalho). Com telaCheia (padrão), o hero ocupa a primeira tela e termina na dobra; no celular e no tablet, a altura é a da tela visível menos o cabeçalho do site. Exceção do site Dani Moscatelli: espiada deixa 96 px da seção seguinte à mostra na dobra; fora dele, não use. A cor da aba (corDaAba) e a do painel (fundo) vêm de tokens; o texto vem de rotulo. Os dois desenhos estão acima, com o hero em grafite 100.", "Computador (a partir de 1024 px): painel arredondado com 16 px de respiro em volta e a aba subindo da base. Celular e tablet: de ponta a ponta, com a aba menor e a seção seguinte num cartão de cantos arredondados, em dois estados (na dobra ou grudado abaixo do cabeçalho). Com telaCheia (padrão), o hero ocupa a primeira tela e termina na dobra; no celular e no tablet, a altura é a da tela visível menos o cabeçalho do site. Exceção do site Dani Moscatelli: espiada deixa 96 px da seção seguinte à mostra na dobra; fora dele, não use. A cor da aba (corDaAba) e a do painel (fundo) vêm de tokens; o texto vem de rotulo. Os dois desenhos estão acima, com o hero em grafite 100.")}
        estados={[
          [t("Hover", "Hover"), t("A cápsula da seta fica cinza claro (--accent), nunca rosa.", "A cápsula da seta fica cinza claro (--accent), nunca rosa.")],
          [t("Foco pelo teclado", "Foco pelo teclado"), t("Contorno interno de 2 px em --primary em volta da aba.", "Contorno interno de 2 px em --primary em volta da aba.")],
          [t("Na dobra (celular e tablet)", "Na dobra (celular e tablet)"), t("O hero ocupa a tela até a dobra; ali ficam só a aba Saiba mais ↓ e a borda arredondada do cartão. aria-expanded=\"false\".", "O hero ocupa a tela até a dobra; ali ficam só a aba Saiba mais ↓ e a borda arredondada do cartão. aria-expanded=\"false\".")],
          [t("Abrindo", "Abrindo"), t("Tocar na aba, deslizar ou rolar para cima no hero, ou apertar seta para baixo, Page Down ou espaço faz o cartão subir sozinho, num movimento só (600 ms, --duration-xslow, --ease-in-out), e grudar com o topo da aba 8 px abaixo do cabeçalho. Não há arraste: durante a passagem, a rolagem da pessoa espera. O foco vai para a seção do cartão.", "Tocar na aba, deslizar ou rolar para cima no hero, ou apertar seta para baixo, Page Down ou espaço faz o cartão subir sozinho, num movimento só (600 ms, --duration-xslow, --ease-in-out), e grudar com o topo da aba 8 px abaixo do cabeçalho. Não há arraste: durante a passagem, a rolagem da pessoa espera. O foco vai para a seção do cartão.")],
          [t("Grudado", "Grudado"), t("A aba mostra Saiba mais ↑ (aria-expanded=\"true\") e o conteúdo do cartão rola por baixo da borda dele; a faixa de 8 px entre o cabeçalho e a aba mostra o fundo do hero. Ao voltar rolando, o conteúdo para no começo.", "A aba mostra Saiba mais ↑ (aria-expanded=\"true\") e o conteúdo do cartão rola por baixo da borda dele; a faixa de 8 px entre o cabeçalho e a aba mostra o fundo do hero. Ao voltar rolando, o conteúdo para no começo.")],
          [t("Fechando", "Fechando"), t("Tocar na aba, ou puxar para baixo (ou apertar seta para cima, Page Up ou Home) no começo do conteúdo, devolve o estado inicial, também num movimento só. O foco volta para a aba.", "Tocar na aba, ou puxar para baixo (ou apertar seta para cima, Page Up ou Home) no começo do conteúdo, devolve o estado inicial, também num movimento só. O foco volta para a aba.")],
          [t("Menos movimento", "Menos movimento"), t("As duas passagens são instantâneas, e a seta vira sem transição.", "As duas passagens são instantâneas, e a seta vira sem transição.")],
          [t("Computador", "Computador"), t("Rolagem suave até a seção seguinte, parando logo abaixo do cabeçalho fixo; o foco vai para ela. A aba sobe da base do painel ao abrir a página (0,7 s, depois de 0,6 s); sem entrada com menos movimento.", "Rolagem suave até a seção seguinte, parando logo abaixo do cabeçalho fixo; o foco vai para ela. A aba sobe da base do painel ao abrir a página (0,7 s, depois de 0,6 s); sem entrada com menos movimento.")],
        ]}
        acessibilidade={t("No celular e no tablet, a aba é um botão com aria-expanded (falso na dobra, verdadeiro com o cartão grudado) e aria-controls apontando para a seção do cartão; ao abrir, o foco vai para essa seção (tabindex -1) e, ao fechar, volta para a aba. As teclas de rolagem (setas, Page Up e Page Down, espaço e Home) fazem as mesmas passagens. No computador, a aba é um link de verdade (href=\"#id\"), que funciona também sem JavaScript. Área de toque de 44 px no celular (8 px invisíveis acima e abaixo da aba de 28 px). A seta é aria-hidden: o texto diz a ação e o aria-expanded diz o estado.", "No celular e no tablet, a aba é um botão com aria-expanded (falso na dobra, verdadeiro com o cartão grudado) e aria-controls apontando para a seção do cartão; ao abrir, o foco vai para essa seção (tabindex -1) e, ao fechar, volta para a aba. As teclas de rolagem (setas, Page Up e Page Down, espaço e Home) fazem as mesmas passagens. No computador, a aba é um link de verdade (href=\"#id\"), que funciona também sem JavaScript. Área de toque de 44 px no celular (8 px invisíveis acima e abaixo da aba de 28 px). A seta é aria-hidden: o texto diz a ação e o aria-expanded diz o estado.")}
        props={[
          [<Mono>alvo</Mono>, t("id da seção seguinte (\"#sobre\"), que recebe o foco ao abrir. Sem ele, o elemento logo depois do hero.", "id da seção seguinte (\"#sobre\"), que recebe o foco ao abrir. Sem ele, o elemento logo depois do hero.")],
          [<Mono>rotulo</Mono>, t("Texto da aba. Padrão: Saiba mais.", "Texto da aba. Padrão: Saiba mais.")],
          [<Mono>corDaAba</Mono>, t("Cor da seção seguinte, por token. Padrão: var(--card) (branco).", "Cor da seção seguinte, por token. Padrão: var(--card) (branco).")],
          [<Mono>fundo</Mono>, t("Cor do painel, por token. Padrão: o cinza do fundo da página.", "Cor do painel, por token. Padrão: o cinza do fundo da página.")],
          [<Mono>telaCheia</Mono>, t("O hero ocupa a primeira tela e termina na dobra (a borda de baixo da tela), só com a aba e a borda do cartão ali, nunca no meio. No celular e no tablet: a altura da tela visível menos o cabeçalho do site; numa caixa com rolagem própria, a altura da caixa. Padrão: sim.", "O hero ocupa a primeira tela e termina na dobra (a borda de baixo da tela), só com a aba e a borda do cartão ali, nunca no meio. No celular e no tablet: a altura da tela visível menos o cabeçalho do site; numa caixa com rolagem própria, a altura da caixa. Padrão: sim.")],
          [<Mono>espiada</Mono>, t("Exceção do site Dani Moscatelli: deixa 96 px da seção seguinte à mostra na dobra (--hero-espiada, data-espiada). Fora desse site, não use. Padrão: não.", "Exceção do site Dani Moscatelli: deixa 96 px da seção seguinte à mostra na dobra (--hero-espiada, data-espiada). Fora desse site, não use. Padrão: não.")],
          [<Mono>sobePorCima</Mono>, t("No celular e no tablet, o hero fica parado atrás e o cartão da seção seguinte sobe por cima dele, em dois estados: na dobra ou grudado 8 px abaixo do cabeçalho (padrão: sim). O que vem depois do hero, no mesmo contêiner, ganha uma camada acima dele e, sem fundo próprio, o branco do card.", "No celular e no tablet, o hero fica parado atrás e o cartão da seção seguinte sobe por cima dele, em dois estados: na dobra ou grudado 8 px abaixo do cabeçalho (padrão: sim). O que vem depois do hero, no mesmo contêiner, ganha uma camada acima dele e, sem fundo próprio, o branco do card.")],
          [<Mono>topo</Mono>, t("Altura do que fica acima do hero na primeira tela (o cabeçalho do site), para a aba cair na dobra. \"auto\" (padrão) mede sozinho; 0 quando o cabeçalho flutua por cima do hero. Em CSS puro: a variável --altura-cabecalho.", "Altura do que fica acima do hero na primeira tela (o cabeçalho do site), para a aba cair na dobra. \"auto\" (padrão) mede sozinho; 0 quando o cabeçalho flutua por cima do hero. Em CSS puro: a variável --altura-cabecalho.")],
          [<Mono>deslocamento</Mono>, t("Altura do cabeçalho fixo. No celular e no tablet, o cartão gruda 8 px abaixo dele (--hero-folga); no computador, a rolagem para logo abaixo dele. \"auto\" (padrão) lê o cabeçalho do site (e, na rolagem do computador, o menu de âncoras fixo).", "Altura do cabeçalho fixo. No celular e no tablet, o cartão gruda 8 px abaixo dele (--hero-folga); no computador, a rolagem para logo abaixo dele. \"auto\" (padrão) lê o cabeçalho do site (e, na rolagem do computador, o menu de âncoras fixo).")],
          [<Mono>tela</Mono>, t("\"celular\" ou \"computador\" força um desenho (demonstrações). Padrão: pela largura da tela, 1024 px.", "\"celular\" ou \"computador\" força um desenho (demonstrações). Padrão: pela largura da tela, 1024 px.")],
          [<Mono>raiz</Mono>, t("Contêiner com rolagem própria (demonstrações).", "Contêiner com rolagem própria (demonstrações).")],
        ]}
        api={`<HeroComAba alvo="#sobre">
  {/* conteúdo do hero: selo, título, texto, ação, foto */}
</HeroComAba>
<section id="sobre">…</section>  {/* seção seguinte, no branco do card */}`}
        html={`<!-- data-tela-cheia: o hero termina na dobra. No celular, o hero tem a tela visível (100svh) menos --altura-cabecalho.
     data-sobe: no celular e no tablet, o hero fica parado e o cartão da seção seguinte sobe por cima, a partir da tampa,
     que gruda com o topo da aba 8 px abaixo do cabeçalho (--altura-cabecalho + --hero-folga). Os dois estados (a
     passagem num movimento só, data-aberto na tampa, aria-expanded na aba e data-colada no hero) vêm do script do
     componente; sem ele, use na tampa um link (<a href="#sobre">) no lugar do botão, e a página rola até a seção.
     data-espiada: só no site Dani Moscatelli (96 px da seção seguinte na dobra). -->
<section class="ds-hero-com-aba" data-tela-cheia data-sobe>
  <div class="ds-hero-com-aba-painel">
    … conteúdo do hero …
    <a class="ds-aba-saiba-mais" href="#sobre">Saiba mais<span class="ds-aba-saiba-mais-seta" aria-hidden="true"><svg …seta para baixo do Lucide…></svg></span></a>
  </div>
</section>
<div class="ds-hero-com-aba-tampa" data-sobe>  <!-- com o cartão grudado, data-aberto: a seta vira para cima -->
  <button class="ds-aba-saiba-mais" type="button" data-alvo-compacto aria-expanded="false" aria-controls="sobre">Saiba mais<span class="ds-aba-saiba-mais-seta" aria-hidden="true">…</span></button>
</div>
<section id="sobre" class="ds-alvo-de-ancora">…</section>`}
        faca={[
          t("Informe a altura do cabeçalho da página (--altura-cabecalho, ou use o CabecalhoDoSite) e deixe-o sempre visível (esconderAoRolar={false}), como no site: o cartão gruda 8 px abaixo dele, nunca por baixo nem por cima.", "Informe a altura do cabeçalho da página (--altura-cabecalho, ou use o CabecalhoDoSite) e deixe-o sempre visível (esconderAoRolar={false}), como no site: o cartão gruda 8 px abaixo dele, nunca por baixo nem por cima."),
          t("Deixe a seção seguinte da mesma cor da aba (branco, por padrão), para as duas virarem uma peça só.", "Deixe a seção seguinte da mesma cor da aba (branco, por padrão), para as duas virarem uma peça só."),
          t("Aponte a aba para a seção que vem de fato a seguir, com um id de verdade.", "Aponte a aba para a seção que vem de fato a seguir, com um id de verdade."),
          t("Mantenha telaCheia (padrão) no hero que abre a página: na dobra ficam só a aba e a borda do cartão, que convidam a abrir.", "Mantenha telaCheia (padrão) no hero que abre a página: na dobra ficam só a aba e a borda do cartão, que convidam a abrir."),
          t("Deixe o conteúdo do hero caber na primeira tela do celular: selo, título, uma frase e uma ação.", "Deixe o conteúdo do hero caber na primeira tela do celular: selo, título, uma frase e uma ação."),
          t("Ponha o hero e as seções seguintes no mesmo contêiner, cada uma com fundo (a cor da aba), com pelo menos uma tela de conteúdo depois do hero: elas formam o cartão que sobe por cima do hero e depois rolam por baixo da borda grudada.", "Ponha o hero e as seções seguintes no mesmo contêiner, cada uma com fundo (a cor da aba), com pelo menos uma tela de conteúdo depois do hero: elas formam o cartão que sobe por cima do hero e depois rolam por baixo da borda grudada."),
        ]}
        naoFaca={[
          t("Não pinte a aba de cinza nem de outra cor que não a da seção seguinte.", "Não pinte a aba de cinza nem de outra cor que não a da seção seguinte."),
          t("Não ponha texto nem botões onde a aba fica (o centro da base do hero).", "Não ponha texto nem botões onde a aba fica (o centro da base do hero)."),
          t("Não desligue telaCheia nem fixe uma altura menor no hero de abertura: a aba vai parar no meio da tela.", "Não desligue telaCheia nem fixe uma altura menor no hero de abertura: a aba vai parar no meio da tela."),
          t("Não grude outro elemento entre o cabeçalho e o cartão, nem deixe o cartão acompanhar o dedo ou parar no meio: ele só tem dois estados, na dobra ou grudado abaixo do cabeçalho.", "Não grude outro elemento entre o cabeçalho e o cartão, nem deixe o cartão acompanhar o dedo ou parar no meio: ele só tem dois estados, na dobra ou grudado abaixo do cabeçalho."),
          t("Não mostre o conteúdo da seção seguinte na dobra: a espiada (espiada) é só do site Dani Moscatelli.", "Não mostre o conteúdo da seção seguinte na dobra: a espiada (espiada) é só do site Dani Moscatelli."),
          t("Não ponha botões flutuantes nem elementos fixos logo depois do hero, no mesmo contêiner: deixe-os fora dele.", "Não ponha botões flutuantes nem elementos fixos logo depois do hero, no mesmo contêiner: deixe-os fora dele."),
        ]}
      >
        <div className="space-y-6">
          <div className="hidden space-y-2 md:block">
            <p className="text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Computador (a partir de 1024 px)", "Computador (a partir de 1024 px)")}</p>
            <CaixaDeRolagem refCaixa={caixaHeroPc} rotulo={t("Hero no computador", "Hero no computador")} altura="h-144">
              <HeroComAba raiz={caixaHeroPc} className={FUNDO_DO_HERO} tela="computador" telaCheia={false} rotulo={t("Saiba mais", "Saiba mais")} alvo="#hero-pc-proxima" classNamePainel="px-10 pt-12">
                <ConteudoDoHero titulo={t("Título do hero de exemplo", "Título do hero de exemplo")} />
              </HeroComAba>
              <div id="hero-pc-proxima" className="px-10 py-10">
                <h3 className="text-h4 font-bold text-foreground">{t("Seção seguinte", "Seção seguinte")}</h3>
                <p className="mt-2 text-body text-muted-foreground">{t("Branca, como a aba: as duas viram uma peça só.", "Branca, como a aba: as duas viram uma peça só.")}</p>
              </div>
              <Recheio linhas={4} />
            </CaixaDeRolagem>
          </div>
          <div className="space-y-2">
            <p className="text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Celular e tablet", "Celular e tablet")}</p>
            <p className="m-0 max-w-3xl text-body-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">{t("Na dobra, só a aba e a borda do cartão. Toque em Saiba mais (ou deslize para cima no hero): o cartão sobe sozinho e gruda 8 px abaixo do cabeçalho; role o conteúdo dentro do quadro. Toque em Saiba mais de novo, ou volte ao começo do conteúdo e puxe para baixo, para voltar.", "Na dobra, só a aba e a borda do cartão. Toque em Saiba mais (ou deslize para cima no hero): o cartão sobe sozinho e gruda 8 px abaixo do cabeçalho; role o conteúdo dentro do quadro. Toque em Saiba mais de novo, ou volte ao começo do conteúdo e puxe para baixo, para voltar.")}</p>
            <div className="mx-auto w-full max-w-[24.375rem]">
              <CaixaDeRolagem refCaixa={caixaHeroCel} rotulo={t("Hero no celular", "Hero no celular")} altura="h-140">
                <CabecalhoDoSite
                  raiz={caixaHeroCel}
                  tela="celular"
                  esconderAoRolar={false}
                  transparenteNoTopo={false}
                  itens={[{ id: "inicio", rotulo: t("Início", "Início"), href: "#hero-cel-proxima" }, { id: "sobre", rotulo: t("Sobre", "Sobre"), href: "#hero-cel-proxima" }]}
                  atual="inicio"
                  inicioHref="#hero-cel-proxima"
                  acao={{ rotulo: t("Contato", "Contato"), href: "#hero-cel-proxima" }}
                />
                <HeroComAba raiz={caixaHeroCel} className={FUNDO_DO_HERO} tela="celular" rotulo={t("Saiba mais", "Saiba mais")} alvo="#hero-cel-proxima" classNamePainel="flex flex-col justify-center px-6 pt-8">
                  <ConteudoDoHero celular titulo={t("Título do hero de exemplo", "Título do hero de exemplo")} />
                </HeroComAba>
                <div id="hero-cel-proxima" className="px-6 py-8">
                  <h3 className="text-h4 font-bold text-foreground">{t("Seção seguinte", "Seção seguinte")}</h3>
                  <p className="mt-2 text-body text-muted-foreground">{t("O cartão começa com os cantos arredondados, com a aba no centro.", "O cartão começa com os cantos arredondados, com a aba no centro.")}</p>
                </div>
                <Recheio linhas={9} />
              </CaixaDeRolagem>
            </div>
          </div>
          <DataTable
            head={[t("Medida", "Medida"), t("Computador", "Computador"), t("Celular e tablet", "Celular e tablet")]}
            rows={[
              [t("Rolagem", "Rolagem"), t("O hero rola com a página", "O hero rola com a página"), t("Dois estados: o hero parado com a aba na dobra, ou o cartão grudado 8 px abaixo do cabeçalho, com os cantos de 28 px e o conteúdo rolando por baixo; nada no meio", "Dois estados: o hero parado com a aba na dobra, ou o cartão grudado 8 px abaixo do cabeçalho, com os cantos de 28 px e o conteúdo rolando por baixo; nada no meio")],
              [t("Altura (telaCheia)", "Altura (telaCheia)"), t("A primeira tela menos os 16 px de respiro", "A primeira tela menos os 16 px de respiro"), t("A tela visível menos o cabeçalho do site: só a aba e a borda do cartão na dobra (com espiada, só no site Dani Moscatelli: menos 96 px)", "A tela visível menos o cabeçalho do site: só a aba e a borda do cartão na dobra (com espiada, só no site Dani Moscatelli: menos 96 px)")],
              [t("Folga abaixo do cabeçalho", "Folga abaixo do cabeçalho"), "—", t("8 px (--hero-folga, --space-2) entre o cabeçalho e o topo da aba, na cor do hero", "8 px (--hero-folga, --space-2) entre o cabeçalho e o topo da aba, na cor do hero")],
              [t("Cor do hero (fundo)", "Cor do hero (fundo)"), t("Por token; padrão: o cinza da página. Nestas demonstrações: grafite 100", "Por token; padrão: o cinza da página. Nestas demonstrações: grafite 100"), t("O mesmo", "O mesmo")],
              [t("Painel", "Painel"), t("16 px de respiro em volta, cantos de 32 px", "16 px de respiro em volta, cantos de 32 px"), t("De ponta a ponta; seção seguinte com cantos de 28 px", "De ponta a ponta; seção seguinte com cantos de 28 px")],
              [t("Aba", "Aba"), t("320 × 56 px, cantos de cima de 40 px, 12 px de respiro", "320 × 56 px, cantos de cima de 40 px, 12 px de respiro"), t("132 × 28 px, cantos de cima de 20 px; área de toque de 44 px", "132 × 28 px, cantos de cima de 20 px; área de toque de 44 px")],
              [t("Texto", "Texto"), t("16 px seminegrito, a 16 px da cápsula", "16 px seminegrito, a 16 px da cápsula"), t("12 px seminegrito, a 8 px da cápsula", "12 px seminegrito, a 8 px da cápsula")],
              [t("Cápsula da seta", "Cápsula da seta"), t("20 × 32 px, borda grafite 100, seta de 14 px em --primary", "20 × 32 px, borda grafite 100, seta de 14 px em --primary"), t("14 × 20 px, seta de 10 px", "14 × 20 px, seta de 10 px")],
              [t("Saiba mais", "Saiba mais"), t("Link: rolagem suave até a seção seguinte, logo abaixo do cabeçalho", "Link: rolagem suave até a seção seguinte, logo abaixo do cabeçalho"), t("Botão que abre e fecha o cartão num movimento só (600 ms, --duration-xslow, --ease-in-out); seta para baixo na dobra e para cima com o cartão grudado; instantâneo com menos movimento", "Botão que abre e fecha o cartão num movimento só (600 ms, --duration-xslow, --ease-in-out); seta para baixo na dobra e para cima com o cartão grudado; instantâneo com menos movimento")],
              [t("Movimento", "Movimento"), t("A aba sobe da base do painel (0,7 s, curva snappy, depois de 0,6 s); hover: cápsula no cinza claro", "A aba sobe da base do painel (0,7 s, curva snappy, depois de 0,6 s); hover: cápsula no cinza claro"), t("Sem entrada; a seta vira em 250 ms (--duration-normal); o mesmo hover e o mesmo foco", "Sem entrada; a seta vira em 250 ms (--duration-normal); o mesmo hover e o mesmo foco")],
            ]}
          />
        </div>
      </Bloco>

      {/* 3. Curva entre seções */}
      <Bloco
        id="nav-curva"
        titulo={t("Curva entre seções", "Curva entre seções")}
        quando={t("Uma borda curva e suave entre uma seção clara e uma escura. Topo: pintada com a cor da seção de cima, que \"desce\" sobre esta. Base: pintada com a cor da seção de baixo, que \"sobe\". 48 px no celular, 80 px a partir de 640 px e 96 px a partir de 1024 px.", "Uma borda curva e suave entre uma seção clara e uma escura. Topo: pintada com a cor da seção de cima, que \"desce\" sobre esta. Base: pintada com a cor da seção de baixo, que \"sobe\". 48 px no celular, 80 px a partir de 640 px e 96 px a partir de 1024 px.")}
        arquivo="ui/curva-secao.tsx"
        nomes={["CurvaSecao"]}
        variacoes={t("Topo (posicao=\"topo\", padrão): pintada com a cor da seção de cima, que desce sobre esta. Base (\"base\"): pintada com a cor da seção de baixo, que sobe. Altura: 48 px no celular, 80 px a partir de 640 px e 96 px a partir de 1024 px. A cor vem de um token (cor), então acompanha os temas claro e escuro.", "Topo (posicao=\"topo\", padrão): pintada com a cor da seção de cima, que desce sobre esta. Base (\"base\"): pintada com a cor da seção de baixo, que sobe. Altura: 48 px no celular, 80 px a partir de 640 px e 96 px a partir de 1024 px. A cor vem de um token (cor), então acompanha os temas claro e escuro.")}
        estados={[
          [t("Interação", "Interação"), t("Nenhuma: é um desenho, sem hover, foco nem clique.", "Nenhuma: é um desenho, sem hover, foco nem clique.")],
          [t("Movimento", "Movimento"), t("Nenhum: a curva nunca se mexe.", "Nenhum: a curva nunca se mexe.")],
        ]}
        acessibilidade={t("Decorativa: o svg é aria-hidden e focusable=\"false\", sem texto. O conteúdo da seção mantém o próprio contraste com a cor da seção.", "Decorativa: o svg é aria-hidden e focusable=\"false\", sem texto. O conteúdo da seção mantém o próprio contraste com a cor da seção.")}
        props={[
          [<Mono>posicao</Mono>, t("\"topo\" (padrão) ou \"base\".", "\"topo\" (padrão) ou \"base\".")],
          [<Mono>cor</Mono>, t("Cor da seção vizinha, por token. Padrão: var(--background).", "Cor da seção vizinha, por token. Padrão: var(--background).")],
        ]}
        api={`<section className="relative overflow-hidden bg-graphite-900 pt-20 pb-20 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32">
  <CurvaSecao posicao="topo" cor="var(--card)" />
  …
  <CurvaSecao posicao="base" cor="var(--card)" />
</section>`}
        html={`<section style="position:relative; overflow:hidden">
  <svg class="ds-curva-secao" data-posicao="topo" viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path fill="var(--card)" d="M0 0H1440V24C1080 96 360 96 0 24Z"/>
  </svg>
  …
  <svg class="ds-curva-secao" data-posicao="base" viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path fill="var(--card)" d="M0 96H1440V72C1080 0 360 0 0 72Z"/>
  </svg>
</section>`}
        faca={[t("Deixe respiro extra no topo e na base da seção, da mesma altura da curva.", "Deixe respiro extra no topo e na base da seção, da mesma altura da curva.")]}
        naoFaca={[t("Não use a curva entre duas seções da mesma cor: ela some.", "Não use a curva entre duas seções da mesma cor: ela some.")]}
      >
        <div className="overflow-hidden rounded-xl border border-border">
          <div className="bg-card px-6 py-8 sm:px-10">
            <p className="text-body font-semibold text-foreground">{t("Seção clara", "Seção clara")}</p>
          </div>
          <div className="relative overflow-hidden bg-graphite-900 px-6 pb-20 pt-20 sm:px-10 sm:pb-28 sm:pt-28 lg:pb-32 lg:pt-32">
            <CurvaSecao posicao="topo" cor="var(--card)" />
            <p className="text-body font-semibold text-white">{t("Seção escura entre duas curvas", "Seção escura entre duas curvas")}</p>
            <CurvaSecao posicao="base" cor="var(--card)" />
          </div>
          <div className="bg-card px-6 py-8 sm:px-10">
            <p className="text-body font-semibold text-foreground">{t("Seção clara", "Seção clara")}</p>
          </div>
        </div>
      </Bloco>

      {/* 4. Parallax */}
      <Bloco
        id="nav-parallax"
        titulo="Parallax"
        quando={t("Uma camada de fundo que anda mais devagar que o conteúdo, dando profundidade a uma faixa de foto ou a uma seção de destaque. Só o fundo se move, nunca o texto nem os botões, e pouco. Só transform (nada muda de lugar no layout); parado com menos movimento e, por padrão, nas telas de toque. Role a caixa.", "Uma camada de fundo que anda mais devagar que o conteúdo, dando profundidade a uma faixa de foto ou a uma seção de destaque. Só o fundo se move, nunca o texto nem os botões, e pouco. Só transform (nada muda de lugar no layout); parado com menos movimento e, por padrão, nas telas de toque. Role a caixa.")}
        arquivo="ui/parallax.tsx"
        nomes={["Parallax"]}
        variacoes={t("Fundo: uma foto (imagem, enquadrada com posicaoImagem) ou qualquer camada (fundo: uma textura, luzes). Velocidade de 0 a 0,5 (velocidade, padrão 0,2). Nas telas de toque, fica parado por padrão (desligarNoToque).", "Fundo: uma foto (imagem, enquadrada com posicaoImagem) ou qualquer camada (fundo: uma textura, luzes). Velocidade de 0 a 0,5 (velocidade, padrão 0,2). Nas telas de toque, fica parado por padrão (desligarNoToque).")}
        estados={[
          [t("Rolando", "Rolando"), t("A camada de fundo se atrasa em relação à rolagem (só transform; nada muda de lugar no layout).", "A camada de fundo se atrasa em relação à rolagem (só transform; nada muda de lugar no layout).")],
          [t("Menos movimento", "Menos movimento"), t("Parado: a camada não se move.", "Parado: a camada não se move.")],
          [t("Tela de toque", "Tela de toque"), t("Parado por padrão (desligarNoToque).", "Parado por padrão (desligarNoToque).")],
          [t("Página em HTML puro", "Página em HTML puro"), t("Anda sem JavaScript nos navegadores com animação ligada à rolagem; nos outros, a foto fica parada.", "Anda sem JavaScript nos navegadores com animação ligada à rolagem; nos outros, a foto fica parada.")],
        ]}
        acessibilidade={t("A camada de fundo é decorativa (aria-hidden; a foto não tem texto alternativo). Só o fundo se move, nunca texto nem botões, e para com menos movimento. O texto vai numa superfície com contraste (um card), nunca direto sobre a foto.", "A camada de fundo é decorativa (aria-hidden; a foto não tem texto alternativo). Só o fundo se move, nunca texto nem botões, e para com menos movimento. O texto vai numa superfície com contraste (um card), nunca direto sobre a foto.")}
        props={[
          [<Mono>imagem</Mono>, t("Foto do fundo (decorativa, sem texto alternativo). Ou fundo: qualquer camada (textura, luzes).", "Foto do fundo (decorativa, sem texto alternativo). Ou fundo: qualquer camada (textura, luzes).")],
          [<Mono>velocidade</Mono>, t("De 0 a 0,5 (padrão 0,2): quanto a camada se atrasa em relação à rolagem.", "De 0 a 0,5 (padrão 0,2): quanto a camada se atrasa em relação à rolagem.")],
          [<Mono>desligarNoToque</Mono>, t("Parado nas telas de toque (padrão: sim).", "Parado nas telas de toque (padrão: sim).")],
          [<Mono>posicaoImagem</Mono>, t("Enquadramento da foto (object-position).", "Enquadramento da foto (object-position).")],
          [<Mono>raiz</Mono>, t("Contêiner com rolagem própria (demonstrações).", "Contêiner com rolagem própria (demonstrações).")],
        ]}
        api={`<Parallax imagem="/fotos/faixa.webp" velocidade={0.2} className="py-24">
  <div className="…">conteúdo por cima</div>
</Parallax>`}
        html={`<div class="ds-parallax" data-toque="parado" style="--parallax-velocidade: .2">
  <div class="ds-parallax-camada" aria-hidden="true"><img src="/fotos/faixa.webp" alt=""></div>
  … conteúdo por cima …
</div>
<!-- Sem JavaScript nos navegadores com animação ligada à rolagem; nos outros, a foto fica parada. -->`}
        faca={[
          t("Use em uma ou duas faixas por página, com foto ou textura atrás.", "Use em uma ou duas faixas por página, com foto ou textura atrás."),
          t("Ponha o texto num card ou numa superfície com contraste, nunca direto sobre a foto.", "Ponha o texto num card ou numa superfície com contraste, nunca direto sobre a foto."),
        ]}
        naoFaca={[
          t("Não mova texto, botões nem a página inteira.", "Não mova texto, botões nem a página inteira."),
          t("Não aumente a velocidade para ficar \"mais visível\": causa desconforto.", "Não aumente a velocidade para ficar \"mais visível\": causa desconforto."),
        ]}
      >
        <CaixaDeRolagem refCaixa={caixaParallax} rotulo={t("Parallax (rola por dentro)", "Parallax (rola por dentro)")} altura="h-120">
          <Recheio linhas={4} />
          <FundoDeExemplo raiz={caixaParallax} velocidade={0.3} className="px-6 py-24 sm:px-10">
            <div className="max-w-sm rounded-lg border border-border bg-card p-6">
              <p className="text-body font-semibold text-foreground">{t("Conteúdo por cima", "Conteúdo por cima")}</p>
              <p className="mt-1 text-body-sm text-muted-foreground">{t("A textura atrás anda mais devagar que este card.", "A textura atrás anda mais devagar que este card.")}</p>
            </div>
          </FundoDeExemplo>
          <Recheio linhas={5} />
        </CaixaDeRolagem>
      </Bloco>

      {/* 5. Menu de âncoras: fica em Cabeçalhos e menus › Site (landing pages). */}
      <VejaEm
        secao="cabecalhos-e-menus"
        ancora="nav-menu-ancoras"
        titulo={"Menu de âncoras"}
        texto={"O menu das seções de uma página longa fica em Componentes › Cabeçalhos e menus, na parte Site (landing pages)."}
        rotuloBotao={"Ver Cabeçalhos e menus"}
      />

      {/* 6. Progresso de leitura */}
      <Bloco
        id="nav-progresso"
        titulo={t("Progresso de leitura", "Progresso de leitura")}
        quando={t("Uma barra fina (4 px) no topo, na cor da marca, que enche conforme a página ou um texto longo rola. É só um sinal visual, fora da leitura de tela. Sem transição: acompanha a rolagem quadro a quadro, então nunca anima sozinha.", "Uma barra fina (4 px) no topo, na cor da marca, que enche conforme a página ou um texto longo rola. É só um sinal visual, fora da leitura de tela. Sem transição: acompanha a rolagem quadro a quadro, então nunca anima sozinha.")}
        arquivo="ui/progresso-de-leitura.tsx"
        nomes={["ProgressoDeLeitura"]}
        variacoes={t("Acompanha a página toda (padrão) ou um elemento (alvo: um artigo). Posição: fixa no topo da tela (padrão), grudada (grudado) ou absoluta (absoluto); topo põe a barra abaixo de um cabeçalho fixo.", "Acompanha a página toda (padrão) ou um elemento (alvo: um artigo). Posição: fixa no topo da tela (padrão), grudada (grudado) ou absoluta (absoluto); topo põe a barra abaixo de um cabeçalho fixo.")}
        estados={[
          [t("Início", "Início"), t("Vazia.", "Vazia.")],
          [t("Rolando", "Rolando"), t("Enche de 0 a 100% quadro a quadro, sem transição.", "Enche de 0 a 100% quadro a quadro, sem transição.")],
          [t("Fim", "Fim"), t("Cheia.", "Cheia.")],
          [t("Página em HTML puro", "Página em HTML puro"), t("Enche sem JavaScript nos navegadores com animação ligada à rolagem (página toda); nos outros, não há barra.", "Enche sem JavaScript nos navegadores com animação ligada à rolagem (página toda); nos outros, não há barra.")],
        ]}
        acessibilidade={t("Só um sinal visual: aria-hidden, fora da leitura de tela, sem texto. Nunca anima sozinha (acompanha a rolagem), então \"menos movimento\" não muda nada.", "Só um sinal visual: aria-hidden, fora da leitura de tela, sem texto. Nunca anima sozinha (acompanha a rolagem), então \"menos movimento\" não muda nada.")}
        props={[
          [<Mono>alvo</Mono>, t("ref do elemento a acompanhar (o artigo). Sem ela, a página toda.", "ref do elemento a acompanhar (o artigo). Sem ela, a página toda.")],
          [<Mono>posicao</Mono>, t("\"fixo\" (padrão, topo da tela), \"grudado\" (sticky) ou \"absoluto\".", "\"fixo\" (padrão, topo da tela), \"grudado\" (sticky) ou \"absoluto\".")],
          [<Mono>topo</Mono>, t("Distância do topo (abaixo de um cabeçalho fixo), em px ou CSS.", "Distância do topo (abaixo de um cabeçalho fixo), em px ou CSS.")],
          [<Mono>raiz</Mono>, t("Contêiner com rolagem própria (demonstrações).", "Contêiner com rolagem própria (demonstrações).")],
        ]}
        api={`<ProgressoDeLeitura />              {/* a página toda */}
<ProgressoDeLeitura alvo={artigoRef} />  {/* só o artigo */}`}
        html={`<div class="ds-progresso-de-leitura" aria-hidden="true"><div class="ds-progresso-de-leitura-barra"></div></div>
<!-- Sem JavaScript nos navegadores com animation-timeline (a página toda). -->`}
        faca={[t("Use em páginas longas de leitura: artigos, termos, estudos de caso.", "Use em páginas longas de leitura: artigos, termos, estudos de caso.")]}
        naoFaca={[t("Não use como barra de carregamento nem para mostrar etapas de um formulário.", "Não use como barra de carregamento nem para mostrar etapas de um formulário.")]}
      >
        <CaixaDeRolagem refCaixa={caixaProgresso} rotulo={t("Progresso de leitura (rola por dentro)", "Progresso de leitura (rola por dentro)")} altura="h-120">
          <ProgressoDeLeitura raiz={caixaProgresso} alvo={artigo} posicao="grudado" className="-mb-1" />
          <article ref={artigo} className="mx-auto max-w-2xl space-y-4 px-6 py-10 sm:px-10">
            <h3 className="text-h4 font-bold text-foreground">{t("Artigo de exemplo", "Artigo de exemplo")}</h3>
            {[1, 2, 3, 4, 5, 6, 7].map(n => (
              <p key={n} className="text-body leading-relaxed text-muted-foreground">
                {t(`Parágrafo de exemplo ${n}. A barra no topo enche conforme este texto rola, do começo dele até o fim dele.`, `Parágrafo de exemplo ${n}. A barra no topo enche conforme este texto rola, do começo dele até o fim dele.`)}
              </p>
            ))}
          </article>
        </CaixaDeRolagem>
      </Bloco>

      {/* 7. Seção fixa */}
      <Bloco
        id="nav-secao-fixa"
        titulo={t("Seção fixa", "Seção fixa")}
        quando={t("Duas colunas para conteúdo longo (etapas de um método, perguntas, uma história em partes): no computador, o título ou a imagem fica parado ao lado da coluna de texto enquanto ela rola; quando a seção acaba, os dois saem juntos. No celular e no tablet, tudo empilha normalmente. Só CSS (position: sticky).", "Duas colunas para conteúdo longo (etapas de um método, perguntas, uma história em partes): no computador, o título ou a imagem fica parado ao lado da coluna de texto enquanto ela rola; quando a seção acaba, os dois saem juntos. No celular e no tablet, tudo empilha normalmente. Só CSS (position: sticky).")}
        arquivo="ui/secao-fixa.tsx"
        nomes={["SecaoFixa"]}
        variacoes={t("A coluna parada à esquerda (padrão) ou à direita (lado=\"direita\"); colunas de 5/12 e 7/12, a 64 px uma da outra; topo define onde ela para (padrão: abaixo do cabeçalho do site).", "A coluna parada à esquerda (padrão) ou à direita (lado=\"direita\"); colunas de 5/12 e 7/12, a 64 px uma da outra; topo define onde ela para (padrão: abaixo do cabeçalho do site).")}
        estados={[
          [t("Computador (a partir de 1024 px)", "Computador (a partir de 1024 px)"), t("A coluna parada fica parada enquanto a de texto rola; quando a seção acaba, as duas saem juntas.", "A coluna parada fica parada enquanto a de texto rola; quando a seção acaba, as duas saem juntas.")],
          [t("Celular e tablet", "Celular e tablet"), t("Tudo empilha, na ordem de leitura.", "Tudo empilha, na ordem de leitura.")],
        ]}
        acessibilidade={t("Só CSS (position: sticky): nada se move por script e não há animação. No celular, empilha na ordem de leitura da página.", "Só CSS (position: sticky): nada se move por script e não há animação. No celular, empilha na ordem de leitura da página.")}
        props={[
          [<Mono>fixo</Mono>, t("O que fica parado: o título com a introdução, ou uma imagem.", "O que fica parado: o título com a introdução, ou uma imagem.")],
          [<Mono>children</Mono>, t("A coluna que rola.", "A coluna que rola.")],
          [<Mono>lado</Mono>, t("\"esquerda\" (padrão) ou \"direita\". Colunas de 5/12 e 7/12, a 64 px uma da outra.", "\"esquerda\" (padrão) ou \"direita\". Colunas de 5/12 e 7/12, a 64 px uma da outra.")],
          [<Mono>topo</Mono>, t("Onde a coluna para. Padrão: abaixo do cabeçalho do site, com o espaço padrão (--espaco-abaixo-do-cabecalho).", "Onde a coluna para. Padrão: abaixo do cabeçalho do site, com o espaço padrão (--espaco-abaixo-do-cabecalho).")],
        ]}
        api={`<SecaoFixa fixo={<><h2>Como funciona</h2><p>…</p></>}>
  <ol>…etapas…</ol>
</SecaoFixa>`}
        html={`<section class="ds-secao-fixa">
  <div class="ds-secao-fixa-lado">… título ou imagem …</div>
  <div class="ds-secao-fixa-conteudo">… texto que rola …</div>
</section>`}
        faca={[t("Use quando a coluna de texto é bem mais longa que a parada.", "Use quando a coluna de texto é bem mais longa que a parada.")]}
        naoFaca={[t("Não deixe a coluna parada mais alta que a tela: o fim dela nunca apareceria.", "Não deixe a coluna parada mais alta que a tela: o fim dela nunca apareceria.")]}
      >
        <CaixaDeRolagem refCaixa={caixaFixa} rotulo={t("Seção fixa (rola por dentro)", "Seção fixa (rola por dentro)")} altura="h-120">
          <div className="px-6 py-10 sm:px-10">
            <SecaoFixa
              topo={24}
              fixo={
                <div className="space-y-2">
                  <h3 className="text-h4 font-bold text-foreground">{t("Como funciona", "Como funciona")}</h3>
                  <p className="text-body leading-relaxed text-muted-foreground">{t("Introdução de exemplo que fica parada enquanto as etapas rolam.", "Introdução de exemplo que fica parada enquanto as etapas rolam.")}</p>
                </div>
              }
            >
              <ol className="m-0 list-none space-y-4 p-0">
                {etapas.concat(etapas.map(e => ({ ...e, titulo: e.titulo + " " + t("(continuação)", "(continuação)") }))).map((e, i) => (
                  <li key={i} className="rounded-lg border border-border bg-card p-5">
                    <p className="text-body font-semibold text-foreground">{e.titulo}</p>
                    <p className="mt-1 text-body-sm leading-relaxed text-muted-foreground">{e.texto}</p>
                  </li>
                ))}
              </ol>
            </SecaoFixa>
          </div>
          <Recheio linhas={3} />
        </CaixaDeRolagem>
      </Bloco>

      {/* 8. Surgir ao rolar e voltar ao topo (já existiam) */}
      <Bloco
        id="nav-surgir"
        titulo={t("Surgir ao rolar e voltar ao topo", "Surgir ao rolar e voltar ao topo")}
        quando={t("Já existiam no DS e fazem parte da mesma navegação: os blocos surgem quando chegam na tela (nada escondido e nada animado com menos movimento), e o botão de voltar ao topo aparece no fim da página e devolve o foco ao começo.", "Já existiam no DS e fazem parte da mesma navegação: os blocos surgem quando chegam na tela (nada escondido e nada animado com menos movimento), e o botão de voltar ao topo aparece no fim da página e devolve o foco ao começo.")}
        arquivo="ui/surgir-ao-rolar.tsx · ui/voltar-ao-topo.tsx"
        nomes={["SurgirAoRolar", "TituloQueSurge", "VoltarAoTopo"]}
        variacoes={t("Entrada: subir (padrão: sobe 24 px e aparece, 0,7 s) ou desfoque (sobe saindo de um desfoque de 6 px, 0,9 s); escalonar (os filhos entram um depois do outro); repetir (de novo a cada descida); TituloQueSurge (um título palavra por palavra). Voltar ao topo: fixo no canto inferior direito; quando a página tem a barra fixa do celular, sobe sozinho para ficar logo acima dela.", "Entrada: subir (padrão: sobe 24 px e aparece, 0,7 s) ou desfoque (sobe saindo de um desfoque de 6 px, 0,9 s); escalonar (os filhos entram um depois do outro); repetir (de novo a cada descida); TituloQueSurge (um título palavra por palavra). Voltar ao topo: fixo no canto inferior direito; quando a página tem a barra fixa do celular, sobe sozinho para ficar logo acima dela.")}
        estados={[
          [t("Bloco antes da tela", "Bloco antes da tela"), t("Escondido (mais abaixo e transparente); com menos movimento, sempre visível.", "Escondido (mais abaixo e transparente); com menos movimento, sempre visível.")],
          [t("Bloco chegando na tela", "Bloco chegando na tela"), t("Entra; com repetir, volta a se esconder quando fica de novo abaixo da tela.", "Entra; com repetir, volta a se esconder quando fica de novo abaixo da tela.")],
          [t("Botão escondido", "Botão escondido"), t("Até a pessoa chegar perto do fim da página (limiar, padrão 160 px): fora da ordem do Tab (aria-hidden, tabIndex -1).", "Até a pessoa chegar perto do fim da página (limiar, padrão 160 px): fora da ordem do Tab (aria-hidden, tabIndex -1).")],
          [t("Botão visível, hover e foco", "Botão visível, hover e foco"), t("Aparece; hover cinza claro (--accent); anel de foco.", "Aparece; hover cinza claro (--accent); anel de foco.")],
          [t("Botão pressionado", "Botão pressionado"), t("Volta ao topo (instantâneo com menos movimento); o foco vai para focoEm (por padrão, o <main>).", "Volta ao topo (instantâneo com menos movimento); o foco vai para focoEm (por padrão, o <main>).")],
        ]}
        acessibilidade={t("Com menos movimento, nada fica escondido e nada anima. O TituloQueSurge deixa o texto inteiro para os leitores de tela (as palavras animadas ficam ocultas para eles). O botão de voltar ao topo tem 48 px, tem nome (rotulo, padrão \"Voltar ao topo\") e sai da ordem do Tab enquanto está escondido; depois de subir, o foco vai para o começo da página.", "Com menos movimento, nada fica escondido e nada anima. O TituloQueSurge deixa o texto inteiro para os leitores de tela (as palavras animadas ficam ocultas para eles). O botão de voltar ao topo tem 48 px, tem nome (rotulo, padrão \"Voltar ao topo\") e sai da ordem do Tab enquanto está escondido; depois de subir, o foco vai para o começo da página.")}
        api={`<SurgirAoRolar escalonar>…blocos…</SurgirAoRolar>
<VoltarAoTopo />  {/* aparece quando a pessoa chega ao fim da página */}`}
        faca={[t("Use a entrada nas aberturas de seção e nos grupos de cards.", "Use a entrada nas aberturas de seção e nos grupos de cards.")]}
        naoFaca={[t("Não anime cada parágrafo de um texto longo.", "Não anime cada parágrafo de um texto longo.")]}
      >
        <CaixaDeRolagem
          refCaixa={caixaSurgir}
          rotulo={t("Surgir ao rolar (rola por dentro)", "Surgir ao rolar (rola por dentro)")}
          altura="h-120"
          depois={<SubirDaDemo raiz={caixaSurgir} rodape={rodapeSurgir} focoEm="#ex-topo-surgir" />}
        >
          <div id="ex-topo-surgir" className="px-6 py-10 sm:px-10">
            <p className="text-body text-muted-foreground">{t("Role para baixo: os cards surgem um depois do outro, de novo a cada descida.", "Role para baixo: os cards surgem um depois do outro, de novo a cada descida.")}</p>
            <div className="h-80" aria-hidden />
            <SurgirAoRolar raiz={caixaSurgir} escalonar repetir className="grid gap-4 sm:grid-cols-3">
              {[1, 2, 3].map(n => (
                <div key={n} className="rounded-lg border border-border bg-card p-5">
                  <p className="text-body font-semibold text-foreground">{t(`Card ${n}`, `Card ${n}`)}</p>
                  <p className="mt-1 text-body-sm text-muted-foreground">{t("Texto de exemplo.", "Texto de exemplo.")}</p>
                </div>
              ))}
            </SurgirAoRolar>
            <div className="h-80" aria-hidden />
          </div>
          <footer ref={rodapeSurgir} className="border-t border-border px-6 py-6 text-body-sm text-muted-foreground sm:px-10">
            {t("Rodapé de exemplo: o botão de voltar ao topo aparece no fim da página.", "Rodapé de exemplo: o botão de voltar ao topo aparece no fim da página.")}
          </footer>
        </CaixaDeRolagem>
      </Bloco>

      {/* 9. Classes de CSS puro */}
      <section id="nav-classes" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title={t("Classes de CSS puro (páginas em HTML)", "Classes de CSS puro (páginas em HTML)")}
          description={t("Para as páginas do site ainda escritas em HTML. As classes ficam no theme.css, num bloco próprio (@ds-css-puro:navegacao-landing); os componentes React usam as mesmas, então uma mudança no DS chega aos dois. data-tela=\"celular\" ou \"computador\" força um desenho; sem ele, vale a largura da tela (1024 px).", "Para as páginas do site ainda escritas em HTML. As classes ficam no theme.css, num bloco próprio (@ds-css-puro:navegacao-landing); os componentes React usam as mesmas, então uma mudança no DS chega aos dois. data-tela=\"celular\" ou \"computador\" força um desenho; sem ele, vale a largura da tela (1024 px).")}
        />
        <DataTable
          head={[t("Classe", "Classe"), t("Peça", "Peça"), t("Variáveis e atributos", "Variáveis e atributos")]}
          rows={[
            [<Mono>.ds-hero-com-aba</Mono>, "HeroComAba", <span><Mono>--hero-aba-cor</Mono> <Mono>--hero-fundo</Mono> <Mono>data-tela-cheia</Mono> <Mono>data-sobe</Mono> <Mono>data-espiada</Mono> <Mono>.ds-hero-com-aba-tampa</Mono> <Mono>data-aberto</Mono> <Mono>--altura-cabecalho</Mono> <Mono>--hero-folga</Mono></span>],
            [<Mono>.ds-hero-com-aba-painel</Mono>, t("o painel arredondado", "o painel arredondado"), "—"],
            [<Mono>.ds-aba-saiba-mais</Mono>, "AbaSaibaMais", <Mono>.ds-aba-saiba-mais-seta</Mono>],
            [<Mono>.ds-curva-secao</Mono>, "CurvaSecao", <Mono>data-posicao="topo|base"</Mono>],
            [<Mono>.ds-parallax</Mono>, "Parallax", <span><Mono>--parallax-velocidade</Mono> <Mono>data-toque="parado"</Mono> <Mono>.ds-parallax-camada</Mono></span>],
            [<Mono>.ds-menu-de-ancoras</Mono>, "MenuDeAncoras", <span><Mono>data-fixo</Mono> <Mono>data-orientacao</Mono> <Mono>.ds-menu-de-ancoras-item[aria-current]</Mono></span>],
            [<Mono>.ds-alvo-de-ancora</Mono>, t("as seções de destino", "as seções de destino"), t("param abaixo do cabeçalho e do menu fixo", "param abaixo do cabeçalho e do menu fixo")],
            [<Mono>.ds-progresso-de-leitura</Mono>, "ProgressoDeLeitura", <span><Mono>--progresso-topo</Mono> <Mono>data-posicao</Mono></span>],
            [<Mono>.ds-secao-fixa</Mono>, "SecaoFixa", <span><Mono>--secao-fixa-topo</Mono> <Mono>data-lado="direita"</Mono></span>],
          ]}
        />
      </section>
    </div>
  );
}

/** Menu de âncoras das páginas longas (mostrado em Cabeçalhos e menus › Site). */
export function SecaoMenuDeAncoras() {
  const { t } = useI18n();
  const caixaMenu = useRef<HTMLDivElement>(null);
  const caixaMenuVertical = useRef<HTMLDivElement>(null);
  return (
        <Bloco
          id="nav-menu-ancoras"
          titulo={t("Menu de âncoras", "Menu de âncoras")}
          quando={t("Os links para as seções de uma página longa. Conforme a pessoa rola, o item da seção em leitura fica marcado: rosa de selecionado (--primary-suave), borda na cor da marca e aria-current, nunca só cor. Uma fileira de chips que quebra de linha (nunca rola para o lado); lista vertical no computador; no celular, se quiser, uma lista de seleção compacta. Fixo: gruda logo abaixo do cabeçalho do site, e as seções param abaixo dos dois.", "Os links para as seções de uma página longa. Conforme a pessoa rola, o item da seção em leitura fica marcado: rosa de selecionado (--primary-suave), borda na cor da marca e aria-current, nunca só cor. Uma fileira de chips que quebra de linha (nunca rola para o lado); lista vertical no computador; no celular, se quiser, uma lista de seleção compacta. Fixo: gruda logo abaixo do cabeçalho do site, e as seções param abaixo dos dois.")}
          arquivo="ui/menu-de-ancoras.tsx"
          nomes={["MenuDeAncoras", "useSecaoAtiva"]}
          variacoes={t("Uma fileira de chips que quebra de linha (horizontal, padrão); uma lista vertical a partir de 1024 px (orientacao=\"vertical\", chips abaixo dessa largura); no celular e no tablet, se quiser, uma lista de seleção compacta (noCelular=\"seletor\"). Fixo (fixo): gruda abaixo do cabeçalho do site com fundo de vidro, como o do cabeçalho. Os dois jeitos estão acima.", "Uma fileira de chips que quebra de linha (horizontal, padrão); uma lista vertical a partir de 1024 px (orientacao=\"vertical\", chips abaixo dessa largura); no celular e no tablet, se quiser, uma lista de seleção compacta (noCelular=\"seletor\"). Fixo (fixo): gruda abaixo do cabeçalho do site com fundo de vidro, como o do cabeçalho. Os dois jeitos estão acima.")}
          estados={[
            [t("Em repouso", "Em repouso"), t("Chip com borda e texto cinza.", "Chip com borda e texto cinza.")],
            [t("Hover", "Hover"), t("Cinza claro (--accent), nunca rosa.", "Cinza claro (--accent), nunca rosa.")],
            [t("Atual (seção em leitura)", "Atual (seção em leitura)"), t("Rosa de selecionado (--primary-suave), borda em --primary e aria-current=\"true\"; na lista vertical, um traço de 3 px à esquerda no lugar da borda. Continua rosa com o mouse em cima.", "Rosa de selecionado (--primary-suave), borda em --primary e aria-current=\"true\"; na lista vertical, um traço de 3 px à esquerda no lugar da borda. Continua rosa com o mouse em cima.")],
            [t("Foco pelo teclado", "Foco pelo teclado"), t("Contorno de 2 px em --primary, a 2 px de distância.", "Contorno de 2 px em --primary, a 2 px de distância.")],
            [t("Tocado ou clicado", "Tocado ou clicado"), t("Rola até a seção (instantâneo com menos movimento), parando abaixo do cabeçalho e do menu fixo; o foco vai para a seção.", "Rola até a seção (instantâneo com menos movimento), parando abaixo do cabeçalho e do menu fixo; o foco vai para a seção.")],
          ]}
          acessibilidade={t("<nav> com nome (rotulo, padrão \"Nesta página\"). O item atual tem aria-current=\"true\" e também a borda (ou o traço à esquerda): nunca só cor. Os chips têm 44 px de altura; nada rola para o lado. A lista de seleção é o Select do DS, com o mesmo nome. As transições de cor são desligadas com menos movimento.", "<nav> com nome (rotulo, padrão \"Nesta página\"). O item atual tem aria-current=\"true\" e também a borda (ou o traço à esquerda): nunca só cor. Os chips têm 44 px de altura; nada rola para o lado. A lista de seleção é o Select do DS, com o mesmo nome. As transições de cor são desligadas com menos movimento.")}
          props={[
            [<Mono>itens</Mono>, t("{ id, rotulo }[]: as seções, na ordem da página.", "{ id, rotulo }[]: as seções, na ordem da página.")],
            [<Mono>orientacao</Mono>, t("\"horizontal\" (padrão, chips) ou \"vertical\" (lista a partir de 1024 px, chips abaixo).", "\"horizontal\" (padrão, chips) ou \"vertical\" (lista a partir de 1024 px, chips abaixo).")],
            [<Mono>noCelular</Mono>, t("\"chips\" (padrão) ou \"seletor\": uma lista de seleção compacta no celular e no tablet.", "\"chips\" (padrão) ou \"seletor\": uma lista de seleção compacta no celular e no tablet.")],
            [<Mono>fixo</Mono>, t("Gruda abaixo do cabeçalho do site enquanto a página rola (fundo de vidro, como o do cabeçalho).", "Gruda abaixo do cabeçalho do site enquanto a página rola (fundo de vidro, como o do cabeçalho).")],
            [<Mono>deslocamento</Mono>, t("Altura do cabeçalho fixo do site. \"auto\" (padrão) lê --altura-cabecalho ou o CabecalhoDoSite fixo.", "Altura do cabeçalho fixo do site. \"auto\" (padrão) lê --altura-cabecalho ou o CabecalhoDoSite fixo.")],
            [<Mono>rotulo</Mono>, t("Nome para leitores de tela. Padrão: Nesta página.", "Nome para leitores de tela. Padrão: Nesta página.")],
            [<Mono>aoMudar</Mono>, t("Chamada com o id da seção em leitura.", "Chamada com o id da seção em leitura.")],
            [<Mono>tela</Mono>, t("Força o desenho de celular ou de computador (demonstrações).", "Força o desenho de celular ou de computador (demonstrações).")],
          ]}
          api={`<MenuDeAncoras fixo itens={[
    { id: "sobre", rotulo: "Sobre" },
    { id: "como-funciona", rotulo: "Como funciona" },
    { id: "contato", rotulo: "Contato" },
  ]} />`}
          html={`<nav class="ds-menu-de-ancoras" data-fixo data-orientacao="horizontal" aria-label="Nesta página">
    <ul class="ds-menu-de-ancoras-lista">
      <li><a class="ds-menu-de-ancoras-item" href="#sobre" aria-current="true">Sobre</a></li>
      <li><a class="ds-menu-de-ancoras-item" href="#como-funciona">Como funciona</a></li>
    </ul>
  </nav>
  <section id="sobre" class="ds-alvo-de-ancora">…</section>
  <!-- Em HTML, o script da página troca o aria-current conforme a rolagem (a mesma regra do useSecaoAtiva). -->`}
          faca={[
            t("Use rótulos curtos, iguais aos títulos das seções.", "Use rótulos curtos, iguais aos títulos das seções."),
            t("Mantenha entre 3 e 7 itens.", "Mantenha entre 3 e 7 itens."),
          ]}
          naoFaca={[
            t("Não deixe a fileira de chips rolar para o lado: ela quebra de linha ou vira a lista de seleção no celular.", "Não deixe a fileira de chips rolar para o lado: ela quebra de linha ou vira a lista de seleção no celular."),
            t("Não marque o item atual só com cor nem use rosa no hover.", "Não marque o item atual só com cor nem use rosa no hover."),
          ]}
        >
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Fileira de chips fixa", "Fileira de chips fixa")}</p>
              <CaixaDeRolagem refCaixa={caixaMenu} rotulo={t("Menu de âncoras (rola por dentro)", "Menu de âncoras (rola por dentro)")} altura="h-120">
                <div className="px-6 pb-4 pt-8 sm:px-10">
                  <p className="text-body font-semibold text-foreground">{t("Topo da página de exemplo", "Topo da página de exemplo")}</p>
                </div>
                <MenuDeAncoras raiz={caixaMenu} fixo itens={[
                  { id: "ma-sobre", rotulo: t("Sobre", "Sobre") },
                  { id: "ma-como", rotulo: t("Como funciona", "Como funciona") },
                  { id: "ma-etapas", rotulo: t("Etapas", "Etapas") },
                  { id: "ma-contato", rotulo: t("Contato", "Contato") },
                ]} rotulo={t("Nesta página (exemplo com chips)", "Nesta página (exemplo com chips)")} className="px-6 sm:px-10" />
                {[["ma-sobre", t("Sobre", "Sobre")], ["ma-como", t("Como funciona", "Como funciona")], ["ma-etapas", t("Etapas", "Etapas")], ["ma-contato", t("Contato", "Contato")]].map(([id, nome]) => (
                  <div key={id} id={id} className="border-b border-border px-6 py-8 sm:px-10">
                    <h3 className="text-h4 font-bold text-foreground">{nome}</h3>
                    <div aria-hidden className="mt-4 space-y-3">
                      {[0, 1, 2].map(i => <div key={i} className="h-12 rounded-lg border border-border bg-card" />)}
                    </div>
                  </div>
                ))}
              </CaixaDeRolagem>
            </div>
            <div className="space-y-2">
              <p className="text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Vertical no computador, lista de seleção no celular", "Vertical no computador, lista de seleção no celular")}</p>
              <CaixaDeRolagem refCaixa={caixaMenuVertical} rotulo={t("Menu de âncoras vertical (rola por dentro)", "Menu de âncoras vertical (rola por dentro)")} altura="h-120">
                <div className="grid gap-6 px-6 py-6 sm:px-10 lg:grid-cols-[12rem_minmax(0,1fr)]">
                  <div className="lg:sticky lg:top-6 lg:self-start">
                    <MenuDeAncoras raiz={caixaMenuVertical} orientacao="vertical" noCelular="seletor" deslocamento={0} itens={[
                      { id: "mv-visao", rotulo: t("Visão geral", "Visão geral") },
                      { id: "mv-metodo", rotulo: t("Método", "Método") },
                      { id: "mv-resultados", rotulo: t("Resultados", "Resultados") },
                      { id: "mv-duvidas", rotulo: t("Dúvidas", "Dúvidas") },
                    ]} rotulo={t("Nesta página (exemplo vertical)", "Nesta página (exemplo vertical)")} />
                  </div>
                  <div>
                    {[["mv-visao", t("Visão geral", "Visão geral")], ["mv-metodo", t("Método", "Método")], ["mv-resultados", t("Resultados", "Resultados")], ["mv-duvidas", t("Dúvidas", "Dúvidas")]].map(([id, nome]) => (
                      <div key={id} id={id} className="border-b border-border py-6">
                        <h3 className="text-h4 font-bold text-foreground">{nome}</h3>
                        <div aria-hidden className="mt-4 space-y-3">
                          {[0, 1, 2].map(i => <div key={i} className="h-12 rounded-lg border border-border bg-card" />)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CaixaDeRolagem>
            </div>
          </div>
        </Bloco>
  );
}
