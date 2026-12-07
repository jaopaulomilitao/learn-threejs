# Bases prontas para copiar

Arquivos de referência da migração. **Nada aqui é importado pela aplicação**: o `globals.css` exclui esta pasta da varredura do Tailwind (`@source not`), o ESLint a ignora e o `next.config.mjs` ignora erros de tipo no build, então ela não interfere no projeto. Cada arquivo diz na primeira linha para onde vai (`// destination: ...`).

| Arquivo | Destino | Tipo |
|---|---|---|
| `styles/globals.css` | `src/app/globals.css` | substitui |
| `styles/code-theme.css` | `src/app/code-theme.css` | novo |
| `app/layout.tsx` | `src/app/layout.tsx` | substitui |
| `components/ui/button.tsx` | `src/components/ui/button.tsx` | substitui |
| `components/ui/input.tsx` | `src/components/ui/input.tsx` | novo (sai NextUI) |
| `components/ui/label.tsx` | `src/components/ui/label.tsx` | novo |
| `components/ui/switch.tsx` | `src/components/ui/switch.tsx` | novo |
| `components/ui/segmented-tabs.tsx` | `src/components/ui/segmented-tabs.tsx` | novo |
| `components/ui/pixel-counter.tsx` | `src/components/ui/pixel-counter.tsx` | novo |
| `components/ui/status-chip.tsx` | `src/components/ui/status-chip.tsx` | novo |
| `features/roadmap/components/QuestNode.tsx` | `src/features/roadmap/components/QuestNode.tsx` | substitui |
| `lib/tiptap/extensions/CodeBlockComponent.tsx` | `src/lib/tiptap/extensions/CodeBlockComponent.tsx` | substitui |

Ordem de cópia e em qual PR cada arquivo entra: [`../migracao/01-plano-de-fases.md`](../migracao/01-plano-de-fases.md).

## Convenções seguidas

- Comentários em inglês, minúsculos e com verbo direto, como pede o `project_context_ai.md` (`// fetches ...`).
- Sintaxe do **Tailwind 4** (versão do projeto). O tema (cores, fontes, raios, curvas e durações) está no `@theme` de `styles/globals.css`; não há `tailwind.config.ts`.
- Ícones de `lucide-react` (já é a biblioteca configurada no `components.json`).
- Primitivos de `radix-ui` (pacote único, já instalado).
