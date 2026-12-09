import React from "react";
import { CircleCheck, Handshake, RotateCcw, Users } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { Callout, DataTable, DoDont, Mono, Panel, SubTitle } from "./Guidance";
import { GradeDeCards, ItemDaGrade } from "../../ui/grade-de-cards";
import { GrupoDeRedesSociais, LinkDeRedeSocial, htmlDoLinkDeRedeSocial, nomeDaRede, redesSociais } from "../../ui/link-de-rede-social";
import { GrupoDePilulasDeDestaque, PilulaDeDestaque } from "../../ui/pilula-de-destaque";
import { CardDeDepoimento } from "../../ui/card-de-depoimento";
import { GlassScene } from "../../ui/glass-card";
import { AvisoDoWhatsApp, BotaoWhatsApp, htmlDoAvisoDoWhatsApp, htmlDoBotaoWhatsApp } from "../../ui/botao-whatsapp";
import { Button } from "../../ui/button";
import { CodeBlock, SectionBlock, ShowcaseCard } from "./SectionBlock";

/* Documentação do LinkDeRedeSocial e da PilulaDeDestaque (mesma API e
   mesmas classes do DS Dani Moscatelli). Os links de exemplo levam à página inicial de cada rede. */

function Codigo({ children }: { children: string }) {
  return (
    <pre className="m-0 whitespace-pre-wrap [overflow-wrap:anywhere] rounded-md border border-border bg-muted/60 p-4 font-[family-name:var(--font-mono)] text-label leading-relaxed text-foreground">
      <code>{children}</code>
    </pre>
  );
}

const ENDERECO: Record<string, string> = {
  linkedin: "https://www.linkedin.com/",
  instagram: "https://www.instagram.com/",
  whatsapp: "https://www.whatsapp.com/",
  facebook: "https://www.facebook.com/",
  youtube: "https://www.youtube.com/",
  tiktok: "https://www.tiktok.com/",
  behance: "https://www.behance.net/",
};

export function SecaoLinkDeRedeSocial() {
  return (
    <section id="site-redes-sociais" className="scroll-mt-32 space-y-6">
      <SectionHeader
        title="Links de redes sociais"
        description="A pílula branca de link para uma rede social: o ícone da rede na cor oficial da marca, o texto e uma sombra suave. Abre o perfil em nova aba. Em grupo, centralizadas e quebrando em linhas."
      />
      <Panel className="p-5 sm:p-6">
        <SubTitle>Em grupo, centralizado (sm, o padrão)</SubTitle>
        <div data-demo="redes-inicio" className="flex flex-col items-center gap-3 py-4">
          <p className="m-0 text-center text-body font-semibold leading-relaxed text-foreground sm:text-subtitle">Siga nas redes sociais:</p>
          <GrupoDeRedesSociais aria-label="Redes sociais">
            <LinkDeRedeSocial rede="linkedin" href={ENDERECO.linkedin}>LinkedIn</LinkDeRedeSocial>
            <LinkDeRedeSocial rede="instagram" href={ENDERECO.instagram}>Instagram</LinkDeRedeSocial>
            <LinkDeRedeSocial rede="whatsapp" href={ENDERECO.whatsapp}>WhatsApp</LinkDeRedeSocial>
          </GrupoDeRedesSociais>
        </div>
      </Panel>
      <GradeDeCards className="gap-4 md:grid-cols-2">
        <ItemDaGrade>
          <Panel className="h-full p-5 sm:p-6">
            <SubTitle>Todas as redes (sm)</SubTitle>
            <GrupoDeRedesSociais aria-label="Redes, tamanho pequeno">
              {redesSociais.map((r) => <LinkDeRedeSocial key={r} rede={r} href="#site-redes-sociais">{nomeDaRede(r)}</LinkDeRedeSocial>)}
            </GrupoDeRedesSociais>
          </Panel>
        </ItemDaGrade>
        <ItemDaGrade>
          <Panel className="h-full p-5 sm:p-6">
            <SubTitle>Todas as redes (md)</SubTitle>
            <GrupoDeRedesSociais aria-label="Redes, tamanho médio">
              {redesSociais.map((r) => <LinkDeRedeSocial key={r} rede={r} tamanho="md" href="#site-redes-sociais">{nomeDaRede(r)}</LinkDeRedeSocial>)}
            </GrupoDeRedesSociais>
          </Panel>
        </ItemDaGrade>
      </GradeDeCards>
      <DataTable
        head={["Prop", "O que faz"]}
        rows={[
          [<Mono>rede</Mono>, "linkedin · instagram · whatsapp · facebook · youtube · tiktok · behance: escolhe o ícone e a cor oficial."],
          [<Mono>href · children</Mono>, "O endereço do perfil e o texto da pílula."],
          [<Mono>tamanho</Mono>, "sm (padrão): 32 px, texto de 12 px, ícone de 14 px. md: 40 px, texto de 14 px, ícone de 16 px. No toque, a área de toque tem 44 px de altura sem mudar o desenho."],
          [<Mono>novaAba</Mono>, "Abre em nova aba. Padrão: sim para link externo (http ou https), com \"(abre em nova aba)\" lido só pelos leitores de tela."],
          [<Mono>GrupoDeRedesSociais</Mono>, "A lista (ul/li): centralizada e quebrando em linhas, 12 px entre as pílulas. alinhamento=\"inicio\" alinha à esquerda."],
        ]}
      />
      <div className="space-y-3">
        <SubTitle>Como usar</SubTitle>
        <Codigo>{`<GrupoDeRedesSociais aria-label="Redes sociais">
  <LinkDeRedeSocial rede="instagram" href="https://www.instagram.com/…">Instagram</LinkDeRedeSocial>
  <LinkDeRedeSocial rede="whatsapp" href="https://wa.me/…">WhatsApp</LinkDeRedeSocial>
</GrupoDeRedesSociais>`}</Codigo>
        <p className="m-0 text-body-sm text-muted-foreground">
          Em páginas de HTML puro, as mesmas classes: o desenho mora no theme.css (bloco &quot;@ds-css-puro&quot;) e o componente em React só as aplica. A página precisa dos tokens do DS. O HTML pronto sai de htmlDoLinkDeRedeSocial:
        </p>
        <Codigo>{`<ul class="ds-grupo-redes-sociais" aria-label="Redes sociais">
  <li>${htmlDoLinkDeRedeSocial({ rede: "instagram", href: ENDERECO.instagram, texto: "Instagram" })}</li>
</ul>`}</Codigo>
        <DataTable
          head={["Classe", "O que faz"]}
          rows={[
            [<Mono>.ds-link-rede-social</Mono>, "A pílula (sm)."],
            [<Mono>.ds-link-rede-social--md</Mono>, "Tamanho médio."],
            [<Mono>.ds-link-rede-social--linkedin … --behance</Mono>, "A rede: dá a cor do ícone (--marca-*)."],
            [<Mono>.ds-link-rede-social__icone</Mono>, "O svg da marca (aria-hidden)."],
            [<Mono>.ds-grupo-redes-sociais (--inicio)</Mono>, "A lista, centralizada (ou alinhada à esquerda)."],
            [<Mono>.ds-so-leitor</Mono>, "Texto só para leitores de tela (\" (abre em nova aba)\")."],
          ]}
        />
      </div>
      <Callout title="Exceções registradas">
        Cores das marcas: cada ícone mantém a cor oficial da rede (--marca-linkedin #0A66C2, --marca-instagram #E1306C, --marca-whatsapp #25D366, --marca-facebook #1877F2, --marca-youtube #FF0000, --marca-tiktok preto, branco no escuro, --marca-behance #1769FF), só no ícone. Sombra: a pílula é um link, não um card, então a regra &quot;card sem sombra parada&quot; não vale para ela; fica a sombra suave (--shadow-suave). O hover é cinza (--accent), como todo estado do DS.
      </Callout>
      <DoDont
        dos={["Escreva o que o link abre (\"Perfil da loja\") ou o nome da rede.", "Deixe as pílulas num GrupoDeRedesSociais, centralizadas embaixo de um título curto.", "Use a cor oficial só no ícone; o texto fica em --foreground."]}
        donts={["Usar para uma ação da página (enviar, cadastrar): isso é o Button.", "Pintar o texto, o fundo ou a borda na cor da marca.", "Pôr a pílula em fundo escuro ou sobre foto: ela foi desenhada para fundo claro."]}
      />
    </section>
  );
}

export function SecaoPilulaDeDestaque() {
  return (
    <section id="site-pilulas-destaque" className="scroll-mt-32 space-y-6">
      <SectionHeader
        title="Pílulas de destaque"
        description="Destaques curtos que não são clicáveis (números, qualidades, públicos): fundo cinza bem claro, borda fina, texto em --foreground e um ícone Lucide no vermelho do texto da marca, de 18 px em todas. Uma lista, centralizada e quebrando em linhas."
      />
      <Panel className="p-5 sm:p-6">
        <SubTitle>Exemplo (textos do site do estúdio)</SubTitle>
        <div data-demo="pilulas-inicio" className="py-4">
          <GrupoDePilulasDeDestaque aria-label="Destaques">
            <PilulaDeDestaque icone={CircleCheck}>35 recomendações</PilulaDeDestaque>
            <PilulaDeDestaque icone={Handshake}>Excelência e compromisso</PilulaDeDestaque>
            <PilulaDeDestaque icone={Users}>Líderes, clientes &amp; pares</PilulaDeDestaque>
          </GrupoDePilulasDeDestaque>
        </div>
      </Panel>
      <DataTable
        head={["Prop ou classe", "O que faz"]}
        rows={[
          [<Mono>icone</Mono>, "Um ícone Lucide como componente (icone={Users}): 18 px, --primary-text, aria-hidden."],
          [<Mono>children</Mono>, "O texto do destaque: 12 px no celular, 14 px a partir de 768 px."],
          [<Mono>GrupoDePilulasDeDestaque</Mono>, "A lista (ul); cada pílula é um li. alinhamento=\"inicio\" alinha à esquerda."],
          [<Mono>.ds-grupo-pilulas-destaque · .ds-pilula-destaque · .ds-pilula-destaque__icone</Mono>, "O mesmo desenho nas páginas de HTML puro (theme.css, bloco \"@ds-css-puro\"); HTML pronto em htmlDaPilulaDeDestaque."],
        ]}
      />
      <Codigo>{`import { CircleCheck, Handshake, Users } from "lucide-react";

<GrupoDePilulasDeDestaque aria-label="Destaques">
  <PilulaDeDestaque icone={CircleCheck}>35 recomendações</PilulaDeDestaque>
  <PilulaDeDestaque icone={Handshake}>Excelência e compromisso</PilulaDeDestaque>
  <PilulaDeDestaque icone={Users}>Líderes, clientes & pares</PilulaDeDestaque>
</GrupoDePilulasDeDestaque>`}</Codigo>
      <DoDont
        dos={["De dois a quatro destaques curtos, cada um com o seu ícone Lucide.", "Só números e fatos reais."]}
        donts={["Transformar em link ou botão: ela não tem hover nem clique.", "Usar para um estado (pendente, ativo): isso é o ChipDeEstado.", "Usar emoji ou o caractere de estrela como ícone."]}
      />
    </section>
  );
}

const AVATAR = `${import.meta.env.BASE_URL}avatares/avatar-2.svg`;

export function SecaoCardDeDepoimento() {
  return (
    <SectionBlock
      id="site-depoimentos"
      titulo="Card de depoimento"
      quando="O feedback de quem usou a plataforma: aspas em cinza, o depoimento primeiro, um divisor e a pessoa embaixo, com o selo do perfil (Cliente ou Loja parceira), a loja e, se houver, a nota que a pessoa deu. Regras: os cards lado a lado têm sempre a mesma altura, a do maior depoimento, com a pessoa presa embaixo, então os divisores ficam na mesma linha; o cargo ocupa no máximo duas linhas, com reticências no fim da segunda (sem dica; os leitores de tela leem o cargo inteiro). Hover: a mesma animação do card com luz (o card de frente): uma luz suave na cor da marca segue o cursor por dentro do card e o card sobe 6 px com sombra, sem contorno aceso (só com mouse; no toque, nada; foco pelo teclado num link dentro dele acende a luz parada; com menos movimento, o card não sobe e a luz fica parada). Mesmo componente e mesma API do DS Dani Moscatelli (lá, depoimentos de clientes e pares). Os exemplos abaixo são fictícios."
      arquivo="ui/card-de-depoimento.tsx · styles/theme.css (.ds-card-depoimento)"
      nomes={["CardDeDepoimento"]}
      api={`<CardDeDepoimento nome="…" cargo="Proprietária" loja="…" perfil="lojista" nota={5}>
  “Texto do feedback com <strong>o trecho principal</strong>.”
</CardDeDepoimento>

{/* Lado a lado: a grade estica os cards até o mais alto; sem a troca automática para lista. */}
<GradeDeCards layout="grade" className="gap-4 md:grid-cols-2">…</GradeDeCards>`}
      faca={[
        "Só feedback real, com autorização de quem escreveu.",
        "Nota só a que a pessoa deu de fato; sem nota, deixe sem.",
        "Ponha os cards direto numa grade ou no CarrosselDeDepoimentos: eles esticam até o mais alto. Numa GradeDeCards, use layout=\"grade\".",
        "Nas páginas de HTML puro, use as mesmas classes (.ds-card-depoimento ds-com-luz ds-com-luz--sem-contorno, com <span class=\"ds-luz-cursor\" aria-hidden=\"true\"> como primeiro filho) e ligue a luz com ligarLuzDoCursor().",
        "Com setas, use o CarrosselDeDepoimentos: ele já deixa o respiro da subida e da sombra, nos dois temas.",
        "Nos exemplos e protótipos, deixe claro que é fictício (\"Pessoa de exemplo\", \"Loja de exemplo\").",
      ]}
      naoFaca={[
        "Inventar depoimentos, nomes, lojas ou números.",
        "Pôr sombra parada no card: só borda.",
        "Acender a borda no hover: só a luz e a subida.",
        "Fixar a altura ou alinhar os cards pelo topo: o maior depoimento define a altura de todos.",
        "Mostrar o cargo inteiro no balão do navegador (title) ou numa dica: duas linhas bastam.",
        "Usar o selo do perfil para outra coisa que não seja quem escreveu.",
      ]}
    >
      <div data-demo="depoimentos-fl">
        <GradeDeCards layout="grade" className="gap-4 md:grid-cols-2">
          <ItemDaGrade>
            <CardDeDepoimento nome="Pessoa de exemplo" cargo="Cliente em Curitiba" foto={AVATAR} perfil="consumidor" nota={5}>
              “Depoimento de exemplo mais longo: no produto, este texto vem do feedback real de quem usou a plataforma, com autorização. Conta como a pessoa encontrou a peça e como foi o atendimento da loja. <strong>O trecho principal fica em destaque.</strong>”
            </CardDeDepoimento>
          </ItemDaGrade>
          <ItemDaGrade>
            <CardDeDepoimento nome="Lojista de exemplo" cargo="Proprietária e responsável pelas vendas on-line, pelo atendimento e pela vitrine" loja="Loja de exemplo com nome comprido" perfil="lojista" nota={4}>
              “Depoimento de exemplo de uma loja parceira. <strong>Só com autorização de quem escreveu.</strong>”
            </CardDeDepoimento>
          </ItemDaGrade>
        </GradeDeCards>
      </div>
      <div className="space-y-2" data-demo="depoimentos-fl-escuro">
        <SubTitle>No tema escuro: vidro</SubTitle>
        <p className="m-0 text-body-sm text-muted-foreground">No tema escuro, o card é o vidro do card com luz (o mesmo do card de frente), com a luz do tema escuro no hover. O tema claro não muda.</p>
        <GlassScene dark className="grid gap-6 pt-8 pb-16 sm:grid-cols-2">
          <CardDeDepoimento nome="Pessoa de exemplo" cargo="Cliente em Curitiba" foto={AVATAR} perfil="consumidor" nota={5}>
            “Depoimento de exemplo: no produto, este texto vem do feedback real de quem usou a plataforma, com autorização. <strong>O trecho principal fica em destaque.</strong>”
          </CardDeDepoimento>
          <CardDeDepoimento nome="Lojista de exemplo" cargo="Proprietária e responsável pelas vendas on-line" loja="Loja de exemplo" perfil="lojista" nota={4}>
            “Depoimento de exemplo de uma loja parceira. <strong>Só com autorização de quem escreveu.</strong>”
          </CardDeDepoimento>
        </GlassScene>
      </div>
      <DataTable
        head={["Prop", "O que faz"]}
        rows={[
          [<Mono>nome · cargo · foto</Mono>, "Quem escreveu. Sem foto, aparecem as iniciais na base rosa clara. O cargo ocupa no máximo duas linhas, com reticências."],
          [<Mono>perfil</Mono>, "\"consumidor\" (selo Cliente) ou \"lojista\" (selo Loja parceira), na etiqueta de tema (.ds-etiqueta-tema), embaixo do nome."],
          [<Mono>loja</Mono>, "O nome da loja, na linha do cargo (\"Proprietária · Loja de exemplo\")."],
          [<Mono>nota</Mono>, "A nota de 1 a 5 que a pessoa deu, na Avaliacao do DS (estrela e número), no alto à direita. Sem nota, nada aparece."],
          [<Mono>origem</Mono>, "De onde veio o depoimento (opcional; usado no DS Dani Moscatelli: \"Recomendação no LinkedIn\")."],
          [<Mono>.ds-card-depoimento e partes</Mono>, "O mesmo desenho em HTML puro (theme.css, bloco \"@ds-css-puro\"): __texto, __topo, __aspas, __pessoa, __foto, __iniciais, __quem, __nome, __cargo, __origem, __perfil."],
        ]}
      />
    </SectionBlock>
  );
}

const AVATARES = [1, 2, 3].map((i) => `${import.meta.env.BASE_URL}avatares/avatar-${i}.svg`);
const RELATO_LONGO = "Feedback de exemplo mais longo: a pessoa conta, com as próprias palavras, como procurou a peça, como foi o atendimento da loja e o que poderia ser melhor na próxima vez. Fala do tempo de resposta, da reserva e de como gostaria de ficar sabendo das novidades. No produto, este texto vem do feedback real, com autorização de quem escreveu.";

export function SecaoCardDeDepoimentoHorizontal() {
  const exemplos = [
    { nome: "Pessoa de exemplo", cargo: "Cliente em Curitiba", foto: AVATARES[0], perfil: "consumidor" as const, nota: 5, texto: RELATO_LONGO },
    { nome: "Lojista de exemplo", cargo: "Proprietária", loja: "Loja de exemplo", foto: AVATARES[1], perfil: "lojista" as const, nota: 4, texto: "Feedback de exemplo de tamanho médio: duas ou três frases sobre o que funcionou bem e uma sugestão do que poderia melhorar." },
    { nome: "Outra pessoa de exemplo", cargo: "Cliente em Curitiba", foto: AVATARES[2], perfil: "consumidor" as const, texto: "Feedback curto de exemplo." },
  ];
  return (
    <SectionBlock
      id="site-depoimento-horizontal"
      titulo="Card de depoimento horizontal"
      quando="Para textos longos numa lista, um card embaixo do outro: feedbacks, relatos de uma pesquisa, comentários. A pessoa fica numa coluna à esquerda, presa no alto, e o texto à direita, com um divisor vertical entre os dois: o texto corrido ganha a largura e cada card fica mais baixo, o que facilita ler vários em sequência. Quem decide é a largura do próprio card, não a da tela: abaixo de 576 px (36rem), ele volta ao card vertical de sempre, com a pessoa embaixo. Mesmo hover do card vertical (luz e subida, só com mouse; parado com menos movimento). Não use lado a lado nem no carrossel: lá, o vertical. Os exemplos abaixo são fictícios."
      arquivo="ui/card-de-depoimento.tsx · styles/theme.css (.ds-card-depoimento--horizontal)"
      nomes={["CardDeDepoimento"]}
      api={`<ul className="grid gap-4" aria-label="Feedbacks">
  <li>
    <CardDeDepoimento orientacao="horizontal" nome="…" cargo="Cliente em Curitiba" perfil="consumidor" nota={5}>
      “Texto longo do feedback.”
    </CardDeDepoimento>
  </li>
</ul>`}
      faca={[
        "Use para textos longos lidos um depois do outro (uma lista), no máximo um card por linha.",
        "Ponha os cards numa lista (ul/li) com nome (aria-label), 16 px entre eles, e diga acima quantos são e em que ordem.",
        "Só feedback real, com autorização; nos exemplos, deixe claro que é fictício.",
      ]}
      naoFaca={[
        "Pôr dois cards horizontais lado a lado ou no carrossel: lá, use o card vertical.",
        "Cortar o texto com reticências: o card existe para mostrá-lo inteiro.",
        "Pôr o card dentro de outro card.",
        "Refazer à mão (colunas, divisor e pessoa) na página.",
      ]}
    >
      <div className="space-y-3" data-demo="depoimento-horizontal">
        <SubTitle>Lista de feedbacks (exemplo)</SubTitle>
        <p className="m-0 text-body-sm text-muted-foreground">3 feedbacks, do mais recente para o mais antigo.</p>
        <ul className="m-0 grid max-w-4xl list-none gap-4 p-0" aria-label="Feedbacks de exemplo">
          {exemplos.map((e) => (
            <li key={e.nome}>
              <CardDeDepoimento orientacao="horizontal" nome={e.nome} cargo={e.cargo} loja={e.loja} foto={e.foto} perfil={e.perfil} nota={e.nota}>
                “{e.texto}”
              </CardDeDepoimento>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-3" data-demo="depoimento-horizontal-estreito">
        <SubTitle>Num espaço estreito (como no celular)</SubTitle>
        <p className="m-0 text-body-sm text-muted-foreground">O mesmo card, com 360 px de largura: ele volta sozinho ao desenho vertical, com a pessoa embaixo.</p>
        <div className="max-w-90">
          <CardDeDepoimento orientacao="horizontal" nome="Pessoa de exemplo" cargo="Cliente em Curitiba" foto={AVATARES[0]} perfil="consumidor" nota={5}>
            “{RELATO_LONGO}”
          </CardDeDepoimento>
        </div>
      </div>
      <DataTable
        head={["Prop", "O que faz"]}
        rows={[
          [<Mono>orientacao</Mono>, "\"vertical\" (padrão): a pessoa embaixo, para grades e carrossel. \"horizontal\": a pessoa à esquerda e o texto à direita, para textos longos numa lista; abaixo de 36rem de largura do card, volta ao vertical."],
          [<Mono>nome · cargo · foto · perfil · loja · nota</Mono>, "Os mesmos do card vertical. A nota fica no alto do texto, à direita; o selo do perfil, embaixo do nome. As partes da linha embaixo do nome (cargo e loja) ficam cada uma numa linha própria, sem o separador."],
          [<Mono>.ds-card-depoimento--horizontal · __corpo</Mono>, "O mesmo desenho em HTML puro: a classe modificadora na figure e o texto e a pessoa dentro de um .ds-card-depoimento__corpo."],
        ]}
      />
      <div className="space-y-2">
        <SubTitle>Acessibilidade</SubTitle>
        <p className="m-0 text-body-sm text-muted-foreground">A ordem no HTML não muda (o texto primeiro, depois quem escreveu), então os leitores de tela leem do mesmo jeito nos dois desenhos. O texto continua com 4,5:1 ou mais; o divisor é decorativo. Nada depende do hover.</p>
        <CodeBlock>{`<figure class="ds-card-depoimento ds-card-depoimento--horizontal ds-com-luz ds-com-luz--sem-contorno">
  <span class="ds-luz-cursor" aria-hidden="true"></span>
  <div class="ds-card-depoimento__corpo">
    <blockquote class="ds-card-depoimento__texto">…</blockquote>
    <figcaption class="ds-card-depoimento__pessoa">…</figcaption>
  </div>
</figure>`}</CodeBlock>
      </div>
    </SectionBlock>
  );
}

export function SecaoBotaoWhatsApp() {
  const [chave, setChave] = React.useState(0);
  const aviso = {
    titulo: "Precisa de ajuda?",
    texto: "Fale com a loja.",
    destino: "Conversar com a loja no WhatsApp (exemplo)",
    mensagem: "Olá! Vim pela FindLook.",
    fixo: false,
    lembrarFechado: false,
  };
  return (
    <SectionBlock
      id="site-botao-whatsapp"
      titulo="Botão do WhatsApp"
      quando="O botão flutuante do WhatsApp: um círculo de 56 px no verde oficial do WhatsApp com o ícone branco, no canto inferior direito, que abre a conversa em nova aba com uma mensagem pronta. Ao lado dele, quando a página quer convidar para a conversa, o aviso (AvisoDoWhatsApp): o balão do DS à esquerda do botão. Mesmo componente e mesma API do DS Dani Moscatelli; aqui, sem número padrão: cada tela passa o número."
      arquivo="ui/botao-whatsapp.tsx · styles/theme.css (.ds-botao-whatsapp, .ds-aviso-whatsapp)"
      nomes={["BotaoWhatsApp", "AvisoDoWhatsApp", "IconeWhatsApp", "linkWhatsApp", "htmlDoBotaoWhatsApp", "htmlDoAvisoDoWhatsApp"]}
      api={`<BotaoWhatsApp numero="55…" mensagem="Olá! Vim pela FindLook." rotulo="Conversar com a loja no WhatsApp" />
<AvisoDoWhatsApp numero="55…" titulo="…" texto="…" />   {/* o balão à esquerda do botão */}
<footer className="ds-espaco-botao-whatsapp">…</footer>   {/* o fim da página nunca fica embaixo do botão */}`}
      faca={[
        "Um botão por página, sempre no mesmo canto.",
        "Dar ao último bloco da página (o rodapé) a classe .ds-espaco-botao-whatsapp.",
        "Escrever em rotulo com quem a pessoa vai conversar.",
        "Aviso: no máximo um por página, com uma pergunta curta e um convite (duas linhas).",
      ]}
      naoFaca={[
        "Trocar o verde ou pôr texto no botão.",
        "Pôr outro flutuante no mesmo canto fora das camadas do DS (45 para o botão, 44 para o aviso).",
        "Inventar um número: sem número real, não mostre o botão nem o aviso.",
        "Pôr o aviso acima do botão (cobria o conteúdo de cima): ele sempre abre à esquerda.",
        "Trazer o aviso de volta depois que a pessoa fechou, na mesma sessão.",
      ]}
    >
      <ShowcaseCard rotulo="Dentro de uma caixa (fixo={false}), como numa página">
        <div data-demo="botao-whatsapp" className="relative mx-auto h-56 max-w-[390px] overflow-hidden rounded-lg border border-border bg-muted">
          <div aria-hidden className="space-y-3 p-4">
            <div className="h-4 w-2/3 rounded-full bg-graphite-200" />
            <div className="h-3 w-1/2 rounded-full bg-graphite-100" />
            <div className="h-20 rounded-md border border-border bg-card" />
          </div>
          <BotaoWhatsApp fixo={false} mensagem="Olá! Vim pela FindLook." rotulo="Conversar com a loja no WhatsApp (exemplo)" />
        </div>
      </ShowcaseCard>
      <ShowcaseCard rotulo="Com o aviso (AvisoDoWhatsApp): computador (a partir de 640 px) e celular (até 639 px) (textos de exemplo)">
        <div className="grid gap-4 lg:grid-cols-2">
          <div data-demo="aviso-whatsapp" className="relative h-56 overflow-hidden rounded-lg border border-border bg-muted">
            <div aria-hidden className="space-y-3 p-4">
              <div className="h-4 w-2/3 rounded-full bg-graphite-200" />
              <div className="h-3 w-1/2 rounded-full bg-graphite-100" />
            </div>
            <AvisoDoWhatsApp key={`pc${chave}`} {...aviso} />
            <BotaoWhatsApp fixo={false} mensagem="Olá! Vim pela FindLook." rotulo="Conversar com a loja no WhatsApp (exemplo)" />
          </div>
          <div data-demo="aviso-whatsapp-celular" className="relative mx-auto h-56 w-full max-w-[390px] overflow-hidden rounded-lg border border-border bg-muted">
            <div aria-hidden className="space-y-3 p-4">
              <div className="h-4 w-2/3 rounded-full bg-graphite-200" />
              <div className="h-3 w-1/2 rounded-full bg-graphite-100" />
            </div>
            <AvisoDoWhatsApp key={`cel${chave}`} compacto {...aviso} />
            <BotaoWhatsApp fixo={false} mensagem="Olá! Vim pela FindLook." rotulo="Conversar com a loja no WhatsApp (exemplo)" className="sm:bottom-5 sm:right-5" />
          </div>
        </div>
        <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => setChave((k) => k + 1)}>
          <RotateCcw aria-hidden /> Mostrar os avisos de novo
        </Button>
      </ShowcaseCard>
      <DataTable
        head={["Prop ou classe", "O que faz"]}
        rows={[
          [<Mono>numero · mensagem</Mono>, "Número com DDI e DDD (só dígitos) e a mensagem pronta. No FindLook não há padrão: passe sempre o número."],
          [<Mono>rotulo · titulo</Mono>, "O nome lido pelos leitores de tela (com \" (abre em nova aba)\" no fim) e a dica do mouse."],
          [<Mono>fixo</Mono>, "true (padrão): fixo na página, 20 px da borda (24 px a partir de 640 px) mais a área segura do aparelho, camada 45 (acima das faixas fixas, 43, e dos outros flutuantes, 44). false: dentro de uma caixa."],
          [<Mono>.ds-botao-whatsapp (--na-caixa) · __icone · .ds-espaco-botao-whatsapp</Mono>, "O mesmo desenho em HTML puro (theme.css, bloco \"@ds-css-puro\"); HTML pronto em htmlDoBotaoWhatsApp. A classe do rodapé deixa 96 px embaixo do conteúdo, para o botão nunca cobrir o fim da página."],
          [<Mono>AvisoDoWhatsApp: titulo · texto · icone</Mono>, "O aviso ao lado do botão: o balão do DS (branco --popover, borda de 1 px --border-strong, cantos de 12 px, --shadow-md e a seta com borda), a partir de 640 px, à ESQUERDA do botão e centralizado nele, com a seta apontando para ele, até 320 px de largura. Até 639 px, o aviso de sempre do site Dani Moscatelli, com o desenho do site: da margem esquerda até 12 px antes do botão, cantos de 16 px, --border, --shadow-xl, ícone de 32 px, textos de 13 e 12 px. Título em negrito, texto apagado, ícone na base rosa (padrão: lâmpada)."],
          [<Mono>href · numero · mensagem · destino · onAcao</Mono>, "O balão todo abre a conversa em nova aba. O nome dele começa pelo que está escrito (título e texto, regra 2.5.3 da WCAG) e termina com destino, lido só pelos leitores de tela (padrão: o rótulo do botão), e \"(abre em nova aba)\". O clique também fecha o aviso."],
          [<Mono>rotuloFechar · onFechar · lembrarFechado · chaveDaSessao</Mono>, "O X (\"Fechar aviso\") fecha; fechado, não volta na mesma sessão (sessionStorage, chave em chaveDaSessao). Desligue lembrarFechado em demonstrações."],
          [<Mono>fixo · compacto · animar</Mono>, "fixo={false}: dentro de uma caixa, ao lado de um BotaoWhatsApp fixo={false}. compacto: o desenho do celular em qualquer largura (demonstrações). animar: entra 0,6 s depois de a página abrir, deslizando a partir do botão, e balança 3 vezes em direção a ele; parado com \"menos movimento\"."],
          [<Mono>.ds-aviso-whatsapp (--na-caixa, --compacto, --parado) · __acao · __icone · __textos · __titulo · __texto · __fechar</Mono>, "O mesmo aviso em HTML puro (bloco \"@ds-css-puro\"), HTML pronto em htmlDoAvisoDoWhatsApp. Lá, quem fecha é o script da página: o atributo hidden e a chave da sessão, no X e na ação."],
        ]}
      />
      <CodeBlock>{htmlDoBotaoWhatsApp({ numero: "55…", rotulo: "Conversar no WhatsApp" }).replace(/<path d="[^"]+"/, '<path d="…"')}</CodeBlock>
      <CodeBlock>{htmlDoAvisoDoWhatsApp({ numero: "55…", titulo: "…", texto: "…" }).replace(/<svg[^]*?<\/svg>/g, "<svg…/>").replace(/></g, ">\n<")}</CodeBlock>
      <Callout title="Acessibilidade e exceção">
        Alvo de 56 × 56 px (acima de 44 px), nome em rotulo, anel de foco, cresce 5% no hover e fica parado com &quot;menos movimento&quot;. Na barra fixa do celular, o botão fica acima dela (camada 45). O verde do WhatsApp com o ícone branco é uma exceção à paleta do DS: o ícone sobre o verde tem 2:1, abaixo dos 3:1 dos elementos gráficos; o nome do botão é o que os leitores de tela leem. Aviso: a ação é um link cujo nome começa pelo texto visível e termina com destino; o X é um botão à parte (&quot;Fechar aviso&quot;), 32 px de desenho e 44 px de toque, alcançável pelo teclado; sem animação com &quot;menos movimento&quot;. O aviso é só um convite: o botão continua na página depois que ele fecha.
      </Callout>
    </SectionBlock>
  );
}
