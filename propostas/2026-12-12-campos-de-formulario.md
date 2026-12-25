# Campos de formulário: espaço entre campos e campos com formato próprio (12/12/2026)

**Motivo:** lote de correções da dona do produto de 12/12/2026 (item 7: formulários). Cada formulário do DS usava um espaço diferente entre os campos (12, 16, 20 ou 24 px), e telefone, e-mail, LinkedIn, site, CEP, UF e cidade eram montados à mão em cada exemplo, com dicas repetidas ("Informe o número com DDD.", "Escolha o estado para carregar as cidades.").

**Tela de origem:** cadastro da loja em 5 etapas (Janelas e folhas › Abrir o cadastro da loja), cadastro em 9 etapas da mesma página e os exemplos de formulário de Campos e formulários.

## API

**Espaço entre campos** (`styles/theme.css`)
- `--campos-espaco-vertical`: 24 px; 32 px a partir de 1024 px. Entre um campo e o de baixo.
- `--campos-espaco-colunas`: 16 px; 24 px a partir de 640 px. Entre dois campos lado a lado.
- `.ds-campos` (um embaixo do outro) e `.ds-grade-de-campos` (grade). A `GradeDeCampos` passa a usar os dois.
- Dentro do campo, o rótulo, a dica e o erro continuam a 8 px.

**Telefone** (`ui/campo.tsx`, `CampoDeTelefone`)
- `pais` (padrão `"+55"`; `null` tira): o país antes do número, fora do valor.
- `whatsapp: { marcado, onMarcadoChange, rotulo? }`: a caixinha "Este número é WhatsApp" ao lado do campo (embaixo quando não cabe).

**Novo `ui/campos-de-formulario.tsx`**
- `CampoDeEmail` (`valor`, `onValorChange`, `provedores`): sugestões @gmail.com, @hotmail.com, @outlook.com, @yahoo.com.br, @icloud.com; `sugestoesDeEmail`, `emailValido`, `PROVEDORES_DE_EMAIL`.
- `CampoDeLinkedin` (prefixo `linkedin.com/in/`; `perfilDoLinkedin`, `linkedinCompleto`).
- `CampoDeSite` (prefixo `https://`; `semProtocolo`, `urlCompleta`).
- `CampoDeCep` (`buscar(cep, sinal)`, `onEndereco`, `linkDosCorreios`, `textos`): máscara 00000-000, busca com os 8 números, botão link "Não sei meu CEP" para https://buscacepinter.correios.com.br/app/endereco/index.php em nova aba; `mascaraCep`, `buscaNoViaCep`, `BUSCA_DE_CEP_DOS_CORREIOS`.
- `CamposDeUfECidade` (`uf`, `onUfChange`, `cidade`, `onCidadeChange`, `buscarCidades(uf, sinal)`, `obrigatorio`, `erroUf`, `erroCidade`, `rotulos`, `textos`, `idBase`): UF com as siglas e Cidade lado a lado; `UFS`, `buscaCidadesNoIbge`.

O DS não chama serviço nenhum sozinho: o CEP e as cidades vêm das funções que o produto passa (as prontas usam serviços públicos e gratuitos).

## Variações e estados

- E-mail: vazio, digitando com sugestões, sugestão escolhida, erro.
- CEP: vazio, buscando (giro no campo), encontrado (check e "Endereço preenchido. Confira os campos abaixo."), não encontrado, serviço fora do ar, erro de obrigatório.
- Cidade: bloqueada sem UF ("Escolha a UF"), carregando, pronta, lista não carregou (vira campo de digitar), erro de obrigatório.
- Telefone: com e sem a caixinha do WhatsApp; com e sem o país.

## Acessibilidade

- Rótulo visível em todos; prefixos e país lidos como descrição do campo.
- E-mail no padrão combobox (ARIA 1.2): setas, Enter, Tab, Esc; aviso da quantidade de sugestões.
- Busca do CEP e carregamento das cidades avisados aos leitores de tela; "Não sei meu CEP" avisa a nova aba.
- Caixinha do WhatsApp com a caixa de marcar do DS, rótulo clicável e alvo de 44 px no toque.
- Estados nunca só com cor (mensagem e ícone).

## Onde já se aplica

Cadastro da loja em 5 etapas (e-mail, celular com WhatsApp, CEP, UF e Cidade, site), cadastro em 9 etapas (e-mail, telefone, UF e Cidade, portfólio), Stepper (CEP, UF e Cidade), painel lateral de exemplo (telefone) e o espaço entre campos em todos os exemplos de formulário. Exceção: a miniatura de página no template de site (formulário de contato reduzido dentro do desenho da página).

## Testes

`pnpm build` e `pnpm catalogo:check` sem erros; Playwright em 390, 768 e 1280 px: espaço entre campos medido, sugestões de e-mail, máscara e país do telefone, caixinha do WhatsApp, prefixos, CEP preenchendo rua, bairro, cidade e UF, "Não sei meu CEP" com nova aba, Cidade bloqueada até a UF, sem rolagem horizontal e sem erros no console.

## Capturas

Entregues à dona do produto na conversa de 12/12/2026.
