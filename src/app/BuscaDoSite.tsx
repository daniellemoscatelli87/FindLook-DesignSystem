/**
 * Busca do site do design system: busca por componente, numa lista só (sem grupos), e o que corresponde exatamente ao
 * que foi digitado vem primeiro (quem digita "Aba" encontra as Abas antes de tudo).
 *
 * Este arquivo é IGUAL nos dois DS (Dani Moscatelli e FindLook). O App de cada DS só passa o menu, as traduções e o que
 * fazer ao escolher um resultado.
 *
 * O que aparece nos resultados: os componentes do catálogo e as páginas do menu, numa lista só. O componente aparece com
 * o nome que a documentação usa (o título da seção que o documenta, no idioma da página, ou o nome de código separado em
 * palavras: "Card de depoimento", "Número animado"); o nome de código ("CardDeDepoimento") continua na busca e aparece
 * discreto na segunda linha, junto do arquivo.
 * O que entra na busca:
 *   - os componentes do catálogo (nome do componente, nomes exportados, arquivo e o texto "quando usar") e o nome da
 *     seção onde cada um é documentado (em português e em inglês): quem digita o nome da seção acha o componente;
 *   - as páginas do menu lateral (em português e em inglês);
 *   - as demais seções (do menu e as que o catálogo achou nas páginas) não viram resultado: o nome delas leva à página
 *     onde ficam, direto na seção;
 *   - sinônimos entre nomes que já existem no DS: Abas/Tabs, Dica/Tooltip, Contador/Badge, Etiqueta de estado/Chip de
 *     estado, Botão/Button.
 *
 * Como o texto é comparado: sem diferença de maiúsculas e acentos ("botao" = "botão"), com plural e singular simples
 * ("abas" = "aba", "botões" = "botão", "pilares" = "pilar") e nomes de código separados em palavras ("MenuDaConta" =
 * "menu da conta").
 *
 * Ordem (do mais forte ao mais fraco; no empate, o componente vem antes da página):
 *   1. o nome é exatamente o que foi digitado;
 *   2. o nome começa com o que foi digitado;
 *   3. uma palavra do nome é (ou começa com) o que foi digitado;
 *   4. todas as palavras digitadas aparecem no nome, em qualquer ordem;
 *   5. o nome de código do componente corresponde só em parte;
 *   6. só a descrição ("quando usar") corresponde.
 * Pedaços no meio de uma palavra ("aba" dentro de "acabamentos") só contam a partir de 4 letras e ficam por último.
 */
import React, { useEffect, useMemo, useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import { useI18n } from "./i18n";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./components/ui/dialog";
import { Command, CommandGroup, CommandInput, CommandItem, CommandList } from "./components/ui/command";
import { EstadoVazio } from "./components/ui/estado-vazio";
import { cn } from "./components/ui/utils";

/* ───────────────────────── Texto: normalizar, separar palavras, plural ───────────────────────── */

type Palavra = { texto: string; radical: string; inicio: number; fim: number; mapa: number[] };
type Preparado = { original: string; norm: string; origem: number[]; palavras: Palavra[] };

const ehLetraOuNumero = (c: string) => /[a-z0-9]/.test(c);

/** Plural e singular simples do português (e do inglês): "abas" → "aba", "botões" → "botao", "pilares" → "pilar". */
export function radical(p: string): string {
  if (p.length <= 3) return p;
  if (/(oes|aes|aos)$/.test(p)) return p.slice(0, -3) + "ao";
  if (p.length > 4 && /(ais|eis|ois|uis)$/.test(p)) return p.slice(0, -2) + "l";
  if (/(res|zes)$/.test(p)) return p.slice(0, -2);
  if (p.endsWith("s") && !p.endsWith("ss")) return p.slice(0, -1);
  return p;
}

/** Sem acento e em minúsculas, letra a letra, guardando a posição de cada letra no texto original (para o destaque). */
export function preparar(original: string): Preparado {
  let norm = "";
  const origem: number[] = [];
  for (let i = 0; i < original.length; i++) {
    const n = original[i].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    for (const c of n) { norm += c; origem.push(i); }
  }
  const palavras: Palavra[] = [];
  let atual: { ini: number; texto: string; mapa: number[] } | null = null;
  for (let k = 0; k < norm.length; k++) {
    const c = norm[k];
    const o = origem[k];
    // Nome de código: "MenuDaConta" vira menu · da · conta (minúscula seguida de maiúscula começa outra palavra).
    const trocaDeCaixa = atual && k > 0 && /[a-z]/.test(original[origem[k - 1]] ?? "") && /[A-Z]/.test(original[o] ?? "");
    if (!ehLetraOuNumero(c) || trocaDeCaixa) {
      if (atual) { palavras.push(fechar(atual)); atual = null; }
      if (!ehLetraOuNumero(c)) continue;
    }
    if (!atual) atual = { ini: o, texto: "", mapa: [] };
    atual.texto += c;
    atual.mapa.push(o);
  }
  if (atual) palavras.push(fechar(atual));
  return { original, norm, origem, palavras };

  function fechar(a: { ini: number; texto: string; mapa: number[] }): Palavra {
    return { texto: a.texto, radical: radical(a.texto), inicio: a.ini, fim: a.mapa[a.mapa.length - 1] + 1, mapa: a.mapa };
  }
}

/* ───────────────────────── Correspondência e pontuação ───────────────────────── */

export type Faixa = [number, number];
type Nivel = "exato" | "inicio" | "inicioParcial" | "palavra" | "palavraParcial" | "todas" | "contem";
type Correspondencia = { nivel: Nivel; faixas: Faixa[] };

const PALAVRAS_VAZIAS = new Set(["a", "o", "as", "os", "e", "de", "da", "do", "das", "dos", "em", "no", "na", "nos", "nas", "com", "para", "por", "um", "uma", "the", "of", "and", "with", "to", "in"]);

const igual = (q: Palavra, f: Palavra) => q.texto === f.texto || q.radical === f.radical;
const comeca = (q: Palavra, f: Palavra) => f.texto.startsWith(q.texto) || f.radical.startsWith(q.radical);

/** Faixa destacada de uma palavra: a palavra toda (igual) ou só o começo digitado (prefixo). */
function faixaDe(q: Palavra, f: Palavra, inteira: boolean): Faixa {
  if (inteira || !f.texto.startsWith(q.texto)) return [f.inicio, f.fim];
  const ultima = f.mapa[Math.min(q.texto.length, f.mapa.length) - 1];
  return [f.inicio, ultima + 1];
}

export function corresponder(campo: Preparado, consulta: Preparado): Correspondencia | null {
  const q = consulta.palavras;
  const f = campo.palavras;
  if (!q.length || !f.length) return null;
  const n = q.length;

  // A frase digitada, palavra a palavra e na ordem, começando na palavra k do campo.
  const frase = (k: number): { inteira: boolean } | null => {
    if (k + n > f.length) return null;
    for (let i = 0; i < n - 1; i++) if (!igual(q[i], f[k + i])) return null;
    if (igual(q[n - 1], f[k + n - 1])) return { inteira: true };
    if (comeca(q[n - 1], f[k + n - 1])) return { inteira: false };
    return null;
  };
  const faixasDaFrase = (k: number, inteira: boolean): Faixa[] =>
    q.map((p, i) => faixaDe(p, f[k + i], i < n - 1 || inteira));

  if (n === f.length && q.every((p, i) => igual(p, f[i]))) return { nivel: "exato", faixas: faixasDaFrase(0, true) };
  const noInicio = frase(0);
  if (noInicio) return { nivel: noInicio.inteira ? "inicio" : "inicioParcial", faixas: faixasDaFrase(0, noInicio.inteira) };
  let parcial: number | null = null;
  for (let k = 1; k < f.length; k++) {
    const r = frase(k);
    if (r?.inteira) return { nivel: "palavra", faixas: faixasDaFrase(k, true) };
    if (r && parcial === null) parcial = k;
  }
  if (parcial !== null) return { nivel: "palavraParcial", faixas: faixasDaFrase(parcial, false) };

  // Todas as palavras com sentido, em qualquer ordem.
  const uteis = q.filter((p) => !PALAVRAS_VAZIAS.has(p.texto));
  if (uteis.length && (uteis.length > 1 || n > 1)) {
    const faixas: Faixa[] = [];
    const todas = uteis.every((p) => {
      const achou = f.find((w) => igual(p, w)) ?? f.find((w) => comeca(p, w));
      if (achou) faixas.push(faixaDe(p, achou, igual(p, achou)));
      return !!achou;
    });
    if (todas) return { nivel: "todas", faixas };
  }

  // Pedaço no meio de uma palavra: só a partir de 4 letras ("aba" não acha "acabamentos").
  const junto = q.map((p) => p.texto).join(" ");
  if (junto.length >= 4) {
    const pos = campo.norm.indexOf(junto);
    if (pos >= 0) {
      const origem = campo.origem;
      return { nivel: "contem", faixas: [[origem[pos], origem[pos + junto.length - 1] + 1]] };
    }
  }
  return null;
}

const PONTOS: Record<"rotulo" | "alternativo" | "nome" | "arquivo" | "descricao" | "secao", Partial<Record<Nivel, number>>> = {
  rotulo:      { exato: 1000, inicio: 900, inicioParcial: 850, palavra: 800, palavraParcial: 700, todas: 600, contem: 300 },
  alternativo: { exato: 995, inicio: 895, inicioParcial: 845, palavra: 795, palavraParcial: 695, todas: 595, contem: 295 },
  nome:        { exato: 990, inicio: 540, inicioParcial: 510, palavra: 480, palavraParcial: 420, todas: 360, contem: 180 },
  arquivo:     { exato: 560, inicio: 540, inicioParcial: 510, palavra: 480, palavraParcial: 420, todas: 360, contem: 180 },
  descricao:   { inicio: 200, palavra: 200, inicioParcial: 150, palavraParcial: 150, todas: 120 },
  /** Nome de uma seção que leva à página dela: logo abaixo dos nomes do próprio resultado. */
  secao:       { exato: 970, inicio: 870, inicioParcial: 820, palavra: 770, palavraParcial: 670, todas: 570, contem: 270 },
};

/* ───────────────────────── Sinônimos (só entre nomes que já existem no DS) ───────────────────────── */

const SINONIMOS: [string, string][] = [
  ["Abas", "Tabs"],
  ["Dica", "Tooltip"],
  ["Contador", "Badge"],
  ["Etiqueta de estado", "Chip de estado"],
  ["Botão", "Button"],
];

/** "Tooltips" → "Dica"; "Contadores (Badge)" já tem os dois lados e não ganha nada. */
function comSinonimos(texto: string): string[] {
  const p = preparar(texto);
  const extras: string[] = [];
  const contem = (lado: Preparado) => {
    const l = lado.palavras;
    for (let k = 0; k + l.length <= p.palavras.length; k++) {
      if (l.every((w, i) => w.radical === p.palavras[k + i].radical)) return k;
    }
    return -1;
  };
  for (const [a, b] of SINONIMOS) {
    for (const [de, para] of [[a, b], [b, a]] as const) {
      const pDe = preparar(de);
      const pPara = preparar(para);
      const k = contem(pDe);
      if (k < 0 || contem(pPara) >= 0) continue;
      const ini = p.palavras[k].inicio;
      const fim = p.palavras[k + pDe.palavras.length - 1].fim;
      extras.push((texto.slice(0, ini) + para + texto.slice(fim)).trim());
    }
  }
  return extras;
}

/* ───────────────────────── Índice ───────────────────────── */

export type ItemDoMenu = { id: string; label: string; icon: React.ComponentType<{ className?: string }>; items?: { id: string; label: string; sectionId: string }[] };
export type GrupoDoMenu = { group: string; items: ItemDoMenu[] };

type Tipo = "pagina" | "componente";
/** Seção que não é de um componente: o nome dela leva à página onde fica, direto na seção. */
type SecaoDaPagina = { rotulo: string; alternativos: string[]; ancora: string; p: Preparado[] };
type Entrada = {
  chave: string;
  tipo: Tipo;
  rotulo: string;
  alternativos: string[];
  nomes: string[];
  /** Nome do arquivo do componente ("hero-com-aba"): conta como nome de código, mas nunca como nome exato. */
  arquivoNome?: string;
  /** Nome de código do componente ("CardDeDepoimento"): continua na busca e aparece discreto na segunda linha. */
  nomeDeCodigo?: string;
  descricao?: string;
  onde: string;
  grupoDoMenu?: string;
  arquivo?: string;
  secao: string;
  ancora?: string;
  ordem: number;
  // preparados (calculados uma vez)
  pRotulo: Preparado;
  pAlternativos: Preparado[];
  pNomes: Preparado[];
  pArquivo?: Preparado;
  pDescricao?: Preparado;
  secoes?: SecaoDaPagina[];
};

type Catalogo = {
  paginas?: { id: string; ancoras?: { id: string; titulo: string | null; tituloEn?: string | null }[] }[];
  componentes?: {
    nome: string;
    quandoUsar?: string;
    exports?: { nome: string; tipo: string }[];
    ondeVer?: { pagina: string; ancora: string | null; titulo: string | null; uso?: string }[];
  }[];
};

/**
 * Linha de resultado: texto à esquerda (sem ícone; o nome, onde fica e o trecho encontrado já dizem o que é cada item) e
 * a seta à direita, que mostra que a linha abre uma página.
 * min-h-12 + py-2: toda linha tem pelo menos 48 px, com uma ou duas linhas de texto, e a lista mantém o mesmo ritmo.
 * px-2: o texto começa no mesmo ponto do título do grupo da lista de páginas (sem nada digitado).
 */
const CLASSE_DA_LINHA = "min-h-12 gap-3 px-2 py-2 data-[selected=true]:bg-muted";

/**
 * Grupo de resultados: o título é um rótulo em maiúsculas com espaçamento entre letras (o mesmo dos cabeçalhos de tabela
 * do DS), com a quantidade entre parênteses ao lado. Ele fica preso no topo da lista enquanto os resultados do grupo rolam, com o fundo
 * da janela, para a pessoa sempre saber em que grupo está. overflow-visible: sem isso o título não fica preso.
 */
const CLASSE_DO_GRUPO = [
  "overflow-visible p-0",
  "[&_[cmdk-group-heading]]:sticky [&_[cmdk-group-heading]]:top-0 [&_[cmdk-group-heading]]:z-10 [&_[cmdk-group-heading]]:bg-popover",
  "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pt-4 [&_[cmdk-group-heading]]:pb-2",
  "[&_[cmdk-group-heading]]:text-caption [&_[cmdk-group-heading]]:leading-4 [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.06em] [&_[cmdk-group-heading]]:text-muted-foreground",
].join(" ");

/**
 * Título do grupo: o nome e, entre parênteses, quantos resultados ele tem ("Seções (6)"). Para leitores de tela, a
 * palavra "resultados" completa o número ("Seções (6 resultados)").
 */
const tituloDoGrupo = (nome: string, quantidade: number, palavra: string) => (
  <>
    {nome}{" "}
    <span data-quantidade className="font-medium tabular-nums">
      ({quantidade}<span className="sr-only"> {palavra}</span>)
    </span>
  </>
);

/**
 * Linha fina entre um grupo e outro: a borda de cima do grupo, a partir do segundo. Não usa o CommandSeparator porque
 * dentro da lista de resultados um separador quebra a leitura dos leitores de tela (a lista só pode ter grupos e itens).
 */
const DIVISAO_ENTRE_GRUPOS = "mt-2 border-t border-border";

const unicos = (lista: (string | undefined | null)[], tirar: string) =>
  [...new Set(lista.filter((x): x is string => !!x && x !== tirar))];

/* ───────────────────────── Nome do componente (como a documentação escreve) ───────────────────────── */

// Palavras que também existem em inglês sem acento: só ganham acento num nome em português (com "de", "do"…):
// "DegradeDaArea" → "Degradê da área", mas "ScrollArea" → "Scroll area".
const SEM_ACENTO_EM_INGLES = new Set(["area"]);
const CONECTIVOS = new Set(["de", "do", "da", "dos", "das", "com", "e"]);

/**
 * Nome legível de um nome de código: separa as palavras ("CardDeDepoimento" → "Card de depoimento"), mantém as siglas
 * ("InputOTP" → "Input OTP") e os nomes que a documentação escreve juntos ("WhatsApp"), e só põe acento onde a própria
 * documentação já escreve a palavra com acento ("NumeroAnimado" → "Número animado"). Nada é inventado.
 */
function nomeLegivel(codigo: string, acentos: Map<string, string>, juntas: Map<string, string>): string {
  const partes = codigo.match(/[A-Z]+(?=[A-Z][a-z]|\d|$)|[A-Z]?[a-z]+|\d+|[A-Z]+/g) ?? [codigo];
  const palavras: string[] = [];
  const emPortugues = partes.some((p) => CONECTIVOS.has(p.toLowerCase()));
  for (let i = 0; i < partes.length; i++) {
    const dupla = i + 1 < partes.length ? juntas.get((partes[i] + partes[i + 1]).toLowerCase()) : undefined;
    if (dupla) { palavras.push(dupla); i++; continue; }
    const p = partes[i];
    if (p.length > 1 && p === p.toUpperCase()) { palavras.push(p); continue; } // sigla
    const minuscula = p.toLowerCase();
    palavras.push(!emPortugues && SEM_ACENTO_EM_INGLES.has(minuscula) ? minuscula : acentos.get(minuscula) ?? minuscula);
  }
  const nome = palavras.join(" ");
  return nome.charAt(0).toUpperCase() + nome.slice(1);
}

/** O título da seção é o nome do componente quando tem as mesmas palavras (sem contar "de", "do"… nem o plural). */
function mesmoNome(titulo: string, nome: string): boolean {
  const radicais = (t: string) => new Set(preparar(t).palavras.filter((w) => !PALAVRAS_VAZIAS.has(w.texto)).map((w) => w.radical));
  const n = radicais(nome);
  return [titulo, ...comSinonimos(titulo)].some((t) => {
    const r = radicais(t);
    return r.size > 0 && r.size === n.size && [...r].every((x) => n.has(x));
  });
}

function montarIndice(menu: GrupoDoMenu[], tl: (s: string) => string, ptLabels: Record<string, string>, catalogo: Catalogo | null, ingles = false): Entrada[] {
  type Bruta = Omit<Entrada, "pRotulo" | "pAlternativos" | "pNomes" | "pArquivo" | "pDescricao" | "secoes">;
  type Secao = { rotulo: string; alternativos: string[]; pagina: string; ancora: string };
  const saida: Bruta[] = [];
  const paginaInfo: Record<string, { rotulo: string; grupo: string }> = {};
  const porAncora: Record<string, Secao> = {};
  const secoes: Secao[] = [];
  let ordem = 0;

  for (const g of menu) {
    for (const item of g.items) {
      const rotulo = tl(item.label);
      // Subitens que são páginas inteiras (Header global, Hero…): o item de cima só agrupa e leva à primeira delas.
      const paginasDosSubitens = (item.items ?? []).filter((sub) => sub.id === sub.sectionId && sub.id !== item.id);
      paginaInfo[item.id] = { rotulo, grupo: tl(g.group) };
      saida.push({
        chave: `pagina:${item.id}`, tipo: "pagina", rotulo,
        alternativos: unicos([item.label, ptLabels[item.label]], rotulo), nomes: [],
        onde: tl(g.group) !== rotulo ? tl(g.group) : "", grupoDoMenu: tl(g.group),
        secao: paginasDosSubitens[0]?.sectionId ?? item.id, ordem: ordem++,
      });
      for (const sub of paginasDosSubitens) {
        const r = tl(sub.label);
        paginaInfo[sub.id] = { rotulo: r, grupo: `${tl(g.group)} › ${rotulo}` };
        saida.push({
          chave: `pagina:${sub.id}`, tipo: "pagina", rotulo: r,
          alternativos: unicos([sub.label, ptLabels[sub.label]], r), nomes: [],
          onde: `${tl(g.group)} › ${rotulo}`, grupoDoMenu: tl(g.group),
          secao: sub.id, ordem: ordem++,
        });
      }
      for (const sub of item.items ?? []) {
        if (paginasDosSubitens.includes(sub)) continue;
        const chave = `${sub.sectionId}#${sub.id}`;
        if (porAncora[chave]) continue;
        const r = tl(sub.label);
        const e = { rotulo: r, alternativos: unicos([sub.label, ptLabels[sub.label]], r), pagina: sub.sectionId, ancora: sub.id };
        porAncora[chave] = e;
        secoes.push(e);
      }
    }
  }

  // Seções que o catálogo achou nas páginas (inclusive as que não estão no menu).
  for (const pg of catalogo?.paginas ?? []) {
    if (!paginaInfo[pg.id]) continue;
    for (const a of pg.ancoras ?? []) {
      if (!a.titulo) continue;
      const ja = porAncora[`${pg.id}#${a.id}`];
      if (ja) {
        if (a.titulo !== ja.rotulo && !ja.alternativos.includes(a.titulo)) ja.alternativos.push(a.titulo);
        continue;
      }
      const emIngles = ingles && a.tituloEn ? a.tituloEn : null;
      const e = { rotulo: emIngles ?? a.titulo, alternativos: emIngles ? [a.titulo] : [], pagina: pg.id, ancora: a.id };
      porAncora[`${pg.id}#${a.id}`] = e;
      secoes.push(e);
    }
  }

  // Palavras com acento e nomes escritos juntos ("WhatsApp") como a documentação escreve: títulos das seções e do menu.
  const acentos = new Map<string, string>();
  const juntas = new Map<string, string>();
  const textosDaDoc = [
    ...Object.values(ptLabels), ...menu.flatMap((g) => g.items.flatMap((i) => [i.label, ...(i.items ?? []).map((s) => s.label)])),
    ...(catalogo?.paginas ?? []).flatMap((pg) => (pg.ancoras ?? []).flatMap((a) => [a.titulo ?? "", a.tituloEn ?? ""])),
  ];
  for (const texto of textosDaDoc) {
    for (const w of texto.match(/[\p{L}\d]+/gu) ?? []) {
      const sem = w.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      if (sem !== w.toLowerCase()) acentos.set(sem, w.toLowerCase());
      if (/[a-z][A-Z]/.test(w)) juntas.set(w.toLowerCase(), w);
    }
  }

  // Componentes do catálogo: o nome principal, os nomes exportados, o arquivo, o "quando usar" e o nome da seção onde
  // o componente é documentado (a seção passa a ser dele e não aparece sozinha).
  const daSecao = new Set<string>();
  for (const c of catalogo?.componentes ?? []) {
    const exportados = (c.exports ?? []).filter((x) => x.tipo === "componente").map((x) => x.nome);
    if (!exportados.length) continue;
    const pascal = c.nome.split("-").map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join("");
    // Onde ele é documentado: entre as seções em que aparece direto, a que mais lembra o nome do arquivo dele ("Abas"
    // para tabs.tsx, pelo sinônimo); senão, a primeira seção direta; senão, a primeira em que aparece.
    const radicaisDosNomes = new Set([c.nome, ...comSinonimos(c.nome.replace(/-/g, " "))].flatMap((n) => preparar(n).palavras.map((w) => w.radical)));
    const parecido = (titulo: string | null) => [titulo ?? "", ...comSinonimos(titulo ?? "")].reduce((m, t) => Math.max(m, preparar(t).palavras.filter((w) => radicaisDosNomes.has(w.radical)).length), 0);
    const diretas = (c.ondeVer ?? []).filter((o) => o.uso === "direto" && o.ancora);
    const ver = [...diretas].sort((a, b) => parecido(b.titulo) - parecido(a.titulo))[0] ?? (c.ondeVer ?? []).find((o) => o.ancora) ?? (c.ondeVer ?? [])[0];
    const info = ver ? paginaInfo[ver.pagina] : undefined;
    const local = ver?.ancora ? porAncora[`${ver.pagina}#${ver.ancora}`] : undefined;
    const tituloDoLocal = local?.rotulo ?? ver?.titulo ?? undefined;
    // A seção é do componente quando o nome dela lembra o dele; senão, ela fica com a página e não vira outro nome dele.
    const dele = !!local && parecido(local.rotulo) > 0;
    if (dele) daSecao.add(`${local!.pagina}#${local!.ancora}`);
    // Nome mostrado: o exportado com o nome do arquivo; senão, o que mais combina com o título da seção onde ele aparece
    // (painel-shell.tsx na seção "Contadores (Badge)" → ContadorDoPainel); senão, o primeiro.
    const radicais = new Set(preparar(tituloDoLocal ?? "").palavras.map((w) => w.radical));
    const afinidade = (nome: string) => preparar(nome).palavras.filter((w) => radicais.has(w.radical)).length;
    const principal = exportados.find((x) => x.toLowerCase() === pascal.toLowerCase())
      ?? [...exportados].sort((a, b) => afinidade(b) - afinidade(a))[0];
    // Nome mostrado: o nome que a documentação usa. O título da seção que documenta o componente, quando é o nome dele
    // (no idioma da página); senão, o nome de código em palavras. O nome de código continua na busca (nomes) e aparece
    // discreto na segunda linha, junto do arquivo.
    const legivel = nomeLegivel(principal, acentos, juntas);
    const daDoc = local && [local.rotulo, ...local.alternativos].some((tt) => mesmoNome(tt, legivel)) ? local.rotulo : null;
    const rotulo = daDoc ?? legivel;
    saida.push({
      chave: `componente:${c.nome}`, tipo: "componente", rotulo,
      alternativos: unicos([legivel, ...(dele ? [tituloDoLocal, ...(local?.alternativos ?? [])] : [])], rotulo),
      nomes: unicos([principal, ...exportados], rotulo),
      nomeDeCodigo: principal,
      arquivoNome: c.nome,
      descricao: c.quandoUsar || undefined,
      onde: info ? [info.rotulo, tituloDoLocal].filter((x, i, arr) => x && x !== rotulo && arr.indexOf(x) === i).join(" › ") : tl("Component catalog"),
      arquivo: `${c.nome}.tsx`,
      secao: info ? ver!.pagina : "catalogo", ancora: info ? ver?.ancora ?? undefined : undefined,
      ordem: ordem++,
    });
  }

  // As outras seções ficam com a página delas: o nome da seção acha a página e leva direto à seção.
  const secoesDaPagina: Record<string, SecaoDaPagina[]> = {};
  for (const sec of secoes) {
    if (daSecao.has(`${sec.pagina}#${sec.ancora}`)) continue;
    (secoesDaPagina[sec.pagina] ??= []).push({ rotulo: sec.rotulo, alternativos: sec.alternativos, ancora: sec.ancora, p: [sec.rotulo, ...sec.alternativos].map(preparar) });
  }

  return saida.map((e) => {
    const alternativos = unicos([...e.alternativos, ...[e.rotulo, ...e.alternativos].flatMap(comSinonimos)], e.rotulo);
    return {
      ...e, alternativos,
      pRotulo: preparar(e.rotulo), pAlternativos: alternativos.map(preparar), pNomes: e.nomes.map(preparar),
      pArquivo: e.arquivoNome ? preparar(e.arquivoNome) : undefined,
      pDescricao: e.descricao ? preparar(e.descricao) : undefined,
      secoes: e.tipo === "pagina" ? secoesDaPagina[e.secao] : undefined,
    };
  });
}

/* ───────────────────────── Busca ───────────────────────── */

export type Resultado = {
  entrada: Entrada;
  pontos: number;
  faixasDoRotulo: Faixa[];
  /** Quando o que correspondeu não é o nome mostrado: o outro nome (idioma, sinônimo, nome de código) ou a descrição. */
  pista?: { texto: string; faixas: Faixa[]; tipo: "nome" | "descricao" | "secao" };
  /** Quando a página foi achada pelo nome de uma das seções dela: a seção, para levar direto até ela. */
  ancora?: string;
};

// Busca por componente: no empate, o componente vem antes da página (Botão → Button antes da página Botões).
const BONUS_TIPO: Record<Tipo, number> = { componente: 10, pagina: 0 };

function buscar(indice: Entrada[], consulta: string): Resultado[] {
  const q = preparar(consulta.trim());
  if (!q.palavras.length) return [];
  const res: Resultado[] = [];
  for (const e of indice) {
    let melhor: Resultado | null = null;
    let faixasDoRotulo: Faixa[] | null = null;
    const testar = (campo: Preparado, tipo: keyof typeof PONTOS, ehRotulo: boolean, ancora?: string) => {
      const m = corresponder(campo, q);
      if (!m) return;
      if (ehRotulo) faixasDoRotulo = m.faixas;
      const base = PONTOS[tipo][m.nivel];
      if (!base) return;
      const pontos = base + BONUS_TIPO[e.tipo]; // empate: vale a ordem do menu (a visão geral vem antes dos detalhes)
      if (melhor && melhor.pontos >= pontos) return;
      melhor = ehRotulo
        ? { entrada: e, pontos, faixasDoRotulo: m.faixas }
        : { entrada: e, pontos, faixasDoRotulo: [], pista: { texto: campo.original, faixas: m.faixas, tipo: tipo === "descricao" ? "descricao" : tipo === "secao" ? "secao" : "nome" }, ancora };
    };
    testar(e.pRotulo, "rotulo", true);
    e.pAlternativos.forEach((p) => testar(p, "alternativo", false));
    e.pNomes.forEach((p) => testar(p, "nome", false));
    if (e.pArquivo) testar(e.pArquivo, "arquivo", false);
    if (e.pDescricao) testar(e.pDescricao, "descricao", false);
    e.secoes?.forEach((sec) => sec.p.forEach((p) => testar(p, "secao", false, sec.ancora)));
    // Se o próprio nome mostrado também corresponde, o destaque fica nele (sem a pista ao lado).
    if (melhor && faixasDoRotulo) melhor = { ...(melhor as Resultado), faixasDoRotulo, pista: undefined, ancora: undefined };
    if (melhor) res.push(melhor);
  }
  return res.sort((a, b) => b.pontos - a.pontos || a.entrada.ordem - b.entrada.ordem);
}

/* ───────────────────────── Destaque ───────────────────────── */

function Destacado({ texto, faixas }: { texto: string; faixas: Faixa[] }) {
  if (!faixas.length) return <>{texto}</>;
  const ordenadas = [...faixas].sort((a, b) => a[0] - b[0]);
  const partes: React.ReactNode[] = [];
  let pos = 0;
  ordenadas.forEach(([i, f], k) => {
    if (i < pos) return;
    if (i > pos) partes.push(texto.slice(pos, i));
    partes.push(<mark key={k} className="rounded-sm bg-[var(--primary-muted)] text-foreground">{texto.slice(i, f)}</mark>);
    pos = f;
  });
  if (pos < texto.length) partes.push(texto.slice(pos));
  return <>{partes}</>;
}

/** Trecho da descrição em volta da parte encontrada (a linha é curta). */
function trecho(texto: string, faixas: Faixa[]): { texto: string; faixas: Faixa[] } {
  const ini = faixas.length ? Math.min(...faixas.map((f) => f[0])) : 0;
  const corte = Math.max(0, ini - 24);
  if (corte === 0) return { texto, faixas };
  return { texto: "…" + texto.slice(corte), faixas: faixas.map(([a, b]) => [a - corte + 1, b - corte + 1] as Faixa) };
}

/** Outro nome com espaços ("3. Dica informacional", "Contadores (Badge)"): ao lado do nome mostrado vai só a parte que
 *  correspondeu ("Dica"), para não repetir o nome inteiro. Nomes de código ("AbaSaibaMais") aparecem inteiros. */
function curta(p: { texto: string; faixas: Faixa[] }): { texto: string; faixas: Faixa[] } {
  if (!/\s/.test(p.texto) || !p.faixas.length) return p;
  const ini0 = Math.min(...p.faixas.map((f) => f[0]));
  const fim0 = Math.max(...p.faixas.map((f) => f[1]));
  // A palavra inteira ("depoi" mostra "depoimento", com o trecho digitado em destaque).
  let ini = ini0, fim = fim0;
  while (ini > 0 && /[\p{L}\d]/u.test(p.texto[ini - 1])) ini--;
  while (fim < p.texto.length && /[\p{L}\d]/u.test(p.texto[fim])) fim++;
  const texto = p.texto.slice(ini, fim);
  return { texto, faixas: [[ini0 - ini, fim0 - ini]] };
}

/* ───────────────────────── A janela de busca ───────────────────────── */

export function BuscaDoSite({
  aberta, aoMudar, menu, tl, ptLabels, aoEscolher,
}: {
  aberta: boolean;
  aoMudar: (aberta: boolean) => void;
  menu: GrupoDoMenu[];
  tl: (label: string) => string;
  ptLabels: Record<string, string>;
  aoEscolher: (secao: string, ancora?: string) => void;
}) {
  const { t, lang } = useI18n();
  const [consulta, setConsulta] = useState("");
  const [selecionado, setSelecionado] = useState("");
  const [catalogo, setCatalogo] = useState<Catalogo | null>(null);

  // O catálogo (catalogo.json, gerado pelo scripts/gerar-catalogo.mjs) só é baixado na primeira vez que a busca abre.
  useEffect(() => {
    if (!aberta || catalogo) return;
    let vivo = true;
    import("../../catalogo.json").then((m) => { if (vivo) setCatalogo((m.default ?? m) as Catalogo); }).catch(() => {});
    return () => { vivo = false; };
  }, [aberta, catalogo]);

  useEffect(() => { if (aberta) setConsulta(""); }, [aberta]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const indice = useMemo(() => montarIndice(menu, tl, ptLabels, catalogo, lang === "en"), [menu, catalogo, lang]);
  const resultados = useMemo(() => buscar(indice, consulta), [indice, consulta]);
  const semConsulta = !consulta.trim();
  const paginas = useMemo(() => indice.filter((e) => e.tipo === "pagina"), [indice]);
  const paginasPorGrupo = useMemo(() => {
    const m = new Map<string, Entrada[]>();
    for (const p of paginas) { const g = p.grupoDoMenu ?? ""; if (!m.has(g)) m.set(g, []); m.get(g)!.push(p); }
    return [...m.entries()];
  }, [paginas]);

  // O primeiro resultado (a correspondência mais exata) fica selecionado: Enter já abre.
  const primeiro = semConsulta ? paginas[0]?.chave : resultados[0]?.entrada.chave;
  useEffect(() => { setSelecionado(primeiro ?? ""); }, [primeiro, consulta]);

  // A navegação acontece depois que a janela fecha (a página volta a rolar e o foco não volta ao botão da busca).
  const [destino, setDestino] = useState<{ secao: string; ancora?: string } | null>(null);
  const ir = (secao: string, ancora?: string) => { setDestino({ secao, ancora }); aoMudar(false); };
  const escolher = (e: Entrada, ancora?: string) => ir(e.secao, ancora ?? e.ancora);

  const total = semConsulta ? paginas.length : resultados.length;
  const palavraResultados = (n: number) => (n === 1 ? t("result", "resultado") : t("results", "resultados"));

  const linha = (e: Entrada, r?: Resultado) => {
    const pista = r?.pista && (r.pista.tipo === "descricao" ? trecho(r.pista.texto, r.pista.faixas) : r.pista.tipo === "secao" ? r.pista : curta(r.pista));
    return (
      <CommandItem
        key={e.chave}
        value={e.chave}
        onSelect={() => escolher(e, r?.ancora)}
        className={CLASSE_DA_LINHA}
      >
        <span className="min-w-0 flex-1">
          <span className="block truncate text-body-sm font-medium text-foreground">
            <Destacado texto={e.rotulo} faixas={r?.faixasDoRotulo ?? []} />
            {pista && r?.pista?.tipo !== "descricao" && (
              <span data-pista className="ml-2 font-normal text-muted-foreground">
                (<Destacado texto={pista.texto} faixas={pista.faixas} />)
              </span>
            )}
          </span>
          {pista && r?.pista?.tipo === "descricao" ? (
            <span className="block truncate text-caption text-muted-foreground"><Destacado texto={pista.texto} faixas={pista.faixas} /></span>
          ) : (
            <span className="block truncate text-caption text-muted-foreground">
              {[e.tipo === "pagina" ? t("Page", "Página") : "", e.onde, e.nomeDeCodigo, e.arquivo].filter(Boolean).join(" · ")}
            </span>
          )}
        </span>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50" aria-hidden />
      </CommandItem>
    );
  };

  return (
    <Dialog open={aberta} onOpenChange={aoMudar}>
      <DialogContent
        aria-describedby="busca-do-site-descricao"
        onCloseAutoFocus={(ev) => {
          if (!destino) return;
          ev.preventDefault();
          const d = destino;
          setDestino(null);
          aoEscolher(d.secao, d.ancora);
        }}
        className="top-[12vh] translate-y-0 gap-0 overflow-hidden bg-popover p-0 text-popover-foreground sm:max-w-xl"
      >
        <DialogTitle className="sr-only">{t("Search the design system", "Buscar no design system")}</DialogTitle>
        <DialogDescription id="busca-do-site-descricao" className="sr-only">
          {t(
            "Type the name of a component or page. Use the arrows to move through the results and Enter to open one.",
            "Digite o nome de um componente ou de uma página. Use as setas para andar pelos resultados e Enter para abrir.",
          )}
        </DialogDescription>
        <Command
          shouldFilter={false}
          loop
          value={selecionado}
          onValueChange={setSelecionado}
          className="rounded-none bg-transparent **:data-[slot=command-input-wrapper]:h-14 **:data-[slot=command-input-wrapper]:gap-3 **:data-[slot=command-input-wrapper]:border-border **:data-[slot=command-input-wrapper]:pl-4 **:data-[slot=command-input-wrapper]:pr-14 [&_[data-slot=command-input-wrapper]_svg]:opacity-100 [&_[data-slot=command-input-wrapper]_svg]:text-muted-foreground"
        >
          <CommandInput
            value={consulta}
            onValueChange={setConsulta}
            placeholder={t("Search components and pages…", "Buscar componentes e páginas…")}
            aria-label={t("Search components and pages", "Buscar componentes e páginas")}
            className="h-full text-body-sm text-foreground"
          />
          {!semConsulta && resultados.length === 0 && (
            /* Estado vazio do DS: só informa, então o ícone fica na base cinza clara (informativo) */
            <EstadoVazio
              role="status"
              tamanho="sm"
              nivel={3}
              className="px-4 pb-2"
              icone={<Search />}
              titulo={t(`Nothing found for “${consulta.trim()}”`, `Nada encontrado para “${consulta.trim()}”`)}
              descricao={t(
                "Check the spelling or try a shorter word, such as “tab”, “button” or “card”. You can also browse every component in the catalog.",
                "Confira a grafia ou tente uma palavra mais curta, como “aba”, “botão” ou “card”. Você também pode ver todos os componentes no catálogo.",
              )}
            />
          )}
          <CommandList className="max-h-[min(60vh,28rem)] scroll-pt-10 scroll-pb-2 px-2 pt-0 pb-2">
            {semConsulta ? (
              paginasPorGrupo.map(([grupo, itens], i) => (
                <CommandGroup key={grupo} heading={tituloDoGrupo(grupo, itens.length, palavraResultados(itens.length))} className={cn(CLASSE_DO_GRUPO, i > 0 && DIVISAO_ENTRE_GRUPOS)}>
                  {itens.map((e) => linha(e))}
                </CommandGroup>
              ))
            ) : resultados.length === 0 ? (
              <>
                {/* Sem resultado: a mensagem fica acima da lista e a lista oferece o catálogo */}
                <CommandGroup className="p-0 pt-2">
                  <CommandItem
                    value="sugestao:catalogo"
                    onSelect={() => ir("catalogo")}
                    className={CLASSE_DA_LINHA}
                  >
                    <span className="min-w-0 flex-1 truncate text-body-sm font-medium text-foreground">{tl("Component catalog")}</span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50" aria-hidden />
                  </CommandItem>
                </CommandGroup>
              </>
            ) : (
              /* Uma lista só, sem grupos: do mais exato ao menos exato */
              <CommandGroup className="p-0 pt-2">
                {resultados.map((r) => linha(r.entrada, r))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
        <div className="flex items-center justify-between gap-4 border-t border-border bg-muted/40 px-4 py-2 text-caption text-muted-foreground">
          <span aria-live="polite">
            {semConsulta
              ? t(`${total} pages`, `${total} páginas`)
              : total === 1 ? t("1 result", "1 resultado") : t(`${total} results`, `${total} resultados`)}
          </span>
          <span className="hidden sm:inline">{t("↑ ↓ to move · Enter to open · Esc to close", "↑ ↓ para andar · Enter para abrir · Esc para fechar")}</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
