import React from "react";
import { useI18n } from "../../../i18n";
import { SectionBlock, CodeBlock } from "./SectionBlock";
import { CardDeDepoimento } from "../../ui/card-de-depoimento";
import { CarrosselDeDepoimentos } from "../../ui/carrossel-de-depoimentos";

/* Carrossel de depoimentos: a documentação do componente, igual nos dois DS (só os exemplos mudam). */
const BASE = import.meta.env.BASE_URL;

export function SecaoCarrosselDeDepoimentos() {
  const { t } = useI18n();
  const curto = "Depoimento de exemplo: no produto, este texto vem do feedback real de quem usou a plataforma, com autorização.";
  const longo = "Depoimento de exemplo mais longo: conta como a pessoa encontrou a peça, como foi o atendimento da loja e por que voltaria.";
  const depoimentos = [1, 2, 3, 4, 5].map(i => ({ nome: i % 2 ? `Pessoa de exemplo ${i}` : `Lojista de exemplo ${i}`, cargo: i % 2 ? "Cliente em Curitiba" : "Proprietária", perfil: (i % 2 ? "consumidor" : "lojista") as "consumidor" | "lojista", nota: 5, texto: i % 2 ? longo : curto }));
  const cards = depoimentos.map(d => (
    <CardDeDepoimento key={d.nome} nome={d.nome} cargo={d.cargo} perfil={d.perfil} nota={d.nota}>
      “{d.texto} <strong>Trecho principal em destaque.</strong>”
    </CardDeDepoimento>
  ));
  return (
    <SectionBlock
      id="site-carrossel-depoimentos"
      titulo={t("Carrossel de depoimentos", "Carrossel de depoimentos")}
      quando={t("Os cards de depoimento lado a lado, com as setas embaixo: um por tela no celular (o próximo aparece na borda), dois a partir de 640 px e três a partir de 1024 px, todos com a mesma altura. A trilha rola para o lado (com o dedo, o mouse, as setas ou o teclado) e para no começo de cada card; cada seta anda um card e fica desabilitada no começo ou no fim. O respiro para o hover faz parte do componente, nos dois temas: 16 px em cima da trilha para a subida de 6 px, 96 px embaixo para a sombra (as setas ficam 48 px abaixo dos cards) e, dos lados, a trilha avança sobre o respiro da seção (16 px no celular, 24 px a partir de 640 px) e se apaga aos poucos ali, então a sombra nunca termina numa linha.", "Os cards de depoimento lado a lado, com as setas embaixo: um por tela no celular (o próximo aparece na borda), dois a partir de 640 px e três a partir de 1024 px, todos com a mesma altura. A trilha rola para o lado (com o dedo, o mouse, as setas ou o teclado) e para no começo de cada card; cada seta anda um card e fica desabilitada no começo ou no fim. O respiro para o hover faz parte do componente, nos dois temas: 16 px em cima da trilha para a subida de 6 px, 96 px embaixo para a sombra (as setas ficam 48 px abaixo dos cards) e, dos lados, a trilha avança sobre o respiro da seção (16 px no celular, 24 px a partir de 640 px) e se apaga aos poucos ali, então a sombra nunca termina numa linha.")}
      arquivo="ui/carrossel-de-depoimentos.tsx · ui/ligar-carrossel-de-depoimentos.ts · styles/theme.css (.ds-carrossel-depoimentos)"
      nomes={["CarrosselDeDepoimentos", "ligarCarrosselDeDepoimentos"]}
      api={`<CarrosselDeDepoimentos rotulo="Depoimentos" textos={{ anterior: "Depoimentos anteriores", proximo: "Próximos depoimentos" }}>
  <CardDeDepoimento nome="…" cargo="…">…</CardDeDepoimento>
  …
</CarrosselDeDepoimentos>`}
      faca={[
        t("Use sempre que os depoimentos aparecem lado a lado com setas: ele já tem o respiro do hover e as setas do DS.", "Use sempre que os depoimentos aparecem lado a lado com setas: ele já tem o respiro do hover e as setas do DS."),
        t("Deixe pelo menos o respiro dos lados da seção (16 px no celular, 24 px a partir de 640 px): a trilha usa esse espaço para a sombra.", "Deixe pelo menos o respiro dos lados da seção (16 px no celular, 24 px a partir de 640 px): a trilha usa esse espaço para a sombra."),
        t("Nas páginas de HTML puro, use as mesmas classes e chame ligarCarrosselDeDepoimentos().", "Nas páginas de HTML puro, use as mesmas classes e chame ligarCarrosselDeDepoimentos()."),
      ]}
      naoFaca={[
        t("Não monte o carrossel à mão com o Carousel, respiros e setas próprias: o respiro e a navegação ficariam diferentes em cada página.", "Não monte o carrossel à mão com o Carousel, respiros e setas próprias: o respiro e a navegação ficariam diferentes em cada página."),
        t("Não acrescente pontinhos, contador ou outras setas: a navegação são as duas setas do DS.", "Não acrescente pontinhos, contador ou outras setas: a navegação são as duas setas do DS."),
        t("Não ponha o carrossel dentro de uma caixa que corta o que passa (overflow: hidden) sem respiro em volta.", "Não ponha o carrossel dentro de uma caixa que corta o que passa (overflow: hidden) sem respiro em volta."),
      ]}
    >
      <div className="space-y-2" data-demo="carrossel-depoimentos">
        <h3 className="text-body-sm font-semibold text-foreground">{t("Ao vivo: no tema da página", "Ao vivo: no tema da página")}</h3>
        <CarrosselDeDepoimentos rotulo={t("Depoimentos de exemplo", "Depoimentos de exemplo")}>{cards}</CarrosselDeDepoimentos>
      </div>
      <div className="space-y-2" data-demo="carrossel-depoimentos-escuro">
        <h3 className="text-body-sm font-semibold text-foreground">{t("Ao vivo: tema escuro", "Ao vivo: tema escuro")}</h3>
        <div className="dark rounded-lg bg-background px-4 pt-6 pb-8 sm:px-6">
          <CarrosselDeDepoimentos rotulo={t("Depoimentos de exemplo, tema escuro", "Depoimentos de exemplo, tema escuro")}>{cards}</CarrosselDeDepoimentos>
        </div>
      </div>
      <p className="m-0 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
        {t("Acessibilidade: a trilha é uma região com nome, alcançável pelo teclado (as setas do teclado a rolam); as setas são botões de verdade, com nome e a dica do DS, ligadas à trilha (aria-controls), desabilitadas nas pontas, com 40 px no mouse e 44 px no toque. Com menos movimento, a trilha anda sem rolagem suave.", "Acessibilidade: a trilha é uma região com nome, alcançável pelo teclado (as setas do teclado a rolam); as setas são botões de verdade, com nome e a dica do DS, ligadas à trilha (aria-controls), desabilitadas nas pontas, com 40 px no mouse e 44 px no toque. Com menos movimento, a trilha anda sem rolagem suave.")}
      </p>
      <div className="space-y-2">
        <h3 className="text-body-sm font-semibold text-foreground">{t("Em páginas de HTML puro (as mesmas classes)", "Em páginas de HTML puro (as mesmas classes)")}</h3>
        <CodeBlock>{`<div class="ds-carrossel-depoimentos">
  <div class="ds-carrossel-depoimentos__trilha" id="depoimentos-trilha" role="region" aria-label="Depoimentos" tabindex="0">
    <div class="ds-carrossel-depoimentos__item"><figure class="ds-card-depoimento ds-com-luz ds-com-luz--sem-contorno">…</figure></div>
    …
  </div>
  <div class="ds-carrossel-depoimentos__nav">
    <button type="button" class="ds-carrossel-depoimentos__botao" data-carrossel="anterior" aria-controls="depoimentos-trilha" aria-label="Depoimentos anteriores" data-ds-dica="Depoimentos anteriores">(ArrowLeft)</button>
    <button type="button" class="ds-carrossel-depoimentos__botao" data-carrossel="proximo" aria-controls="depoimentos-trilha" aria-label="Próximos depoimentos" data-ds-dica="Próximos depoimentos">(ArrowRight)</button>
  </div>
</div>
<script type="module">import { ligarCarrosselDeDepoimentos } from "…/ui/ligar-carrossel-de-depoimentos"; ligarCarrosselDeDepoimentos();</script>`}</CodeBlock>
      </div>
    </SectionBlock>
  );
}
