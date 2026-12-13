import React from "react";
import { Save, Send } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { DataTable } from "./Guidance";
import { Button } from "../../ui/button";
import { Campo, GradeDeCampos } from "../../ui/campo";
import { AcoesDoFormulario } from "../../ui/acoes-do-formulario";

/*
 * Documentação da AcoesDoFormulario (ui/acoes-do-formulario.tsx): a linha dos botões no fim de um formulário. Só em
 * português (o en repete o português).
 */

const API = `import { AcoesDoFormulario } from "@/app/components/ui/acoes-do-formulario";

// Uma ação: à direita no computador, largura toda no celular
<AcoesDoFormulario>
  <Button type="submit">Enviar</Button>
</AcoesDoFormulario>

// Duas ações: a secundária primeiro; no celular, as duas dividem a largura
<AcoesDoFormulario divisor info={<span role="status">{salvo && "Alterações salvas."}</span>}>
  <Button type="button" variant="secondary">Cancelar</Button>
  <Button type="submit">Salvar alterações</Button>
</AcoesDoFormulario>`;

export function SecaoAcoesDoFormulario({ id }: { id: string }) {
  const { t } = useI18n();
  const [salvo, setSalvo] = React.useState(false);
  const [enviado, setEnviado] = React.useState(false);
  const pt = (texto: string) => t(texto, texto);
  return (
    <SectionBlock
      id={id}
      titulo={pt("Botões de ação de formulários e janelas")}
      quando={pt("Onde ficam os botões no fim de um formulário, de um card de formulário ou de uma janela. No computador e no tablet, sempre juntos e alinhados à direita, com a ação principal na ponta. No celular, um botão sozinho ocupa a largura toda; com uma ação secundária, os dois ficam lado a lado e dividem a largura. As janelas (Sobreposição, painel lateral, diálogo, folha) seguem a mesma regra nas próprias barras de ação.")}
      arquivo="ui/acoes-do-formulario.tsx"
      nomes={["AcoesDoFormulario"]}
      api={API}
      faca={[
        pt("Escreva a ação secundária antes da principal: a principal fica na ponta direita, também no celular."),
        pt("Use no máximo duas ações e um só botão cheio; mais ações vão para o botão Ações."),
        pt("Ponha o retorno de um envio (\"Alterações salvas.\") em info, à esquerda dos botões."),
      ]}
      naoFaca={[
        pt("Não alinhe os botões de um formulário à esquerda nem os espalhe pelas pontas no computador."),
        pt("Não ponha um botão sozinho com a largura toda no computador, fora das telas de conta."),
        pt("Não empilhe as duas ações no celular, uma embaixo da outra: elas dividem a largura."),
      ]}
    >
      <ShowcaseCard>
        <p className="mb-3 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{pt("Uma ação")}</p>
        <form noValidate onSubmit={(e) => { e.preventDefault(); setEnviado(true); }} className="ds-campos">
          <GradeDeCampos>
            <Campo rotulo={pt("Seu nome")} autoComplete="off" placeholder={pt("Como podemos chamar você?")} />
            <Campo rotulo="E-mail" type="email" autoComplete="off" placeholder="nome@exemplo.com" />
          </GradeDeCampos>
          <AcoesDoFormulario info={<span role="status">{enviado && pt("Recebemos sua mensagem (exemplo).")}</span>}>
            <Button type="submit"><Send aria-hidden /> {pt("Enviar")}</Button>
          </AcoesDoFormulario>
        </form>
      </ShowcaseCard>
      <ShowcaseCard>
        <p className="mb-3 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{pt("Duas ações, com divisor e informação")}</p>
        <form noValidate onSubmit={(e) => { e.preventDefault(); setSalvo(true); }} className="ds-campos">
          <GradeDeCampos>
            <Campo rotulo={pt("Nome da loja")} autoComplete="off" defaultValue="Ateliê Exemplo" onChange={() => setSalvo(false)} />
            <Campo rotulo={pt("Bairro")} autoComplete="off" defaultValue="Centro" onChange={() => setSalvo(false)} />
          </GradeDeCampos>
          <AcoesDoFormulario divisor info={<span role="status">{salvo && pt("Alterações salvas.")}</span>}>
            <Button type="button" variant="secondary" onClick={() => setSalvo(false)}>{pt("Cancelar")}</Button>
            <Button type="submit"><Save aria-hidden /> {pt("Salvar")}</Button>
          </AcoesDoFormulario>
        </form>
      </ShowcaseCard>
      <DataTable
        head={[pt("Parte"), pt("Regra")]}
        rows={[
          [pt("Computador e tablet"), pt("A partir de 640 px: botões juntos, alinhados à direita, 16 px entre eles; a principal na ponta.")],
          [pt("Celular"), pt("Abaixo de 640 px: um botão ocupa a largura toda; dois ficam lado a lado, com a mesma largura e 16 px entre eles.")],
          [pt("info"), pt("Texto curto à esquerda dos botões (em cima deles, no celular). Uma região role=\"status\" ainda vazia não ocupa espaço.")],
          [pt("divisor"), pt("Linha fina em cima, com 24 px até os botões, para separar as ações de um formulário longo.")],
          [pt("Janelas"), pt("SobreposicaoAcoes, SidePanelActions, DialogFooter, AlertDialogFooter, SheetFooter e DrawerFooter seguem a mesma regra.")],
          [pt("Exceções"), pt("Telas de conta (botão na largura toda), campo com botão (botão na linha do campo), barra das etapas de um cadastro (BarraDaEtapa) e ações de um card de conteúdo (AcoesDoCard).")],
          [pt("Acessibilidade"), pt("A ordem do código é a ordem da leitura e do Tab: secundária, depois principal. Botões com 44 px de altura no toque e o contorno de foco só para o teclado.")],
        ]}
      />
    </SectionBlock>
  );
}
