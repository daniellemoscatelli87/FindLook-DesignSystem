# Card de perfil da loja (ampliação do CardDeLoja)

- **Status:** proposta
- **Componente:** `CardDeLoja` em `src/app/components/ui/card-loja.tsx`
- **Data:** 2026-12-02
- **Branch:** `claude/revisao-cards` (revisão dos cards, junto das outras correções do quadro)
- **Documentação:** Cards › Card de perfil da loja (`cards#card-perfil-loja`)

## Motivo
O card de loja só existia na versão compacta do pino do mapa e não tinha uma seção própria na página Cards.

## Tela de origem
Quadro de ajustes da dona do produto (revisão dos cards): "Criar uma seção exclusiva para o card de perfil da loja".

## API
Novas props opcionais: `foto` ({ src, alt }), `info` (linha de apoio com relógio), `orientacao` ("vertical" | "horizontal", com foto). As props antigas continuam iguais.

## Variações e estados
Compacto (sem foto), vertical com foto e horizontal com foto (vira vertical no celular). Ação na linha da ação do DS; ação indisponível com o motivo em texto.

## Acessibilidade
article nomeado pelo nome da loja; nome em até 2 linhas com o texto inteiro no title; motivo da indisponibilidade ligado ao botão por aria-describedby.

## Testes
`pnpm build` sem erros, `node scripts/gerar-catalogo.mjs --check`, a página Cards aberta no navegador a 1280 e 390 px, no tema claro e no escuro, com e sem menos movimento, sem erro no console e sem rolagem horizontal.

## Capturas
No relatório da revisão dos cards (antes e depois, 1280 e 390 px).
