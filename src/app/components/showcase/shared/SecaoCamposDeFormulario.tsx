import React from "react";
import { SectionHeader } from "./SectionHeader";
import { DataTable, DoDont, Mono, Panel, SubTitle } from "./Guidance";
import { Campo, CampoDeTelefone, GradeDeCampos } from "../../ui/campo";
import {
  CampoDeCep, CampoDeEmail, CampoDeLinkedin, CampoDeSite, CamposDeUfECidade, linkedinCompleto, urlCompleta, type EnderecoDoCep,
} from "../../ui/campos-de-formulario";

/*
 * Documentação do espaço entre campos e dos campos com formato próprio (telefone, e-mail, LinkedIn, site, CEP, UF e
 * cidade). Os exemplos não consultam nenhum serviço: o CEP e as cidades vêm de funções de exemplo com dados fictícios.
 */

function Cabecalho({ titulo, quando, arquivo, nomes }: { titulo: string; quando: string; arquivo: string; nomes: string[] }) {
  return (
    <div>
      <SectionHeader title={titulo} description={quando} />
      <dl className="-mt-6 grid gap-2 text-body-sm text-muted-foreground sm:grid-cols-[auto_minmax(0,1fr)] sm:items-baseline sm:gap-x-3">
        <dt>Arquivo</dt>
        <dd className="m-0 flex flex-wrap gap-2">{arquivo.split(" · ").map((a) => <Mono key={a}>{a}</Mono>)}</dd>
        <dt>Componentes</dt>
        <dd className="m-0 flex flex-wrap gap-2">{nomes.map((n) => <Mono key={n}>{n}</Mono>)}</dd>
      </dl>
    </div>
  );
}

function ComoUsar({ children }: { children: string }) {
  return (
    <div className="space-y-2">
      <h3 className="text-body-sm font-semibold text-foreground">Como usar</h3>
      <pre className="m-0 whitespace-pre-wrap break-words rounded-md bg-muted p-3 text-label text-muted-foreground"><code>{children}</code></pre>
    </div>
  );
}

/* ── Espaço entre campos ─────────────────────────────────────────── */

/** Lê os dois espaços que valem agora, nesta largura de tela, para mostrar ao lado do exemplo. */
function useEspacosAgora() {
  const [espacos, setEspacos] = React.useState({ vertical: "", colunas: "" });
  React.useEffect(() => {
    const ler = () => {
      const s = getComputedStyle(document.documentElement);
      const px = (v: string) => {
        const n = s.getPropertyValue(v).trim();
        if (n.endsWith("px")) return n;
        const el = document.createElement("div");
        el.style.width = `var(${v})`;
        document.body.appendChild(el);
        const w = `${Math.round(el.getBoundingClientRect().width)}px`;
        el.remove();
        return w;
      };
      setEspacos({ vertical: px("--campos-espaco-vertical"), colunas: px("--campos-espaco-colunas") });
    };
    ler();
    window.addEventListener("resize", ler);
    return () => window.removeEventListener("resize", ler);
  }, []);
  return espacos;
}

export function SecaoEspacoEntreCampos() {
  const agora = useEspacosAgora();
  return (
    <section id="espaco-entre-campos" className="scroll-mt-32 space-y-6">
      <Cabecalho
        titulo="Espaço entre campos"
        quando="Um padrão só para todo formulário, em múltiplos de 8 e ajustado ao tamanho da tela. O rótulo fica a 8 px do seu campo e o próximo campo bem mais longe, para que rótulo, campo e mensagem sejam lidos como um grupo."
        arquivo="styles/theme.css · ui/campo.tsx"
        nomes={["--campos-espaco-vertical", "--campos-espaco-colunas", ".ds-campos", ".ds-grade-de-campos", "GradeDeCampos"]}
      />
      <Panel className="flex flex-col gap-6 p-6 sm:p-8">
        <p className="m-0 text-body-sm text-muted-foreground" aria-live="polite">
          Nesta largura de tela: <span className="font-semibold text-foreground">{agora.vertical || "…"}</span> entre um campo e o de baixo e{" "}
          <span className="font-semibold text-foreground">{agora.colunas || "…"}</span> entre dois campos lado a lado. Mude a largura da janela para ver o espaço se ajustar.
        </p>
        <GradeDeCampos>
          <Campo rotulo="Nome" obrigatorio placeholder="Ana Exemplo" />
          <Campo rotulo="Sobrenome" obrigatorio placeholder="Souza" />
          <Campo rotulo="Cargo" opcional placeholder="Gerente" ajuda="Aparece só para a equipe." />
          <Campo rotulo="Área" opcional placeholder="Atendimento" />
          <Campo rotulo="Observações" opcional inteiro placeholder="Algo que a equipe precise saber" />
        </GradeDeCampos>
      </Panel>
      <DataTable
        head={["Medida", "Valor", "Onde"]}
        rows={[
          [<Mono>--campos-espaco-vertical</Mono>, "24 px no celular e no tablet; 32 px do desktop (1024 px) em diante", "Entre um campo e o de baixo, em todo formulário."],
          [<Mono>--campos-espaco-colunas</Mono>, "16 px no celular; 24 px do tablet (640 px) em diante", "Entre dois campos lado a lado (grade, UF e Cidade, telefone e WhatsApp)."],
          ["Dentro do campo", "8 px", "Entre o rótulo e o campo e entre o campo e a dica ou o erro."],
          ["Junto do campo", "4 a 8 px", "O que pertence ao campo: \"Esqueci minha senha\", \"Ainda não tenho CNPJ\", \"Este número é WhatsApp\"."],
        ]}
      />
      <ComoUsar>{`<GradeDeCampos>…</GradeDeCampos>          // dois por linha quando cabem; já usa os dois espaços
<form className="ds-campos">…</form>     // um campo embaixo do outro
<div className="ds-grade-de-campos sm:grid-cols-2">…</div>
gap: var(--campos-espaco-vertical) var(--campos-espaco-colunas);   // em CSS puro`}</ComoUsar>
      <DoDont
        dos={["Use GradeDeCampos, .ds-campos ou as variáveis em todo formulário, de qualquer tamanho.", "Deixe junto do campo o que é dele (um link, uma caixinha), a 4 ou 8 px."]}
        donts={["Escolher o espaço formulário por formulário (12 px aqui, 20 px ali).", "Deixar o rótulo mais longe do seu campo do que um campo do outro."]}
      />
    </section>
  );
}

/* ── Campos com formato próprio ──────────────────────────────────── */

const esperar = <T,>(ms: number, valor: () => T, sinal?: AbortSignal) =>
  new Promise<T>((ok, falha) => {
    const t = window.setTimeout(() => { try { ok(valor()); } catch (e) { falha(e); } }, ms);
    sinal?.addEventListener("abort", () => { window.clearTimeout(t); falha(new DOMException("Cancelado", "AbortError")); });
  });
/** Busca de exemplo: 00000-000 simula um CEP que não existe; 99999-999, o serviço fora do ar; qualquer outro traz um endereço fictício. */
const cepDeExemplo = (cep: string, sinal: AbortSignal) =>
  esperar<EnderecoDoCep | null>(800, () => {
    if (cep === "99999-999") throw new Error("Serviço indisponível");
    return cep === "00000-000" ? null : { cep, logradouro: "Rua Exemplo", bairro: "Centro", cidade: "Cidade Exemplo", uf: "SC" };
  }, sinal);
const cidadesDeExemplo = (uf: string, sinal: AbortSignal) => esperar(500, () => ["Cidade Exemplo", "Vila Exemplo", `Outra Cidade (${uf})`], sinal);

export function SecaoCamposComFormato() {
  const [telefone, setTelefone] = React.useState("");
  const [whatsapp, setWhatsapp] = React.useState(true);
  const [email, setEmail] = React.useState("");
  const [linkedin, setLinkedin] = React.useState("");
  const [site, setSite] = React.useState("");
  const [cep, setCep] = React.useState("");
  const [rua, setRua] = React.useState("");
  const [bairro, setBairro] = React.useState("");
  const [uf, setUf] = React.useState("");
  const [cidade, setCidade] = React.useState("");
  const preencher = (e: EnderecoDoCep) => { setRua(e.logradouro); setBairro(e.bairro); setUf(e.uf); setCidade(e.cidade); };
  return (
    <section id="campos-com-formato" className="scroll-mt-32 space-y-6">
      <Cabecalho
        titulo="Telefone, e-mail, site, CEP, UF e cidade"
        quando="Campos com formato próprio: cada um já vem com a máscara, o teclado certo no celular e o exemplo dentro do campo, para a pessoa não precisar de dica. Todos usam o Campo do DS (rótulo, ajuda, erro embaixo) e os mesmos estados."
        arquivo="ui/campo.tsx · ui/campos-de-formulario.tsx"
        nomes={["CampoDeTelefone", "CampoDeEmail", "CampoDeLinkedin", "CampoDeSite", "CampoDeCep", "CamposDeUfECidade"]}
      />

      <SubTitle>Contato</SubTitle>
      <p className="m-0 text-body-sm text-muted-foreground">
        O telefone mostra o país (+55) fora do número e põe o DDD e o traço sozinho; o exemplo dentro do campo já mostra o formato, então não é preciso a dica "Informe o número com DDD". Ao lado, a caixinha "Este número é WhatsApp" evita pedir o mesmo número duas vezes. O e-mail sugere completar com os provedores mais usados enquanto a pessoa digita.
      </p>
      <Panel className="p-6 sm:p-8">
        <GradeDeCampos>
          <CampoDeTelefone rotulo="Celular" obrigatorio inteiro valor={telefone} onValorChange={setTelefone} whatsapp={{ marcado: whatsapp, onMarcadoChange: setWhatsapp }} />
          <CampoDeEmail rotulo="E-mail" obrigatorio inteiro valor={email} onValorChange={setEmail} ajuda='Digite o começo, como "ana", e escolha o provedor.' />
        </GradeDeCampos>
      </Panel>

      <SubTitle>Endereços na internet</SubTitle>
      <p className="m-0 text-body-sm text-muted-foreground">
        O começo fixo fica dentro da caixa e fora do valor: no LinkedIn, "linkedin.com/in/"; no site, "https://". Se a pessoa colar o link inteiro, o campo guarda só o que falta.
      </p>
      <Panel className="p-6 sm:p-8">
        <GradeDeCampos>
          <CampoDeLinkedin rotulo="LinkedIn" opcional valor={linkedin} onValorChange={setLinkedin} ajuda={linkedin ? `Endereço completo: ${linkedinCompleto(linkedin)}` : "Só o nome do perfil, ou cole o link inteiro."} />
          <CampoDeSite rotulo="Site" opcional valor={site} onValorChange={setSite} ajuda={site ? `Endereço completo: ${urlCompleta(site)}` : "Sem o https://: ele já está no campo."} />
        </GradeDeCampos>
      </Panel>

      <SubTitle>Endereço pelo CEP</SubTitle>
      <p className="m-0 text-body-sm text-muted-foreground">
        Com os 8 números do CEP, o formulário preenche a rua, o bairro, a cidade e a UF; a pessoa só completa o número. Ao lado do CEP, no meio da altura do campo, "Não sei meu CEP" abre a busca dos Correios em uma nova aba; quando o endereço é preenchido, um aviso temporário confirma e some sozinho. UF e Cidade ficam lado a lado, com as siglas na UF; a Cidade fica bloqueada até a UF ser escolhida e então traz as cidades dela. No exemplo, 00000-000 simula um CEP que não existe e 99999-999, a busca fora do ar.
      </p>
      <Panel className="p-6 sm:p-8">
        <GradeDeCampos>
          <CampoDeCep rotulo="CEP" obrigatorio inteiro valor={cep} onValorChange={setCep} buscar={cepDeExemplo} onEndereco={preencher} />
          <Campo rotulo="Rua" obrigatorio inteiro autoComplete="address-line1" value={rua} onChange={(e) => setRua(e.target.value)} />
          <Campo rotulo="Número" obrigatorio placeholder="Ex.: 120 ou s/n" />
          <Campo rotulo="Bairro" obrigatorio autoComplete="address-level3" value={bairro} onChange={(e) => setBairro(e.target.value)} />
          <CamposDeUfECidade obrigatorio uf={uf} onUfChange={setUf} cidade={cidade} onCidadeChange={setCidade} buscarCidades={cidadesDeExemplo} />
        </GradeDeCampos>
      </Panel>

      <DataTable
        head={["Componente e prop", "O que faz"]}
        rows={[
          [<Mono>CampoDeTelefone pais</Mono>, "O código do país antes do número (padrão \"+55\"); null tira. Não entra no valor."],
          [<Mono>CampoDeTelefone whatsapp</Mono>, "{ marcado, onMarcadoChange, rotulo? }: a caixinha \"Este número é WhatsApp\": ao lado do campo quando cabe, no meio da altura da caixa do campo (mesmo com o rótulo em duas linhas); embaixo do campo quando não cabe."],
          [<Mono>CampoDeEmail provedores</Mono>, "Troca a lista sugerida (padrão: gmail.com, hotmail.com, outlook.com, yahoo.com.br, icloud.com)."],
          [<Mono>CampoDeLinkedin · CampoDeSite</Mono>, "valor e onValorChange com o que a pessoa digita; linkedinCompleto() e urlCompleta() devolvem o endereço inteiro."],
          [<Mono>CampoDeCep buscar · onEndereco</Mono>, "buscar(cep, sinal) devolve { cep, logradouro, bairro, cidade, uf } ou null; onEndereco recebe o endereço para preencher os campos. Pronto para usar: buscaNoViaCep."],
          [<Mono>CampoDeCep linkDosCorreios</Mono>, "Mostra \"Não sei meu CEP\" (padrão: sim)."],
          [<Mono>CamposDeUfECidade buscarCidades</Mono>, "buscarCidades(uf, sinal) devolve os nomes das cidades. Pronto para usar: buscaCidadesNoIbge. Trocar a UF limpa a cidade."],
          [<Mono>erroUf · erroCidade · obrigatorio</Mono>, "Cada um com o próprio erro, embaixo dos dois campos."],
          [<Mono>textos</Mono>, "Troca as mensagens (buscando; encontrado e encontradoDetalhe, o título e a frase do aviso temporário; não encontrado; sem serviço; \"Escolha a UF\")."],
        ]}
      />
      <DataTable
        head={["Estado", "O que a pessoa vê"]}
        rows={[
          ["E-mail: digitando", "A lista de sugestões embaixo do campo; setas escolhem, Enter ou Tab completam, Esc fecha. Dá para ignorar e escrever outro endereço."],
          ["CEP: buscando", "Um giro dentro do campo e, para leitores de tela, \"Buscando o endereço…\"."],
          ["CEP: encontrado", "Os campos preenchidos e um aviso temporário de sucesso, \"Endereço preenchido. Confira número e complemento.\": no topo da tela no computador e no tablet, embaixo no celular. Ele some sozinho e não empurra os campos."],
          ["CEP: não encontrado ou sem serviço", "A mensagem embaixo do CEP, como a de erro; a pessoa preenche o endereço à mão."],
          ["Cidade: sem UF", "Bloqueada, com \"Escolha a UF\" dentro do campo."],
          ["Cidade: carregando", "Bloqueada, com \"Carregando…\" dentro do campo."],
          ["Cidade: lista não carregou", "Vira um campo de digitar, com o aviso embaixo."],
          ["Obrigatório vazio", "Borda e rótulo na cor de erro e a mensagem embaixo, como em todo campo."],
        ]}
      />
      <p className="m-0 text-body-sm text-muted-foreground">
        <span className="font-semibold text-foreground">Acessibilidade. </span>
        Todos têm rótulo visível. O e-mail segue o padrão de caixa de sugestões (combobox) e avisa quantas sugestões há. O país e os começos fixos ("+55", "https://") são lidos como descrição do campo. A busca do CEP, o endereço preenchido (pelo próprio aviso temporário) e o carregamento das cidades são avisados aos leitores de tela; "Não sei meu CEP" avisa que abre em uma nova aba. A caixinha do WhatsApp é uma caixa de marcar de verdade, com rótulo clicável e alvo de 44 px no toque.
      </p>
      <ComoUsar>{`import { CampoDeTelefone } from "@/app/components/ui/campo";
import { CampoDeEmail, CampoDeSite, CampoDeCep, CamposDeUfECidade, buscaNoViaCep, buscaCidadesNoIbge } from "@/app/components/ui/campos-de-formulario";

<CampoDeTelefone rotulo="Celular" obrigatorio valor={tel} onValorChange={setTel}
  whatsapp={{ marcado: ehWhatsapp, onMarcadoChange: setEhWhatsapp }} />
<CampoDeEmail rotulo="E-mail" valor={email} onValorChange={setEmail} />
<CampoDeCep rotulo="CEP" valor={cep} onValorChange={setCep} buscar={buscaNoViaCep}
  onEndereco={(e) => { setRua(e.logradouro); setBairro(e.bairro); setUf(e.uf); setCidade(e.cidade); }} />
<CamposDeUfECidade uf={uf} onUfChange={setUf} cidade={cidade} onCidadeChange={setCidade} buscarCidades={buscaCidadesNoIbge} />`}</ComoUsar>
      <DoDont
        dos={["Quando o formulário tiver CEP, preencha o endereço, a cidade e a UF por ele.", "Use a caixinha \"Este número é WhatsApp\" em vez de pedir o número de novo."]}
        donts={["Pôr a dica \"Informe o número com DDD\": o exemplo dentro do campo já mostra.", "Escrever \"Estado\" com o nome por extenso numa lista longa: use a UF, com as siglas."]}
      />
    </section>
  );
}
