import React from "react";
import { CircleCheck, CirclePause, Archive, Download, Mail, Printer, Plus, Tag } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { SubTitle, DoDont, Callout } from "./Guidance";
import { TabelaMestre, type ColunaDaTabelaMestre, type TextosDaTabelaMestre } from "../../ui/tabela-mestre";
import { ChipDeEstado } from "../../ui/chip-de-estado";
import { Button } from "../../ui/button";
import { Switch } from "../../ui/switch";
import { Label } from "../../ui/label";
import { SegmentedControl } from "../../ui/segmented-control";
import { Campo } from "../../ui/campo";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { LinkVerTudo } from "../../ui/painel-dados";

/*
 * Tabela mestre: a documentação (igual nos dois DS; no DS FindLook, o en de t() repete o português).
 * Dados todos fictícios e genéricos (pessoas e cidades de exemplo), sem regra de nenhum produto.
 */

type T = (en: string, pt: string) => string;
type Situacao = "ativo" | "pausado" | "arquivado";
export type RegistroDeExemplo = {
  id: string;
  nome: string;
  email: string;
  cidade: string;
  categoria: string;
  situacao: Situacao;
  valor: number;
  cadastro: string; // AAAA-MM-DD
  observacao: string;
};

const NOMES = ["Ana", "Bruno", "Carla", "Daniel", "Elisa", "Fábio", "Gabriela", "Hugo", "Isabela", "João", "Karina", "Lucas", "Mariana", "Nelson", "Olívia", "Paulo"];
const SOBRENOMES = ["Ribeiro", "Costa", "Almeida", "Duarte", "Ferraz", "Gomes", "Lima", "Moreira", "Nunes", "Prado", "Queiroz", "Santos"];
const CIDADES = ["Curitiba", "São Paulo", "Porto Alegre", "Recife", "Belo Horizonte", "Florianópolis"];
const CATEGORIAS = ["Consultoria", "Educação", "Varejo", "Tecnologia", "Serviços"];
const semAcento = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** 48 registros fictícios, sempre os mesmos (sem sorteio), para a demonstração. */
export function registrosDeExemplo(): RegistroDeExemplo[] {
  return Array.from({ length: 48 }, (_, i) => {
    const nome = i === 4 ? "Associação dos Amigos do Jardim das Flores" : `${NOMES[i % NOMES.length]} ${SOBRENOMES[(i * 5) % SOBRENOMES.length]}`;
    const email = i === 4 ? "contato.associacao.jardim.das.flores@exemplo.com" : `${semAcento(nome).replace(" ", ".")}@exemplo.com`;
    const situacao: Situacao = i % 5 === 3 ? "pausado" : i % 7 === 6 ? "arquivado" : "ativo";
    const mes = ((i * 7) % 11) + 1, dia = ((i * 13) % 27) + 1;
    return {
      id: `r${i + 1}`,
      nome,
      email,
      cidade: CIDADES[(i * 3) % CIDADES.length]!,
      categoria: CATEGORIAS[(i * 2) % CATEGORIAS.length]!,
      situacao,
      valor: (((i * 37) % 90) + 10) * 25,
      cadastro: `2026-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`,
      observacao: i % 3 === 0 ? "Pediu retorno por e-mail na próxima semana." : "Sem observações.",
    };
  });
}

const moeda = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const data = (iso: string) => iso.split("-").reverse().join("/");

function rotuloDaSituacao(s: Situacao, t: T) {
  return s === "ativo" ? t("Ativo", "Ativo") : s === "pausado" ? t("Pausado", "Pausado") : t("Arquivado", "Arquivado");
}
function ChipDaSituacao({ s, t }: { s: Situacao; t: T }) {
  const tom = s === "ativo" ? "sucesso" : s === "pausado" ? "aviso" : "neutro";
  const icone = s === "ativo" ? <CircleCheck /> : s === "pausado" ? <CirclePause /> : <Archive />;
  return <ChipDeEstado tom={tom} icone={icone}>{rotuloDaSituacao(s, t)}</ChipDeEstado>;
}

function colunasDeExemplo(t: T): ColunaDaTabelaMestre<RegistroDeExemplo>[] {
  return [
    { id: "nome", titulo: t("Nome", "Nome"), principal: true, celula: (r) => r.nome, largura: 180, ordenavel: true, valorParaOrdenar: (r) => r.nome },
    { id: "email", titulo: t("E-mail", "E-mail"), celula: (r) => <span className="font-normal text-muted-foreground">{r.email}</span>, truncar: true, prioridade: 4, largura: 170, larguraMaxima: 260 },
    { id: "cidade", titulo: t("Cidade", "Cidade"), celula: (r) => r.cidade, truncar: true, prioridade: 5, largura: 128, larguraMaxima: 180, ordenavel: true, valorParaOrdenar: (r) => r.cidade },
    { id: "categoria", titulo: t("Categoria", "Categoria"), celula: (r) => <span className="ds-etiqueta-tema">{r.categoria}</span>, prioridade: 6, largura: 140, larguraMaxima: 170 },
    { id: "situacao", titulo: t("Situação", "Situação"), celula: (r) => <ChipDaSituacao s={r.situacao} t={t} />, prioridade: 1, largura: 136, larguraMaxima: 150 },
    { id: "valor", titulo: t("Valor", "Valor"), celula: (r) => <span className="tabular-nums">{moeda(r.valor)}</span>, alinhar: "fim", prioridade: 2, largura: 120, larguraMaxima: 140, ordenavel: true, valorParaOrdenar: (r) => r.valor },
    { id: "cadastro", titulo: t("Cadastro", "Cadastro"), celula: (r) => <span className="tabular-nums text-muted-foreground">{data(r.cadastro)}</span>, prioridade: 3, largura: 120, larguraMaxima: 130, ordenavel: true, valorParaOrdenar: (r) => r.cadastro },
  ];
}

function abasDeExemplo(t: T) {
  return [
    { valor: "todos", rotulo: t("Todos", "Todos") },
    { valor: "ativo", rotulo: t("Ativos", "Ativos"), filtro: (r: RegistroDeExemplo) => r.situacao === "ativo" },
    { valor: "pausado", rotulo: t("Pausados", "Pausados"), filtro: (r: RegistroDeExemplo) => r.situacao === "pausado" },
    { valor: "arquivado", rotulo: t("Arquivados", "Arquivados"), filtro: (r: RegistroDeExemplo) => r.situacao === "arquivado" },
  ];
}

function filtrosDeExemplo(t: T) {
  return [
    { id: "cidade", rotulo: t("Cidade", "Cidade"), opcoes: CIDADES.map((c) => ({ valor: c, rotulo: c })), valorDe: (r: RegistroDeExemplo) => r.cidade },
    { id: "categoria", rotulo: t("Categoria", "Categoria"), opcoes: CATEGORIAS.map((c) => ({ valor: c, rotulo: c })), valorDe: (r: RegistroDeExemplo) => r.categoria },
  ];
}

/** Textos da tabela no idioma da página (o componente já vem em português). */
function textosDaDemo(t: T): Partial<TextosDaTabelaMestre> {
  const n = (x: number) => x.toLocaleString("pt-BR");
  return {
    buscar: t("Buscar", "Buscar"),
    filtros: t("Filtros", "Filtros"),
    filtrosAtivos: t("Filtros aplicados", "Filtros aplicados"),
    colunas: t("Colunas", "Colunas"),
    colunasQueAparecem: t("Colunas que aparecem", "Colunas que aparecem"),
    mostrarTodasAsColunas: t("Mostrar todas", "Mostrar todas"),
    limparFiltros: t("Limpar filtros", "Limpar filtros"),
    tirarFiltro: t("Tirar o filtro", "Tirar o filtro"),
    porPagina: t("Por página", "Por página"),
    paginacao: t("Páginas da tabela", "Páginas da tabela"),
    pagina: t("Página", "Página"),
    acoesDe: t("Ações de", "Ações de"),
    editar: t("Editar", "Editar"),
    excluir: t("Excluir", "Excluir"),
    salvar: t("Salvar alterações", "Salvar alterações"),
    alteracoesSalvas: t("Alterações salvas.", "Alterações salvas."),
    desfazer: t("Desfazer", "Desfazer"),
    cancelar: t("Cancelar", "Cancelar"),
    confirmarExclusao: (q, nome, _s, p) => (q === 1 ? t(`Excluir "${nome}"?`, `Excluir "${nome}"?`) : t(`Excluir ${n(q)} ${p}?`, `Excluir ${n(q)} ${p}?`)),
    explicacaoDaExclusao: t("Logo depois de excluir, você ainda pode desfazer pelo aviso que aparece na tela.", "Logo depois de excluir, você ainda pode desfazer pelo aviso que aparece na tela."),
    excluidos: (q, nome, _s, p) => (q === 1 ? t(`"${nome}" foi excluído.`, `"${nome}" foi excluído.`) : t(`${n(q)} ${p} excluídos.`, `${n(q)} ${p} excluídos.`)),
    restaurados: (q, s, p) => (q === 1 ? t(`O ${s} voltou para a tabela.`, `O ${s} voltou para a tabela.`) : t(`Os ${n(q)} ${p} voltaram para a tabela.`, `Os ${n(q)} ${p} voltaram para a tabela.`)),
    contagem: (m, tot, f, s, p) => (f ? t(`${n(m)} de ${n(tot)} ${tot === 1 ? s : p}`, `${n(m)} de ${n(tot)} ${tot === 1 ? s : p}`) : `${n(tot)} ${tot === 1 ? s : p}`),
    intervalo: (i, f, tot) => (tot === 0 ? "0" : t(`${n(i)}–${n(f)} de ${n(tot)}`, `${n(i)}–${n(f)} de ${n(tot)}`)),
    selecionarTodosOs: (q, p) => t(`Selecionar os ${n(q)} ${p}`, `Selecionar os ${n(q)} ${p}`),
    carregando: t("Carregando os registros…", "Carregando os registros…"),
    semResultadoTitulo: t("Nenhum registro encontrado", "Nenhum registro encontrado"),
    semResultadoTexto: t("Tente outra palavra na busca ou tire algum filtro.", "Tente outra palavra na busca ou tire algum filtro."),
    vazioTitulo: t("Ainda não há registros", "Ainda não há registros"),
    vazioTexto: t("Quando houver, eles aparecem aqui.", "Quando houver, eles aparecem aqui."),
    selecionarTodas: t("Selecionar todas desta página", "Selecionar todas desta página"),
    selecionar: t("Selecionar", "Selecionar"),
    verDetalhes: t("Ver detalhes", "Ver detalhes"),
    esconderDetalhes: t("Esconder detalhes", "Esconder detalhes"),
    detalhes: t("Detalhes", "Detalhes"),
    foraDaTela: t("Nesta largura ficam de fora:", "Nesta largura ficam de fora:"),
    limparSelecao: t("Limpar seleção", "Limpar seleção"),
  };
}

function Detalhes({ r, t }: { r: RegistroDeExemplo; t: T }) {
  return (
    <dl className="m-0 grid gap-x-6 gap-y-2 text-body-sm sm:grid-cols-[auto_minmax(0,1fr)]">
      <dt className="text-muted-foreground">{t("E-mail", "E-mail")}</dt>
      <dd className="m-0 min-w-0 text-foreground [overflow-wrap:anywhere]">{r.email}</dd>
      <dt className="text-muted-foreground">{t("Cadastro", "Cadastro")}</dt>
      <dd className="m-0 text-foreground tabular-nums">{data(r.cadastro)}</dd>
      <dt className="text-muted-foreground">{t("Observação", "Observação")}</dt>
      <dd className="m-0 text-foreground">{r.observacao}</dd>
    </dl>
  );
}

function FormularioDeEdicao({ rascunho, mudar, erros, t }: { rascunho: RegistroDeExemplo; mudar: (p: Partial<RegistroDeExemplo>) => void; erros: Record<string, string>; t: T }) {
  return (
    <>
      <Campo rotulo={t("Nome", "Nome")} obrigatorio value={rascunho.nome} onChange={(e) => mudar({ nome: e.target.value })} erro={erros.nome} />
      <Campo rotulo={t("E-mail", "E-mail")} type="email" value={rascunho.email} onChange={(e) => mudar({ email: e.target.value })} erro={erros.email} />
      <Campo rotulo={t("Cidade", "Cidade")}>
        {(p) => (
          <Select value={rascunho.cidade} onValueChange={(v) => mudar({ cidade: v })}>
            <SelectTrigger {...p}><SelectValue /></SelectTrigger>
            <SelectContent>{CIDADES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
          </Select>
        )}
      </Campo>
      <Campo rotulo={t("Situação", "Situação")}>
        {(p) => (
          <Select value={rascunho.situacao} onValueChange={(v) => mudar({ situacao: v as Situacao })}>
            <SelectTrigger {...p}><SelectValue /></SelectTrigger>
            <SelectContent>{(["ativo", "pausado", "arquivado"] as Situacao[]).map((s) => <SelectItem key={s} value={s}>{rotuloDaSituacao(s, t)}</SelectItem>)}</SelectContent>
          </Select>
        )}
      </Campo>
    </>
  );
}

/** Os registros da demonstração, com excluir, desfazer e editar de verdade (só na memória da página). */
function useRegistros() {
  const [registros, setRegistros] = React.useState(registrosDeExemplo);
  const excluir = (alvo: RegistroDeExemplo[]) => setRegistros((rs) => rs.filter((r) => !alvo.some((a) => a.id === r.id)));
  const desfazer = (alvo: RegistroDeExemplo[]) => setRegistros((rs) => {
    const ordem = registrosDeExemplo().map((r) => r.id);
    return [...rs, ...alvo].sort((a, b) => ordem.indexOf(a.id) - ordem.indexOf(b.id));
  });
  const salvar = (r: RegistroDeExemplo) => new Promise<void>((ok) => window.setTimeout(() => { setRegistros((rs) => rs.map((x) => (x.id === r.id ? r : x))); ok(); }, 600));
  const arquivar = (alvo: RegistroDeExemplo[]) => setRegistros((rs) => rs.map((r) => (alvo.some((a) => a.id === r.id) ? { ...r, situacao: "arquivado" } : r)));
  return { registros, excluir, desfazer, salvar, arquivar };
}

type Recursos = {
  titulo: boolean; abas: boolean; busca: boolean; filtros: boolean; colunas: boolean; selecao: boolean;
  editarExcluir: boolean; acordeao: boolean; somenteLeitura: boolean; porPagina: boolean; paginacao: boolean; compacta: boolean;
};

function Interruptor({ id, rotulo, ligado, onChange }: { id: string; rotulo: string; ligado: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-3">
      <Label htmlFor={id} className="font-normal text-foreground">{rotulo}</Label>
      <Switch id={id} checked={ligado} onCheckedChange={onChange} />
    </div>
  );
}

function DemoInterativa() {
  const { t } = useI18n();
  const { registros, excluir, desfazer, salvar, arquivar } = useRegistros();
  const [r, setR] = React.useState<Recursos>({
    titulo: true, abas: true, busca: true, filtros: true, colunas: true, selecao: true,
    editarExcluir: true, acordeao: true, somenteLeitura: false, porPagina: true, paginacao: true, compacta: false,
  });
  const [estado, setEstado] = React.useState("dados");
  const [largura, setLargura] = React.useState("toda");
  const liga = (k: keyof Recursos) => (v: boolean) => setR((x) => ({ ...x, [k]: v }));
  const itens: [keyof Recursos, string][] = [
    ["titulo", t("Título e ação principal", "Título e ação principal")],
    ["abas", t("Abas (busca e filtros dentro)", "Abas (busca e filtros dentro)")],
    ["busca", t("Busca", "Busca")],
    ["filtros", t("Filtros", "Filtros")],
    ["colunas", t("Escolher colunas", "Escolher colunas")],
    ["selecao", t("Seleção e ações em lote", "Seleção e ações em lote")],
    ["editarExcluir", t("Editar e excluir na linha", "Editar e excluir na linha")],
    ["acordeao", t("Linhas que abrem (acordeão)", "Linhas que abrem (acordeão)")],
    ["somenteLeitura", t("Somente leitura, botões no rodapé", "Somente leitura, botões no rodapé")],
    ["porPagina", t("Por página", "Por página")],
    ["paginacao", t("Paginação", "Paginação")],
    ["compacta", t("Densidade compacta", "Densidade compacta")],
  ];
  const linhas = estado === "vazio" ? [] : registros;
  return (
    <div className="space-y-6">
      <ShowcaseCard rotulo={t("Ligue e desligue cada parte", "Ligue e desligue cada parte")}>
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3" data-demo-controles>
          {itens.map(([k, rotulo]) => <Interruptor key={k} id={`tm-${k}`} rotulo={rotulo} ligado={r[k]} onChange={liga(k)} />)}
        </div>
        <div className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-2">
          <div className="space-y-2">
            <p className="m-0 text-body-sm font-semibold text-foreground" id="tm-estado">{t("Estado", "Estado")}</p>
            <SegmentedControl
              aria-labelledby="tm-estado"
              value={estado}
              onValueChange={setEstado}
              fullWidth
              options={[{ value: "dados", label: t("Dados", "Dados") }, { value: "carregando", label: t("Carregando", "Carregando") }, { value: "vazio", label: t("Vazio", "Vazio") }]}
            />
          </div>
          <div className="space-y-2">
            <p className="m-0 text-body-sm font-semibold text-foreground" id="tm-largura">{t("Largura da tabela", "Largura da tabela")}</p>
            <SegmentedControl
              aria-labelledby="tm-largura"
              value={largura}
              onValueChange={setLargura}
              fullWidth
              options={[{ value: "390", label: t("Celular", "Celular") }, { value: "768", label: "Tablet" }, { value: "toda", label: t("Toda", "Toda") }]}
            />
          </div>
        </div>
      </ShowcaseCard>

      <div className="mx-auto w-full transition-[max-width] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none" style={{ maxWidth: largura === "toda" ? "100%" : Number(largura) }} data-demo-tabela>
        <TabelaMestre<RegistroDeExemplo>
          key={`${r.somenteLeitura}-${r.paginacao}`}
          linhas={linhas}
          colunas={colunasDeExemplo(t)}
          chave={(x) => x.id}
          rotuloDaLinha={(x) => x.nome}
          item={{ singular: t("registro", "registro"), plural: t("registros", "registros") }}
          titulo={r.titulo ? t("Registros", "Registros") : undefined}
          descricao={r.titulo ? t("Dados fictícios para a demonstração. Toda ação aqui é simulada.", "Dados fictícios para a demonstração. Toda ação aqui é simulada.") : undefined}
          acaoDoCabecalho={r.titulo && !r.somenteLeitura ? <Button size="sm"><Plus aria-hidden /> {t("Novo registro", "Novo registro")}</Button> : undefined}
          legenda={t("Registros (dados fictícios)", "Registros (dados fictícios)")}
          abas={r.abas ? abasDeExemplo(t) : undefined}
          buscarEm={r.busca ? (x) => `${x.nome} ${x.email} ${x.cidade}` : undefined}
          textoDaBusca={t("Nome, e-mail ou cidade", "Nome, e-mail ou cidade")}
          filtros={r.filtros ? filtrosDeExemplo(t) : undefined}
          escolherColunas={r.colunas}
          selecionavel={r.selecao}
          acoesEmLote={[
            { rotulo: t("Enviar e-mail", "Enviar e-mail"), icone: <Mail aria-hidden />, onAcionar: () => undefined },
            { rotulo: t("Arquivar", "Arquivar"), icone: <Archive aria-hidden />, onAcionar: arquivar },
          ]}
          edicao={r.editarExcluir ? {
            descricao: t("As mudanças aparecem na tabela assim que você salva.", "As mudanças aparecem na tabela assim que você salva."),
            formulario: ({ rascunho, mudar, erros }) => <FormularioDeEdicao rascunho={rascunho} mudar={mudar} erros={erros} t={t} />,
            validar: (x) => {
              const e: Record<string, string> = {};
              if (!x.nome.trim()) e.nome = t("Escreva o nome.", "Escreva o nome.");
              if (!/^\S+@\S+\.\S+$/.test(x.email)) e.email = t("Escreva um e-mail como nome@exemplo.com.", "Escreva um e-mail como nome@exemplo.com.");
              return e;
            },
            onSalvar: salvar,
          } : undefined}
          exclusao={r.editarExcluir ? { onExcluir: excluir, onDesfazer: desfazer } : undefined}
          expandir={r.acordeao ? (x) => <Detalhes r={x} t={t} /> : undefined}
          somenteLeitura={r.somenteLeitura}
          rodape={r.somenteLeitura
            ? <><Button variant="outline"><Printer aria-hidden /> {t("Imprimir", "Imprimir")}</Button><Button><Download aria-hidden /> {t("Baixar planilha", "Baixar planilha")}</Button></>
            : !r.paginacao ? <LinkVerTudo onClick={() => undefined}>{t("Ver todos os registros", "Ver todos os registros")}</LinkVerTudo> : undefined}
          paginar={r.paginacao}
          porPagina={r.paginacao ? 10 : 5}
          opcoesPorPagina={r.porPagina ? [10, 25, 50] : []}
          carregando={estado === "carregando"}
          vazio={{ acao: !r.somenteLeitura ? <Button variant="outline"><Plus aria-hidden /> {t("Novo registro", "Novo registro")}</Button> : undefined }}
          densidade={r.compacta ? "compacta" : "confortavel"}
          textos={textosDaDemo(t)}
        />
      </div>
    </div>
  );
}

/** Os modelos que partem da tabela mestre: a mesma peça, com partes ligadas ou desligadas. */
function Derivadas() {
  const { t } = useI18n();
  const dados = React.useMemo(() => registrosDeExemplo(), []);
  const cols = colunasDeExemplo(t);
  const so = (...ids: string[]) => cols.filter((c) => ids.includes(c.id));
  const comuns = { chave: (x: RegistroDeExemplo) => x.id, rotuloDaLinha: (x: RegistroDeExemplo) => x.nome, item: { singular: t("registro", "registro"), plural: t("registros", "registros") }, textos: textosDaDemo(t), nivel: 4 as const };
  const lista = useRegistros();
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <SubTitle>{t("1. Lista administrativa: abas, busca, filtros, ações em lote, editar e excluir", "1. Lista administrativa: abas, busca, filtros, ações em lote, editar e excluir")}</SubTitle>
        <TabelaMestre<RegistroDeExemplo>
          {...comuns}
          linhas={lista.registros}
          colunas={so("nome", "cidade", "situacao", "valor", "cadastro")}
          titulo={t("Pessoas", "Pessoas")}
          acaoDoCabecalho={<Button size="sm"><Plus aria-hidden /> {t("Novo", "Novo")}</Button>}
          abas={abasDeExemplo(t)}
          buscarEm={(x) => `${x.nome} ${x.cidade}`}
          textoDaBusca={t("Nome ou cidade", "Nome ou cidade")}
          filtros={filtrosDeExemplo(t).slice(0, 1)}
          selecionavel
          acoesEmLote={[{ rotulo: t("Arquivar", "Arquivar"), icone: <Archive aria-hidden />, onAcionar: lista.arquivar }]}
          exclusao={{ onExcluir: lista.excluir, onDesfazer: lista.desfazer }}
          porPagina={5}
          opcoesPorPagina={[5, 10, 25]}
        />
      </div>
      <div className="space-y-10">
        <div className="min-w-0 space-y-3">
          <SubTitle>{t("2. Relatório somente leitura, com botões no rodapé", "2. Relatório somente leitura, com botões no rodapé")}</SubTitle>
          <TabelaMestre<RegistroDeExemplo>
            {...comuns}
            linhas={dados.slice(0, 6)}
            colunas={so("nome", "categoria", "valor")}
            titulo={t("Resumo do mês", "Resumo do mês")}
            descricao={t("Maiores valores primeiro.", "Maiores valores primeiro.")}
            ordemInicial={{ coluna: "valor", direcao: "desc" }}
            somenteLeitura
            paginar={false}
            porPagina={6}
            rodape={<><Button variant="outline"><Printer aria-hidden /> {t("Imprimir", "Imprimir")}</Button><Button><Download aria-hidden /> {t("Baixar", "Baixar")}</Button></>}
          />
        </div>
        <div className="min-w-0 space-y-3">
          <SubTitle>{t("3. Lista simples: busca e páginas", "3. Lista simples: busca e páginas")}</SubTitle>
          <TabelaMestre<RegistroDeExemplo>
            {...comuns}
            linhas={dados}
            colunas={so("nome", "cidade")}
            titulo={t("Contatos", "Contatos")}
            buscarEm={(x) => `${x.nome} ${x.cidade}`}
            textoDaBusca={t("Nome ou cidade", "Nome ou cidade")}
            porPagina={5}
            opcoesPorPagina={[]}
          />
        </div>
        <div className="min-w-0 space-y-3">
          <SubTitle>{t("4. Prévia no painel: primeiras linhas e Ver todos", "4. Prévia no painel: primeiras linhas e Ver todos")}</SubTitle>
          <TabelaMestre<RegistroDeExemplo>
            {...comuns}
            linhas={dados}
            colunas={so("nome", "situacao")}
            titulo={t("Últimos registros", "Últimos registros")}
            paginar={false}
            porPagina={4}
            somenteLeitura
            rodape={<LinkVerTudo onClick={() => undefined}>{t("Ver todos", "Ver todos")}</LinkVerTudo>}
          />
        </div>
        <div className="min-w-0 space-y-3">
          <SubTitle>{t("5. Lista com linhas que abrem", "5. Lista com linhas que abrem")}</SubTitle>
          <TabelaMestre<RegistroDeExemplo>
            {...comuns}
            linhas={dados.slice(0, 12)}
            colunas={so("nome", "situacao")}
            titulo={t("Solicitações", "Solicitações")}
            expandir={(x) => <Detalhes r={x} t={t} />}
            somenteLeitura
            porPagina={4}
            opcoesPorPagina={[]}
            densidade="compacta"
          />
        </div>
      </div>
    </div>
  );
}

export function SecaoTabelaMestre() {
  const { t } = useI18n();
  return (
    <SectionBlock
      id="tabela-mestre"
      titulo={t("Tabela mestre", "Tabela mestre")}
      quando={t("A tabela de onde partem todas as outras. Um card com título, abas (a busca e os filtros ficam dentro da aba), o total antes e depois dos filtros, seleção com ações em lote, editar e excluir pela linha, linhas que abrem, modo somente leitura com botões no rodapé, por página e paginação. As colunas nunca se sobrepõem e dividem o espaço: nenhuma coluna fica com espaço sobrando enquanto outra aperta o texto. Ligue e desligue cada parte abaixo.", "A tabela de onde partem todas as outras. Um card com título, abas (a busca e os filtros ficam dentro da aba), o total antes e depois dos filtros, seleção com ações em lote, editar e excluir pela linha, linhas que abrem, modo somente leitura com botões no rodapé, por página e paginação. As colunas nunca se sobrepõem e dividem o espaço: nenhuma coluna fica com espaço sobrando enquanto outra aperta o texto. Ligue e desligue cada parte abaixo.")}
      arquivo="ui/tabela-mestre.tsx · ui/tabela-adaptavel.tsx"
      nomes={["TabelaMestre", "TabelaAdaptavel", "BarraDeAcoesEmLote"]}
      api={`<TabelaMestre
  linhas={registros} chave={r => r.id} rotuloDaLinha={r => r.nome}
  item={{ singular: "registro", plural: "registros" }}
  titulo="Registros" acaoDoCabecalho={<Button size="sm">Novo registro</Button>}
  colunas={[
    { id: "nome", titulo: "Nome", celula: r => r.nome, principal: true, ordenavel: true },
    { id: "email", titulo: "E-mail", celula: r => r.email, truncar: true, prioridade: 4, largura: 170, larguraMaxima: 260 },
    { id: "situacao", titulo: "Situação", celula: r => <ChipDeEstado …/>, prioridade: 1, largura: 136 },
  ]}
  abas={[{ valor: "todos", rotulo: "Todos" }, { valor: "ativo", rotulo: "Ativos", filtro: r => r.ativo }]}
  buscarEm={r => r.nome + " " + r.email}
  filtros={[{ id: "cidade", rotulo: "Cidade", opcoes, valorDe: r => r.cidade }]}
  escolherColunas selecionavel
  acoesEmLote={[{ rotulo: "Arquivar", icone: <Archive />, onAcionar: arquivar }]}
  edicao={{ formulario: ({ rascunho, mudar, erros }) => …, validar, onSalvar }}
  exclusao={{ onExcluir: excluir, onDesfazer: desfazer }}
  expandir={r => <Detalhes registro={r} />}
  porPagina={10} opcoesPorPagina={[10, 25, 50]}
/>`}
      faca={[
        t("Ponha a busca e os filtros dentro da aba a que pertencem", "Ponha a busca e os filtros dentro da aba a que pertencem"),
        t("Mostre sempre o total e, com filtros, o total depois deles", "Mostre sempre o total e, com filtros, o total depois deles"),
        t("Dê a cada coluna uma largura mínima e uma máxima; corte o texto longo de uma linha", "Dê a cada coluna uma largura mínima e uma máxima; corte o texto longo de uma linha"),
        t("Pergunte antes de excluir e ofereça Desfazer logo depois", "Pergunte antes de excluir e ofereça Desfazer logo depois"),
      ]}
      naoFaca={[
        t("Não ponha a busca ou os filtros acima das abas, fora da aba", "Não ponha a busca ou os filtros acima das abas, fora da aba"),
        t("Não deixe uma coluna ficar com todo o espaço enquanto outras quebram palavra por palavra", "Não deixe uma coluna ficar com todo o espaço enquanto outras quebram palavra por palavra"),
        t("Não role o card para o lado nem deixe uma célula passar para a coluna vizinha", "Não role o card para o lado nem deixe uma célula passar para a coluna vizinha"),
        t("Não use mais de um botão cheio na mesma área", "Não use mais de um botão cheio na mesma área"),
      ]}
    >
      <DemoInterativa />
      <div className="space-y-4">
        <SubTitle>{t("Da tabela mestre partem todas as outras", "Da tabela mestre partem todas as outras")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">
          {t("O mesmo componente, com partes ligadas ou desligadas. Cada modelo abaixo é a tabela mestre com um conjunto diferente de partes; nenhuma tabela é desenhada à mão.", "O mesmo componente, com partes ligadas ou desligadas. Cada modelo abaixo é a tabela mestre com um conjunto diferente de partes; nenhuma tabela é desenhada à mão.")}
        </p>
        <Derivadas />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Callout title={t("Colunas", "Colunas")}>
          {t("Cada coluna começa na largura mínima e recebe uma parte do espaço que sobra (pelo peso) até a largura máxima; o que ainda sobrar vai para a coluna principal. Quando as colunas não cabem, as menos importantes saem primeiro e um aviso diz quais; abaixo de 480 px de largura da tabela, cada linha vira um bloco com rótulo e valor. O texto cortado aparece inteiro numa dica.", "Cada coluna começa na largura mínima e recebe uma parte do espaço que sobra (pelo peso) até a largura máxima; o que ainda sobrar vai para a coluna principal. Quando as colunas não cabem, as menos importantes saem primeiro e um aviso diz quais; abaixo de 480 px de largura da tabela, cada linha vira um bloco com rótulo e valor. O texto cortado aparece inteiro numa dica.")}
        </Callout>
        <Callout title={t("Acessibilidade", "Acessibilidade")}>
          {t("Tabela de verdade, com legenda e títulos de coluna; os títulos que ordenam dizem a ordem (aria-sort). Os totais são anunciados quando mudam. Cada caixa, seta e menu tem o nome da linha. Excluir confirma numa janela que prende o foco; depois, o foco volta para o total. Editar abre um painel lateral que prende o foco e fecha com Esc. Alvos de toque de 44 px; com menos movimento, as animações de abrir e deslizar ficam desligadas.", "Tabela de verdade, com legenda e títulos de coluna; os títulos que ordenam dizem a ordem (aria-sort). Os totais são anunciados quando mudam. Cada caixa, seta e menu tem o nome da linha. Excluir confirma numa janela que prende o foco; depois, o foco volta para o total. Editar abre um painel lateral que prende o foco e fecha com Esc. Alvos de toque de 44 px; com menos movimento, as animações de abrir e deslizar ficam desligadas.")}
        </Callout>
      </div>
      <p className="m-0 flex items-center gap-2 text-body-sm text-muted-foreground"><Tag aria-hidden className="size-4 shrink-0" />{t("Estados: carregando (esqueleto), sem registros, sem resultado (com Limpar filtros), linha selecionada, linha aberta.", "Estados: carregando (esqueleto), sem registros, sem resultado (com Limpar filtros), linha selecionada, linha aberta.")}</p>
    </SectionBlock>
  );
}
