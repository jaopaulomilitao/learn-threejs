<!--
  descrição do pr final: vander-furtuna:main -> jaopaulomilitao/learn-threejs:main
  uso: gh pr create --repo jaopaulomilitao/learn-threejs --base main --head vander-furtuna:main --body-file docs/migracao/pr-final.md
  os prints vêm do main do fork (docs/prints); antes de abrir, apagar este comentário.
-->

## Nova identidade visual: "Eixos de luz"

Oi, João! Este PR traz uma nova identidade visual para o Graphics IsCool, feita num fork em fases pequenas. O trabalho é de interface, acessibilidade e consistência. A lógica da plataforma (Firebase, rotas, cena 3D) não muda, com uma exceção: os dados de lições, equipes e roadmap passaram para um cache compartilhado (veja "Cache dos dados" abaixo).

### A ideia

A interface passa a falar a língua de um viewport 3D. As três cores do logo viram os eixos X, Y e Z do Three.js, cada uma com um papel:

- **X (vermelho):** prática (rodar código, começar lição)
- **Y (verde):** progresso e pixels
- **Z (azul):** foco e item ativo

A profundidade vem de uma única "luz de cima": botões e cards são placas iluminadas, ações de prática são teclas físicas e os nós do roadmap viram esferas. A cena 3D da landing continua no centro, agora sem o card de vidro por cima.

Resumo das regras: `docs/DESIGN.md`. Detalhes e motivos: `docs/identidade/`.

### Antes / depois

Capturas do `main` do original e do fork, com a mesma base de teste, em 1280 × 800 (mobile em 390 × 844). O "depois" está no tema escuro, que passa a ser o padrão; o modo "papel" é o tema claro.

| Tela | Antes | Depois |
|---|---|---|
| Landing | ![Landing, antes](https://raw.githubusercontent.com/vander-furtuna/learn-threejs/main/docs/prints/antes-landing.webp) | ![Landing, depois](https://raw.githubusercontent.com/vander-furtuna/learn-threejs/main/docs/prints/depois-landing.webp) |
| Login | ![Login, antes](https://raw.githubusercontent.com/vander-furtuna/learn-threejs/main/docs/prints/antes-login.webp) | ![Login, depois](https://raw.githubusercontent.com/vander-furtuna/learn-threejs/main/docs/prints/depois-login.webp) |
| Lição | ![Lição, antes](https://raw.githubusercontent.com/vander-furtuna/learn-threejs/main/docs/prints/antes-licao.webp) | ![Lição, depois](https://raw.githubusercontent.com/vander-furtuna/learn-threejs/main/docs/prints/depois-licao.webp) |
| Roadmap (aluno) | ![Roadmap (aluno), antes](https://raw.githubusercontent.com/vander-furtuna/learn-threejs/main/docs/prints/antes-roadmap.webp) | ![Roadmap (aluno), depois](https://raw.githubusercontent.com/vander-furtuna/learn-threejs/main/docs/prints/depois-roadmap.webp) |
| Equipes (admin) | ![Equipes (admin), antes](https://raw.githubusercontent.com/vander-furtuna/learn-threejs/main/docs/prints/antes-equipe.webp) | ![Equipes (admin), depois](https://raw.githubusercontent.com/vander-furtuna/learn-threejs/main/docs/prints/depois-equipe.webp) |
| Mobile (390px) | ![Mobile (390px), antes](https://raw.githubusercontent.com/vander-furtuna/learn-threejs/main/docs/prints/antes-mobile.webp) | ![Mobile (390px), depois](https://raw.githubusercontent.com/vander-furtuna/learn-threejs/main/docs/prints/depois-mobile.webp) |

### O que mudou, por fase

Cada fase foi um PR revisado no fork, com a descrição do que mudou e das telas afetadas:

1. Documentação (`docs/`): [#1](https://github.com/vander-furtuna/learn-threejs/pull/1)
2. Fundação: tokens, fontes (Funnel Display, Geist, Geist Mono), primitivos: [#2](https://github.com/vander-furtuna/learn-threejs/pull/2)
3. Atualização das dependências, pnpm e CI: [#3](https://github.com/vander-furtuna/learn-threejs/pull/3)
4. Shell: sidebar, header mobile, páginas vazias: [#4](https://github.com/vander-furtuna/learn-threejs/pull/4)
5. Lição e editor: tipografia do conteúdo, bloco de código, toasts: [#5](https://github.com/vander-furtuna/learn-threejs/pull/5)
6. Roadmap: nós em esfera, arestas, barra de admin: [#6](https://github.com/vander-furtuna/learn-threejs/pull/6), com os textos ajustados em [#8](https://github.com/vander-furtuna/learn-threejs/pull/8)
7. Login e equipes: saída do NextUI: [#7](https://github.com/vander-furtuna/learn-threejs/pull/7)
8. Landing: hero sobre a cena, inspetor da luz, progresso real do carregamento: [#9](https://github.com/vander-furtuna/learn-threejs/pull/9)
9. Virada: tema escuro como padrão, modo "papel", limpeza de dependências: [#10](https://github.com/vander-furtuna/learn-threejs/pull/10)

Depois das fases, a partir dos testes:

- Campo de pixels das equipes que transbordava o card: [#11](https://github.com/vander-furtuna/learn-threejs/pull/11)
- Landing com a cena em foco e a cena clara no modo "papel": [#12](https://github.com/vander-furtuna/learn-threejs/pull/12)
- Quebra de linha dentro dos blocos de código: [#13](https://github.com/vander-furtuna/learn-threejs/pull/13)
- Cache dos dados com TanStack Query: lições em [#14](https://github.com/vander-furtuna/learn-threejs/pull/14), equipes e roadmap em [#16](https://github.com/vander-furtuna/learn-threejs/pull/16)

### Correções que vieram junto

- `button.tsx` usava classes do Tailwind v4 (`in-data-*`, `has-data-*`, `ring-3`) que não funcionavam na 3.4 que o projeto usava.
- O `<Toaster>` era importado no layout raiz mas não renderizado; login e landing agora mostram avisos.
- No login, a senha começava visível; agora começa oculta, e os campos têm label e `autoComplete`.
- Os tópicos da sidebar eram `<p onClick>`; agora são botões acessíveis por teclado.
- `alert()` e `window.confirm()` viraram toasts e diálogos.
- `prefers-reduced-motion` passa a ser respeitado, inclusive na câmera da cena 3D.

### Cache dos dados

Dois problemas tinham a mesma causa, os dados do Firestore guardados em várias cópias soltas:

- salvar uma prática só atualizava a sidebar depois de recarregar a página;
- criar ou excluir uma equipe, ou dar pixels, trocava a tela inteira pelo skeleton e apagava a busca.

Agora lições, equipes e roadmap vêm de um cache único do TanStack Query (os arquivos `api/queries.ts` de cada feature):

- Salvar, ocultar, reordenar e excluir uma prática atualizam a lista na hora. O mesmo vale para criar e excluir equipes, dar pixels e mover alunos.
- Se a gravação falhar, a tela volta ao estado anterior e aparece um aviso.
- O skeleton aparece só no primeiro carregamento. Voltar para uma tela já visitada a mostra na hora, e a atualização roda em segundo plano.
- O `useLessonStore` ficou só com estado de interface. O `useTeamStore` saiu. O `useRoadmapStore` continua como a cópia do mapa em edição, preenchida pelo cache.
- Equipes e roadmap ganharam uma mensagem de erro com o botão "Tentar de novo".

### Dependências

- Atualizadas para as versões atuais: Next 16, React 19, Tailwind 4 (tema no `@theme` do `globals.css`, sem `tailwind.config.ts`), TipTap 3, `@react-three/fiber` 9, `@xyflow/react` 13, Firebase 12, ESLint 10 (flat config), TypeScript 7.
- Gerenciador de pacotes: pnpm (`pnpm-lock.yaml`; o `package-lock.json` estava desatualizado e foi removido).
- Removidas: `@nextui-org/react`, `@nextui-org/skeleton`, `react-icons` (ícones unificados em `lucide-react`), `react-rewards`, `tailwindcss-animate` e `@types/uuid`.
- Adicionadas: `@tanstack/react-query` (cache dos dados).
- Adicionadas só para desenvolvimento:
  - `@tailwindcss/postcss` (Tailwind 4);
  - `@typescript/native` (TypeScript 7);
  - `@tanstack/react-query-devtools`: painel que aparece só no `pnpm dev` e não vai para a produção.

### Decisões que deixei fáceis de mudar

- **Tema escuro como padrão.** Para voltar ao claro, troque `defaultTheme` para `"light"` no `src/app/layout.tsx`.
- **Arquivos que parecem sem uso** (`LessonList.tsx`, `ButtonMenuAside.tsx`, `ImageUploader.tsx`, `app/edit/page.tsx`) não foram removidos. Se não forem mais usados, posso removê-los neste PR.
- **Dependências atualizadas e pnpm.** Ficaram num commit/PR separado das mudanças de tela; se preferir, dá para revertê-lo sozinho.

### Como testar

1. `pnpm install --frozen-lockfile && pnpm dev`
2. Navegar como visitante, aluno e admin: landing → login → lição → roadmap → equipe.
3. Como admin:
   - mudar o título de uma prática e salvar: a sidebar mostra o título novo sem recarregar a página;
   - criar e excluir uma equipe com algo digitado em "Buscar": a lista muda sem skeleton, e a busca continua lá.
4. Ligar "reduzir movimento" no sistema e repetir.

Qualquer ajuste, é só comentar aqui que eu faço no fork e o PR se atualiza.
