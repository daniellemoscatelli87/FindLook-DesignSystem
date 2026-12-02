import React from "react";
import { ArrowUpDown } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { FolhaDeOpcoes } from "../../ui/folha-de-opcoes";
import { Button } from "../../ui/button";

/* Folha de opções: a documentação (igual nos dois DS; no DS FindLook, o en de t() repete o português). */
export function SecaoFolhaDeOpcoes() {
  const { t } = useI18n();
  const opcoes = [
    { id: "nome", titulo: t("Nome (A a Z)", "Nome (A a Z)") },
    { id: "valor", titulo: t("Valor (maior primeiro)", "Valor (maior primeiro)") },
    { id: "recente", titulo: t("Cadastro (mais recente)", "Cadastro (mais recente)"), descricao: t("Os registros novos vêm primeiro.", "Os registros novos vêm primeiro.") },
  ];
  const [aberta, setAberta] = React.useState(false);
  const [escolhida, setEscolhida] = React.useState("nome");
  return (
    <SectionBlock
      id="folha-de-opcoes"
      titulo={t("Folha de opções", "Folha de opções")}
      quando={t("Uma escolha única no celular, numa folha que sobe da base: o título no alto, as opções em linhas de 56 px e a atual marcada com o visto. Tocar numa opção escolhe e fecha a folha; o fundo escurecido, o X, a tecla Esc e arrastar para baixo fecham sem escolher. É o botão Ordenar da tabela no celular.", "Uma escolha única no celular, numa folha que sobe da base: o título no alto, as opções em linhas de 56 px e a atual marcada com o visto. Tocar numa opção escolhe e fecha a folha; o fundo escurecido, o X, a tecla Esc e arrastar para baixo fecham sem escolher. É o botão Ordenar da tabela no celular.")}
      arquivo="ui/folha-de-opcoes.tsx"
      nomes={["FolhaDeOpcoes"]}
      api={`<FolhaDeOpcoes
  moldura="tela"            /* "tela": a folha da tela inteira (arrasta para fechar); "contida" (padrão): dentro de uma moldura */
  titulo="Ordenar por"
  opcoes={[{ id: "nome", titulo: "Nome (A a Z)" }, { id: "valor", titulo: "Valor (maior primeiro)" }]}
  selecionada={ordem}       /* a opção atual, marcada com o visto */
  aberta={aberta} onFechar={() => setAberta(false)}
  onEscolher={(o) => { setOrdem(o.id); setAberta(false); }}
/>`}
      faca={[
        t("Use para uma escolha entre poucas opções no celular (ordem, período, visualização).", "Use para uma escolha entre poucas opções no celular (ordem, período, visualização)."),
        t("Marque a opção atual e feche a folha assim que uma for escolhida.", "Marque a opção atual e feche a folha assim que uma for escolhida."),
      ]}
      naoFaca={[
        t("Usar para várias escolhas ao mesmo tempo: use caixas de seleção num painel lateral.", "Usar para várias escolhas ao mesmo tempo: use caixas de seleção num painel lateral."),
        t("Usar em telas largas, onde cabe um menu: lá, use o DropdownMenu.", "Usar em telas largas, onde cabe um menu: lá, use o DropdownMenu."),
      ]}
    >
      <ShowcaseCard rotulo={t("Experimente", "Experimente")}>
        <div className="flex flex-wrap items-center gap-4" data-demo-folha>
          <Button variant="outline" onClick={() => setAberta(true)} aria-haspopup="dialog"><ArrowUpDown aria-hidden /> {t("Ordenar", "Ordenar")}</Button>
          <p className="m-0 text-body-sm text-muted-foreground">{t("Atual:", "Atual:")} <strong className="text-foreground">{opcoes.find((o) => o.id === escolhida)?.titulo}</strong></p>
        </div>
        <FolhaDeOpcoes
          moldura="tela"
          titulo={t("Ordenar por", "Ordenar por")}
          opcoes={opcoes}
          selecionada={escolhida}
          aberta={aberta}
          onFechar={() => setAberta(false)}
          onEscolher={(o) => { setEscolhida(o.id); setAberta(false); }}
          textos={{ fechar: t("Fechar", "Fechar"), atual: t("atual", "atual") }}
        />
      </ShowcaseCard>
      <ul className="m-0 list-none space-y-1 p-0 text-body-sm text-muted-foreground">
        <li>• {t("Estados: fechada, aberta, opção atual marcada, opção tocada (fundo cinza), foco pelo teclado (anel por dentro).", "Estados: fechada, aberta, opção atual marcada, opção tocada (fundo cinza), foco pelo teclado (anel por dentro).")}</li>
        <li>• {t("Acessibilidade: uma janela com nome (o título); o foco fica dentro enquanto está aberta e volta ao botão que a abriu; a opção atual é lida como atual; Esc fecha. Com menos movimento, aparece sem deslizar.", "Acessibilidade: uma janela com nome (o título); o foco fica dentro enquanto está aberta e volta ao botão que a abriu; a opção atual é lida como atual; Esc fecha. Com menos movimento, aparece sem deslizar.")}</li>
      </ul>
    </SectionBlock>
  );
}
