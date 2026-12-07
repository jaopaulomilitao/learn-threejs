# 00 · Diagnóstico da interface atual

Levantamento feito no código de `main` (Next 14.2.13, Tailwind 3.4.1, shadcn com estilo `radix-nova`). Os números vêm de buscas no `src/` e servem de linha de base para medir a migração.

## 1. Três sistemas de cor ao mesmo tempo

| Sistema | Onde | Situação |
|---|---|---|
| Tokens shadcn em `oklch` (`--background`, `--primary`…) | `globals.css` | só cinzas; o tema `.dark` existe, mas **nunca é ativado** (o `body` força `bg-main-white`) |
| Paleta `main-*` em hex | `tailwind.config.ts` | `main-black` aparece **53×**, `main-green` 10×, `main-white` 8×, `main-blue` 2× |
| Classes soltas do Tailwind e hex inline | componentes | `slate-*` em mais de 150 usos; `orange-500` 9×; `indigo-*` 3×; hex inline em 7 arquivos (`#2A3649`, `#F8FAFC`, `#334155`, `#1e293b`…) |

Efeito: o laranja virou a cor de "ativo" e de "pixels" sem ligação com o logo, e o mesmo papel (por exemplo "texto secundário") tem quatro tons diferentes de cinza.

## 2. Bibliotecas sobrepostas

| Tipo | Hoje | Destino |
|---|---|---|
| UI | `@nextui-org/react` (login, `AdminTeamView`, `LessonList`) + shadcn/Radix (resto) | só shadcn/Radix |
| Ícones | `react-icons` (Fi, Md, Lu, Fa) em **15 arquivos** + `lucide-react` em 5 | só `lucide-react` (é o `iconLibrary` do `components.json`) |
| Fontes | Inter, DM Sans e Geist carregadas; só a Inter é usada (`font-sans`) | Funnel Display + Geist + Geist Mono |
| Tema de código | `highlight.js/styles/atom-one-dark.css` + cores inline no `CodeBlockComponent` | `code-theme.css` ("eixos") |

## 3. Classes do Tailwind v4 num projeto v3

O CLI do shadcn v4 gerou `components/ui/button.tsx` (e possivelmente outros) com variantes que **só existem no Tailwind v4**: `in-data-[slot=...]`, `has-data-[icon=...]`, `ring-3`. No Tailwind 3.4 essas classes não geram CSS, então partes dos estados de foco e de tamanho não funcionam. Além disso, opacidades como `bg-input/30` não funcionam com cores definidas como `var(--input)` puro.

A base proposta usa só sintaxe v3 e define as cores com `color-mix(... <alpha-value>)`, o que faz as opacidades funcionarem. Migrar para Tailwind v4 é uma decisão separada (ver [plano](./01-plano-de-fases.md#fora-do-escopo)).

## 4. Padrões a remover

| Padrão | Ocorrências |
|---|---|
| `alert()` | 8 (lição, roadmap, edit, Editor ×3, useLesson) |
| `window.confirm()` | 2 (Sidebar, LessonList) |
| `animate-pulse` como estado | `QuestNode` (quest ativa, principal e side) |
| Emoji na interface | `learn/page.tsx` (🛠️, 👋); `setup/page.tsx` (✅ ❌ 🎉 no log de importação) |
| Cards grandes demais | `rounded-2xl` 12×, `rounded-3xl` 4×, `rounded-[32px]` 1× |
| Vidro fosco com `shadow-2xl` | landing (painel do título, créditos e painel da luz) |
| Card dentro de card | Sidebar (acordeão `bg-main-black` dentro da sidebar branca, com itens `bg-[#2A3649]` dentro) |
| Caixa-alta espaçada | landing, `DividerNode`, `QuestSheet`, `StudentTeamView`, painel da luz |
| Campos sem label visível | login (só placeholder) |
| Senha visível por padrão | login (`useState(true)` para `isVisible`) |
| Tópicos clicáveis em `<p onClick>` | Sidebar (inacessível por teclado) |
| `Toaster` não renderizado no root | importado em `app/layout.tsx` sem uso; só existe no dashboard |
| `prose prose-slate` sem o plugin | `Viewer.tsx` (o `@tailwindcss/typography` não está instalado) |

## 5. Movimento sem sistema

- Durações de 200ms, 300ms, 1000ms e `delay-500` na landing.
- Acordeão com `cubic-bezier(0.87, 0, 0.13, 1)` (ease-in-out forte, parece travado ao abrir).
- Nenhuma regra de `prefers-reduced-motion`, e a cena 3D (câmera seguindo o mouse e `<Float>`) não respeita a preferência.

## 6. Código provavelmente sem uso

Não remover durante a migração. Eles são listados como pergunta no [PR final](./pr-final.md):

- `features/lessons/components/lesson-list/LessonList.tsx`: não é importado em nenhum lugar (usa NextUI e `ButtonMenuAside`).
- `components/ui/button-menu-aside/ButtonMenuAside.tsx`: só usado pelo `LessonList`.
- `components/ui/image-uploader/ImageUploader.tsx`: não é importado.
- `src/store/useLessonStore.ts`: duplicata de `features/lessons/store/useLessonStore.ts`?
- `app/edit/page.tsx`: editor antigo (usa `react-lottie` com o pato). A edição hoje acontece em `learn/[lessonId]` para admins.

## 7. O que já está bom e fica

- A **cena 3D da landing** (modelo, luz arrastável, pós-processamento): vira o centro da identidade.
- A **gamificação** (pixels, quests, equipes): só ganha forma visual coerente.
- O **logo RGB**: as cores dele viram o sistema.
- A estrutura por `features/` e os stores Zustand não são tocados.
- O `sonner`, o `next-themes` e o `radix-ui` já estão instalados e são aproveitados.
