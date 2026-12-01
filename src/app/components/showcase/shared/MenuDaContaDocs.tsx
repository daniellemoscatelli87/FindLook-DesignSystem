import React from "react";
import { LogOut, Settings } from "lucide-react";
import { useI18n } from "../../../i18n";
import { MenuDaConta, ItemDaConta } from "../../ui/menu-da-conta";
import { GradeDeCards, ItemDaGrade } from "../../ui/grade-de-cards";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { Callout, DataTable, Mono } from "./Guidance";

/**
 * Documentação do MenuDaConta: o menu do perfil que abre do avatar no cabeçalho do painel.
 * O mesmo arquivo nos dois DS (Dani Moscatelli e FindLook). Segue o padrão de documentação de componente do DS
 * (SectionBlock): quando usar e quando não usar, arquivo, componentes, exemplo ao vivo, variações,
 * estados, props, acessibilidade, como usar e faça/não faça.
 */

/** Subtítulo dentro de um bloco de componente (o mesmo estilo do "Como usar" do SectionBlock). */
function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h3 className="text-body-sm font-semibold text-foreground">{children}</h3>;
}

function Apoio({ children }: { children: React.ReactNode }) {
  return <p className="m-0 max-w-3xl text-body-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">{children}</p>;
}

export function MenuDaContaDocs() {
  const { t } = useI18n();
  const exemplos = [
    { titulo: t("Name and e-mail", "Nome e e-mail"), email: "ana@exemplo.com", nota: t("Short name and e-mail, the most common case.", "Nome e e-mail curtos, o caso mais comum.") },
    { titulo: t("Long e-mail", "E-mail longo"), email: "ana.oliveira.relacionamento.com.clientes@exemplo-de-empresa.com.br", nota: t("The menu grows up to 320 px; beyond that, the e-mail ends in an ellipsis and screen readers still read it all.", "O menu cresce até 320 px; passando disso, o e-mail termina em reticências e o leitor de tela lê o texto inteiro.") },
  ];
  return (
    <SectionBlock
      id="menu-da-conta"
      titulo={t("Account menu", "Menu da conta")}
      quando={t(
        "Use it for the menu that opens from the avatar in the panel header, always on the right. It is the DS balloon (tooltip type 6): white, thin border, the bordered arrow pointing at the avatar. At the top, a light grey header with the person's name and e-mail as plain text, never links; below it, the list of account actions, each with its icon, with no dividers. Sign out stays neutral, like the other actions. Don't use it for other menus (that is the DropdownMenu) and don't build an account menu by hand.",
        "Use para o menu que abre do avatar no cabeçalho do painel, sempre à direita. Ele é o balão do DS (tooltip tipo 6): branco, borda fina e a seta com borda apontando para o avatar. No topo, um cabeçalho cinza claro com o nome e o e-mail da pessoa, como texto, nunca link; embaixo, a lista das ações da conta, cada uma com seu ícone, sem divisórias. O Sair fica neutro, como as outras ações. Não use para outros menus (isso é o DropdownMenu) nem monte um menu da conta à mão.",
      )}
      arquivo="ui/menu-da-conta.tsx · ui/painel-shell.tsx (GatilhoDaConta)"
      nomes={["MenuDaConta", "CabecalhoDaConta", "ItemDaConta", "SeparadorDaConta"]}
      api={`import { MenuDaConta, ItemDaConta, SeparadorDaConta } from "@/app/components/ui/menu-da-conta";

<MenuDaConta nome={perfil.nome} email={perfil.email} foto={perfil.foto}>
  <ItemDaConta icone={<Settings />} asChild>
    <a href="/configuracoes/">Configurações</a>
  </ItemDaConta>
  <ItemDaConta icone={<LogOut />} onSelect={sair}>Sair</ItemDaConta>
</MenuDaConta>`}
      faca={[
        t("Use it for the account menu in the panel header, always on the right.", "Use para o menu da conta no cabeçalho do painel, sempre à direita."),
        t("Put the account actions with a Lucide icon each: Settings (gear), Sign out (log-out).", "Coloque as ações da conta com um ícone Lucide cada: Configurações (engrenagem), Sair (porta com seta)."),
        t("Add the format-detection meta tag to the page.", "Acrescente a meta format-detection na página."),
      ]}
      naoFaca={[
        t("Don't make the name or the e-mail a link, a button or something to tap.", "Não transforme o nome ou o e-mail em link, botão ou algo para tocar."),
        t("Don't paint Sign out red: it is not a deletion.", "Não pinte o Sair de vermelho: não é uma exclusão."),
        t("Don't put lines between the header and the actions or between actions: groups are separated by space.", "Não ponha linhas entre o cabeçalho e as ações nem entre as ações: grupos se separam por espaço."),
        t("Don't build an account menu by hand with DropdownMenuLabel in a product.", "Não monte um menu da conta à mão com DropdownMenuLabel no produto."),
      ]}
    >
      <GradeDeCards className="gap-4 md:grid-cols-2">
        {exemplos.map((ex) => (
          <ItemDaGrade key={ex.email}>
            <ShowcaseCard className="h-full" rotulo={ex.titulo}>
              <div className="flex items-center justify-end rounded-lg border border-border bg-card px-3 py-2" data-demo="menu-da-conta">
                <MenuDaConta nome="Ana Oliveira" email={ex.email}>
                  <ItemDaConta icone={<Settings />}>{t("Settings", "Configurações")}</ItemDaConta>
                  <ItemDaConta icone={<LogOut />}>{t("Sign out", "Sair")}</ItemDaConta>
                </MenuDaConta>
              </div>
              <p className="mt-3 text-label text-muted-foreground">{ex.nota}</p>
            </ShowcaseCard>
          </ItemDaGrade>
        ))}
      </GradeDeCards>

      <div className="space-y-2">
        <Subtitulo>{t("Variations", "Variações")}</Subtitulo>
        <Apoio>{t(
          "The light grey header takes the name and, below it, the e-mail and/or another support line (detalhe: role, store). The trigger shows the photo (or the initials) and, from 640 px, the name and the role (papel); a product can pass its own trigger (gatilho). Width: at least 224 px, growing up to 320 px. Actions can be split into groups with SeparadorDaConta, which adds 8 px of space and no line.",
          "O cabeçalho cinza claro leva o nome e, embaixo, o e-mail e/ou outra linha de apoio (detalhe: papel, loja). O gatilho mostra a foto (ou as iniciais) e, a partir de 640 px, o nome e o papel; um produto pode passar um gatilho próprio (gatilho). Largura: no mínimo 224 px, crescendo até 320 px. As ações podem ser separadas em grupos com o SeparadorDaConta, que dá 8 px de espaço, sem linha.",
        )}</Apoio>
      </div>

      <Subtitulo>{t("States", "Estados")}</Subtitulo>
      <DataTable
        head={[t("State", "Estado"), t("What happens", "O que acontece")]}
        rows={[
          [t("Trigger, hover", "Gatilho, hover"), t("Light grey background, never pink.", "Fundo cinza claro, nunca rosa.")],
          [t("Open", "Aberto"), t("The balloon opens below the trigger, aligned to its right edge (align=\"end\"), with the arrow pointing at the centre of the avatar (not of the whole button); fade and zoom with the DS motion, none with reduced motion.", "O balão abre embaixo do gatilho, alinhado à borda direita dele (align=\"end\"), com a seta apontando para o centro do avatar (não do botão inteiro); entra com fade e zoom do DS, sem animação com menos movimento.")],
          [t("Action highlighted (mouse or keyboard)", "Ação em destaque (mouse ou teclado)"), t("Light grey background (--accent); with the keyboard, also the DS focus ring.", "Fundo cinza claro (--accent); pelo teclado, também o anel de foco do DS.")],
          [t("Action disabled", "Ação desativada"), t("disabled: lighter (50%) and does not respond to clicks.", "disabled: mais clara (50%) e não responde ao clique.")],
          [t("Closed after a tap or click", "Fechado depois de toque ou clique"), t("The trigger is not left marked: no red focus ring.", "O gatilho não fica marcado: sem o anel vermelho de foco.")],
          [t("Closed with the keyboard (Esc)", "Fechado pelo teclado (Esc)"), t("Focus returns to the trigger, with the ring.", "O foco volta ao gatilho, com o anel.")],
          [t("Long e-mail", "E-mail longo"), t("Ends in an ellipsis at 320 px; the full text stays in the page.", "Termina em reticências nos 320 px; o texto inteiro continua na página.")],
        ]}
      />

      <DataTable
        head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
        rows={[
          [<Mono>nome</Mono>, t("Required: the person's name (top of the menu and trigger).", "Obrigatório: o nome da pessoa (topo do menu e gatilho).")],
          [<Mono>email · detalhe</Mono>, t("The e-mail as text, and another support line (role, store).", "O e-mail como texto, e outra linha de apoio (papel, loja).")],
          [<Mono>foto · papel · rotuloDoGatilho · classeDoGatilho</Mono>, t("The trigger: photo (without it, the initials), role next to the name, its name for screen readers and its class.", "O gatilho: foto (sem ela, as iniciais), papel ao lado do nome, o nome dele para o leitor de tela e a classe dele.")],
          [<Mono>gatilho</Mono>, t("Your own trigger instead of GatilhoDaConta (it must accept ref and events, like a <button>). The arrow points at the element marked data-avatar inside it (without the mark, at its first element).", "Um gatilho próprio no lugar do GatilhoDaConta (precisa aceitar ref e eventos, como um <button>). A seta aponta para o elemento marcado com data-avatar dentro dele (sem a marca, para o primeiro elemento).")],
          [<Mono>aberto · onAbertoChange · align</Mono>, t("Open and close from outside, if needed; align (default end) and the other DropdownMenuContent props.", "Abre e fecha controlado de fora, se precisar; align (padrão end) e as outras props do DropdownMenuContent.")],
          [<Mono>ItemDaConta</Mono>, t("icone (Lucide, 16 px, grey) and the DropdownMenuItem props (onSelect, disabled, asChild). With asChild, the icon goes inside the child link, such as the product's router link.", "icone (Lucide, 16 px, cinza) e as props do DropdownMenuItem (onSelect, disabled, asChild). Com asChild, o ícone entra dentro do link filho, como o link do roteador do produto.")],
          [<Mono>SeparadorDaConta · CabecalhoDaConta</Mono>, t("8 px of space between groups of actions (no line); the light grey header with the name and e-mail on its own, for those who build the menu another way.", "8 px de espaço entre grupos de ações (sem linha); o cabeçalho cinza claro com o nome e o e-mail sozinho, para quem monta o menu de outro jeito.")],
        ]}
      />

      <div className="space-y-2">
        <Subtitulo>{t("In plain HTML pages", "Em páginas de HTML puro")}</Subtitulo>
        <Apoio>{t(
          "The account menu has no plain HTML class: it only exists in React, because opening, closing and the keyboard come from the menu's behaviour. Every page that uses it should also have, in <head>: <meta name=\"format-detection\" content=\"telephone=no, email=no, address=no, date=no\">. This site already has it.",
          "O menu da conta não tem classe de HTML puro: ele só existe em React, porque abrir, fechar e o teclado vêm do comportamento do menu. Toda página que usa o menu deve ter também, no <head>: <meta name=\"format-detection\" content=\"telephone=no, email=no, address=no, date=no\">. Este site já tem.",
        )}</Apoio>
      </div>

      <Callout title={t("Accessibility", "Acessibilidade")}>
        <ul className="m-0 list-disc space-y-1 pl-5">
          <li>{t("Name and e-mail are text, never a link: no underline, no link colour, not focusable, nothing happens on tap. On the iPhone, Safari turns e-mails, phone numbers and addresses into links by itself; the header cancels those links (inherited colour, no underline, no tap).", "Nome e e-mail são texto, nunca link: sem sublinhado, sem cor de link, sem foco, nada acontece ao tocar. No iPhone, o Safari transforma e-mails, telefones e endereços em links sozinho; o cabeçalho anula esses links (cor herdada, sem sublinhado, sem toque).")}</li>
          <li>{t("The cut e-mail stays whole in the page for screen readers; name and e-mail have translate=\"no\".", "O e-mail cortado continua inteiro na página para o leitor de tela; nome e e-mail têm translate=\"no\".")}</li>
          <li>{t("Keyboard: Enter or Space opens, the arrows, Home and End move between actions, Esc closes. After a tap or click the trigger is not left marked; with the keyboard, focus returns with the ring (WCAG 2.4.7).", "Teclado: Enter ou Espaço abre, as setas, Home e End passam pelas ações, Esc fecha. Depois de tocar, o gatilho não fica marcado; pelo teclado, o foco volta com o anel (WCAG 2.4.7).")}</li>
          <li>{t("The trigger's name for screen readers is hidden text that includes the visible name (WCAG 2.5.3).", "O nome do gatilho para o leitor de tela é um texto escondido que inclui o nome visível (WCAG 2.5.3).")}</li>
          <li>{t("Actions are 40 px tall with a mouse and 44 px on touch screens and phones (WCAG 2.5.8 and the DS phone rule).", "As ações têm 40 px de altura no mouse e 44 px em telas de toque e no celular (WCAG 2.5.8 e a regra do celular do DS).")}</li>
          <li>{t("Header contrast: the e-mail in --muted-foreground on --muted stays above 4.5:1; the arrow is decorative (aria-hidden).", "Contraste do cabeçalho: o e-mail em --muted-foreground sobre o --muted fica acima de 4,5:1; a seta é decorativa (aria-hidden).")}</li>
          <li>{t("The iPhone's automatic links can't be reproduced in a desktop browser: the protection was checked in the code and in Chrome, not on an iPhone.", "Os links automáticos do iPhone não aparecem no navegador do computador: a proteção foi conferida no código e no Chrome, não num iPhone.")}</li>
        </ul>
      </Callout>
    </SectionBlock>
  );
}
