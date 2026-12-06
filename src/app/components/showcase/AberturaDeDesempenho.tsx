import React from "react";
import { ArrowRight, CalendarCheck, CalendarDays, ChartColumn, ChevronRight, CircleX, Headset, Layers, List, Lock, Package, ShoppingCart, Star, Target, TrendingUp, Trophy, Truck } from "lucide-react";
import { CabecalhoComIlustracao } from "@/app/components/ui/cabecalho-com-ilustracao";
import { IconeEstrela, IlustracaoEstrela } from "@/app/components/ui/ilustracao-estrela";
import { CardDeNota } from "@/app/components/ui/card-de-nota";
import { ListaDeProgresso } from "@/app/components/ui/lista-de-progresso";
import { CardComCabecalho, CardDeInformacao, FaixaDeBeneficios, ItemDeAcao, ItemDeChecklist } from "@/app/components/ui/painel-dados";
import { BadgeDeFaixa } from "@/app/components/ui/termometro";
import { Button } from "@/app/components/ui/button";
import seloEstrela from "../../../imports/findlook/findstar-selo-3d.webp";
import { useI18n } from "../../i18n";
import { DataTable, Mono } from "./shared/Guidance";
import { SectionBlock } from "./shared/SectionBlock";
import { MiniaturaDeLargura } from "./shared/CabecalhoDaPaginaDocs";
import { ListaDePassos, PassoDaLista } from "@/app/components/ui/lista-de-passos";
import { SegmentedControl } from "@/app/components/ui/segmented-control";
import { VejaEm } from "./shared/VejaEm";

/* Cabeçalho com ilustração do exemplo (dados fictícios e genéricos): o mesmo na documentação do cabeçalho e na página
   de exemplo inteira. */
export function CabecalhoDoExemplo({ fundo = "pagina", modoDaTrilha, nivel = 2, rotuloDaTrilha = "Trilha (abertura de desempenho)", desenho = false }: { fundo?: "suave" | "pagina" | "nenhum"; modoDaTrilha?: "auto" | "trilha" | "voltar"; nivel?: 1 | 2; rotuloDaTrilha?: string; desenho?: boolean } = {}) {
  return (
    <CabecalhoComIlustracao
      nivel={nivel}
      fundo={fundo}
      modoDaTrilha={modoDaTrilha}
      trilha={[{ rotulo: "Painel", onClick: () => {} }, { rotulo: "Programa Destaque" }]}
      textos={{ trilha: rotuloDaTrilha }}
      titulo={<>Programa <span className="text-[var(--primary-text,var(--primary))]">Destaque</span></>}
      subtitulo={<>Seu desempenho, de <strong>forma simples e transparente.</strong></>}
      descricao="Acompanhe sua nota, entenda o que influencia o resultado e saiba como evoluir."
      ilustracao={desenho ? <IlustracaoEstrela tamanho={180} /> : <IlustracaoEstrela src={seloEstrela} alt="Selo de destaque (exemplo)" tamanho={400} />}
    />
  );
}

/* Abertura de uma página de desempenho: página de exemplo inteira, com dados fictícios e genéricos. Nomes, regras e
   textos de cada programa vêm do produto. */
export function AberturaDeDesempenho() {
  const nao = (e: React.MouseEvent) => e.preventDefault();
  return (
    <div className="relative isolate space-y-5 overflow-hidden rounded-xl bg-muted/40 p-4 sm:p-6">
      <CabecalhoDoExemplo />
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <CardDeNota
          rotulo="Sua nota atual"
          explicacao="Exemplo: a nota considera os últimos 90 dias."
          valor={78}
          selo={<BadgeDeFaixa preenchida faixa={{ id: "bom", nome: "Bom", tom: 3, inicio: 60, fim: 80 }} />}
          titulo="Você está perto do próximo nível."
          texto="Mantenha o bom desempenho e conquiste o selo."
          progresso={78}
          rotuloProgresso="Progresso até o próximo nível"
          detalheProgresso="78 de 100"
        />
        <CardDeInformacao icone={<CalendarDays />} rotulo="Próxima avaliação" valor="1º de cada mês" texto="Avaliação mensal, automática." />
      </div>
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <CardComCabecalho icone={<ChartColumn />} iconeGrande cabecalho="simples" titulo="Desempenho por critério" descricao="Veja sua nota em cada critério e foque no que pode melhorar."
          rodape={<Button variant="outline" className="h-10 rounded-full border-primary/50 px-5 text-[var(--primary-text,var(--primary))]">Ver detalhes <ChevronRight aria-hidden /></Button>}>
          <ListaDeProgresso itens={[
            { id: "a", icone: <Headset />, rotulo: "Atendimento", etiqueta: "Peso 40%", pct: 82, valor: "82", total: "/100" },
            { id: "b", icone: <Package />, rotulo: "Qualidade", etiqueta: "Peso 25%", pct: 74, valor: "74", total: "/100" },
            { id: "c", icone: <ShoppingCart />, rotulo: "Pedidos", etiqueta: "Peso 15%", pct: 90, valor: "90", total: "/100" },
            { id: "d", icone: <Truck />, rotulo: "Entrega", etiqueta: "Peso 10%", pct: null, semValor: "Sem dados" },
            { id: "e", icone: <CircleX />, rotulo: "Cancelamentos", etiqueta: "Peso 10%", pct: 95, valor: "95", total: "/100" },
          ]} />
        </CardComCabecalho>
        <CardComCabecalho icone={<Target />} iconeGrande fundo="marca" cabecalho="simples" titulo="Como evoluir agora" descricao="Ações práticas que mais aumentam sua nota."
          rodape={<Button className="h-11 w-full rounded-full">Ver todas as recomendações <ChevronRight aria-hidden /></Button>}>
          <ul className="m-0 list-none divide-y divide-border p-0">
            <ItemDeChecklist estado="feito" texto="Responda tudo em até um dia." onClick={nao} />
            <ItemDeChecklist estado="feito" texto="Mantenha as informações atualizadas." onClick={nao} />
            <ItemDeChecklist estado="pendente" texto="Cumpra o prazo combinado." onClick={nao} />
            <ItemDeChecklist estado="pendente" texto="Evite cancelar o que confirmou." onClick={nao} />
          </ul>
        </CardComCabecalho>
      </div>
      <ul className="grid list-none grid-cols-1 items-stretch gap-4 p-0 sm:grid-cols-2 xl:grid-cols-5" aria-label="Próximas telas">
        {[
          { i: <TrendingUp />, t: "Evolução da nota", d: "Acompanhe o histórico e a tendência." },
          { i: <List />, t: "Ocorrências", d: "Veja o que impactou sua nota." },
          { i: <Star />, t: "Vantagens", d: "Benefícios conquistados e próximos níveis." },
          { i: <Star />, t: "Selo", d: "Requisitos, situação e próximas avaliações." },
          { i: <Layers />, t: "Metodologia", d: "Entenda como a nota é calculada." },
        ].map((a) => <li key={a.t} className="flex"><ItemDeAcao className="w-full" variante="card" midia={a.i} titulo={a.t} descricao={a.d} onClick={nao} /></li>)}
      </ul>
      <FaixaDeBeneficios
        tom="neutro"
        variante="linha"
        icone={<IconeEstrela tamanho={34} />}
        titulo="Selo"
        texto="O reconhecimento das lojas que se destacam."
        beneficios={[
          { icone: <Trophy />, rotulo: <><span className="block text-[0.6875rem] font-normal text-muted-foreground">A partir de</span><span className="text-[1.375rem] font-extrabold">90</span> pontos</> },
          { icone: <CalendarCheck />, rotulo: <><span className="block text-[0.6875rem] font-normal text-muted-foreground">Avaliação</span>mensal</> },
          { icone: <Lock />, rotulo: <><span className="block text-[0.75rem] font-normal text-muted-foreground">Conquista por desempenho</span><span className="text-[0.75rem] font-normal text-muted-foreground">(não depende do plano)</span></> },
        ]}
        acao={<Button variant="outline" className="h-11 rounded-full border-primary/50 px-5 text-[var(--primary-text,var(--primary))]">Ver critérios <ArrowRight aria-hidden /></Button>}
      />
    </div>
  );
}

/* Os três fundos do cabeçalho com ilustração, para escolher no exemplo (o que muda e quando usar). */
type FundoDoCabecalho = "suave" | "pagina" | "nenhum";

/**
 * Cabeçalho com ilustração (ui/cabecalho-com-ilustracao.tsx), em Estrutura de página › Cabeçalho interno (variação Temática): o
 * cabeçalho ao vivo, como ele se ajusta à largura, onde fica a ilustração, os três fundos, as propriedades e as regras
 * de uso. A página de exemplo inteira (card de nota, lista de progresso, checklist e faixa de benefícios) fica em
 * Padrões do produto › Abertura de página de desempenho.
 */
export function SecaoCabecalhoComIlustracao() {
  const { t } = useI18n();
  const [fundo, setFundo] = React.useState<FundoDoCabecalho>("pagina");
  const fundos: Record<FundoDoCabecalho, { rotulo: string; texto: string }> = {
    suave: {
      rotulo: t("Soft (default)", "Suave (padrão)"),
      texto: t(
        "A soft brand gradient only behind the illustration, inside the header, with rounded corners. The cards below stay on the normal page background.",
        "Um degradê suave da marca só atrás da ilustração, dentro do cabeçalho, com cantos arredondados. Os cards de baixo ficam no fundo normal da página.",
      ),
    },
    pagina: {
      rotulo: t("Page", "Página"),
      texto: t(
        "The gradient spreads across the whole width of the content area and goes down behind the first cards, like the opening of the page. The area around it needs isolate and no sideways scroll (overflow-x: hidden), so the gradient stays behind the cards.",
        "O degradê se espalha pela largura toda da área de conteúdo e desce por trás dos primeiros cards, como a abertura da página. A área em volta precisa de isolate e de não rolar para os lados (overflow-x: hidden), para o degradê ficar atrás dos cards.",
      ),
    },
    nenhum: {
      rotulo: t("None", "Nenhum"),
      texto: t(
        "No gradient: the header sits on the normal page background. For when the illustration already brings enough colour.",
        "Sem degradê: o cabeçalho fica sobre o fundo normal da página. Para quando a ilustração já traz cor suficiente.",
      ),
    },
  };
  // Os passos do ajuste: cada um numa largura do cabeçalho que provoca a mudança.
  const passos = [
    {
      largura: 1000, trilha: "trilha" as const,
      titulo: t("Wide: illustration on the right", "Largo: ilustração à direita"),
      texto: t(
        "From 768 px of header width: the text on the left and the illustration on the right, centred on the height of the text. Title at 40 px (32 px on screens below 640 px), the same as the Standard header.",
        "A partir de 768 px de largura do cabeçalho: o texto à esquerda e a ilustração à direita, centralizada na altura do texto. Título com 40 px (32 px em telas abaixo de 640 px), o mesmo do cabeçalho Padrão.",
      ),
    },
    {
      largura: 680, trilha: "voltar" as const,
      titulo: t("Medium: same line", "Médio: mesma linha"),
      texto: t(
        "From 576 to 767 px: the illustration stays on the right, as on the computer, with up to 40% of the width.",
        "De 576 a 767 px: a ilustração continua à direita, como no computador, com até 40% da largura.",
      ),
    },
    {
      largura: 360, trilha: "voltar" as const,
      titulo: t("Narrow: one column, illustration centred", "Estreito: uma coluna, ilustração no centro"),
      texto: t(
        "Below 576 px: the illustration goes above the text, centred and 20% smaller, without changing its proportion.",
        "Abaixo de 576 px: a ilustração vai para cima do texto, centralizada e 20% menor, sem mudar a proporção.",
      ),
    },
  ];
  return (
    <SectionBlock
      id="cabecalho-com-ilustracao"
      titulo={t("Header with illustration", "Cabeçalho com ilustração")}
      quando={t(
        "The Themed variation of the page header in use: trail, title, supporting phrase, short description and an illustration on a soft brand gradient. CabecalhoComIlustracao is its old name, kept for what already uses it; in new screens, use CabecalhoDaPagina with ilustracao. For lists, forms and settings, the Standard variation. Fictitious data.",
        "A variação Temática do cabeçalho interno em uso: trilha, título, frase de apoio, descrição curta e uma ilustração sobre um degradê suave da marca. CabecalhoComIlustracao é o nome antigo dela, mantido para o que já usa; em telas novas, use o CabecalhoDaPagina com ilustracao. Para listas, formulários e configurações, a variação Padrão. Dados fictícios.",
      )}
      arquivo="ui/cabecalho-com-ilustracao.tsx · ui/ilustracao-estrela.tsx"
      nomes={["CabecalhoDaPagina", "CabecalhoComIlustracao", "Trilha", "IlustracaoEstrela", "AbasDaPagina"]}
      api={`import { CabecalhoDaPagina } from "@/components/ui/painel-cabecalho";
import { IlustracaoEstrela } from "@/components/ui/ilustracao-estrela";

// Em telas novas: o CabecalhoDaPagina com ilustracao (CabecalhoComIlustracao é o nome antigo, com as mesmas props).
<CabecalhoDaPagina
  trilha={[{ rotulo: "Painel", href: "/painel" }, { rotulo: "Programa Destaque" }]}  // a última é a página atual
  preTitulo="Reconhecimento"                                                           // sempre, na cor da marca
  titulo="Programa **Destaque**"                                                       // destaque em um trecho só
  subtitulo={<>Seu desempenho, de <strong>forma simples.</strong></>}                 // uma frase de apoio
  descricao="Acompanhe sua nota e saiba como evoluir."                                 // uma ou duas frases
  ilustracao={<IlustracaoEstrela tamanho={180} />}                                       // tamanho = largura máxima
  fundo="pagina"                                                                       // "suave" (padrão), "pagina" ou "nenhum"
  abas={<AbasDaPagina … />}                                                            // opcional, logo abaixo
  componenteDeLink={Link}                                                              // Link do roteador do produto
/>`}
      faca={[
        t("Use it at the top of pages that welcome and explain before the numbers: recognition, programme, achievement.", "Use no topo de páginas que acolhem e explicam antes dos números: reconhecimento, programa, conquista."),
        t("Always pass the trail, the same as the page header; the last level has the name of the title.", "Passe sempre a trilha, a mesma do cabeçalho da página; o último nível tem o nome do título."),
        t("A short title, with the brand colour on one part only; one supporting phrase (with <strong> on one part) and one or two sentences of description.", "Título curto, com a cor da marca em um trecho só; uma frase de apoio (com <strong> num trecho) e uma ou duas frases de descrição."),
        t("One illustration only, with a transparent background; if it has words written on it, the alt repeats them.", "Uma ilustração só, com fundo transparente; se ela tiver texto escrito, o alt repete esse texto."),
        t("Page tabs in the abas prop, as AbasDaPagina, right below the header.", "Abas da página na prop abas, como AbasDaPagina, logo abaixo do cabeçalho."),
        t("Page actions in the cards below, each in the card it belongs to (as in the example page).", "Ações da página nos cards de baixo, cada uma no card a que pertence (como na página de exemplo)."),
        t("With the \"page\" background, put isolate and overflow-x: hidden on the area around it.", "Com o fundo \"página\", ponha isolate e overflow-x: hidden na área em volta."),
      ]}
      naoFaca={[
        t("Use it on list, form or settings screens: there, the page header is the one to use.", "Usar em telas de lista, formulário ou configuração: lá, o certo é o cabeçalho da página."),
        t("Buttons inside the header with illustration, or a \"back\" link or title made by hand above it.", "Botões dentro do cabeçalho com ilustração, ou link de \"voltar\" e título feitos à mão acima dele."),
        t("Two illustrations, or an illustration with an opaque background (it covers the gradient).", "Duas ilustrações, ou ilustração com fundo opaco (ela cobre o degradê)."),
        t("Stretch or squash the illustration: tamanho only sets the width; the height follows.", "Esticar ou achatar a ilustração: o tamanho só define a largura; a altura acompanha."),
        t("Put the header inside a card: it goes straight on the page background.", "Pôr o cabeçalho dentro de um card: ele fica direto no fundo da página."),
        t("The whole title in the brand colour.", "O título inteiro na cor da marca."),
      ]}
    >
      {/* O cabeçalho ao vivo, com o fundo escolhido e dois cards de mentira embaixo, para ver até onde o degradê vai. */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-body-sm font-medium text-foreground">{t("Background", "Fundo")}</span>
          <SegmentedControl<FundoDoCabecalho>
            aria-label={t("Background of the header", "Fundo do cabeçalho")}
            value={fundo}
            onValueChange={setFundo}
            options={(["suave", "pagina", "nenhum"] as const).map((v) => ({ value: v, label: fundos[v].rotulo }))}
          />
        </div>
        <div id="cabecalho-com-ilustracao-exemplo" className="relative isolate space-y-5 overflow-hidden rounded-xl border border-border bg-background p-4 sm:p-6">
          <CabecalhoDoExemplo fundo={fundo} desenho />
          <div aria-hidden className="grid gap-4 sm:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
            <div className="h-28 rounded-xl border border-border bg-card" />
            <div className="h-28 rounded-xl border border-border bg-card" />
          </div>
        </div>
        <p className="max-w-[65ch] text-body-sm leading-relaxed text-muted-foreground" aria-live="polite">
          <strong className="font-semibold text-foreground">{fundos[fundo].rotulo}:</strong> {fundos[fundo].texto}
        </p>
      </div>

      {/* Como ele se ajusta à largura: os passos, cada um com a miniatura da largura que o provoca. */}
      <section id="cabecalho-com-ilustracao-ajuste" className="scroll-mt-32 space-y-4">
        <div className="space-y-2">
          <h3 className="text-body font-semibold text-foreground">{t("How it adjusts to the width", "Como ele se ajusta à largura")}</h3>
          <p className="max-w-[65ch] text-body-sm leading-relaxed text-muted-foreground">
            {t(
              "The header follows its own width, not the screen's: in a panel with a side menu, it is narrower than the screen. The trail follows the screen: the path from 1280 px of screen, \"back\" below that. Tap or click a picture to see it at its real size.",
              "O cabeçalho segue a largura dele, e não a da tela: num painel com menu lateral, ele é mais estreito que a tela. Já a trilha segue a tela: o caminho a partir de 1280 px de tela, \"voltar\" abaixo disso. Toque ou clique numa imagem para ver no tamanho de verdade.",
            )}
          </p>
        </div>
        <ListaDePassos>
          {passos.map((p, i) => (
            <PassoDaLista key={p.largura} titulo={p.titulo} rotuloDoPasso={t("Step", "Passo")}>
              <p className="mb-3 max-w-[65ch] leading-relaxed">{p.texto}</p>
              <MiniaturaDeLargura largura={p.largura} passo={i + 1} titulo={p.titulo} rotulo={`${t("Header width", "Largura do cabeçalho")}: ${p.largura} px`}>
                <div className="relative isolate overflow-hidden p-6">
                  <CabecalhoDoExemplo desenho fundo="suave" modoDaTrilha={p.trilha} rotuloDaTrilha={t(`Trail (${p.largura} px)`, `Trilha (${p.largura} px)`)} />
                </div>
              </MiniaturaDeLargura>
            </PassoDaLista>
          ))}
        </ListaDePassos>
      </section>

      {/* A ilustração: onde fica e de que tamanho, em cada largura do cabeçalho. */}
      <section id="cabecalho-com-ilustracao-ilustracao" className="scroll-mt-32 space-y-4">
        <h3 className="text-body font-semibold text-foreground">{t("The illustration", "A ilustração")}</h3>
        <DataTable
          head={[t("Header width", "Largura do cabeçalho"), t("Where it goes", "Onde fica"), t("Size", "Tamanho")]}
          rows={[
            [t("768 px or more", "768 px ou mais"), t("On the right of the text, centred on its height", "À direita do texto, centralizada na altura dele"), t("Its own size (tamanho; 180 px in the example)", "O tamanho dela (tamanho; 180 px no exemplo)")],
            [t("576 to 767 px", "576 a 767 px"), t("On the right of the text, as on the computer", "À direita do texto, como no computador"), t("Up to 40% of the width; smaller if it does not fit", "Até 40% da largura; menor, se não couber")],
            [t("Below 576 px", "Abaixo de 576 px"), t("Above the text, centred", "Acima do texto, centralizada"), t("20% smaller (than its size, or the width available), same proportion", "20% menor (que o tamanho dela, ou que a largura disponível), com a mesma proporção")],
          ]}
        />
        <ul className="m-0 max-w-[65ch] list-disc space-y-2 pl-5 text-body-sm leading-relaxed text-muted-foreground">
          <li>{t("A ready image (src) with a transparent background, or the star drawing (IlustracaoEstrela without src). The alt says what is written on the image; without words, it can be empty.", "Uma imagem pronta (src) com fundo transparente, ou o desenho da estrela (IlustracaoEstrela sem src). O alt diz o que está escrito na imagem; sem texto, pode ficar vazio.")}</li>
          <li>{t("Motion: the ready image comes in growing slightly and then floats slowly; in the drawing, the star floats and the sparkles glow slowly. With \"reduce motion\", everything stays still.", "Movimento: a imagem pronta entra crescendo de leve e depois flutua devagar; no desenho, a estrela flutua e os brilhos acendem devagar. Com \"menos movimento\", tudo fica parado.")}</li>
          <li>{t("The text column goes up to 672 px and the description up to 60 characters per line, so the reading stays comfortable next to the illustration.", "A coluna do texto vai até 672 px e a descrição até 60 caracteres por linha, para a leitura ficar confortável ao lado da ilustração.")}</li>
        </ul>
      </section>

      {/* Propriedades */}
      <section id="cabecalho-com-ilustracao-props" className="scroll-mt-32 space-y-4">
        <h3 className="text-body font-semibold text-foreground">{t("Properties", "Propriedades")}</h3>
        <DataTable
          head={["Prop", t("What it does", "O que faz")]}
          rows={[
            [<Mono>titulo</Mono>, t("The page title (required). Text or element; with an element, pass the last trail item with the page name.", "O título da página (obrigatório). Texto ou elemento; com elemento, passe o último item da trilha com o nome da página.")],
            [<Mono>trilha · modoDaTrilha</Mono>, t("The path to the page. modoDaTrilha: \"auto\" (default) follows the screen; \"trilha\" or \"voltar\" fix one layout (demonstrations).", "O caminho até a página. modoDaTrilha: \"auto\" (padrão) segue a tela; \"trilha\" ou \"voltar\" fixam um desenho (demonstrações).")],
            [<Mono>subtitulo · descricao</Mono>, t("The supporting phrase (with <strong> on one part) and the short description.", "A frase de apoio (com <strong> num trecho) e a descrição curta.")],
            [<Mono>ilustracao</Mono>, t("The illustration (IlustracaoEstrela or another ready image).", "A ilustração (IlustracaoEstrela ou outra imagem pronta).")],
            [<Mono>fundo</Mono>, t("\"suave\" (default), \"pagina\" or \"nenhum\". See the example above.", "\"suave\" (padrão), \"pagina\" ou \"nenhum\". Veja o exemplo acima.")],
            [<Mono>abas</Mono>, t("The page tabs (AbasDaPagina), right below.", "As abas da página (AbasDaPagina), logo abaixo.")],
            [<Mono>nivel</Mono>, t("Title level: 1 (default) or 2.", "Nível do título: 1 (padrão) ou 2.")],
            [<Mono>componenteDeLink · textos</Mono>, t("The product router link, and the names of the trail for screen readers.", "O link do roteador do produto e os nomes da trilha para leitores de tela.")],
          ]}
        />
      </section>

      <VejaEm
        secao="produto"
        ancora="produto-abertura-desempenho"
        titulo={t("A whole example page", "Uma página de exemplo inteira")}
        texto={t(
          "The header at the top of a performance page, with the score card, the progress list, the action checklist and the benefits strip, is in Product patterns › Performance page opening.",
          "O cabeçalho no topo de uma página de desempenho, com o card de nota, a lista de progresso, o checklist de ações e a faixa de benefícios, fica em Padrões do produto › Abertura de página de desempenho.",
        )}
        rotuloBotao={t("See example page", "Ver página de exemplo")}
      />
    </SectionBlock>
  );
}
