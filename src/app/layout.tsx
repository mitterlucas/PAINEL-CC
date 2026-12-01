import type { Metadata } from "next";
import { Big_Shoulders, IBM_Plex_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";
import "./tema-stage-gate.css";

// Fontes da identidade do site alltak.com.br (ver tema-stage-gate.css): IBM Plex Sans no texto e Big Shoulders
// Display (condensada) nos títulos e números grandes.
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Relatório de Reclamações (RNC) · Alltak",
  description:
    "Relatório analítico de reclamações (RNC) — Alltak, Desenvolvimento.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: next-themes decide a classe do tema no
    // cliente antes da hidratação — sem isso, React acusa mismatch entre o
    // HTML gerado no servidor (sem a classe) e o primeiro render no cliente.
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${plexSans.variable} ${bigShoulders.variable}`}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
