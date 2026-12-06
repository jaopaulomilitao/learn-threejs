# 02 · Tokens

Todos os tokens vivem em CSS custom properties no `globals.css` ([base](../base/styles/globals.css)) e são expostos ao Tailwind 4 pelo bloco `@theme inline` do mesmo arquivo (não há `tailwind.config.ts`). Os nomes do shadcn foram mantidos, então os componentes de `src/components/ui/` continuam funcionando.

## Cor

### Superfícies e texto

| Token (classe Tailwind) | Viewport `.dark` | Papel `:root` | Quando usar |
|---|---|---|---|
| `background` (`bg-background`) | `#08090B` | `#F7F7F5` | fundo de página |
| `panel` (`bg-panel`) | `#0C0D10` | `#FFFFFF` | sidebar, header mobile, barras fixas |
| `card` (`bg-card` / `surface-card`) | `#121316` | `#FFFFFF` | seções, painéis, sheets |
| `popover` (`bg-popover`) | `#17181C` | `#FFFFFF` | menus, tooltips, toasts |
| `secondary` (`surface-raise`) | `#222429` | `#EFEFEC` | botões secundários, aba ativa, chips elevados |
| `muted` (`bg-muted`) | `#16181C` | `#EFEFEC` | skeleton, código inline |
| `accent` (`bg-accent`) | `#1C1E23` | `#E8E8E4` | hover de item de lista e de botão ghost |
| `foreground` (`text-foreground`) | `#EDEEF0` | `#101114` | texto principal |
| `muted-foreground` (`text-muted-foreground`) | `#8E929B` | `#5F636B` | texto secundário, metadados |
| `border` (`border-border`) | branco 8% | preto 8% | divisórias de 1px |
| `input` (`border-input`) | branco 12% | preto 12% | contorno de campo, trilho do switch |
| `ring` (`ring-ring`) | `#3D8BFF` | `#1F6FE5` | anel de foco |
| `primary` (`surface-ink`) | `#E8E9EC` | `#101114` | botão principal ("ink") |
| `destructive` (`text-destructive`) | `#FF6A5F` | `#C7321F` | erro e exclusão, sempre com ícone e texto |

### Eixos (RGB)

| Eixo | Papel | Forma (`bg-axis-*`) escuro / claro | Texto (`text-axis-*-fg`) escuro / claro |
|---|---|---|---|
| **X** | Prática: rodar código, abrir sandbox, começar | `#FF5A4E` / `#E5402F` | `#FF6A5F` / `#C7321F` |
| **Y** | Progresso: concluído, pixels | `#22D38C` / `#0E9F63` | `#2BD893` / `#0B7A4C` |
| **Z** | Foco: ativo, link, em andamento | `#3D8BFF` / `#1F6FE5` | `#5C9DFF` / `#1B5FC4` |
| luz | Ponto de luz da cena 3D | `#FFCC00` / `#E0A800` | só decorativo |

Regras:

- Use a variante `-fg` para **texto** e a variante sem sufixo para **formas** (preenchimentos, ícones grandes, esferas).
- O botão de prática no tema claro usa `#C9372A` (`--surface-practice-fill`) para o texto branco passar 4.5:1.
- Opacidade funciona normalmente: `bg-axis-z/10`, `border-axis-y/30`. O config usa `color-mix` com `<alpha-value>`.
- Cor de lição (`lesson.colorTag`) continua livre, escolhida pelo professor. Ela só aparece no **pixel** de 12 a 14px ao lado do título, nunca como fundo de área grande.

### Código

O tema de sintaxe "eixos" está em [`code-theme.css`](../base/styles/code-theme.css). Ele substitui o `atom-one-dark`. As cores dos eixos **não** aparecem no código, para não confundir "x vermelho" com "número" ou "palavra-chave".

| Token | Escuro | Claro | Tokens hljs |
|---|---|---|---|
| `--code-keyword` | `#8DB9FF` | `#1B5FC4` | keyword, literal |
| `--code-type` | `#F2C66D` | `#8A5A00` | class, type, built_in |
| `--code-function` | `#7FE0B4` | `#0B7A4C` | title.function |
| `--code-number` | `#FFA88F` | `#B4402A` | number |
| `--code-string` | `#B8E08A` | `#4D7A12` | string, regexp |
| `--code-property` | `#EDEEF0` | `#101114` | attr, property |
| `--code-comment` | `#7C818A` | `#6B6F77` | comment (itálico) |

## Tipografia

| Papel | Família | Classe | Pesos |
|---|---|---|---|
| Display (h1, h2) | Funnel Display | `font-display` | 600 |
| Interface e texto | Geist | `font-sans` (padrão) | 400, 500, 600 |
| Números, código, metadados | Geist Mono | `font-mono` | 400, 500 |

Escala e regras de uso em [04-tipografia](./04-tipografia.md).

## Forma

| Raio | Classe | Uso |
|---|---|---|
| 6px | `rounded-sm` | chips, `kbd`, código inline, pixel de lição (3px) |
| 8px | `rounded-md` | itens de lista da sidebar |
| 10px | `rounded-lg` | campos, menus |
| 14px | `rounded-xl` | cards, blocos de código, sheets |
| pílula | `rounded-full` | botões, abas, switch, status chip |

Espaçamento: base 4, na sequência 4 · 8 · 12 · 16 · 24 · 32 · 48 · 72px (no Tailwind: `1, 2, 3, 4, 6, 8, 12` e `[72px]`). Superfícies se separam por espaço e luz, não por borda cinza grossa.

## Movimento

| Token | Valor | Uso |
|---|---|---|
| `duration-fast` | 120ms | hover, troca de cor, press |
| `duration-base` | 200ms | abas, switch, tooltip, acordeão |
| `duration-slow` | 320ms | sheet, troca de lição, toast |
| `ease-out` | `cubic-bezier(.23, 1, .32, 1)` | padrão de entrada |
| `ease-raise` | `cubic-bezier(.6, .6, 0, 1)` | placa de relevo (hover e press) |
| `ease-exit` | `cubic-bezier(.4, 0, .6, 1)` | saídas |
| `ease-push` | `cubic-bezier(.22, 1.32, .36, 1)` | tecla física (soltar) |
| `ease-spring` | `linear(0, .4 10%, .92 28%, 1.04 40%, 1.01 60%, 1)` | indicador de aba |

Detalhes em [05-movimento](./05-movimento.md).

## De → para (tabela de migração)

Use esta tabela ao percorrer os arquivos. As classes `main-*` continuam no config como **deprecadas** até o último PR.

| Hoje | Novo |
|---|---|
| `bg-main-white`, `bg-[#F8FAFC]`, `bg-slate-50` (fundo de página) | `bg-background` |
| `bg-white` (sidebar, header) | `bg-panel` |
| `bg-white border border-slate-200 rounded-2xl/3xl shadow-*` (card) | `surface-card rounded-xl` |
| `text-main-black`, `text-slate-800/900` | `text-foreground` |
| `text-slate-400/500/600` | `text-muted-foreground` |
| `border-slate-100/200/300` | `border-border` (divisória) ou `border-input` (campo) |
| `bg-main-black text-white` (botão) | `<Button>` (variant `default`) |
| `bg-main-green` (salvar, sucesso) | `<Button>` (default); sucesso = `toast.success` |
| `bg-main-green`, `text-main-green` (concluído) | `text-axis-y-fg`, `sphere [--sphere:var(--axis-y)]` |
| `orange-500` (ativo, pixels) | ativo = `axis-z`; pixels = `axis-y` |
| `indigo-*` (side quest) | forma de losango, mesma cor do status |
| `text-main-blue`, `rgb(80,163,163)` (links) | `text-axis-z-fg` |
| `text-red-400` (números dos tópicos) | `font-mono text-muted-foreground` |
| `bg-red-50 text-red-500` (erro) | `text-destructive` + ícone, ou `toast.error` |
| `bg-blue-50 border-blue-200` (aviso admin) | `<StatusChip tone="z">` |
| `bg-orange-50 border-orange-200` (aviso visitante) | `<StatusChip tone="neutral" action={...}>` |
| `bg-[#2A3649]` (lição selecionada) | `surface-raise` |
| `#334155` / `#1e293b` (bloco de código) | `CodeBlockComponent` novo + `code-theme.css` |
| `font-black` | `font-semibold` (+ `font-display` se for título) |
| `uppercase tracking-wider/widest` | remover; usar `text-[13px] text-muted-foreground` ou `font-mono` |
| `rounded-2xl`, `rounded-3xl`, `rounded-[32px]` | `rounded-xl` (card) ou `rounded-full` (botão) |
| `shadow-xs/sm/md/lg/xl/2xl` em cards | `surface-card` (a sombra vem do sistema) |
| `backdrop-blur-*` em cards | remover |
| `animate-pulse` como estado | remover; usar halo estático ou ícone |
