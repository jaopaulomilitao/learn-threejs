# CLAUDE.md — learn-threejs (Graphics IsCool)

Plataforma de ensino de Computação Gráfica (UFC Sobral): professores publicam lições de Three.js, alunos estudam, seguem um roadmap gamificado (quests, pixels) e participam de equipes.

## Stack

- Next.js **16** (App Router, Turbopack), React 19, TypeScript (strict; `tsc` 7 nativo, com o 6 por baixo para o Next e o ESLint)
- Tailwind CSS **4** (configuração CSS-first no `globals.css`, sem `tailwind.config.ts`) + shadcn (estilo `radix-nova`, pacote único `radix-ui`) + `lucide-react`
- Zustand (stores por feature), Firebase (Auth, Firestore, Storage)
- `@react-three/fiber` + `drei` + `postprocessing` (cena da landing), TipTap + lowlight (lições), `@xyflow/react` (roadmap), `sonner` (toasts), `next-themes`

## Comandos

Gerenciador de pacotes: **pnpm** (versão fixada em `packageManager` no `package.json`). Não use `npm install`: não existe `package-lock.json`.

```bash
pnpm install --frozen-lockfile
pnpm dev             # http://localhost:3000
pnpm build           # atenção: ignora erros de TS (next.config.mjs) e não roda o ESLint
pnpm lint            # eslint (flat config em eslint.config.mjs)
pnpm exec tsc --noEmit   # use este para checar tipos de verdade
```

Não há testes automatizados. O CI (`.github/workflows/ci.yml`) roda instalação, `tsc`, lint e build em todo PR para o `main`, e o merge só é liberado com ele verde. Verifique mudanças de interface rodando o `dev` e abrindo as rotas: `/`, `/login`, `/learn`, `/learn/[id]`, `/roadmap`, `/team`.

## Estrutura

```
src/app/            rotas (App Router); (dashboard)/ tem sidebar
src/components/ui/  primitivos shadcn + componentes base da identidade
src/components/layout/  sidebar, mobile-header, editor (TipTap)
src/features/<x>/   api/ (firestore), components/, hooks/, store/ (zustand), types/
src/lib/            firebase config, utils (cn), extensões do tiptap
docs/               identidade visual e plano de migração (leia antes de mexer em UI)
```

## Convenções de código

- Identificadores e comentários em **inglês**. Comentários em minúsculas, com verbo direto: `// fetches the user gamification profile`.
- Textos da interface em **português do Brasil** (ver `docs/identidade/07-conteudo.md`).
- Diretórios novos em kebab-case (`components/pixel-counter`); componentes em PascalCase.
- Funções pequenas, nomes descritivos, sem duplicação. Componentes de cliente só quando há interação.
- Commits: Conventional Commits em inglês, imperativo (`feat(ui): add surface elevation tokens`).

## Identidade visual: regras obrigatórias

**Antes de qualquer mudança de interface, leia `docs/DESIGN.md`.** Ele tem prioridade sobre qualquer skill ou preferência genérica de design. Resumo:

- Cores só por token (`bg-background`, `text-muted-foreground`, `bg-panel`, `text-axis-z-fg`…). Nada de hex em `.tsx` (exceto dentro do `<Canvas>` 3D) e nada de `main-*`, `slate-*`, `orange-*` ou `indigo-*` novos.
- Eixos: `axis-x` = prática, `axis-y` = progresso, `axis-z` = foco. Erro usa `destructive` + ícone + texto.
- Elevação só pelas classes `surface-raise | surface-card | surface-ink | surface-practice | surface-tint | surface-field` (e `key-push`, `sphere`, `socket`). Sem `shadow-*` nem `backdrop-blur` em cards e sem `overflow-hidden` em elementos com placa.
- `font-display` só em h1/h2; números e código em `font-mono`. Sem `font-black` e sem `uppercase tracking-widest`.
- Raios: `rounded-sm` (6) · `rounded-lg` (10, campos) · `rounded-xl` (14, cards) · `rounded-full` (botões).
- Movimento: 120/200/320ms, `ease-out`; nada de `animate-pulse` como estado nem `transition-all`.
- Sem emoji na interface, sem `alert()` e sem `window.confirm()` (use `toast` do sonner e `Dialog`).
- Todo campo com `<Label>` visível; ações são `<button>`/`<a>`; botões só com ícone têm `aria-label`.

**Tailwind 4:** tokens, fontes, raios e durações ficam no `@theme` do `src/app/globals.css`; não existe `tailwind.config.ts`. Use os nomes do v4: `shadow-xs` (era `shadow-sm`), `outline-hidden` (era `outline-none`), `shrink-0`/`grow`, e o `!` de importante vai no fim (`m-0!`). Um `leading-*` explícito vence o `line-height` de `text-*` (também nas variantes responsivas). Antes de escrever uma classe incomum, confirme que ela existe no v4.

**Ícones:** sempre `lucide-react`. Ao tocar num arquivo que importa `react-icons`, troque os ícones dele.

## Migração em andamento

A interface está sendo migrada por fases. Siga **exatamente** o plano:

- Plano e ordem: `docs/migracao/01-plano-de-fases.md`
- O que muda em cada arquivo: `docs/migracao/02-mapa-de-arquivos.md`
- Especificação de cada tela: `docs/identidade/06-componentes.md`
- Arquivos prontos para copiar: `docs/base/` (cada um diz o destino na primeira linha)
- Checklist ao terminar uma fase: `docs/migracao/03-checklist-pr.md`

Regras da migração:

- Uma fase por branch e por PR. Não adiante trabalho de outra fase.
- Mude só a camada visual e de acessibilidade. Não altere lógica de Firebase, stores, rotas ou a cena 3D além do que a fase pede.
- Não remova os arquivos listados como "provavelmente sem uso" no diagnóstico; eles serão discutidos no PR final.
- Não adicione dependências sem perguntar, exceto as previstas no plano.
- Ao terminar uma fase, rode `pnpm exec tsc --noEmit` e `pnpm lint`, percorra o checklist e descreva no PR o que mudou, com a lista de telas afetadas.
