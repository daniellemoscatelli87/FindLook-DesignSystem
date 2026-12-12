import { semViuvas } from "./components/ui/sem-viuvas";

/**
 * Sem viúvas em todo texto visível da documentação, inclusive o escrito direto nas páginas (fora do t() e dos
 * componentes): cada texto da página passa por semViuvas quando aparece ou muda. Código, campos e editores ficam de
 * fora. Só a documentação usa isto; nos produtos, os componentes do DS já aplicam a regra.
 */
const FORA = new Set(["CODE", "PRE", "KBD", "SAMP", "SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION"]);

function dentroDeCodigo(no: Node): boolean {
  for (let el = no.parentElement; el; el = el.parentElement) {
    if (FORA.has(el.tagName) || el.isContentEditable) return true;
  }
  return false;
}

function tratar(no: Node) {
  if (no.nodeType === Node.TEXT_NODE) {
    const v = no.nodeValue;
    if (!v || v.indexOf(" ") === -1 || dentroDeCodigo(no)) return;
    const novo = semViuvas(v);
    if (novo !== v) no.nodeValue = novo;
    return;
  }
  if (no.nodeType !== Node.ELEMENT_NODE || FORA.has((no as Element).tagName)) return;
  const andar = document.createTreeWalker(no, NodeFilter.SHOW_TEXT);
  for (let t = andar.nextNode(); t; t = andar.nextNode()) tratar(t);
}

export function aplicarSemViuvasNaDocumentacao(raiz: HTMLElement = document.body) {
  if (typeof MutationObserver === "undefined") return;
  tratar(raiz);
  new MutationObserver((mudancas) => {
    for (const m of mudancas) {
      if (m.type === "characterData") tratar(m.target);
      else m.addedNodes.forEach(tratar);
    }
  }).observe(raiz, { subtree: true, childList: true, characterData: true });
}
