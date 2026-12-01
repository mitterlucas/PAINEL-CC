"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

// Padrão Stage-Gate: 3 temas fixos (Claro, Escuro, Névoa). O botão mostra o
// tema atual e, a cada clique, passa para o próximo da lista.
const TEMAS = [
  { valor: "light", rotulo: "Claro" },
  { valor: "dark", rotulo: "Escuro" },
  { valor: "nevoa", rotulo: "Névoa" },
] as const;

export function ThemeToggleButton() {
  const { theme, setTheme } = useTheme();
  // Evita mismatch de hidratação: o tema salvo só é conhecido no cliente.
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);

  const i = montado ? Math.max(0, TEMAS.findIndex((t) => t.valor === theme)) : 2;
  const atual = TEMAS[i];
  const proximo = TEMAS[(i + 1) % TEMAS.length];
  return (
    <button
      type="button"
      className="tbtn"
      aria-label={`Tema: ${atual.rotulo}. Trocar para ${proximo.rotulo}`}
      title={`Trocar para ${proximo.rotulo}`}
      onClick={() => setTheme(proximo.valor)}
    >
      ◐ Tema: {atual.rotulo}
    </button>
  );
}
