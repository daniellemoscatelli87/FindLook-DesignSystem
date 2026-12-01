import React, { useState } from "react";
import { ArrowRight, Minus, RefreshCw, Sparkles } from "lucide-react";
import { useI18n } from "../../../i18n";
import { Timeline } from "../../ui/timeline";
import { ChipDeEstado, type TomDoChip } from "../../ui/chip-de-estado";
import { Button } from "../../ui/button";
import { changelog, type ChangeKind } from "./changelog";

/* Novidades da página inicial: a Timeline do DS com, em cada item, o título, uma frase curta, a etiqueta do tipo
   (ChipDeEstado), a data e o botão Visualizar, que leva à página ou à seção da mudança. Mostra as mais recentes
   primeiro e abre mais itens com "Ver mais". O texto completo de cada mudança (detalhes) fica só no código. */

const PRIMEIROS = 6;
const POR_VEZ = 10;

const TIPO: Record<ChangeKind, { en: string; pt: string; tom: TomDoChip; Icone: typeof Sparkles }> = {
  New: { en: "New", pt: "Novo", tom: "marca", Icone: Sparkles },
  Updated: { en: "Updated", pt: "Atualizado", tom: "neutro", Icone: RefreshCw },
  Removed: { en: "Removed", pt: "Removido", tom: "neutro", Icone: Minus },
};
const MES_PT: Record<string, string> = { Jan: "Jan", Feb: "Fev", Mar: "Mar", Apr: "Abr", May: "Mai", Jun: "Jun", Jul: "Jul", Aug: "Ago", Sep: "Set", Oct: "Out", Nov: "Nov", Dec: "Dez" };

export function Novidades({ onNavigate }: { onNavigate: (page: string, anchor?: string) => void }) {
  const { t, bi, lang } = useI18n();
  const [quantos, setQuantos] = useState(PRIMEIROS);
  const data = (d: string) => (lang === "pt" ? d.replace(/^[A-Za-z]{3}/, m => MES_PT[m] ?? m) : d);
  const visiveis = changelog.slice(0, quantos);
  const restantes = changelog.length - visiveis.length;

  const etapas = visiveis.map(e => {
    const tipo = TIPO[e.kind] ?? TIPO.Updated;
    return {
      icone: <tipo.Icone aria-hidden />,
      titulo: bi(e.title),
      descricao: (
        <>
          <span className="block [text-wrap:pretty]">{bi(e.desc)}</span>
          <span className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
            <ChipDeEstado tom={tipo.tom} icone={<tipo.Icone />}>{t(tipo.en, tipo.pt)}</ChipDeEstado>
            <time className="text-label text-muted-foreground">{data(e.date)}</time>
            {e.page && (
              <Button variant="link" className="px-0 has-[>svg]:px-0 sm:ml-auto" onClick={() => onNavigate(e.page!, e.anchor)}>
                {t("View", "Visualizar")}
                <span className="sr-only">: {bi(e.title)}</span>
                <ArrowRight aria-hidden />
              </Button>
            )}
          </span>
        </>
      ),
    };
  });

  return (
    <div>
      {/* key: a Timeline mede os itens quando monta; ao abrir mais itens, ela recomeça com a lista nova. */}
      <h3 className="sr-only">{t("Latest changes", "Últimas mudanças")}</h3>
      <Timeline key={quantos} etapas={etapas} />
      {restantes > 0 && (
        <div className="mt-8 flex justify-center">
          <Button variant="secondary" onClick={() => setQuantos(q => q + POR_VEZ)}>
            {t("See more", "Ver mais")}{" "}
            <span className="text-muted-foreground">({restantes})</span>
          </Button>
        </div>
      )}
    </div>
  );
}
