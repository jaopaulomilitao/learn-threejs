# 03 · Elevação — "luz de cima"

Toda profundidade da interface vem de uma luz direcional imaginária no topo da tela. O que **sobe** recebe luz na borda superior, luz rebatida embaixo e projeta uma sombra de contato curta. O que é **campo** (onde se digita) fica plano. A técnica foi estudada no sistema de relevo do [kobra.systems](https://kobra.systems) e adaptada à paleta.

CSS completo: [`base/styles/globals.css`](../base/styles/globals.css), seção *elevation*.

## Anatomia de uma superfície elevada

```
┌──────────────────────────────┐ ← inset 0 1px 0        brilho de 1px no topo (lip)
│  ░░░░ luz interna superior   │ ← inset 0 8px 24px -4px
│          Rótulo               │   o texto fica no elemento, acima da placa
│  ▒▒▒▒ luz rebatida embaixo   │ ← inset 0 -4px 12px -4px (branca no escuro)
└──────────────────────────────┘ ← 0 0 0 1px            contorno escuro (edge)
   ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔   ← 6 camadas de sombra de contato (--contact)
```

A **placa** mora num `::before` posicionado atrás do conteúdo (`z-index: -1`, com `isolation: isolate` no elemento):

- **Hover** aplica `filter: brightness()` na placa; o texto não muda.
- **Press** aplica `scale: .985` só na placa; o rótulo fica parado e legível.
- **Transição** de 200ms com `ease-raise`.

## As superfícies

| Classe | Para quê | Exemplo |
|---|---|---|
| `surface-card` | Áreas grandes: seções, painéis, sheets, bloco de código | card de lição, painel da cena |
| `surface-raise` | Controles secundários e estados ativos | botão secundário, aba ativa, lição selecionada na sidebar, toast |
| `surface-ink` | A ação principal da tela (uma só) | "Entrar", "Salvar roadmap" |
| `surface-practice` | Ações de prática (eixo X) | "Rodar exemplo", "Começar pela primeira lição" |
| `surface-tint` | Chips coloridos pelo `currentColor` | `x −0.20`, `+40 px`, status chip, losango de side quest |
| `surface-field` | Campos de digitação (planos) | input, busca, trilho de abas |
| `key-push` | Modificador: transforma o botão em tecla física | usado junto de `surface-practice` |
| `sphere` | Esfera iluminada (defina `--sphere`) | nó do roadmap |
| `socket` | Encaixe afundado | nó bloqueado |

### Tinta (`surface-tint`)

A cor vem do texto: `className="surface-tint text-axis-y-fg"` gera uma placa com 9% da cor sobre o fundo, um contorno de 24% e o brilho de topo. Uma classe serve para os três eixos e para `destructive`.

### Tecla física (`key-push`)

- **Repouso:** face sólida de 5px embaixo (`0 5px 0 0 var(--push-face)`) e sombra projetada.
- **Hover:** sobe 1px e a face cresce para 6px.
- **Press:** afunda 4px e a face cai para 1px, em 110ms (`ease-out`).
- **Soltar:** volta com mola em 190ms (`ease-push`).
- O elemento ganha `margin-bottom: 5px` para a face não encostar no próximo bloco.
- **Use só para prática** (eixo X). Se tudo for tecla, nada é.

### Esfera (`sphere`)

Gradiente radial com o ponto de luz em `34% 28%`, sombra interna embaixo e sombra de contato. Os nós do roadmap usam `[--sphere:var(--axis-y)]` (concluída) e `[--sphere:var(--axis-z)]` (ativa). Ligar a esfera à aula de iluminação é intencional: o aluno vê na interface o mesmo modelo de luz que estuda.

## Regras

1. **Nunca empilhe placas.** Um `surface-raise` dentro de um `surface-card` está ok (controle sobre seção). Card dentro de card não.
2. **Não use `shadow-*` do Tailwind** em superfícies. A sombra é do sistema. As exceções são menus e popovers do Radix, que já têm sombra própria.
3. **Não use `overflow-hidden` no elemento com placa:** ele corta a sombra de contato. Para arredondar uma faixa interna, dê o raio na própria faixa (`rounded-t-xl`).
4. **Não use `backdrop-blur`** em cards. Vidro fosco só sobre a cena 3D, e mesmo assim prefira `surface-card`.
5. **`ring-*` do Tailwind usa `box-shadow`** e apaga a sombra das esferas. Para halo, use `outline` (`outline outline-[6px] outline-axis-z/20`).
6. **O tema precisa estar no `<html>`.** Os tokens de placa usam `var()` resolvido no elemento raiz; o `next-themes` com `attribute="class"` já faz isso.

## Acessibilidade

- O contorno de 1px (`edge`) garante que a placa exista mesmo para quem não percebe sombras sutis.
- O estado ativo nunca depende só da elevação: a aba ativa muda a cor do texto e o item da sidebar recebe `aria-current="page"`.
- `prefers-reduced-motion` zera transições e desliga o movimento da tecla (no `globals.css`).
