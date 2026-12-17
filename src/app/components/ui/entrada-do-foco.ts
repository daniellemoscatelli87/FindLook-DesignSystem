/**
 * Contorno de foco só para quem usa o teclado.
 *
 * Quem toca ou clica num elemento (botão, link, card, linha de lista, aba, interruptor, caixa de marcar) não vê contorno
 * nenhum nele, nem quando uma janela abre e o foco vai sozinho para um deles. O contorno grafite (--ring) aparece só para quem navega pelo teclado (Tab, setas, Enter, Esc).
 *
 * Como funciona: a página guarda o último jeito de usar a tela no atributo data-entrada da tag <html>
 * ("ponteiro" depois de um toque ou clique; "teclado" depois de uma tecla de navegação ou de digitar). Com
 * "ponteiro", o theme.css apaga o contorno de foco de todos os elementos (regra "Foco só no teclado"), inclusive no foco que um
 * script põe ao abrir uma janela, que alguns navegadores de celular mostram mesmo depois de um toque. Os campos de
 * digitar e de escolher continuam com a borda grafite de selecionado: ali o foco mostra onde a pessoa está escrevendo.
 *
 * O Button, os links e a LinhaDeLista ligam isto sozinhos (uma vez por página). Quem põe o foco num elemento por script usa focarConformeAEntrada,
 * que também pede ao navegador para não desenhar o contorno quando a pessoa tocou ou clicou.
 */

export type EntradaDoFoco = "ponteiro" | "teclado";

let ligado = false;

/** Liga o acompanhamento do jeito de usar a tela (toque e clique, ou teclado). Pode ser chamado várias vezes. */
export function ligarEntradaDoFoco() {
  if (ligado || typeof window === "undefined" || typeof document === "undefined") return;
  ligado = true;
  const raiz = document.documentElement;
  const marcar = (entrada: EntradaDoFoco) => {
    if (raiz.dataset.entrada !== entrada) raiz.dataset.entrada = entrada;
  };
  window.addEventListener("pointerdown", () => marcar("ponteiro"), { capture: true, passive: true });
  window.addEventListener(
    "keydown",
    (e) => {
      // Atalhos (Ctrl, Cmd, Alt) não mudam o jeito de navegar.
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      marcar("teclado");
    },
    { capture: true },
  );
}

/** O último jeito de usar a tela, ou undefined antes da primeira interação. */
export function entradaDoFoco(): EntradaDoFoco | undefined {
  if (typeof document === "undefined") return undefined;
  const v = document.documentElement.dataset.entrada;
  return v === "ponteiro" || v === "teclado" ? v : undefined;
}

/**
 * Põe o foco num elemento por script (ao abrir uma janela, por exemplo) sem desenhar o contorno quando a pessoa tocou
 * ou clicou; pelo teclado, o contorno aparece normalmente.
 */
export function focarConformeAEntrada(el: HTMLElement | null | undefined, opcoes: FocusOptions = {}) {
  if (!el) return;
  const porPonteiro = entradaDoFoco() === "ponteiro";
  // focusVisible: navegadores que entendem a opção não desenham o contorno; os outros ignoram e a regra do theme.css cobre.
  el.focus({ ...opcoes, ...(porPonteiro ? { focusVisible: false } : {}) } as FocusOptions);
}
