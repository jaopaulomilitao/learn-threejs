# 04 · Tipografia

## Famílias

| Papel | Família | Variável CSS | Classe | Origem |
|---|---|---|---|---|
| Display | **Funnel Display** | `--font-display` | `font-display` | Google Fonts, licença OFL |
| Interface e texto | **Geist** | `--font-geist-sans` | `font-sans` (padrão do `body`) | pacote `geist` (já instalado) |
| Números e código | **Geist Mono** | `--font-geist-mono` | `font-mono` | pacote `geist` (já instalado) |

Saem do projeto: **Inter** e **DM Sans** (carregadas no `layout.tsx` hoje, mas só a Inter é usada).

## Instalação da Funnel Display

O projeto carrega a fonte com `next/font/local` (o arquivo já está em `src/app/fonts/`). Para instalar do zero:

1. Baixe a família em <https://fonts.google.com/specimen/Funnel+Display> (botão **Get font** → **Download all**).
2. Copie `FunnelDisplay-VariableFont_wght.ttf` para `src/app/fonts/`.
3. Inclua o arquivo `OFL.txt` do zip na mesma pasta (a licença pede que ele acompanhe a fonte).
4. Use o [`layout.tsx` de base](../base/app/layout.tsx), que já declara:

```tsx
const funnelDisplay = localFont({
  src: "./fonts/FunnelDisplay-VariableFont_wght.ttf",
  variable: "--font-funnel-display",
  weight: "300 800",
  display: "swap",
});
```

A variável se chama `--font-funnel-display`, e não `--font-display`, porque o `@theme` do Tailwind 4 já define `--font-display` a partir dela (`font-display` = Funnel Display → Geist → system-ui). Com o mesmo nome, a variável apontaria para si mesma.

O Next 16 já conhece a Funnel Display, então dá para trocar por `import { Funnel_Display } from "next/font/google"` (com `variable: "--font-funnel-display"`) e apagar o arquivo local. Não é necessário.

## Escala

| Uso | Classe | Tamanho / altura de linha | Peso | Tracking |
|---|---|---|---|---|
| Título da landing | `font-display text-[clamp(44px,6.4vw,92px)] leading-[0.98]` | fluido | 600 | `-0.03em` |
| `h1` de página / lição | `font-display text-4xl lg:text-[44px] leading-[1.05]` | 36–44 / 1.05 | 600 | `tracking-tight` |
| `h2` de seção | `font-display text-2xl` | 24 / 1.25 | 600 | `tracking-tight` |
| `h3` | `text-lg font-semibold` (Geist) | 18 / 1.4 | 600 | normal |
| Corpo de lição | `text-base leading-[1.75]` | 16 / 28 | 400 | normal |
| Lead (abaixo do h1) | `text-lg leading-relaxed text-muted-foreground` | 18 / 29 | 400 | normal |
| Interface | `text-sm` | 14 / 20 | 400–500 | normal |
| Metadado | `text-[13px] text-muted-foreground` ou `font-mono text-xs` | 12–13 | 400 | normal |
| Números | `font-mono tabular-nums` | contexto | 400–500 | normal |

## Regras

- `font-display` **só** em `h1` e `h2` (o `globals.css` já aplica). Não use em botões, labels ou corpo.
- Nada de `font-black` (900) nem `font-extrabold`. O máximo é 600.
- Nada de caixa-alta espaçada (`uppercase tracking-widest`) para rótulos. Para dar cara de "metadado", use `font-mono text-xs text-muted-foreground` em minúsculas: `lição 03 · 4 tópicos`.
- Não pule níveis de título (h2 → h4). O conteúdo do TipTap já gera h1–h3; o `Viewer` deve mapear para essa escala.
- Largura de leitura das lições: `max-w-[720px]` (cerca de 70 caracteres por linha).
- Números que mudam (pixels, contadores) usam `tabular-nums` para não pular.

## Conteúdo das lições (TipTap)

**Decisão do PR 3:** o conteúdo é estilizado pelas próprias extensões do TipTap, sem `@tailwindcss/typography`. A configuração fica em `src/lib/tiptap/extensions/lesson-extensions.ts`, compartilhada pelo `Editor` e pelo `Viewer`, então o que o professor edita é o que o aluno lê. Os títulos usam uma extensão `Heading` com classes por nível; o resto vai pelas opções do `StarterKit`. As classes `prose` saíram (o plugin nunca foi instalado).

Se um dia o plugin for adotado, ele entra com `@plugin "@tailwindcss/typography";` no `globals.css` e uma variante `prose-eixos` com os tokens acima.

Classes por nó:

| Nó | Classes |
|---|---|
| Heading 1 | `font-display text-4xl font-semibold tracking-tight mt-12 mb-4` |
| Heading 2 | `font-display text-2xl font-semibold tracking-tight mt-10 mb-3` |
| Heading 3 | `text-lg font-semibold mt-8 mb-2` |
| Paragraph | `text-base leading-[1.75] text-foreground/90` |
| Blockquote | `surface-tint text-axis-z-fg rounded-lg px-4 py-3 not-italic [&>p]:text-foreground` |
| Código inline | `font-mono text-[0.9em] bg-muted text-[var(--code-type)] rounded-sm px-1.5 py-0.5` |
| Link | classe `editor-link` (já redefinida no `globals.css`) |
| HR | `border-border my-10` |
