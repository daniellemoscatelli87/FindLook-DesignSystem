import React from "react";
import { Trash2 as Trash, CircleCheck, CircleAlert, CircleX, Info, RefreshCw, CirclePause, Archive, Download, Mail, Printer, Plus, Tag, Check, Minus, MapPin, Phone, CalendarDays, MessageCircle, Wallet } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard } from "./SectionBlock";
import { SubTitle, DoDont, Callout, DataTable } from "./Guidance";
import { CodeBlock } from "./SectionBlock";
import { TabelaMestre, CelulaCopiavel, type ColunaDaTabelaMestre, type TextosDaTabelaMestre } from "../../ui/tabela-mestre";
import { DetalhesDaLinha } from "../../ui/tabela-adaptavel";
import { BalaoDeAcoesEmLote } from "../../ui/balao-de-acoes-em-lote";
import { Progress } from "../../ui/progress";
import { ChipDeEstado } from "../../ui/chip-de-estado";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Alert, AlertTitle, AlertDescription } from "../../ui/alert";
import { Nota } from "../../ui/nota";
import { Switch } from "../../ui/switch";
import { Label } from "../../ui/label";
import { SegmentedControl } from "../../ui/segmented-control";
import { Campo } from "../../ui/campo";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { LinkVerTudo, Variacao } from "../../ui/painel-dados";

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
  telefone: string;
  atualizado: string;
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
      observacao: i % 3 === 0 ? "Pediu retorno por e-mail na próxima semana, depois das 14h, para combinar os próximos passos." : "Sem observações.",
      telefone: `(00) 9${String(1000 + i * 37).padStart(4, "0")}-${String(2000 + i * 53).slice(-4)}`,
      atualizado: `${String(((i * 5) % 27) + 1).padStart(2, "0")}/11/2026 às ${String(8 + (i % 10)).padStart(2, "0")}h${String((i * 7) % 60).padStart(2, "0")}`,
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
    { id: "nome", titulo: t("Nome", "Nome"), principal: true, celula: (r) => r.nome, largura: 150, ordenavel: true, valorParaOrdenar: (r) => r.nome },
    { id: "email", titulo: t("E-mail", "E-mail"), celula: (r) => <span className="font-normal text-muted-foreground"><CelulaCopiavel valor={r.email} rotulo={t("Copiar e-mail", "Copiar e-mail")} copiado={t("E-mail copiado", "E-mail copiado")} /></span>, valorParaOrdenar: (r) => r.email, truncar: false, prioridade: 3, largura: 180, larguraMaxima: 280 },
    { id: "cidade", titulo: t("Cidade", "Cidade"), celula: (r) => r.cidade, truncar: true, prioridade: 5, largura: 128, larguraMaxima: 180, ordenavel: true, valorParaOrdenar: (r) => r.cidade },
    { id: "categoria", titulo: t("Categoria", "Categoria"), celula: (r) => <span className="ds-etiqueta-tema">{r.categoria}</span>, prioridade: 6, largura: 140, larguraMaxima: 170 },
    { id: "situacao", titulo: t("Situação", "Situação"), celula: (r) => <ChipDaSituacao s={r.situacao} t={t} />, prioridade: 1, largura: 150, larguraMaxima: 170 },
    { id: "valor", titulo: t("Valor", "Valor"), celula: (r) => <span className="tabular-nums">{moeda(r.valor)}</span>, alinhar: "fim", prioridade: 2, largura: 120, larguraMaxima: 140, ordenavel: true, valorParaOrdenar: (r) => r.valor },
    { id: "cadastro", titulo: t("Cadastro", "Cadastro"), celula: (r) => <span className="tabular-nums text-muted-foreground">{data(r.cadastro)}</span>, prioridade: 4, largura: 120, larguraMaxima: 130, ordenavel: true, valorParaOrdenar: (r) => r.cadastro },
  ];
}

/** As ordens do botão Ordenar do celular, com rótulos claros. */
function ordensDeExemplo(t: T) {
  return [
    { id: "nome-asc", rotulo: t("Nome (A a Z)", "Nome (A a Z)"), ordem: { coluna: "nome", direcao: "asc" as const } },
    { id: "nome-desc", rotulo: t("Nome (Z a A)", "Nome (Z a A)"), ordem: { coluna: "nome", direcao: "desc" as const } },
    { id: "valor-desc", rotulo: t("Valor (maior primeiro)", "Valor (maior primeiro)"), ordem: { coluna: "valor", direcao: "desc" as const } },
    { id: "valor-asc", rotulo: t("Valor (menor primeiro)", "Valor (menor primeiro)"), ordem: { coluna: "valor", direcao: "asc" as const } },
    { id: "cadastro-desc", rotulo: t("Cadastro (mais recente)", "Cadastro (mais recente)"), ordem: { coluna: "cadastro", direcao: "desc" as const } },
    { id: "cadastro-asc", rotulo: t("Cadastro (mais antigo)", "Cadastro (mais antigo)"), ordem: { coluna: "cadastro", direcao: "asc" as const } },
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
    acoesEmLote: t("Ações para os selecionados", "Ações para os selecionados"),
    linhasDe: t("Linhas de", "Linhas de"),
    ordenar: t("Ordenar", "Ordenar"),
    ordenarPor: t("Ordenar por", "Ordenar por"),
    carregandoMais: t("carregando mais…", "carregando mais…"),
    crescente: t("crescente", "crescente"),
    decrescente: t("decrescente", "decrescente"),
  };
}

/** Ícone de cada informação nos detalhes (o mesmo ícone sempre para a mesma informação). */
const ICONES: Record<string, React.ReactNode> = { cidade: <MapPin />, categoria: <Tag />, cadastro: <CalendarDays />, email: <Mail />, valor: <Wallet />, situacao: <CircleCheck /> };

/** Detalhes da linha aberta: só o que não está na linha (as colunas que ficaram de fora e informações a mais). */
function Detalhes({ r, t, ocultas }: { r: RegistroDeExemplo; t: T; ocultas: ColunaDaTabelaMestre<RegistroDeExemplo>[] }) {
  return (
    <DetalhesDaLinha
      variante="blocos"
      itens={[
        ...ocultas.map((c) => ({ rotulo: c.titulo, valor: c.celula(r), icone: ICONES[c.id] })),
        { rotulo: t("Telefone", "Telefone"), valor: <span className="tabular-nums">{r.telefone}</span>, icone: <Phone /> },
        { rotulo: t("Atualizado em", "Atualizado em"), valor: <span className="tabular-nums">{r.atualizado}</span>, icone: <CalendarDays /> },
        { rotulo: t("Observação", "Observação"), valor: r.observacao, icone: <MessageCircle /> },
      ]}
    />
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
  const mudarSituacao = (alvo: RegistroDeExemplo[], s: Situacao) => setRegistros((rs) => rs.map((r) => (alvo.some((a) => a.id === r.id) ? { ...r, situacao: s } : r)));
  return { registros, excluir, desfazer, salvar, arquivar, mudarSituacao };
}

type Recursos = {
  titulo: boolean; abas: boolean; busca: boolean; filtros: boolean; colunas: boolean; selecao: boolean;
  editarExcluir: boolean; somenteLeitura: boolean; porPagina: boolean; paginacao: boolean; compacta: boolean; filtrosPainel: boolean;
};

function Interruptor({ id, rotulo, ligado, onChange }: { id: string; rotulo: string; ligado: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-3">
      <Label htmlFor={id} className="font-normal text-foreground">{rotulo}</Label>
      <Switch id={id} checked={ligado} onCheckedChange={onChange} />
    </div>
  );
}

/** Uma escolha da demonstração: o título em cima e o Controle segmentado na largura toda. */
function Escolha({ id, titulo, valor, onChange, opcoes }: { id: string; titulo: string; valor: string; onChange: (v: string) => void; opcoes: { value: string; label: string }[] }) {
  return (
    <div className="space-y-2">
      <p className="m-0 text-body-sm font-semibold text-foreground" id={id}>{titulo}</p>
      <SegmentedControl aria-labelledby={id} value={valor} onValueChange={onChange} fullWidth options={opcoes} />
    </div>
  );
}

const abrirPagina = (t: T) => (x: RegistroDeExemplo) => toast(t(`Aqui abriria a página de "${x.nome}".`, `Aqui abriria a página de "${x.nome}".`));

function DemoInterativa() {
  const { t } = useI18n();
  const { registros, excluir, desfazer, salvar, arquivar, mudarSituacao } = useRegistros();
  const [r, setR] = React.useState<Recursos>({
    titulo: true, abas: true, busca: true, filtros: true, colunas: true, selecao: true,
    editarExcluir: true, somenteLeitura: false, porPagina: true, paginacao: true, compacta: false, filtrosPainel: false,
  });
  const [estado, setEstado] = React.useState("dados");
  const [largura, setLargura] = React.useState("toda");
  const [toque, setToque] = React.useState("expandir");
  const liga = (k: keyof Recursos) => (v: boolean) => setR((x) => ({ ...x, [k]: v }));
  const itens: [keyof Recursos, string][] = [
    ["titulo", t("Título e ação principal", "Título e ação principal")],
    ["abas", t("Abas (busca e filtros dentro)", "Abas (busca e filtros dentro)")],
    ["busca", t("Busca", "Busca")],
    ["filtros", t("Filtros", "Filtros")],
    ["filtrosPainel", t("Filtros no painel lateral", "Filtros no painel lateral")],
    ["colunas", t("Escolher colunas", "Escolher colunas")],
    ["selecao", t("Seleção e ações em lote", "Seleção e ações em lote")],
    ["editarExcluir", t("Editar e excluir na linha", "Editar e excluir na linha")],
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
          <Escolha id="tm-toque" titulo={t("Ao tocar na linha", "Ao tocar na linha")} valor={toque} onChange={setToque}
            opcoes={[{ value: "expandir", label: t("Abre os detalhes", "Abre os detalhes") }, { value: "abrir", label: t("Vai para a página", "Vai para a página") }]} />
          <Escolha id="tm-estado" titulo={t("Estado", "Estado")} valor={estado} onChange={setEstado}
            opcoes={[{ value: "dados", label: t("Dados", "Dados") }, { value: "carregando", label: t("Carregando", "Carregando") }, { value: "vazio", label: t("Vazio", "Vazio") }]} />
          <Escolha id="tm-largura" titulo={t("Largura da tabela", "Largura da tabela")} valor={largura} onChange={setLargura}
            opcoes={[{ value: "390", label: t("Celular", "Celular") }, { value: "768", label: "Tablet" }, { value: "toda", label: t("Toda", "Toda") }]} />
        </div>
      </ShowcaseCard>

      <div className="mx-auto w-full transition-[max-width] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none" style={{ maxWidth: largura === "toda" ? "100%" : Number(largura) }} data-demo-tabela>
        <TabelaMestre<RegistroDeExemplo>
          key={`${r.somenteLeitura}-${r.paginacao}-${toque}`}
          linhas={linhas}
          colunas={colunasDeExemplo(t)}
          ordemInicial={{ coluna: "nome", direcao: "asc" }}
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
          filtrosEm={r.filtrosPainel ? "painel" : "menu"}
          aviso={(aba) => (aba === "arquivado" ? <Nota borda tipo="observacao">{t("Registros arquivados ficam fora das outras abas. Para trazer um de volta, selecione e use Mudar situação.", "Registros arquivados ficam fora das outras abas. Para trazer um de volta, selecione e use Mudar situação.")}</Nota> : null)}
          escolherColunas={r.colunas}
          selecionavel={r.selecao}
          acoesEmLote={[
            { rotulo: t("Enviar e-mail", "Enviar e-mail"), icone: <Mail aria-hidden />, onAcionar: () => undefined },
            { rotulo: t("Arquivar", "Arquivar"), icone: <Archive aria-hidden />, onAcionar: arquivar },
            { rotulo: t("Mudar situação", "Mudar situação"), icone: <RefreshCw aria-hidden />, tituloDasOpcoes: t("Mover para", "Mover para"), opcoes: (["ativo", "pausado", "arquivado"] as Situacao[]).map((s) => ({ valor: s, rotulo: rotuloDaSituacao(s, t) })), onEscolher: (alvo, v) => mudarSituacao(alvo, v as Situacao) },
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
          expandir={toque === "expandir" ? (x, { ocultas }) => <Detalhes r={x} t={t} ocultas={ocultas} /> : undefined}
          abrirLinha={toque === "abrir" ? abrirPagina(t) : undefined}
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
          opcoesDeOrdem={ordensDeExemplo(t)}
        />
      </div>
    </div>
  );
}

/** O balão das ações em lote, sozinho: branco, sombra difusa, ações em links com divisórias. */
function BalaoSozinho() {
  const { t } = useI18n();
  return (
    <div className="rounded-xl border border-border bg-card px-4 pb-10 pt-6 sm:px-8" data-balao-sozinho>
      <BalaoDeAcoesEmLote
        selecionados={2}
        onLimpar={() => undefined}
        itemNoSingular={t("registro", "registro")}
        itemNoPlural={t("registros", "registros")}
        rotuloLimpar={t("Limpar seleção", "Limpar seleção")}
        rotuloDaRegiao={t("Exemplo: balão das ações em lote", "Exemplo: balão das ações em lote")}
        acoes={[
          { rotulo: t("Enviar e-mail", "Enviar e-mail"), icone: <Mail aria-hidden /> },
          { rotulo: t("Arquivar", "Arquivar"), icone: <Archive aria-hidden /> },
          { rotulo: t("Excluir", "Excluir"), icone: <Trash aria-hidden />, destrutiva: true },
        ]}
      />
    </div>
  );
}

/* ── Dados dos modelos ── */
type Resumo = { id: string; categoria: string; registros: number; valor: number; participacao: number; variacao: number };
function resumoPorCategoria(dados: RegistroDeExemplo[]): Resumo[] {
  const total = dados.reduce((a, r) => a + r.valor, 0);
  return CATEGORIAS.map((c, i) => {
    const doGrupo = dados.filter((r) => r.categoria === c);
    const valor = doGrupo.reduce((a, r) => a + r.valor, 0);
    return { id: c, categoria: c, registros: doGrupo.length, valor, participacao: total ? (valor / total) * 100 : 0, variacao: [12.4, -3.1, 6.8, 0.9, -8.2][i]! };
  });
}
type Recurso = { id: string; recurso: string; inclui: [boolean, boolean, boolean] };
function recursosDeExemplo(t: T): Recurso[] {
  return [
    [t("Perfil público", "Perfil público"), true, true, true],
    [t("Registros sem limite", "Registros sem limite"), true, true, true],
    [t("Importar planilha", "Importar planilha"), false, true, true],
    [t("Relatórios do mês", "Relatórios do mês"), false, true, true],
    [t("Acesso para a equipe", "Acesso para a equipe"), false, false, true],
  ].map(([recurso, a, b, c], i) => ({ id: `rc${i}`, recurso: recurso as string, inclui: [a, b, c] as [boolean, boolean, boolean] }));
}

function Inclui({ sim, t }: { sim: boolean; t: T }) {
  return sim
    ? <span className="inline-flex"><Check aria-hidden className="size-4 text-primary-text" strokeWidth={2.5} /><span className="sr-only">{t("Incluído", "Incluído")}</span></span>
    : <span className="inline-flex"><Minus aria-hidden className="size-4 text-muted-foreground" /><span className="sr-only">{t("Não incluído", "Não incluído")}</span></span>;
}

/** Os modelos que partem da tabela mestre: a mesma peça, com partes ligadas ou desligadas. */
function Derivadas() {
  const { t } = useI18n();
  const dados = React.useMemo(() => registrosDeExemplo(), []);
  const cols = colunasDeExemplo(t);
  const so = (...ids: string[]) => cols.filter((c) => ids.includes(c.id));
  const comuns = { chave: (x: RegistroDeExemplo) => x.id, rotuloDaLinha: (x: RegistroDeExemplo) => x.nome, item: { singular: t("registro", "registro"), plural: t("registros", "registros") }, textos: textosDaDemo(t), nivel: 4 as const };
  const lista = useRegistros();
  const resumo = resumoPorCategoria(dados);
  const [novos, setNovos] = React.useState(0);
  const comNovos = React.useMemo(() => [...dados.slice(0, 4), ...Array.from({ length: novos }, (_, i) => ({ ...dados[10 + i]!, id: `novo${i}`, nome: t(`Registro novo ${i + 1}`, `Registro novo ${i + 1}`) }))], [dados, novos, t]);
  const opcoes = [t("Essencial", "Essencial"), t("Profissional", "Profissional"), t("Equipe", "Equipe")];
  return (
    <div className="space-y-10">
      <div className="space-y-3" data-modelo="admin">
        <SubTitle>{t("1. Lista administrativa: abas, busca, filtros, ações em lote; tocar na linha leva à página do item", "1. Lista administrativa: abas, busca, filtros, ações em lote; tocar na linha leva à página do item")}</SubTitle>
        <TabelaMestre<RegistroDeExemplo>
          {...comuns}
          linhas={lista.registros}
          colunas={so("nome", "email", "cidade", "situacao", "cadastro")}
          titulo={t("Pessoas", "Pessoas")}
          acaoDoCabecalho={<Button size="sm"><Plus aria-hidden /> {t("Novo", "Novo")}</Button>}
          abas={abasDeExemplo(t)}
          buscarEm={(x) => `${x.nome} ${x.cidade}`}
          textoDaBusca={t("Nome ou cidade", "Nome ou cidade")}
          filtros={filtrosDeExemplo(t).slice(0, 1)}
          selecionavel
          acoesEmLote={[{ rotulo: t("Arquivar", "Arquivar"), icone: <Archive aria-hidden />, onAcionar: lista.arquivar }]}
          exclusao={{ onExcluir: lista.excluir, onDesfazer: lista.desfazer }}
          abrirLinha={abrirPagina(t)}
          porPagina={5}
          opcoesPorPagina={[5, 10, 25]}
        />
      </div>

      <div className="space-y-3" data-modelo="dados">
        <SubTitle>{t("2. Visualização de dados: números, barra de participação, tendência e linha de total", "2. Visualização de dados: números, barra de participação, tendência e linha de total")}</SubTitle>
        <TabelaMestre<Resumo>
          chave={(x) => x.id}
          rotuloDaLinha={(x) => x.categoria}
          item={{ singular: t("categoria", "categoria"), plural: t("categorias", "categorias") }}
          textos={textosDaDemo(t)}
          nivel={4}
          linhas={resumo}
          titulo={t("Valor por categoria", "Valor por categoria")}
          mostrarTotal={false}
          descricao={t("Dados fictícios. A tendência compara com o mês anterior.", "Dados fictícios. A tendência compara com o mês anterior.")}
          somenteLeitura
          paginar={false}
          porPagina={10}
          ordemInicial={{ coluna: "valor", direcao: "desc" }}
          colunas={[
            { id: "categoria", titulo: t("Categoria", "Categoria"), principal: true, celula: (x) => x.categoria, largura: 150, ordenavel: true },
            { id: "registros", titulo: t("Registros", "Registros"), celula: (x) => <span className="tabular-nums">{x.registros}</span>, valorParaOrdenar: (x) => x.registros, alinhar: "fim", prioridade: 3, largura: 110, larguraMaxima: 130, ordenavel: true },
            { id: "participacao", titulo: t("Participação", "Participação"), truncar: false, prioridade: 2, largura: 180, larguraMaxima: 260, valorParaOrdenar: (x) => x.participacao, ordenavel: true,
              celula: (x) => (
                <span className="flex items-center gap-3">
                  <Progress value={x.participacao} aria-label={t(`Participação de ${x.categoria}`, `Participação de ${x.categoria}`)} className="h-2 flex-1" />
                  <span className="w-12 shrink-0 text-right tabular-nums text-foreground">{x.participacao.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</span>
                </span>
              ) },
            { id: "valor", titulo: t("Valor", "Valor"), celula: (x) => <span className="tabular-nums">{moeda(x.valor)}</span>, valorParaOrdenar: (x) => x.valor, alinhar: "fim", prioridade: 1, largura: 130, larguraMaxima: 160, ordenavel: true },
            { id: "variacao", titulo: t("Tendência", "Tendência"), celula: (x) => <Variacao valor={x.variacao} />, valorParaOrdenar: (x) => x.variacao, truncar: false, alinhar: "fim", prioridade: 4, largura: 120, larguraMaxima: 140, ordenavel: true },
          ]}
          linhaDeTotal={{
            rotulo: t("Total", "Total"),
            celulas: {
              registros: resumo.reduce((a, x) => a + x.registros, 0),
              participacao: <span className="block text-right tabular-nums">100%</span>,
              valor: moeda(resumo.reduce((a, x) => a + x.valor, 0)),
            },
          }}
        />
      </div>

      <div className="space-y-3" data-modelo="comparacao">
        <SubTitle>{t("3. Comparação: coluna em destaque e botão na última linha", "3. Comparação: coluna em destaque e botão na última linha")}</SubTitle>
        <TabelaMestre<Recurso>
          chave={(x) => x.id}
          rotuloDaLinha={(x) => x.recurso}
          item={{ singular: t("recurso", "recurso"), plural: t("recursos", "recursos") }}
          textos={textosDaDemo(t)}
          nivel={4}
          linhas={recursosDeExemplo(t)}
          titulo={t("Compare as opções", "Compare as opções")}
          descricao={t("Opções fictícias para o exemplo.", "Opções fictícias para o exemplo.")}
          somenteLeitura
          mostrarTotal={false}
          paginar={false}
          porPagina={10}
          colunas={[
            { id: "recurso", titulo: t("Recurso", "Recurso"), principal: true, celula: (x) => <span className="font-normal">{x.recurso}</span>, largura: 200 },
            ...opcoes.map((o, i) => ({ id: `o${i}`, titulo: o, celula: (x: Recurso) => <Inclui sim={x.inclui[i]!} t={t} />, truncar: false, alinhar: "centro" as const, destaque: i === 1, prioridade: 1, largura: 120, larguraMaxima: 180 })),
          ]}
          linhaDeTotal={{
            rotulo: "",
            celulas: Object.fromEntries(opcoes.map((o, i) => [`o${i}`, <span key={o} className="flex justify-center"><Button size="sm" variant={i === 1 ? "default" : "outline"} aria-label={t(`Escolher ${o}`, `Escolher ${o}`)}>{t("Escolher", "Escolher")}</Button></span>])),
          }}
        />
      </div>

      <div className="space-y-3" data-modelo="mais">
        <SubTitle>{t("4. Botão na última linha: Mostrar mais", "4. Botão na última linha: Mostrar mais")}</SubTitle>
        <TabelaMestre<RegistroDeExemplo>
          {...comuns}
          linhas={dados}
          colunas={so("nome", "cidade", "situacao")}
          titulo={t("Atividade", "Atividade")}
          paginar="mais"
          porPagina={5}
          somenteLeitura
        />
      </div>

      <div className="space-y-3" data-modelo="adicionar">
        <SubTitle>{t("5. Botão na última linha: Adicionar", "5. Botão na última linha: Adicionar")}</SubTitle>
        <TabelaMestre<RegistroDeExemplo>
          {...comuns}
          linhas={comNovos}
          colunas={so("nome", "email", "situacao")}
          titulo={t("Equipe", "Equipe")}
          paginar={false}
          porPagina={20}
          exclusao={{ onExcluir: () => undefined }}
          ultimaLinha={<Button type="button" variant="ghost" size="sm" onClick={() => setNovos((n) => n + 1)}><Plus aria-hidden /> {t("Adicionar registro", "Adicionar registro")}</Button>}
        />
      </div>

      <div className="space-y-3" data-modelo="relatorio">
        <SubTitle>{t("6. Relatório somente leitura, com botões no rodapé", "6. Relatório somente leitura, com botões no rodapé")}</SubTitle>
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

      <div className="space-y-3" data-modelo="previa">
        <SubTitle>{t("7. Prévia no painel: primeiras linhas e Ver todos", "7. Prévia no painel: primeiras linhas e Ver todos")}</SubTitle>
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

      <div className="space-y-3" data-modelo="acordeao">
        <SubTitle>{t("8. Linhas que abrem (tocar na linha abre os detalhes)", "8. Linhas que abrem (tocar na linha abre os detalhes)")}</SubTitle>
        <TabelaMestre<RegistroDeExemplo>
          {...comuns}
          linhas={dados.slice(0, 12)}
          colunas={so("nome", "situacao")}
          titulo={t("Solicitações", "Solicitações")}
          expandir={(x, { ocultas }) => <Detalhes r={x} t={t} ocultas={ocultas} />}
          somenteLeitura
          porPagina={4}
          opcoesPorPagina={[]}
          densidade="compacta"
        />
      </div>

      <div className="space-y-3" data-modelo="simples">
        <SubTitle>{t("9. Lista simples: busca e páginas", "9. Lista simples: busca e páginas")}</SubTitle>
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
    </div>
  );
}

/* ── Listas longas: os dois modelos do balão das ações (e o carregamento infinito) ── */
function ListasLongas() {
  const { t } = useI18n();
  const dados = React.useMemo(() => registrosDeExemplo(), []);
  const cols = colunasDeExemplo(t);
  const so = (...ids: string[]) => cols.filter((c) => ids.includes(c.id));
  const comuns = { chave: (x: RegistroDeExemplo) => x.id, rotuloDaLinha: (x: RegistroDeExemplo) => x.nome, item: { singular: t("registro", "registro"), plural: t("registros", "registros") }, textos: textosDaDemo(t), nivel: 4 as const };
  return (
    <div className="space-y-12" data-listas-longas>
      <div className="space-y-4" data-modelo="lista-longa-a">
        <SubTitle>{t("A. A página rola e o balão acompanha", "A. A página rola e o balão acompanha")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">{t("Selecione algumas linhas e role a página: o balão fica no alto da tela enquanto a tabela está à vista.", "Selecione algumas linhas e role a página: o balão fica no alto da tela enquanto a tabela está à vista.")}</p>
        <TabelaMestre<RegistroDeExemplo> {...comuns} linhas={dados} colunas={so("nome", "email", "situacao", "valor")} titulo={t("Lista longa", "Lista longa")} selecionavel
          acoesEmLote={[{ rotulo: t("Enviar e-mail", "Enviar e-mail"), icone: <Mail aria-hidden />, onAcionar: () => undefined }, { rotulo: t("Arquivar", "Arquivar"), icone: <Archive aria-hidden />, onAcionar: () => undefined }]}
          exclusao={{ onExcluir: () => undefined }} porPagina={25} opcoesPorPagina={[]} balaoDasAcoes="acompanha" distanciaDoTopo={136} />
      </div>

      <div className="space-y-4" data-modelo="lista-longa-b">
        <SubTitle>{t("B. A tabela rola sozinha, com os títulos das colunas fixos", "B. A tabela rola sozinha, com os títulos das colunas fixos")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">{t("As linhas rolam dentro da tabela (altura limitada); o balão e os títulos das colunas ficam parados acima delas.", "As linhas rolam dentro da tabela (altura limitada); o balão e os títulos das colunas ficam parados acima delas.")}</p>
        <TabelaMestre<RegistroDeExemplo> {...comuns} linhas={dados} colunas={so("nome", "email", "situacao", "valor")} titulo={t("Tabela com rolagem própria", "Tabela com rolagem própria")} selecionavel
          acoesEmLote={[{ rotulo: t("Enviar e-mail", "Enviar e-mail"), icone: <Mail aria-hidden />, onAcionar: () => undefined }, { rotulo: t("Arquivar", "Arquivar"), icone: <Archive aria-hidden />, onAcionar: () => undefined }]}
          exclusao={{ onExcluir: () => undefined }} paginar={false} porPagina={48} alturaMaxima={420} />
      </div>
      <div className="space-y-4" data-modelo="lista-longa-c">
        <SubTitle>{t("C. Carregamento infinito (o modelo B com linhas que continuam chegando)", "C. Carregamento infinito (o modelo B com linhas que continuam chegando)")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">{t("Quando a última linha aparece, as próximas entram sozinhas; os títulos das colunas ficam fixos no alto da tabela.", "Quando a última linha aparece, as próximas entram sozinhas; os títulos das colunas ficam fixos no alto da tabela.")}</p>
        <TabelaMestre<RegistroDeExemplo> {...comuns} linhas={dados} colunas={so("nome", "email", "situacao", "valor")} titulo={t("Carregamento infinito", "Carregamento infinito")} selecionavel
          acoesEmLote={[{ rotulo: t("Arquivar", "Arquivar"), icone: <Archive aria-hidden />, onAcionar: () => undefined }]}
          paginar="infinito" porPagina={10} alturaMaxima={420} />
      </div>
    </div>
  );
}

/* ── Ligar e desligar cada parte (todas as tabelas usam a mestre: só deixam de ter certas partes) ── */
function LigarEDesligar() {
  const { t } = useI18n();
  const linha = (parte: string, liga: string, desliga: string) => [parte, <code key="l" className="text-body-sm">{liga}</code>, <code key="d" className="text-body-sm">{desliga}</code>];
  return (
    <div className="space-y-6" data-ligar-desligar>
      <Nota borda tipo="observacao" rotulo={t("Partes opcionais", "Partes opcionais")}>{t("Toda parte da tabela mestre é opcional. Uma tabela pode ou não ter título, abas, busca, filtros, caixas de seleção, linhas que abrem, ações na linha, páginas ou botões no rodapé: ela liga só o que precisa, e o resto segue o mesmo desenho.", "Toda parte da tabela mestre é opcional. Uma tabela pode ou não ter título, abas, busca, filtros, caixas de seleção, linhas que abrem, ações na linha, páginas ou botões no rodapé: ela liga só o que precisa, e o resto segue o mesmo desenho.")}</Nota>
      <DataTable
        head={[t("Parte", "Parte"), t("Para ligar", "Para ligar"), t("Para desligar", "Para desligar")]}
        rows={[
          linha(t("Título e descrição", "Título e descrição"), 'titulo="…" descricao="…"', t("não passar", "não passar")),
          linha(t("Botão no canto superior direito", "Botão no canto superior direito"), "acaoDoCabecalho={<Button …/>}", t("não passar", "não passar")),
          linha(t("Abas", "Abas"), "abas={[…]}", t("não passar", "não passar")),
          linha(t("Busca", "Busca"), "buscarEm={…}", t("não passar", "não passar")),
          linha(t("Filtros", "Filtros"), "filtros={[…]}", t("não passar", "não passar")),
          linha(t("Menu Colunas", "Menu Colunas"), "escolherColunas", t("não passar (desligado por padrão)", "não passar (desligado por padrão)")),
          linha(t("Total de registros", "Total de registros"), t("ligado por padrão", "ligado por padrão"), "mostrarTotal={false}"),
          linha(t("Caixas de seleção e ações em lote", "Caixas de seleção e ações em lote"), "selecionavel acoesEmLote={[…]}", t("não passar", "não passar")),
          linha(t("Editar e excluir na linha", "Editar e excluir na linha"), "edicao={…} exclusao={…}", t("não passar, ou somenteLeitura", "não passar, ou somenteLeitura")),
          linha(t("Linha que abre / leva a uma página", "Linha que abre / leva a uma página"), "expandir={…} | abrirLinha={…}", t("não passar", "não passar")),
          linha(t("Páginas e por página", "Páginas e por página"), t("ligado por padrão", "ligado por padrão"), 'paginar={false} | paginar="mais" | paginar="infinito" | opcoesPorPagina={[]}'),
          linha(t("Linhas rolando dentro da tabela", "Linhas rolando dentro da tabela"), "alturaMaxima={420}", t("não passar", "não passar")),
          linha(t("Balão acompanhando a rolagem da página", "Balão acompanhando a rolagem da página"), 'balaoDasAcoes="acompanha"', t("não passar", "não passar")),
          linha(t("Linha de total / botão na última linha", "Linha de total / botão na última linha"), "linhaDeTotal={…} ultimaLinha={…}", t("não passar", "não passar")),
          linha(t("Botões no rodapé", "Botões no rodapé"), "rodape={…}", t("não passar", "não passar")),
          linha(t("Ordenar no celular", "Ordenar no celular"), t("colunas com ordenavel (ou opcoesDeOrdem)", "colunas com ordenavel (ou opcoesDeOrdem)"), t("nenhuma coluna com ordenavel", "nenhuma coluna com ordenavel")),
          linha(t("Filtros no painel lateral", "Filtros no painel lateral"), 'filtrosEm="painel"', t("não passar (menu)", "não passar (menu)")),
          linha(t("Aviso dentro da tabela", "Aviso dentro da tabela"), "aviso={…} | aviso={(aba) => …}", t("não passar", "não passar")),
          linha(t("Ação em lote com opções", "Ação em lote com opções"), "acoesEmLote={[{ opcoes, onEscolher }]}", t("onAcionar (um toque)", "onAcionar (um toque)")),
          linha(t("Linha atual", "Linha atual"), "linhaAtual={chave}", t("não passar", "não passar")),
          linha(t("Informações à vista no celular", "Informações à vista no celular"), t("1 por padrão (só a principal)", "1 por padrão (só a principal)"), "camposNoCelular={2}"),
        ]}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="min-w-0 space-y-2">
          <p className="m-0 text-body-sm font-semibold text-foreground">{t("Só leitura, sem caixa e sem botão", "Só leitura, sem caixa e sem botão")}</p>
          <CodeBlock>{`<TabelaMestre titulo="Resumo" linhas={…} colunas={…}
  somenteLeitura paginar={false} />`}</CodeBlock>
        </div>
        <div className="min-w-0 space-y-2">
          <p className="m-0 text-body-sm font-semibold text-foreground">{t("Com paginação", "Com paginação")}</p>
          <CodeBlock>{`<TabelaMestre titulo="Contatos" linhas={…} colunas={…}
  buscarEm={…} porPagina={10} opcoesPorPagina={[10, 25, 50]} />`}</CodeBlock>
        </div>
        <div className="min-w-0 space-y-2">
          <p className="m-0 text-body-sm font-semibold text-foreground">{t("Com rolagem própria", "Com rolagem própria")}</p>
          <CodeBlock>{`<TabelaMestre titulo="Registros" linhas={…} colunas={…}
  selecionavel acoesEmLote={[…]}
  alturaMaxima={420} paginar="infinito" porPagina={20} />`}</CodeBlock>
        </div>
      </div>
      <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">{t("Toda tabela usa a tabela mestre e só deixa de ter o que não precisa. Quando uma tabela precisar de uma parte que a mestre não tem, a parte é criada primeiro na tabela mestre.", "Toda tabela usa a tabela mestre e só deixa de ter o que não precisa. Quando uma tabela precisar de uma parte que a mestre não tem, a parte é criada primeiro na tabela mestre.")}</p>
    </div>
  );
}

/* ── Cenários em estudo (para decisão; não são o padrão) ── */
/** Responsividade: como a tabela fica no celular (cada registro em sanfona e o botão Ordenar). */
function Responsividade() {
  const { t } = useI18n();
  const dados = React.useMemo(() => registrosDeExemplo(), []);
  const cols = colunasDeExemplo(t).filter((c) => ["nome", "situacao", "valor"].includes(c.id));
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_390px]" data-responsividade>
      <ul className="m-0 list-none space-y-2 p-0 text-body-sm text-muted-foreground">
        <li>• {t("No celular, cada linha vira um registro em sanfona: a primeira linha mostra a seta à esquerda, o dado principal (o nome) e o menu de três pontinhos à direita.", "No celular, cada linha vira um registro em sanfona: a primeira linha mostra a seta à esquerda, o dado principal (o nome) e o menu de três pontinhos à direita.")}</li>
        <li>• {t("Tocar na seta (ou na linha) abre o registro completo logo abaixo, com as outras informações em rótulo e valor, na mesma régua, sem card em volta; a seta gira. Tocar de novo fecha.", "Tocar na seta (ou na linha) abre o registro completo logo abaixo, com as outras informações em rótulo e valor, na mesma régua, sem card em volta; a seta gira. Tocar de novo fecha.")}</li>
        <li>• {t("A largura das colunas segue o conteúdo, no computador e no celular: nenhuma coluna fica com espaço em branco sobrando enquanto outra corta o texto. O título da coluna nunca quebra de linha.", "A largura das colunas segue o conteúdo, no computador e no celular: nenhuma coluna fica com espaço em branco sobrando enquanto outra corta o texto. O título da coluna nunca quebra de linha.")}</li>
        <li>• {t("A seta é a mesma do computador e fica no mesmo lugar, à esquerda do nome: na cor da marca, aponta para baixo e gira quando o registro abre.", "A seta é a mesma do computador e fica no mesmo lugar, à esquerda do nome: na cor da marca, aponta para baixo e gira quando o registro abre.")}</li>
        <li>• {t("No computador, a linha aberta continua como está: os detalhes num card com a barra da marca, logo abaixo da linha.", "No computador, a linha aberta continua como está: os detalhes num card com a barra da marca, logo abaixo da linha.")}</li>
        <li>• {t("As abas deslizam para o lado como um carrossel quando não cabem: nunca quebram de linha, o canto esmaecido mostra que há mais e a aba escolhida fica sempre à vista.", "As abas deslizam para o lado como um carrossel quando não cabem: nunca quebram de linha, o canto esmaecido mostra que há mais e a aba escolhida fica sempre à vista.")}</li>
        <li>• {t("Filtros, Colunas e Ordenar são botões link do DS, separados por divisórias verticais finas, no computador e no celular.", "Filtros, Colunas e Ordenar são botões link do DS, separados por divisórias verticais finas, no computador e no celular.")}</li>
        <li>• {t("Os 3 pontinhos na vertical de cada registro ficam sempre na primeira linha do registro, no canto direito (no celular, na linha do nome, à direita). Eles abrem a janela de ações do DS (a mesma dos três pontinhos do cabeçalho da página), com o nome do registro no título: centralizada no computador e no tablet, folha que sobe do pé da tela no celular.", "Os 3 pontinhos na vertical de cada registro ficam sempre na primeira linha do registro, no canto direito (no celular, na linha do nome, à direita). Eles abrem a janela de ações do DS (a mesma dos três pontinhos do cabeçalho da página), com o nome do registro no título: centralizada no computador e no tablet, folha que sobe do pé da tela no celular.")}</li>
        <li>• {t("Ordenar abre a folha de opções que sobe da base da tela, com a ordem atual marcada; escolher ordena e fecha.", "Ordenar abre a folha de opções que sobe da base da tela, com a ordem atual marcada; escolher ordena e fecha.")}</li>
        <li>• {t("O card com barra lateral, com a barra no topo no celular, vale para os cards soltos (como os avisos), não para a tabela.", "O card com barra lateral, com a barra no topo no celular, vale para os cards soltos (como os avisos), não para a tabela.")}</li>
        <li>• {t("Movimento: a sanfona abre e fecha com a animação de altura do DS; com menos movimento, aparece sem deslizar.", "Movimento: a sanfona abre e fecha com a animação de altura do DS; com menos movimento, aparece sem deslizar.")}</li>
      </ul>
      <div className="mx-auto w-full max-w-[390px]" data-demo-celular-sanfona>
        <Rotulo>{t("Celular: toque num registro para abrir", "Celular: toque num registro para abrir")}</Rotulo>
        <TabelaMestre<RegistroDeExemplo>
          chave={(x) => x.id}
          rotuloDaLinha={(x) => x.nome}
          item={{ singular: t("registro", "registro"), plural: t("registros", "registros") }}
          textos={textosDaDemo(t)}
          nivel={4}
          linhas={dados}
          colunas={cols}
          titulo={t("Registros no celular", "Registros no celular")}
          opcoesDeOrdem={ordensDeExemplo(t).filter((o) => o.ordem.coluna !== "cadastro")}
          ordemInicial={{ coluna: "nome", direcao: "asc" }}
          paginar={false}
          porPagina={3}
          expandir={(x, { ocultas }) => (
            <DetalhesDaLinha
              variante="blocos"
              itens={[
                ...ocultas.map((c) => ({ rotulo: c.titulo, valor: c.celula(x) })),
                { rotulo: t("E-mail", "E-mail"), valor: <CelulaCopiavel valor={x.email} rotulo={t("Copiar e-mail", "Copiar e-mail")} copiado={t("E-mail copiado", "E-mail copiado")} />, icone: <Mail /> },
                { rotulo: t("Cidade", "Cidade"), valor: x.cidade, icone: <MapPin /> },
                { rotulo: t("Categoria", "Categoria"), valor: <span className="ds-etiqueta-tema">{x.categoria}</span>, icone: <Tag /> },
                { rotulo: t("Cadastro", "Cadastro"), valor: <span className="tabular-nums">{data(x.cadastro)}</span>, icone: <CalendarDays /> },
              ]}
            />
          )}
          rodape={<LinkVerTudo onClick={() => undefined}>{t("Ver todos", "Ver todos")}</LinkVerTudo>}
        />
      </div>
    </div>
  );
}

function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="m-0 mb-3 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</p>;
}

/** Avisos dentro da tabela: entre as abas e a busca, com respiro em cima e embaixo. Quatro cenários comuns. */
function AvisosNaTabela() {
  const { t } = useI18n();
  const dados = React.useMemo(() => registrosDeExemplo(), []);
  const cols = colunasDeExemplo(t).filter((c) => ["nome", "situacao", "valor"].includes(c.id));
  const base = { chave: (x: RegistroDeExemplo) => x.id, rotuloDaLinha: (x: RegistroDeExemplo) => x.nome, item: { singular: t("registro", "registro"), plural: t("registros", "registros") }, textos: textosDaDemo(t), nivel: 4 as const, linhas: dados, colunas: cols, paginar: false as const, porPagina: 3, buscarEm: (x: RegistroDeExemplo) => x.nome, textoDaBusca: t("Nome", "Nome") };
  const cenarios: { id: string; rotulo: string; titulo: string; aviso: React.ReactNode }[] = [
    { id: "explica", rotulo: t("Explica a aba", "Explica a aba"), titulo: t("Registros arquivados", "Registros arquivados"), aviso: (
      <Nota borda tipo="observacao">{t("Registros arquivados ficam fora das outras abas. Para trazer um de volta, abra o menu dele e escolha Restaurar.", "Registros arquivados ficam fora das outras abas. Para trazer um de volta, abra o menu dele e escolha Restaurar.")}</Nota>
    ) },
    { id: "andamento", rotulo: t("Algo em andamento", "Algo em andamento"), titulo: t("Registros importados", "Registros importados"), aviso: (
      <Alert variant="warning"><CircleAlert aria-hidden /><AlertTitle>{t("Importação em andamento: 120 de 480 registros", "Importação em andamento: 120 de 480 registros")}</AlertTitle><AlertDescription>{t("A lista se completa sozinha; você pode continuar trabalhando.", "A lista se completa sozinha; você pode continuar trabalhando.")}</AlertDescription></Alert>
    ) },
    { id: "feito", rotulo: t("Algo concluído", "Algo concluído"), titulo: t("Planilha de novembro", "Planilha de novembro"), aviso: (
      <Alert variant="success"><CircleCheck aria-hidden /><AlertTitle>{t("Planilha importada: 48 registros novos", "Planilha importada: 48 registros novos")}</AlertTitle><AlertDescription>{t("Eles ficam marcados como Novo por 7 dias.", "Eles ficam marcados como Novo por 7 dias.")}</AlertDescription></Alert>
    ) },
    { id: "erro", rotulo: t("Algo deu errado", "Algo deu errado"), titulo: t("Registros de hoje", "Registros de hoje"), aviso: (
      <Alert variant="error"><CircleX aria-hidden /><AlertTitle>{t("Não deu para atualizar a lista", "Não deu para atualizar a lista")}</AlertTitle><AlertDescription>{t("Confira sua conexão; os registros mostrados são das 10h42.", "Confira sua conexão; os registros mostrados são das 10h42.")}</AlertDescription></Alert>
    ) },
  ];
  return (
    <div className="grid gap-8" data-avisos-na-tabela>
      {cenarios.map((c) => (
        <div key={c.id} className="min-w-0" data-aviso={c.id}>
          <Rotulo>{c.rotulo}</Rotulo>
          <TabelaMestre<RegistroDeExemplo> {...base} titulo={c.titulo} abas={abasDeExemplo(t)} abaInicial={c.id === "explica" ? "arquivado" : undefined} aviso={c.aviso} />
        </div>
      ))}
    </div>
  );
}

type Membro = { id: string; nome: string; papel: string; email: string; acesso: string };
/** Linha atual: a linha que é "a sua" ou "a de agora" fica destacada, sem caixa marcada. Exemplo: a equipe, com você. */
function LinhaAtual() {
  const { t } = useI18n();
  const voce = "m2";
  const membros: Membro[] = [
    { id: "m1", nome: "Ana Ferraz", papel: t("Administradora", "Administradora"), email: "ana.ferraz@exemplo.com", acesso: "02/12/2026" },
    { id: "m2", nome: "Bruno Gomes", papel: t("Editor", "Editor"), email: "bruno.gomes@exemplo.com", acesso: "02/12/2026" },
    { id: "m3", nome: "Carla Almeida", papel: t("Leitora", "Leitora"), email: "carla.almeida@exemplo.com", acesso: "28/11/2026" },
    { id: "m4", nome: "Diego Souza", papel: t("Editor", "Editor"), email: "diego.souza@exemplo.com", acesso: "25/11/2026" },
  ];
  const colunas: ColunaDaTabelaMestre<Membro>[] = [
    { id: "nome", titulo: t("Nome", "Nome"), principal: true, largura: 180, truncar: false, celula: (m) => (
      // A etiqueta "Você" fica na mesma linha do nome (nunca entre duas informações que andam juntas).
      <span className="inline-flex min-w-0 max-w-full items-center gap-2"><span className="truncate">{m.nome}</span>{m.id === voce && <Badge variant="secondary" className="shrink-0">{t("Você", "Você")}</Badge>}</span>
    ) },
    { id: "papel", titulo: t("Papel", "Papel"), celula: (m) => m.papel, prioridade: 1, largura: 130 },
    { id: "email", titulo: t("E-mail", "E-mail"), celula: (m) => <span className="text-muted-foreground">{m.email}</span>, prioridade: 2, largura: 180 },
    { id: "acesso", titulo: t("Último acesso", "Último acesso"), celula: (m) => <span className="tabular-nums text-muted-foreground">{m.acesso}</span>, prioridade: 3, largura: 130 },
  ];
  return (
    <div className="grid items-start gap-8" data-linha-atual>
      <div className="min-w-0 space-y-3">
        <p className="max-w-3xl text-body-sm text-muted-foreground">{t(
          "When one row of the list is \"yours\" or \"the current one\" (you in the team list, the plan the account uses today, this month's invoice), it gets the light pink of the selected row, without a ticked box, and the cell says it in words (\"You\"). It is not a selection: nothing happens when the person taps elsewhere.",
          "Quando uma linha da lista é \"a sua\" ou \"a de agora\" (você na lista da equipe, o plano que a conta usa hoje, a fatura deste mês), ela fica no rosa claro do selecionado, sem caixa marcada, e a célula diz isso em palavras (\"Você\"). Não é uma seleção: nada muda quando a pessoa toca em outra linha.",
        )}</p>
        <TabelaMestre<Membro> chave={(m) => m.id} rotuloDaLinha={(m) => m.nome} item={{ singular: t("pessoa", "pessoa"), plural: t("pessoas", "pessoas"), feminino: true }} textos={textosDaDemo(t)} nivel={4}
          titulo={t("Equipe do projeto", "Equipe do projeto")} linhas={membros} colunas={colunas} linhaAtual={voce} paginar={false} porPagina={4} />
      </div>
      <div className="mx-auto w-full max-w-[390px]">
        <Rotulo>{t("Celular", "Celular")}</Rotulo>
        <TabelaMestre<Membro> chave={(m) => m.id} rotuloDaLinha={(m) => m.nome} item={{ singular: t("pessoa", "pessoa"), plural: t("pessoas", "pessoas"), feminino: true }} textos={textosDaDemo(t)} nivel={4}
          titulo={t("Equipe do projeto no celular", "Equipe do projeto no celular")} linhas={membros} colunas={colunas} linhaAtual={voce} paginar={false} porPagina={4} />
      </div>
    </div>
  );
}

type Parceiro = { id: string; nome: string; area: string; senioridade: string; experiencia: string; disponibilidade: string };
type Ocorrencia = { id: string; titulo: string; explicacao: string; criterio: string; resultado: "positivo" | "negativo"; data: string };
/** Duas informações numa célula: com a tabela mestre, cada informação vira uma coluna ou vai para os detalhes. */
function DuasInformacoes() {
  const { t } = useI18n();
  const parceiros: Parceiro[] = [
    { id: "p1", nome: "Diego Souza", area: t("Pesquisa", "Pesquisa"), senioridade: t("Sênior", "Sênior"), experiencia: t("6 a 10 anos", "6 a 10 anos"), disponibilidade: t("Imediata, 10 a 20 h/semana", "Imediata, 10 a 20 h/semana") },
    { id: "p2", nome: "Elisa Prado", area: t("Redação de UX", "Redação de UX"), senioridade: t("Pleno", "Pleno"), experiencia: t("3 a 5 anos", "3 a 5 anos"), disponibilidade: t("Parcial", "Parcial") },
    { id: "p3", nome: "Fábio Lima", area: t("Design de serviços", "Design de serviços"), senioridade: t("Especialista", "Especialista"), experiencia: t("Mais de 20 anos", "Mais de 20 anos"), disponibilidade: "—" },
  ];
  const colsP: ColunaDaTabelaMestre<Parceiro>[] = [
    { id: "nome", titulo: t("Parceiro", "Parceiro"), principal: true, largura: 150, celula: (x) => x.nome },
    { id: "area", titulo: t("Área", "Área"), celula: (x) => x.area, prioridade: 1, largura: 130 },
    { id: "senioridade", titulo: t("Senioridade", "Senioridade"), celula: (x) => x.senioridade, prioridade: 2, largura: 120 },
    { id: "experiencia", titulo: t("Experiência", "Experiência"), celula: (x) => <span className="text-muted-foreground">{x.experiencia}</span>, prioridade: 3, largura: 130 },
    { id: "disponibilidade", titulo: t("Disponibilidade", "Disponibilidade"), celula: (x) => x.disponibilidade, prioridade: 4, largura: 150 },
  ];
  const ocorrencias: Ocorrencia[] = [
    { id: "o1", titulo: t("Chamado respondido no prazo", "Chamado respondido no prazo"), explicacao: t("Resposta enviada em 1,5 h.", "Resposta enviada em 1,5 h."), criterio: t("Atendimento", "Atendimento"), resultado: "positivo", data: "30/11/2026" },
    { id: "o2", titulo: t("Documento devolvido", "Documento devolvido"), explicacao: t("O arquivo estava ilegível; foi pedida uma nova cópia.", "O arquivo estava ilegível; foi pedida uma nova cópia."), criterio: t("Conferência", "Conferência"), resultado: "negativo", data: "30/11/2026" },
    { id: "o3", titulo: t("Chamado encerrado sem resposta", "Chamado encerrado sem resposta"), explicacao: t("O chamado não foi respondido em 24 horas.", "O chamado não foi respondido em 24 horas."), criterio: t("Atendimento", "Atendimento"), resultado: "negativo", data: "29/11/2026" },
  ];
  const colsO: ColunaDaTabelaMestre<Ocorrencia>[] = [
    { id: "titulo", titulo: t("Ocorrência", "Ocorrência"), principal: true, largura: 200, celula: (x) => x.titulo },
    { id: "criterio", titulo: t("Critério", "Critério"), celula: (x) => x.criterio, prioridade: 2, largura: 140 },
    { id: "resultado", titulo: t("Resultado", "Resultado"), celula: (x) => <ChipDeEstado tom={x.resultado === "positivo" ? "sucesso" : "erro"}>{x.resultado === "positivo" ? t("Positivo", "Positivo") : t("Negativo", "Negativo")}</ChipDeEstado>, prioridade: 1, largura: 120 },
    { id: "data", titulo: t("Data", "Data"), celula: (x) => <span className="tabular-nums text-muted-foreground">{x.data}</span>, prioridade: 3, largura: 110 },
  ];
  const comuns = { textos: textosDaDemo(t), nivel: 4 as const, paginar: false as const, porPagina: 3 };
  return (
    <div className="space-y-8" data-duas-informacoes>
      <p className="max-w-3xl text-body-sm text-muted-foreground">{t(
        "Cada célula tem uma linha só. Quando uma célula levaria duas informações (\"Sênior\" e \"6 a 10 anos\"; a ocorrência e a explicação dela), cada uma vira uma coluna, ou a de apoio vai para Ver detalhes. No celular, o registro mostra só o dado principal e o resto abre na sanfona do registro.",
        "Cada célula tem uma linha só. Quando uma célula levaria duas informações (\"Sênior\" e \"6 a 10 anos\"; a ocorrência e a explicação dela), cada uma vira uma coluna, ou a de apoio vai para Ver detalhes. No celular, o registro mostra só o dado principal e o resto abre na sanfona do registro.",
      )}</p>
      <div className="grid items-start gap-8">
        <div className="min-w-0" data-caso="parceiros">
          <Rotulo>{t("Parceiros: senioridade e experiência em duas colunas", "Parceiros: senioridade e experiência em duas colunas")}</Rotulo>
          <TabelaMestre<Parceiro> {...comuns} chave={(x) => x.id} rotuloDaLinha={(x) => x.nome} item={{ singular: t("parceiro", "parceiro"), plural: t("parceiros", "parceiros") }} titulo={t("Parceiros", "Parceiros")} linhas={parceiros} colunas={colsP} />
        </div>
        <div className="mx-auto w-full max-w-[390px]" data-caso="parceiros-celular">
          <Rotulo>{t("Celular", "Celular")}</Rotulo>
          <TabelaMestre<Parceiro> {...comuns} chave={(x) => x.id} rotuloDaLinha={(x) => x.nome} item={{ singular: t("parceiro", "parceiro"), plural: t("parceiros", "parceiros") }} titulo={t("Parceiros no celular", "Parceiros no celular")} linhas={parceiros} colunas={colsP} />
        </div>
      </div>
      <div className="grid items-start gap-8">
        <div className="min-w-0" data-caso="ocorrencias">
          <Rotulo>{t("Ocorrências: a explicação em Ver detalhes", "Ocorrências: a explicação em Ver detalhes")}</Rotulo>
          <TabelaMestre<Ocorrencia> {...comuns} chave={(x) => x.id} rotuloDaLinha={(x) => x.titulo} item={{ singular: t("ocorrência", "ocorrência"), plural: t("ocorrências", "ocorrências"), feminino: true }} titulo={t("Ocorrências", "Ocorrências")} linhas={ocorrencias} colunas={colsO}
            expandir={(x, { ocultas }) => <DetalhesDaLinha variante="blocos" itens={[{ rotulo: t("O que aconteceu", "O que aconteceu"), valor: x.explicacao }, ...ocultas.map((c) => ({ rotulo: c.titulo, valor: c.celula(x) }))]} />} />
        </div>
        <div className="mx-auto w-full max-w-[390px]" data-caso="ocorrencias-celular">
          <Rotulo>{t("Celular", "Celular")}</Rotulo>
          <TabelaMestre<Ocorrencia> {...comuns} chave={(x) => x.id} rotuloDaLinha={(x) => x.titulo} item={{ singular: t("ocorrência", "ocorrência"), plural: t("ocorrências", "ocorrências"), feminino: true }} titulo={t("Ocorrências no celular", "Ocorrências no celular")} linhas={ocorrencias} colunas={colsO}
            expandir={(x, { ocultas }) => <DetalhesDaLinha variante="blocos" itens={[{ rotulo: t("O que aconteceu", "O que aconteceu"), valor: x.explicacao }, ...ocultas.map((c) => ({ rotulo: c.titulo, valor: c.celula(x) }))]} />} />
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
      quando={t("A tabela de onde partem todas as outras, num desenho limpo: sem linhas divisórias sobrando, uma barra cinza arredondada para os títulos das colunas, a cor da marca só onde algo está ativo ou pode ser tocado. Um card com título, abas sublinhadas (a busca e os filtros ficam dentro da aba), o total antes e depois dos filtros, seleção com o balão das ações em lote, editar e excluir pela linha, linhas que abrem ou linhas que levam à página do item, modo somente leitura com botões no rodapé, por página, paginação, linha de total e botão na última linha. Uma linha só por célula: o texto longo termina em reticências, com dica. Ligue e desligue cada parte abaixo.", "A tabela de onde partem todas as outras, num desenho limpo: sem linhas divisórias sobrando, uma barra cinza arredondada para os títulos das colunas, a cor da marca só onde algo está ativo ou pode ser tocado. Um card com título, abas sublinhadas (a busca e os filtros ficam dentro da aba), o total antes e depois dos filtros, seleção com o balão das ações em lote, editar e excluir pela linha, linhas que abrem ou linhas que levam à página do item, modo somente leitura com botões no rodapé, por página, paginação, linha de total e botão na última linha. Uma linha só por célula: o texto longo termina em reticências, com dica. Ligue e desligue cada parte abaixo.")}
      arquivo="ui/tabela-mestre.tsx · ui/tabela-adaptavel.tsx · ui/balao-de-acoes-em-lote.tsx · ui/card-com-barra-lateral.tsx"
      nomes={["TabelaMestre", "CelulaCopiavel", "TabelaAdaptavel", "DetalhesDaLinha", "BalaoDeAcoesEmLote", "CardComBarraLateral"]}
      api={`<TabelaMestre
  linhas={registros} chave={r => r.id} rotuloDaLinha={r => r.nome}
  item={{ singular: "registro", plural: "registros" }}
  titulo="Registros" acaoDoCabecalho={<Button size="sm">Novo registro</Button>}
  colunas={[
    { id: "nome", titulo: "Nome", celula: r => r.nome, principal: true, ordenavel: true },
    { id: "email", titulo: "E-mail", celula: r => <CelulaCopiavel valor={r.email} rotulo="Copiar e-mail" />, truncar: false, prioridade: 4, largura: 190 },
    { id: "situacao", titulo: "Situação", celula: r => <ChipDeEstado …/>, prioridade: 1, largura: 136 },
  ]}
  abas={[{ valor: "todos", rotulo: "Todos" }, { valor: "ativo", rotulo: "Ativos", filtro: r => r.ativo }]}
  buscarEm={r => r.nome + " " + r.email}
  filtros={[{ id: "cidade", rotulo: "Cidade", opcoes, valorDe: r => r.cidade }]}
  escolherColunas selecionavel
  acoesEmLote={[{ rotulo: "Arquivar", icone: <Archive />, onAcionar: arquivar }]}
  edicao={{ formulario: ({ rascunho, mudar, erros }) => …, validar, onSalvar }}
  exclusao={{ onExcluir: excluir, onDesfazer: desfazer }}
  /* Tocar na linha: UM dos dois */
  expandir={(r, { ocultas }) => <DetalhesDaLinha variante="blocos" itens={[...ocultas.map(c => ({ rotulo: c.titulo, valor: c.celula(r) })), …]} />}
  // abrirLinha={r => navegar("/registros/" + r.id)}
  porPagina={10} opcoesPorPagina={[10, 25, 50]}   // ou paginar="mais"
  linhaDeTotal={{ rotulo: "Total", celulas: { valor: "R$ 48.000,00" } }}
  ultimaLinha={<Button variant="ghost" size="sm">Adicionar registro</Button>}
/>`}
      faca={[
        t("Ponha a busca e os filtros dentro da aba a que pertencem; na tabela, as abas são sublinhadas", "Ponha a busca e os filtros dentro da aba a que pertencem; na tabela, as abas são sublinhadas"),
        t("Mostre sempre o total e, com filtros, o total depois deles", "Mostre sempre o total e, com filtros, o total depois deles"),
        t("Deixe cada célula numa linha só: o texto longo termina em reticências e a dica mostra ele inteiro", "Deixe cada célula numa linha só: o texto longo termina em reticências e a dica mostra ele inteiro"),
        t("Escolha uma coisa para o toque na linha: abrir os detalhes ou ir para a página do item", "Escolha uma coisa para o toque na linha: abrir os detalhes ou ir para a página do item"),
        t("Nos detalhes abertos, mostre só o que ainda não está na linha", "Nos detalhes abertos, mostre só o que ainda não está na linha"),
        t("No celular, ordene pelo botão Ordenar: ele abre a folha de opções que sobe da base, com a ordem atual marcada", "No celular, ordene pelo botão Ordenar: ele abre a folha de opções que sobe da base, com a ordem atual marcada"),
      ]}
      naoFaca={[
        t("Não ponha a busca ou os filtros acima das abas, fora da aba", "Não ponha a busca ou os filtros acima das abas, fora da aba"),
        t("Não quebre uma célula em duas linhas quando as colunas estão apertadas", "Não quebre uma célula em duas linhas quando as colunas estão apertadas"),
        t("Não faça a linha abrir detalhes e também levar para outra página", "Não faça a linha abrir detalhes e também levar para outra página"),
        t("Não repita nos detalhes o que a linha já mostra", "Não repita nos detalhes o que a linha já mostra"),
        t("Não use mais de um botão cheio na mesma área", "Não use mais de um botão cheio na mesma área"),
      ]}
    >
      <DemoInterativa />
      <div className="space-y-4">
        <SubTitle>{t("Responsividade: no celular", "Responsividade: no celular")}</SubTitle>
        <Responsividade />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Ações em lote: o balão", "Ações em lote: o balão")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">
          {t("Quando há linhas selecionadas, um balão branco flutua acima da tabela, com sombra difusa e sem borda; a seta aponta para a caixa de selecionar todas. A contagem fica na cor da marca, as ações são links de texto sublinhados com ícone, separados por divisórias finas, e o X limpa a seleção. O Tooltip do DS (borda fina, sombra curta, feito para textos curtos) não serve para este balão, por isso ele tem desenho próprio.", "Quando há linhas selecionadas, um balão branco flutua acima da tabela, com sombra difusa e sem borda; a seta aponta para a caixa de selecionar todas. A contagem fica na cor da marca, as ações são links de texto sublinhados com ícone, separados por divisórias finas, e o X limpa a seleção. O Tooltip do DS (borda fina, sombra curta, feito para textos curtos) não serve para este balão, por isso ele tem desenho próprio.")}
        </p>
        <BalaoSozinho />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Da tabela mestre partem todas as outras", "Da tabela mestre partem todas as outras")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">
          {t("O mesmo componente, com partes ligadas ou desligadas. Cada modelo abaixo é a tabela mestre com um conjunto diferente de partes; nenhuma tabela é desenhada à mão.", "O mesmo componente, com partes ligadas ou desligadas. Cada modelo abaixo é a tabela mestre com um conjunto diferente de partes; nenhuma tabela é desenhada à mão.")}
        </p>
        <Derivadas />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Ligar e desligar cada parte", "Ligar e desligar cada parte")}</SubTitle>
        <LigarEDesligar />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Listas longas: dois modelos para o balão das ações", "Listas longas: dois modelos para o balão das ações")}</SubTitle>
        <ListasLongas />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Avisos dentro da tabela", "Avisos dentro da tabela")}</SubTitle>
        <p className="m-0 max-w-3xl text-body-sm text-muted-foreground">{t("O aviso fica entre as abas e a busca, com respiro em cima e embaixo, para não colar em nenhum dos dois. Ele pode mudar com a aba. Quando o texto só explica a aba (o que ela mostra e como usar), use a Nota com borda: não é um acontecimento. Quando conta algo que acontece (uma importação em andamento, concluída ou com erro), use o Alert do DS: um título curto, em negrito, com o que está acontecendo, e a descrição com o que a pessoa pode fazer.", "O aviso fica entre as abas e a busca, com respiro em cima e embaixo, para não colar em nenhum dos dois. Ele pode mudar com a aba. Quando o texto só explica a aba (o que ela mostra e como usar), use a Nota com borda: não é um acontecimento. Quando conta algo que acontece (uma importação em andamento, concluída ou com erro), use o Alert do DS: um título curto, em negrito, com o que está acontecendo, e a descrição com o que a pessoa pode fazer.")}</p>
        <AvisosNaTabela />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Linha atual", "Linha atual")}</SubTitle>
        <LinhaAtual />
      </div>
      <div className="space-y-4">
        <SubTitle>{t("Duas informações numa célula", "Duas informações numa célula")}</SubTitle>
        <DuasInformacoes />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Callout title={t("Tocar na linha", "Tocar na linha")}>
          {t("Tocar numa linha faz uma de duas coisas, nunca as duas: abre os detalhes logo abaixo (expandir) ou leva à página do item (abrirLinha), com uma seta no fim da linha para o teclado. A caixa de seleção, o botão de copiar e o menu continuam com a ação deles.", "Tocar numa linha faz uma de duas coisas, nunca as duas: abre os detalhes logo abaixo (expandir) ou leva à página do item (abrirLinha), com uma seta no fim da linha para o teclado. A caixa de seleção, o botão de copiar e o menu continuam com a ação deles.")}
        </Callout>
        <Callout title={t("Colunas e uma linha por célula", "Colunas e uma linha por célula")}>
          {t("Cada coluna começa na largura mínima e recebe uma parte do espaço que sobra até a largura máxima. Toda célula fica numa linha só: o que não cabe termina em reticências e o texto inteiro aparece numa dica. Quando as colunas não cabem, as menos importantes saem primeiro e um aviso diz quais; em larguras estreitas, cada linha vira um bloco com rótulo e valor.", "Cada coluna começa na largura mínima e recebe uma parte do espaço que sobra até a largura máxima. Toda célula fica numa linha só: o que não cabe termina em reticências e o texto inteiro aparece numa dica. Quando as colunas não cabem, as menos importantes saem primeiro e um aviso diz quais; em larguras estreitas, cada linha vira um bloco com rótulo e valor.")}
        </Callout>
        <Callout title={t("Abas na tabela", "Abas na tabela")}>
          {t("Exceção da regra das abas: na tabela mestre, as abas são sublinhadas, mesmo dentro do card (AbasDaPagina). A linha delas fecha o topo da tabela e fica mais harmoniosa sobre as colunas do que o trilho em pílula. Quando não cabem (no celular), deslizam para o lado como um carrossel, com o canto esmaecido e a aba escolhida sempre à vista; nunca quebram de linha.", "Exceção da regra das abas: na tabela mestre, as abas são sublinhadas, mesmo dentro do card (AbasDaPagina). A linha delas fecha o topo da tabela e fica mais harmoniosa sobre as colunas do que o trilho em pílula. Quando não cabem (no celular), deslizam para o lado como um carrossel, com o canto esmaecido e a aba escolhida sempre à vista; nunca quebram de linha.")}
        </Callout>
        <Callout title={t("Acessibilidade", "Acessibilidade")}>
          {t("Tabela de verdade, com legenda e títulos de coluna; os títulos que ordenam dizem a ordem (aria-sort). Os totais são anunciados quando mudam. Cada caixa, seta, botão de copiar e menu tem o nome da linha. Excluir confirma numa janela que prende o foco; depois, o foco volta para o total. Editar abre um painel lateral que prende o foco e fecha com Esc. Alvos de toque de 44 px; com menos movimento, as animações de abrir e deslizar ficam desligadas.", "Tabela de verdade, com legenda e títulos de coluna; os títulos que ordenam dizem a ordem (aria-sort). Os totais são anunciados quando mudam. Cada caixa, seta, botão de copiar e menu tem o nome da linha. Excluir confirma numa janela que prende o foco; depois, o foco volta para o total. Editar abre um painel lateral que prende o foco e fecha com Esc. Alvos de toque de 44 px; com menos movimento, as animações de abrir e deslizar ficam desligadas.")}
        </Callout>
      </div>
      <p className="m-0 flex items-center gap-2 text-body-sm text-muted-foreground"><Tag aria-hidden className="size-4 shrink-0" />{t("Estados: carregando (esqueleto), sem registros, sem resultado (com Limpar filtros), linha selecionada, linha aberta.", "Estados: carregando (esqueleto), sem registros, sem resultado (com Limpar filtros), linha selecionada, linha aberta.")}</p>
    </SectionBlock>
  );
}
