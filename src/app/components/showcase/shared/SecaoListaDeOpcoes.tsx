import React, { useState } from "react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { DataTable } from "./Guidance";
import { RadioGroup, OpcaoDeRadio } from "../../ui/radio-group";
import { Label } from "../../ui/label";
import { MensagemDeErro } from "../../ui/campo";
import { Button } from "../../ui/button";
import { AcoesDoFormulario } from "../../ui/acoes-do-formulario";

/*
 * Documentação da lista de opções simples (OpcaoDeRadio dentro do RadioGroup): rádio à esquerda, título e descrição,
 * sem borda. Padrão de documentação de componente do DS (SectionBlock). Só em português (o en repete o português).
 */

const API = `import { RadioGroup, OpcaoDeRadio } from "@/app/components/ui/radio-group";
import { Label } from "@/app/components/ui/label";
import { MensagemDeErro } from "@/app/components/ui/campo";

<Label id="pergunta" obrigatorio>Como prefere receber o retorno?</Label>
<RadioGroup aria-labelledby="pergunta" aria-describedby={erro ? "pergunta-erro" : undefined}
  required value={v} onValueChange={setV} className="gap-1">
  <OpcaoDeRadio valor="whatsapp" titulo="WhatsApp" descricao="(resposta mais rápida, em horário comercial)" invalido={!!erro} />
  <OpcaoDeRadio valor="email" titulo="E-mail" descricao="(para enviar arquivos e detalhes)" invalido={!!erro} />
  <OpcaoDeRadio valor="telefone" titulo="Telefone" invalido={!!erro} />
</RadioGroup>
{erro && <MensagemDeErro id="pergunta-erro">{erro}</MensagemDeErro>}`;

function ListaDeOpcoesDemo() {
  const { t } = useI18n();
  const [valor, setValor] = useState("");
  const [erro, setErro] = useState("");
  const opcoes = [
    { valor: "whatsapp", titulo: "WhatsApp", descricao: t("(resposta mais rápida, em horário comercial)", "(resposta mais rápida, em horário comercial)") },
    { valor: "email", titulo: "E-mail", descricao: t("(para enviar arquivos e detalhes)", "(para enviar arquivos e detalhes)") },
    { valor: "telefone", titulo: t("Telefone", "Telefone") },
  ];
  return (
    <form
      noValidate
      className="max-w-md space-y-4"
      onSubmit={(e) => { e.preventDefault(); setErro(valor ? "" : t("Escolha como prefere receber o retorno.", "Escolha como prefere receber o retorno.")); }}
    >
      <div className="space-y-2">
        <Label id="demo-lista-pergunta" obrigatorio className="text-body-sm font-semibold leading-snug">{t("Como prefere receber o retorno?", "Como prefere receber o retorno?")}</Label>
        <RadioGroup
          aria-labelledby="demo-lista-pergunta"
          aria-describedby={erro ? "demo-lista-erro" : undefined}
          required
          value={valor}
          onValueChange={(v) => { setValor(v); setErro(""); }}
          className="gap-1"
        >
          {opcoes.map((o) => <OpcaoDeRadio key={o.valor} valor={o.valor} titulo={o.titulo} descricao={o.descricao} invalido={!!erro} />)}
        </RadioGroup>
        {erro && <MensagemDeErro id="demo-lista-erro">{erro}</MensagemDeErro>}
      </div>
      <AcoesDoFormulario>
        <Button type="submit">{t("Continuar", "Continuar")}</Button>
      </AcoesDoFormulario>
    </form>
  );
}

export function SecaoListaDeOpcoes({ id }: { id: string }) {
  const { t } = useI18n();
  return (
    <SectionBlock
      id={id}
      titulo={t("Lista de opções", "Lista de opções")}
      quando={t("Uma escolha entre poucas opções que precisam de uma explicação curta, numa lista simples: o rádio à esquerda, o título em seminegrito na linha do rádio e a descrição embaixo, em cinza, sem borda e sem cartão. Use em formulários longos (contato, cadastro), em que cartões pesariam demais. Para 2 a 4 opções grandes que mudam o caminho, use os Cartões de escolha; para opções curtas lado a lado, o Controle segmentado.", "Uma escolha entre poucas opções que precisam de uma explicação curta, numa lista simples: o rádio à esquerda, o título em seminegrito na linha do rádio e a descrição embaixo, em cinza, sem borda e sem cartão. Use em formulários longos (contato, cadastro), em que cartões pesariam demais. Para 2 a 4 opções grandes que mudam o caminho, use os Cartões de escolha; para opções curtas lado a lado, o Controle segmentado.")}
      arquivo="ui/radio-group.tsx"
      nomes={["RadioGroup", "OpcaoDeRadio"]}
      api={API}
      faca={[
        t("Mostre a pergunta como rótulo visível acima da lista, com o asterisco depois dele quando a resposta for obrigatória.", "Mostre a pergunta como rótulo visível acima da lista, com o asterisco depois dele quando a resposta for obrigatória."),
        t("Mantenha a descrição em uma frase; o título já diz a opção sozinho.", "Mantenha a descrição em uma frase; o título já diz a opção sozinho."),
        t("Mostre o erro embaixo da lista (MensagemDeErro) e marque todas as opções como inválidas.", "Mostre o erro embaixo da lista (MensagemDeErro) e marque todas as opções como inválidas."),
      ]}
      naoFaca={[
        t("Não ponha borda, fundo ou cartão em volta de cada opção: isso é o Cartão de escolha.", "Não ponha borda, fundo ou cartão em volta de cada opção: isso é o Cartão de escolha."),
        t("Não use para mais de seis opções: use uma Lista de seleção (Select).", "Não use para mais de seis opções: use uma Lista de seleção (Select)."),
        t("Não ponha o asterisco antes da pergunta.", "Não ponha o asterisco antes da pergunta."),
      ]}
    >
      <ShowcaseCard rotulo={t("Exemplo ao vivo · toque em Continuar sem escolher", "Exemplo ao vivo · toque em Continuar sem escolher")}>
        <ListaDeOpcoesDemo />
      </ShowcaseCard>
      <DataTable
        head={[t("Parte ou estado", "Parte ou estado"), t("Como é", "Como é")]}
        rows={[
          [t("Rádio", "Rádio"), t("Círculo de 20 px com contorno de 2 px em --input, no meio da primeira linha do título (24 px).", "Círculo de 20 px com contorno de 2 px em --input, no meio da primeira linha do título (24 px).")],
          [t("Título", "Título"), t("16 px (--text-body), seminegrito, --foreground, a 12 px do rádio.", "16 px (--text-body), seminegrito, --foreground, a 12 px do rádio.")],
          [t("Descrição", "Descrição"), t("14 px (--text-body-sm), --muted-foreground, 4 px abaixo do título, alinhada com ele.", "14 px (--text-body-sm), --muted-foreground, 4 px abaixo do título, alinhada com ele.")],
          [t("Linha", "Linha"), t("Pelo menos 44 px de altura (8 px em cima e embaixo), 4 px entre as linhas; a linha inteira é o rótulo.", "Pelo menos 44 px de altura (8 px em cima e embaixo), 4 px entre as linhas; a linha inteira é o rótulo.")],
          [t("Mouse em cima", "Mouse em cima"), t("O contorno do círculo vai para --border-strong (cinza); a opção escolhida continua com o contorno na primária.", "O contorno do círculo vai para --border-strong (cinza); a opção escolhida continua com o contorno na primária.")],
          [t("Escolhida", "Escolhida"), t("Contorno e ponto em --primary.", "Contorno e ponto em --primary.")],
          [t("Foco", "Foco"), t("Anel em volta do círculo (--ring), pelo teclado; as setas passam de uma opção para outra.", "Anel em volta do círculo (--ring), pelo teclado; as setas passam de uma opção para outra.")],
          [t("Erro", "Erro"), t("Círculos em --error e a Mensagem de erro embaixo da lista, ligada ao grupo.", "Círculos em --error e a Mensagem de erro embaixo da lista, ligada ao grupo.")],
          [t("Desabilitada", "Desabilitada"), t("A linha a 50% e o cursor de não permitido.", "A linha a 50% e o cursor de não permitido.")],
        ]}
      />
    </SectionBlock>
  );
}
