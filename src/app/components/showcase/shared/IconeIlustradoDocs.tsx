import React from "react";
import { BadgeCheck, Check, Package, Store, Truck } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { DataTable } from "./Guidance";
import { Button } from "../../ui/button";
import { IconeIlustrado } from "../../ui/icone-ilustrado";

/*
 * Documentação do IconeIlustrado (ui/icone-ilustrado.tsx): um ícone da família do DS em tamanho de ilustração, para dar
 * rosto a uma janela de detalhes ou a um bloco, sem desenhar uma ilustração à mão. Só em português (o en repete o
 * português).
 */

const API = `import { IconeIlustrado } from "@/app/components/ui/icone-ilustrado";
import { Package, Check } from "lucide-react";

// Ao lado do título de uma janela de detalhes (SobreposicaoCabecalho)
<SobreposicaoCabecalho
  situacao={<ChipDeEstado tom="sucesso" icone={<CircleCheck />}>Entregue</ChipDeEstado>}
  titulo="Pedido 1042"
  descricao="Feito em 3 de março, às 14h20."
  ilustracao={<IconeIlustrado icone={<Package />} selo={<Check />} />}
/>

// Tamanho menor, sem brilhos
<IconeIlustrado icone={<Store />} tamanho="sm" brilhos={false} />`;

export function SecaoIconeIlustrado({ id }: { id: string }) {
  const { t } = useI18n();
  const [chave, setChave] = React.useState(0);
  return (
    <SectionBlock
      id={id}
      titulo={t("Ícone ilustrado", "Ícone ilustrado")}
      quando={t("Um ícone da família do DS (o traço da Lucide) grande, na cor de texto da marca, sobre uma mancha suave na cor de destaque clara, com um selo opcional no canto (um check) e três traços de brilho. Dá rosto a uma janela de detalhes ou ao topo de um bloco (um pedido entregue, um cadastro aprovado) sem desenhar uma ilustração. É decorativo: o título e a situação ao lado dizem o que ele mostra.", "Um ícone da família do DS (o traço da Lucide) grande, na cor de texto da marca, sobre uma mancha suave na cor de destaque clara, com um selo opcional no canto (um check) e três traços de brilho. Dá rosto a uma janela de detalhes ou ao topo de um bloco (um pedido entregue, um cadastro aprovado) sem desenhar uma ilustração. É decorativo: o título e a situação ao lado dizem o que ele mostra.")}
      arquivo="ui/icone-ilustrado.tsx"
      nomes={["IconeIlustrado"]}
      api={API}
      faca={[
        t("Use ao lado do título de uma janela de detalhes (ilustracao do SobreposicaoCabecalho) ou no topo de um bloco.", "Use ao lado do título de uma janela de detalhes (ilustracao do SobreposicaoCabecalho) ou no topo de um bloco."),
        t("Faça o selo repetir o que o texto já diz (o check de um pedido entregue, junto da situação \"Entregue\").", "Faça o selo repetir o que o texto já diz (o check de um pedido entregue, junto da situação \"Entregue\")."),
        t("Um por área: ele chama a atenção e perde a força se repetido.", "Um por área: ele chama a atenção e perde a força se repetido."),
      ]}
      naoFaca={[
        t("Não use no lugar de um botão nem de um ícone com base (IconeComBase): ele não se toca.", "Não use no lugar de um botão nem de um ícone com base (IconeComBase): ele não se toca."),
        t("Não faça do selo a única forma de saber o estado: o texto sempre diz.", "Não faça do selo a única forma de saber o estado: o texto sempre diz."),
        t("Não troque as cores: a mancha e o ícone seguem os tokens da marca.", "Não troque as cores: a mancha e o ícone seguem os tokens da marca."),
      ]}
    >
      <ShowcaseCard rotulo={t("Variações", "Variações")}>
        <div key={chave} className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {[
            { rotulo: t("md, com selo", "md, com selo"), el: <IconeIlustrado icone={<Package />} selo={<Check />} /> },
            { rotulo: t("md, sem selo", "md, sem selo"), el: <IconeIlustrado icone={<Truck />} /> },
            { rotulo: t("sm, com selo", "sm, com selo"), el: <IconeIlustrado icone={<BadgeCheck />} selo={<Check />} tamanho="sm" /> },
            { rotulo: t("sm, sem brilhos", "sm, sem brilhos"), el: <IconeIlustrado icone={<Store />} tamanho="sm" brilhos={false} /> },
          ].map((v) => (
            <figure key={v.rotulo} className="m-0 flex flex-col items-center gap-3">
              <div className="flex h-24 items-center justify-center">{v.el}</div>
              <figcaption className="text-label text-muted-foreground">{v.rotulo}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-6 flex justify-end max-sm:*:w-full">
          <Button variant="secondary" onClick={() => setChave((n) => n + 1)}>{t("Ver a entrada de novo", "Ver a entrada de novo")}</Button>
        </div>
      </ShowcaseCard>
      <DataTable
        head={[t("Parte", "Parte"), t("Como é", "Como é")]}
        rows={[
          [t("Tamanhos", "Tamanhos"), t("md (padrão): 128 × 88 px, ícone de 56 px e selo de 32 px. sm: 96 × 64 px, ícone de 40 px e selo de 24 px.", "md (padrão): 128 × 88 px, ícone de 56 px e selo de 32 px. sm: 96 × 64 px, ícone de 40 px e selo de 24 px.")],
          [t("Cores", "Cores"), t("Mancha em --primary-muted; ícone e brilhos em --primary-text; selo em --primary com o check em --primary-foreground e um anel na cor do card, para destacar do ícone.", "Mancha em --primary-muted; ícone e brilhos em --primary-text; selo em --primary com o check em --primary-foreground e um anel na cor do card, para destacar do ícone.")],
          [t("Movimento", "Movimento"), t("Entra com um leve crescimento e o selo aparece logo depois (--duration-slow, --ease-back). Com \"menos movimento\", aparece parado.", "Entra com um leve crescimento e o selo aparece logo depois (--duration-slow, --ease-back). Com \"menos movimento\", aparece parado.")],
          [t("Acessibilidade", "Acessibilidade"), t("Decorativo: fica fora da leitura de tela (aria-hidden). O título e a situação ao lado dizem o que ele mostra; a cor nunca é a única informação.", "Decorativo: fica fora da leitura de tela (aria-hidden). O título e a situação ao lado dizem o que ele mostra; a cor nunca é a única informação.")],
          [t("Na janela", "Na janela"), t("À direita do título e da descrição; some quando o cabeçalho encolhe ao rolar. Exemplo em Janelas e folhas › Detalhes de um item.", "À direita do título e da descrição; some quando o cabeçalho encolhe ao rolar. Exemplo em Janelas e folhas › Detalhes de um item.")],
        ]}
      />
    </SectionBlock>
  );
}
