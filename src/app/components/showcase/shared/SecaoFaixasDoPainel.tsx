import React from "react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { Callout, DataTable } from "./Guidance";
import { Button } from "../../ui/button";
import { Campo, GradeDeCampos } from "../../ui/campo";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";

/*
 * Documentação das faixas do painel lateral (cabeçalho e barra de ação em degradê, classes .ds-painel-lateral__… do
 * theme.css) e da escolha entre SidePanel, Sheet e Drawer. Só em português (o en repete o português). Padrão de documentação de componente do DS (SectionBlock).
 */

const HTML = `<!-- data-rolagem: as faixas só aparecem com rolagem. Um script marca data-rolado-acima (o corpo saiu do topo)
     e data-mais-abaixo (ainda há conteúdo embaixo) na caixa, a cada rolagem. -->
<aside role="dialog" aria-modal="true" aria-labelledby="titulo" data-rolagem class="… flex flex-col overflow-hidden">
  <div class="ds-painel-lateral__topo px-6 pt-5">…título e texto (sem etiqueta)…</div>
  <div class="ds-painel-lateral__corpo flex-1 overflow-y-auto px-6 pt-4">…formulário…</div>
  <div class="ds-painel-lateral__acoes flex justify-end gap-3 px-6">
    <button type="button">Voltar</button>  <button type="submit">Continuar</button>
  </div>
  <!-- nota opcional, só com dados pessoais ou pagamento: cadeado + texto, centralizada, na mesma faixa, sem linha e sem nome de marca -->
  <div class="ds-painel-lateral__rodape px-6"><svg aria-hidden="true">…cadeado…</svg> Ambiente seguro.</div>
</aside>

<!-- Em React, o SidePanel já aplica as três classes: -->
<SidePanelHeader … />  <SidePanelBody>…</SidePanelBody>
<SidePanelActions ambienteSeguro>…</SidePanelActions>  {/* ambienteSeguro: só com dados pessoais ou pagamento */}`;

/** Painel parado, dentro da página, só para mostrar as faixas: role o corpo e veja os campos sumirem no degradê. */
function PainelDeExemplo({ rotulo }: { rotulo: string }) {
  const { t } = useI18n();
  const [faixas, setFaixas] = React.useState({ acima: false, abaixo: true });
  const marcar = (el: HTMLDivElement) => setFaixas({ acima: el.scrollTop > 1, abaixo: el.scrollTop + el.clientHeight < el.scrollHeight - 1 });
  return (
    <div
      role="group"
      aria-label={rotulo}
      data-rolagem=""
      data-rolado-acima={faixas.acima ? "" : undefined}
      data-mais-abaixo={faixas.abaixo ? "" : undefined}
      className="mx-auto flex h-[440px] w-full max-w-[400px] flex-col overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="ds-painel-lateral__topo px-6 pt-5">
        <p className="text-h4 font-extrabold leading-tight tracking-[-0.025em] text-foreground">{t("Cadastre sua loja", "Cadastre sua loja")}</p>
        <p className="mt-1 text-label leading-snug text-muted-foreground">{t("Role os campos: as faixas aparecem e os campos somem aos poucos antes dos botões.", "Role os campos: as faixas aparecem e os campos somem aos poucos antes dos botões.")}</p>
      </div>
      <div className="ds-painel-lateral__corpo flex-1 overflow-y-auto px-6 pt-4" tabIndex={0} onScroll={(e) => marcar(e.currentTarget)} aria-label={t("Campos de exemplo", "Campos de exemplo")}>
        <GradeDeCampos>
          <Campo rotulo={t("Nome da loja", "Nome da loja")} obrigatorio autoComplete="off" />
          <Campo rotulo={t("E-mail", "E-mail")} obrigatorio type="email" autoComplete="off" />
          <Campo rotulo={t("Bairro", "Bairro")} autoComplete="off" />
          <Campo rotulo={t("Instagram", "Instagram")} autoComplete="off" />
          <Campo rotulo={t("Cidade", "Cidade")} inteiro autoComplete="off" />
        </GradeDeCampos>
      </div>
      <div className="ds-painel-lateral__acoes flex justify-end gap-3 px-6 max-sm:*:min-w-0 max-sm:*:flex-1">
        <Button variant="secondary" type="button"><ArrowLeft aria-hidden />{t("Voltar", "Voltar")}</Button>
        <Button type="button">{t("Continuar", "Continuar")}<ArrowRight aria-hidden /></Button>
      </div>
      <div className="ds-painel-lateral__rodape px-6"><Lock aria-hidden /> {t("Ambiente seguro.", "Ambiente seguro.")}</div>
    </div>
  );
}

export function SecaoFaixasDoPainel({ id }: { id: string }) {
  const { t } = useI18n();
  return (
    <SectionBlock
      id={id}
      titulo={t("Faixas do cabeçalho e da ação", "Faixas do cabeçalho e da ação")}
      quando={t("Sem rolagem, o cabeçalho e a barra de ação ficam no branco do painel. Quando o conteúdo rola, eles ganham uma faixa clara que se dissolve no conteúdo em degradê, sem linha divisória: a de cima aparece assim que há conteúdo passando por baixo do cabeçalho; a de baixo, enquanto ainda há conteúdo embaixo. O conteúdo some aos poucos antes dos botões, sem corte seco; atrás deles, o que rola por baixo fica desfocado, como um vidro fosco. Vem pronto no SidePanel e na Sobreposição; em HTML puro e no Sheet, use as classes e o data-rolagem.", "Sem rolagem, o cabeçalho e a barra de ação ficam no branco do painel. Quando o conteúdo rola, eles ganham uma faixa clara que se dissolve no conteúdo em degradê, sem linha divisória: a de cima aparece assim que há conteúdo passando por baixo do cabeçalho; a de baixo, enquanto ainda há conteúdo embaixo. O conteúdo some aos poucos antes dos botões, sem corte seco; atrás deles, o que rola por baixo fica desfocado, como um vidro fosco. Vem pronto no SidePanel e na Sobreposição; em HTML puro e no Sheet, use as classes e o data-rolagem.")}
      arquivo="ui/side-panel.tsx · styles/theme.css (.ds-painel-lateral__topo, __corpo, __acoes)"
      nomes={["SidePanelHeader", "SidePanelBody", "SidePanelActions"]}
      api={HTML}
      faca={[
        t("Use o SidePanel completo: as faixas vêm prontas.", "Use o SidePanel completo: as faixas vêm prontas."),
        t("Em HTML puro, aplique as três classes juntas: topo no cabeçalho, corpo na área que rola e ações na barra do botão.", "Em HTML puro, aplique as três classes juntas: topo no cabeçalho, corpo na área que rola e ações na barra do botão."),
        t("Ponha no máximo duas ações na barra, juntas e alinhadas à direita, com a principal na ponta e rótulos de até duas palavras; no celular, uma ação ocupa a largura toda e duas ficam lado a lado, dividindo a largura. A nota de segurança (cadeado + \"Ambiente seguro.\", ambienteSeguro) vai centralizada embaixo dela, só quando o painel pede dados pessoais ou pagamento.", "Ponha no máximo duas ações na barra, juntas e alinhadas à direita, com a principal na ponta e rótulos de até duas palavras; no celular, uma ação ocupa a largura toda e duas ficam lado a lado, dividindo a largura. A nota de segurança (cadeado + \"Ambiente seguro.\", ambienteSeguro) vai centralizada embaixo dela, só quando o painel pede dados pessoais ou pagamento."),
      ]}
      naoFaca={[
        t("Não ponha linha (borda) entre o corpo e a barra de ação: o degradê já separa.", "Não ponha linha (borda) entre o corpo e a barra de ação: o degradê já separa."),
        t("Não dê fundo próprio à barra de ação (bg-card, bg-white): ele cobre o degradê.", "Não dê fundo próprio à barra de ação (bg-card, bg-white): ele cobre o degradê."),
        t("Não use espaçamento vertical utilitário (py-…, pb-…) no corpo ou na barra: ele anula o respiro do degradê.", "Não use espaçamento vertical utilitário (py-…, pb-…) no corpo ou na barra: ele anula o respiro do degradê."),
        t("Não ponha linha entre a barra de ação e a nota, nem nome de marca ao lado da nota: o painel já diz onde a pessoa está.", "Não ponha linha entre a barra de ação e a nota, nem nome de marca ao lado da nota: o painel já diz onde a pessoa está."),
      ]}
    >
      <ShowcaseCard rotulo={t("Exemplo ao vivo · role os campos", "Exemplo ao vivo · role os campos")}>
        <PainelDeExemplo rotulo={t("Exemplo das faixas do painel lateral", "Exemplo das faixas do painel lateral")} />
      </ShowcaseCard>
      <DataTable
        head={[t("Parte", "Parte"), t("Como é", "Como é")]}
        rows={[
          [t("Cor da faixa", "Cor da faixa"), t("--painel-lateral-faixa: --graphite-50 no claro, --graphite-800 no escuro. Na barra de ação e na nota, a faixa fica a 85% (--painel-lateral-faixa-vidro), para o desfoque aparecer.", "--painel-lateral-faixa: --graphite-50 no claro, --graphite-800 no escuro. Na barra de ação e na nota, a faixa fica a 85% (--painel-lateral-faixa-vidro), para o desfoque aparecer.")],
          [t("Cabeçalho", "Cabeçalho"), t("Só com o corpo rolado: do cinza claro, na borda de cima, ao branco do painel; os últimos 32 px (--space-8), abaixo do texto, são o degradê até o transparente. No cabeçalho da Sobreposição e do SidePanel, que fica por cima do corpo, o degradê e o desfoque têm 48 px (--painel-lateral-degrade-topo): o texto começa a sumir bem antes do título.", "Só com o corpo rolado: do cinza claro, na borda de cima, ao branco do painel; os últimos 32 px (--space-8), abaixo do texto, são o degradê até o transparente. No cabeçalho da Sobreposição e do SidePanel, que fica por cima do corpo, o degradê e o desfoque têm 48 px (--painel-lateral-degrade-topo): o texto começa a sumir bem antes do título.")],
          [t("Barra de ação", "Barra de ação"), t("Só enquanto há conteúdo embaixo. O espelho: 32 px de degradê a partir do transparente, por cima do fim do corpo, e depois 12 px em volta dos botões sobre a faixa cheia.", "Só enquanto há conteúdo embaixo. O espelho: 32 px de degradê a partir do transparente, por cima do fim do corpo, e depois 12 px em volta dos botões sobre a faixa cheia.")],
          [t("Desfoque", "Desfoque"), t("12 px (--painel-lateral-desfoque) atrás da barra de ação e no degradê do cabeçalho da Sobreposição e do SidePanel: entra junto com o degradê. Com “menos transparência”, as faixas ficam cheias e sem desfoque.", "12 px (--painel-lateral-desfoque) atrás da barra de ação e no degradê do cabeçalho da Sobreposição e do SidePanel: entra junto com o degradê. Com “menos transparência”, as faixas ficam cheias e sem desfoque.")],
          [t("Corpo", "Corpo"), t("Rola sozinho; 16 px embaixo, mais 32 px quando há barra de ação depois dele, para o último campo sair inteiro de baixo do degradê.", "Rola sozinho; 16 px embaixo, mais 32 px quando há barra de ação depois dele, para o último campo sair inteiro de baixo do degradê.")],
          [t("Clique e rolagem", "Clique e rolagem"), t("Só o botão recebe o clique: a rolagem e o toque sobre o degradê chegam ao conteúdo de trás.", "Só o botão recebe o clique: a rolagem e o toque sobre o degradê chegam ao conteúdo de trás.")],
          [t("Nota de segurança (opcional)", "Nota de segurança (opcional)"), t("Desligada por padrão; só com dados pessoais ou pagamento (ambienteSeguro). Embaixo do botão, na mesma faixa e sem linha: cadeado (12 px) + \"Ambiente seguro.\" em 11 px (--text-caption), --muted-foreground, centralizado, a 12 px da borda de baixo. Sem nome de marca ao lado.", "Desligada por padrão; só com dados pessoais ou pagamento (ambienteSeguro). Embaixo do botão, na mesma faixa e sem linha: cadeado (12 px) + \"Ambiente seguro.\" em 11 px (--text-caption), --muted-foreground, centralizado, a 12 px da borda de baixo. Sem nome de marca ao lado.")],
        ]}
      />
    </SectionBlock>
  );
}

export function SecaoQualPainelUsar({ id }: { id: string }) {
  const { t } = useI18n();
  return (
    <SectionBlock
      id={id}
      titulo={t("Painel lateral, Sheet ou Drawer: qual usar", "Painel lateral, Sheet ou Drawer: qual usar")}
      quando={t("Três peças do sistema deslizam por cima da página. Escolha pela tarefa: o Painel lateral guarda uma tarefa com cabeçalho, conteúdo e uma ação; o Sheet é a base simples, sem desenho próprio, de qualquer lado; o Drawer sobe da base da tela do celular para escolhas rápidas.", "Três peças do sistema deslizam por cima da página. Escolha pela tarefa: o Painel lateral guarda uma tarefa com cabeçalho, conteúdo e uma ação; o Sheet é a base simples, sem desenho próprio, de qualquer lado; o Drawer sobe da base da tela do celular para escolhas rápidas.")}
      arquivo="ui/side-panel.tsx · ui/sheet.tsx · ui/drawer.tsx"
      nomes={["SidePanel", "Sheet", "Drawer"]}
    >
      <DataTable
        head={[t("Peça", "Peça"), t("Use para", "Use para"), t("Como é", "Como é")]}
        rows={[
          [
            t("Painel lateral (SidePanel)", "Painel lateral (SidePanel)"),
            t("Uma tarefa longa que não deve tirar a pessoa da página: formulário com vários campos, detalhes de um item, notificações.", "Uma tarefa longa que não deve tirar a pessoa da página: formulário com vários campos, detalhes de um item, notificações."),
            t("Pela direita (ou esquerda); tela inteira no celular, 540 px no computador (640 px no tamanho grande); cantos arredondados; cabeçalho com etiqueta, título e texto; corpo que rola; barra de ação e nota de segurança opcional (só com dados pessoais ou pagamento), centralizada; faixas do cabeçalho e da ação em degradê.", "Pela direita (ou esquerda); tela inteira no celular, 540 px no computador (640 px no tamanho grande); cantos arredondados; cabeçalho com etiqueta, título e texto; corpo que rola; barra de ação e nota de segurança opcional (só com dados pessoais ou pagamento), centralizada; faixas do cabeçalho e da ação em degradê."),
          ],
          [
            t("Sheet", "Sheet"),
            t("Um painel simples por cima da página quando nenhuma peça pronta serve; também é a base de outras peças (a Sidebar no celular).", "Um painel simples por cima da página quando nenhuma peça pronta serve; também é a base de outras peças (a Sidebar no celular)."),
            t("De qualquer lado (direita, esquerda, cima, baixo); 75% da largura até 384 px; fundo da página e nenhum desenho próprio de cabeçalho e ação. Com cabeçalho e ação, dê a ele o fundo do card (bg-card) e as mesmas faixas do Painel lateral (exemplo em Sobreposições › Diálogos).", "De qualquer lado (direita, esquerda, cima, baixo); 75% da largura até 384 px; fundo da página e nenhum desenho próprio de cabeçalho e ação. Com cabeçalho e ação, dê a ele o fundo do card (bg-card) e as mesmas faixas do Painel lateral (exemplo em Sobreposições › Diálogos)."),
          ],
          [
            t("Drawer", "Drawer"),
            t("Escolhas rápidas no celular: filtros, ações de um item, um menu curto.", "Escolhas rápidas no celular: filtros, ações de um item, um menu curto."),
            t("Sobe da base da tela, com uma alça para arrastar para baixo; a altura segue o conteúdo.", "Sobe da base da tela, com uma alça para arrastar para baixo; a altura segue o conteúdo."),
          ],
        ]}
      />
      <Callout title={t("Na dúvida", "Na dúvida")}>
        {t("Se a tarefa cabe num painel com cabeçalho, conteúdo e botão, use o Painel lateral: ele já traz largura, cantos, faixas e comportamento (foco, Esc, rolagem travada). Deixe o Sheet para painéis que fogem desse desenho, e o Drawer para o celular.", "Se a tarefa cabe num painel com cabeçalho, conteúdo e botão, use o Painel lateral: ele já traz largura, cantos, faixas e comportamento (foco, Esc, rolagem travada). Deixe o Sheet para painéis que fogem desse desenho, e o Drawer para o celular.")}
      </Callout>
    </SectionBlock>
  );
}
