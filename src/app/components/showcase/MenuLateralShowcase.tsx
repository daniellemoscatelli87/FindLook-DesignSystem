import React, { useState } from "react";
import { BookOpen, CalendarCheck, ClipboardList, House, Inbox, LayoutDashboard, Mail, Package, Settings, Users } from "lucide-react";
import { useI18n } from "../../i18n";
import {
  MenuLateralProvider, MenuLateral, NavDoMenu, TopoDoMenu, ItemDoMenu, GrupoDoMenu, DivisorDoMenu, CardDeAjuda,
} from "../ui/painel-shell";
import { SectionHeader } from "./shared/SectionHeader";
import { Mono } from "./shared/Guidance";
import {
  PartesDoComponente, TextoDaParte, MolduraDoExemplo, ContextosDeUso, AnatomiaInterativa, TabelaDeAtributos, ListaVerificada,
  TabelaDeCombinacoes, BoasPraticas,
} from "./shared/DocDeComponente";
import { PrototipoDoPainel } from "./PainelTemplates";
import { SecaoMenuEBarraDoPainel } from "./OverlaysShowcase";

/*
 * Página Componentes › Navegação › Menu lateral: o menu das telas depois do login, com as 12 partes das páginas de
 * componente. Peças de ui/painel-shell.tsx. Nomes dos exemplos fictícios.
 */

type Pagina = "inicio" | "catalogo" | "pedidos" | "clientes" | "agenda" | "relatorios" | "ajustes";

/** Menu de exemplo: grupos, contador, grupo que abre e fecha, divisor e card de ajuda. */
function MenuDeExemplo({ recolhido, comAjuda = true, comGrupo = true }: { recolhido?: boolean; comAjuda?: boolean; comGrupo?: boolean }) {
  const { t } = useI18n();
  const [ativo, setAtivo] = useState<Pagina>("catalogo");
  const item = (p: Pagina, icone: React.ReactNode, rotulo: string, contador?: number) => (
    <ItemDoMenu key={p} href={`#${p}`} icone={icone} ativo={ativo === p} contador={contador} rotuloContador={t("novos", "novos")} onClick={(e) => { e.preventDefault(); setAtivo(p); }}>
      {rotulo}
    </ItemDoMenu>
  );
  return (
    <MenuLateralProvider padrao={!!recolhido}>
      <div className="flex h-[36rem] bg-background">
        <MenuLateral aria-label={t("Menu lateral (exemplo)", "Menu lateral (exemplo)")} midia="(min-width: 0px)" className="h-full">
          <TopoDoMenu rotuloRecolher={t("Recolher menu", "Recolher menu")} rotuloExpandir={t("Expandir menu", "Expandir menu")} />
          <NavDoMenu aria-label={t("Páginas do painel (exemplo)", "Páginas do painel (exemplo)")}>
            <GrupoDoMenu>
              {item("inicio", <House />, t("Início", "Início"))}
              {item("catalogo", <Package />, t("Itens do catálogo", "Itens do catálogo"))}
              {item("pedidos", <Inbox />, t("Pedidos", "Pedidos"), 4)}
            </GrupoDoMenu>
            {comGrupo && (
              <GrupoDoMenu expansivel padraoAberto titulo={t("Clientes", "Clientes")} icone={<Users />} contador={2} rotuloContador={t("novos", "novos")} className="mt-1">
                {item("clientes", null, t("Lista de clientes", "Lista de clientes"), 2)}
                {item("agenda", null, t("Agendamentos", "Agendamentos"))}
              </GrupoDoMenu>
            )}
            <DivisorDoMenu />
            <GrupoDoMenu titulo={t("Gestão", "Gestão")}>
              {item("relatorios", <ClipboardList />, t("Relatórios", "Relatórios"))}
              {item("ajustes", <Settings />, t("Configurações", "Configurações"))}
            </GrupoDoMenu>
          </NavDoMenu>
          {comAjuda && <div className="mt-auto p-3"><CardDeAjuda titulo={t("Precisa de ajuda?", "Precisa de ajuda?")} texto={t("Veja a central de ajuda", "Veja a central de ajuda")} href="#ajuda" /></div>}
        </MenuLateral>
        <div className="flex-1 p-6 text-body-sm text-muted-foreground">{t("Conteúdo da página", "Conteúdo da página")}</div>
      </div>
    </MenuLateralProvider>
  );
}

export function MenuLateralShowcase() {
  const { t } = useI18n();
  return (
    <div id="menu-lateral" className="scroll-mt-32 pb-16">
      <SectionHeader
        title={t("Menu lateral", "Menu lateral")}
        description={t("O menu das telas depois do login: as páginas da área, em grupos, sempre no mesmo lugar, à esquerda.", "O menu das telas depois do login: as páginas da área, em grupos, sempre no mesmo lugar, à esquerda.")}
      />
      <PartesDoComponente
        prefixo="menu-lateral"
        partes={{
          "visao-geral": (
            <>
              <TextoDaParte>
                <p>{t("O menu lateral lista as páginas da área logada e marca onde a pessoa está. Fica abaixo da barra superior (Header global › Área administrativa), à esquerda, e empurra o conteúdo: nunca o cobre. No computador, pode ser recolhido para só os ícones; no celular e no tablet, abre como gaveta.", "O menu lateral lista as páginas da área logada e marca onde a pessoa está. Fica abaixo da barra superior (Header global › Área administrativa), à esquerda, e empurra o conteúdo: nunca o cobre. No computador, pode ser recolhido para só os ícones; no celular e no tablet, abre como gaveta.")}</p>
                <p>{t("Peças:", "Peças:")} <Mono>MenuLateralProvider</Mono> <Mono>MenuLateral</Mono> <Mono>TopoDoMenu</Mono> <Mono>NavDoMenu</Mono> <Mono>GrupoDoMenu</Mono> <Mono>ItemDoMenu</Mono> <Mono>DivisorDoMenu</Mono> <Mono>CardDeAjuda</Mono> · <Mono>ui/painel-shell.tsx</Mono></p>
              </TextoDaParte>
              <MolduraDoExemplo rotulo={t("Exemplo", "Exemplo")}><MenuDeExemplo /></MolduraDoExemplo>
            </>
          ),
          contextos: (
            <ContextosDeUso
              usar={[
                { icone: <LayoutDashboard />, titulo: t("Painéis com muitas páginas", "Painéis com muitas páginas"), texto: t("Mais de 4 destinos, usados todo dia.", "Mais de 4 destinos, usados todo dia.") },
                { icone: <BookOpen />, titulo: t("Áreas com seções", "Áreas com seções"), texto: t("Páginas que se agrupam naturalmente (Clientes › Lista, Agendamentos).", "Páginas que se agrupam naturalmente (Clientes › Lista, Agendamentos).") },
              ]}
              naoUsar={[
                t("Sites públicos e landing pages: use o header global.", "Sites públicos e landing pages: use o header global."),
                t("Trocar conteúdo dentro de uma página: use as abas da página.", "Trocar conteúdo dentro de uma página: use as abas da página."),
              ]}
            />
          ),
          anatomia: (
            <AnatomiaInterativa
              exemplo={<MenuDeExemplo />}
              partes={[
                { nome: t("Botão recolher", "Botão recolher"), descricao: t("≡ Menu no topo: recolhe para 64 px e expande para 240 px.", "≡ Menu no topo: recolhe para 64 px e expande para 240 px."), seletor: '[aria-controls]' },
                { nome: t("Item", "Item"), descricao: t("Ícone e nome; a página atual no rosa do selecionado.", "Ícone e nome; a página atual no rosa do selecionado."), seletor: '[data-slot="item-do-menu"][aria-current="page"]' },
                { nome: t("Contador", "Contador"), descricao: t("Novidades daquela página (pedidos, mensagens).", "Novidades daquela página (pedidos, mensagens)."), seletor: '[data-slot="contador-do-painel"]' },
                { nome: t("Grupo que abre", "Grupo que abre"), descricao: t("Ícone, nome, contador e seta; os itens numa linha-guia.", "Ícone, nome, contador e seta; os itens numa linha-guia."), seletor: 'button[aria-expanded]' },
                { nome: t("Divisor", "Divisor"), descricao: t("Separa blocos de páginas.", "Separa blocos de páginas."), seletor: '[data-slot="divisor-do-menu"]' },
                { nome: t("Card de ajuda", "Card de ajuda"), descricao: t("No pé: o caminho para a central de ajuda.", "No pé: o caminho para a central de ajuda."), seletor: 'a[href="#ajuda"]' },
              ]}
            />
          ),
          atributos: (
            <TabelaDeAtributos
              legenda={t("Atributos do menu lateral", "Atributos do menu lateral")}
              atributos={[
                { prop: "ItemDoMenu", nome: t("Item", "Item"), uso: "obrigatorio", descricao: t("href, nome e ativo. O ícone é obrigatório no primeiro nível.", "href, nome e ativo. O ícone é obrigatório no primeiro nível.") },
                { prop: "icone", nome: t("Ícone", "Ícone"), uso: "condicional", descricao: t("Obrigatório nos itens de primeiro nível (o menu recolhido mostra só ele); opcional dentro de um grupo.", "Obrigatório nos itens de primeiro nível (o menu recolhido mostra só ele); opcional dentro de um grupo.") },
                { prop: "contador", nome: t("Contador", "Contador"), uso: "opcional", descricao: t("Número de novidades; 0 esconde. rotuloContador diz como é lido.", "Número de novidades; 0 esconde. rotuloContador diz como é lido."), padrao: t("novos", "novos") },
                { prop: "GrupoDoMenu", nome: t("Grupo", "Grupo"), uso: "opcional", descricao: t("Com titulo, um título; com expansivel, abre e fecha.", "Com titulo, um título; com expansivel, abre e fecha.") },
                { prop: "TopoDoMenu", nome: t("Botão recolher", "Botão recolher"), uso: "opcional", descricao: t("Só aparece onde o menu pode recolher.", "Só aparece onde o menu pode recolher.") },
                { prop: "DivisorDoMenu", nome: t("Divisor", "Divisor"), uso: "opcional", descricao: t("Linha entre blocos.", "Linha entre blocos.") },
                { prop: "CardDeAjuda", nome: t("Card de ajuda", "Card de ajuda"), uso: "opcional", descricao: t("titulo, texto e href.", "titulo, texto e href.") },
                { prop: "chave", nome: t("Escolha guardada", "Escolha guardada"), uso: "opcional", descricao: t("Chave do provider: guarda recolhido ou expandido por painel.", "Chave do provider: guarda recolhido ou expandido por painel.") },
                { prop: "grudarAbaixoDe", nome: t("Grudar abaixo de", "Grudar abaixo de"), uso: "condicional", descricao: t("Em página que rola inteira: altura da barra superior (64).", "Em página que rola inteira: altura da barra superior (64).") },
                { prop: "as", nome: t("Link do roteador", "Link do roteador"), uso: "condicional", descricao: t("Em produto com roteador próprio.", "Em produto com roteador próprio."), padrao: "a" },
              ]}
            />
          ),
          variacoes: (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <MolduraDoExemplo rotulo={t("Expandido (240 px)", "Expandido (240 px)")}><MenuDeExemplo /></MolduraDoExemplo>
              <MolduraDoExemplo rotulo={t("Recolhido (64 px, dica ao passar o mouse)", "Recolhido (64 px, dica ao passar o mouse)")}><MenuDeExemplo recolhido /></MolduraDoExemplo>
            </div>
          ),
          combinacoes: (
            <TabelaDeCombinacoes
              combinacoes={[
                { nome: t("Simples", "Simples"), atributos: ["ItemDoMenu", "icone"], quando: t("Até 7 páginas, sem grupos.", "Até 7 páginas, sem grupos.") },
                { nome: t("Com grupos", "Com grupos"), atributos: ["GrupoDoMenu titulo", "DivisorDoMenu"], quando: t("Blocos de páginas com título.", "Blocos de páginas com título.") },
                { nome: t("Com grupos que abrem", "Com grupos que abrem"), atributos: ["GrupoDoMenu expansivel", "contador"], quando: t("Muitas páginas; o grupo soma os contadores dos itens.", "Muitas páginas; o grupo soma os contadores dos itens.") },
                { nome: t("Com ajuda", "Com ajuda"), atributos: ["CardDeAjuda"], quando: t("Áreas usadas por quem está começando.", "Áreas usadas por quem está começando.") },
              ]}
            />
          ),
          estados: (
            <div className="space-y-6">
              <ListaVerificada itens={[
                t("Item: padrão em cinza; hover em --accent; página atual em --primary-suave com --primary-text, também no hover.", "Item: padrão em cinza; hover em --accent; página atual em --primary-suave com --primary-text, também no hover."),
                t("Recolhido: só ícones, com o nome como dica ao lado; o contador vira um ponto.", "Recolhido: só ícones, com o nome como dica ao lado; o contador vira um ponto."),
                t("Grupo fechado com a página atual dentro: o grupo aparece ativo.", "Grupo fechado com a página atual dentro: o grupo aparece ativo."),
                t("Recolher e expandir animam a largura; com movimento reduzido, a troca é instantânea.", "Recolher e expandir animam a largura; com movimento reduzido, a troca é instantânea."),
              ]} />
              <SecaoMenuEBarraDoPainel />
            </div>
          ),
          responsividade: (
            <TextoDaParte>
              <p>{t("A partir de 1024 px: coluna fixa à esquerda, com 240 px expandida ou 64 px recolhida. Abaixo de 1024 px: a coluna sai; o botão do menu na barra superior abre os mesmos itens numa gaveta pela esquerda (SidePanel side=\"left\"), sempre expandidos, com itens de 44 px para o toque.", "A partir de 1024 px: coluna fixa à esquerda, com 240 px expandida ou 64 px recolhida. Abaixo de 1024 px: a coluna sai; o botão do menu na barra superior abre os mesmos itens numa gaveta pela esquerda (SidePanel side=\"left\"), sempre expandidos, com itens de 44 px para o toque.")}</p>
            </TextoDaParte>
          ),
          acessibilidade: (
            <ListaVerificada itens={[
              t("O menu é um <aside> com nome e as páginas ficam num <nav> com nome.", "O menu é um <aside> com nome e as páginas ficam num <nav> com nome."),
              t("Página atual com aria-current=\"page\" (cor e fundo, nunca só cor).", "Página atual com aria-current=\"page\" (cor e fundo, nunca só cor)."),
              t("Botão recolher com aria-expanded e aria-controls.", "Botão recolher com aria-expanded e aria-controls."),
              t("Recolhido, cada item mantém nome e contador para leitores de tela.", "Recolhido, cada item mantém nome e contador para leitores de tela."),
              t("Grupos que abrem têm aria-expanded.", "Grupos que abrem têm aria-expanded."),
              t("Itens de 44 px na gaveta; 36 px na coluna fixa, com mouse.", "Itens de 44 px na gaveta; 36 px na coluna fixa, com mouse."),
            ]} />
          ),
          "boas-praticas": (
            <BoasPraticas
              faca={[
                t("Ordene pelo uso: o mais usado vem primeiro.", "Ordene pelo uso: o mais usado vem primeiro."),
                t("Dê a todo item de primeiro nível um ícone da mesma família.", "Dê a todo item de primeiro nível um ícone da mesma família."),
                t("Use o mesmo nome no menu, na trilha e no título da página.", "Use o mesmo nome no menu, na trilha e no título da página."),
                t("Guarde a escolha de recolher por painel (chave).", "Guarde a escolha de recolher por painel (chave)."),
              ]}
              naoFaca={[
                t("Pôr ações (Novo, Exportar) no menu: elas vão no cabeçalho interno.", "Pôr ações (Novo, Exportar) no menu: elas vão no cabeçalho interno."),
                t("Pôr grupo dentro de grupo.", "Pôr grupo dentro de grupo."),
                t("Cobrir o conteúdo com o menu fixo.", "Cobrir o conteúdo com o menu fixo."),
              ]}
            />
          ),
          exemplos: <MolduraDoExemplo rotulo={t("Painel completo (dados fictícios)", "Painel completo (dados fictícios)")}><PrototipoDoPainel /></MolduraDoExemplo>,
          especificacoes: (
            <ListaVerificada colunas={1} itens={[
              t("Largura de 240 px expandido e 64 px recolhido; superfície --sidebar com borda à direita.", "Largura de 240 px expandido e 64 px recolhido; superfície --sidebar com borda à direita."),
              t("Item: texto --text-body-sm, ícone de 16 px, raio --radius-sm, 36 px de altura (44 px na gaveta).", "Item: texto --text-body-sm, ícone de 16 px, raio --radius-sm, 36 px de altura (44 px na gaveta)."),
              t("Ativo: --primary-suave e --primary-text. Hover: --accent.", "Ativo: --primary-suave e --primary-text. Hover: --accent."),
              t("Contador: ContadorDoPainel em --primary com texto branco.", "Contador: ContadorDoPainel em --primary com texto branco."),
              t("Movimento: largura com --duration-normal e --ease-in-out; desligado com movimento reduzido.", "Movimento: largura com --duration-normal e --ease-in-out; desligado com movimento reduzido."),
            ]} />
          ),
        }}
      />
    </div>
  );
}
