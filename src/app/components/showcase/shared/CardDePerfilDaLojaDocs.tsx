import React from "react";
import { useI18n } from "../../../i18n";
import { CardDeLoja } from "../../ui/card-loja";
import { GradeDeCards, ItemDaGrade } from "../../ui/grade-de-cards";
import { SectionHeader } from "./SectionHeader";
import { DataTable, DoDont, Mono } from "./Guidance";

/* Seção "Card de perfil da loja" da página Cards (só no DS FindLook). Lojas e dados fictícios. */

function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="mb-2 text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</p>;
}

function Codigo({ children }: { children: string }) {
  return (
    <pre className="overflow-hidden whitespace-pre-wrap break-words rounded-md border border-border bg-muted p-4 font-[family-name:var(--font-mono)] text-label leading-relaxed text-foreground">
      {children}
    </pre>
  );
}

export function SecaoCardDePerfilDaLoja({ foto, alt }: { foto: string; alt: string }) {
  const { t } = useI18n();
  const acao = { rotulo: "Ver perfil", href: "#card-perfil-loja" };
  return (
    <section id="card-perfil-loja" className="scroll-mt-32">
      <SectionHeader
        title={t("Ready-made component: store profile card", "Componente pronto: card de perfil da loja")}
        description={t(
          "The card that presents a store and leads to its profile: on the map pin, in the store lists and in search results. One component (CardDeLoja) with three variations.",
          "O card que apresenta uma loja e leva ao perfil dela: no pino do mapa, nas listas de lojas e nos resultados de busca. Um componente só (CardDeLoja), com três variações.",
        )}
      />
      <div className="space-y-6">
        <GradeDeCards layout="grade" colunas={{ base: 1, md: 3 }} className="gap-5">
          <ItemDaGrade>
            <Rotulo>{t("Compact (map pin)", "Compacto (pino do mapa)")}</Rotulo>
            <CardDeLoja nome="Ateliê Lume" estilo="Moda autoral" bairro="Batel" exemplo acao={acao} />
          </ItemDaGrade>
          <ItemDaGrade>
            <Rotulo>{t("Vertical with photo (grids)", "Vertical com foto (grades)")}</Rotulo>
            <CardDeLoja nome="Garimpo da Lu" estilo="Brechó · Vintage" bairro="São Francisco" info="Aberto até as 19h (exemplo)" foto={{ src: foto, alt }} exemplo acao={acao} />
          </ItemDaGrade>
          <ItemDaGrade>
            <Rotulo>{t("Action not available yet", "Ação ainda indisponível")}</Rotulo>
            <CardDeLoja nome="Brechó Aurora com um nome bem longo para mostrar o limite de duas linhas" estilo="Vintage e segunda mão" bairro="Centro" exemplo acao={{ rotulo: "Ver perfil", indisponivel: "Perfil disponível quando a loja entrar na rede" }} />
          </ItemDaGrade>
        </GradeDeCards>
        <div>
          <Rotulo>{t("Horizontal with photo (lists and results; vertical on phones)", "Horizontal com foto (listas e resultados; vertical no celular)")}</Rotulo>
          <GradeDeCards colunas={{ base: 1, lg: 2 }} className="gap-5">
            <CardDeLoja orientacao="horizontal" nome="Garimpo da Lu" estilo="Brechó · Vintage" bairro="São Francisco" info="Aberto até as 19h (exemplo)" foto={{ src: foto, alt }} exemplo acao={acao} />
            <CardDeLoja orientacao="horizontal" nome="Ateliê Lume" estilo="Moda autoral" bairro="Batel" foto={{ src: foto, alt }} exemplo acao={acao} />
          </GradeDeCards>
        </div>
        <DataTable
          head={[t("Part (in reading order)", "Parte (na ordem de leitura)"), t("Required?", "Obrigatória?"), t("Rule", "Regra")]}
          rows={[
            [t("1. Photo", "1. Foto"), t("Optional", "Opcional"), t("Front, interior or shop window. Vertical: on top, 16:10. Horizontal: on the left, 2/5 of the width (up to 14rem), full height.", "Fachada, interior ou vitrine. Vertical: em cima, 16:10. Horizontal: à esquerda, 2/5 da largura (até 14rem), na altura inteira.")],
            [t("2. Store name", "2. Nome da loja"), t("Required", "Obrigatório"), t("The title of the card, in bold, up to 2 lines, then ellipsis (whole name in the tooltip).", "O título do card, em negrito, até 2 linhas, depois reticências (o nome inteiro na dica do mouse).")],
            [t("3. Style · neighbourhood", "3. Estilo · bairro"), t("Recommended", "Recomendado"), t("One line with the pin icon (the pin always means place).", "Uma linha com o ícone de pino (o pino sempre quer dizer lugar).")],
            [t("4. Supporting line", "4. Linha de apoio"), t("Optional", "Opcional"), t("A short fact with the clock icon (opening hours).", "Um dado curto com o ícone de relógio (horário).")],
            [t("5. Example tag", "5. Selo de exemplo"), t("Required for fictitious stores", "Obrigatório para lojas fictícias"), t("\"Fictitious example\", in the warning tone, with the icon.", "\"Exemplo fictício\", no tom de aviso, com o ícone.")],
            [t("6. Action", "6. Ação"), t("Recommended", "Recomendada"), t("\"See profile\" in the DS action line: full width in small cards, on the right in wide cards, with the soft divider when there is a photo. Unavailable: the reason in text, linked to the button.", "\"Ver perfil\" na linha da ação do DS: largura toda em cards pequenos, à direita em cards largos, com o divisor suave quando há foto. Indisponível: o motivo em texto, ligado ao botão.")],
          ]}
        />
        <DataTable
          head={[t("Behaviour", "Comportamento"), t("How it works", "Como funciona")]}
          rows={[
            [t("Grid", "Grade"), t("Same height in the row; the action goes down to the base.", "Mesma altura na linha; a ação desce para a base.")],
            [t("Phone", "Celular"), t("Horizontal becomes vertical; the action takes the whole width.", "O horizontal vira vertical; a ação ocupa a largura toda.")],
            [t("Map", "Mapa"), t("Compact variation, opened by the pin; the list beside the map uses ItemDeLoja.", "Variação compacta, aberta pelo pino; a lista ao lado do mapa usa o ItemDeLoja.")],
            [t("Accessibility", "Acessibilidade"), t("article named by the store name; heading level by the nivel prop; photo with useful alternative text.", "article com o nome da loja; nível do título pela prop nivel; foto com texto alternativo útil.")],
          ]}
        />
        <DoDont
          dos={[
            "Uma loja por card, com o nome como título.",
            "Mostrar só o que ajuda a escolher a loja (estilo, bairro, horário).",
            "Marcar toda loja fictícia com o selo de exemplo.",
          ]}
          donts={[
            "Inventar avaliação, distância ou estoque que o sistema não tem.",
            "Dois botões link no card.",
            "Cortar o nome da loja em uma linha só.",
          ]}
        />
        <Codigo>{`import { CardDeLoja } from "@/app/components/ui/card-loja";

<CardDeLoja
  nome="…" estilo="…" bairro="…" info="Aberto até as 19h"
  foto={{ src: "…", alt: "…" }} orientacao="horizontal"   // sem foto: compacto
  acao={{ rotulo: "Ver perfil", href: "/loja/…" }}          // ou indisponivel: "…"
/>`}</Codigo>
        <p className="text-body-sm text-muted-foreground"><Mono>CardDeLoja</Mono> · <Mono>ItemDeLoja</Mono> · <Mono>AcoesDoCard</Mono></p>
      </div>
    </section>
  );
}
