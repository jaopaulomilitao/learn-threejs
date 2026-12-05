# 05 · Movimento

Movimento serve para **explicar uma mudança de estado**, não para enfeitar. Referência de linguagem: [transitions.dev](https://transitions.dev) (molas curtas, contadores rolando, entradas com desfoque).

## Durações e curvas

| Momento | Duração | Curva | Exemplo |
|---|---|---|---|
| Feedback imediato | 120ms | `ease-out` | hover de cor, press da placa |
| Troca de estado | 200ms | `ease-out` / `ease-raise` | abas, switch, tooltip, acordeão |
| Indicador deslizando | 260ms | `ease-spring` | aba ativa, segmento |
| Entrada de conteúdo | 320ms | `ease-out` | troca de lição, sheet, toast |
| Tecla física | 110ms (press) / 190ms (release) | `ease-out` / `ease-push` | botão "Rodar" |
| Dígitos rolando | 700ms | `linear()` com mola | contador de pixels |

Saídas são mais curtas que entradas e usam `ease-exit`.

## Padrões

### 1. Press (todas as superfícies)
A placa (`::before`) encolhe para `scale: .985`. O texto não se move. Já está no CSS de base; não adicione `active:scale-95` nos componentes.

### 2. Indicador de aba com mola
`SegmentedTabs` posiciona o indicador pelo índice ativo (`left: calc(4px + i * (100% - 8px) / n)`) e anima `left` com `ease-spring`. Não precisa medir o DOM.

### 3. Desfoque → foco (troca de lição)
Ao trocar de lição, o conteúdo entra com `animate-focus-in` (opacidade 0→1, `blur(6px)`→0, `translateY(6px)`→0, 320ms). A metáfora é o `DepthOfField` da própria cena 3D. Aplique no wrapper do `LessonView`, com `key={lessonId}` para reiniciar a animação.

### 4. Dígitos rolando (pixels)
`PixelCounter` traduz cada coluna 0–9 por `-n em`. A chave por posição faz a coluna animar em vez de remontar.

### 5. Split RGB (conclusão de quest), momento de marca
Ao marcar uma quest como concluída, três círculos (R, G, B) com `mix-blend-mode: screen` saem do nó em direções diferentes e somem (keyframe `rgb-split`, 650ms). É o **único** lugar em que os três eixos aparecem juntos fora do logo. Snippet:

```tsx
// renders the rgb split burst once, when a quest becomes completed
{justCompleted && (
  <span aria-hidden="true" className="pointer-events-none absolute inset-0">
    {[
      ["var(--axis-x)", "-10px", "-6px"],
      ["var(--axis-y)", "10px", "-6px"],
      ["var(--axis-z)", "0px", "10px"],
    ].map(([color, dx, dy]) => (
      <span
        key={color}
        className="absolute inset-0 rounded-full mix-blend-screen motion-reduce:hidden"
        style={{
          background: color,
          ["--dx" as string]: dx,
          ["--dy" as string]: dy,
          animation: "rgb-split 650ms var(--ease-out) forwards",
        }}
      />
    ))}
  </span>
)}
```

O `react-rewards` (confete) pode ser removido quando esse padrão entrar.

### 6. Carregamento da cena 3D
Troque o spinner e a frase fixa pelo progresso real do `useProgress` (`@react-three/drei`):

```tsx
// shows real gltf loading progress instead of a generic spinner
const { progress } = useProgress();
// ...
<div role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}
     className="surface-field h-1.5 w-32 overflow-hidden rounded-full">
  <div className="h-full rounded-full bg-foreground transition-[width] duration-base ease-out"
       style={{ width: `${progress}%` }} />
</div>
<span className="font-mono text-xs text-muted-foreground">carregando cena · {Math.round(progress)}%</span>
```

## O que não fazer

- `animate-pulse` como indicador de estado (quest ativa). Use halo estático.
- Transições de 1000ms com `delay-500` na entrada da landing. No máximo 320ms e sem atraso encadeado.
- `cubic-bezier(0.87, 0, 0.13, 1)` (ease-in-out forte) em acordeões. Ele trava no começo; use `ease-out` para abrir e `ease-exit` para fechar.
- `transition-all`. Liste as propriedades (`transition-colors`, `transition-[left]`).

## Movimento reduzido

O `globals.css` de base zera durações e animações sob `prefers-reduced-motion: reduce` e desliga o deslocamento da tecla. Em componentes com movimento próprio (split RGB, dígitos, indicador), adicione `motion-reduce:hidden` ou `motion-reduce:transition-none` quando o efeito for só decorativo.

Na cena 3D, respeite a preferência desligando a câmera que segue o mouse e o `<Float>`:

```tsx
// disables decorative camera drift for users who prefer reduced motion
const prefersReducedMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
```
