# DESIGN.md — Graphics IsCool · "Eixos de luz"

Resumo normativo da identidade visual. É a fonte de verdade para pessoas e para agentes de código (Claude Code, Cursor, Codex). Os detalhes e o porquê estão em [`identidade/`](./identidade).

## Regras que não se quebram

1. **Use tokens, nunca hex.** Cores vêm de `bg-background`, `text-foreground`, `text-muted-foreground`, `bg-card`, `border-border`, `text-axis-*-fg` etc. Valores hexadecimais em `.tsx` são proibidos (exceto no `Canvas` do Three.js).
2. **Cada eixo tem um papel.**
   - `axis-x` (vermelho) = **prática**: rodar código, abrir sandbox, começar lição.
   - `axis-y` (verde) = **progresso**: quest concluída, pixels ganhos.
   - `axis-z` (azul) = **foco**: item ativo, link, anel de foco, quest em andamento.
   - Os três juntos só em momentos de marca (logo, conclusão de quest).
   - Erro **não** usa `axis-x`: usa `destructive` + ícone + texto.
3. **Elevação = luz de cima.** O que sobe usa `surface-raise`, `surface-card`, `surface-ink`, `surface-practice` ou `surface-tint`. Campos são planos (`surface-field`). Proibido `shadow-lg/xl/2xl` e `backdrop-blur` em cards.
4. **Um botão cheio por tela** (`variant="default"`). Ações de prática usam `variant="practice"`, que é uma tecla física.
5. **Tipografia:** `font-display` (Funnel Display) só em `h1`/`h2`; `font-sans` (Geist) para interface e texto; `font-mono` (Geist Mono) para números, unidades, coordenadas e código. Sem `font-black`, sem `uppercase tracking-widest`.
6. **Raios:** 6 (`rounded-sm`, chips) · 10 (`rounded-lg`, campos) · 14 (`rounded-xl`, cards) · pílula (`rounded-full`, botões). Sem `rounded-2xl/3xl/[32px]`.
7. **Movimento com motivo:** 120ms (press, hover), 200ms (abas, toggles), 320ms (sheets, troca de lição). Curva padrão `ease-out`. Nada de `animate-pulse` como estado. Respeite `prefers-reduced-motion` (já tratado no `globals.css`).
8. **Sem emoji na interface**, sem `alert()` e sem `window.confirm()`. Use `toast` (sonner) e `Dialog`.
9. **Todo campo tem `<Label>` visível**; placeholder é exemplo, não rótulo.
10. **Contraste mínimo de 4.5:1** para texto, inclusive labels pequenos em cinza. Os tokens `*-fg` já passam.

## Tokens (resumo)

| Token | Viewport (`.dark`) | Papel (`:root`) | Uso |
|---|---|---|---|
| `background` | `#08090B` | `#F7F7F5` | fundo da página |
| `panel` | `#0C0D10` | `#FFFFFF` | sidebar, barras |
| `card` | `#121316` | `#FFFFFF` | cards (`surface-card`) |
| `secondary` | `#222429` | `#EFEFEC` | botões elevados (`surface-raise`) |
| `foreground` | `#EDEEF0` | `#101114` | texto |
| `muted-foreground` | `#8E929B` | `#5F636B` | texto secundário |
| `border` | branco 8% | preto 8% | linhas |
| `input` | branco 12% | preto 12% | contorno de campo |
| `ring` | `#3D8BFF` | `#1F6FE5` | foco |
| `axis-x` / `-fg` | `#FF5A4E` / `#FF6A5F` | `#E5402F` / `#C7321F` | prática |
| `axis-y` / `-fg` | `#22D38C` / `#2BD893` | `#0E9F63` / `#0B7A4C` | progresso |
| `axis-z` / `-fg` | `#3D8BFF` / `#5C9DFF` | `#1F6FE5` / `#1B5FC4` | foco |

Valores completos: [`base/styles/globals.css`](./base/styles/globals.css).

## Componentes base

`Button` (default · secondary · outline · ghost · practice · destructive · link), `Input`, `Label`, `Switch`, `SegmentedTabs`, `PixelCounter`, `StatusChip`, `QuestNode`, `CodeBlockComponent`. Código em [`base/`](./base) e especificações em [`identidade/06-componentes.md`](./identidade/06-componentes.md).

## Ao criar uma tela nova

- [ ] Fundo `bg-background`; sidebar/barras `bg-panel`; seções `surface-card rounded-xl`.
- [ ] Um `h1` com `font-display`. Hierarquia sem pular níveis.
- [ ] Uma ação principal; o resto `secondary` ou `ghost`.
- [ ] Estados de carregando, vazio e erro escritos (ver [`identidade/07-conteudo.md`](./identidade/07-conteudo.md)).
- [ ] Testado com teclado (Tab, Enter, Esc) e com `prefers-reduced-motion`.
- [ ] Testado em 390px de largura.
