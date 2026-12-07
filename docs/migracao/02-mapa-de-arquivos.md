# 02 · Mapa de arquivos

Todos os arquivos de `src/` com interface, o que muda em cada um e em qual PR. "Base" indica que há arquivo pronto em [`docs/base/`](../base).

## Configuração e estilos

| Arquivo | Mudança | PR | Base |
|---|---|---|---|
| `tailwind.config.ts` | removido no PR de dependências (Tailwind 4); o tema foi para o `@theme` do `globals.css` | 1, deps | — |
| `src/app/globals.css` | tokens papel/viewport, elevação, movimento, reduced motion; `@theme` do Tailwind 4 com cores, fontes, raios, curvas e durações; `main-*` deprecado | 1, deps (e 7 remove `main-*`) | ✓ |
| `src/app/code-theme.css` | novo: tema de sintaxe "eixos" | 1 | ✓ |
| `src/app/fonts/` | novo: Funnel Display (variável) + `OFL.txt` | 1 | — |
| `src/app/layout.tsx` | fontes, `ThemeProvider`, `Toaster` único, `viewport.themeColor` | 1 (e 7 muda o padrão) | ✓ |
| `components.json` | sem mudança (já aponta para lucide e neutral) | — | — |

## Primitivos (`src/components/ui/`)

| Arquivo | Mudança | PR | Base |
|---|---|---|---|
| `button.tsx` | variantes da identidade, só sintaxe v3 | 1 | ✓ |
| `input.tsx` | novo (substitui o Input do NextUI) | 1 | ✓ |
| `label.tsx` | novo | 1 | ✓ |
| `switch.tsx` | novo (polegar líquido) | 1 | ✓ |
| `segmented-tabs.tsx` | novo | 1 | ✓ |
| `pixel-counter.tsx` | novo | 1 | ✓ |
| `status-chip.tsx` | novo (substitui faixas com emoji) | 1 | ✓ |
| `sonner.tsx` | `toastOptions.classNames.toast = "surface-raise rounded-xl"` | 1 | — |
| `dialog.tsx`, `sheet.tsx`, `dropdown-menu.tsx`, `tooltip.tsx`, `accordion.tsx` | revisar classes v4 (`ring-3`, `in-data-*`); conteúdo `bg-popover`/`bg-panel` | 1 | — |
| `skeleton.tsx` + `skeleton/Skeleton.tsx` | unificar num só, `bg-muted`, sem pulse | 2 | — |
| `avatar.tsx` | fallback `surface-tint` com cor por eixo | 2 | — |
| `extension-button/ExtensionButton.tsx` | botão `ghost size="icon-sm"`, ícone lucide | 3 | — |
| `button-menu-aside/ButtonMenuAside.tsx` | parece sem uso: **não remover**, listar no PR final | final | — |
| `image-uploader/ImageUploader.tsx` | parece sem uso: **não remover**, listar no PR final | final | — |

## Layout

| Arquivo | Mudança | PR |
|---|---|---|
| `src/app/(dashboard)/layout.tsx` | `bg-background`, remove `<Toaster>` | 1–2 |
| `components/layout/sidebar/Sidebar.tsx` | lista de um nível, pixel, tópicos `<button>`, `PixelCounter`, `Dialog`, lucide | 2 |
| `components/layout/mobile-header/MobileHeader.tsx` | `bg-panel/90 backdrop-blur`, `aria-label` no menu, lucide | 2 |
| `components/layout/editor/Editor.tsx` | toolbar `ghost`, `alert` → `toast`, lucide | 3 |
| `components/layout/editor/Viewer.tsx` | classes das extensões ou `@tailwindcss/typography` | 3 |

## Páginas

| Arquivo | Mudança | PR |
|---|---|---|
| `src/app/page.tsx` (landing) | hero sobre a cena, inspetor, `useProgress`, reduced motion, créditos no rodapé | 6 |
| `src/app/login/page.tsx` | sai NextUI; `Label`, senha oculta por padrão, `autoComplete`, erro com `role="alert"` | 5 |
| `src/app/(dashboard)/learn/page.tsx` | `StatusChip`, estado vazio sem caixa | 2 |
| `src/app/(dashboard)/learn/[lessonId]/page.tsx` | cabeçalho da lição, `alert` → `toast` | 3 |
| `src/app/(dashboard)/roadmap/page.tsx` | fundo, barra de admin, `Controls`/`MiniMap`, `alert` → `toast` | 4 |
| `src/app/(dashboard)/team/page.tsx` | skeleton e contêiner | 5 |
| `src/app/edit/page.tsx` | editor antigo: manter; alinhar ao PR 3 só se for simples; perguntar no PR final | 3 / final |
| `src/app/setup/page.tsx` | uso interno; tirar emoji do log (opcional) | — |

## Features

| Arquivo | Mudança | PR | Base |
|---|---|---|---|
| `features/lessons/components/lesson-viewer/LessonViewer.tsx` | `animate-focus-in`, skeleton | 3 | — |
| `features/lessons/hooks/useLesson.ts` | `alert` → `toast` | 3 | — |
| `features/lessons/components/lesson-list/LessonList.tsx` | parece sem uso: **não remover**; trocar o import do NextUI se for preciso para desinstalar o pacote | 5 | — |
| `features/roadmap/components/QuestNode.tsx` | esferas, sem pulse, losango para side quest | 4 | ✓ |
| `features/roadmap/components/DividerNode.tsx` | linha `border-border`, rótulo mono minúsculo | 4 | — |
| `features/roadmap/components/QuestSheet.tsx` | `bg-panel`, labels, botão `practice`, lucide | 4 | — |
| `features/roadmap/store/useRoadmapStore.ts` | estilo das arestas por status | 4 | — |
| `features/teams/components/StudentTeamView.tsx` | `surface-card`, `PixelCounter`, lista de membros | 5 | — |
| `features/teams/components/AdminTeamView.tsx` | sai NextUI; `Input`, `Button`, `Dialog`; confete → split RGB (opcional) | 5 | — |
| `lib/tiptap/extensions/CodeBlockComponent.tsx` | superfície + tema "eixos", lucide | 3 | ✓ |

## Dependências

| Pacote | Ação | PR |
|---|---|---|
| `@nextui-org/react`, `@nextui-org/skeleton` | remover | 5 |
| `react-icons` | remover quando não houver imports | 7 |
| `react-rewards` | remover se o split RGB substituir o confete | 7 |
| `react-lottie` | manter enquanto `edit/page.tsx` existir | — |
| `@tailwindcss/typography` | não instalado: o PR 3 estilizou o conteúdo pelas extensões do TipTap (`lesson-extensions.ts`) | 3 |
| `next/font` Inter e DM Sans | remover do `layout.tsx` | 1 |
