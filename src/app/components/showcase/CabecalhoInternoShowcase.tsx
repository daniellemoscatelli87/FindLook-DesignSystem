import React, { useState } from "react";
import { Award, ClipboardList, Download, FileSpreadsheet, LayoutList, Plus, Trash2 } from "lucide-react";
import { IlustracaoEstrela } from "../ui/ilustracao-estrela";
import { useI18n } from "../../i18n";
import { CabecalhoDaPagina, AbasDaPagina } from "../ui/painel-cabecalho";
import { SectionHeader } from "./shared/SectionHeader";
import { Mono } from "./shared/Guidance";
import {
  PartesDoComponente, TextoDaParte, MolduraDoExemplo, ContextosDeUso, AnatomiaInterativa, TabelaDeAtributos, ListaVerificada,
  TabelaDeCombinacoes, BoasPraticas,
} from "./shared/DocDeComponente";
import { useSecoesDoCabecalhoDaPagina } from "./shared/CabecalhoDaPaginaDocs";
import { SecaoCabecalhoComIlustracao } from "./AberturaDeDesempenho";
import { SecaoPaginaComAbasECards } from "./OverlaysShowcase";

/*
 * Página Componentes › Estrutura de página › Cabeçalho interno: o CabecalhoDaPagina, nas variações Padrão e Temático
 * (com ilustração), com as 12 partes das páginas de componente. Nomes e dados dos exemplos são fictícios.
 */

/** Ilustração de exemplo: a IlustracaoEstrela do DS, decorativa. */
function IlustracaoDeExemplo({ tamanho = 160 }: { tamanho?: number }) {
  return <IlustracaoEstrela tamanho={tamanho} />;
}

function useTextos() {
  const { t } = useI18n();
  return {
    textos: {
      maisAcoes: t("Mais ações", "Mais ações"), voltarPara: t("Voltar para", "Voltar para"), acoesDaPagina: t("Ações da página", "Ações da página"),
      cancelar: t("Cancelar", "Cancelar"), niveisAnteriores: t("Níveis anteriores", "Níveis anteriores"),
    },
    trilha: [{ rotulo: t("Painel", "Painel"), href: "#painel" }, { rotulo: t("Itens do catálogo", "Itens do catálogo") }],
    trilhaPrograma: [{ rotulo: t("Painel", "Painel"), href: "#painel" }, { rotulo: t("Programa Destaque", "Programa Destaque") }],
  };
}

function ExemploPadrao({ completo = true }: { completo?: boolean }) {
  const { t } = useI18n();
  const x = useTextos();
  const [aba, setAba] = useState("todos");
  return (
    <div className="bg-background p-4 sm:p-6" onClickCapture={(e) => { if ((e.target as HTMLElement).closest("a[href^='#']")) e.preventDefault(); }}>
      <CabecalhoDaPagina
        nivel={3}
        modo="computador"
        barraNoCelular={false}
        trilha={x.trilha}
        preTitulo={t("Catálogo", "Catálogo")}
        titulo={t("Itens do **catálogo**", "Itens do **catálogo**")}
        descricao={t("Todos os itens cadastrados, com preço e estoque.", "Todos os itens cadastrados, com preço e estoque.")}
        acaoPrincipal={{ rotulo: t("Novo item", "Novo item"), icone: <Plus aria-hidden /> }}
        maisAcoes={completo ? [
          { rotulo: t("Exportar lista", "Exportar lista"), icone: <Download aria-hidden />, onSelect: () => {} },
          { rotulo: t("Importar planilha", "Importar planilha"), icone: <FileSpreadsheet aria-hidden />, onSelect: () => {} },
          { rotulo: t("Excluir rascunhos", "Excluir rascunhos"), icone: <Trash2 aria-hidden />, destrutiva: true, onSelect: () => {} },
        ] : undefined}
        abas={completo ? (
          <AbasDaPagina idBase="cab-interno-exemplo" rotulo={t("Listas de itens (exemplo)", "Listas de itens (exemplo)")} valor={aba} onChange={setAba}
            abas={[{ valor: "todos", rotulo: t("Todos", "Todos") }, { valor: "ativos", rotulo: t("Ativos", "Ativos") }, { valor: "rascunhos", rotulo: t("Rascunhos", "Rascunhos") }]} />
        ) : undefined}
        textos={{ ...x.textos, trilha: t("Trilha (exemplo padrão)", "Trilha (exemplo padrão)") }}
      />
    </div>
  );
}

function ExemploTematico({ fundo = "suave", comAcoes = true, semTrilha = false, idDoTitulo }: { fundo?: "suave" | "pagina" | "nenhum"; comAcoes?: boolean; semTrilha?: boolean; idDoTitulo?: string }) {
  const { t } = useI18n();
  const x = useTextos();
  const [aba, setAba] = useState("visao");
  return (
    <div data-destino-da-barra className="relative isolate overflow-hidden bg-background p-4 pb-28 sm:p-6 [transform:translateZ(0)]" onClickCapture={(e) => { if ((e.target as HTMLElement).closest("a[href^='#']")) e.preventDefault(); }}>
      <CabecalhoDaPagina
        nivel={3}
        idDoTitulo={idDoTitulo}
        trilha={semTrilha ? undefined : x.trilhaPrograma}
        preTitulo={t("Reconhecimento", "Reconhecimento")}
        titulo={t("Programa **Destaque**", "Programa **Destaque**")}
        subtitulo={<>{t("Seu desempenho, de ", "Seu desempenho, de ")}<strong>{t("forma simples e clara", "forma simples e clara")}</strong>.</>}
        descricao={t("Veja sua nota e o que fazer para subir de nível.", "Veja sua nota e o que fazer para subir de nível.")}
        ilustracao={<IlustracaoDeExemplo />}
        fundo={fundo}
        acaoPrincipal={comAcoes ? { rotulo: t("Ver critérios", "Ver critérios"), icone: <ClipboardList aria-hidden /> } : undefined}
        abas={comAcoes ? (
          <AbasDaPagina idBase={`cab-tematico-${fundo}`} rotulo={t("Seções do programa (exemplo)", "Seções do programa (exemplo)")} valor={aba} onChange={setAba}
            abas={[{ valor: "visao", rotulo: t("Visão geral", "Visão geral") }, { valor: "criterios", rotulo: t("Critérios", "Critérios") }, { valor: "historico", rotulo: t("Histórico", "Histórico") }]} />
        ) : undefined}
        textos={{ ...x.textos, trilha: t(`Trilha (exemplo temático, ${fundo})`, `Trilha (exemplo temático, ${fundo})`) }}
      />
    </div>
  );
}

export function CabecalhoInternoShowcase() {
  const { t } = useI18n();
  const s = useSecoesDoCabecalhoDaPagina("fl");
  return (
    <div id="cabecalho-interno" className="scroll-mt-32 pb-16">
      <SectionHeader
        title={t("Cabeçalho interno", "Cabeçalho interno")}
        description={t("A abertura de toda tela depois do login: onde a pessoa está, para que serve a página e as ações dela. Duas variações: Padrão e Temático (com ilustração).", "A abertura de toda tela depois do login: onde a pessoa está, para que serve a página e as ações dela. Duas variações: Padrão e Temático (com ilustração).")}
      />
      <PartesDoComponente
        prefixo="cabecalho-interno"
        partes={{
          "visao-geral": (
            <>
              <TextoDaParte>
                <p>{t("O cabeçalho interno abre cada tela da área logada, logo abaixo do header global e ao lado do menu lateral. Fica no fundo da página, fora de qualquer card, e tem três níveis: em cima, a trilha (só quando a página fica dentro de outra); no meio, pré-título, título, frase de apoio e descrição, sempre com pré-título, título e descrição; embaixo, as abas da página. No padrão, as ações ficam à direita, alinhadas ao pré-título; no temático, na linha da trilha ou, sem trilha, logo abaixo do texto.", "O cabeçalho interno abre cada tela da área logada, logo abaixo do header global e ao lado do menu lateral. Fica no fundo da página, fora de qualquer card, e tem três níveis: em cima, a trilha (só quando a página fica dentro de outra); no meio, pré-título, título, frase de apoio e descrição, sempre com pré-título, título e descrição; embaixo, as abas da página. No padrão, as ações ficam à direita, alinhadas ao pré-título; no temático, na linha da trilha ou, sem trilha, logo abaixo do texto.")}</p>
                <p>{t("Um componente só, o CabecalhoDaPagina, com a mesma hierarquia tipográfica nas duas variações: a Temática só acrescenta uma ilustração à direita, sobre um degradê da marca.", "Um componente só, o CabecalhoDaPagina, com a mesma hierarquia tipográfica nas duas variações: a Temática só acrescenta uma ilustração à direita, sobre um degradê da marca.")} <Mono>ui/painel-cabecalho.tsx</Mono></p>
              </TextoDaParte>
              <div className="grid grid-cols-1 gap-6">
                <MolduraDoExemplo rotulo={t("Padrão", "Padrão")}><ExemploPadrao /></MolduraDoExemplo>
                <MolduraDoExemplo rotulo={t("Temático", "Temático")}><ExemploTematico /></MolduraDoExemplo>
              </div>
            </>
          ),
          contextos: (
            <ContextosDeUso
              usar={[
                { icone: <LayoutList />, titulo: t("Padrão: telas de trabalho", "Padrão: telas de trabalho"), texto: t("Listas, formulários, configurações e relatórios: a pessoa veio fazer algo.", "Listas, formulários, configurações e relatórios: a pessoa veio fazer algo.") },
                { icone: <Award />, titulo: t("Temático: telas que acolhem", "Temático: telas que acolhem"), texto: t("Reconhecimento, programa, conquista: explicar antes dos números.", "Reconhecimento, programa, conquista: explicar antes dos números.") },
              ]}
              naoUsar={[
                t("Páginas públicas: elas abrem com o hero (Estrutura de página › Hero).", "Páginas públicas: elas abrem com o hero (Estrutura de página › Hero)."),
                t("Dentro de cards ou janelas: o card tem o cabeçalho dele.", "Dentro de cards ou janelas: o card tem o cabeçalho dele."),
                t("Temático em telas de lista ou formulário: lá, o Padrão.", "Temático em telas de lista ou formulário: lá, o Padrão."),
              ]}
            />
          ),
          anatomia: (
            <AnatomiaInterativa largo
              rotulo={t("Temático (tem todas as partes)", "Temático (tem todas as partes)")}
              exemplo={<ExemploTematico idDoTitulo="cabecalho-interno-anatomia-titulo-exemplo" />}
              partes={[
                { nome: t("Trilha", "Trilha"), descricao: t("Nível 1, à esquerda: o caminho até a página; o último nível é a página.", "Nível 1, à esquerda: o caminho até a página; o último nível é a página."), seletor: '[data-slot="cabecalho-da-pagina-topo"] nav' },
                { nome: t("Ações", "Ações"), descricao: t("Nível 1, à direita: no máximo dois botões; a principal na ponta.", "Nível 1, à direita: no máximo dois botões; a principal na ponta."), seletor: '[data-slot="acoes-da-pagina"]' },
                { nome: t("Pré-título", "Pré-título"), descricao: t("Nível 2: módulo, categoria ou saudação, na cor da marca.", "Nível 2: módulo, categoria ou saudação, na cor da marca."), seletor: '[data-slot="pre-titulo"]' },
                { nome: t("Título", "Título"), descricao: t("Nível 2: o nome da página; um trecho pode ficar em destaque.", "Nível 2: o nome da página; um trecho pode ficar em destaque."), seletor: "#cabecalho-interno-anatomia-titulo-exemplo" },
                { nome: t("Frase de apoio", "Frase de apoio"), descricao: t("Nível 2, Temático: uma frase, com <strong> num trecho.", "Nível 2, Temático: uma frase, com <strong> num trecho."), seletor: '[data-slot="subtitulo-da-pagina"]' },
                { nome: t("Descrição", "Descrição"), descricao: t("Nível 2: uma ou duas frases, até 65 caracteres por linha.", "Nível 2: uma ou duas frases, até 65 caracteres por linha."), seletor: '[data-slot="descricao-da-pagina"]' },
                { nome: t("Ilustração", "Ilustração"), descricao: t("Temático: à direita, sobre o degradê da marca.", "Temático: à direita, sobre o degradê da marca."), seletor: '[data-slot="lugar-da-ilustracao"]' },
                { nome: t("Abas", "Abas"), descricao: t("Nível 3: as abas sublinhadas da página.", "Nível 3: as abas sublinhadas da página."), seletor: '[data-slot="abas-da-pagina-lugar"]' },
              ]}
            />
          ),
          atributos: (
            <TabelaDeAtributos
              legenda={t("Atributos do cabeçalho interno", "Atributos do cabeçalho interno")}
              atributos={[
                { prop: "titulo", nome: t("Título", "Título"), uso: "obrigatorio", descricao: t("Texto (** ** destaca um trecho) ou um elemento (uma marca).", "Texto (** ** destaca um trecho) ou um elemento (uma marca).") },
                { prop: "trilha", nome: t("Trilha", "Trilha"), uso: "obrigatorio", descricao: t("Da página mais alta até a atual. Sem ela, só a página atual.", "Da página mais alta até a atual. Sem ela, só a página atual.") },
                { prop: "nomeDaPagina", nome: t("Nome da página", "Nome da página"), uso: "condicional", descricao: t("Quando o título é um elemento: o nome em texto para a trilha.", "Quando o título é um elemento: o nome em texto para a trilha.") },
                { prop: "preTitulo", nome: t("Pré-título", "Pré-título"), uso: "opcional", descricao: t("Módulo, categoria ou saudação.", "Módulo, categoria ou saudação.") },
                { prop: "subtitulo", nome: t("Frase de apoio", "Frase de apoio"), uso: "opcional", descricao: t("Uma frase abaixo do título (principalmente no Temático).", "Uma frase abaixo do título (principalmente no Temático).") },
                { prop: "descricao", nome: t("Descrição", "Descrição"), uso: "opcional", descricao: t("Uma ou duas frases.", "Uma ou duas frases.") },
                { prop: "ilustracao", nome: t("Ilustração", "Ilustração"), uso: "opcional", descricao: t("Liga a variação Temática.", "Liga a variação Temática.") },
                { prop: "fundo", nome: t("Fundo", "Fundo"), uso: "condicional", descricao: t("Com ilustração: \"suave\", \"pagina\" ou \"nenhum\".", "Com ilustração: \"suave\", \"pagina\" ou \"nenhum\"."), padrao: "suave" },
                { prop: "acaoPrincipal", nome: t("Ação principal", "Ação principal"), uso: "opcional", descricao: t("Botão cheio, na ponta.", "Botão cheio, na ponta.") },
                { prop: "acaoSecundaria", nome: t("Ação secundária", "Ação secundária"), uso: "opcional", descricao: t("Entra em \"Mais ações\" quando há três.", "Entra em \"Mais ações\" quando há três.") },
                { prop: "maisAcoes", nome: t("Mais ações", "Mais ações"), uso: "opcional", descricao: t("Ações a mais; as destrutivas por último, com confirmação.", "Ações a mais; as destrutivas por último, com confirmação.") },
                { prop: "abas", nome: t("Abas", "Abas"), uso: "opcional", descricao: t("AbasDaPagina, logo abaixo.", "AbasDaPagina, logo abaixo.") },
                { prop: "modo", nome: t("Desenho", "Desenho"), uso: "opcional", descricao: t("\"computador\" ou \"compacto\" fixam um desenho (demonstrações).", "\"computador\" ou \"compacto\" fixam um desenho (demonstrações)."), padrao: "auto" },
                { prop: "nivel", nome: t("Nível do título", "Nível do título"), uso: "opcional", descricao: t("2 ou 3 quando a página já tem um h1.", "2 ou 3 quando a página já tem um h1."), padrao: "1" },
                { prop: "componenteDeLink", nome: t("Link do roteador", "Link do roteador"), uso: "condicional", descricao: t("Em produto com roteador próprio.", "Em produto com roteador próprio.") },
              ]}
            />
          ),
          variacoes: (
            <div className="space-y-10">
              <div className="space-y-6">
                <SectionHeader title={t("Padrão", "Padrão")} description={t("Para telas de trabalho: listas, formulários, configurações e relatórios.", "Para telas de trabalho: listas, formulários, configurações e relatórios.")} />
                {s.variacoes}
              </div>
              <div className="space-y-6">
                <SectionHeader title={t("Temático", "Temático")} description={t("O mesmo cabeçalho com ilustração. Três fundos: suave (padrão), página e nenhum.", "O mesmo cabeçalho com ilustração. Três fundos: suave (padrão), página e nenhum.")} />
                <MolduraDoExemplo rotulo={t("Fundo suave: degradê atrás da ilustração", "Fundo suave: degradê atrás da ilustração")}><ExemploTematico fundo="suave" comAcoes={false} /></MolduraDoExemplo>
                <MolduraDoExemplo rotulo={t("Fundo página: o degradê se espalha pela largura e desce por trás dos primeiros cards", "Fundo página: o degradê se espalha pela largura e desce por trás dos primeiros cards")}><ExemploTematico fundo="pagina" comAcoes={false} /></MolduraDoExemplo>
                <MolduraDoExemplo rotulo={t("Sem fundo", "Sem fundo")}><ExemploTematico fundo="nenhum" comAcoes={false} /></MolduraDoExemplo>
                <MolduraDoExemplo rotulo={t("Aberto pelo menu: sem trilha, o botão fica logo abaixo do texto (no computador)", "Aberto pelo menu: sem trilha, o botão fica logo abaixo do texto (no computador)")}><ExemploTematico semTrilha /></MolduraDoExemplo>
              </div>
            </div>
          ),
          combinacoes: (
            <div className="space-y-10">
              <TabelaDeCombinacoes
                combinacoes={[
                  { nome: t("Mínimo", "Mínimo"), atributos: ["trilha", "titulo"], quando: t("Páginas simples, sem ação.", "Páginas simples, sem ação.") },
                  { nome: t("Tela de trabalho", "Tela de trabalho"), atributos: ["trilha", "titulo", "descricao", "acaoPrincipal", "maisAcoes"], quando: t("Listas e cadastros.", "Listas e cadastros.") },
                  { nome: t("Com abas", "Com abas"), atributos: ["trilha", "titulo", "abas"], quando: t("Visões do mesmo conteúdo.", "Visões do mesmo conteúdo.") },
                  { nome: t("Temático", "Temático"), atributos: ["trilha", "titulo", "subtitulo", "descricao", "ilustracao", "fundo"], quando: t("Páginas de reconhecimento e de programa.", "Páginas de reconhecimento e de programa.") },
                ]}
              />
              {s.tabelaDasAcoes}
            </div>
          ),
          estados: <div className="space-y-10">{s.ajuste}{s.tabelaDosEstados}</div>,
          responsividade: (
            <div className="space-y-10">
              {s.celular}
              {s.tabelaDasPartes}
              <ListaVerificada itens={[
                t("Temático, pela largura do cabeçalho: abaixo de 576 px, a ilustração vai para cima do texto, centralizada e 20% menor.", "Temático, pela largura do cabeçalho: abaixo de 576 px, a ilustração vai para cima do texto, centralizada e 20% menor."),
                t("Temático, de 576 a 767 px: a ilustração à direita, com até 40% da largura.", "Temático, de 576 a 767 px: a ilustração à direita, com até 40% da largura."),
                t("Temático, a partir de 768 px: a ilustração no tamanho dela.", "Temático, a partir de 768 px: a ilustração no tamanho dela."),
                t("Temático: o título fica na mesma distância da trilha que no Padrão; o texto e a ilustração começam na mesma altura.", "Temático: o título fica na mesma distância da trilha que no Padrão; o texto e a ilustração começam na mesma altura."),
              ]} />
            </div>
          ),
          acessibilidade: (
            <div className="space-y-6">
              {s.tabelaDeAcessibilidade}
              <ListaVerificada itens={[
                t("Temático: ilustração só decorativa tem alt vazio; se tiver texto escrito, o alt repete esse texto.", "Temático: ilustração só decorativa tem alt vazio; se tiver texto escrito, o alt repete esse texto."),
                t("Título em elemento (uma marca): passe nomeDaPagina para a trilha e os leitores de tela terem o nome em texto.", "Título em elemento (uma marca): passe nomeDaPagina para a trilha e os leitores de tela terem o nome em texto."),
              ]} />
            </div>
          ),
          "boas-praticas": (
            <div className="space-y-6">
              <BoasPraticas faca={s.faca} naoFaca={s.naoFaca} />
              <BoasPraticas
                faca={[
                  t("Temático: uma ilustração só, com fundo transparente.", "Temático: uma ilustração só, com fundo transparente."),
                  t("Temático com o fundo \"pagina\": ponha isolate e overflow-x: hidden na área em volta.", "Temático com o fundo \"pagina\": ponha isolate e overflow-x: hidden na área em volta."),
                ]}
                naoFaca={[
                  t("Usar a variação Temática em telas de lista, formulário ou configuração.", "Usar a variação Temática em telas de lista, formulário ou configuração."),
                  t("Mudar o tamanho do título na variação Temática: a hierarquia é a mesma nas duas.", "Mudar o tamanho do título na variação Temática: a hierarquia é a mesma nas duas."),
                ]}
              />
            </div>
          ),
          exemplos: <div className="space-y-16">{s.completo}{s.maisAcoes}<SecaoCabecalhoComIlustracao /><SecaoPaginaComAbasECards /></div>,
          especificacoes: (
            <ListaVerificada colunas={1} itens={[
              t("Título: Heading tamanho \"page\" (--text-h2, --text-h1 a partir de 640 px), o mesmo nas duas variações.", "Título: Heading tamanho \"page\" (--text-h2, --text-h1 a partir de 640 px), o mesmo nas duas variações."),
              t("Pré-título --text-body (--text-body-lg a partir de 640 px) em --primary-text; frase de apoio --text-subtitle; descrição --text-body em --muted-foreground.", "Pré-título --text-body (--text-body-lg a partir de 640 px) em --primary-text; frase de apoio --text-subtitle; descrição --text-body em --muted-foreground."),
              t("Espaços: 24 px da primeira linha até o título; 12 px do título à descrição; 24 px até as abas.", "Espaços: 24 px da primeira linha até o título; 12 px do título à descrição; 24 px até as abas."),
              t("Padrão: ações alinhadas ao pré-título. Temático: trilha a pelo menos 60 px das ações.", "Padrão: ações alinhadas ao pré-título. Temático: trilha a pelo menos 60 px das ações."),
              t("Degradê do Temático com --primary-muted; entrada subindo 8 px com --duration-slow, desligada com movimento reduzido.", "Degradê do Temático com --primary-muted; entrada subindo 8 px com --duration-slow, desligada com movimento reduzido."),
            ]} />
          ),
        }}
      />
    </div>
  );
}
