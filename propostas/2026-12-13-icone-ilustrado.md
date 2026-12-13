# Ícone ilustrado e linha de dado com ícone (13/12/2026)

**Motivo:** pedido da dona do produto (lote de 13/12/2026, item C, print 01): a janela Detalhes de um item (Pedido 1042) precisa de uma ilustração leve ao lado do título e de uma lista de dados em que cada linha tem um ícone. O DS não tinha nenhuma das duas peças. As duas foram criadas iguais às do DS Dani Moscatelli, para que os dois DS tenham a mesma aparência, cada um com os próprios tokens.

**Tela de origem:** Janelas e folhas › Exemplos › Detalhes de um item.

**API:**
- `ui/icone-ilustrado.tsx`: `IconeIlustrado({ icone, selo?, brilhos = true, tamanho = "md" | "sm", className? })`. É um ícone da família do DS (Lucide) na cor de texto da marca, sobre uma mancha clara (`--primary-muted`), com selo opcional no canto (`bg-primary`, com anel na cor do card) e três traços de brilho.
- `SobreposicaoCabecalho` ganha `ilustracao?: ReactNode`, que aparece à direita do título e da descrição e some quando o cabeçalho encolhe ao rolar.
- `LinhaDeDado` (`ui/cadastro-lojista.tsx`) ganha `icone?: ReactNode`. Com ícone, mostra o ícone em `IconeComBase tom="informativo" tamanho="lg"` à esquerda, o rótulo pequeno em cinza e o valor abaixo. Sem ícone, a linha fica como era.

**Variações:**
- `md` (128 × 88 px, ícone de 56 px, selo de 32 px) e `sm` (96 × 64 px, ícone de 40 px, selo de 24 px);
- com ou sem selo;
- com ou sem brilhos.

**Estados:** a peça é estática e decorativa, então não tem estados de interação. Ela entra com um leve crescimento (`--duration-slow`, `--ease-back`) e o selo aparece logo depois. Com "menos movimento", aparece parada.

**Acessibilidade:** a ilustração é decorativa (`aria-hidden`). O título e a situação ao lado dizem o que ela mostra, e o selo repete o que o texto já diz (por exemplo, o check junto do chip "Entregue"). Na linha de dado, o ícone também é decorativo: o rótulo e o valor continuam numa lista de definição (`dt`/`dd`).

**Testes:**
- build sem erros e catálogo conferido;
- páginas Janelas e folhas (Detalhes de um item) e Ícones (Ícone ilustrado) abertas em 390, 768 e 1280 px, sem rolagem horizontal e sem erros no console.

**Capturas:** `lote1312/fl/C-pedido-1042-390.png`, `C-pedido-1042-1280.png`, `C-icone-ilustrado-docs-390.png` e `C-icone-ilustrado-docs-1280.png`, entregues na conversa.
