# 01 · Plano de fases

A migração foi dividida em **PRs pequenos e revisáveis dentro do fork** (`vander-furtuna/learn-threejs`). Cada fase entra no `main` do fork por um PR próprio. O repositório original (`jaopaulomilitao/learn-threejs`) só recebe **um PR, no fim**, com a migração completa (ver [PR final](#pr-final--sincronização-com-o-mantenedor)).

Até o PR 7, o tema padrão continua **claro ("papel")**, então telas migradas e não migradas convivem sem quebra visual grande. O PR 7 vira o padrão para o tema escuro ("viewport").

## Preparação do fork

Configuração única (já feita):

```bash
# adds the original repository as "upstream" (read only for us)
git remote add upstream https://github.com/jaopaulomilitao/learn-threejs.git

# makes gh open prs against the fork by default, not against upstream
gh repo set-default vander-furtuna/learn-threejs
```

Recomendado: impedir um `push` acidental para o original:

```bash
# blocks pushes to upstream; fetch keeps working
git remote set-url --push upstream no_push
```

### Ciclo de cada fase

```bash
# starts the phase from an up-to-date main
git checkout main
git pull origin main
git fetch upstream
git merge upstream/main        # brings any change the maintainer made meanwhile
git push origin main

# one branch per phase
git checkout -b feat/ui-fundacao

# ...work, commit...
git push -u origin feat/ui-fundacao

# opens the pr inside the fork (branch -> fork main)
gh pr create --base main --title "feat(ui): foundation — tokens, fonts and primitives"
```

Depois de revisar, faça o merge do PR no fork (`gh pr merge --squash`) e comece a próxima fase a partir do `main` atualizado.

> **Atenção no site do GitHub:** ao abrir um PR pela interface web, o GitHub sugere o repositório original como destino. Confira se o **base repository** é `vander-furtuna/learn-threejs` antes de criar.

Commits no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/), em inglês e no imperativo, como no restante do projeto: `feat(ui): add surface elevation tokens`, `refactor(sidebar): flatten lesson list`.

### Mantendo o fork em dia

Traga as mudanças do original **no início de cada fase** (o `git merge upstream/main` acima). Assim os conflitos aparecem pequenos e cedo, e não todos juntos no PR final. Se o mantenedor mexer em um arquivo que você está migrando, resolva o conflito priorizando a lógica dele e reaplicando só as classes visuais.

---

## PR 0 — Documentação (`docs/identidade-eixos-de-luz`)

**Objetivo:** registrar a identidade e o plano no fork antes de mexer em código.

- Adiciona `docs/` (este conjunto) sem alterar `src/`.
- Descrição: [`04-template-pr.md`](./04-template-pr.md#prs-internos-no-fork).

### Decisões pendentes do mantenedor

Três pontos dependem do dono do projeto. Como ele só vai ver o trabalho no PR final, seguimos com a opção indicada e deixamos cada uma **fácil de reverter**:

| Decisão | Seguimos com | Como reverter no fim |
|---|---|---|
| Tema escuro como padrão | escuro (PR 7) | trocar `defaultTheme` para `"light"` no `layout.tsx` (uma linha) |
| Remover `LessonList.tsx`, `ButtonMenuAside.tsx`, `ImageUploader.tsx`, `app/edit/page.tsx` | **não remover**; só marcar como sem uso no PR final | — |
| Atualizar dependências (Next 16, React 19, Tailwind 4) e adotar pnpm | atualizar ([PR de dependências](#pr-de-dependências), entre o PR 1 e o PR 2) | reverter o merge desse PR |

Opcional: se quiser a opinião dele antes de investir nas fases, abra uma **issue** (não um PR) no original só com essas três perguntas. O texto está em [`04-template-pr.md`](./04-template-pr.md#issue-opcional-no-original).

## PR 1 — Fundação

**Objetivo:** instalar tokens, fontes e primitivos sem redesenhar as telas.

| Ação | Arquivo |
|---|---|
| Copiar `base/styles/globals.css` | `src/app/globals.css` |
| Copiar `base/styles/code-theme.css` | `src/app/code-theme.css` |
| Copiar `base/tailwind.config.ts` (mantém `main-*` como deprecado; removido no PR de dependências, o tema foi para o `@theme` do `globals.css`) | `tailwind.config.ts` |
| Baixar Funnel Display e copiar `base/app/layout.tsx` | `src/app/fonts/`, `src/app/layout.tsx` |
| Remover `<Toaster>` duplicado | `src/app/(dashboard)/layout.tsx` |
| Remover `import 'highlight.js/styles/atom-one-dark.css'` (agora no `code-theme.css`) | `globals.css` antigo |
| Copiar primitivos | `src/components/ui/{button,input,label,switch,segmented-tabs,pixel-counter,status-chip}.tsx` |
| Toaster com placa | `src/components/ui/sonner.tsx`: `toastOptions.classNames.toast = "surface-raise rounded-xl"` |

**Verificar:** `pnpm build` e `pnpm lint` passam; as telas continuam reconhecíveis (fundo `#F7F7F5` quase igual ao atual); os botões shadcn existentes (`QuestSheet`) ganham o novo visual.

## PR de dependências

**Objetivo:** atualizar todas as dependências antes das fases de tela, sem mudar o visual.

- Next 16 (Turbopack), React 19, `@react-three/fiber` 9, TipTap 3, `@xyflow/react` 13, Firebase 12, ESLint 10 com flat config (`eslint.config.mjs`), TypeScript 7 (`tsc` nativo) com o 6 por baixo para o Next e o `typescript-eslint`.
- Tailwind 4: o tema sai do `tailwind.config.ts` e vai para o `@theme` do `globals.css`; classes renomeadas (`shadow-xs`, `outline-hidden`, `shrink-0`, `grow`, `m-0!`); `tailwindcss-animate` → `tw-animate-css`.
- pnpm no lugar do npm: `package-lock.json` removido, versão fixada em `packageManager`, scripts de instalação bloqueados listados em `pnpm-workspace.yaml`.
- `docs/base` acompanha: `globals.css` em v4, `tailwind.config.ts` removido, classes renomeadas.

**Verificar:** as telas ficam iguais às do PR 1, exceto pelas pequenas diferenças descritas no PR (paleta `slate-*`/`orange-*` em OKLCH e `leading-relaxed` respeitado em textos com `md:text-*`).

## PR 2 — Shell do dashboard

**Objetivo:** sidebar, header mobile e páginas vazias.

- `Sidebar.tsx`: lista de um nível, linha de lição com pixel, tópicos como `<button>`, rodapé com `PixelCounter`, `window.confirm` → `Dialog`, ícones lucide.
- `MobileHeader.tsx`: `bg-panel`, botão de menu `ghost` com `aria-label`.
- `(dashboard)/layout.tsx`: `bg-background`.
- `learn/page.tsx`: faixas com emoji → `StatusChip`; estado vazio sem caixa tracejada.

Especificação: [06-componentes → Shell](../identidade/06-componentes.md#shell-do-dashboard-dashboardlayouttsx-sidebar-mobileheader).

## PR 3 — Lição e editor

- `CodeBlockComponent.tsx` (base pronta).
- `Viewer.tsx`: classes das extensões (tabela em [04-tipografia](../identidade/04-tipografia.md#conteúdo-das-lições-tiptap)); decidir se instala `@tailwindcss/typography`.
- `LessonViewer.tsx`: `animate-focus-in` com `key={lessonId}`; skeleton no lugar de "Carregando...".
- `learn/[lessonId]/page.tsx`: cabeçalho da lição, breadcrumb, `alert` → `toast`.
- `Editor.tsx` e `ExtensionButton.tsx`: barra de ferramentas `ghost`, ícones lucide, `alert` → `toast`.
- `useLesson.ts`: `alert` → `toast`.

## PR 4 — Roadmap

- `QuestNode.tsx` (base pronta).
- `DividerNode.tsx`, estilo das arestas no `useRoadmapStore`, barra de admin, `Controls`/`MiniMap`.
- `QuestSheet.tsx`: labels nos campos de admin, botão `practice`.
- Split RGB ao concluir uma quest ([05-movimento](../identidade/05-movimento.md#5-split-rgb-conclusão-de-quest-momento-de-marca)).
- `alert` → `toast`.

## PR 5 — Login e equipes (sai o NextUI)

- `login/page.tsx`: `Input` + `Label` + `Button`, senha oculta por padrão, `autoComplete`.
- `AdminTeamView.tsx` e `StudentTeamView.tsx`: superfícies, `PixelCounter`, ícones lucide.
- `LessonList.tsx` e `ButtonMenuAside.tsx` usam NextUI mas parecem sem uso: **não remova**; troque só o import do NextUI, se for preciso para desinstalar o pacote, e liste-os no PR final.
- `npm uninstall @nextui-org/react @nextui-org/skeleton` e remover o plugin do NextUI, se existir.

## PR 6 — Landing

- Hero sobre a cena, inspetor da luz, progresso real do carregamento, créditos no rodapé.
- `prefers-reduced-motion`: desliga a câmera que segue o mouse e o `<Float>`.
- Especificação: [06-componentes → Landing](../identidade/06-componentes.md#landing-srcapppagetsx).

## PR 7 — Virada e limpeza

- `layout.tsx`: `defaultTheme="dark"`.
- Adicionar o switch "Modo papel" (no rodapé da sidebar), usando `useTheme()` do `next-themes`.
- Remover `main-*` do `@theme` do `globals.css` (o build mostra o que ainda usa).
- `pnpm remove react-icons` quando não houver mais imports (e `react-rewards`, se o split RGB o substituir).
- Atualizar `README.md` com um print da nova interface e um link para `docs/DESIGN.md`.

---

## PR final — sincronização com o mantenedor

**Quando:** depois do PR 7 entrar no `main` do fork.

```bash
# makes sure the fork contains everything from upstream before proposing
git checkout main
git pull origin main
git fetch upstream
git merge upstream/main
pnpm install --frozen-lockfile && pnpm build && pnpm lint
git push origin main

# opens the single pr from the fork main to the original repository
gh pr create --repo jaopaulomilitao/learn-threejs --base main --head vander-furtuna:main \
  --title "feat(ui): \"eixos de luz\" visual identity" --body-file docs/migracao/pr-final.md
```

- O texto do PR já está em [`pr-final.md`](./pr-final.md): complete os prints e os links dos PRs de cada fase antes de abrir.
- Com prints antes/depois de cada tela e um GIF dos momentos de movimento.
- Se preferir um histórico enxuto no original, abra o PR a partir de uma branch com os commits combinados (`git checkout -b release/eixos-de-luz && git reset --soft upstream/main && git commit`). Senão, os commits de cada fase contam a história da migração e ajudam a revisão.
- Se o mantenedor pedir mudanças, faça-as em branches no fork e faça merge no `main` do fork: o PR aberto se atualiza sozinho.

## Fora do escopo

- **Página `setup`** (importação de alunos, uso interno). Só tirar os emoji do log, se o mantenedor quiser.

## Ordem e dependências

```
fork ─ PR0 docs ─► PR1 fundação ─► deps ─┬─► PR2 shell ─► PR3 lição
                                         ├─► PR4 roadmap
                                         ├─► PR5 login/equipes
                                         └─► PR6 landing ───────────► PR7 virada
                                                                          │
original ◄──────────────────────────────── PR final (fork main → upstream main)
```

Os PRs 2 a 6 dependem só do PR 1 e do PR de dependências e podem ir em paralelo. O PR 7 depende de todos. Só o PR final sai do fork.
