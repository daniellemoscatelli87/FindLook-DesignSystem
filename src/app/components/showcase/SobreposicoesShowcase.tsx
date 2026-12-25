import React, { useRef, useState } from "react";
import {
  AppWindow, Banknote, BarChart3, Bell, Check, ChevronRight, CircleCheck, Clock, ClipboardList, CreditCard, Download, Eye, FileText, Inbox, Lock,
  MapPin, Maximize2, MessageCircle, MessageSquare, Package, PanelBottom, PanelRight, PencilLine, RefreshCw, Settings2, SlidersHorizontal,
  Smartphone, Store, UserRound, UsersRound, X,
} from "lucide-react";
import { useI18n } from "../../i18n";
import { SectionHeader } from "./shared/SectionHeader";
import { DataTable, Mono } from "./shared/Guidance";
import {
  PartesDoComponente, TextoDaParte, MolduraDoExemplo, ContextosDeUso, AnatomiaInterativa, TabelaDeAtributos, ListaVerificada,
  TabelaDeCombinacoes, BoasPraticas,
} from "./shared/DocDeComponente";
import {
  Sobreposicao, SobreposicaoGatilho, SobreposicaoFechar, SobreposicaoConteudo, SobreposicaoCabecalho, SobreposicaoRecolhivel,
  SobreposicaoCorpo, SobreposicaoAcoes, type ModeloDeSobreposicao,
} from "../ui/sobreposicao";
import { Button } from "../ui/button";
import { Campo, CampoDeTelefone, GradeDeCampos } from "../ui/campo";
import { CampoDeEmail, CampoDeSite, CamposDeUfECidade } from "../ui/campos-de-formulario";
import { Switch } from "../ui/switch";
import { Skeleton } from "../ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { EstadoVazio, EstadoFinal } from "../ui/estado-vazio";
import { ChipDeEstado } from "../ui/chip-de-estado";
import { IconeIlustrado } from "../ui/icone-ilustrado";
import { ChipFiltravel } from "../ui/chip-filtravel";
import { Progress } from "../ui/progress";
import { GradeDeCards } from "../ui/grade-de-cards";
import { Card, CardContent } from "../ui/card";
import { CardIndicador, IconeComBase } from "../ui/painel-dados";
import {
  MolduraDoCadastro, ProgressoDoCadastro, AvisoDeObrigatorios, EtapaDoCadastro, BarraDaEtapa, LinhaDeDado,
} from "../ui/cadastro-lojista";
import { CadastroEmEtapasDemo } from "./CadastroEmEtapasDemo";

/*
 * Página Componentes › Janelas › Sobreposições: os quatro modelos estruturais de janela (grande, tela cheia, painel
 * lateral e folha inferior), com as 12 partes das páginas de componente. Os exemplos mostram a composição; os nomes e
 * os dados são fictícios. A tela cheia mostra o cadastro da loja em 5 etapas (o mesmo da página de padrões), com o
 * Stepper.
 */

/* ── Botão que abre uma demonstração ──────────────────────────────── */
function Abrir({ children, icone }: { children: React.ReactNode; icone?: React.ReactNode }) {
  return (
    <SobreposicaoGatilho asChild>
      <Button variant="secondary">{icone}{children}</Button>
    </SobreposicaoGatilho>
  );
}

/* ── 1. Os modelos lado a lado (mesmo conteúdo, só a forma muda) ───── */
function DemoDoModelo({ modelo, rotulo, icone }: { modelo: ModeloDeSobreposicao; rotulo: string; icone: React.ReactNode }) {
  const { t } = useI18n();
  const textos: Record<ModeloDeSobreposicao, string> = {
    grande: t("No centro, com 840 px de largura e a página ainda visível em volta.", "No centro, com 840 px de largura e a página ainda visível em volta."),
    "extra-grande": t("No centro, com 1200 px de largura e até 90% da altura, para conteúdo largo.", "No centro, com 1200 px de largura e até 90% da altura, para conteúdo largo."),
    "tela-cheia": t("Ocupa a tela inteira; a página some até a tarefa terminar.", "Ocupa a tela inteira; a página some até a tarefa terminar."),
    lateral: t("Entra pela lateral; a página continua visível ao lado.", "Entra pela lateral; a página continua visível ao lado."),
    inferior: t("Sobe da parte de baixo; arraste a alça para baixo para fechar.", "Sobe da parte de baixo; arraste a alça para baixo para fechar."),
  };
  return (
    <Sobreposicao>
      <Abrir icone={icone}>{rotulo}</Abrir>
      <SobreposicaoConteudo modelo={modelo} rotuloFechar={t("Fechar", "Fechar")}>
        <SobreposicaoCabecalho titulo={rotulo} descricao={textos[modelo]} />
        <SobreposicaoCorpo>
          <div className="space-y-4 pb-4 text-body leading-relaxed text-muted-foreground">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <p key={n}>
                {t("O corpo é a única área que rola. Role e veja: o cabeçalho encolhe e ganha uma faixa clara; a barra de ações mostra a faixa enquanto há conteúdo embaixo.", "O corpo é a única área que rola. Role e veja: o cabeçalho encolhe e ganha uma faixa clara; a barra de ações mostra a faixa enquanto há conteúdo embaixo.")}
              </p>
            ))}
          </div>
        </SobreposicaoCorpo>
        <SobreposicaoAcoes>
          <SobreposicaoFechar asChild><Button variant="secondary">{t("Fechar", "Fechar")}</Button></SobreposicaoFechar>
          <SobreposicaoFechar asChild><Button>{t("Entendi", "Entendi")}</Button></SobreposicaoFechar>
        </SobreposicaoAcoes>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 2. Cadastro em etapas: janela grande no computador, painel lateral no celular ── */
type CampoDaEtapa = { id: string; rotulo: [string, string]; obrigatorio?: boolean; tipo?: string; ajuda?: [string, string] };
const ETAPAS_DO_CADASTRO: { titulo: [string, string]; campos: CampoDaEtapa[] }[] = [
  { titulo: ["Dados de contato", "Dados de contato"], campos: [
    { id: "nome", rotulo: ["Qual é o seu nome completo?", "Qual é o seu nome completo?"], obrigatorio: true },
    { id: "email", rotulo: ["Qual é o seu e-mail profissional?", "Qual é o seu e-mail profissional?"], obrigatorio: true, tipo: "email" },
    { id: "telefone", rotulo: ["Qual é o seu telefone ou WhatsApp para contato?", "Qual é o seu telefone ou WhatsApp para contato?"], obrigatorio: true, tipo: "tel" },
  ] },
  { titulo: ["Onde você atua", "Onde você atua"], campos: [
    { id: "cidade", rotulo: ["Cidade e UF", "Cidade e UF"], obrigatorio: true, tipo: "uf-cidade" },
    { id: "empresa", rotulo: ["Qual é o nome da sua empresa?", "Qual é o nome da sua empresa?"] },
  ] },
  { titulo: ["Experiência", "Experiência"], campos: [{ id: "anos", rotulo: ["Quantos anos de experiência você tem?", "Quantos anos de experiência você tem?"], obrigatorio: true }] },
  { titulo: ["Áreas", "Áreas"], campos: [{ id: "areas", rotulo: ["Em quais áreas você atua?", "Em quais áreas você atua?"], obrigatorio: true }] },
  { titulo: ["Disponibilidade", "Disponibilidade"], campos: [{ id: "horas", rotulo: ["Quantas horas por semana você tem disponíveis?", "Quantas horas por semana você tem disponíveis?"], obrigatorio: true }] },
  { titulo: ["Formação", "Formação"], campos: [{ id: "formacao", rotulo: ["Qual é a sua maior formação?", "Qual é a sua maior formação?"] }] },
  { titulo: ["Portfólio", "Portfólio"], campos: [{ id: "portfolio", rotulo: ["Link do seu portfólio", "Link do seu portfólio"], tipo: "url" }] },
  { titulo: ["Referências", "Referências"], campos: [{ id: "referencia", rotulo: ["Quem pode dar uma referência do seu trabalho?", "Quem pode dar uma referência do seu trabalho?"] }] },
  { titulo: ["Revisão", "Revisão"], campos: [] },
];

/** Cidades de exemplo de cada UF (a demonstração não consulta nenhum serviço). */
const cidadesDeExemplo = (uf: string) => new Promise<string[]>((ok) => setTimeout(() => ok(["Cidade Exemplo", "Vila Exemplo", `Outra Cidade (${uf})`]), 400));

function CadastroEmJanela() {
  const { t } = useI18n();
  const [aberto, setAberto] = useState(false);
  const [atual, setAtual] = useState(0);
  const [valores, setValores] = useState<Record<string, string>>({});
  const [erros, setErros] = useState<Record<string, string>>({});
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const corpo = useRef<HTMLDivElement>(null);
  const etapas = ETAPAS_DO_CADASTRO.map((e) => ({ titulo: t(...e.titulo) }));
  const etapa = ETAPAS_DO_CADASTRO[atual];
  const preenchido = Object.values(valores).some((v) => v.trim());
  const irPara = (i: number) => { setAtual(i); setErros({}); corpo.current?.scrollTo({ top: 0 }); };
  const reiniciar = () => { setAtual(0); setValores({}); setErros({}); setEnviado(false); };

  const continuar = (e: React.FormEvent) => {
    e.preventDefault();
    const novos: Record<string, string> = {};
    etapa.campos.forEach((c) => {
      if (!c.obrigatorio) return;
      if (c.tipo === "uf-cidade") {
        if (!valores.uf) novos.uf = t("Escolha a UF.", "Escolha a UF.");
        if (!valores.cidade?.trim()) novos.cidade = t("Escolha a cidade.", "Escolha a cidade.");
      } else if (!valores[c.id]?.trim()) novos[c.id] = t("Preencha este campo para continuar.", "Preencha este campo para continuar.");
    });
    setErros(novos);
    if (Object.keys(novos).length) {
      document.getElementById(`cad-${Object.keys(novos)[0]}`)?.focus();
      return;
    }
    if (atual < ETAPAS_DO_CADASTRO.length - 1) { irPara(atual + 1); return; }
    setEnviando(true);
    setTimeout(() => { setEnviando(false); setEnviado(true); }, 1200);
  };

  return (
    <Sobreposicao
      open={aberto}
      onOpenChange={(v) => { setAberto(v); if (!v) setTimeout(reiniciar, 300); }}
      confirmarAoFechar={preenchido && !enviado}
      bloquearFechamento={enviando}
    >
      <Abrir icone={<ClipboardList aria-hidden />}>{t("Abrir o cadastro", "Abrir o cadastro")}</Abrir>
      <SobreposicaoConteudo modelo="grande" alturaFixa modeloNoCelular="lateral" rotuloFechar={t("Fechar cadastro", "Fechar cadastro")}>
        <SobreposicaoCabecalho titulo={t("Quero ser parceiro", "Quero ser parceiro")} compactarAoRolar={!enviado} esconderTituloAoRolar>
          {!enviado && (
            <>
              <ProgressoDoCadastro etapas={etapas} atual={atual} rotulo={t("Etapas do cadastro", "Etapas do cadastro")} />
              {etapa.campos.some((c) => c.obrigatorio) && (
                <SobreposicaoRecolhivel>
                  <AvisoDeObrigatorios className="pt-2">{t("Campo(s) marcado(s) com (*) são obrigatório(s).", "Campo(s) marcado(s) com (*) são obrigatório(s).")}</AvisoDeObrigatorios>
                </SobreposicaoRecolhivel>
              )}
            </>
          )}
        </SobreposicaoCabecalho>
        <SobreposicaoCorpo ref={corpo} className="px-0 sm:px-0">
          {enviado ? (
            <div className="px-4 py-8 sm:px-8">
              <EstadoFinal
                titulo={t("Cadastro enviado", "Cadastro enviado")}
                descricao={t("Vamos responder por e-mail em até 5 dias úteis.", "Vamos responder por e-mail em até 5 dias úteis.")}
                acoes={<SobreposicaoFechar asChild><Button>{t("Fechar", "Fechar")}</Button></SobreposicaoFechar>}
                comemorar
              />
            </div>
          ) : (
            <MolduraDoCadastro dentroDeJanela etapas={etapas} atual={atual} onIrPara={irPara} rotulo={t("Etapas do cadastro", "Etapas do cadastro")}>
              <EtapaDoCadastro
                key={atual}
                titulo={t(...etapa.titulo)}
                onSubmit={continuar}
                barra={
                  <BarraDaEtapa
                    onVoltar={atual > 0 ? () => irPara(atual - 1) : undefined}
                    rotuloVoltar={t("Voltar", "Voltar")}
                    rotuloContinuar={atual === ETAPAS_DO_CADASTRO.length - 1 ? t("Enviar cadastro", "Enviar cadastro") : t("Continuar", "Continuar")}
                    carregando={enviando}
                    textoCarregando={t("Enviando…", "Enviando…")}
                  />
                }
              >
                {etapa.campos.length ? (
                  <GradeDeCampos>
                    {etapa.campos.map((c) => {
                      const valor = valores[c.id] ?? "";
                      const mudar = (novo: string) => setValores((v) => ({ ...v, [c.id]: novo }));
                      const comuns = { id: `cad-${c.id}`, inteiro: true, rotulo: t(...c.rotulo), obrigatorio: c.obrigatorio, ajuda: c.ajuda ? t(...c.ajuda) : undefined, erro: erros[c.id] };
                      // Cada tipo usa o campo próprio do DS: e-mail com sugestões, telefone com país e DDD, site com https://, UF + Cidade.
                      if (c.tipo === "email") return <CampoDeEmail key={c.id} {...comuns} valor={valor} onValorChange={mudar} />;
                      if (c.tipo === "tel") return <CampoDeTelefone key={c.id} {...comuns} valor={valor} onValorChange={mudar} />;
                      if (c.tipo === "url") return <CampoDeSite key={c.id} {...comuns} valor={valor} onValorChange={mudar} />;
                      if (c.tipo === "uf-cidade")
                        return (
                          <CamposDeUfECidade
                            key={c.id}
                            idBase="cad"
                            obrigatorio={c.obrigatorio}
                            uf={valores.uf ?? ""}
                            onUfChange={(uf) => setValores((v) => ({ ...v, uf }))}
                            cidade={valores.cidade ?? ""}
                            onCidadeChange={(cidade) => setValores((v) => ({ ...v, cidade }))}
                            buscarCidades={cidadesDeExemplo}
                            erroUf={erros.uf}
                            erroCidade={erros.cidade}
                          />
                        );
                      return <Campo key={c.id} {...comuns} type="text" value={valor} onChange={(e: React.ChangeEvent<HTMLInputElement>) => mudar(e.target.value)} />;
                    })}
                  </GradeDeCampos>
                ) : (
                  <dl className="m-0 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {ETAPAS_DO_CADASTRO.flatMap((e) => e.campos).map((c) => (
                      <LinhaDeDado key={c.id} rotulo={t(...c.rotulo)} valor={(c.tipo === "uf-cidade" ? [valores.cidade, valores.uf].filter(Boolean).join(" · ") : c.tipo === "url" && valores[c.id] ? `https://${valores[c.id]}` : valores[c.id]?.trim()) || undefined} vazio={t("Não informado", "Não informado")} />
                    ))}
                  </dl>
                )}
              </EtapaDoCadastro>
            </MolduraDoCadastro>
          )}
        </SobreposicaoCorpo>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 2b. Cadastro da loja em tela cheia: 5 etapas com o Stepper, pergunta antes de fechar ── */
function CadastroDaLojaEmTelaCheia() {
  const { t } = useI18n();
  const [aberto, setAberto] = useState(false);
  const [versao, setVersao] = useState(0);
  const [pendente, setPendente] = useState(false);
  const [salvando, setSalvando] = useState(false);
  return (
    <Sobreposicao
      open={aberto}
      onOpenChange={(v) => { setAberto(v); if (!v) setTimeout(() => { setVersao((n) => n + 1); setPendente(false); }, 300); }}
      confirmarAoFechar={pendente && !salvando}
      bloquearFechamento={salvando}
    >
      <Abrir icone={<Store aria-hidden />}>{t("Abrir o cadastro da loja", "Abrir o cadastro da loja")}</Abrir>
      <SobreposicaoConteudo modelo="tela-cheia" rotuloFechar={t("Fechar cadastro", "Fechar cadastro")}>
        <SobreposicaoCabecalho titulo={t("Cadastro da loja", "Cadastro da loja")} />
        <SobreposicaoCorpo className="flex flex-col px-0 pb-0 sm:px-0">
          <CadastroEmEtapasDemo key={versao} dentroDeJanela onPendenteChange={setPendente} onSalvandoChange={setSalvando} />
        </SobreposicaoCorpo>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 3. Detalhes de um item: janela grande (altura do conteúdo), folha inferior no celular ── */
/* A situação fica acima do título e a ilustração à direita dele. O comprovante é uma faixa clicável no começo do
   conteúdo (botão suave da largura toda, com a seta para quem vai abrir outra coisa); os dados vêm em lista, com
   ícone informativo e divisórias. Na base, Fechar e a ação principal. */
function DetalhesDoItem({ rotulo }: { rotulo?: string }) {
  const { t } = useI18n();
  return (
    <Sobreposicao>
      <Abrir icone={<Eye aria-hidden />}>{rotulo ?? t("Ver detalhes do pedido", "Ver detalhes do pedido")}</Abrir>
      <SobreposicaoConteudo modelo="grande" modeloNoCelular="inferior" rotuloFechar={t("Fechar detalhes", "Fechar detalhes")}>
        <SobreposicaoCabecalho
          situacao={<ChipDeEstado tom="sucesso" icone={<CircleCheck />}>{t("Entregue", "Entregue")}</ChipDeEstado>}
          titulo={t("Pedido 1042", "Pedido 1042")}
          descricao={t("Feito em 3 de março, às 14h20.", "Feito em 3 de março, às 14h20.")}
          ilustracao={<IconeIlustrado icone={<Package />} selo={<Check />} />}
        />
        <SobreposicaoCorpo>
          <div className="flex flex-col gap-4 pb-4">
            <Button variant="suave" size="lg" forma="quadrado" className="group w-full justify-start active:scale-[0.995]">
              <FileText aria-hidden className="size-5" />
              {t("Comprovante", "Comprovante")}
              <ChevronRight aria-hidden className="ms-auto size-5 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </Button>
            <dl className="m-0 divide-y divide-border">
              <LinhaDeDado className="py-3" icone={<UserRound />} rotulo={t("Cliente", "Cliente")} valor="Ana Lima" />
              <LinhaDeDado className="py-3" icone={<CreditCard />} rotulo={t("Pagamento", "Pagamento")} valor={t("Cartão, 2 parcelas", "Cartão, 2 parcelas")} />
              <LinhaDeDado className="py-3" icone={<Banknote />} rotulo={t("Total", "Total")} valor="R$ 389,90" />
              <LinhaDeDado className="py-3" icone={<MapPin />} rotulo={t("Entrega", "Entrega")} valor={t("Rua das Flores, 120", "Rua das Flores, 120")} />
              <LinhaDeDado className="py-3" icone={<MessageSquare />} rotulo={t("Observações", "Observações")} vazio={t("Nenhuma", "Nenhuma")} />
            </dl>
          </div>
        </SobreposicaoCorpo>
        <SobreposicaoAcoes>
          <SobreposicaoFechar asChild><Button variant="secondary">{t("Fechar", "Fechar")}</Button></SobreposicaoFechar>
          <Button><PencilLine aria-hidden />{t("Editar", "Editar")}</Button>
        </SobreposicaoAcoes>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 4. Análise de informações: janela extra grande, tela cheia no celular ── */
function AnaliseEmJanela() {
  const { t } = useI18n();
  const canais = [
    { nome: t("Site", "Site"), valor: 46 },
    { nome: t("Indicação", "Indicação"), valor: 28 },
    { nome: t("Redes sociais", "Redes sociais"), valor: 17 },
    { nome: t("Eventos", "Eventos"), valor: 9 },
  ];
  return (
    <Sobreposicao>
      <Abrir icone={<BarChart3 aria-hidden />}>{t("Abrir a análise", "Abrir a análise")}</Abrir>
      <SobreposicaoConteudo modelo="extra-grande" modeloNoCelular="tela-cheia" rotuloFechar={t("Fechar análise", "Fechar análise")}>
        <SobreposicaoCabecalho titulo={t("De onde vêm os novos contatos", "De onde vêm os novos contatos")} descricao={t("Últimos 30 dias, comparados com os 30 anteriores.", "Últimos 30 dias, comparados com os 30 anteriores.")} />
        <SobreposicaoCorpo>
          <div className="space-y-8 pb-6">
            <GradeDeCards colunas={{ base: 1, sm: 3 }}>
              <CardIndicador icone={<UsersRound aria-hidden />} valor={214} rotulo={t("Novos contatos", "Novos contatos")} apoio={t("+12% sobre o período anterior", "+12% sobre o período anterior")} />
              <CardIndicador icone={<MessageCircle aria-hidden />} valor={38} formato="percentual" rotulo={t("Responderam", "Responderam")} apoio={t("Igual ao anterior", "Igual ao anterior")} />
              <CardIndicador icone={<Clock aria-hidden />} valor={2.4} formatar={(n) => `${String(n).replace(".", ",")} d`} rotulo={t("Até a primeira resposta", "Até a primeira resposta")} apoio={t("Meio dia mais rápido", "Meio dia mais rápido")} />
            </GradeDeCards>
            <div className="space-y-4">
              <p className="text-body font-semibold text-foreground">{t("Participação por canal", "Participação por canal")}</p>
              <ul className="m-0 list-none space-y-4 p-0">
                {canais.map((c) => (
                  <li key={c.nome} className="grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)_3rem] items-center gap-4">
                    <span className="text-body-sm text-foreground">{c.nome}</span>
                    <Progress value={c.valor} aria-label={`${c.nome}: ${c.valor}%`} />
                    <span className="text-right text-body-sm font-semibold tabular-nums text-foreground">{c.valor}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SobreposicaoCorpo>
        <SobreposicaoAcoes>
          <SobreposicaoFechar asChild><Button variant="secondary">{t("Fechar", "Fechar")}</Button></SobreposicaoFechar>
          <Button><Download aria-hidden />{t("Baixar relatório", "Baixar relatório")}</Button>
        </SobreposicaoAcoes>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 5. Edição de um registro: painel lateral, pergunta antes de fechar com alterações ── */
function EdicaoNoPainel() {
  const { t } = useI18n();
  const inicial = { nome: "Ana Lima", email: "ana.lima@exemplo.com.br", ativo: true };
  const [aberto, setAberto] = useState(false);
  const [dados, setDados] = useState(inicial);
  const [salvando, setSalvando] = useState(false);
  const alterado = dados.nome !== inicial.nome || dados.email !== inicial.email || dados.ativo !== inicial.ativo;
  const salvar = () => {
    setSalvando(true);
    setTimeout(() => { setSalvando(false); setAberto(false); }, 900);
  };
  return (
    <Sobreposicao
      open={aberto}
      onOpenChange={(v) => { setAberto(v); if (v) setDados(inicial); }}
      confirmarAoFechar={alterado && !salvando}
      bloquearFechamento={salvando}
      textosDaConfirmacao={{
        titulo: t("Sair sem salvar?", "Sair sem salvar?"),
        descricao: t("As alterações neste contato vão se perder.", "As alterações neste contato vão se perder."),
        ficar: t("Continuar", "Continuar"),
        sair: t("Sair", "Sair"),
      }}
    >
      <Abrir icone={<PencilLine aria-hidden />}>{t("Editar um contato", "Editar um contato")}</Abrir>
      <SobreposicaoConteudo modelo="lateral" rotuloFechar={t("Fechar edição", "Fechar edição")}>
        <SobreposicaoCabecalho titulo={t("Editar contato", "Editar contato")} descricao={t("Altere algo e tente fechar: o painel pergunta antes.", "Altere algo e tente fechar: o painel pergunta antes.")} />
        <SobreposicaoCorpo>
          <GradeDeCampos>
            <Campo id="ed-nome" inteiro rotulo={t("Nome", "Nome")} obrigatorio value={dados.nome} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDados((d) => ({ ...d, nome: e.target.value }))} />
            <Campo id="ed-email" inteiro type="email" rotulo={t("E-mail", "E-mail")} obrigatorio value={dados.email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDados((d) => ({ ...d, email: e.target.value }))} />
          </GradeDeCampos>
          <label className="mt-6 flex items-center justify-between gap-4 rounded-lg border border-border p-4">
            <span>
              <span className="block text-body-sm font-semibold text-foreground">{t("Contato ativo", "Contato ativo")}</span>
              <span className="block text-body-sm text-muted-foreground">{t("Recebe a newsletter do mês.", "Recebe a newsletter do mês.")}</span>
            </span>
            <Switch checked={dados.ativo} onCheckedChange={(v) => setDados((d) => ({ ...d, ativo: v }))} />
          </label>
        </SobreposicaoCorpo>
        <SobreposicaoAcoes>
          <SobreposicaoFechar asChild><Button variant="secondary" disabled={salvando}>{t("Cancelar", "Cancelar")}</Button></SobreposicaoFechar>
          <Button onClick={salvar} carregando={salvando} textoCarregando={t("Salvando…", "Salvando…")} disabled={!alterado}>{t("Salvar", "Salvar")}</Button>
        </SobreposicaoAcoes>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 6. Configurações: folha inferior ── */
function ConfiguracoesNaFolha() {
  const { t } = useI18n();
  const opcoes = [
    { id: "email", titulo: t("E-mail", "E-mail"), texto: t("Um resumo por dia.", "Um resumo por dia.") },
    { id: "celular", titulo: t("Celular", "Celular"), texto: t("Só mensagens urgentes.", "Só mensagens urgentes.") },
    { id: "semanal", titulo: t("Relatório semanal", "Relatório semanal"), texto: t("Toda segunda de manhã.", "Toda segunda de manhã.") },
  ];
  const [marcadas, setMarcadas] = useState<Record<string, boolean>>({ email: true });
  return (
    <Sobreposicao>
      <Abrir icone={<Settings2 aria-hidden />}>{t("Configurar avisos", "Configurar avisos")}</Abrir>
      <SobreposicaoConteudo modelo="inferior" rotuloFechar={t("Fechar configurações", "Fechar configurações")}>
        <SobreposicaoCabecalho titulo={t("Avisos", "Avisos")} descricao={t("Escolha como quer saber dos novos contatos.", "Escolha como quer saber dos novos contatos.")} />
        <SobreposicaoCorpo>
          <ul className="m-0 list-none divide-y divide-border p-0 pb-2">
            {opcoes.map((o) => (
              <li key={o.id}>
                <label className="flex min-h-14 items-center justify-between gap-4 py-3">
                  <span className="flex items-center gap-3">
                    <IconeComBase tom="informativo" tamanho="sm"><Bell aria-hidden /></IconeComBase>
                    <span>
                      <span className="block text-body-sm font-semibold text-foreground">{o.titulo}</span>
                      <span className="block text-body-sm text-muted-foreground">{o.texto}</span>
                    </span>
                  </span>
                  <Switch checked={!!marcadas[o.id]} onCheckedChange={(v) => setMarcadas((m) => ({ ...m, [o.id]: v }))} />
                </label>
              </li>
            ))}
          </ul>
        </SobreposicaoCorpo>
        <SobreposicaoAcoes>
          <SobreposicaoFechar asChild><Button variant="secondary">{t("Cancelar", "Cancelar")}</Button></SobreposicaoFechar>
          <SobreposicaoFechar asChild><Button>{t("Salvar", "Salvar")}</Button></SobreposicaoFechar>
        </SobreposicaoAcoes>
      </SobreposicaoConteudo>
    </Sobreposicao>
  );
}

/* ── 7. Estados dentro da janela ── */
type Estado = "carregando" | "vazio" | "erro" | "validacao" | "processando" | "sucesso";
function DemoDeEstados() {
  const { t } = useI18n();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [processando, setProcessando] = useState(false);
  const opcoes: { value: Estado; label: string }[] = [
    { value: "carregando", label: t("Carregando", "Carregando") },
    { value: "vazio", label: t("Vazio", "Vazio") },
    { value: "erro", label: t("Erro", "Erro") },
    { value: "validacao", label: t("Validação", "Validação") },
    { value: "processando", label: t("Processando", "Processando") },
    { value: "sucesso", label: t("Sucesso", "Sucesso") },
  ];
  return (
    <div className="space-y-4 p-4 sm:p-6">
      <div className="flex flex-wrap gap-2">
        {opcoes.map((o) => (
          <ChipFiltravel key={o.value} ativo={estado === o.value} onAtivoChange={() => setEstado(o.value)}>{o.label}</ChipFiltravel>
        ))}
      </div>
      <Sobreposicao onOpenChange={(v) => { if (v && estado === "processando") { setProcessando(true); setTimeout(() => setProcessando(false), 2500); } }} bloquearFechamento={processando}>
        <Abrir icone={<AppWindow aria-hidden />}>{t("Abrir neste estado", "Abrir neste estado")}</Abrir>
        <SobreposicaoConteudo modelo="grande" modeloNoCelular="lateral" rotuloFechar={t("Fechar", "Fechar")}>
          <SobreposicaoCabecalho titulo={t("Contatos para importar", "Contatos para importar")} descricao={t("Lista fictícia, para mostrar cada estado.", "Lista fictícia, para mostrar cada estado.")} />
          <SobreposicaoCorpo>
            <div className="pb-6">
              {estado === "carregando" && (
                <div className="space-y-4" aria-busy="true" aria-label={t("Carregando contatos", "Carregando contatos")}>
                  {[1, 2, 3].map((n) => <div key={n} className="flex items-center gap-3"><Skeleton className="size-10 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-2/5" /><Skeleton className="h-4 w-3/5" /></div></div>)}
                </div>
              )}
              {estado === "vazio" && (
                <EstadoVazio icone={<Inbox aria-hidden />} titulo={t("Nenhum contato para importar", "Nenhum contato para importar")} descricao={t("Envie uma planilha para ver os contatos aqui.", "Envie uma planilha para ver os contatos aqui.")} nivel={3} />
              )}
              {estado === "erro" && (
                <Alert variant="error">
                  <AlertTitle>{t("Não foi possível carregar a lista", "Não foi possível carregar a lista")}</AlertTitle>
                  <AlertDescription>{t("Confira sua conexão e tente de novo.", "Confira sua conexão e tente de novo.")}</AlertDescription>
                </Alert>
              )}
              {estado === "validacao" && (
                <Campo id="est-planilha" rotulo={t("Link da planilha", "Link da planilha")} obrigatorio erro={t("Cole um link que comece com https://.", "Cole um link que comece com https://.")} defaultValue="planilha-contatos" />
              )}
              {estado === "processando" && (
                <div className="space-y-3">
                  <p className="text-body text-foreground">{t("Importando 214 contatos…", "Importando 214 contatos…")}</p>
                  <Progress value={processando ? 60 : 100} aria-label={t("Progresso da importação", "Progresso da importação")} />
                  <p className="text-body-sm text-muted-foreground">{processando ? t("A janela não fecha até a importação terminar.", "A janela não fecha até a importação terminar.") : t("Pronto. Você já pode fechar a janela.", "Pronto. Você já pode fechar a janela.")}</p>
                </div>
              )}
              {estado === "sucesso" && (
                <EstadoFinal titulo={t("214 contatos importados", "214 contatos importados")} descricao={t("Eles já estão na sua lista.", "Eles já estão na sua lista.")} nivel={3} focarAoAparecer={false} />
              )}
            </div>
          </SobreposicaoCorpo>
          {(estado === "erro" || estado === "validacao" || estado === "processando") && (
            <SobreposicaoAcoes>
              <SobreposicaoFechar asChild><Button variant="secondary" disabled={processando}>{t("Cancelar", "Cancelar")}</Button></SobreposicaoFechar>
              {estado === "erro" && <Button><RefreshCw aria-hidden />{t("Tentar novamente", "Tentar novamente")}</Button>}
              {estado === "validacao" && <Button>{t("Importar", "Importar")}</Button>}
              {estado === "processando" && <Button carregando={processando} textoCarregando={t("Importando…", "Importando…")}>{t("Importar", "Importar")}</Button>}
            </SobreposicaoAcoes>
          )}
        </SobreposicaoConteudo>
      </Sobreposicao>
    </div>
  );
}

/* ── Anatomia: a caixa desenhada com as mesmas classes, parada na página ── */
function EsbocoDaAnatomia() {
  const { t } = useI18n();
  return (
    <div className="flex justify-center bg-muted p-4 sm:p-8">
      <div className="relative w-full max-w-[420px] overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-xl)]">
        <div data-parte="cabecalho" className="ds-painel-lateral__topo ds-painel-lateral__topo--sobre relative z-10 px-4 pt-4 pr-14">
          <p data-parte="titulo" className="text-h4 font-extrabold leading-tight tracking-[-0.025em] text-foreground">{t("Quero ser parceiro", "Quero ser parceiro")}</p>
          <p data-parte="descricao" className="mt-1 text-label text-muted-foreground">{t("Texto de apoio opcional.", "Texto de apoio opcional.")}</p>
          <div data-parte="extra" className="mt-4 space-y-2">
            <p className="text-body font-bold leading-tight text-foreground">{t("Dados de contato", "Dados de contato")}</p>
            <Progress value={11} aria-label={t("Progresso de exemplo", "Progresso de exemplo")} className="bg-disabled" />
          </div>
        </div>
        <span data-parte="fechar" aria-hidden className="absolute right-3 top-3 z-20 flex size-9 items-center justify-center rounded-full text-muted-foreground"><X className="size-5" /></span>
        <div data-parte="corpo" className="ds-painel-lateral__corpo space-y-3 px-4">
          {[1, 2].map((n) => <div key={n} className="space-y-2"><Skeleton className="h-4 w-1/2" /><Skeleton className="h-10 w-full" /></div>)}
        </div>
        <div data-parte="acoes" className="ds-painel-lateral__acoes flex justify-end gap-3 px-4 *:min-w-0 *:flex-1">
          <Button size="sm" variant="secondary" tabIndex={-1}>{t("Voltar", "Voltar")}</Button>
          <Button size="sm" tabIndex={-1}>{t("Continuar", "Continuar")}</Button>
        </div>
        <div data-parte="rodape" className="ds-painel-lateral__rodape px-4"><Lock aria-hidden />{t("Ambiente seguro.", "Ambiente seguro.")}</div>
      </div>
    </div>
  );
}

/* ── Miniatura de cada modelo, para o comparativo ── */
function Miniatura({ modelo }: { modelo: ModeloDeSobreposicao }) {
  const caixa: Record<ModeloDeSobreposicao, string> = {
    grande: "left-[18%] right-[18%] top-[12%] bottom-[12%] rounded-md",
    "extra-grande": "left-[6%] right-[6%] top-[6%] bottom-[6%] rounded-md",
    "tela-cheia": "inset-0",
    lateral: "right-0 top-0 bottom-0 w-[42%] rounded-l-md",
    inferior: "left-0 right-0 bottom-0 h-[62%] rounded-t-md",
  };
  return (
    <div aria-hidden className="relative h-28 overflow-hidden rounded-md border border-border bg-muted">
      <div className="absolute inset-x-4 top-4 space-y-2 opacity-60"><div className="h-2 w-1/3 rounded-full bg-[var(--border-strong)]" /><div className="h-2 w-2/3 rounded-full bg-border" /><div className="h-2 w-1/2 rounded-full bg-border" /></div>
      <div className="absolute inset-0 bg-sobreposicao" />
      <div className={`absolute bg-card shadow-[var(--shadow-lg)] ${caixa[modelo]}`}>
        {modelo === "inferior" && <div className="mx-auto mt-1 h-1 w-6 rounded-full bg-[var(--border-strong)]" />}
        <div className="m-2 h-2 w-1/2 rounded-full bg-[var(--primary-muted)]" />
      </div>
    </div>
  );
}

export function SobreposicoesShowcase() {
  const { t } = useI18n();
  const modelos: { id: ModeloDeSobreposicao; nome: string; icone: React.ReactNode; medidas: string; uso: string }[] = [
    { id: "grande", nome: t("Janela grande", "Janela grande"), icone: <AppWindow aria-hidden />, medidas: t("840 px; altura do conteúdo, até 90% da tela", "840 px; altura do conteúdo, até 90% da tela"), uso: t("Formulários, fluxos em etapas, detalhes de um item.", "Formulários, fluxos em etapas, detalhes de um item.") },
    { id: "extra-grande", nome: t("Janela extra grande", "Janela extra grande"), icone: <Maximize2 aria-hidden />, medidas: t("1200 px × até 90% da altura", "1200 px × até 90% da altura"), uso: t("Tabelas largas, comparações, análises.", "Tabelas largas, comparações, análises.") },
    { id: "tela-cheia", nome: t("Tela cheia", "Tela cheia"), icone: <Smartphone aria-hidden />, medidas: t("A tela inteira", "A tela inteira"), uso: t("Jornadas longas e imersivas; editores.", "Jornadas longas e imersivas; editores.") },
    { id: "lateral", nome: t("Painel lateral", "Painel lateral"), icone: <PanelRight aria-hidden />, medidas: t("540 px (640 px na versão larga); largura toda no celular", "540 px (640 px na versão larga); largura toda no celular"), uso: t("Tarefas complementares: contato, edição, filtros.", "Tarefas complementares: contato, edição, filtros.") },
    { id: "inferior", nome: t("Folha inferior", "Folha inferior"), icone: <PanelBottom aria-hidden />, medidas: t("Até 92% da altura; 640 px centralizada no computador", "Até 92% da altura; 640 px centralizada no computador"), uso: t("Escolhas e ajustes rápidos, sobretudo no celular.", "Escolhas e ajustes rápidos, sobretudo no celular.") },
  ];

  /* Os quatro modelos estruturais: a janela grande e a extra grande são o mesmo modelo, em duas larguras. */
  const estruturais = modelos
    .filter((m) => m.id !== "extra-grande")
    .map((m) =>
      m.id === "grande"
        ? {
            ...m,
            nome: t("Janela grande e extra grande", "Janela grande e extra grande"),
            medidas: t("840 px ou 1200 px; altura do conteúdo, até 90% da tela", "840 px ou 1200 px; altura do conteúdo, até 90% da tela"),
            uso: t("Formulários, fluxos em etapas e detalhes de um item; a extra grande para tabelas largas, comparações e análises.", "Formulários, fluxos em etapas e detalhes de um item; a extra grande para tabelas largas, comparações e análises."),
            codigos: ["grande", "extra-grande"],
          }
        : { ...m, codigos: [m.id] },
    );

  return (
    <div className="space-y-12">
      <SectionHeader
        title={t("Janelas e folhas", "Janelas e folhas")}
        description={t("Quatro modelos estruturais de janela que abrem sobre a página sem tirar a pessoa de onde ela está: janela grande, tela cheia, painel lateral e folha inferior. Um componente só, com uma anatomia só; muda apenas a posição e o tamanho.", "Quatro modelos estruturais de janela que abrem sobre a página sem tirar a pessoa de onde ela está: janela grande, tela cheia, painel lateral e folha inferior. Um componente só, com uma anatomia só; muda apenas a posição e o tamanho.")}
      />
      <PartesDoComponente
        prefixo="sobreposicoes"
        partes={{
          "visao-geral": (
            <div className="space-y-6">
              <TextoDaParte>
                <p>{t("Uma janela guarda uma tarefa que pertence à página em que a pessoa está: preencher um formulário, ver os detalhes de um item, editar um registro, ajustar configurações, analisar números. O conteúdo é livre; os modelos só decidem onde a janela aparece e quanto da página continua visível.", "Uma janela guarda uma tarefa que pertence à página em que a pessoa está: preencher um formulário, ver os detalhes de um item, editar um registro, ajustar configurações, analisar números. O conteúdo é livre; os modelos só decidem onde a janela aparece e quanto da página continua visível.")}</p>
                <p>{t("Abra cada modelo abaixo: o conteúdo é o mesmo, só a forma muda.", "Abra cada modelo abaixo: o conteúdo é o mesmo, só a forma muda.")}</p>
              </TextoDaParte>
              <MolduraDoExemplo rotulo={t("Experimente cada modelo", "Experimente cada modelo")}>
                <div className="flex flex-wrap gap-3 p-4 sm:p-6">
                  {modelos.map((m) => <DemoDoModelo key={m.id} modelo={m.id} rotulo={m.nome} icone={m.icone} />)}
                </div>
              </MolduraDoExemplo>
            </div>
          ),
          contextos: (
            <ContextosDeUso
              usar={[
                { icone: <AppWindow aria-hidden />, titulo: t("Janela grande", "Janela grande"), texto: t("Uma tarefa focada, de tamanho médio: um cadastro em etapas, os detalhes de um pedido, um formulário curto.", "Uma tarefa focada, de tamanho médio: um cadastro em etapas, os detalhes de um pedido, um formulário curto.") },
                { icone: <Smartphone aria-hidden />, titulo: t("Tela cheia", "Tela cheia"), texto: t("Uma jornada longa ou imersiva, que precisa de todo o espaço: um cadastro com muitas etapas, um editor, uma configuração guiada.", "Uma jornada longa ou imersiva, que precisa de todo o espaço: um cadastro com muitas etapas, um editor, uma configuração guiada.") },
                { icone: <PanelRight aria-hidden />, titulo: t("Painel lateral", "Painel lateral"), texto: t("Uma tarefa que complementa a página e se beneficia de vê-la ao lado: contato, edição de uma linha da lista, filtros.", "Uma tarefa que complementa a página e se beneficia de vê-la ao lado: contato, edição de uma linha da lista, filtros.") },
                { icone: <PanelBottom aria-hidden />, titulo: t("Folha inferior", "Folha inferior"), texto: t("Uma escolha rápida ao alcance do polegar no celular: configurações, ordenação, compartilhar, detalhes de um item.", "Uma escolha rápida ao alcance do polegar no celular: configurações, ordenação, compartilhar, detalhes de um item.") },
              ]}
              naoUsar={[
                t("Confirmações curtas (\"Excluir este item?\"): use o diálogo de confirmação (AlertDialog).", "Confirmações curtas (\"Excluir este item?\"): use o diálogo de confirmação (AlertDialog)."),
                t("Conteúdo que precisa de endereço próprio, para ser compartilhado, salvo nos favoritos ou achado na busca: use uma página própria.", "Conteúdo que precisa de endereço próprio, para ser compartilhado, salvo nos favoritos ou achado na busca: use uma página própria."),
                t("Navegação principal entre áreas: use o menu.", "Navegação principal entre áreas: use o menu."),
                t("Uma janela em cima de outra: termine ou feche a primeira antes de abrir a próxima (a única exceção é a confirmação de sair sem salvar).", "Uma janela em cima de outra: termine ou feche a primeira antes de abrir a próxima (a única exceção é a confirmação de sair sem salvar)."),
              ]}
            />
          ),
          anatomia: (
            <AnatomiaInterativa
              rotulo={t("Janela grande, na largura do celular", "Janela grande, na largura do celular")}
              exemplo={<EsbocoDaAnatomia />}
              partes={[
                { nome: t("Cabeçalho", "Cabeçalho"), descricao: t("Fixo. Sem rolagem, fica no branco da caixa; quando o corpo rola, ganha uma faixa clara que se dissolve sobre o conteúdo e encolhe: a descrição some e fica só o título, menor.", "Fixo. Sem rolagem, fica no branco da caixa; quando o corpo rola, ganha uma faixa clara que se dissolve sobre o conteúdo e encolhe: a descrição some e fica só o título, menor."), seletor: '[data-parte="cabecalho"]' },
                { nome: t("Título", "Título"), descricao: t("Obrigatório. 20 px no celular, 24 px a partir de 640 px. Dá o nome da janela para os leitores de tela.", "Obrigatório. 20 px no celular, 24 px a partir de 640 px. Dá o nome da janela para os leitores de tela."), seletor: '[data-parte="titulo"]' },
                { nome: t("Descrição", "Descrição"), descricao: t("Opcional. Uma frase curta sobre para que serve a janela.", "Opcional. Uma frase curta sobre para que serve a janela."), seletor: '[data-parte="descricao"]' },
                { nome: t("Conteúdo extra do cabeçalho", "Conteúdo extra do cabeçalho"), descricao: t("Opcional. Por exemplo, o progresso de um cadastro ou uma barra de ferramentas; continua visível quando o cabeçalho encolhe.", "Opcional. Por exemplo, o progresso de um cadastro ou uma barra de ferramentas; continua visível quando o cabeçalho encolhe."), seletor: '[data-parte="extra"]' },
                { nome: t("Botão fechar", "Botão fechar"), descricao: t("Sempre presente, no canto superior direito, com 36 px (44 px de área de toque).", "Sempre presente, no canto superior direito, com 36 px (44 px de área de toque)."), seletor: '[data-parte="fechar"]' },
                { nome: t("Corpo", "Corpo"), descricao: t("A única área que rola.", "A única área que rola."), seletor: '[data-parte="corpo"]' },
                { nome: t("Ações", "Ações"), descricao: t("Fixa na base. Até duas ações, juntas e alinhadas à direita, a principal na ponta, com rótulos de até duas palavras; só um botão cheio. No celular, uma ação ocupa a largura toda e duas dividem a largura, lado a lado. A faixa clara aparece só enquanto há conteúdo embaixo.", "Fixa na base. Até duas ações, juntas e alinhadas à direita, a principal na ponta, com rótulos de até duas palavras; só um botão cheio. No celular, uma ação ocupa a largura toda e duas dividem a largura, lado a lado. A faixa clara aparece só enquanto há conteúdo embaixo."), seletor: '[data-parte="acoes"]' },
                { nome: t("Ambiente seguro", "Ambiente seguro"), descricao: t("Opcional, desligado por padrão (ambienteSeguro nas ações). Cadeado e \"Ambiente seguro.\" embaixo das ações, só em janelas que pedem dados pessoais (documento, endereço, telefone, senha) ou pagamento. Numa edição simples, numa leitura ou numa configuração, fica de fora.", "Opcional, desligado por padrão (ambienteSeguro nas ações). Cadeado e \"Ambiente seguro.\" embaixo das ações, só em janelas que pedem dados pessoais (documento, endereço, telefone, senha) ou pagamento. Numa edição simples, numa leitura ou numa configuração, fica de fora."), seletor: '[data-parte="rodape"]' },
              ]}
            />
          ),
          atributos: (
            <div className="space-y-8">
              <TabelaDeAtributos
                legenda={t("Sobreposicao (a raiz)", "Sobreposicao (a raiz)")}
                atributos={[
                  { prop: "open / onOpenChange", nome: t("Aberta ou fechada", "Aberta ou fechada"), uso: "opcional", descricao: t("Controla a janela de fora; sem eles, abre pelo gatilho.", "Controla a janela de fora; sem eles, abre pelo gatilho.") },
                  { prop: "confirmarAoFechar", nome: t("Perguntar antes de fechar", "Perguntar antes de fechar"), uso: "condicional", descricao: t("Quando há algo preenchido ou não salvo: qualquer forma de fechar pergunta \"Sair sem salvar?\".", "Quando há algo preenchido ou não salvo: qualquer forma de fechar pergunta \"Sair sem salvar?\"."), padrao: "false" },
                  { prop: "textosDaConfirmacao", nome: t("Textos da confirmação", "Textos da confirmação"), uso: "opcional", descricao: t("Título, descrição e os dois botões dessa pergunta.", "Título, descrição e os dois botões dessa pergunta.") },
                  { prop: "bloquearFechamento", nome: t("Impedir de fechar", "Impedir de fechar"), uso: "condicional", descricao: t("Enquanto algo é enviado ou salvo, nada fecha a janela.", "Enquanto algo é enviado ou salvo, nada fecha a janela."), padrao: "false" },
                ]}
              />
              <TabelaDeAtributos
                legenda={t("SobreposicaoConteudo (a caixa)", "SobreposicaoConteudo (a caixa)")}
                atributos={[
                  { prop: "modelo", nome: t("Modelo", "Modelo"), uso: "opcional", descricao: t("\"grande\", \"extra-grande\", \"tela-cheia\", \"lateral\" ou \"inferior\".", "\"grande\", \"extra-grande\", \"tela-cheia\", \"lateral\" ou \"inferior\"."), padrao: "\"grande\"" },
                  { prop: "modeloNoCelular", nome: t("Modelo no celular e no tablet", "Modelo no celular e no tablet"), uso: "opcional", descricao: t("Outro modelo abaixo de 1024 px: \"tela-cheia\", \"lateral\" ou \"inferior\".", "Outro modelo abaixo de 1024 px: \"tela-cheia\", \"lateral\" ou \"inferior\".") },
                  { prop: "alturaFixa", nome: t("Altura fixa", "Altura fixa"), uso: "opcional", descricao: t("Só para cadastros em etapas (com Stepper ou barra de progresso): a janela fica sempre na altura máxima, para não pular a cada etapa. Sem ela, a janela acompanha a altura do conteúdo, até 90% da tela.", "Só para cadastros em etapas (com Stepper ou barra de progresso): a janela fica sempre na altura máxima, para não pular a cada etapa. Sem ela, a janela acompanha a altura do conteúdo, até 90% da tela."), padrao: "false" },
                  { prop: "lado", nome: t("Lado", "Lado"), uso: "opcional", descricao: t("Painel lateral: \"direita\" ou \"esquerda\".", "Painel lateral: \"direita\" ou \"esquerda\"."), padrao: "\"direita\"" },
                  { prop: "larguraDoLateral", nome: t("Largura do painel lateral", "Largura do painel lateral"), uso: "opcional", descricao: t("\"md\" (500/540 px) ou \"lg\" (560/640 px).", "\"md\" (500/540 px) ou \"lg\" (560/640 px)."), padrao: "\"md\"" },
                  { prop: "rotuloFechar", nome: t("Nome do fechar", "Nome do fechar"), uso: "opcional", descricao: t("O que os leitores de tela dizem no X (\"Fechar cadastro\").", "O que os leitores de tela dizem no X (\"Fechar cadastro\")."), padrao: "\"Fechar\"" },
                ]}
              />
              <TabelaDeAtributos
                legenda={t("SobreposicaoCabecalho (o cabeçalho)", "SobreposicaoCabecalho (o cabeçalho)")}
                atributos={[
                  { prop: "titulo", nome: t("Título", "Título"), uso: "obrigatorio", descricao: t("Curto; diz o que é a janela.", "Curto; diz o que é a janela.") },
                  { prop: "situacao", nome: t("Situação", "Situação"), uso: "opcional", descricao: t("Um ChipDeEstado acima do título, com a situação do item (\"Entregue\"). Some quando o cabeçalho encolhe. Nunca uma etiqueta: dentro de janelas e painéis não se usa etiqueta (pré-título).", "Um ChipDeEstado acima do título, com a situação do item (\"Entregue\"). Some quando o cabeçalho encolhe. Nunca uma etiqueta: dentro de janelas e painéis não se usa etiqueta (pré-título).") },
                  { prop: "ilustracao", nome: t("Ilustração", "Ilustração"), uso: "opcional", descricao: t("Um IconeIlustrado à direita do título (a caixa com check de um pedido entregue). Decorativa; some quando o cabeçalho encolhe. Use junto com a situação, que deixa o canto do X livre.", "Um IconeIlustrado à direita do título (a caixa com check de um pedido entregue). Decorativa; some quando o cabeçalho encolhe. Use junto com a situação, que deixa o canto do X livre.") },
                  { prop: "descricao", nome: t("Descrição", "Descrição"), uso: "opcional", descricao: t("Uma frase de apoio.", "Uma frase de apoio.") },
                  { prop: "children", nome: t("Conteúdo extra", "Conteúdo extra"), uso: "opcional", descricao: t("Embaixo do título: progresso, abas da janela. O que estiver em SobreposicaoRecolhivel some quando o cabeçalho encolhe.", "Embaixo do título: progresso, abas da janela. O que estiver em SobreposicaoRecolhivel some quando o cabeçalho encolhe.") },
                  { prop: "compactarAoRolar", nome: t("Encolher ao rolar", "Encolher ao rolar"), uso: "opcional", descricao: t("Quando o corpo rola, a descrição e a situação somem e fica só o título, menor (e o conteúdo extra, como o nome da etapa e a barra). Desligue só quando o cabeçalho precisa ficar inteiro, por exemplo numa tela de conclusão. \"celular\" encolhe só abaixo de 1024 px (celular e tablet); no computador o cabeçalho fica inteiro.", "Quando o corpo rola, a descrição e a situação somem e fica só o título, menor (e o conteúdo extra, como o nome da etapa e a barra). Desligue só quando o cabeçalho precisa ficar inteiro, por exemplo numa tela de conclusão. \"celular\" encolhe só abaixo de 1024 px (celular e tablet); no computador o cabeçalho fica inteiro."), padrao: "true" },
                  { prop: "esconderTituloAoRolar", nome: t("Linha única ao rolar", "Linha única ao rolar"), uso: "condicional", descricao: t("Quando o cabeçalho encolhe, tudo fica numa linha só, ao lado do X. No computador: o título, o nome da etapa, a barra e \"Etapa X de N\". No celular e no tablet: o título (14 px) com o nome da etapa embaixo, em letras maiúsculas (10 px), a barra e \"X/N\". Para o cadastro em etapas.", "Quando o cabeçalho encolhe, tudo fica numa linha só, ao lado do X. No computador: o título, o nome da etapa, a barra e \"Etapa X de N\". No celular e no tablet: o título (14 px) com o nome da etapa embaixo, em letras maiúsculas (10 px), a barra e \"X/N\". Para o cadastro em etapas."), padrao: "false" },
                ]}
              />
              <TabelaDeAtributos
                legenda={t("SobreposicaoAcoes (as ações)", "SobreposicaoAcoes (as ações)")}
                atributos={[
                  { prop: "children", nome: t("Botões", "Botões"), uso: "obrigatorio", descricao: t("A secundária primeiro e a principal depois, com rótulos de até duas palavras.", "A secundária primeiro e a principal depois, com rótulos de até duas palavras.") },
                  { prop: "ambienteSeguro", nome: t("Ambiente seguro", "Ambiente seguro"), uso: "condicional", descricao: t("Cadeado e \"Ambiente seguro.\" embaixo dos botões. Só em janelas que pedem dados pessoais (documento, endereço, telefone, senha) ou pagamento.", "Cadeado e \"Ambiente seguro.\" embaixo dos botões. Só em janelas que pedem dados pessoais (documento, endereço, telefone, senha) ou pagamento."), padrao: "false" },
                  { prop: "rotuloDoAmbienteSeguro", nome: t("Texto da nota", "Texto da nota"), uso: "opcional", descricao: t("Troca o texto da nota de segurança.", "Troca o texto da nota de segurança."), padrao: "\"Ambiente seguro.\"" },
                ]}
              />
            </div>
          ),
          variacoes: (
            <GradeDeCards colunas={{ base: 1, md: 2 }}>
              {estruturais.map((m) => (
                <Card key={m.id}>
                  <CardContent className="flex h-full flex-col gap-4 p-4 sm:p-6">
                    <Miniatura modelo={m.id} />
                    <div className="flex items-center gap-3">
                      <IconeComBase tom="informativo" tamanho="sm">{m.icone}</IconeComBase>
                      <p className="text-body font-semibold text-foreground">{m.nome}</p>
                    </div>
                    <dl className="m-0 grid gap-2 text-body-sm">
                      <div><dt className="text-label text-muted-foreground">{t("Tamanho", "Tamanho")}</dt><dd className="m-0 text-foreground">{m.medidas}</dd></div>
                      <div><dt className="text-label text-muted-foreground">{t("Para", "Para")}</dt><dd className="m-0 text-foreground">{m.uso}</dd></div>
                      <div><dt className="text-label text-muted-foreground">{t("Código", "Código")}</dt><dd className="m-0 flex flex-wrap gap-2">{m.codigos.map((c) => <Mono key={c}>{`modelo="${c}"`}</Mono>)}</dd></div>
                    </dl>
                  </CardContent>
                </Card>
              ))}
            </GradeDeCards>
          ),
          combinacoes: (
            <TabelaDeCombinacoes
              combinacoes={[
                { nome: t("Cadastro em etapas", "Cadastro em etapas"), atributos: ['modelo="grande"', "alturaFixa", 'modeloNoCelular="lateral"', "esconderTituloAoRolar", "confirmarAoFechar"], quando: t("Formulários longos: progresso no cabeçalho, que fica numa linha só ao rolar (título, etapa, barra e X). Pergunta antes de fechar quando algo foi preenchido.", "Formulários longos: progresso no cabeçalho, que fica numa linha só ao rolar (título, etapa, barra e X). Pergunta antes de fechar quando algo foi preenchido."), exemplo: <div className="p-4"><CadastroEmJanela /></div> },
                { nome: t("Cadastro da loja em tela cheia", "Cadastro da loja em tela cheia"), atributos: ['modelo="tela-cheia"', "confirmarAoFechar", "bloquearFechamento"], quando: t("Jornada longa, com colunas de apoio ao lado do formulário: a tela toda fica para o cadastro, com o Stepper no topo. Pergunta antes de fechar quando algo foi preenchido e não fecha enquanto salva.", "Jornada longa, com colunas de apoio ao lado do formulário: a tela toda fica para o cadastro, com o Stepper no topo. Pergunta antes de fechar quando algo foi preenchido e não fecha enquanto salva."), exemplo: <div className="p-4"><CadastroDaLojaEmTelaCheia /></div> },
                { nome: t("Detalhes de um item", "Detalhes de um item"), atributos: ['modelo="grande"', 'modeloNoCelular="inferior"', "situacao", "ilustracao"], quando: t("Leitura de informações. A situação fica acima do título e a ilustração à direita dele; o comprovante é uma faixa clicável no começo do conteúdo (botão suave da largura toda, com a seta); os dados vêm em lista, cada um com o ícone informativo e divisórias entre as linhas. Na base, Fechar e a ação principal. No celular sobe da parte de baixo, ao alcance do polegar.", "Leitura de informações. A situação fica acima do título e a ilustração à direita dele; o comprovante é uma faixa clicável no começo do conteúdo (botão suave da largura toda, com a seta); os dados vêm em lista, cada um com o ícone informativo e divisórias entre as linhas. Na base, Fechar e a ação principal. No celular sobe da parte de baixo, ao alcance do polegar."), exemplo: <div className="p-4"><DetalhesDoItem /></div> },
                { nome: t("Análise", "Análise"), atributos: ['modelo="extra-grande"', 'modeloNoCelular="tela-cheia"'], quando: t("Números, gráficos e tabelas largas, sem sair da lista que os originou.", "Números, gráficos e tabelas largas, sem sair da lista que os originou."), exemplo: <div className="p-4"><AnaliseEmJanela /></div> },
                { nome: t("Edição de um registro", "Edição de um registro"), atributos: ['modelo="lateral"', "confirmarAoFechar", "bloquearFechamento"], quando: t("Mudar uma linha da lista vendo a lista. Pergunta antes de descartar alterações; não fecha enquanto salva.", "Mudar uma linha da lista vendo a lista. Pergunta antes de descartar alterações; não fecha enquanto salva."), exemplo: <div className="p-4"><EdicaoNoPainel /></div> },
                { nome: t("Configurações", "Configurações"), atributos: ['modelo="inferior"'], quando: t("Poucos interruptores ou escolhas, com Cancelar e Salvar. Fecha também ao arrastar a alça para baixo, no X ou no Esc.", "Poucos interruptores ou escolhas, com Cancelar e Salvar. Fecha também ao arrastar a alça para baixo, no X ou no Esc."), exemplo: <div className="p-4"><ConfiguracoesNaFolha /></div> },
              ]}
            />
          ),
          estados: (
            <div className="space-y-6">
              <MolduraDoExemplo rotulo={t("Escolha um estado e abra a janela", "Escolha um estado e abra a janela")}>
                <DemoDeEstados />
              </MolduraDoExemplo>
              <DataTable
                head={[t("Momento", "Momento"), t("O que acontece", "O que acontece")]}
                rows={[
                  [t("Abrir", "Abrir"), t("A página escurece (300 ms) enquanto a caixa entra: as janelas grandes crescem de 95% e sobem 16 px (250 ms); a tela cheia e a folha inferior sobem da parte de baixo (400 ms); o painel lateral desliza da lateral (300 ms). O foco vai para o primeiro campo ou para a caixa.", "A página escurece (300 ms) enquanto a caixa entra: as janelas grandes crescem de 95% e sobem 16 px (250 ms); a tela cheia e a folha inferior sobem da parte de baixo (400 ms); o painel lateral desliza da lateral (300 ms). O foco vai para o primeiro campo ou para a caixa.")],
                  [t("Aberta", "Aberta"), t("A página de trás não rola nem recebe clique; o foco fica dentro; o cabeçalho e as ações ficam fixos e só o corpo rola.", "A página de trás não rola nem recebe clique; o foco fica dentro; o cabeçalho e as ações ficam fixos e só o corpo rola.")],
                  [t("Rolar", "Rolar"), t("Depois de 24 px, o cabeçalho encolhe: some a descrição e a situação, e fica só o título, menor (e o conteúdo extra). A faixa clara do cabeçalho aparece assim que há conteúdo passando por baixo dele; a das ações, enquanto há conteúdo embaixo. Tudo volta perto do topo.", "Depois de 24 px, o cabeçalho encolhe: some a descrição e a situação, e fica só o título, menor (e o conteúdo extra). A faixa clara do cabeçalho aparece assim que há conteúdo passando por baixo dele; a das ações, enquanto há conteúdo embaixo. Tudo volta perto do topo.")],
                  [t("Fechar", "Fechar"), t("Esc, clique no fundo escuro, o X, um botão Cancelar ou Fechar e, na folha inferior, arrastar a alça para baixo. O foco volta para o que abriu a janela.", "Esc, clique no fundo escuro, o X, um botão Cancelar ou Fechar e, na folha inferior, arrastar a alça para baixo. O foco volta para o que abriu a janela.")],
                  [t("Dados não salvos", "Dados não salvos"), t("Com confirmarAoFechar, qualquer forma de fechar pergunta \"Sair sem salvar?\", com título e texto alinhados à esquerda. \"Continuar\" é o botão principal, à direita; \"Sair\" é o secundário, à esquerda; no celular, lado a lado. O foco já vai para \"Continuar\": quem abriu com toque ou clique não vê contorno em nenhum botão; quem usa o teclado vê o contorno grafite.", "Com confirmarAoFechar, qualquer forma de fechar pergunta \"Sair sem salvar?\", com título e texto alinhados à esquerda. \"Continuar\" é o botão principal, à direita; \"Sair\" é o secundário, à esquerda; no celular, lado a lado. O foco já vai para \"Continuar\": quem abriu com toque ou clique não vê contorno em nenhum botão; quem usa o teclado vê o contorno grafite.")],
                  [t("Processo em andamento", "Processo em andamento"), t("Com bloquearFechamento, nada fecha até terminar; o botão mostra que está trabalhando.", "Com bloquearFechamento, nada fecha até terminar; o botão mostra que está trabalhando.")],
                  [t("Menos movimento", "Menos movimento"), t("A caixa aparece sem deslizar e o cabeçalho encolhe sem animação.", "A caixa aparece sem deslizar e o cabeçalho encolhe sem animação.")],
                ]}
              />
            </div>
          ),
          responsividade: (
            <div className="space-y-6">
              <DataTable
                head={[t("Modelo", "Modelo"), t("Celular (390 px)", "Celular (390 px)"), t("Tablet (768 px)", "Tablet (768 px)"), t("Computador (1280 px)", "Computador (1280 px)")]}
                rows={[
                  [t("Janela grande", "Janela grande"), t("Tela menos 16 px de cada lado; com modeloNoCelular, vira painel lateral, folha inferior ou tela cheia", "Tela menos 16 px de cada lado; com modeloNoCelular, vira painel lateral, folha inferior ou tela cheia"), t("Até 840 px, com 32 px de margem; com modeloNoCelular, o outro modelo", "Até 840 px, com 32 px de margem; com modeloNoCelular, o outro modelo"), t("840 px; altura do conteúdo, até 90% da tela", "840 px; altura do conteúdo, até 90% da tela")],
                  [t("Janela extra grande", "Janela extra grande"), t("Use modeloNoCelular=\"tela-cheia\"", "Use modeloNoCelular=\"tela-cheia\""), t("Tela menos 32 px de cada lado; com modeloNoCelular, o outro modelo", "Tela menos 32 px de cada lado; com modeloNoCelular, o outro modelo"), t("1200 px; altura do conteúdo, até 90% da tela", "1200 px; altura do conteúdo, até 90% da tela")],
                  [t("Tela cheia", "Tela cheia"), t("Tela inteira", "Tela inteira"), t("Tela inteira", "Tela inteira"), t("Tela inteira", "Tela inteira")],
                  [t("Painel lateral", "Painel lateral"), t("Tela inteira", "Tela inteira"), t("500 px (560 px na versão larga), altura toda", "500 px (560 px na versão larga), altura toda"), t("540 px (640 px na versão larga), altura toda", "540 px (640 px na versão larga), altura toda")],
                  [t("Folha inferior", "Folha inferior"), t("Largura toda; altura do conteúdo, até 92% da tela", "Largura toda; altura do conteúdo, até 92% da tela"), t("640 px, centralizada, presa embaixo", "640 px, centralizada, presa embaixo"), t("640 px, centralizada, presa embaixo", "640 px, centralizada, presa embaixo")],
                  [t("Ações (todos)", "Ações (todos)"), t("Uma ação na largura toda; duas lado a lado, dividindo a largura (a principal à direita)", "Uma ação na largura toda; duas lado a lado, dividindo a largura (a principal à direita)"), t("Juntas, alinhadas à direita, a principal na ponta", "Juntas, alinhadas à direita, a principal na ponta"), t("Juntas, alinhadas à direita, a principal na ponta", "Juntas, alinhadas à direita, a principal na ponta")],
                  [t("Cabeçalho (todos)", "Cabeçalho (todos)"), t("Título de 20 px; ao rolar, 18 px", "Título de 20 px; ao rolar, 18 px"), t("Título de 24 px; ao rolar, 20 px", "Título de 24 px; ao rolar, 20 px"), t("Título de 24 px; ao rolar, 20 px", "Título de 24 px; ao rolar, 20 px")],
                ]}
              />
              <TextoDaParte>
                <p>{t("Troca de modelo pela tela: modeloNoCelular muda o modelo abaixo de 1024 px (celular e tablet). O conteúdo e a anatomia continuam os mesmos, então nada precisa ser feito duas vezes. Abra o cadastro da parte Combinações no celular para ver o painel lateral; no computador ele é a janela grande.", "Troca de modelo pela tela: modeloNoCelular muda o modelo abaixo de 1024 px (celular e tablet). O conteúdo e a anatomia continuam os mesmos, então nada precisa ser feito duas vezes. Abra o cadastro da parte Combinações no celular para ver o painel lateral; no computador ele é a janela grande.")}</p>
                <p>{t("Altura: a janela acompanha o conteúdo, até 90% da tela; quando o conteúdo passa disso, só o corpo rola. A exceção é o cadastro em etapas (com Stepper ou barra de progresso): ele tem altura fixa (alturaFixa), para a janela não pular a cada etapa.", "Altura: a janela acompanha o conteúdo, até 90% da tela; quando o conteúdo passa disso, só o corpo rola. A exceção é o cadastro em etapas (com Stepper ou barra de progresso): ele tem altura fixa (alturaFixa), para a janela não pular a cada etapa.")}</p>
              </TextoDaParte>
            </div>
          ),
          acessibilidade: (
            <ListaVerificada
              itens={[
                t("Diálogo com aria-modal, com o nome do título e a descrição ligados (já vem pronto).", "Diálogo com aria-modal, com o nome do título e a descrição ligados (já vem pronto)."),
                t("Foco preso dentro enquanto aberta e devolvido ao gatilho ao fechar (já vem pronto).", "Foco preso dentro enquanto aberta e devolvido ao gatilho ao fechar (já vem pronto)."),
                t("Aberta com toque ou clique, nenhum campo começa selecionado e nenhum elemento mostra contorno: o foco fica na janela e o campo fica selecionado quando a pessoa toca nele. Pelo teclado, o foco vai para o primeiro elemento, com o contorno grafite (já vem pronto).", "Aberta com toque ou clique, nenhum campo começa selecionado e nenhum elemento mostra contorno: o foco fica na janela e o campo fica selecionado quando a pessoa toca nele. Pelo teclado, o foco vai para o primeiro elemento, com o contorno grafite (já vem pronto)."),
                t("Esc fecha; Tab e Shift+Tab circulam por dentro (já vem pronto).", "Esc fecha; Tab e Shift+Tab circulam por dentro (já vem pronto)."),
                t("O X tem um nome que diz o que fecha (rotuloFechar): a página escolhe o texto.", "O X tem um nome que diz o que fecha (rotuloFechar): a página escolhe o texto."),
                t("Arrastar a folha inferior nunca é o único jeito: o X e o Esc também fecham.", "Arrastar a folha inferior nunca é o único jeito: o X e o Esc também fecham."),
                t("Quando o cabeçalho encolhe, o título continua disponível para os leitores de tela; as partes escondidas saem da ordem de leitura.", "Quando o cabeçalho encolhe, o título continua disponível para os leitores de tela; as partes escondidas saem da ordem de leitura."),
                t("Alvos de toque de pelo menos 44 px; contraste de texto de pelo menos 4,5:1.", "Alvos de toque de pelo menos 44 px; contraste de texto de pelo menos 4,5:1."),
                t("Respeita menos movimento: sem deslizar e sem animação ao encolher.", "Respeita menos movimento: sem deslizar e sem animação ao encolher."),
              ]}
            />
          ),
          "boas-praticas": (
            <BoasPraticas
              faca={[
                t("Escolha o modelo pela tarefa, não pelo conteúdo: o mesmo formulário pode ser janela grande no computador e painel lateral no celular.", "Escolha o modelo pela tarefa, não pelo conteúdo: o mesmo formulário pode ser janela grande no computador e painel lateral no celular."),
                t("Mantenha um só botão cheio por janela: as ações juntas, alinhadas à direita, com a principal na ponta e a secundária (Fechar, Cancelar, Voltar) logo antes dela, com rótulos de até duas palavras.", "Mantenha um só botão cheio por janela: as ações juntas, alinhadas à direita, com a principal na ponta e a secundária (Fechar, Cancelar, Voltar) logo antes dela, com rótulos de até duas palavras."),
                t("Use a situação (ChipDeEstado) acima do título quando o item tem um estado, como \"Entregue\".", "Use a situação (ChipDeEstado) acima do título quando o item tem um estado, como \"Entregue\"."),
                t("Pergunte antes de fechar sempre que algo preenchido for se perder.", "Pergunte antes de fechar sempre que algo preenchido for se perder."),
                t("Use uma página própria quando o conteúdo precisa de endereço, é muito longo ou é a tarefa principal da área.", "Use uma página própria quando o conteúdo precisa de endereço, é muito longo ou é a tarefa principal da área."),
              ]}
              naoFaca={[
                t("Abrir uma janela em cima de outra.", "Abrir uma janela em cima de outra."),
                t("Usar etiqueta (pré-título) dentro de janelas e painéis: o título já diz onde a pessoa está.", "Usar etiqueta (pré-título) dentro de janelas e painéis: o título já diz onde a pessoa está."),
                t("Empilhar os botões das ações no celular: ficam sempre lado a lado, dividindo a largura.", "Empilhar os botões das ações no celular: ficam sempre lado a lado, dividindo a largura."),
                t("Esconder o X ou tirar as outras formas de fechar.", "Esconder o X ou tirar as outras formas de fechar."),
                t("Colocar navegação para outras páginas dentro da janela.", "Colocar navegação para outras páginas dentro da janela."),
                t("Usar tela cheia para uma tarefa curta: esconde o contexto à toa.", "Usar tela cheia para uma tarefa curta: esconde o contexto à toa."),
              ]}
            />
          ),
          exemplos: (
            <div className="space-y-6">
              <TextoDaParte><p>{t("Cada exemplo é uma composição que funciona, montada só com componentes deste design system.", "Cada exemplo é uma composição que funciona, montada só com componentes deste design system.")}</p></TextoDaParte>
              <GradeDeCards colunas={{ base: 1, md: 2 }}>
                {[
                  { icone: <ClipboardList aria-hidden />, titulo: t("Cadastro em 9 etapas", "Cadastro em 9 etapas"), texto: t("Janela grande no computador, painel lateral no celular; progresso no cabeçalho, que encolhe ao rolar.", "Janela grande no computador, painel lateral no celular; progresso no cabeçalho, que encolhe ao rolar."), demo: <CadastroEmJanela /> },
                  { icone: <Store aria-hidden />, titulo: t("Cadastro da loja em 5 etapas", "Cadastro da loja em 5 etapas"), texto: t("Tela cheia, com o Stepper no topo; pergunta antes de fechar quando algo foi preenchido.", "Tela cheia, com o Stepper no topo; pergunta antes de fechar quando algo foi preenchido."), demo: <CadastroDaLojaEmTelaCheia /> },
                  { icone: <Eye aria-hidden />, titulo: t("Detalhes de um pedido", "Detalhes de um pedido"), texto: t("Janela grande do tamanho do conteúdo; folha inferior no celular.", "Janela grande do tamanho do conteúdo; folha inferior no celular."), demo: <DetalhesDoItem /> },
                  { icone: <BarChart3 aria-hidden />, titulo: t("Análise de números", "Análise de números"), texto: t("Janela extra grande; tela cheia no celular.", "Janela extra grande; tela cheia no celular."), demo: <AnaliseEmJanela /> },
                  { icone: <PencilLine aria-hidden />, titulo: t("Edição de um contato", "Edição de um contato"), texto: t("Painel lateral que pergunta antes de descartar alterações.", "Painel lateral que pergunta antes de descartar alterações."), demo: <EdicaoNoPainel /> },
                  { icone: <SlidersHorizontal aria-hidden />, titulo: t("Configuração de avisos", "Configuração de avisos"), texto: t("Folha inferior com interruptores; arraste a alça para fechar.", "Folha inferior com interruptores; arraste a alça para fechar."), demo: <ConfiguracoesNaFolha /> },
                ].map((e) => (
                  <Card key={e.titulo}>
                    <CardContent className="flex h-full flex-col gap-4 p-4 sm:p-6">
                      <div className="flex items-start gap-3">
                        <IconeComBase tom="informativo">{e.icone}</IconeComBase>
                        <div className="min-w-0">
                          <p className="text-body font-semibold text-foreground">{e.titulo}</p>
                          <p className="mt-1 text-body-sm leading-relaxed text-muted-foreground">{e.texto}</p>
                        </div>
                      </div>
                      <div className="mt-auto flex justify-end">{e.demo}</div>
                    </CardContent>
                  </Card>
                ))}
              </GradeDeCards>
            </div>
          ),
          especificacoes: (
            <DataTable
              head={[t("Item", "Item"), t("Valor", "Valor")]}
              rows={[
                [t("Respiro lateral do cabeçalho, corpo e ações", "Respiro lateral do cabeçalho, corpo e ações"), t("16 px no celular, 32 px a partir de 640 px", "16 px no celular, 32 px a partir de 640 px")],
                [t("Respiro de cima do cabeçalho", "Respiro de cima do cabeçalho"), t("16 px no celular, 20 px a partir de 640 px", "16 px no celular, 20 px a partir de 640 px")],
                [t("Degradê do cabeçalho", "Degradê do cabeçalho"), t("48 px de degradê e desfoque, por cima do corpo: o texto que rola começa a sumir bem antes do título; só aparece com o corpo rolado", "48 px de degradê e desfoque, por cima do corpo: o texto que rola começa a sumir bem antes do título; só aparece com o corpo rolado")],
                [t("Faixa das ações", "Faixa das ações"), t("32 px de degradê, com o desfoque atrás dos botões; só aparece enquanto há conteúdo embaixo", "32 px de degradê, com o desfoque atrás dos botões; só aparece enquanto há conteúdo embaixo")],
                [t("Situação → título", "Situação → título"), "8 px"],
                [t("Título → conteúdo extra", "Título → conteúdo extra"), t("16 px (0 quando encolhido)", "16 px (0 quando encolhido)")],
                [t("Título", "Título"), t("20 px (text-h4) no celular, 24 px (text-h3) a partir de 640 px", "20 px (text-h4) no celular, 24 px (text-h3) a partir de 640 px")],
                [t("Cadastro em etapas ao rolar", "Cadastro em etapas ao rolar"), t("tudo numa linha só. Computador: título, nome da etapa, barra, \"Etapa X de N\" e X. Celular e tablet: título (14 px) com o nome da etapa embaixo, em letras maiúsculas (10 px), barra, \"X/N\" e X", "tudo numa linha só. Computador: título, nome da etapa, barra, \"Etapa X de N\" e X. Celular e tablet: título (14 px) com o nome da etapa embaixo, em letras maiúsculas (10 px), barra, \"X/N\" e X")],
                [t("Título encolhido", "Título encolhido"), t("18 px (text-subtitle) no celular, 20 px (text-h4) a partir de 640 px", "18 px (text-subtitle) no celular, 20 px (text-h4) a partir de 640 px")],
                [t("Ações", "Ações"), t("juntas, alinhadas à direita, a principal na ponta, 12 px entre elas; no celular, uma ação na largura toda e duas com metade da largura cada", "juntas, alinhadas à direita, a principal na ponta, 12 px entre elas; no celular, uma ação na largura toda e duas com metade da largura cada")],
                [t("Nome da etapa (conteúdo extra)", "Nome da etapa (conteúdo extra)"), t("16 px (text-body) no celular, 18 px (text-subtitle) a partir de 640 px: sempre menor que o título", "16 px (text-body) no celular, 18 px (text-subtitle) a partir de 640 px: sempre menor que o título")],
                [t("\"Etapa X de N\"", "\"Etapa X de N\""), t("12 px (text-label), em maiúsculas", "12 px (text-label), em maiúsculas")],
                [t("Descrição", "Descrição"), t("12 px (text-label) no celular, 14 px (text-body-sm) a partir de 640 px", "12 px (text-label) no celular, 14 px (text-body-sm) a partir de 640 px")],
                [t("Barra de progresso", "Barra de progresso"), t("a largura toda da área, até a margem do corpo", "a largura toda da área, até a margem do corpo")],
                [t("Cantos", "Cantos"), t("16 px (rounded-2xl) nas janelas e na folha inferior; 24 px (rounded-3xl) no lado de dentro do painel lateral", "16 px (rounded-2xl) nas janelas e na folha inferior; 24 px (rounded-3xl) no lado de dentro do painel lateral")],
                [t("Elevação", "Elevação"), "--shadow-xl"],
                [t("Fundo", "Fundo"), "bg-sobreposicao"],
                [t("Faixa do cabeçalho e das ações", "Faixa do cabeçalho e das ações"), t("--painel-lateral-faixa, do cinza claro ao branco", "--painel-lateral-faixa, do cinza claro ao branco")],
                [t("Movimento", "Movimento"), "--duration-normal, --duration-slow, --ease-out"],
                [t("Encolher ao rolar", "Encolher ao rolar"), t("depois de 24 px; volta abaixo de 4 px", "depois de 24 px; volta abaixo de 4 px")],
                [t("Troca de modelo", "Troca de modelo"), t("abaixo de 1024 px", "abaixo de 1024 px")],
              ]}
            />
          ),
        }}
      />
    </div>
  );
}
