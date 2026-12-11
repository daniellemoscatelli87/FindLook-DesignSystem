import React from "react";
import { Archive, Download, FileSpreadsheet, Link2, Trash2 } from "lucide-react";
import { useI18n } from "../../../i18n";
import { BotaoMaisAcoes, type AcaoDaLista } from "../../ui/mais-acoes";
import { SectionBlock } from "./SectionBlock";
import { DataTable, Mono } from "./Guidance";

/*
 * Documentação do BotaoMaisAcoes e da JanelaDeAcoes (ui/mais-acoes.tsx). O mesmo arquivo nos dois design systems;
 * marca escolhe os exemplos. Os exemplos são fictícios.
 */
export type Marca = "dm" | "fl";

function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</p>;
}

export function SecaoMaisAcoes({ marca }: { marca: Marca }) {
  const { t } = useI18n();
  const acoes: AcaoDaLista[] = marca === "fl"
    ? [
        { rotulo: "Exportar lista", icone: <Download /> },
        { rotulo: "Importar planilha", icone: <FileSpreadsheet /> },
        { rotulo: "Arquivar esgotadas", icone: <Archive /> },
        { rotulo: "Excluir rascunhos", icone: <Trash2 />, destrutiva: true, confirmacao: { titulo: "Excluir os rascunhos?", descricao: "Os rascunhos somem da sua lista e não podem ser recuperados.", confirmar: "Excluir rascunhos" } },
      ]
    : [
        { rotulo: t("Export", "Exportar"), icone: <Download /> },
        { rotulo: t("Copy the form link", "Copiar o link do formulário"), icone: <Link2 /> },
        { rotulo: t("Archive closed ones", "Arquivar encerradas"), icone: <Archive /> },
        { rotulo: t("Delete drafts", "Excluir rascunhos"), icone: <Trash2 />, destrutiva: true, confirmacao: { titulo: t("Delete the drafts?", "Excluir os rascunhos?"), descricao: t("The drafts leave your list and cannot be recovered.", "Os rascunhos saem da sua lista e não podem ser recuperados."), confirmar: t("Delete drafts", "Excluir rascunhos") } },
      ];
  const textos = { dica: t("↑ ↓ to move · Enter to choose · Esc to close", "↑ ↓ para andar · Enter para escolher · Esc para fechar"), cancelar: t("Cancel", "Cancelar") };
  const rotulo = t("More actions", "Mais ações");
  const descricao = t("Actions of the page (example)", "Ações da página (exemplo)");

  return (
    <SectionBlock
      id="mais-acoes"
      titulo={t("More actions", "Mais ações")}
      quando={t(
        "The extra actions of a page or of a large area, in a window in the style of the DS search: export, import, archive, delete in bulk. The button has the three dots, the DS sign for more actions. The page header uses it at the top and in the floating bar of phone and tablet. For the actions of one card, one list row or one table row, use the Actions button (a menu attached to the item).",
        "As ações complementares de uma página ou de uma área grande, numa janela no estilo da busca do DS: exportar, importar, arquivar, excluir em lote. O botão tem os três pontinhos, o sinal de mais ações do DS. O cabeçalho da página usa este botão no topo e na barra flutuante do celular e do tablet. Para as ações de um card, de uma linha de lista ou de tabela, use o Botão de ações (um menu preso ao próprio item).",
      )}
      arquivo="src/app/components/ui/mais-acoes.tsx"
      nomes={["BotaoMaisAcoes", "JanelaDeAcoes", "Dialog", "Command", "AlertDialog", "Button"]}
      api={`import { BotaoMaisAcoes, JanelaDeAcoes } from "@/components/ui/mais-acoes";

<BotaoMaisAcoes
  acoes={[
    { rotulo: "Exportar lista", icone: <Download />, onSelect: exportar },
    { rotulo: "Ver relatório", icone: <FileText />, href: "/relatorio" },        // link (componenteDeLink para o do produto)
    { rotulo: "Excluir rascunhos", icone: <Trash2 />, destrutiva: true, onSelect: excluir,
      confirmacao: { titulo: "Excluir os rascunhos?", descricao: "Não dá para desfazer.", confirmar: "Excluir" } },
  ]}
  forma="botao"          // "botao" (padrão) | "icone" | "redondo" (barras flutuantes)
  rotulo="Mais ações"    // texto do botão e título da janela
  descricao="Ações da página Peças"   // para leitores de tela
/>

// Com outro gatilho: a janela sozinha, controlada.
<JanelaDeAcoes aberta={aberta} onAbertaChange={setAberta} acoes={acoes} gatilho={refDoGatilho} />`}
      faca={[
        t("Use it for the actions of the whole page or of a large area that do not fit in two buttons.", "Use para as ações da página toda ou de uma área grande que não cabem em dois botões."),
        t("Use a janela sozinha (JanelaDeAcoes) nos três pontinhos de cada registro da tabela mestre, com o nome do registro no título.", "Use a janela sozinha (JanelaDeAcoes) nos três pontinhos de cada registro da tabela mestre, com o nome do registro no título."),
        t("Short verbs with an icon: Export, Import, Archive, Delete.", "Verbos curtos com ícone: Exportar, Importar, Arquivar, Excluir."),
        t("Destructive actions last, with confirmacao.", "Ações destrutivas por último, com confirmacao."),
      ]}
      naoFaca={[
        t("Usar num card ou numa linha de lista: ali o Botão de ações abre um menu junto do item.", "Usar num card ou numa linha de lista: ali o Botão de ações abre um menu junto do item."),
        t("A window with a single action: show the action as a button.", "Uma janela com uma ação só: mostre a ação como botão."),
        t("Put the main action of the page inside the window.", "Pôr a ação principal da página dentro da janela."),
      ]}
    >
      <div>
        <Rotulo>{t("The three forms (open them)", "As três formas (abra para ver)")}</Rotulo>
        <div className="flex flex-wrap items-center gap-6 rounded-xl border border-border bg-background p-6">
          <div className="flex flex-col items-start gap-2">
            <BotaoMaisAcoes acoes={acoes} rotulo={rotulo} descricao={descricao} textos={textos} />
            <Mono>forma="botao"</Mono>
          </div>
          <div className="flex flex-col items-start gap-2">
            <BotaoMaisAcoes acoes={acoes} forma="icone" rotulo={rotulo} descricao={descricao} textos={textos} />
            <Mono>forma="icone"</Mono>
          </div>
          <div className="flex flex-col items-start gap-2">
            <BotaoMaisAcoes acoes={acoes} forma="redondo" rotulo={rotulo} descricao={descricao} textos={textos} />
            <Mono>forma="redondo"</Mono>
          </div>
        </div>
      </div>

      <DataTable
        head={[t("Component", "Componente"), t("Where", "Onde"), t("How it opens", "Como abre")]}
        rows={[
          [<Mono key="m">BotaoMaisAcoes</Mono>, t("Ações da página toda ou de uma área grande (cabeçalho da página, topo de um painel). A janela sozinha (JanelaDeAcoes) também abre pelos três pontinhos de cada registro da tabela mestre.", "Ações da página toda ou de uma área grande (cabeçalho da página, topo de um painel). A janela sozinha (JanelaDeAcoes) também abre pelos três pontinhos de cada registro da tabela mestre."), t("A window in the style of the search: centred on tablet and computer, a sheet at the foot of the screen on the phone.", "Janela no estilo da busca: centralizada no tablet e no computador, folha no pé da tela no celular.")],
          [<Mono key="b">BotaoDeAcoes</Mono>, t("Ações de um card ou de uma linha de lista.", "Ações de um card ou de uma linha de lista."), t("A menu attached to the button, next to the item.", "Um menu preso ao botão, junto do item.")],
        ]}
      />

      <DataTable
        head={[t("State", "Estado"), t("How it looks", "Como fica")]}
        rows={[
          [t("Button", "Botão"), t("The DS secondary button: hover grey, keyboard focus ring, disabled with desabilitado; aria-expanded tells whether the window is open.", "O botão secundário do DS: hover cinza, anel de foco do teclado, desabilitado com desabilitado; aria-expanded diz se a janela está aberta.")],
          [t("Window", "Janela"), t("Opens with the DS dialog movement (rises from the foot on the phone); the row chosen with the keyboard or the mouse turns grey; destructive rows in the error colour, after a line.", "Abre com o movimento das janelas do DS (sobe do pé no celular); a linha escolhida pelo teclado ou pelo mouse fica cinza; as destrutivas na cor de erro, depois de uma linha.")],
          [t("Confirmation", "Confirmação"), t("The DS AlertDialog, with Cancel and the action in the error colour when it is destructive.", "O AlertDialog do DS, com Cancelar e a ação na cor de erro quando ela é destrutiva.")],
        ]}
      />

      <DataTable
        head={[t("Accessibility", "Acessibilidade"), t("How it works", "Como funciona")]}
        rows={[
          [t("Name", "Nome"), t("The button is always called \"More actions\" (or the rotulo), also in the icon forms; it says it opens a window (aria-haspopup).", "O botão se chama sempre \"Mais ações\" (ou o rotulo), também nas formas só com ícone; avisa que abre uma janela (aria-haspopup).")],
          [t("Keyboard", "Teclado"), t("The list receives the focus (listbox with the chosen option announced); arrows, Home and End move; Enter chooses; Esc or the X close.", "A lista recebe o foco (lista de opções com a escolhida anunciada); setas, Home e End andam; Enter escolhe; Esc ou o X fecham.")],
          [t("Focus", "Foco"), t("Kept inside the window and returned to the button when it closes, also after the confirmation.", "Fica preso na janela e volta ao botão quando ela fecha, também depois da confirmação.")],
          [t("Touch", "Toque"), t("Button with 44 px (48 px in the round form) and rows with 48 px.", "Botão com 44 px (48 px na forma redonda) e linhas com 48 px.")],
        ]}
      />
    </SectionBlock>
  );
}
