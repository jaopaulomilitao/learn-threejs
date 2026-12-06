# 04 · Templates de PR e issue

O trabalho acontece em PRs **dentro do fork** (`vander-furtuna/learn-threejs`). O repositório original só recebe o [PR final](./pr-final.md).

## PRs internos no fork

Abra sempre com destino ao `main` do fork:

```bash
gh pr create --base main --title "<tipo>(<escopo>): <resumo>"
```

Cole o modelo abaixo na descrição. Título no padrão Conventional Commits, por exemplo `feat(ui): foundation — tokens, fonts and primitives`.

```markdown
## Fase

PR <n> de 7 do plano em `docs/migracao/01-plano-de-fases.md`.

## O que muda

- …

## Antes / depois

| Tela | Antes | Depois |
|---|---|---|
| … | (print) | (print) |

## Como testar

1. `pnpm install --frozen-lockfile && pnpm dev`
2. …

## Checklist

(copiar de `docs/migracao/03-checklist-pr.md`)
```

Dica: salve esse modelo como `.github/pull_request_template.md` no fork. O GitHub e o `gh` passam a preenchê-lo sozinhos em todo PR novo. Antes do PR final, decida se esse arquivo vai junto para o original ou se sai do `main`.

### PR 0 — Documentação

**Título:** `docs: add "eixos de luz" visual identity and migration plan`

```markdown
## Fase

PR 0 de 7: documentação. Só adiciona `docs/`; nenhum arquivo de `src/` muda.

## O que entra

- `docs/DESIGN.md`: regras da identidade em uma página
- `docs/identidade/`: conceito, tokens, elevação, tipografia, movimento, componentes e textos
- `docs/migracao/`: diagnóstico, plano de fases, mapa de arquivos, checklist e templates
- `docs/base/`: arquivos prontos para copiar nas fases seguintes (não são importados pela aplicação)

## Próximo passo

PR 1: fundação (tokens, fontes e primitivos).
```

---

## Issue opcional no original

Se quiser ouvir o mantenedor **antes** de implementar, sem abrir PR, crie uma issue em `jaopaulomilitao/learn-threejs`:

```bash
gh issue create --repo jaopaulomilitao/learn-threejs \
  --title "Proposta: nova identidade visual (\"eixos de luz\")" --body-file issue.md
```

```markdown
Oi, João! Estou trabalhando num fork com uma proposta de nova identidade visual para o Graphics IsCool e pretendo abrir um PR quando estiver pronta. Antes de avançar, queria sua opinião em três pontos:

1. **Tema escuro como padrão**, com um modo claro ("papel") para leitura longa. A ideia é a interface parecer um viewport 3D, com as cores do logo (vermelho, verde e azul) viradas os eixos X, Y e Z do Three.js.
2. **Arquivos que parecem sem uso:** `LessonList.tsx`, `ButtonMenuAside.tsx`, `ImageUploader.tsx` e `app/edit/page.tsx` ainda são usados? Por enquanto não vou removê-los.
3. **Dependências:** no fork, atualizei tudo para as versões atuais (Next 16, React 19, Tailwind 4, TipTap 3) e troquei o npm pelo pnpm. Tudo bem levar isso junto no PR?

A documentação completa está em https://github.com/vander-furtuna/learn-threejs/tree/main/docs.
```

O link do fim só funciona depois que o PR 0 estiver no `main` do fork e enviado ao GitHub.
