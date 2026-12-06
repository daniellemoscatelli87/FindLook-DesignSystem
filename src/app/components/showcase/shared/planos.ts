import { Building2, Package, Zap } from "lucide-react";

/* Planos de exemplo do template "Planos e assinatura" (Templates › Pricing), em um lugar só: o template e o cadastro
   em etapas (Padrões do produto) mostram os mesmos nomes, descrições, "Para quem" e recursos. Preços são exemplos. */
type L = { en: string; pt: string };

export const pricingFeatures = [
  { en: "Recurso de exemplo 1", pt: "Recurso de exemplo 1" },
  { en: "Recurso de exemplo 2", pt: "Recurso de exemplo 2" },
  { en: "Recurso de exemplo 3", pt: "Recurso de exemplo 3" },
  { en: "Recurso de exemplo 4", pt: "Recurso de exemplo 4" },
  { en: "Recurso de exemplo 5", pt: "Recurso de exemplo 5" },
  { en: "Recurso de exemplo 6", pt: "Recurso de exemplo 6" },
  { en: "Recurso de exemplo 7", pt: "Recurso de exemplo 7" },
  { en: "Recurso de exemplo 8", pt: "Recurso de exemplo 8" },
  { en: "Recurso de exemplo 9", pt: "Recurso de exemplo 9" },
  { en: "Recurso de exemplo 10", pt: "Recurso de exemplo 10" },
];

// "Para quem" (forWhom) é opcional: plano sem esse texto não mostra o bloco.
export type Plano = { id: string; name: L; price: number; forWhom?: L; desc: L; included: number; highlight: boolean; icon: typeof Package };

export const plans: Plano[] = [
  {
    id: "basico",
    name: { en: "Inicial", pt: "Inicial" },
    price: 49,
    forWhom: { en: "Para quem está começando (texto de exemplo).", pt: "Para quem está começando (texto de exemplo)." },
    desc: { en: "Os recursos essenciais do plano (texto de exemplo).", pt: "Os recursos essenciais do plano (texto de exemplo)." },
    included: 5,
    highlight: false,
    icon: Package,
  },
  {
    id: "intermediario",
    name: { en: "Profissional", pt: "Profissional" },
    price: 99,
    forWhom: { en: "Para quem quer ir além do básico (texto de exemplo).", pt: "Para quem quer ir além do básico (texto de exemplo)." },
    desc: { en: "Tudo do plano Inicial, com mais recursos (texto de exemplo).", pt: "Tudo do plano Inicial, com mais recursos (texto de exemplo)." },
    included: 8,
    highlight: true,
    icon: Zap,
  },
  {
    id: "premium",
    name: { en: "Completo", pt: "Completo" },
    price: 199,
    forWhom: { en: "Para quem quer todos os recursos (texto de exemplo).", pt: "Para quem quer todos os recursos (texto de exemplo)." },
    desc: { en: "Todos os recursos do Profissional e mais (texto de exemplo).", pt: "Todos os recursos do Profissional e mais (texto de exemplo)." },
    included: 10,
    highlight: false,
    icon: Building2,
  },
];
