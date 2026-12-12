import React, { useState } from "react";
import { ExternalLink, Mail, Save, Search, Store } from "lucide-react";
import { SectionHeader } from "./shared/SectionHeader";
import { DataTable, DoDont, Mono, Panel, SubTitle } from "./shared/Guidance";
import { Campo, CampoDeCnpj, MensagemDeErro, cnpjValido } from "../ui/campo";
import { CampoDeBusca } from "../ui/campo-de-busca";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { GrupoDeOpcoes, LinhaDeInterruptor } from "../ui/grupo-de-opcoes";
import { ChipFiltravel } from "../ui/chip-filtravel";
import { SeletorDeQuantidade } from "../ui/seletor-de-quantidade";
import { CaixaDeCodigo } from "../ui/caixa-de-codigo";
import { BotaoDeEnvio, useEstadoDoEnvio } from "../ui/botao-de-envio";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { CampoDeEndereco, type SugestaoDeEndereco } from "../ui/campo-de-endereco";
import { GradeDeCampos } from "../ui/cadastro-lojista";
import { SecaoCamposComAfixo, SecaoEscolhaOrdenada, SecaoEscalaDeNotas } from "./shared/LacunasDocs";
import { SecaoCaixaDeConsentimento } from "./shared/SecaoCaixaDeConsentimento";
import { SecaoCampoComBotao } from "./shared/SecaoCampoComBotao";
import { SecaoItemMarcavel } from "./shared/PecasDoProdutoDocs";
import { SecaoListaDeOpcoes } from "./shared/SecaoListaDeOpcoes";
import { SecaoCamposComFormato, SecaoEspacoEntreCampos } from "./shared/SecaoCamposDeFormulario";

/* Campos e formulários: o campo padrão e as peças de formulário que o produto montava à mão. */

/* Exemplo do CampoDeEndereco sem chamar serviço nenhum: uma lista de exemplo filtrada, com uma espera de 400 ms para
   mostrar o "Procurando…". No produto, passe a busca de verdade (por exemplo, buscaNoPhoton()). */
const ENDERECOS_DE_EXEMPLO: SugestaoDeEndereco[] = [
  { id: "1", titulo: "Rua XV de Novembro, 700", linha: "Centro, Curitiba - PR, 80020-310" },
  { id: "2", titulo: "Rua Comendador Araújo, 143", linha: "Centro, Curitiba - PR, 80420-000" },
  { id: "3", titulo: "Avenida Sete de Setembro, 2775", linha: "Rebouças, Curitiba - PR, 80230-010" },
  { id: "4", titulo: "Rua Mateus Leme, 1200", linha: "Centro Cívico, Curitiba - PR, 80530-010" },
  { id: "5", titulo: "Praça Tiradentes", linha: "Centro, Curitiba - PR" },
];
const semAcento = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function buscaDeExemplo(texto: string, sinal: AbortSignal) {
  return new Promise<SugestaoDeEndereco[]>((resolve, reject) => {
    const id = window.setTimeout(() => resolve(ENDERECOS_DE_EXEMPLO.filter((e) => semAcento(`${e.titulo} ${e.linha}`).includes(semAcento(texto)))), 400);
    sinal.addEventListener("abort", () => { window.clearTimeout(id); reject(new DOMException("cancelado", "AbortError")); });
  });
}
function DemoEndereco() {
  const [valor, setValor] = useState("");
  return (
    <div className="max-w-xl">
      <CampoDeEndereco
        rotulo="Endereço"
        valor={valor}
        onValorChange={setValor}
        buscar={buscaDeExemplo}
        placeholder="Pesquise o endereço ou o nome do local"
        ajuda="Confira o número e acrescente o complemento, se precisar. Exemplo: digite “rua” ou “centro”."
      />
    </div>
  );
}

function CamposShowcaseBase() {
  const [data, setData] = useState<Date | undefined>(new Date(2026, 10, 27));
  const [email, setEmail] = useState("ana@");
  const [busca, setBusca] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [descricao, setDescricao] = useState("Vestido midi de linho, com botões na frente e bolsos.");
  const [categorias, setCategorias] = useState<string[]>(["Feminino"]);
  const [novas, setNovas] = useState(true);
  const [aviso, setAviso] = useState(false);
  const [qtd, setQtd] = useState(2);
  const [qtdG, setQtdG] = useState(0);
  const salvar = useEstadoDoEnvio(() => new Promise((r) => setTimeout(r, 1200)));
  const falhar = useEstadoDoEnvio(() => new Promise((_, rej) => setTimeout(rej, 1200)));
  const alternar = (c: string) => setCategorias((l) => (l.includes(c) ? l.filter((x) => x !== c) : [...l, c]));
  const erroEmail = email.includes("@") && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? null : "Confira o e-mail: use o formato nome@exemplo.com.";

  return (
    <div className="space-y-16 pb-16">
      <section id="campo-padrao" className="scroll-mt-32 space-y-6">
        <SectionHeader
          title="Campo (o campo padrão)"
          description="Um campo só para todo o produto: rótulo visível em cima, ajuda embaixo e, com erro, a mensagem com ícone no lugar da ajuda. O CampoDoCadastro do cadastro do lojista é este mesmo componente. 44 px de altura no toque, 40 px no computador."
        />
        <Panel className="p-6 sm:p-8">
          <GradeDeCampos>
            <Campo rotulo="Nome da loja" obrigatorio icone={<Store />} placeholder="Ateliê Aurora" ajuda="Como aparece para quem procura." />
            <CampoDeCnpj rotulo="CNPJ" valor={cnpj} onValorChange={setCnpj} erro={cnpj.length === 18 && !cnpjValido(cnpj) ? "Confira o CNPJ: os números não batem." : null} ajuda="Só números; a máscara entra sozinha." />
            <Campo rotulo="E-mail" type="email" icone={<Mail />} value={email} onChange={(e) => setEmail(e.target.value)} erro={erroEmail} />
            <Campo rotulo="Senha" type="password" autoComplete="new-password" ajuda="Use pelo menos 8 caracteres." />
            <Campo rotulo="Instagram" opcional placeholder="@sualoja" />
          </GradeDeCampos>
        </Panel>
        <DataTable
          head={["Prop", "O que faz"]}
          rows={[
            [<Mono>rotulo · ajuda · erro</Mono>, "Rótulo visível; ajuda embaixo; o erro substitui a ajuda e liga aria-invalid."],
            [<Mono>obrigatorio</Mono>, "Põe \" *\" no rótulo e required (o aviso \"Campo(s) marcado(s) com (*) são obrigatório(s).\" fica no topo do formulário). Aqui, opcional escreve \"(opcional)\"."],
            [<Mono>children</Mono>, "Função que recebe { id, aria-invalid, aria-describedby, required } para outro controle do DS (Textarea, Select, PasswordInput)."],
            [<Mono>icone</Mono>, "Ícone de 16 px dentro do campo, à esquerda."],
            [<Mono>type="password"</Mono>, "Botão Mostrar senha / Ocultar senha (44 px no toque)."],
            [<Mono>acaoDoRotulo · depois · inteiro</Mono>, "Link à direita do rótulo, conteúdo logo abaixo do campo e linha inteira na GradeDeCampos."],
          ]}
        />
        <DoDont
          dos={["Escreva o erro dizendo como corrigir.", "Agrupe campos curtos com a GradeDeCampos (dois por linha só quando cabem)."]}
          donts={["Usar o texto de exemplo (placeholder) como rótulo.", "Montar rótulo, campo e erro à mão no produto."]}
        />
        <SubTitle>Borda do campo</SubTitle>
        <p className="text-body-sm text-muted-foreground">Todo campo tem a mesma borda suave: cinza claro, com 2 px, sobre o campo branco. Ela é um token, e uma mudança chega a todos os campos de uma vez. Nos estados, é sempre a própria borda que muda de cor: nunca um anel por fora (borda dupla) e nunca o fundo rosa.</p>
        <DataTable
          head={["Token ou estado", "Valor", "Onde"]}
          rows={[
            [<Mono>--input-borda</Mono>, "grafite 100, #E9E9EC (claro) · grafite 800 (escuro)", "Só campos de formulário: campo de texto, área de texto, seleção, combobox, data, telefone, e-mail, busca, senha, valor, código, caixa de marcar, opção (radio), o campo do campo com botão e as caixas da escala de notas, o seletor de quantidade e o botão de busca do painel. Classe border-input-borda."],
            [<Mono>--input-borda-largura</Mono>, "2 px", "Largura dos mesmos campos. Classe border-(length:--input-borda-largura); em CSS puro, var(--input-borda-largura)."],
            ["Hover", "Nada muda", "Mouse em cima do campo: o cursor já mostra que dá para clicar."],
            ["Selecionado (foco)", <>A própria borda em <Mono>--input-borda-foco</Mono> (grafite, 5,4:1 no branco), sem anel por fora, e o fundo em <Mono>--input-fundo-foco</Mono> (cinza claro). Grafite, e não rosa: no campo, o rosa significa só erro</>, "Campo em uso (teclado, clique ou toque): destaca-se dos outros. Numa caixa de marcar ou opção marcada, o fundo continua cheio."],
            ["Erro", <>A própria borda em <Mono>--input-borda-erro</Mono>, fundo branco, rótulo na cor de erro e a mensagem embaixo</>, "aria-invalid; a mensagem diz como corrigir. Com erro e foco, a borda continua a de erro (1 px mais grossa) e o fundo fica cinza claro."],
            ["Desativado", "Borda --border-strong e opacidade de 50%", "O campo não pode ser usado."],
            [<Mono>--input</Mono>, "grafite 400", "Botão de contorno, chip, alternador e interruptor desligado (não são campos). Cards, menus, botões, a escolha ordenada, as caixas de opções de formulário e a cápsula do campo com botão continuam com o próprio contorno."],
          ]}
        />
        <p className="text-body-sm text-muted-foreground"><span className="font-semibold text-foreground">Acessibilidade. </span>O contraste da borda é de 1,21:1 no branco, abaixo dos 3:1 do WCAG 1.4.11 (contraste de elementos que não são texto), por escolha de desenho. Por isso o campo sempre tem rótulo visível em cima, a borda de foco tem 4,6:1 (acima dos 3:1 de um indicador de foco) e o erro nunca depende só da cor: o rótulo muda de cor e a mensagem, com ícone, diz como corrigir.</p>
        <SubTitle>Os mesmos estados em todos os tipos de campo</SubTitle>
        <p className="text-body-sm text-muted-foreground">Campo de texto, área de texto, seleção, caixa de marcar e opção seguem a mesma regra. Clique num campo ou use o Tab para ver o estado selecionado; os exemplos abaixo estão com erro, como ficam quando um obrigatório não foi preenchido.</p>
        <Panel className="p-6 sm:p-8">
          <GradeDeCampos>
            <Campo rotulo="Nome da loja" obrigatorio placeholder="Ateliê Aurora" erro="Informe o nome da loja." />
            <Campo rotulo="Categoria" obrigatorio erro="Escolha uma categoria.">
              {(p) => (
                <Select>
                  <SelectTrigger {...p} className="h-10 bg-card toque:h-11"><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="feminino">Feminino</SelectItem>
                    <SelectItem value="masculino">Masculino</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </Campo>
            <Campo rotulo="Descrição" obrigatorio inteiro erro="Conte em poucas palavras como é a peça.">
              {(p) => <Textarea {...p} className="bg-card" placeholder="Vestido midi de linho" />}
            </Campo>
            <div className="col-span-full grid gap-2">
              <label className="flex w-fit cursor-pointer items-center gap-2 text-body-sm text-error-text">
                <Checkbox aria-invalid aria-describedby="estados-termos-erro" />
                Li e aceito os termos de uso
              </label>
              <MensagemDeErro id="estados-termos-erro">Aceite os termos para continuar.</MensagemDeErro>
            </div>
          </GradeDeCampos>
        </Panel>
      </section>

      <SecaoEspacoEntreCampos />

      <SecaoCamposComFormato />

      <section id="campo-de-busca" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Campo de busca" description="Busca dentro de uma lista (lojas, peças, agenda): lupa, texto e o botão Limpar quando há texto. Esc também limpa. O rótulo existe sempre, escondido por padrão." />
        <Panel className="space-y-6 p-6 sm:p-8">
          <CampoDeBusca rotulo="Buscar loja" valor={busca} onValorChange={setBusca} placeholder="Nome, bairro, endereço ou Instagram" className="max-w-md" />
          <CampoDeBusca rotulo="Buscar peça" rotuloVisivel valor={busca} onValorChange={setBusca} placeholder="Ex.: vestido midi" className="max-w-md" />
        </Panel>
      </section>

      <section id="campo-texto-longo" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Texto longo com contador" description="Textarea com contador (prop contador e maxLength): cinza com folga, aviso quando faltam 10% e erro no limite. Leitores de tela só ouvem o aviso quando faltam 20 caracteres ou menos." />
        <Panel className="p-6 sm:p-8">
          {/* Campo com children em função: o Textarea recebe id e as descrições do Campo. */}
          <Campo rotulo="Descrição da peça" classeDoBloco="max-w-lg">
            {(p) => <Textarea {...p} contador maxLength={120} value={descricao} onChange={(e) => setDescricao(e.target.value)} className="bg-card" />}
          </Campo>
        </Panel>
      </section>

      <section id="grupo-de-opcoes" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Grupo de opções e linha com interruptor" description="Um conjunto de escolhas com um nome só (fieldset com legenda visível) e a configuração que liga e desliga, em que a linha inteira é o interruptor." />
        <Panel className="space-y-6 p-6 sm:p-8">
          <GrupoDeOpcoes titulo="Categorias de produtos" ajuda="O que a loja vende. Marque quantas precisar." disposicao="chips">
            {["Feminino", "Masculino", "Infantil", "Calçados", "Acessórios", "Moda praia"].map((c) => (
              <ChipFiltravel key={c} ativo={categorias.includes(c)} onAtivoChange={() => alternar(c)}>{c}</ChipFiltravel>
            ))}
          </GrupoDeOpcoes>
          <GrupoDeOpcoes titulo="Mostrar na lista" separado>
            <LinhaDeInterruptor rotulo="Só lojas novas" ajuda="Encontradas nos últimos 7 dias." checked={novas} onCheckedChange={setNovas} />
            <LinhaDeInterruptor rotulo="Avisar por e-mail" checked={aviso} onCheckedChange={setAviso} />
            <LinhaDeInterruptor rotulo="Mostrar lojas arquivadas" ajuda="Disponível para quem administra." disabled />
          </GrupoDeOpcoes>
        </Panel>
        <DoDont dos={["Legenda curta, com a ajuda dizendo quantas escolher."]} donts={["Fieldset sem legenda.", "Interruptor sem nome ao lado (o nome é o rótulo lido)."]} />
      </section>

      <SecaoCaixaDeConsentimento />

      <SecaoCampoComBotao />

      <SecaoListaDeOpcoes id="lista-de-opcoes" />

      <section id="seletor-de-quantidade" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Seletor de quantidade" description="Menos, o número e mais: estoque por tamanho. O menos para no mínimo e o mais no máximo; o número pulsa de leve a cada mudança e é anunciado." />
        <Panel className="space-y-4 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-4">
            <span className="w-24 text-body-sm font-semibold text-foreground">Tamanho M</span>
            <SeletorDeQuantidade rotulo="Quantidade do tamanho M" valor={qtd} onValorChange={setQtd} max={10} />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="w-24 text-body-sm font-semibold text-foreground">Tamanho G</span>
            <SeletorDeQuantidade rotulo="Quantidade do tamanho G" valor={qtdG} onValorChange={setQtdG} max={10} />
          </div>
        </Panel>
      </section>

      <section id="caixa-de-codigo" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Caixa de código" description="Um código para copiar ou enviar (por exemplo, para vincular um número de WhatsApp): instrução, o código grande, a validade e, depois do divisor, as ações à direita (no celular, na largura toda, a principal em cima)." />
        <div className="max-w-lg">
          <CaixaDeCodigo
            instrucao="Do WhatsApp da loja, mande esta mensagem:"
            codigo="FINDLOOK 4821"
            validade="O código vale por 30 minutos."
            acoes={<Button className="h-10 toque:h-11"><ExternalLink aria-hidden /> Abrir no WhatsApp</Button>}
          />
        </div>
        <p className="text-body-sm text-muted-foreground">Código de exemplo. O botão Copiar vira "Copiado" com o check por 2 segundos.</p>
      </section>

      <section id="botao-de-envio" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Botão de envio (enviando, feito e erro)" description="O próprio botão mostra o que acontece: girando e Enviando…, depois o check no verde de sucesso, e volta sozinho; com erro, vira Tentar de novo. A largura não pula entre os estados. Mesma API do DS Dani Moscatelli." />
        <Panel className="p-6 sm:p-8">
          <SubTitle>Experimente</SubTitle>
          <div className="flex flex-wrap items-center gap-3">
            <BotaoDeEnvio estado={salvar.estado} onVoltar={salvar.voltar} onClick={() => void salvar.enviar()} textos={{ enviando: "Salvando…", feito: "Salvo" }} icone={<Save aria-hidden />} className="h-10 w-full toque:h-11 sm:w-auto">Salvar alterações</BotaoDeEnvio>
            <BotaoDeEnvio variant="outline" estado={falhar.estado} onVoltar={falhar.voltar} onClick={() => void falhar.enviar()} icone={<Search aria-hidden />} textos={{ enviando: "Conferindo…", feito: "Conferido" }} className="h-10 w-full toque:h-11 sm:w-auto">Conferir de novo (simula erro)</BotaoDeEnvio>
          </div>
        </Panel>
        <DataTable head={["Estado", "O botão mostra"]} rows={[["parado", "ícone e texto da ação"], ["enviando", "ícone girando e \"Enviando…\" (textos.enviando); ocupado"], ["feito", "check e \"Enviado\" no verde; voltarApos (2,4 s) chama onVoltar"], ["erro", "\"Tentar de novo\"; diga o motivo perto do botão"]]} />
      </section>

      <section id="calendario" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Seletor de data (Calendar)" description="O mês para escolher uma data num campo. Com mouse, dias de 32 px; no toque, dias de 40 px com área de toque de 44 px, para o mês inteiro caber em 304 px e entrar num card de celular a partir de 320 px. O dia escolhido fica no rosa de selecionado e hoje tem contorno. Usa o react-day-picker 9, que funciona com React 16.8 a 19 (o produto usa o 19) e traz as datas em português; não é preciso instalar o date-fns." />
        <Panel className="p-6 sm:p-8">
          <div className="mx-auto w-full rounded-xl border border-border bg-card sm:w-fit">
            <Calendar mode="single" selected={data} onSelect={setData} defaultMonth={new Date(2026, 10, 1)} />
          </div>
        </Panel>
      </section>

      <section id="campo-de-endereco" className="scroll-mt-32 space-y-6">
        <SectionHeader title="Endereço com sugestões (CampoDeEndereco)" description="Sugere endereços enquanto a pessoa digita (a partir de 3 letras, depois de uma pequena pausa). Setas escolhem, Enter confirma, Esc fecha; sem resultado, a pessoa continua escrevendo à mão. Quem busca é o produto: passe a função buscar (por exemplo, buscaNoPhoton(), com dados do OpenStreetMap)." />
        <Panel className="p-6 sm:p-8">
          <DemoEndereco />
        </Panel>
        <DataTable head={["Prop", "O que faz"]} rows={[[<Mono>buscar(texto, sinal)</Mono>, "Devolve as sugestões { id, titulo, linha }; use o sinal para cancelar o pedido anterior."], [<Mono>valor · onValorChange</Mono>, "O texto do campo (a pessoa pode escrever o endereço inteiro sem escolher sugestão)."], [<Mono>onEscolher</Mono>, "Chamado ao escolher uma sugestão."], [<Mono>atraso · minimo</Mono>, "Espera depois da última tecla (350 ms) e letras mínimas para buscar (3)."], [<Mono>rotulo · ajuda · erro</Mono>, "Os mesmos do Campo."]]} />
      </section>
    </div>
  );
}

/* Peças compartilhadas (shared/LacunasDocs): a mesma documentação nos dois design systems. */
export function CamposShowcase() {
  return (
    <>
      <CamposShowcaseBase />
      {(
        <div className="mt-20 space-y-20">
        <SecaoCamposComAfixo />
        <SecaoEscolhaOrdenada />
        <SecaoEscalaDeNotas />
        <SecaoItemMarcavel />
        </div>
      )}
    </>
  );
}
