# Etiquetas "Online" e "Offline" com bolinha

- **Status:** aprovada (decisões da dona do produto, 28 e 29/11/2026)
- **Componente:** `ChipDeEstado`, nova prop `ponto` em `src/app/components/ui/chip-de-estado.tsx` (mesma API no DS Dani Moscatelli)
- **Branch:** `claude/etiqueta-no-ar`

## Motivo
Decisões da dona do produto, nas palavras dela:
- 28/11/2026: "A tag no ar está fora de padrão. Onde 'no ar' aparecer ele tem que vir no formato de tag com a bolinha piscando".
- 29/11/2026: "Se a tag 'no ar' tem a bolinha verde acesa piscando no 'fora do ar' tem que ter a bolinha cinza apagada. E troque fora do ar para 'offline' e no ar para 'online'".

Antes, o estado aparecia como um ChipDeEstado verde sem bolinha (painel do site do estúdio) ou como texto cinza solto na descrição (lista de pesquisas).

## API e desenho
- `ponto?: "aceso" | "apagado"` (sem a prop, nenhuma bolinha):
  - `"aceso"`: antes do texto, uma bolinha de 8 px na cor cheia do tom (`bg-success` no sucesso; `bg-primary`, `bg-muted-foreground`, `bg-info`, `bg-warning`, `bg-error` nos outros) e, por baixo, um halo da mesma cor que pulsa (`motion-safe:animate-ping`, 75% de opacidade);
  - `"apagado"`: bolinha cinza (`bg-muted-foreground`) no mesmo tamanho e lugar, parada, sem halo.
- Uso: "Online" = `<ChipDeEstado tom="sucesso" ponto="aceso">Online</ChipDeEstado>`; "Offline" = `<ChipDeEstado tom="neutro" ponto="apagado">Offline</ChipDeEstado>`.
- O resto do chip (tons, alturas, ícone) não muda. Atributo `data-ponto` no chip e `data-slot="chip-de-estado-ponto"` na bolinha.
- Sem cor nova: só os tokens que já existem.

## Acessibilidade
- A bolinha é `aria-hidden`; quem diz o estado é o texto (estado nunca só por cor).
- Com "menos movimento" (`prefers-reduced-motion: reduce`), o halo some (`motion-reduce:hidden`) e fica só a bolinha parada.

## Documentação
Chips e estados › Chip de estado (`#chip-de-estado-no-ar`, em `showcase/ChipsEstadosShowcase.tsx`), com a prop na tabela: exemplo ao vivo "Online" e "Offline" nos dois tamanhos, a regra "Onde 'Online' aparecer: etiqueta com a bolinha verde piscando; 'Offline': bolinha cinza apagada" e faça/não faça. Changelog no topo.

## Onde já passa a valer no DS
o badge "Ao vivo" de Feedback › Badges (bolinha parada feita à mão), com a bolinha acesa.

## Vocabulário padronizado (29/11/2026)
Decisão da dona do produto: "Padronize tudo onde requer alterações". "Online" e "Offline" no lugar de "no ar" e "fora do ar" em todo texto de estado ou ação. No DS: o exemplo de retorno de Usabilidade passa a "Online às 14:32. Os visitantes já veem a atualização."; no template de Configurações da loja, "Vitrine no ar" passa a "Vitrine online" (o oposto continua "Vitrine pausada").

## Documentação no padrão (29/11/2026)
Na página Chips e estados, o "Online" e "Offline" deixou de ser um bloco à parte com faça/não faça próprio: virou a variação "estado ao vivo" dentro da seção do Chip de estado, antes da tabela de props, e as regras entraram no faça/não faça único da seção, como nas outras seções. Mesma âncora (`chip-de-estado-no-ar`).
