<!--
  descrição do pr final: vander-furtuna:main -> jaopaulomilitao/learn-threejs:main
  uso: gh pr create --repo jaopaulomilitao/learn-threejs --base main --head vander-furtuna:main --body-file docs/migracao/pr-final.md
  antes de abrir: preencher os prints, a lista de fases e apagar este comentário.
-->

## Nova identidade visual: "Eixos de luz"

Oi, João! Este PR traz uma nova identidade visual para o Graphics IsCool, feita num fork em fases pequenas. A lógica da plataforma (Firebase, stores, rotas, cena 3D) não muda: o trabalho é de interface, acessibilidade e consistência.

### A ideia

A interface passa a falar a língua de um viewport 3D. As três cores do logo viram os eixos X, Y e Z do Three.js, cada uma com um papel:

- **X (vermelho):** prática (rodar código, começar lição)
- **Y (verde):** progresso e pixels
- **Z (azul):** foco e item ativo

A profundidade vem de uma única "luz de cima": botões e cards são placas iluminadas, ações de prática são teclas físicas e os nós do roadmap viram esferas. A cena 3D da landing continua no centro, agora sem o card de vidro por cima.

Resumo das regras: `docs/DESIGN.md`. Detalhes e motivos: `docs/identidade/`.

### Antes / depois

| Tela | Antes | Depois |
|---|---|---|
| Landing | (print) | (print) |
| Login | (print) | (print) |
| Lição | (print) | (print) |
| Roadmap | (print) | (print) |
| Equipe | (print) | (print) |
| Mobile | (print) | (print) |

### O que mudou, por fase

<!-- link de cada pr interno do fork -->

1. Documentação (`docs/`)
2. Fundação: tokens, fontes (Funnel Display, Geist, Geist Mono), primitivos
3. Shell: sidebar, header mobile, páginas vazias
4. Lição e editor: tipografia do conteúdo, bloco de código, toasts
5. Roadmap: nós em esfera, arestas, barra de admin
6. Login e equipes: saída do NextUI
7. Landing: hero sobre a cena, inspetor da luz, progresso real do carregamento
8. Virada: tema escuro como padrão, modo "papel", limpeza de dependências

### Correções que vieram junto

- `button.tsx` usava classes do Tailwind v4 (`in-data-*`, `has-data-*`, `ring-3`) que não funcionavam na 3.4 que o projeto usava.
- O `<Toaster>` era importado no layout raiz mas não renderizado; login e landing agora mostram avisos.
- No login, a senha começava visível; agora começa oculta, e os campos têm label e `autoComplete`.
- Os tópicos da sidebar eram `<p onClick>`; agora são botões acessíveis por teclado.
- `alert()` e `window.confirm()` viraram toasts e diálogos.
- `prefers-reduced-motion` passa a ser respeitado, inclusive na câmera da cena 3D.

### Dependências

- Atualizadas para as versões atuais: Next 16, React 19, Tailwind 4 (tema no `@theme` do `globals.css`, sem `tailwind.config.ts`), TipTap 3, `@react-three/fiber` 9, `@xyflow/react` 13, Firebase 12, ESLint 10 (flat config), TypeScript 7.
- Gerenciador de pacotes: pnpm (`pnpm-lock.yaml`; o `package-lock.json` estava desatualizado e foi removido).
- Removidas: `@nextui-org/react`, `@nextui-org/skeleton`, `react-icons` (ícones unificados em `lucide-react`)
- Adicionadas: <!-- ex.: @tailwindcss/typography -->

### Decisões que deixei fáceis de mudar

- **Tema escuro como padrão.** Para voltar ao claro, troque `defaultTheme` para `"light"` no `src/app/layout.tsx`.
- **Arquivos que parecem sem uso** (`LessonList.tsx`, `ButtonMenuAside.tsx`, `ImageUploader.tsx`, `app/edit/page.tsx`) não foram removidos. Se não forem mais usados, posso removê-los neste PR.
- **Dependências atualizadas e pnpm.** Ficaram num commit/PR separado das mudanças de tela; se preferir, dá para revertê-lo sozinho.

### Como testar

1. `pnpm install --frozen-lockfile && pnpm dev`
2. Navegar como visitante, aluno e admin: landing → login → lição → roadmap → equipe.
3. Ligar "reduzir movimento" no sistema e repetir.

Qualquer ajuste, é só comentar aqui que eu faço no fork e o PR se atualiza.
