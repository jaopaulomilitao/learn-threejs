// fonts
//   display: funnel display — loaded with next/font/local because next 14.2.13
//            ships a google fonts list older than the family (oct/2024).
//            files go to src/app/fonts/ (see docs/identidade/04-tipografia.md).
//            after upgrading next (>= 15), next/font/google can be used instead:
//            import { Funnel_Display } from "next/font/google";
//   sans/mono: geist (package already installed)
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { AuthListener } from "@/features/auth/components/AuthListener";
import { Toaster } from "@/components/ui/sonner";
import { QueryProvider } from "@/components/providers/QueryProvider";

const funnelDisplay = localFont({
  src: "./fonts/FunnelDisplay-VariableFont_wght.ttf",
  variable: "--font-funnel-display",
  weight: "300 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Graphics IsCool",
  description:
    "Plataforma de ensino de Computação Gráfica para estudantes de graduação da UFC Sobral",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090b" },
    { media: "(prefers-color-scheme: light)", color: "#f7f7f5" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning is required by next-themes (it sets the class before hydration)
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${funnelDisplay.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {/* viewport (dark) is the default; "modo papel" in the sidebar switches to light.
            to make papel the default again, set defaultTheme to "light". */}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <QueryProvider>
            <AuthListener />
            {children}
            {/* single toaster for the whole app */}
            <Toaster position="bottom-right" />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
