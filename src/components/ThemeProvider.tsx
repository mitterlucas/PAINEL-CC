"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

// Padrão Stage-Gate: 3 temas manuais (claro, escuro, névoa), aplicados como
// classe literal no <html> (`.dark`, `.nevoa`; claro = sem classe de tema
// escuro/névoa). `enableSystem={false}` porque o SO só sabe reportar
// claro/escuro, nunca o 3º visual; Névoa é o padrão de quem nunca escolheu.
// A classe `dark` continua casando com `@custom-variant dark` de globals.css.
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      themes={["light", "dark", "nevoa"]}
      defaultTheme="nevoa"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
