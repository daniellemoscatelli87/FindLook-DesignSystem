import React, { useRef } from "react";
import { AtSign, LockKeyhole, LogIn, MessageCircle, Search, ShieldCheck, ShoppingBag, Sparkles, Store } from "lucide-react";
import { SectionHeader } from "./shared/SectionHeader";
import { Callout, DataTable, DoDont, Mono, Panel, SubTitle } from "./shared/Guidance";
import { PaginaAbaixoDoCabecalho } from "./shared/PaginaAbaixoDoCabecalho";
import { SecaoCarrosselDeDepoimentos } from "./shared/SecaoCarrosselDeDepoimentos";
import { SecaoBotaoWhatsApp, SecaoCardDeDepoimento, SecaoLinkDeRedeSocial, SecaoPilulaDeDestaque } from "./shared/SecoesRedesEDestaques";
import { CabecalhoDoSite, type ItemDoCabecalho } from "../ui/cabecalho-do-site";
import { RodapeDoSite } from "../ui/rodape-do-site";
import { MolduraDeConta } from "../ui/moldura-de-conta";
import { ProvaSocial } from "../ui/prova-social";
import { ListaDeVantagens } from "../ui/lista-de-vantagens";
import { Logo } from "../ui/logo";
import { LinkDeTexto, LinkDeVoltar, LinkPularConteudo } from "../ui/links";
import { LinkSaibaMais } from "../ui/link-saiba-mais";
import { Prosa } from "../ui/prosa";
import { Campo } from "../ui/campo";
import { Button } from "../ui/button";
import { Heading } from "../ui/heading";
import { SecaoBeneficiosDosDoisLados } from "./shared/SecaoBeneficiosDosDoisLados";
import { CardComLuzDocs, type ContrasteMedido, type ExemploDeFrente } from "./shared/CardComLuzDocs";
import { VejaEm } from "./shared/VejaEm";

/* Moldura do site: as peças das páginas públicas do produto, promovidas a componentes. */

const itens: ItemDoCabecalho[] = [
  { id: "como-funciona", rotulo: "Como funciona", href: "#site-cabecalho" },
  { id: "recursos", rotulo: "Recursos", href: "#site-cabecalho" },
  { id: "planos", rotulo: "Planos", href: "#site-cabecalho" },
  { id: "duvidas", rotulo: "Dúvidas", href: "#site-cabecalho" },
];

const avatares = [1, 2, 3, 4].map((i) => ({ imageUrl: `${import.meta.env.BASE_URL}avatares/avatar-${i}.svg`, profileUrl: "#site-prova-social", name: `Pessoa ${i} (exemplo)` }));

function Exemplo({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <SubTitle>{titulo}</SubTitle>
      {children}
    </div>
  );
}

/* Card com luz: exemplo fictício de uma demonstração em três etapas (Procura,
   Descoberta e Contato). É exemplo de uso do componente, identificado como tal na página. */
const EXEMPLO_CARD_COM_LUZ: ExemploDeFrente[] = [
  { numero: "01", icone: <Search />, titulo: "Procura", subtitulo: "Seu próximo cliente já sabe o que procura.",
    descricao: "O consumidor descreve a peça que deseja encontrar e pode incluir uma foto de referência. A plataforma interpreta as características da busca para localizar opções compatíveis.",
    temas: ["Descrição", "Foto de referência"] },
  { numero: "02", icone: <Sparkles />, titulo: "Descoberta", subtitulo: "Sua vitrine entra no radar de quem procura.",
    descricao: "As peças compatíveis aparecem nos resultados, conectando o consumidor a lojas da região e permitindo descobrir marcas que talvez ainda não conheça.",
    temas: ["Resultados", "Lojas da região"] },
  { numero: "03", icone: <MessageCircle />, titulo: "Contato", subtitulo: "O interesse pode começar por uma peça e ir além dela.",
    descricao: "O consumidor pode explorar sua vitrine, conhecer outras peças, favoritar produtos, seguir sua loja, consultar disponibilidade ou solicitar uma reserva.",
    temas: ["Vitrine", "Favoritos", "Reserva"] },
];
/** Contraste do texto corrido com a luz no ponto mais forte, medido neste DS (30/11/2026). */
const CONTRASTE_CARD_COM_LUZ: ContrasteMedido = { claro: "4,7:1", escuro: "10,4:1" };

export function SiteShowcase() {
  return (
    <div className="space-y-16 pb-16">
      {/* O cabeçalho do site e o menu do celular ficam em Navegação › Header global (aba Landing page). */}
      <VejaEm
        secao="header-global"
        ancora="site-cabecalho"
        titulo="Cabeçalho do site e menu do celular"
        texto="Ficam em Componentes › Navegação › Header global, na aba Landing page."
        rotuloBotao="Ver Header global"
      />

      <section id="site-rodape" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Rodapé do site" description="O rodapé das páginas públicas: marca e slogan, colunas de links (duas lado a lado no celular), o card de convite a lojas e marcas, a faixa de privacidade, a linha final e os créditos." />
        <Panel className="overflow-hidden p-0">
          <RodapeDoSite
            marca={{ slogan: "Seu estilo por perto.", texto: "Uma nova forma de descobrir peças, lojas e marcas na sua cidade.", complemento: <span className="inline-flex items-center gap-2"><AtSign aria-hidden /> @perfil.exemplo</span> }}
            colunas={[
              { titulo: "Descobrir", links: [{ rotulo: "Como funciona", href: "#site-rodape" }, { rotulo: "Lojas locais", href: "#site-rodape" }, { rotulo: "Novas e usadas", href: "#site-rodape" }, { rotulo: "Explorar peças", href: "#site-rodape" }] },
              { titulo: "Plataforma", links: [{ rotulo: "Dúvidas frequentes", href: "#site-rodape" }, { rotulo: "Para lojas e marcas", href: "#site-rodape" }, { rotulo: "Minhas preferências", href: "#site-rodape" }] },
            ]}
            convite={{ selo: "Para lojas e marcas", titulo: "Faça parte da descoberta.", texto: "Mostre suas peças para quem está procurando por elas.", acao: { rotulo: "Conheça a plataforma para lojas", href: "#site-rodape" } }}
            faixa={{ icone: <ShieldCheck />, titulo: "Suas escolhas, seus dados.", texto: "Você decide quais interesses compartilhar e quando receber novidades.", link: { rotulo: "Gerenciar preferências", href: "#site-rodape" } }}
            linhaFinal={["© 2026 FindLook. Seu estilo por perto.", "Cidade, UF • www.exemplo.com.br"]}
            creditos={{ links: [{ rotulo: "Privacidade", href: "#site-rodape" }, { rotulo: "Termos de uso", href: "#site-rodape" }, { rotulo: "Área administrativa", href: "#site-rodape" }], autoria: "Desenvolvido por Estúdio de Exemplo • Design de experiência." }}
          />
        </Panel>
        <DoDont
          dos={["Links sem destino (site, Instagram) entram sem href e viram texto.", "O card de convite tem divisor e o botão no canto inferior direito."]}
          donts={["Fundo rosa no rodapé inteiro (o rosa é destaque, não superfície).", "Repetir no rodapé os mesmos botões do cabeçalho."]}
        />
      </section>

      <section id="site-conta" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Moldura das telas de conta" description="Entrar, criar conta, recuperar acesso, redefinir senha e a área administrativa: fundo cinza e um card só de borda com o logo oficial (link para o início), a etiqueta opcional, o título e a frase de apoio centralizados, o formulário alinhado à esquerda e o rodapé com divisor. “Esqueci minha senha” fica logo abaixo do campo de senha, como link com ícone. Mesma API do DS Dani Moscatelli; aqui, com lateral, a coluna da marca aparece do 768 px em diante e o logo vai para dentro dela, no alto, alinhado à esquerda com o texto; sem a coluna, o logo fica centralizado acima do card do 768 px em diante. No celular, o logo fica sempre dentro do card, no alto. Com fundo “gradiente”, o gradiente animado em escala de cinza fica atrás do card, e o card fica sem borda." />
        <Panel className="overflow-hidden p-0">
          <MolduraDeConta
            telaCheia={false}
            id="conteudo-exemplo-conta"
            inicioHref="#site-conta"
            titulo="Que bom ter você de volta"
            descricao="Entre no painel da sua loja."
            lateral={<ListaDeVantagens itens={["Vitrine pesquisável por foto e descrição", "Contato direto pelo WhatsApp", "Veja quais peças despertam interesse"]} />}
            rodape={<p className="m-0">Sua loja ainda não está na plataforma? <LinkDeTexto href="#site-conta">Cadastre sua loja</LinkDeTexto></p>}
          >
            <form className="ds-campos" onSubmit={(e) => e.preventDefault()}>
              <Campo rotulo="E-mail" type="email" autoComplete="email" placeholder="ana@atelieaurora.com.br" />
              <div className="grid justify-items-start gap-1">
                <Campo rotulo="Senha" type="password" autoComplete="current-password" classeDoBloco="w-full" />
                <Button type="button" variant="link" size="sm" className="gap-2 px-0 has-[>svg]:px-0"><LockKeyhole aria-hidden /> Esqueci minha senha</Button>
              </div>
              <Button type="submit" className="h-10 w-full toque:h-11"><LogIn aria-hidden /> Entrar</Button>
            </form>
          </MolduraDeConta>
        </Panel>
      </section>

      <section id="site-erro" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title="Página de erro (404)"
          description="A página padrão para qualquer endereço quebrado, inclusive um link que chega incompleto (um link de e-mail sem o código, por exemplo). Modelo: a ilustração 404 da Nyx, o título e Voltar ao início, começando à distância padrão abaixo do cabeçalho do site (--espaco-abaixo-do-cabecalho: 32 px no celular, 64 px a partir de 1024 px)."
        />
        <Callout title="Regra">
          Link quebrado ou incompleto = página 404 padrão; nunca mostrar formulário com botão desativado e aviso, nem uma página ou variante "link incompleto".
        </Callout>
        <PaginaAbaixoDoCabecalho />
        <DataTable
          head={["Prop", "O que faz"]}
          rows={[
            [<Mono>ilustracao</Mono>, "A ilustração 404 (decorativa, alt vazio), no lugar do número."],
            [<Mono>titulo · descricao · acoes</Mono>, "Título (h1), frase opcional e a ação: Voltar ao início, em botão cheio."],
            [<Mono>abaixoDoCabecalho</Mono>, "Com o cabeçalho do site em cima: começa a --espaco-abaixo-do-cabecalho dele, em vez de ficar no meio da altura da tela."],
            [<Mono>moldura · selo · codigo</Mono>, "moldura=\"card\" (card branco com o selo \"Erro 404\") é a outra opção; o padrão aqui é sem moldura, com a ilustração."],
          ]}
        />
        <DoDont
          dos={["Mandar todo link quebrado ou incompleto para esta página.", "Uma ação só: Voltar ao início.", "Manter o cabeçalho do site em cima."]}
          donts={["Formulário com botão desativado e aviso quando o link estiver incompleto.", "Uma página ou variante \"link incompleto\" separada.", "Usar a ilustração 404 em erro de sistema (500) ou falha de conexão."]}
        />
      </section>

      <section id="site-hero" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Peças do hero: vantagens, prova social e Saiba mais" description="A lista de vantagens com o check colorido na base cinza (informativo), os círculos de avatares com a frase e a alça Saiba mais na base do hero." />
        <Panel className="space-y-8 p-6 sm:p-8">
          <Exemplo titulo="ListaDeVantagens">
            <ListaDeVantagens surgir itens={["Suas peças encontradas por quem procura na região", "Mais conexões entre sua loja e potenciais clientes", "Inteligência para reconhecer oportunidades de negócio"]} />
          </Exemplo>
          <div id="site-prova-social">
            <Exemplo titulo="ProvaSocial">
              <ProvaSocial avatares={avatares} maisPessoas={99} destaque="800 pessoas" texto="já encontraram seus looks (número de exemplo)" />
            </Exemplo>
          </div>
          <Exemplo titulo="LinkSaibaMais">
            <div className="flex flex-wrap items-end justify-center gap-8"><LinkSaibaMais href="#site-links" /><LinkSaibaMais href="#site-links" direcao="direita" /></div>
          </Exemplo>
        </Panel>
        <DoDont
          dos={["Três vantagens curtas, no máximo quatro.", "Na prova social, só número real (zerado no lançamento)."]}
          donts={["Inventar depoimentos ou números.", "Check verde ou ícones diferentes por item."]}
        />
      </section>

      {/* Exemplo fictício (não é texto aprovado do produto). */}
      <SecaoBeneficiosDosDoisLados
        id="site-beneficios"
        ficticio
        lados={[
          { id: "quem-compra", rotulo: "Para quem compra", icone: <ShoppingBag />,
            titulo: "Mais facilidade para encontrar o que procura.",
            itens: ["Busca pela descrição da peça", "Lojas e brechós da região", "Peças novas e de segunda mão"] },
          { id: "loja", rotulo: "Para a loja", icone: <Store />,
            titulo: "Mais visibilidade para quem já está perto.",
            itens: ["Peças encontradas por quem procura na região", "Mais conexões com potenciais clientes", "Inteligência para reconhecer oportunidades de venda"] },
        ]}
        api={`<BeneficiosDosDoisLados
  lados={[
    { id: "quem-compra", rotulo: "Para quem compra", icone: <ShoppingBag />,
      titulo: "Mais facilidade para encontrar o que procura.",
      itens: ["Busca pela descrição da peça", "Lojas e brechós da região", "Peças novas e de segunda mão"] },
    { id: "loja", rotulo: "Para a loja", icone: <Store />,
      titulo: "Mais visibilidade para quem já está perto.",
      itens: ["Peças encontradas por quem procura na região", "Mais conexões com potenciais clientes", "Inteligência para reconhecer oportunidades de venda"] },
  ]}
/>`}
        html={`<div class="ds-beneficios-lados">
  <div class="ds-beneficios-lados__card">
    <div class="ds-beneficios-lados__alternador" role="radiogroup" aria-label="Benefícios">
      <label class="ds-beneficios-lados__opcao">
        <input type="radio" name="beneficios-exemplo" value="quem-compra" checked>
        <svg aria-hidden="true"><!-- ícone ShoppingBag --></svg><span>Para quem compra</span>
      </label>
      <label class="ds-beneficios-lados__opcao">
        <input type="radio" name="beneficios-exemplo" value="loja">
        <svg aria-hidden="true"><!-- ícone Store --></svg><span>Para a loja</span>
      </label>
    </div>
    <div class="ds-beneficios-lados__lados">
      <div class="ds-beneficios-lados__lado">
        <div class="ds-beneficios-lados__cabecalho">
          <span class="ds-beneficios-lados__base" aria-hidden="true"><svg><!-- ShoppingBag --></svg></span>
          <p class="ds-beneficios-lados__rotulo">Para quem compra</p>
        </div>
        <h3 class="ds-beneficios-lados__titulo">Mais facilidade para encontrar o que procura.</h3>
        <ul class="ds-beneficios-lados__lista">
          <li><svg class="ds-beneficios-lados__check" aria-hidden="true"><!-- CircleCheckBig --></svg><span>Busca pela descrição da peça</span></li>
          …
        </ul>
      </div>
      <div class="ds-beneficios-lados__divisor" aria-hidden="true"></div>
      <div class="ds-beneficios-lados__lado">…Para a loja…</div>
    </div>
  </div>
</div>`}
      />

      {/* Exemplo fictício (não é uma seção nova). */}
      <CardComLuzDocs id="site-card-com-luz" exemplos={EXEMPLO_CARD_COM_LUZ} ficticio contraste={CONTRASTE_CARD_COM_LUZ} />

      <section id="site-logo" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Logo" description="A assinatura oficial desenhada no próprio componente: Find na cor do fundo e Look e o símbolo no rosa da marca. Com href, vira o link para a página inicial (44 px de toque)." />
        <div className="grid gap-4 sm:grid-cols-3">
          <Panel className="flex min-h-32 items-center justify-center p-6"><Logo rotulo="FindLook" className="h-10" /></Panel>
          <Panel className="dark flex min-h-32 items-center justify-center bg-background p-6"><Logo rotulo="FindLook" superficie="escura" className="h-10" /></Panel>
          <Panel className="flex min-h-32 items-center justify-center gap-6 p-6"><Logo rotulo="FindLook" variante="simbolo" className="h-12" /><Logo rotulo="FindLook" variante="simbolo" corDoSimbolo="grafite" className="h-12" /></Panel>
        </div>
        <DataTable head={["Prop", "Valores"]} rows={[[<Mono>variante</Mono>, "horizontal (padrão) · simbolo"], [<Mono>superficie</Mono>, "clara (padrão) · escura · auto (segue o tema)"], [<Mono>corDoSimbolo</Mono>, "marca (padrão) · branco · grafite"], [<Mono>rotulo</Mono>, "nome lido; sem ele, o logo é decorativo"], [<Mono>href</Mono>, "Só neste DS: vira link (com comoLink); nome lido \"FindLook, página inicial\""]]} />
      </section>

      <section id="site-links" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Links de texto" description="Um desenho para cada tipo de link: dentro do texto, voltar, saiba mais e pular para o conteúdo." />
        <Panel className="space-y-6 p-6 sm:p-8">
          <Exemplo titulo="LinkDeVoltar">
            <LinkDeVoltar href="#site-links">Lista de lojas</LinkDeVoltar>
          </Exemplo>
          <Exemplo titulo="LinkDeTexto">
            <p className="m-0 text-body text-foreground">Site da loja: <LinkDeTexto href="https://www.example.com" externo>example.com</LinkDeTexto>. Leia os <LinkDeTexto href="#site-links">Termos de uso</LinkDeTexto> antes de continuar.</p>
          </Exemplo>
          <Exemplo titulo="LinkPularConteudo">
            <p className="m-0 text-body-sm text-muted-foreground">Primeiro item de cada página: aparece só com o Tab e leva ao conteúdo principal. Aperte Tab nesta área para ver.</p>
            <div className="relative h-16 rounded-md border border-dashed border-border [transform:translateZ(0)]"><LinkPularConteudo href="#site-links" /></div>
          </Exemplo>
        </Panel>
      </section>

      <section id="site-prosa" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Prosa (textos longos)" description="Tipografia dos Termos de uso, da Política de privacidade e das páginas de ajuda: recebe o HTML do texto em Markdown e aplica a escala do DS, na largura de leitura." />
        <Panel className="p-6 sm:p-8">
          <Prosa>
            <h1>Termos de uso</h1>
            <p>Exemplo de texto longo. A plataforma mostra peças cadastradas por lojas e brechós participantes; a disponibilidade deve ser confirmada com a loja.</p>
            <h2>1. Quem pode usar</h2>
            <ul><li>Pessoas que procuram peças na cidade.</li><li>Lojas e brechós cadastrados.</li></ul>
            <blockquote><p>Rascunho de exemplo: este texto não é o documento jurídico.</p></blockquote>
            <p>Dúvidas? Veja a <a href="#site-prosa">Política de privacidade</a>.</p>
          </Prosa>
        </Panel>
      </section>

      <SecaoCardDeDepoimento />
      <SecaoCarrosselDeDepoimentos />

      <SecaoLinkDeRedeSocial />

      <SecaoBotaoWhatsApp />

      <SecaoPilulaDeDestaque />
    </div>
  );
}

/** Cabeçalho do site e menu do celular (mostrado em Navegação › Header global). */
export function SecaoCabecalhoDoSite() {
  const palco = useRef<HTMLDivElement>(null);
  return (
        <section id="site-cabecalho" className="scroll-mt-32 space-y-6">
          <SectionHeader
            title="Cabeçalho do site e menu do celular"
            description="O cabeçalho das páginas públicas (modelo Faixa inteira) como componente: transparente sobre a capa, ganha o fundo ao rolar, o logo vira o símbolo, some ao descer e volta ao subir. No celular, os links ficam no menu em folha inferior."
          />
          <Panel className="overflow-hidden p-0">
            <div ref={palco} className="relative h-112 overflow-y-auto overscroll-contain" tabIndex={0} aria-label="Demonstração do cabeçalho: role esta área">
              <CabecalhoDoSite
                raiz={palco}
                itens={itens}
                atual="como-funciona"
                inicioHref="#site-cabecalho"
                transparenteNoTopo
                telaLarga="xl"
                acaoSecundaria={{ rotulo: "Para empresas", href: "#site-cabecalho", icone: <Store aria-hidden /> }}
                acao={{ rotulo: "Entrar", href: "#site-cabecalho", icone: <LogIn aria-hidden /> }}
              />
              <div className="-mt-16 bg-gradient-to-b from-muted to-accent px-4 pb-16 pt-28 sm:px-8 xl:-mt-18">
                <Heading level={3} size="section">Encontre o que procura, **perto de você**.</Heading>
                <p className="mt-3 max-w-xl text-body text-muted-foreground">Role esta área para ver o cabeçalho ganhar o fundo, trocar o logo pelo símbolo, sumir ao descer e voltar ao subir.</p>
              </div>
              <div className="space-y-4 px-4 py-10 sm:px-8">
                {Array.from({ length: 8 }, (_, i) => <div key={i} aria-hidden className="h-6 rounded-sm bg-muted" />)}
              </div>
            </div>
          </Panel>
          <DataTable
            head={["Prop", "O que faz"]}
            rows={[
              [<Mono>itens · atual</Mono>, "Itens do menu ({ id, rotulo, href }) e o id do atual, que fica no rosa do selecionado, com aria-current."],
              [<Mono>acao</Mono>, "A ação principal (pílula preenchida, \"Entrar\"). acaoSecundaria é a pílula de contorno (\"Para empresas\")."],
              [<Mono>esconderAoRolar</Mono>, "Some ao descer e volta ao subir (padrão: sim). Também transparenteNoTopo e iconeAoRolar."],
              [<Mono>tela</Mono>, "auto (padrão), celular ou computador (demonstrações). telaLarga: lg (1024 px) ou xl (1280 px)."],
              [<Mono>superficie</Mono>, "\"escura\" nas páginas de fundo escuro (logo da versão sobre grafite)."],
              [<Mono>inicioHref</Mono>, "Destino do logo; com rotuloInicio, logo, raiz, posicao, textos e comoLink (Next.js)."],
              [<Mono>logo</Mono>, "Logo no celular (padrão, sem prop): abaixo de 640 px, só o símbolo; a partir de 640 px, o logo completo; ao rolar, o símbolo (iconeAoRolar). Ver Logo no celular, mais abaixo nesta parte."],
            ]}
          />
          <DoDont
            dos={["Uma ação principal só (Entrar) e uma secundária (Para empresas).", "Itens curtos, de uma ou duas palavras.", "Na página com capa, use transparenteNoTopo e comece a capa por baixo do cabeçalho."]}
            donts={["Mais de sete links no menu.", "Hover rosa nos links: o hover é cinza; o rosa é só do item atual.", "Montar o cabeçalho à mão no produto."]}
          />
        </section>
  );
}
