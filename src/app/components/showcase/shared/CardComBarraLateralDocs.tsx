import React from "react";
import { Building2, MapPin, Phone } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionBlock } from "./SectionBlock";
import { CardComBarraLateral } from "../../ui/card-com-barra-lateral";
import { DetalhesDaLinha } from "../../ui/tabela-adaptavel";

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

/* Aviso com ícone: ícone grande à esquerda, alinhado ao topo do título; título e texto à direita, sem divisória */
<CardComBarraLateral icone={<Building2 />} titulo="Base de dados de exemplo" descricao="1.234 registros vieram de uma fonte pública." />`}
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
      <div className="space-y-2" data-demo-aviso-com-icone>
        <p className="m-0 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Aviso com ícone: de onde vêm os dados", "Aviso com ícone: de onde vêm os dados")}</p>
        <CardComBarraLateral
          icone={<Building2 />}
          titulo={t("Base de dados de exemplo", "Base de dados de exemplo")}
          descricao={t("1.234 registros fictícios vieram de uma fonte pública. A base é atualizada todo mês.", "1.234 registros fictícios vieram de uma fonte pública. A base é atualizada todo mês.")}
        />
      </div>
      <ul className="m-0 list-none space-y-1 p-0 text-body-sm text-muted-foreground">
        <li>• {t("Acessibilidade: a barra é decorativa; o tom também aparece nas palavras. Fundo --card, borda fina --border nos outros três lados.", "Acessibilidade: a barra é decorativa; o tom também aparece nas palavras. Fundo --card, borda fina --border nos outros três lados.")}</li>
        <li>• {t("Ícone do aviso que só informa: ícone na cor da marca sobre o cinza um tom mais forte (--secondary), para a base aparecer no branco do card.", "Ícone do aviso que só informa: ícone na cor da marca sobre o cinza um tom mais forte (--secondary), para a base aparecer no branco do card.")}</li>
        <li>• {t("Estados: sem hover nem clique próprios; dentro de uma área clicável, a área leva o hover.", "Estados: sem hover nem clique próprios; dentro de uma área clicável, a área leva o hover.")}</li>
        <li>• {t("Celular (abaixo de 640 px): a barra vai para o topo do card, na largura toda; o lado de cima fica reto e os cantos arredondados vão para baixo. O ícone do aviso continua ao lado do título. Vale para os cards soltos; na tabela mestre, no celular, os detalhes da linha aberta não usam este card: abrem numa sanfona dentro do próprio registro.", "Celular (abaixo de 640 px): a barra vai para o topo do card, na largura toda; o lado de cima fica reto e os cantos arredondados vão para baixo. O ícone do aviso continua ao lado do título. Vale para os cards soltos; na tabela mestre, no celular, os detalhes da linha aberta não usam este card: abrem numa sanfona dentro do próprio registro.")}</li>
      </ul>
    </SectionBlock>
  );
}
