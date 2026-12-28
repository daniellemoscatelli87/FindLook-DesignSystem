# Card de peça: peça sugerida (28/12/2026)

**Motivo:** pedido da dona do produto (28/12/2026), depois da revisão das telas que não usavam o design system. Uma lista de peças parecidas com um pedido mostrava cada peça num card montado à mão, porque o card de peça não tinha lugar para uma etiqueta de destaque ("A mais parecida") nem para a frase que explica por que a peça foi sugerida, e sempre mostrava um botão, mesmo quando não havia o que fazer com a peça. Em vez de um componente novo, o card de peça (ProductCard) ganha três opções.

**Tela de origem:** lista de peças sugeridas para um pedido de aviso (conta do consumidor).

**API (ProductCard, `ui/product-card.tsx`):**
- `destaque?: string`: etiqueta curta sobre a imagem, no canto inferior esquerdo, no lugar da "Novo" (mesma EtiquetaComMarcador pequena); na horizontal, onde a imagem é estreita, ela vai para o alto do conteúdo, acima do nome, como a tag de escassez;
- `descricao?: ReactNode`: frase curta abaixo da loja, em 14 px na cor do texto, até 3 linhas;
- `cta={null}`: tira a linha da ação e o divisor.
Nada muda em quem já usa o card (sem essas props, ele continua igual).

**Variações:** com destaque, descrição e ação; sem ação. Funciona na vertical e na horizontal, normal e compacto.

**Estados:** os do card de peça (escassez, esgotada, desconto, seleção). Sem ação, não há botão; a etiqueta e a descrição não são clicáveis.

**Acessibilidade:** a etiqueta e a descrição são texto, lidos na ordem do card (o nome continua sendo o título). Sem ação, não sobra botão sem função. Contraste da descrição: cor do texto sobre o card.

**Testes:**
- build sem erros e catálogo conferido;
- Cards › Card de peça aberta em 390 e 1440 px, sem rolagem para os lados e sem erros no console.

**Capturas:** entregues na conversa e no card do quadro "Telas do FindLook que não usam o DS".
