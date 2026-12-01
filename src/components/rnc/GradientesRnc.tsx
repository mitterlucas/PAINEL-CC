import { GRADIENTES, tomCheio, tomClaro } from "./paleta";

// Definições únicas dos degradês usados pelos gráficos (ver `GRADIENTES` em
// paleta.ts). SVG invisível, fora do fluxo e da árvore de acessibilidade.
export function GradientesRnc() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        {GRADIENTES.map((g) => (
          <linearGradient
            key={g.id}
            id={g.id}
            x1="0"
            y1="0"
            x2={g.direcao === "h" ? "1" : "0"}
            y2={g.direcao === "v" ? "1" : "0"}
          >
            <stop offset="0%" style={{ stopColor: tomClaro(g.cor) }} />
            <stop offset="100%" style={{ stopColor: tomCheio(g.cor) }} />
          </linearGradient>
        ))}
      </defs>
    </svg>
  );
}
