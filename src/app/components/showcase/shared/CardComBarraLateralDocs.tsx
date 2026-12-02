import React from "react";
import { Building2, MapPin, Phone } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionBlock } from "./SectionBlock";
import { CardComBarraLateral } from "../../ui/card-com-barra-lateral";
import { DetalhesDaLinha } from "../../ui/tabela-adaptavel";
import { FaixaDeEstado } from "../../ui/painel-dados";
import { ChipDeEstado } from "../../ui/chip-de-estado";

/* Card com barra lateral: a documentação (igual nos dois DS; no DS FindLook, o en de t() repete o português). */
export function SecaoCardComBarraLateral() {
  const { t } = useI18n();
  const tons = [
    { tom: "marca" as const, rotulo: t("Marca (padrão)", "Marca (padrão)"), texto: t("Os detalhes de uma linha aberta da tabela.", "Os detalhes de uma linha aberta da tabela.") },
    { tom: "neutro" as const, rotulo: t("Neutro", "Neutro"), texto: t("Um trecho citado ou uma nota.", "Um trecho citado ou uma nota.") },
    { tom: "sucesso" as const, rotulo: t("Sucesso", "Sucesso"), texto: t("Algo que deu certo, com as palavras que dizem isso.", "Algo que deu certo, com as palavras que dizem isso.") },
    { tom: "aviso" as const, rotulo: t("Aviso", "Aviso"), texto: t("Algo que pede atenção em breve.", "Algo que pede atenção em breve.") },
    { tom: "erro" as const, rotulo: t("Erro", "Erro"), texto: t("Algo que deu errado e como resolver.", "Algo que deu errado e como resolver.") },
    { tom: "info" as const, rotulo: t("Informação", "Informação"), texto: t("Contexto a mais, sem ação.", "Contexto a mais, sem ação.") },
  ];
  return (
    <SectionBlock
      id="card-barra-lateral"
      titulo={t("Card com barra lateral", "Card com barra lateral")}
      quando={t("Um card que pertence a outra coisa ou a destaca: os detalhes de uma linha aberta da tabela, uma nota dentro de uma ficha, um trecho citado. Uma barra vertical de 4 px na cor do tom desce pelo lado esquerdo; os cantos são arredondados só do lado direito, e o lado esquerdo é reto, para a barra se encaixar justa no card. A barra nunca é o único sinal: o conteúdo diz o que ele é.", "Um card que pertence a outra coisa ou a destaca: os detalhes de uma linha aberta da tabela, uma nota dentro de uma ficha, um trecho citado. Uma barra vertical de 4 px na cor do tom desce pelo lado esquerdo; os cantos são arredondados só do lado direito, e o lado esquerdo é reto, para a barra se encaixar justa no card. A barra nunca é o único sinal: o conteúdo diz o que ele é.")}
      arquivo="ui/card-com-barra-lateral.tsx"
      nomes={["CardComBarraLateral"]}
      api={`<CardComBarraLateral tom="marca" className="p-4">
  <DetalhesDaLinha variante="blocos" itens={[{ rotulo: "Cidade", valor: "Recife", icone: <MapPin /> }]} />
</CardComBarraLateral>
/* tom: "marca" (padrão) | "neutro" | "sucesso" | "aviso" | "erro" | "info"; as: o elemento (padrão div). */

/* A Faixa de estado no mesmo card: */
<FaixaDeEstado moldura="barra-lateral" tom="neutro" estado={<ChipDeEstado …/>} titulo="…" texto="…" />`}
      faca={[
        t("Use para um conteúdo que pende de algo acima dele, como uma linha aberta.", "Use para um conteúdo que pende de algo acima dele, como uma linha aberta."),
        t("Escreva o que o card é: a cor da barra só soma às palavras.", "Escreva o que o card é: a cor da barra só soma às palavras."),
      ]}
      naoFaca={[
        t("Arredondar os cantos da esquerda ou pôr borda à esquerda: a barra ocupa esse lado.", "Arredondar os cantos da esquerda ou pôr borda à esquerda: a barra ocupa esse lado."),
        t("Usar como alerta de estado: para isso, use o Alerta.", "Usar como alerta de estado: para isso, use o Alerta."),
      ]}
    >
      <div className="grid gap-4 md:grid-cols-2" data-demo-card-barra>
        {tons.map((x) => (
          <CardComBarraLateral key={x.tom} tom={x.tom} className="p-4">
            <p className="m-0 text-body-sm font-semibold text-foreground">{x.rotulo}</p>
            <p className="m-0 mt-1 text-body-sm text-muted-foreground">{x.texto}</p>
          </CardComBarraLateral>
        ))}
      </div>
      <CardComBarraLateral className="p-4">
        <DetalhesDaLinha
          variante="blocos"
          itens={[
            { rotulo: t("Cidade", "Cidade"), valor: "Recife", icone: <MapPin /> },
            { rotulo: t("Telefone", "Telefone"), valor: <span className="tabular-nums">(00) 91037-2053</span>, icone: <Phone /> },
          ]}
        />
      </CardComBarraLateral>
      <div className="space-y-2">
        <p className="m-0 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Faixa de estado no card com barra lateral", "Faixa de estado no card com barra lateral")}</p>
        <FaixaDeEstado
          moldura="barra-lateral"
          tom="neutro"
          estado={<ChipDeEstado tom="info" icone={<Building2 />}>{t("Fonte pública", "Fonte pública")}</ChipDeEstado>}
          titulo={t("Base de dados de exemplo", "Base de dados de exemplo")}
          texto={t("1.234 registros fictícios vieram de uma fonte pública. A base é atualizada todo mês.", "1.234 registros fictícios vieram de uma fonte pública. A base é atualizada todo mês.")}
        />
      </div>
      <ul className="m-0 list-none space-y-1 p-0 text-body-sm text-muted-foreground">
        <li>• {t("Acessibilidade: a barra é decorativa; o tom também aparece nas palavras. Fundo --card, borda fina --border nos outros três lados.", "Acessibilidade: a barra é decorativa; o tom também aparece nas palavras. Fundo --card, borda fina --border nos outros três lados.")}</li>
        <li>• {t("Estados: sem hover nem clique próprios; dentro de uma área clicável, a área leva o hover.", "Estados: sem hover nem clique próprios; dentro de uma área clicável, a área leva o hover.")}</li>
      </ul>
    </SectionBlock>
  );
}
