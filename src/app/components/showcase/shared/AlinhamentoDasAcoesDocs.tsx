import React from "react";
import { CircleCheck, Save } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { DataTable } from "./Guidance";
import { MolduraDoExemplo } from "./DocDeComponente";
import { Button } from "../../ui/button";
import { Campo } from "../../ui/campo";
import { AcoesDoCard } from "../../ui/acoes-do-card";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "../../ui/dialog";

/*
 * Documentação do alinhamento das ações em formulários e janelas. Não é um componente: a regra vale para as peças que
 * já existem (AcoesDoCard e CardFooter num formulário, as ações das janelas e a BarraDaEtapa). Só em português (o en
 * repete o português).
 */

const API = `// Formulário na página ou num card: a linha da ação do card, sem o divisor
<form>
  {/* campos */}
  <AcoesDoCard divisor={false} info={<span role="status">{salvo && "Alterações salvas."}</span>}>
    <Button type="button" variant="secondary">Cancelar</Button>  {/* secundária antes */}
    <Button type="submit">Salvar</Button>   {/* à direita; no celular, os dois dividem a largura */}
  </AcoesDoCard>
</form>

// Janela: as ações da própria janela
<DialogFooter>
  <DialogClose asChild><Button variant="outline">Cancelar</Button></DialogClose>  {/* secundária antes */}
  <Button>Salvar</Button>                                                          {/* principal na ponta direita */}
</DialogFooter>`;

/* Formulário curto de exemplo, com a linha da ação no fim (uma ação ou, com `duas`, Cancelar e Salvar). */
function FormularioDeExemplo({ id, duas = false }: { id: string; duas?: boolean }) {
  const { t } = useI18n();
  const pt = (texto: string) => t(texto, texto);
  const [salvo, setSalvo] = React.useState(false);
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); setSalvo(true); }} className="ds-campos bg-card p-6">
      <Campo id={id} rotulo="E-mail" type="email" autoComplete="off" defaultValue="ana.lima@exemplo.com.br" onChange={() => setSalvo(false)} />
      <AcoesDoCard
        divisor={false}
        info={
          <span role="status" className="inline-flex items-center gap-1 text-body-sm font-medium text-foreground">
            {salvo && <span className="inline-flex items-center gap-1 motion-safe:animate-in motion-safe:fade-in"><CircleCheck aria-hidden className="size-4 text-success-text" /> {pt("Alterações salvas.")}</span>}
          </span>
        }
      >
        {duas && <Button type="button" variant="secondary" onClick={() => setSalvo(false)}>{pt("Cancelar")}</Button>}
        <Button type="submit"><Save aria-hidden /> {pt("Salvar")}</Button>
      </AcoesDoCard>
    </form>
  );
}

export function SecaoAlinhamentoDasAcoes({ id }: { id: string }) {
  const { t } = useI18n();
  const pt = (texto: string) => t(texto, texto);
  const [aberta, setAberta] = React.useState(false);
  return (
    <SectionBlock
      id={id}
      titulo={pt("Alinhamento das ações em formulários e janelas")}
      quando={pt("Onde ficam os botões que encerram um formulário, um card de formulário ou uma janela. No computador e no tablet, sempre juntos e alinhados à direita, com a ação principal na ponta. No celular, um botão sozinho ocupa a largura toda; com uma ação secundária, os dois ficam lado a lado e dividem a largura, nunca um embaixo do outro. Exceção, as telas de conta (entrar, criar conta, recuperar senha): o formulário tem uma coluna só e uma ação, então o botão ocupa a largura toda, no computador e no celular. Um botão sozinho à direita fica para formulários mais largos, por exemplo com duas colunas ou mais e uma ação só. Não há um componente só para isso: as peças que já existem fazem o alinhamento.")}
      arquivo="ui/acoes-do-card.tsx · ui/dialog.tsx · ui/alert-dialog.tsx · ui/sobreposicao.tsx · ui/cadastro-lojista.tsx"
      nomes={["AcoesDoCard", "CardFooter", "DialogFooter", "AlertDialogFooter", "SobreposicaoAcoes", "SidePanelActions", "SheetFooter", "DrawerFooter", "BarraDaEtapa"]}
      api={API}
      faca={[
        pt("Num formulário na página ou num card, use a linha da ação do card (AcoesDoCard) sem o divisor."),
        pt("Escreva a ação secundária antes da principal: a principal fica na ponta direita."),
        pt("Ponha o retorno de um envio (\"Alterações salvas.\") na informação à esquerda dos botões."),
      ]}
      naoFaca={[
        pt("Não alinhe os botões de um formulário à esquerda nem os espalhe pelas pontas no computador."),
        pt("Não ponha um botão sozinho com a largura toda no computador, fora das telas de conta."),
        pt("Não monte a linha dos botões à mão: use a peça do lugar (formulário, janela ou cadastro em etapas)."),
      ]}
    >
      <ShowcaseCard>
        <p className="mb-4 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{pt("Formulário: uma ação")}</p>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
          <MolduraDoExemplo rotulo={pt("Computador")}>
            <FormularioDeExemplo id={`${id}-email-computador`} />
          </MolduraDoExemplo>
          <MolduraDoExemplo rotulo={pt("Celular")}>
            <div data-tela="celular">
              <FormularioDeExemplo id={`${id}-email-celular`} />
            </div>
          </MolduraDoExemplo>
        </div>
      </ShowcaseCard>
      <ShowcaseCard>
        <p className="mb-4 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{pt("Formulário: duas ações")}</p>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
          <MolduraDoExemplo rotulo={pt("Computador")}>
            <FormularioDeExemplo id={`${id}-email-computador-2`} duas />
          </MolduraDoExemplo>
          <MolduraDoExemplo rotulo={pt("Celular")}>
            <div data-tela="celular">
              <FormularioDeExemplo id={`${id}-email-celular-2`} duas />
            </div>
          </MolduraDoExemplo>
        </div>
      </ShowcaseCard>
      <ShowcaseCard>
        <p className="mb-2 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{pt("Janela: duas ações")}</p>
        <p className="mb-4 max-w-2xl text-body-sm leading-relaxed text-muted-foreground">{pt("Abra a janela: no computador, Cancelar e Salvar ficam juntos à direita; no celular, dividem a largura.")}</p>
        <Button variant="outline" onClick={() => setAberta(true)}>{pt("Abrir janela")}</Button>
        <Dialog open={aberta} onOpenChange={setAberta}>
          <DialogContent>
            <DialogTitle>{pt("Editar e-mail")}</DialogTitle>
            <DialogDescription>{pt("Usamos este e-mail para enviar os avisos da conta.")}</DialogDescription>
            <Campo id={`${id}-email-janela`} rotulo="E-mail" type="email" autoComplete="off" defaultValue="ana.lima@exemplo.com.br" />
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">{pt("Cancelar")}</Button></DialogClose>
              <Button onClick={() => setAberta(false)}>{pt("Salvar")}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </ShowcaseCard>
      <DataTable
        head={[pt("Onde"), pt("Peça"), pt("Como fica")]}
        rows={[
          [pt("Formulário na página ou num card"), pt("AcoesDoCard com divisor={false} (ou CardFooter)"), pt("À direita, a principal na ponta. No celular, um botão ocupa a largura toda; dois dividem a largura, lado a lado.")],
          [pt("Janela, painel lateral, folha e gaveta"), pt("SobreposicaoAcoes, SidePanelActions, DialogFooter, AlertDialogFooter, SheetFooter e DrawerFooter"), pt("Juntas à direita, a principal na ponta. No celular, uma na largura toda; duas lado a lado, com a mesma largura.")],
          [pt("Cadastro em etapas"), pt("BarraDaEtapa"), pt("Voltar e Continuar juntos no canto inferior direito, também dentro de uma janela. No celular, dividem a linha.")],
          [pt("Informação curta"), pt("info do AcoesDoCard"), pt("À esquerda dos botões, na mesma linha; no celular, em cima deles.")],
          [pt("Exceções"), pt("Telas de conta, campo com botão e card de tela cheia"), pt("Nas telas de conta (Entrar, Criar conta), o botão ocupa a largura toda; no campo com botão, o botão fica na linha do campo; no rodapé de um card que ocupa a tela toda no celular (AcoesDoCard linksNoCelular), as duas ações viram links.")],
          [pt("Acessibilidade"), "—", pt("A ordem do código é a ordem da leitura e do Tab: secundária, depois principal. Botões com 44 px de altura no toque e o contorno de foco só para o teclado.")],
        ]}
      />
    </SectionBlock>
  );
}
