# Sem viúvas (12/12/2026)

**Motivo:** pedido da dona do produto ao revisar um alerta ("Não foi possível importar a / planilha"): uma linha nunca deve terminar com artigo, preposição ou conjunção solta ("e", "a", "ou", "de", "no", "para"…). "Essa regra vale pra tudo no DS."

**Tela de origem:** alerta de erro de importação (Feedback › Alerta, acordeão).

**API:** `ui/utils.ts` (`semViuvas`, `semViuvasNos`); `ui/sem-viuvas.ts` reexporta. Ficam no `utils.ts` porque todo produto que usa qualquer componente do DS já recebe esse arquivo.
- `semViuvas(texto: string): string`: troca o espaço depois de cada palavra curta pelo espaço que não quebra (U+00A0).
- `semViuvasNos(conteudo: ReactNode): ReactNode`: o mesmo para texto, número ou lista de textos; elementos passam sem mudança.

**Onde já se aplica:** Alert (título e descrição), AlertaComAcao (título e descrição), MolduraDeConta (título e frase), CabecalhoDaPagina (título e descrição), EstadoVazio (descrição), Campo (ajuda e erro), EtapaDoCadastro (explicação); na documentação, o `t()` e todo texto visível das páginas (`src/app/semViuvasNaDocumentacao.ts`).

**Variações e estados:** não há; é uma regra de texto. A quebra normal continua (sem `text-wrap: pretty` nem `balance`).

**Acessibilidade:** o espaço que não quebra é lido como espaço pelos leitores de tela; a busca da documentação já separa as palavras por qualquer espaço.

**Testes:** build sem erros; páginas Fundamentos › Tipografia (bloco Sem viúvas), Feedback › Alerta e Moldura de conta conferidas no celular (390 px) e no computador (1280 px), sem erros no console. Exemplo: "Não foi possível importar a planilha" quebra em "importar / a planilha".

**Capturas:** entregues à dona do produto na conversa de 12/12/2026.
