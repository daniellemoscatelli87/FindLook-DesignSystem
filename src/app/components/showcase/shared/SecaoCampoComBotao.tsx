import React, { useState } from "react";
import { Mail } from "lucide-react";
import { CampoComBotao, htmlDoCampoComBotao, type EstadoDoCampoComBotao } from "../../ui/campo-com-botao";
import { GradeDeCards, ItemDaGrade } from "../../ui/grade-de-cards";
import { SectionHeader } from "./SectionHeader";
import { DataTable, DoDont, Mono, Panel, SubTitle } from "./Guidance";

/* Documentação do CampoComBotao (29/11/2026; mesma API do DS Dani Moscatelli, "Opção B" da dona do produto).
   O produto FindLook não tem esse bloco hoje: o exemplo é genérico (uma lista de novidades), marcado como exemplo. */

const SVG_ENVELOPE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>';

const ROTULO = "Seu e-mail";
const BOTAO = "Receber novidades";
const AJUDA = "Texto de apoio: diga o que a pessoa vai receber.";

/** Palco cinza das demonstrações: a cápsula branca flutua sobre um fundo cinza claro. */
function Palco({ children }: { children: React.ReactNode }) {
  return <div className="rounded-lg bg-muted p-4 sm:p-6"><div className="max-w-lg">{children}</div></div>;
}

/** Exemplo vivo: envio simulado (1,6 s). Um e-mail com "erro" simula a falha do envio. */
function DemoAoVivo() {
  const [estado, setEstado] = useState<EstadoDoCampoComBotao>("ocioso");
  const enviar = (email: string) => {
    setEstado("enviando");
    window.setTimeout(() => setEstado(email.includes("erro") ? "erro" : "sucesso"), 1600);
  };
  return (
    <Palco>
      <CampoComBotao
        id="demo-campo-com-botao"
        rotulo={ROTULO}
        textoDoBotao={BOTAO}
        icone={<Mail aria-hidden />}
        estado={estado}
        onEnviar={enviar}
        onVoltar={() => setEstado("ocioso")}
        onValorChange={() => { if (estado === "erro") setEstado("ocioso"); }}
        ajuda={AJUDA}
      />
    </Palco>
  );
}

export function SecaoCampoComBotao() {
  const icone = <Mail aria-hidden />;
  const estados: { rotulo: string; no: React.ReactNode }[] = [
    { rotulo: "Ocioso", no: <CampoComBotao rotulo={ROTULO} textoDoBotao={BOTAO} icone={icone} ajuda={AJUDA} /> },
    { rotulo: "Enviando", no: <CampoComBotao rotulo={ROTULO} textoDoBotao={BOTAO} icone={icone} estado="enviando" valorInicial="ana@exemplo.com.br" /> },
    { rotulo: "Sucesso", no: <CampoComBotao rotulo={ROTULO} textoDoBotao={BOTAO} icone={icone} estado="sucesso" /> },
    { rotulo: "E-mail inválido", no: <CampoComBotao rotulo={ROTULO} textoDoBotao={BOTAO} icone={icone} valorInicial="ana@exemplo" erro="Informe um e-mail válido." campoInvalido /> },
    { rotulo: "Erro no envio", no: <CampoComBotao rotulo={ROTULO} textoDoBotao={BOTAO} icone={icone} estado="erro" valorInicial="ana@exemplo.com.br" /> },
    { rotulo: "Ação principal da página (variante=\"default\")", no: <CampoComBotao rotulo={ROTULO} textoDoBotao={BOTAO} variante="default" /> },
  ];
  return (
    <section id="campo-com-botao" className="scroll-mt-32 space-y-6">
      <SectionHeader
        title="Campo com botão (inscrição por e-mail)"
        description={"Um campo e uma ação numa cápsula branca flutuante. No computador, o campo e o botão dividem uma pílula; no celular, o campo fica em cima e o botão embaixo, na largura inteira. O botão é a variante suave (rosa clarinho) por padrão: uma ação que importa, mas não é a principal da página. Mesma peça do DS Dani Moscatelli (\"Opção B\" da dona do produto, 29/11/2026). O produto FindLook não tem esse bloco hoje: os exemplos abaixo usam uma lista de novidades genérica, só para mostrar a peça."}
      />
      <p className="flex flex-wrap gap-2 text-body-sm text-muted-foreground">
        <span>Arquivo</span><Mono>ui/campo-com-botao.tsx</Mono><Mono>ui/button.tsx</Mono><Mono>styles/theme.css (@ds-css-puro)</Mono>
      </p>

      <Panel className="p-5 sm:p-6">
        <SubTitle>Experimente (exemplo; envio simulado; um e-mail com "erro" simula a falha)</SubTitle>
        <DemoAoVivo />
      </Panel>

      <SubTitle>Estados</SubTitle>
      <GradeDeCards className="gap-4">
        {estados.map((e) => (
          <ItemDaGrade key={e.rotulo}>
            <Panel className="h-full p-5 sm:p-6">
              <p className="mb-4 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{e.rotulo}</p>
              <Palco>{e.no}</Palco>
            </Panel>
          </ItemDaGrade>
        ))}
      </GradeDeCards>

      <SubTitle>Variações e estados</SubTitle>
      <DataTable
        head={["Prop / estado", "O que faz"]}
        rows={[
          [<Mono>estado="ocioso"</Mono>, "Pronto para enviar: o campo, o botão com o ícone e a ajuda embaixo."],
          [<Mono>estado="enviando"</Mono>, "O botão mantém a cor a 80%, gira e diz \"Enviando…\" (ocupado, sem clique); o campo fica só de leitura."],
          [<Mono>estado="sucesso"</Mono>, "Verde de sucesso com o check e a mensagem de sucesso (mensagens.sucesso); o campo se esvazia e, depois de voltarApos (4 s), onVoltar."],
          [<Mono>estado="erro"</Mono>, "\"Não foi possível enviar. Tente novamente.\" embaixo da cápsula, com o ícone de erro; o botão volta ao texto de sempre para tentar de novo."],
          ["E-mail inválido", "Conferido antes do onEnviar (validar): \"Informe um e-mail válido.\", campo marcado como inválido (aria-invalid, borda de erro; no computador, a borda da cápsula) e o foco volta para ele. Some ao digitar."],
          [<Mono>variante</Mono>, "\"suave\" (padrão, rosa clarinho) ou \"default\" (cheio, quando esta é a ação principal da página)."],
          [<Mono>icone · ajuda · mensagens · erro · campoInvalido</Mono>, "Ícone opcional do botão; ajuda embaixo; textos dos estados; um erro vindo do servidor (com campoInvalido quando o problema é o campo)."],
        ]}
      />

      <SubTitle>Acessibilidade</SubTitle>
      <DataTable
        head={["Item", "Como"]}
        rows={[
          ["Rótulo", "rotulo é um <label> de verdade para os leitores de tela (escondido na tela); o placeholder repete, mas nunca substitui."],
          ["Mensagens", "A ajuda e os erros ficam numa região aria-live ligada ao campo (aria-describedby); o botão anuncia \"Enviando…\" e o sucesso."],
          ["Erro", "aria-invalid no campo, borda de erro, ícone XCircle e texto em --error-text: nunca só a cor."],
          ["Contraste", "Botão suave 5,2:1 (#BC0A41 sobre #FEDFE6), hover 4,6:1; escuro 7,3:1, hover 6,8:1. Sucesso: branco sobre #31835D 4,6:1; no escuro, preto sobre #41B47F 8,1:1. Ajuda --muted-foreground 4,5:1 ou mais."],
          ["Toque e celular", "Botão de 44 px sempre; campo de 44 px no celular (40 px no computador com mouse); texto de 16 px no campo, para o iPhone não dar zoom."],
          ["Teclado e movimento", "Tab vai ao campo e depois ao botão; Enter envia. Anel de foco na cápsula (computador) ou no campo (celular). Com \"menos movimento\", sem giro nem entrada."],
        ]}
      />

      <SubTitle>Como usar</SubTitle>
      <pre className="overflow-hidden whitespace-pre-wrap break-words rounded-md border border-border bg-muted p-4 font-[family-name:var(--font-mono)] text-label leading-relaxed text-foreground"><code>{`import { Mail } from "lucide-react";
import { CampoComBotao, type EstadoDoCampoComBotao } from "@/app/components/ui/campo-com-botao";

const [estado, setEstado] = useState<EstadoDoCampoComBotao>("ocioso");

<CampoComBotao
  rotulo="Seu e-mail"
  textoDoBotao="Receber novidades"
  icone={<Mail />}
  estado={estado}
  ajuda="O que a pessoa vai receber."
  onEnviar={async (email) => {
    setEstado("enviando");
    try { await salvar(email); setEstado("sucesso"); } catch { setEstado("erro"); }
  }}
  onVoltar={() => setEstado("ocioso")}
/>`}</code></pre>

      <SubTitle>Em HTML puro (páginas sem React)</SubTitle>
      <p className="max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
        A mesma cápsula com as classes do theme.css (bloco "@ds-css-puro"). O script da página troca data-estado do botão (ocioso, enviando, sucesso, erro), o texto de .ds-campo-com-botao__rotulo, aria-invalid do campo e a mensagem. HTML pronto em htmlDoCampoComBotao:
      </p>
      <pre className="overflow-hidden whitespace-pre-wrap break-words rounded-md border border-border bg-muted p-4 font-[family-name:var(--font-mono)] text-label leading-relaxed text-foreground"><code>{htmlDoCampoComBotao({ id: "novidades", rotulo: ROTULO, textoDoBotao: BOTAO, svgDoIcone: SVG_ENVELOPE, ajuda: "O que a pessoa vai receber." })}</code></pre>

      <DoDont
        dos={["Use para um campo e uma ação só (inscrever, avisar).", "Mantenha a variante suave quando outra ação da página é a principal.", "Escreva a ajuda embaixo da cápsula (o que a pessoa vai receber)."]}
        donts={["Usar a variante suave para a ação principal da página: essa é o botão cheio.", "Pôr mais de um campo na cápsula: um formulário maior usa o Campo.", "Contar com o placeholder como rótulo: o rótulo é o que os leitores de tela leem."]}
      />
    </section>
  );
}
