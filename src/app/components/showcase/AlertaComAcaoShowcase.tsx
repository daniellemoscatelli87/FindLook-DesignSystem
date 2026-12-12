import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ClipboardCheck, Loader2 } from "lucide-react";
import { AlertaComAcao, BotaoDoAlerta, LinkDoAlerta } from "../ui/alerta-com-acao";
import { Callout, DataTable, DoDont, Mono } from "./shared/Guidance";
import { VejaEm } from "./shared/VejaEm";

/**
 * Documentação do Alerta com ação. As regras repetem o comentário de ui/alerta-com-acao.tsx; os textos são de exemplo.
 */

function Rotulo({ children }: { children: React.ReactNode }) {
  return <h4 className="mb-4 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</h4>;
}

/* Exemplo de painel administrativo, com a ação simulada: carregando, depois o alerta passa para sucesso. */
function DemoAvisoDaLoja() {
  const [fase, setFase] = useState<"aviso" | "confirmando" | "confirmado">("aviso");
  const area = useRef<HTMLDivElement>(null);
  const primeiraVez = useRef(true);
  useEffect(() => {
    if (fase !== "confirmando") return;
    const id = window.setTimeout(() => setFase("confirmado"), 700);
    return () => window.clearTimeout(id);
  }, [fase]);
  // O botão clicado some: o foco vai para a ação seguinte visível
  useEffect(() => {
    if (primeiraVez.current) { primeiraVez.current = false; return; }
    if (fase === "confirmando") return;
    area.current?.querySelector<HTMLElement>(fase === "confirmado" ? '[data-slot="link-do-alerta"]' : '[data-slot="botao-do-alerta"]')?.focus();
  }, [fase]);

  return (
    <div ref={area}>
      {fase === "confirmado" ? (
        <AlertaComAcao
          tom="sucesso"
          titulo="Peças conferidas hoje"
          acoes={<>
            <LinkDoAlerta onClick={() => setFase("aviso")}>Rever aviso</LinkDoAlerta>
            <BotaoDoAlerta><ArrowRight aria-hidden />Ver peças</BotaoDoAlerta>
          </>}
        >
          Elas continuam aparecendo para quem procura na plataforma.
        </AlertaComAcao>
      ) : (
        <AlertaComAcao
          tom="aviso"
          titulo={<>Sua loja vai ficar pausada na <span className="whitespace-nowrap">quarta-feira</span></>}
          acoes={
            <BotaoDoAlerta onClick={() => fase === "aviso" && setFase("confirmando")} aria-busy={fase === "confirmando"}>
              {fase === "confirmando"
                ? <><Loader2 aria-hidden className="animate-spin motion-reduce:animate-none" />Confirmando…</>
                : <><ClipboardCheck aria-hidden />Confirmar peças</>}
            </BotaoDoAlerta>
          }
        >
          <p>Faz alguns dias que não recebemos notícias das suas vendas. Com a loja pausada, as peças deixam de aparecer para quem procura na plataforma, para ninguém procurar uma peça que já foi vendida. Confirme para elas continuarem aparecendo.</p>
          <p><strong>Vendeu alguma peça?</strong> Marque como <strong>“vendida”</strong> antes de confirmar.</p>
        </AlertaComAcao>
      )}
    </div>
  );
}

function DemoInfoFechavel() {
  const [aberto, setAberto] = useState(true);
  const area = useRef<HTMLDivElement>(null);
  const primeiraVez = useRef(true);
  useEffect(() => {
    if (primeiraVez.current) { primeiraVez.current = false; return; }
    area.current?.querySelector<HTMLElement>(aberto ? '[data-slot="botao-do-alerta"]' : "button")?.focus();
  }, [aberto]);
  return (
    <div ref={area} className="h-full">
      {aberto ? (
        <AlertaComAcao
          tom="info"
          titulo="Nova versão do catálogo"
          onFechar={() => setAberto(false)}
          acoes={<>
            <LinkDoAlerta onClick={() => setAberto(false)}>Agora não</LinkDoAlerta>
            <BotaoDoAlerta>Ver novidades</BotaoDoAlerta>
          </>}
        >
          As peças agora mostram o tamanho na lista. Você pode mudar isso nas configurações.
        </AlertaComAcao>
      ) : (
        <div className="flex h-full min-h-[120px] flex-col items-start justify-center gap-3 rounded-lg border border-dashed border-border px-6 py-5">
          <p className="text-body-sm text-muted-foreground">Você fechou o aviso.</p>
          <LinkDoAlerta onClick={() => setAberto(true)}>Mostrar aviso</LinkDoAlerta>
        </div>
      )}
    </div>
  );
}

/* Contraste do texto do botão (cor de texto do tom com 30% de --foreground) sobre o fundo do botão (cor do tom a 18%
   sobre o card; 30% no aviso), medido no navegador, tema claro e escuro. */
const CONTRASTE_DO_BOTAO: { nome: string; token: string; contraste: string }[] = [
  { nome: "Info", token: "--info-text", contraste: "7,2:1 · 6,5:1 (mouse em cima: 6,7:1 · 5,9:1)" },
  { nome: "Sucesso", token: "--success-text", contraste: "7,2:1 · 6,6:1 (mouse em cima: 6,8:1 · 5,9:1)" },
  { nome: "Aviso", token: "--warning-text", contraste: "6,7:1 · 5,5:1 (mouse em cima: 6,5:1 · 4,92:1)" },
  { nome: "Erro", token: "--error-text", contraste: "7,5:1 · 8,4:1 (mouse em cima: 6,9:1 · 8,0:1)" },
];

const exemploDeCodigo = `import { AlertaComAcao, BotaoDoAlerta, LinkDoAlerta } from "@/app/components/ui/alerta-com-acao";

<AlertaComAcao
  tom="aviso"
  titulo="WhatsApp sem confirmação"
  acoes={<>
    <LinkDoAlerta onClick={adiar}>Lembrar depois</LinkDoAlerta>
    <BotaoDoAlerta onClick={confirmar}>Confirmar número</BotaoDoAlerta>
  </>}
>
  O número da loja ainda não foi confirmado. Sem ele, não dá para cadastrar peças.
</AlertaComAcao>`;

export function AlertaComAcaoDoc() {
  return (
    <div className="space-y-10">
      <div>
        <h3 className="font-[family-name:var(--font-display)] text-h4 font-semibold tracking-[-0.01em] text-foreground">Alerta com ação</h3>
        <p className="mt-1 max-w-3xl text-body leading-relaxed text-muted-foreground">
          Alerta que pede uma ação de quem lê. O mesmo desenho do Alerta, com as ações embaixo do texto: uma ação principal cheia no tom e, se precisar, uma secundária em forma de link, à esquerda dela. Componente <Mono>AlertaComAcao</Mono>, com <Mono>BotaoDoAlerta</Mono> e <Mono>LinkDoAlerta</Mono>, em <Mono>ui/alerta-com-acao.tsx</Mono>.
        </p>
      </div>

      <div>
        <Rotulo>Exemplo: aviso no painel administrativo</Rotulo>
        <DemoAvisoDaLoja />
      </div>

      <div>
        <Rotulo>Os 4 estados (textos de exemplo)</Rotulo>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <DemoInfoFechavel />
          <AlertaComAcao tom="sucesso" titulo="Peças conferidas hoje" acoes={<BotaoDoAlerta><ArrowRight aria-hidden />Ver peças</BotaoDoAlerta>}>
            Elas continuam aparecendo para quem procura na plataforma.
          </AlertaComAcao>
          <AlertaComAcao tom="aviso" titulo="WhatsApp sem confirmação" acoes={<><LinkDoAlerta>Lembrar depois</LinkDoAlerta><BotaoDoAlerta>Confirmar número</BotaoDoAlerta></>}>
            O número da loja ainda não foi confirmado. Sem ele, não dá para cadastrar peças.
          </AlertaComAcao>
          <AlertaComAcao tom="erro" titulo="Sua loja está pausada" acoes={<><LinkDoAlerta>Ver peças</LinkDoAlerta><BotaoDoAlerta>Reativar loja</BotaoDoAlerta></>}>
            Suas peças não aparecem para quem procura na plataforma. Confirme para elas voltarem a aparecer.
          </AlertaComAcao>
        </div>
      </div>

      <div>
        <Rotulo>Com tópicos e etapas (textos de exemplo)</Rotulo>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <AlertaComAcao tom="aviso" titulo="Faltam dados da loja" acoes={<><LinkDoAlerta>Depois</LinkDoAlerta><BotaoDoAlerta>Completar perfil</BotaoDoAlerta></>}>
            <p>Para a loja aparecer nas buscas, preencha:</p>
            <ul>
              <li>Horário de funcionamento</li>
              <li>Foto da fachada</li>
            </ul>
          </AlertaComAcao>
          <AlertaComAcao tom="info" titulo="Como publicar uma peça" acoes={<BotaoDoAlerta>Publicar peça</BotaoDoAlerta>}>
            <ol>
              <li>Tire a foto da peça.</li>
              <li>Preencha o tamanho e o preço.</li>
              <li>Toque em Publicar.</li>
            </ol>
          </AlertaComAcao>
        </div>
        <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
          A descrição pode ter tópicos (<Mono>&lt;ul&gt;</Mono>) ou etapas (<Mono>&lt;ol&gt;</Mono>), com os marcadores em negrito, no cinza da descrição, e 4 px entre os itens.
        </p>
      </div>

      <div>
        <Rotulo>Quando as ações não cabem lado a lado (textos de exemplo)</Rotulo>
        <div className="max-w-[18rem]">
          <AlertaComAcao tom="erro" titulo="Pagamento recusado" acoes={<><LinkDoAlerta>Outro cartão</LinkDoAlerta><BotaoDoAlerta>Tentar de novo</BotaoDoAlerta></>}>
            O banco não autorizou a cobrança.
          </AlertaComAcao>
        </div>
        <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
          Uma ação nunca fica embaixo da outra, nem no celular. Quando o link e o botão não cabem lado a lado, o link vai para um botão redondo de três pontinhos verticais (“Mais ações”), de 32 px, num círculo cheio com o mesmo fundo do botão principal, no lugar do link, à esquerda do botão. Ele abre o menu do DS com a ação. Quando há espaço de novo, o link volta para a linha.
        </p>
      </div>

      <div>
        <Rotulo>Como é</Rotulo>
        <DataTable
          head={["Parte", "Como é"]}
          rows={[
            ["Caixa, ícone e texto", "Os do Alerta: respiro de 12 × 16 px, ícone com base de 40 px à esquerda, título de 14 px em negrito na cor de texto do tom e descrição de 14 px, peso regular, em cinza (--muted-foreground), 4 px abaixo do título. Com descrição maior, o título fica alinhado com o topo do ícone."],
            ["Lugar das ações", "Sempre embaixo do texto, nunca ao lado, na coluna do texto: alinhadas com o título, nunca com o ícone, no computador e no celular."],
            ["Ordem", "Fixa: o link (secundária) sempre à esquerda e o botão cheio (principal) sempre à direita."],
            ["Botão (BotaoDoAlerta)", "Uma só ação principal, em cápsula, cheia no tom: o fundo é o mesmo da base do ícone, e o texto usa a cor de texto do tom com 30% de --foreground. 32 px de altura em todas as telas."],
            ["Link (LinkDoAlerta)", "Sublinhado, na cor de texto do tom (alerta azul, link azul; alerta vermelho, link vermelho). Mesma altura do botão: 32 px."],
            ["Rótulos", "No máximo 2 palavras, numa linha só: o rótulo do botão nunca quebra."],
            ["Toque", "No celular ou em tela de toque, botão, link e três pontinhos ganham área de toque de 44 px por fora, sem aparecer; o desenho continua com 32 px."],
            ["Celular", "O ícone pode sair (ocultarIconeNoCelular); aí o texto e as ações começam na borda do respiro."],
            ["Fechar (\"x\")", "Opcional (onFechar), na cor de texto do tom, como no Alerta."],
            ["Só um link", "Quando a única ação é secundária (por exemplo, \"Começar do zero\"), o alerta tem só o link, embaixo do texto e alinhado com o título, sem botão cheio."],
            ["Acordeão", "Nunca: com ações, o alerta não recolhe a descrição. Sem ações, segue a regra do Alerta: aberto por padrão, e acordeão com \"Saiba mais\" só num erro longo (recolhivel)."],
          ]}
        />
      </div>

      <div>
        <Rotulo>Regras de uso</Rotulo>
        <DoDont
          dos={[
            "Coloque as ações embaixo do texto, nunca ao lado.",
            "Use uma só ação principal (BotaoDoAlerta), em cápsula, cheia no tom.",
            "Se precisar de uma segunda ação, use o link (LinkDoAlerta), à esquerda do botão.",
            "Quando a única ação é secundária, use só o link (LinkDoAlerta), na cor de texto do tom.",
            "Escreva rótulos de até 2 palavras.",
            "Deixe o título em negrito e a descrição em peso regular; destaque com <strong> só o que a pessoa precisa ver.",
          ]}
          donts={[
            "Pôr uma ação embaixo da outra: quando não cabem, o link vai para os três pontinhos.",
            "Usar botão de contorno, botão cheio na cor forte do estado ou mais de um botão.",
            "Usar o Alerta com ação só para informar: sem ação, use o Alerta.",
            "Pôr uma lista de requisitos dentro do alerta: ela é um status e fica fora dele.",
          ]}
        />
      </div>

      <div>
        <Rotulo>Texto do botão e contraste no fundo cheio</Rotulo>
        <DataTable
          head={["Tom", "Cor de texto do tom", "Contraste no botão (claro · escuro)"]}
          rows={CONTRASTE_DO_BOTAO.map((c) => [c.nome, <Mono>{c.token}</Mono>, c.contraste])}
        />
        <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
          Só a cor de texto do tom ficava abaixo de 4,5:1 no fundo do botão; com 30% de <Mono>--foreground</Mono>, um tom mais fundo da mesma cor, passa de 4,5:1 nos temas claro e escuro, também com o mouse em cima, quando o fundo fica um pouco mais forte. Contraste medido no navegador.
        </p>
      </div>

      <div>
        <Rotulo>Propriedades</Rotulo>
        <DataTable
          head={["Prop", "O que faz"]}
          rows={[
            [<Mono>tom</Mono>, "\"info\" (padrão) · \"sucesso\" · \"aviso\" · \"erro\". Aviso e erro são lidos como alerta (role=\"alert\"); info e sucesso, como status (role=\"status\")."],
            [<Mono>titulo · children</Mono>, "O título e a descrição (texto, <p>, <ul> ou <ol>)."],
            [<Mono>acoes</Mono>, "Um BotaoDoAlerta e, se precisar, um LinkDoAlerta."],
            [<Mono>icone</Mono>, "Troca o ícone padrão do tom (ícone Lucide de 20 px)."],
            [<Mono>onFechar · rotuloFechar</Mono>, "Mostra o \"x\" no canto, com o nome rotuloFechar (padrão \"Fechar\")."],
            [<Mono>ocultarIconeNoCelular</Mono>, "Tira o ícone abaixo de 640 px."],
            [<Mono>rotuloMaisAcoes</Mono>, "Nome do botão de três pontinhos (padrão \"Mais ações\")."],
            [<Mono>recolhivel · rotulosDoAcordeao</Mono>, "Só vale sem ações: true liga o acordeão, com o link \"Saiba mais\" e \"Ver menos\" (textos trocáveis em rotulosDoAcordeao). Só para um erro que precisa de muita explicação; sem a prop, o alerta fica aberto."],
            [<Mono>itens · rotulosDosItens</Mono>, "Condições embaixo do texto, marcadas como cumpridas ou não. Prefira mostrar requisitos fora do alerta, na Lista de requisitos."],
            [<Mono>destaque</Mono>, "Mantido por compatibilidade: o alerta tem um tamanho só."],
          ]}
        />
      </div>

      <VejaEm
        secao="feedback"
        ancora="lista-de-requisitos"
        titulo="Lista de requisitos não é alerta"
        texto="O que já foi cumprido e o que falta é um status: mostre num card, com a Lista de requisitos, fora do alerta."
        rotuloBotao="Ver Lista de requisitos"
      />

      <div className="space-y-3">
        <Rotulo>Quando usar</Rotulo>
        <Callout title="Todos os alertas seguem este padrão">
          O Alerta (<Mono>Alert</Mono>) tem a mesma aparência: ícone com base, título de 14 px em negrito na cor do tom e descrição de 14 px em cinza. Use o <strong className="font-semibold text-foreground">Alerta</strong> para informar um estado sem pedir nada (alterações salvas, falha ao enviar). Use o <strong className="font-semibold text-foreground">Alerta com ação</strong> quando a pessoa precisa fazer algo para resolver ou evitar o problema. Para o retorno passageiro de uma ação, use o aviso temporário.
        </Callout>
      </div>

      <div>
        <Rotulo>Como usar</Rotulo>
        <pre className="whitespace-pre-wrap break-words rounded-lg border border-border bg-card p-4 text-label leading-relaxed text-muted-foreground"><code>{exemploDeCodigo}</code></pre>
      </div>
    </div>
  );
}
