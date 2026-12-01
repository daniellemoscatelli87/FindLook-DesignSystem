import { ArrowRight } from "lucide-react";
import { PageHeader, useGo, type Navigate, type Target } from "./GetStartedShowcase";
import { Timeline } from "../ui/timeline";
import { Button } from "../ui/button";
import { Prosa } from "../ui/prosa";


type PrincipleItem = {
  n: string;
  title: string;
  statement: string;
  practice: string[];
  linkLabel: string;
  target: Target;
};

/* Os seis princípios do Brand Book FindLook (17 / Princípios de design: "A plataforma conduz."). */
const principles: PrincipleItem[] = [
  {
    n: "01",
    title: "Intuitiva",
    statement: "Uma ação principal por etapa; caminhos previsíveis.",
    practice: [
      "Cada tela tem um CTA primário em pink e, no máximo, ações secundárias em contorno ou texto.",
      "O próximo passo fica visível sem rolar a tela no celular.",
    ],
    linkLabel: "Usabilidade › Hierarquia de ações",
    target: { page: "usability", anchor: "ux-hierarchy" },
  },
  {
    n: "02",
    title: "Didática",
    statement: "Mostrar o que fazer, por que fazer e o próximo passo.",
    practice: [
      "Formulários explicam o motivo do dado antes de pedi-lo (por exemplo, por que informar a região).",
      "Depois de uma ação, a interface diz o que aconteceu e o que vem em seguida.",
    ],
    linkLabel: "Usabilidade › Status do sistema",
    target: { page: "usability", anchor: "ux-feedback" },
  },
  {
    n: "03",
    title: "Transparente",
    statement: "Diferenciar o confirmado, o estimado e o desatualizado.",
    practice: [
      "Todo dado de peça ou loja carrega um estado: confirmado pela loja, a confirmar, esgotado, sugerido por IA ou desatualizado.",
      "Nunca comunicar um estado só com cor: sempre ícone e texto.",
    ],
    linkLabel: "Estados de informação",
    target: { page: "states", anchor: "states-lista" },
  },
  {
    n: "04",
    title: "Inclusiva",
    statement: "Meta WCAG 2.2 AA: teclado, foco, contraste e rótulos.",
    practice: [
      "Branco sobre pink passa o AA (4,5:1); texto corrido em pink sobre branco usa pink-600 (6,4:1).",
      "Todo componente é operável por teclado, com foco visível e rótulo acessível.",
    ],
    linkLabel: "Acessibilidade › Contraste",
    target: { page: "accessibility", anchor: "a11y-contrast" },
  },
  {
    n: "05",
    title: "Mobile-first",
    statement: "Começar pelas telas e interações do celular.",
    practice: [
      "Componentes são desenhados primeiro para 360 px de largura e alvos de toque de 44 px.",
      "A busca por foto e por descrição é a primeira interação pensada em cada jornada.",
    ],
    linkLabel: "Usabilidade › Tamanho do alvo",
    target: { page: "usability", anchor: "ux-targets" },
  },
  {
    n: "06",
    title: "Escalável",
    statement: "Componentes reutilizáveis e linguagem compartilhada.",
    practice: [
      "Consumidores e lojistas usam os mesmos componentes com conteúdos diferentes.",
      "Toda decisão visual tem nome: o mesmo token no design e no código.",
    ],
    linkLabel: "Design Tokens › As três camadas",
    target: { page: "tokens", anchor: "tokens-hierarchy" },
  },
];

const anchorId = (p: PrincipleItem) => `principle-${p.n}`;

/* Princípios de design: só peças do DS. O topo é o PageHeader (EtiquetaComMarcador + Heading); os princípios ficam
   na Timeline do DS (número no marcador, título, frase, "Na prática" com a lista e o botão de link "Saiba mais"). */
export function PrinciplesShowcase({ onNavigate }: { onNavigate: Navigate }) {
  const go = useGo(onNavigate);

  const etapas = principles.map((p) => ({
    icone: <span className="text-body-sm font-semibold tabular-nums">{p.n}</span>,
    titulo: <span id={anchorId(p)} className="scroll-mt-32">{p.title}</span>,
    descricao: (
      <>
        <span className="block text-foreground">{p.statement}</span>
        <Prosa tamanho="sm" className="mt-4">
          <p><strong>Na prática</strong></p>
          <ul>
            {p.practice.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Prosa>
        <Button variant="link" className="mt-3 px-0 has-[>svg]:px-0" onClick={() => go(p.target)}>
          Saiba mais<span className="sr-only"> sobre {p.linkLabel}</span>
          <ArrowRight aria-hidden />
        </Button>
      </>
    ),
  }));

  return (
    <div className="space-y-10 min-w-0">
      <PageHeader
        eyebrow="Início"
        title="Princípios de **design**"
        description="A plataforma conduz. Seis diretrizes do brand book que orientam produto, conteúdo e interação em todas as jornadas da FindLook."
      />
      <section aria-label="Princípios">
        <Timeline etapas={etapas} nivel={2} />
      </section>
      <p className="text-label text-muted-foreground">Versão 1.0 · 2026 · Fonte: Brand Book FindLook v1.0</p>
    </div>
  );
}
