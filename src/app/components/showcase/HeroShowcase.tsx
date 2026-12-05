import React, { useRef } from "react";
import { Compass, LayoutTemplate, Megaphone, Sparkles } from "lucide-react";
import { useI18n } from "../../i18n";
import { HeroComAba } from "../ui/hero-com-aba";
import { CabecalhoDoSite } from "../ui/cabecalho-do-site";
import { SeloSecao } from "../ui/selo-secao";
import { Heading } from "../ui/heading";
import { Button } from "../ui/button";
import { SectionHeader } from "./shared/SectionHeader";
import { DataTable, Mono } from "./shared/Guidance";
import { CodeBlock } from "./shared/SectionBlock";
import {
  PartesDoComponente, TextoDaParte, MolduraDoExemplo, ContextosDeUso, AnatomiaInterativa, TabelaDeAtributos, ListaVerificada,
  TabelaDeCombinacoes, BoasPraticas, useLarguraMinima,
} from "./shared/DocDeComponente";
import { useSecoesDoHeroComAba } from "./NavegacaoLandingShowcase";

/*
 * Página Componentes › Estrutura de página › Hero: a abertura das páginas públicas, com as 12 partes das páginas de
 * componente. Peça principal: ui/hero-com-aba.tsx. Conteúdo dos exemplos fictício.
 */

const FUNDO_DO_HERO = "[--hero-fundo:var(--graphite-100)] dark:[--hero-fundo:var(--background)]";

/** Imagem de exemplo (fictícia): um quadro nos tons da marca, no lugar da foto ou ilustração da página. */
function ImagemDeExemplo() {
  return (
    <div aria-hidden className="grid aspect-[4/3] w-full place-items-center rounded-lg border border-border bg-[linear-gradient(135deg,var(--primary-muted),var(--card)_70%)]">
      <span className="grid size-24 place-items-center rounded-full bg-card shadow-sm">
        <Sparkles className="size-10 text-primary-text" />
      </span>
    </div>
  );
}

/** Hero de exemplo, com rolagem própria: selo, título, frase, ação e foto; a seção seguinte fica no branco da aba. */
function ExemploDeHero({ comCabecalho = false, imagemSempre = false, celular = false, prefixo }: { comCabecalho?: boolean; imagemSempre?: boolean; celular?: boolean; prefixo: string }) {
  const { t } = useI18n();
  const caixa = useRef<HTMLDivElement>(null);
  const larga = useLarguraMinima(768) && !celular;
  const alvo = `${prefixo}-proxima`;
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card">
      <div ref={caixa} role="region" aria-label={t("Exemplo de hero (rola por dentro)", "Exemplo de hero (rola por dentro)")} tabIndex={0} className="max-h-[44rem] overflow-y-auto overscroll-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
        {comCabecalho && (
          <CabecalhoDoSite
            raiz={caixa}
            tela={larga ? "computador" : "celular"}
            esconderAoRolar={false}
            transparenteNoTopo={false}
            itens={[
              { id: "inicio", rotulo: t("Início", "Início"), href: `#${alvo}` },
              { id: "servicos", rotulo: t("Serviços", "Serviços"), href: `#${alvo}` },
              { id: "contato", rotulo: t("Contato", "Contato"), href: `#${alvo}` },
            ]}
            atual="inicio"
            inicioHref={`#${alvo}`}
            acao={{ rotulo: t("Fale conosco", "Fale conosco"), href: `#${alvo}` }}
          />
        )}
        <HeroComAba
          raiz={caixa}
          tela={larga ? "computador" : "celular"}
          telaCheia={false}
          sobePorCima={false}
          className={FUNDO_DO_HERO}
          rotulo={t("Saiba mais", "Saiba mais")}
          alvo={`#${alvo}`}
          classNamePainel={larga ? "px-10 pt-12" : "px-6 pt-8"}
        >
          <div className="@container">
          <div className={larga ? "grid items-center gap-8 @3xl:grid-cols-2" : "grid gap-6"}>
            <div className="flex flex-col items-start gap-4">
              <span data-parte="selo"><SeloSecao size="sm">{t("Estúdio de exemplo", "Estúdio de exemplo")}</SeloSecao></span>
              <Heading level={3} size="hero" data-parte="titulo" className="[text-wrap:balance]">
                {t("Ideias que viram **resultados**", "Ideias que viram **resultados**")}
              </Heading>
              <p data-parte="texto" className="m-0 max-w-xl text-body leading-relaxed text-muted-foreground [text-wrap:pretty]">
                {t("Texto de exemplo: uma frase que diz o que a página oferece, em palavras simples.", "Texto de exemplo: uma frase que diz o que a página oferece, em palavras simples.")}
              </p>
              <span data-parte="acao"><Button>{t("Agendar conversa", "Agendar conversa")}</Button></span>
            </div>
            {(larga || imagemSempre) && (
              <div data-parte="midia" className={imagemSempre ? "relative isolate" : "relative isolate hidden @3xl:block"}>
                <ImagemDeExemplo />
              </div>
            )}
          </div>
          </div>
        </HeroComAba>
        <section id={alvo} tabIndex={-1} data-parte="secao-seguinte" className="px-6 py-8 focus:outline-none sm:px-10">
          <h3 className="text-h4 font-bold text-foreground">{t("Seção seguinte", "Seção seguinte")}</h3>
          <p className="mt-2 max-w-xl text-body text-muted-foreground">{t("No mesmo branco da aba: as duas viram uma peça só.", "No mesmo branco da aba: as duas viram uma peça só.")}</p>
        </section>
        <div aria-hidden className="space-y-4 px-6 pb-10 sm:px-10">
          {[0, 1, 2].map(i => <div key={i} className="h-16 rounded-lg border border-border bg-card" />)}
        </div>
      </div>
    </div>
  );
}

export function HeroShowcase() {
  const { t } = useI18n();
  const s = useSecoesDoHeroComAba();
  return (
    <div id="hero" className="scroll-mt-32 pb-16">
      <SectionHeader
        title="Hero"
        description={t("A abertura das páginas públicas: a primeira tela, com o que a página oferece, uma ação principal e a aba Saiba mais, que leva ao resto.", "A abertura das páginas públicas: a primeira tela, com o que a página oferece, uma ação principal e a aba Saiba mais, que leva ao resto.")}
      />
      <PartesDoComponente
        prefixo="hero"
        partes={{
          "visao-geral": (
            <>
              <TextoDaParte>
                <p>{t("O hero é a primeira coisa que a pessoa vê numa landing page ou numa página de site. Fica logo abaixo do header global e ocupa a primeira tela: um painel grande e arredondado com selo, título, uma frase, a ação principal e, no computador, uma imagem. No centro da base, a aba Saiba mais, recortada na cor da seção seguinte, convida a continuar a leitura.", "O hero é a primeira coisa que a pessoa vê numa landing page ou numa página de site. Fica logo abaixo do header global e ocupa a primeira tela: um painel grande e arredondado com selo, título, uma frase, a ação principal e, no computador, uma imagem. No centro da base, a aba Saiba mais, recortada na cor da seção seguinte, convida a continuar a leitura.")}</p>
                <p>{t("Componente principal:", "Componente principal:")} <Mono>ui/hero-com-aba.tsx</Mono> (HeroComAba, AbaSaibaMais).</p>
              </TextoDaParte>
              <ExemploDeHero comCabecalho prefixo="hero-visao" />
            </>
          ),
          contextos: (
            <ContextosDeUso
              usar={[
                { icone: <LayoutTemplate />, titulo: t("Landing pages", "Landing pages"), texto: t("A abertura de uma página que apresenta uma oferta ou um programa.", "A abertura de uma página que apresenta uma oferta ou um programa.") },
                { icone: <Compass />, titulo: t("Páginas principais do site", "Páginas principais do site"), texto: t("A página inicial e as páginas por onde as pessoas chegam, com uma ação principal.", "A página inicial e as páginas por onde as pessoas chegam, com uma ação principal.") },
                { icone: <Megaphone />, titulo: t("Campanhas", "Campanhas"), texto: t("Um convite curto com uma ação, antes dos detalhes.", "Um convite curto com uma ação, antes dos detalhes.") },
              ]}
              naoUsar={[
                t("Telas depois do login: elas abrem com o cabeçalho interno (Estrutura de página › Cabeçalho interno).", "Telas depois do login: elas abrem com o cabeçalho interno (Estrutura de página › Cabeçalho interno)."),
                t("No meio da página: o hero só abre a página; dentro dela, use seções.", "No meio da página: o hero só abre a página; dentro dela, use seções."),
                t("Páginas de texto longo (termos, políticas): elas abrem com um título simples.", "Páginas de texto longo (termos, políticas): elas abrem com um título simples."),
              ]}
            />
          ),
          anatomia: (
            <AnatomiaInterativa largo
              rotulo={t("Hero no computador", "Hero no computador")}
              exemplo={<ExemploDeHero imagemSempre prefixo="hero-anatomia" />}
              partes={[
                { nome: t("Painel", "Painel"), descricao: t("O fundo arredondado do hero, numa cor de token.", "O fundo arredondado do hero, numa cor de token."), seletor: ".ds-hero-com-aba-painel" },
                { nome: t("Selo", "Selo"), descricao: t("Opcional: o assunto da página, em poucas palavras.", "Opcional: o assunto da página, em poucas palavras."), seletor: '[data-parte="selo"]' },
                { nome: t("Título", "Título"), descricao: t("Heading tamanho hero; a expressão-chave na cor da marca.", "Heading tamanho hero; a expressão-chave na cor da marca."), seletor: '[data-parte="titulo"]' },
                { nome: t("Frase", "Frase"), descricao: t("Uma frase que explica a página.", "Uma frase que explica a página."), seletor: '[data-parte="texto"]' },
                { nome: t("Ação principal", "Ação principal"), descricao: t("Um botão cheio.", "Um botão cheio."), seletor: '[data-parte="acao"]' },
                { nome: t("Imagem", "Imagem"), descricao: t("Só no computador: foto ou ilustração à direita.", "Só no computador: foto ou ilustração à direita."), seletor: '[data-parte="midia"]' },
                { nome: t("Aba Saiba mais", "Aba Saiba mais"), descricao: t("Centro da base, na cor da seção seguinte.", "Centro da base, na cor da seção seguinte."), seletor: '[data-slot="aba-saiba-mais"]' },
                { nome: t("Seção seguinte", "Seção seguinte"), descricao: t("Da mesma cor da aba: as duas viram uma peça só.", "Da mesma cor da aba: as duas viram uma peça só."), seletor: '[data-parte="secao-seguinte"]' },
              ]}
            />
          ),
          atributos: (
            <TabelaDeAtributos
              legenda={t("Atributos do hero", "Atributos do hero")}
              atributos={[
                { prop: "children", nome: t("Conteúdo", "Conteúdo"), uso: "obrigatorio", descricao: t("Selo, título, frase, ação e imagem.", "Selo, título, frase, ação e imagem.") },
                { prop: "alvo", nome: t("Alvo", "Alvo"), uso: "opcional", descricao: t("id da seção seguinte; sem ele, o elemento logo depois do hero.", "id da seção seguinte; sem ele, o elemento logo depois do hero.") },
                { prop: "rotulo", nome: t("Texto da aba", "Texto da aba"), uso: "opcional", descricao: t("Texto da aba.", "Texto da aba."), padrao: "Saiba mais" },
                { prop: "corDaAba", nome: t("Cor da aba", "Cor da aba"), uso: "opcional", descricao: t("Cor da seção seguinte, por token.", "Cor da seção seguinte, por token."), padrao: "var(--card)" },
                { prop: "fundo", nome: t("Cor do painel", "Cor do painel"), uso: "opcional", descricao: t("Por token.", "Por token."), padrao: t("cinza da página", "cinza da página") },
                { prop: "telaCheia", nome: t("Tela cheia", "Tela cheia"), uso: "opcional", descricao: t("O hero ocupa a primeira tela e termina na dobra.", "O hero ocupa a primeira tela e termina na dobra."), padrao: "true" },
                { prop: "sobePorCima", nome: t("Cartão sobe por cima", "Cartão sobe por cima"), uso: "opcional", descricao: t("Celular e tablet: a seção seguinte sobe por cima do hero, em dois estados.", "Celular e tablet: a seção seguinte sobe por cima do hero, em dois estados."), padrao: "true" },
                { prop: "espiada", nome: t("Espiada", "Espiada"), uso: "opcional", descricao: t("Deixa 96 px da seção seguinte na dobra (exceção; veja Boas práticas).", "Deixa 96 px da seção seguinte na dobra (exceção; veja Boas práticas)."), padrao: "false" },
                { prop: "topo", nome: t("Acima do hero", "Acima do hero"), uso: "opcional", descricao: t("Altura do que fica acima do hero, para a aba cair na dobra.", "Altura do que fica acima do hero, para a aba cair na dobra."), padrao: "auto" },
                { prop: "deslocamento", nome: t("Cabeçalho fixo", "Cabeçalho fixo"), uso: "opcional", descricao: t("Altura do cabeçalho fixo; o cartão gruda 8 px abaixo dele.", "Altura do cabeçalho fixo; o cartão gruda 8 px abaixo dele."), padrao: "auto" },
                { prop: "tela", nome: t("Desenho", "Desenho"), uso: "opcional", descricao: t("\"celular\" ou \"computador\" fixam um desenho (demonstrações).", "\"celular\" ou \"computador\" fixam um desenho (demonstrações)."), padrao: "auto" },
                { prop: "raiz", nome: t("Contêiner de rolagem", "Contêiner de rolagem"), uso: "condicional", descricao: t("Quando o hero está numa caixa com rolagem própria.", "Quando o hero está numa caixa com rolagem própria.") },
                { prop: "classNamePainel", nome: t("Classe do painel", "Classe do painel"), uso: "opcional", descricao: t("Espaçamento do conteúdo dentro do painel.", "Espaçamento do conteúdo dentro do painel.") },
              ]}
            />
          ),
          variacoes: (
            <div className="space-y-6">
              <TextoDaParte><p>{s.variacoes}</p></TextoDaParte>
              {s.demoComputador}
              {s.demoCelular}
            </div>
          ),
          combinacoes: (
            <TabelaDeCombinacoes
              combinacoes={[
                { nome: t("Abertura de página", "Abertura de página"), atributos: ["CabecalhoDoSite", "HeroComAba"], quando: t("Toda landing page: o header global em cima e o hero ocupando a primeira tela.", "Toda landing page: o header global em cima e o hero ocupando a primeira tela.") },
                { nome: t("Com menu de âncoras", "Com menu de âncoras"), atributos: ["HeroComAba", "MenuDeAncoras"], quando: t("Páginas longas: o menu de âncoras vem logo depois do hero e gruda.", "Páginas longas: o menu de âncoras vem logo depois do hero e gruda.") },
              ]}
            />
          ),
          estados: <DataTable head={[t("Estado", "Estado"), t("O que acontece", "O que acontece")]} rows={s.estados} />,
          responsividade: s.medidas,
          acessibilidade: (
            <div className="space-y-6">
              <TextoDaParte><p>{s.acessibilidade}</p></TextoDaParte>
              <ListaVerificada itens={[
                t("Um h1 por página: numa página de verdade, o título do hero é o h1.", "Um h1 por página: numa página de verdade, o título do hero é o h1."),
                t("Imagem decorativa tem alt vazio.", "Imagem decorativa tem alt vazio."),
                t("O texto sobre o painel mantém contraste de pelo menos 4,5:1.", "O texto sobre o painel mantém contraste de pelo menos 4,5:1."),
              ]} />
            </div>
          ),
          "boas-praticas": <BoasPraticas faca={s.faca} naoFaca={s.naoFaca} />,
          exemplos: (
            <div className="space-y-6">
              <MolduraDoExemplo rotulo={t("Celular, com header e imagem", "Celular, com header e imagem")}>
                <div className="mx-auto max-w-[24rem]"><ExemploDeHero comCabecalho imagemSempre celular prefixo="hero-exemplo-celular" /></div>
              </MolduraDoExemplo>
              <ListaVerificada itens={[
                t("Selo: o assunto em duas ou três palavras (\"Estúdio de exemplo\").", "Selo: o assunto em duas ou três palavras (\"Estúdio de exemplo\")."),
                t("Título: uma promessa em até oito palavras, com a expressão-chave em destaque.", "Título: uma promessa em até oito palavras, com a expressão-chave em destaque."),
                t("Ação: um verbo que diz o que acontece (\"Agendar conversa\").", "Ação: um verbo que diz o que acontece (\"Agendar conversa\")."),
              ]} />
            </div>
          ),
          especificacoes: (
            <div className="space-y-6">
              <ListaVerificada colunas={1} itens={[
                t("Título: Heading tamanho \"hero\" (--text-h2, --text-h1 a partir de 640 px, --text-display-lg a partir de 1024 px), entrelinha 1,1.", "Título: Heading tamanho \"hero\" (--text-h2, --text-h1 a partir de 640 px, --text-display-lg a partir de 1024 px), entrelinha 1,1."),
                t("Cor do painel --hero-fundo (padrão: o cinza da página); cor da aba --hero-aba-cor (padrão --card).", "Cor do painel --hero-fundo (padrão: o cinza da página); cor da aba --hero-aba-cor (padrão --card)."),
                t("Folga abaixo do cabeçalho --hero-folga (8 px); espiada --hero-espiada (96 px); altura do cabeçalho --altura-cabecalho.", "Folga abaixo do cabeçalho --hero-folga (8 px); espiada --hero-espiada (96 px); altura do cabeçalho --altura-cabecalho."),
                t("Movimento do cartão: --duration-xslow e --ease-in-out; giro da seta: --duration-normal; desligados com menos movimento.", "Movimento do cartão: --duration-xslow e --ease-in-out; giro da seta: --duration-normal; desligados com menos movimento."),
                t("Hover da aba: cápsula da seta em --accent; foco: contorno interno de 2 px em --primary.", "Hover da aba: cápsula da seta em --accent; foco: contorno interno de 2 px em --primary."),
              ]} />
              <div className="space-y-2">
                <p className="m-0 text-body-sm font-semibold text-foreground">React</p>
                <CodeBlock>{s.api}</CodeBlock>
              </div>
              <div className="space-y-2">
                <p className="m-0 text-body-sm font-semibold text-foreground">{t("Páginas de HTML puro (as mesmas classes)", "Páginas de HTML puro (as mesmas classes)")}</p>
                <CodeBlock>{s.html}</CodeBlock>
              </div>
            </div>
          ),
        }}
      />
    </div>
  );
}
