import React, { useEffect, useState } from "react";
import { LayoutTemplate, LogOut, Mail, Megaphone, MonitorSmartphone, PanelTop, Settings, ShoppingBag, Store } from "lucide-react";
import logoSimbolo from "../../../imports/findlook/findlook-simbolo.png";
import { useI18n } from "../../i18n";
import { AbasDaPagina } from "../ui/painel-cabecalho";
import { CabecalhoDoSite } from "../ui/cabecalho-do-site";
import { BarraSuperiorDoPainel, BotaoDeNotificacoes, CampoDeBuscaGlobal } from "../ui/painel-shell";
import { MenuDaConta, ItemDaConta } from "../ui/menu-da-conta";
import { Button } from "../ui/button";
import { SectionHeader } from "./shared/SectionHeader";
import { Mono } from "./shared/Guidance";
import {
  PartesDoComponente, TextoDaParte, MolduraDoExemplo, ContextosDeUso, AnatomiaInterativa, TabelaDeAtributos, ListaVerificada,
  TabelaDeCombinacoes, BoasPraticas, useLarguraMinima,
} from "./shared/DocDeComponente";
import { useSecoesDoHeader } from "./HeaderShowcase";
import { SecaoCabecalhoDoSite } from "./SiteShowcase";
import { SecaoCabecalhoSemItens } from "./shared/PecasDoProdutoDocs";
import { PrototipoDoPainel } from "./PainelTemplates";
import { SecaoMenuEBarraDoPainel } from "./OverlaysShowcase";
import { MenuDaContaDocs } from "./shared/MenuDaContaDocs";

/*
 * Página Componentes › Navegação › Header global: o header que se repete em todas as páginas, em duas abas.
 * Landing page: o CabecalhoDoSite (sites e landing pages, antes do login). Área administrativa: a barra superior das
 * telas depois do login (BarraSuperiorDoPainel e as peças dela). Cada aba segue as 12 partes das páginas de componente.
 * Nomes e dados dos exemplos são fictícios.
 */

export type AbaDoHeaderGlobal = "landing" | "admin";

const ANCORAS_DA_LANDING = /^(header-global-landing.*|cabecalhos-site|site-cabecalho|molduras-cabecalho|header(-.*)?|cabecalho-sem-itens)$/;
const ANCORAS_DO_ADMIN = /^(header-global-admin.*|cabecalhos-area-logada|barra-superior|menu-da-conta)$/;

/** Em qual aba fica uma âncora (para os links antigos abrirem a aba certa). */
export function abaDoHeaderGlobal(ancora?: string | null): AbaDoHeaderGlobal | null {
  if (!ancora) return null;
  if (ANCORAS_DO_ADMIN.test(ancora)) return "admin";
  if (ANCORAS_DA_LANDING.test(ancora)) return "landing";
  return null;
}

const nada = (e: React.MouseEvent) => e.preventDefault();

/* ── Exemplos ao vivo (nomes fictícios) ── */

function HeaderDeLanding({ tela: telaPedida, completo = true }: { tela?: "computador" | "celular"; completo?: boolean }) {
  const { t } = useI18n();
  // Sem tela pedida: o desenho de computador só onde ele cabe inteiro; abaixo disso, o do celular.
  const cabe = useLarguraMinima(1024);
  const tela = telaPedida ?? (cabe ? "computador" : "celular");
  return (
    <div className="relative h-[4.5rem]" onClickCapture={(e) => { if ((e.target as HTMLElement).closest("a")) e.preventDefault(); }}>
      <CabecalhoDoSite
        posicao="absolute"
        tela={tela}
        modelo="faixa"
        transparenteNoTopo={false}
        esconderAoRolar={false}
        inicioHref="#inicio"
        rotuloInicio={t("Marca de exemplo: página inicial", "Marca de exemplo: página inicial")}
        itens={[
          { id: "como", rotulo: t("Como funciona", "Como funciona"), href: "#como" },
          { id: "planos", rotulo: t("Planos", "Planos"), href: "#planos" },
          { id: "duvidas", rotulo: t("Dúvidas", "Dúvidas"), href: "#duvidas" },
        ]}
        atual="como"
        contato={completo ? { rotulo: "contato@exemplo.com", href: "#contato", icone: <Mail aria-hidden /> } : undefined}
        busca={completo ? { aoAbrir: () => {}, rotulo: t("Buscar no site", "Buscar no site") } : undefined}
        acaoSecundaria={{ rotulo: t("Entrar", "Entrar"), href: "#entrar" }}
        acao={{ rotulo: t("Cadastrar", "Cadastrar"), href: "#cadastrar" }}
        textos={{ principal: t("Principal (exemplo)", "Principal (exemplo)") }}
      />
    </div>
  );
}

function BarraDeExemplo({ completa = true, celular: celularPedido }: { completa?: boolean; celular?: boolean }) {
  const { t } = useI18n();
  const cabe = useLarguraMinima(768);
  const celular = celularPedido ?? !cabe;
  return (
    <BarraSuperiorDoPainel>
      {celular && (
        <Button variant="ghost" size="icon" aria-label={t("Abrir menu", "Abrir menu")} className="size-11" data-parte="botao-do-menu">
          <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
        </Button>
      )}
      <span className="flex min-w-0 items-center gap-2" data-parte="marca">
        <img src={logoSimbolo} alt={t("Marca de exemplo", "Marca de exemplo")} className="h-8 w-8 shrink-0 object-contain" />
        {!celular && completa && <span className="truncate text-body-sm font-semibold text-muted-foreground" data-parte="ambiente">{t("Painel administrativo", "Painel administrativo")}</span>}
      </span>
      {completa && !celular && <CampoDeBuscaGlobal placeholder={t("Buscar no painel", "Buscar no painel")} className="mx-auto max-w-sm" />}
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        {completa && <BotaoDeNotificacoes naoLidas={3} aria-label={t("Notificações, 3 não lidas", "Notificações, 3 não lidas")} />}
        <MenuDaConta nome="Ana Oliveira" email="ana@exemplo.com" rotuloDoGatilho={t("Conta de Ana Oliveira. Abrir menu da conta", "Conta de Ana Oliveira. Abrir menu da conta")}>
          <ItemDaConta icone={<Settings />}>{t("Configurações", "Configurações")}</ItemDaConta>
          <ItemDaConta icone={<LogOut />}>{t("Sair", "Sair")}</ItemDaConta>
        </MenuDaConta>
      </div>
    </BarraSuperiorDoPainel>
  );
}

/* ── Aba Landing page ── */

function AbaLanding() {
  const { t } = useI18n();
  const noComputador = useLarguraMinima(1024);
  const rotuloDoDesenho = noComputador ? t("Computador", "Computador") : t("Celular (links e ações no botão Menu)", "Celular (links e ações no botão Menu)");
  const s = useSecoesDoHeader();
  return (
    <PartesDoComponente
      prefixo="header-global-landing"
      partes={{
        "visao-geral": (
          <>
            <TextoDaParte>
              <p>{t("O header global é a faixa do topo que se repete em todas as páginas de um site ou landing page. Ele mostra de quem é o site (o logo), para onde a pessoa pode ir (os links das páginas ou seções) e qual é o próximo passo (as ações, como Entrar e Cadastrar).", "O header global é a faixa do topo que se repete em todas as páginas de um site ou landing page. Ele mostra de quem é o site (o logo), para onde a pessoa pode ir (os links das páginas ou seções) e qual é o próximo passo (as ações, como Entrar e Cadastrar).")}</p>
              <p>{t("É um componente só, o CabecalhoDoSite, feito de partes que entram ou saem conforme a página: só o logo está sempre lá.", "É um componente só, o CabecalhoDoSite, feito de partes que entram ou saem conforme a página: só o logo está sempre lá.")} <Mono>ui/cabecalho-do-site.tsx</Mono></p>
            </TextoDaParte>
            <MolduraDoExemplo rotulo={rotuloDoDesenho}><HeaderDeLanding /></MolduraDoExemplo>
          </>
        ),
        contextos: (
          <ContextosDeUso
            usar={[
              { icone: <LayoutTemplate />, titulo: t("Site com várias páginas", "Site com várias páginas"), texto: t("Cada link é uma página; a atual fica marcada.", "Cada link é uma página; a atual fica marcada.") },
              { icone: <PanelTop />, titulo: t("Landing page de uma página", "Landing page de uma página"), texto: t("Cada link leva a uma seção da mesma página.", "Cada link leva a uma seção da mesma página.") },
              { icone: <Megaphone />, titulo: t("Página de campanha", "Página de campanha"), texto: t("Poucos links ou nenhum: o logo e uma ação bastam.", "Poucos links ou nenhum: o logo e uma ação bastam.") },
              { icone: <MonitorSmartphone />, titulo: t("Página com capa", "Página com capa"), texto: t("Sobre foto ou degradê, transparente no topo e sólido depois de rolar.", "Sobre foto ou degradê, transparente no topo e sólido depois de rolar.") },
            ]}
            naoUsar={[
              t("Telas depois do login: use a aba Área administrativa.", "Telas depois do login: use a aba Área administrativa."),
              t("Dentro de cards, janelas ou painéis: o header fica sempre no topo da página.", "Dentro de cards, janelas ou painéis: o header fica sempre no topo da página."),
            ]}
          />
        ),
        anatomia: (
          <AnatomiaInterativa largo
            rotulo={rotuloDoDesenho}
            exemplo={<HeaderDeLanding />}
            partes={[
              { nome: t("Logo", "Logo"), descricao: t("Leva à página inicial. O logo completo vira o símbolo ao rolar.", "Leva à página inicial. O logo completo vira o símbolo ao rolar."), seletor: 'a[href="#inicio"]' },
              { nome: t("Links", "Links"), descricao: t("Páginas ou seções; a atual tem sublinhado e cor.", "Páginas ou seções; a atual tem sublinhado e cor."), seletor: "nav" },
              { nome: t("Contato", "Contato"), descricao: t("Canal direto (telefone, e-mail, conversa), discreto, antes das ações.", "Canal direto (telefone, e-mail, conversa), discreto, antes das ações."), seletor: '[data-slot="cabecalho-contato"]' },
              { nome: t("Busca", "Busca"), descricao: t("A lupa abre a busca do site.", "A lupa abre a busca do site."), seletor: '[data-slot="cabecalho-busca"]' },
              { nome: t("Ação secundária", "Ação secundária"), descricao: t("Por exemplo, Entrar.", "Por exemplo, Entrar."), seletor: '[data-slot="cabecalho-acao-secundaria"]' },
              { nome: t("Ação principal", "Ação principal"), descricao: t("O próximo passo da página, por exemplo Cadastrar.", "O próximo passo da página, por exemplo Cadastrar."), seletor: '[data-slot="cabecalho-acao"]' },
              { nome: t("Menu do celular", "Menu do celular"), descricao: t("No celular, os links e as ações vão para o botão Menu (veja Responsividade).", "No celular, os links e as ações vão para o botão Menu (veja Responsividade).") },
            ]}
          />
        ),
        atributos: (
          <TabelaDeAtributos
            legenda={t("Atributos do header global (landing page)", "Atributos do header global (landing page)")}
            atributos={[
              { prop: "itens", nome: t("Links", "Links"), uso: "obrigatorio", descricao: t("Páginas ou seções. Lista vazia esconde os links e o botão Menu.", "Páginas ou seções. Lista vazia esconde os links e o botão Menu.") },
              { prop: "atual", nome: t("Página atual", "Página atual"), uso: "condicional", descricao: t("Com links: o id da página ou seção atual.", "Com links: o id da página ou seção atual.") },
              { prop: "logo", nome: t("Logo", "Logo"), uso: "opcional", descricao: t("Logo próprio (completo e símbolo).", "Logo próprio (completo e símbolo)."), padrao: t("Logo do DS", "Logo do DS") },
              { prop: "acao", nome: t("Ação principal", "Ação principal"), uso: "opcional", descricao: t("Link ou botão.", "Link ou botão.") },
              { prop: "acaoSecundaria", nome: t("Ação secundária", "Ação secundária"), uso: "opcional", descricao: t("Antes da ação principal.", "Antes da ação principal.") },
              { prop: "contato", nome: t("Contato", "Contato"), uso: "opcional", descricao: t("Nome, link e ícone de um canal direto.", "Nome, link e ícone de um canal direto.") },
              { prop: "busca", nome: t("Busca", "Busca"), uso: "opcional", descricao: t("O que a lupa abre (aoAbrir) e o nome dela.", "O que a lupa abre (aoAbrir) e o nome dela."), padrao: t("Buscar", "Buscar") },
              { prop: "modelo", nome: t("Modelo", "Modelo"), uso: "opcional", descricao: t("Pílula flutuante ou faixa inteira.", "Pílula flutuante ou faixa inteira."), padrao: "pilula" },
              { prop: "superficie", nome: t("Superfície atrás", "Superfície atrás"), uso: "opcional", descricao: t("\"escura\" sobre foto ou capa escura.", "\"escura\" sobre foto ou capa escura."), padrao: "clara" },
              { prop: "transparenteNoTopo", nome: t("Transparente no topo", "Transparente no topo"), uso: "opcional", descricao: t("Faixa sem fundo até rolar.", "Faixa sem fundo até rolar."), padrao: "true" },
              { prop: "iconeAoRolar", nome: t("Símbolo ao rolar", "Símbolo ao rolar"), uso: "opcional", descricao: t("O logo completo vira o símbolo.", "O logo completo vira o símbolo."), padrao: "true" },
              { prop: "esconderAoRolar", nome: t("Some ao rolar", "Some ao rolar"), uso: "opcional", descricao: t("Some ao descer, volta ao subir.", "Some ao descer, volta ao subir."), padrao: "true" },
              { prop: "telaLarga", nome: t("Computador a partir de", "Computador a partir de"), uso: "opcional", descricao: t("Largura em que os links aparecem.", "Largura em que os links aparecem."), padrao: "md" },
              { prop: "comoLink", nome: t("Link do roteador", "Link do roteador"), uso: "condicional", descricao: t("Em produto com roteador próprio (por exemplo, Next.js).", "Em produto com roteador próprio (por exemplo, Next.js).") },
            ]}
          />
        ),
        variacoes: <div className="space-y-16">{s.demo}{s.modelos}{s.fundos}</div>,
        combinacoes: (
          <div className="space-y-10">
            <TabelaDeCombinacoes
              combinacoes={[
                { nome: t("Completo", "Completo"), atributos: ["itens", "contato", "busca", "acaoSecundaria", "acao"], quando: t("Sites com muitas seções, busca e conta.", "Sites com muitas seções, busca e conta.") },
                { nome: t("Institucional", "Institucional"), atributos: ["itens", "acao"], quando: t("Páginas e uma ação (por exemplo, Contato).", "Páginas e uma ação (por exemplo, Contato).") },
                { nome: t("Landing page de produto", "Landing page de produto"), atributos: ["itens", "acaoSecundaria", "acao"], quando: t("Seções da página, Entrar e Cadastrar.", "Seções da página, Entrar e Cadastrar.") },
                { nome: t("Campanha", "Campanha"), atributos: ["acao"], quando: t("Só o logo e uma ação: sem links e sem botão Menu.", "Só o logo e uma ação: sem links e sem botão Menu.") },
              ]}
            />
            <SecaoCabecalhoSemItens />
          </div>
        ),
        estados: (
          <div className="space-y-6">
            <ListaVerificada
              itens={[
                t("Link: hover na cor da marca; página atual com sublinhado e cor (aria-current).", "Link: hover na cor da marca; página atual com sublinhado e cor (aria-current)."),
                t("Ações e busca: hover, anel de foco e toque do botão do DS.", "Ações e busca: hover, anel de foco e toque do botão do DS."),
                t("O foco do teclado dentro do header traz ele de volta quando está escondido.", "O foco do teclado dentro do header traz ele de volta quando está escondido."),
              ]}
            />
            {s.rolagem}
          </div>
        ),
        responsividade: s.celular,
        acessibilidade: (
          <div className="space-y-6">
            {s.acessibilidade}
            <ListaVerificada itens={[
              t("Busca: botão só com ícone, com nome (\"Buscar\") e dica ao passar o mouse.", "Busca: botão só com ícone, com nome (\"Buscar\") e dica ao passar o mouse."),
              t("Contato: o texto diz o canal; o ícone é decorativo.", "Contato: o texto diz o canal; o ícone é decorativo."),
            ]} />
          </div>
        ),
        "boas-praticas": s.uso,
        exemplos: (
          <div className="space-y-10">
            <div className="grid grid-cols-1 gap-6">
              <MolduraDoExemplo rotulo={t("Landing page de produto", "Landing page de produto")}><HeaderDeLanding completo={false} /></MolduraDoExemplo>
              <MolduraDoExemplo rotulo={t("O mesmo header · celular", "O mesmo header · celular")} className="max-w-sm"><HeaderDeLanding tela="celular" /></MolduraDoExemplo>
            </div>
            <SecaoCabecalhoDoSite />
          </div>
        ),
        especificacoes: s.tokens,
      }}
    />
  );
}

/* ── Aba Área administrativa ── */

function AbaAdmin() {
  const { t } = useI18n();
  return (
    <PartesDoComponente
      prefixo="header-global-admin"
      partes={{
        "visao-geral": (
          <>
            <TextoDaParte>
              <p>{t("Nas telas depois do login, o header global é a barra superior: branca, na largura toda, fixa no topo, acima do menu lateral e do conteúdo. À esquerda, a marca (e, se ajudar, o nome da área); à direita, o que a pessoa usa em toda tela: a busca do painel, as notificações e a conta.", "Nas telas depois do login, o header global é a barra superior: branca, na largura toda, fixa no topo, acima do menu lateral e do conteúdo. À esquerda, a marca (e, se ajudar, o nome da área); à direita, o que a pessoa usa em toda tela: a busca do painel, as notificações e a conta.")}</p>
              <p>{t("Peças:", "Peças:")} <Mono>BarraSuperiorDoPainel</Mono> <Mono>CampoDeBuscaGlobal</Mono> <Mono>BotaoDeNotificacoes</Mono> <Mono>MenuDaConta</Mono> · <Mono>ui/painel-shell.tsx</Mono></p>
            </TextoDaParte>
            <MolduraDoExemplo rotulo={t("Exemplo", "Exemplo")}><BarraDeExemplo /></MolduraDoExemplo>
          </>
        ),
        contextos: (
          <ContextosDeUso
            usar={[
              { icone: <Store />, titulo: t("Painéis de gestão", "Painéis de gestão"), texto: t("Todas as telas da área logada, com o menu lateral.", "Todas as telas da área logada, com o menu lateral.") },
              { icone: <ShoppingBag />, titulo: t("Área do cliente", "Área do cliente"), texto: t("Pedidos, perfil e mensagens depois do login.", "Pedidos, perfil e mensagens depois do login.") },
            ]}
            naoUsar={[
              t("Páginas públicas antes do login: use a aba Landing page.", "Páginas públicas antes do login: use a aba Landing page."),
              t("Título, trilha e ações de uma tela: ficam no cabeçalho interno (Estrutura de página › Cabeçalho interno).", "Título, trilha e ações de uma tela: ficam no cabeçalho interno (Estrutura de página › Cabeçalho interno)."),
            ]}
          />
        ),
        anatomia: (
          <AnatomiaInterativa largo
            rotulo={t("Computador", "Computador")}
            exemplo={<BarraDeExemplo />}
            partes={[
              { nome: t("Marca", "Marca"), descricao: t("Logo ou símbolo do produto.", "Logo ou símbolo do produto."), seletor: '[data-parte="marca"] img' },
              { nome: t("Nome da área", "Nome da área"), descricao: t("Opcional: diz em qual painel a pessoa está.", "Opcional: diz em qual painel a pessoa está."), seletor: '[data-parte="ambiente"]' },
              { nome: t("Busca do painel", "Busca do painel"), descricao: t("Abre a busca global (Ctrl + K).", "Abre a busca global (Ctrl + K)."), seletor: '[data-slot="busca-global"]' },
              { nome: t("Notificações", "Notificações"), descricao: t("Sino de 44 px com o contador de não lidas.", "Sino de 44 px com o contador de não lidas."), seletor: 'button:has([data-slot="contador-do-painel"])' },
              { nome: t("Conta", "Conta"), descricao: t("Avatar que abre o menu da conta.", "Avatar que abre o menu da conta."), seletor: '[aria-haspopup="menu"]' },
              { nome: t("Botão do menu", "Botão do menu"), descricao: t("Abaixo de 1024 px, à esquerda: abre o menu lateral numa gaveta.", "Abaixo de 1024 px, à esquerda: abre o menu lateral numa gaveta.") },
            ]}
          />
        ),
        atributos: (
          <TabelaDeAtributos
            legenda={t("Partes da barra superior", "Partes da barra superior")}
            atributos={[
              { prop: "BarraSuperiorDoPainel", nome: t("Barra", "Barra"), uso: "obrigatorio", descricao: t("A faixa: 64 px, branca, borda embaixo. Recebe as partes como filhos.", "A faixa: 64 px, branca, borda embaixo. Recebe as partes como filhos.") },
              { prop: t("logo (img)", "logo (img)"), nome: t("Marca", "Marca"), uso: "obrigatorio", descricao: t("Com o nome da marca no alt.", "Com o nome da marca no alt.") },
              { prop: "MenuDaConta", nome: t("Conta", "Conta"), uso: "obrigatorio", descricao: t("Nome, e-mail e os itens da conta.", "Nome, e-mail e os itens da conta.") },
              { prop: t("texto", "texto"), nome: t("Nome da área", "Nome da área"), uso: "opcional", descricao: t("Quando o produto tem mais de um painel.", "Quando o produto tem mais de um painel.") },
              { prop: "CampoDeBuscaGlobal", nome: t("Busca do painel", "Busca do painel"), uso: "opcional", descricao: t("placeholder, atalho e onAbrir.", "placeholder, atalho e onAbrir."), padrao: "Ctrl + K" },
              { prop: "BotaoDeNotificacoes", nome: t("Notificações", "Notificações"), uso: "opcional", descricao: t("naoLidas e indicador (número ou ponto).", "naoLidas e indicador (número ou ponto)."), padrao: "numero" },
              { prop: "Button (≡)", nome: t("Botão do menu", "Botão do menu"), uso: "condicional", descricao: t("Abaixo de 1024 px, quando há menu lateral.", "Abaixo de 1024 px, quando há menu lateral.") },
            ]}
          />
        ),
        variacoes: (
          <div className="grid grid-cols-1 gap-6">
            <MolduraDoExemplo rotulo={t("Completa: marca, área, busca, notificações e conta", "Completa: marca, área, busca, notificações e conta")}><BarraDeExemplo /></MolduraDoExemplo>
            <MolduraDoExemplo rotulo={t("Mínima: marca e conta", "Mínima: marca e conta")}><BarraDeExemplo completa={false} /></MolduraDoExemplo>
          </div>
        ),
        combinacoes: (
          <TabelaDeCombinacoes
            combinacoes={[
              { nome: t("Painel de uso diário", "Painel de uso diário"), atributos: ["CampoDeBuscaGlobal", "BotaoDeNotificacoes", "MenuDaConta"], quando: t("Muitas páginas e coisas que chegam (mensagens, pedidos).", "Muitas páginas e coisas que chegam (mensagens, pedidos).") },
              { nome: t("Área simples", "Área simples"), atributos: ["MenuDaConta"], quando: t("Poucas páginas e nada que chega: só a marca e a conta.", "Poucas páginas e nada que chega: só a marca e a conta.") },
            ]}
          />
        ),
        estados: (
          <div className="space-y-6">
            <ListaVerificada itens={[
              t("Busca: hover em --accent e anel de foco; Ctrl + K abre de qualquer lugar.", "Busca: hover em --accent e anel de foco; Ctrl + K abre de qualquer lugar."),
              t("Notificações: sem contador quando tudo está lido; número até 99, depois 99+; ou só um ponto.", "Notificações: sem contador quando tudo está lido; número até 99, depois 99+; ou só um ponto."),
              t("Conta: o menu abre embaixo do avatar e fecha com Esc ou clique fora.", "Conta: o menu abre embaixo do avatar e fecha com Esc ou clique fora."),
            ]} />
          </div>
        ),
        responsividade: (
          <div className="space-y-6">
            <TextoDaParte>
              <p>{t("A partir de 1024 px: marca, campo de busca, notificações e conta, com o menu lateral embaixo. Abaixo de 1024 px: o botão do menu entra à esquerda e abre o menu lateral numa gaveta; o nome da área sai. Onde o campo de busca não cabe, ele vai para o topo da gaveta (como neste design system), para nada ser cortado.", "A partir de 1024 px: marca, campo de busca, notificações e conta, com o menu lateral embaixo. Abaixo de 1024 px: o botão do menu entra à esquerda e abre o menu lateral numa gaveta; o nome da área sai. Onde o campo de busca não cabe, ele vai para o topo da gaveta (como neste design system), para nada ser cortado.")}</p>
            </TextoDaParte>
            <MolduraDoExemplo rotulo={t("Celular", "Celular")} className="max-w-sm"><BarraDeExemplo celular /></MolduraDoExemplo>
          </div>
        ),
        acessibilidade: (
          <ListaVerificada itens={[
            t("A barra é um <header>; o menu lateral é outro <nav>, com nome.", "A barra é um <header>; o menu lateral é outro <nav>, com nome."),
            t("Botões só com ícone (menu, lupa, sino) têm nome; o sino diz quantas não lidas.", "Botões só com ícone (menu, lupa, sino) têm nome; o sino diz quantas não lidas."),
            t("Áreas de toque de 44 × 44 px.", "Áreas de toque de 44 × 44 px."),
            t("O atalho da busca é anunciado (aria-keyshortcuts).", "O atalho da busca é anunciado (aria-keyshortcuts)."),
            t("O menu da conta prende o foco enquanto aberto e devolve ao avatar.", "O menu da conta prende o foco enquanto aberto e devolve ao avatar."),
            t("Contador em vermelho com texto branco: 4,66:1.", "Contador em vermelho com texto branco: 4,66:1."),
          ]} />
        ),
        "boas-praticas": (
          <BoasPraticas
            faca={[
              t("Mantenha a mesma barra em todas as telas da área.", "Mantenha a mesma barra em todas as telas da área."),
              t("Faça o sino somar os contadores do menu: o mesmo número tem o mesmo sentido.", "Faça o sino somar os contadores do menu: o mesmo número tem o mesmo sentido."),
              t("Deixe título, trilha e ações de cada tela para o cabeçalho interno.", "Deixe título, trilha e ações de cada tela para o cabeçalho interno."),
            ]}
            naoFaca={[
              t("Pôr ações da página (Novo, Exportar) na barra superior.", "Pôr ações da página (Novo, Exportar) na barra superior."),
              t("Repetir o menu da conta no menu lateral.", "Repetir o menu da conta no menu lateral."),
              t("Cortar o nome da marca em tela estreita: use o símbolo.", "Cortar o nome da marca em tela estreita: use o símbolo."),
            ]}
          />
        ),
        exemplos: (
          <div className="space-y-10">
            <MolduraDoExemplo rotulo={t("Painel completo (dados fictícios)", "Painel completo (dados fictícios)")}><PrototipoDoPainel /></MolduraDoExemplo>
            <MenuDaContaDocs />
          </div>
        ),
        especificacoes: (
          <ListaVerificada colunas={1} itens={[
            t("Altura 64 px; respiro lateral 12 px (16 px a partir de 640 px); espaço entre partes 8 px (12 px a partir de 640 px).", "Altura 64 px; respiro lateral 12 px (16 px a partir de 640 px); espaço entre partes 8 px (12 px a partir de 640 px)."),
            t("Superfície --card, borda de baixo --border.", "Superfície --card, borda de baixo --border."),
            t("Campo de busca com 40 px de altura, borda --input-borda, texto --text-body-sm.", "Campo de busca com 40 px de altura, borda --input-borda, texto --text-body-sm."),
            t("Sino e botão do menu com 44 × 44 px; contador em --primary com anel de 2 px.", "Sino e botão do menu com 44 × 44 px; contador em --primary com anel de 2 px."),
          ]} />
        ),
      }}
    />
  );
}

/** Página Header global, com as abas Landing page e Área administrativa. */
export function HeaderGlobalShowcase({ ancora }: { ancora?: string | null }) {
  const { t } = useI18n();
  const [aba, setAba] = useState<AbaDoHeaderGlobal>(() => abaDoHeaderGlobal(ancora) ?? "landing");
  useEffect(() => {
    const a = abaDoHeaderGlobal(ancora);
    if (a) setAba(a);
  }, [ancora]);
  return (
    <div id="header-global" className="scroll-mt-32 pb-16">
      <div className="space-y-6">
        <SectionHeader
          title={t("Header global", "Header global")}
          description={t("O header que se repete em todas as páginas. Antes do login, nos sites e landing pages; depois do login, a barra superior da área administrativa.", "O header que se repete em todas as páginas. Antes do login, nos sites e landing pages; depois do login, a barra superior da área administrativa.")}
        />
        <AbasDaPagina
          idBase="header-global"
          rotulo={t("Onde o header é usado", "Onde o header é usado")}
          abas={[
            { valor: "landing", rotulo: t("Landing page", "Landing page") },
            { valor: "admin", rotulo: t("Área administrativa", "Área administrativa") },
          ]}
          valor={aba}
          onChange={(v) => setAba(v as AbaDoHeaderGlobal)}
        />
      </div>
      <div id="header-global-painel" role="tabpanel" aria-labelledby={`header-global-aba-${aba}`} className="mt-10 outline-none">
        {aba === "landing" ? <AbaLanding /> : <AbaAdmin />}
      </div>
    </div>
  );
}
