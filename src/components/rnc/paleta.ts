// Cores por índice — não é domínio (não descreve regra de negócio), é
// identidade visual do relatório original, usada tanto na legenda do
// cabeçalho quanto nos gráficos (donut/stack na Fase 4). Índices casam com a
// ordem de `RESULTADOS_ORDEM`/`data.ress` (rnc-glossario.ts) e com
// `data.meses`/heatmap por intensidade — ver `COR`/`SEQ` no HTML original,
// linhas 301-302.
export const COR_RESULTADO = [
  "var(--rnc-s1)",
  "var(--rnc-s2)",
  "var(--rnc-s3)",
  "var(--rnc-muted)",
] as const;

export const COR_SEQ = [
  "var(--rnc-seq-1)",
  "var(--rnc-seq-2)",
  "var(--rnc-seq-3)",
  "var(--rnc-seq-4)",
  "var(--rnc-seq-5)",
  "var(--rnc-seq-6)",
] as const;

// ---- Gradientes (visual suave, padrão Stage-Gate) ----
// Cada cor de dado vira um degradê do tom CLARO (topo/esquerda) ao tom CHEIO
// (base/direita). Os <linearGradient> moram num único <svg> oculto
// (`GradientesRnc.tsx`, montado uma vez por `RelatorioRncClient`) e são
// referenciados por id — `url(#...)` funciona entre SVGs do mesmo documento.
// Intensidade por tema: --rnc-grad-luz (quanto da cor fica no topo; o resto é
// branco — 100% = começa na própria cor) e --rnc-grad-fundo (quanto da cor
// fica na base; o resto é --rnc-grad-escuro, o marinho da marca),
// definidos em tema-stage-gate.css.
export function tomClaro(cor: string): string {
  return `color-mix(in srgb, ${cor} var(--rnc-grad-luz, 100%), white)`;
}
export function tomCheio(cor: string): string {
  return `color-mix(in srgb, ${cor} var(--rnc-grad-fundo, 100%), var(--rnc-grad-escuro, black))`;
}
/** Mesmo degradê como `background` CSS (amostras de legenda, pílulas de tabela). */
export function fundoGradiente(cor: string, direcao: "v" | "h" = "v"): string {
  return `linear-gradient(${direcao === "v" ? "180deg" : "90deg"}, ${tomClaro(cor)}, ${tomCheio(cor)})`;
}

export const GRADIENTES = [
  ...COR_RESULTADO.map((cor, i) => ({ id: `rnc-g-res-${i}`, cor, direcao: "v" as const })),
  { id: "rnc-g-v-seq4", cor: "var(--rnc-seq-4)", direcao: "v" as const },
  { id: "rnc-g-v-seq3", cor: "var(--rnc-seq-3)", direcao: "v" as const },
  { id: "rnc-g-h-seq4", cor: "var(--rnc-seq-4)", direcao: "h" as const },
];

export const GRAD_RESULTADO = COR_RESULTADO.map((_, i) => `url(#rnc-g-res-${i})`);
export const GRAD_V_SEQ4 = "url(#rnc-g-v-seq4)";
export const GRAD_V_SEQ3 = "url(#rnc-g-v-seq3)";
export const GRAD_H_SEQ4 = "url(#rnc-g-h-seq4)";
