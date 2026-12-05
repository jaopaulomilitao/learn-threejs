# 06 · Componentes e telas

Especificação de cada peça, na ordem em que aparece para o aluno. Código pronto em [`base/`](../base); o que não tem arquivo pronto tem snippet aqui.

---

## Primitivos

### Button — [`base/components/ui/button.tsx`](../base/components/ui/button.tsx)

| Variante | Superfície | Quando |
|---|---|---|
| `default` | `surface-ink` | a ação principal da tela; **uma por tela** |
| `secondary` | `surface-raise` | ações secundárias |
| `outline` | `surface-card` | ação discreta sobre um card |
| `ghost` | sem placa, `hover:bg-accent` | barras de ferramenta, ícones |
| `practice` | `surface-practice key-push` | rodar código, abrir sandbox, começar lição |
| `destructive` | `surface-tint text-destructive` | excluir, sempre com ícone e verbo |
| `link` | texto `axis-z-fg` | navegação inline |

Tamanhos: `sm` 32px · `default` 40px · `lg` 44px · `icon` 40px · `icon-sm` 32px. Em telas de toque, prefira `lg` para a ação principal (alvo mínimo de 44px).

Botão só com ícone precisa de `aria-label`.

### Input e Label — [`input.tsx`](../base/components/ui/input.tsx), [`label.tsx`](../base/components/ui/label.tsx)

- Campo plano (`surface-field`), altura de 44px, `rounded-lg`.
- `startContent` para ícone e `endContent` para ação (mostrar senha).
- Sempre com `<Label htmlFor>` visível acima do campo. O placeholder é um exemplo ("voce@alu.ufc.br"), não o nome do campo.
- Erro: `aria-invalid="true"` no input (a borda fica `destructive`) e uma mensagem abaixo, com `id` ligado por `aria-describedby`.

### Switch — [`switch.tsx`](../base/components/ui/switch.tsx)

Trilho `bg-input` (desligado) ou `bg-axis-z` (ligado), com polegar líquido em `clip-path`. Sempre com `<Label>` ao lado. Uso previsto: alternar o tema "papel" e "Ocultar prática".

### SegmentedTabs — [`segmented-tabs.tsx`](../base/components/ui/segmented-tabs.tsx)

Trilho plano com indicador `surface-raise` que desliza com mola. Uso previsto: "Teoria · Código · Sandbox" na página da lição e filtros de equipe.

### PixelCounter — [`pixel-counter.tsx`](../base/components/ui/pixel-counter.tsx)

Saldo de pixels com dígitos rolando e unidade "px" em `axis-y`. Use `minDigits` igual ao número de dígitos do maior valor esperado para não haver salto de largura.

### StatusChip — [`status-chip.tsx`](../base/components/ui/status-chip.tsx)

Substitui as faixas com emoji. Fica no topo do conteúdo, alinhado à esquerda, com uma ação opcional.

```tsx
// replaces the "👋 Modo Visitante" banner
<StatusChip tone="neutral" icon={<Eye />} action={{ label: "Entrar", href: "/login" }}>
  Você está como visitante — o progresso não é salvo.
</StatusChip>

// replaces the "🛠️ Modo Edição Ativado" banner
<StatusChip tone="z" icon={<PencilRuler />}>
  Modo edição: arraste, oculte e crie práticas no menu lateral.
</StatusChip>
```

### Toasts (sonner)

O `Toaster` já existe. Ajustes:

- Renderize `<Toaster />` **uma vez**, no `layout.tsx` raiz (o [layout de base](../base/app/layout.tsx) já faz isso). Hoje ele é importado no root sem ser renderizado e só aparece dentro do dashboard, então login e landing ficam sem toasts. Remova-o do `(dashboard)/layout.tsx`.
- Troque o estilo para `surface-raise rounded-xl` via `toastOptions.classNames.toast`.
- Substitua todos os `alert()` por `toast.success(...)` ou `toast.error(...)`. A lista está no [diagnóstico](../migracao/00-diagnostico.md).

### Confirmação destrutiva

Troque `window.confirm` por `Dialog` (já existe em `ui/dialog.tsx`):

```tsx
// confirms a destructive action without blocking the page
<Dialog open={pendingDelete !== null} onOpenChange={(open) => !open && setPendingDelete(null)}>
  <DialogContent className="surface-card rounded-xl border-0">
    <DialogHeader>
      <DialogTitle>Excluir “{pendingDelete?.title}”?</DialogTitle>
      <DialogDescription>A prática e o conteúdo dela serão apagados. Isso não pode ser desfeito.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="ghost" onClick={() => setPendingDelete(null)}>Cancelar</Button>
      <Button variant="destructive" onClick={confirmDelete}><Trash2 /> Excluir prática</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Skeleton

`bg-muted rounded-lg` **sem** `animate-pulse`, ou com um brilho que atravessa uma vez a cada 1,6s. Unifique `components/ui/skeleton.tsx` e `components/ui/skeleton/Skeleton.tsx` em um só.

---

## Telas

### Landing (`src/app/page.tsx`)

**Manter:** a cena 3D inteira (classroom.glb, luz arrastável, pós-processamento).

**Mudar:**
- Fundo `bg-background` + grade de pontos com `var(--border)` no lugar de `#334155`.
- Header fino no topo: logo (36px), links "Lições" e "Roadmap" e `Button variant="secondary"` "Entrar".
- O painel de vidro com título vira **texto direto sobre a cena**, alinhado embaixo à esquerda, com gradiente de `background` subindo do rodapé para garantir contraste:
  - `h1` "Aprenda computação gráfica mexendo na luz."
  - lead de uma frase
  - `Button variant="practice" size="lg"` "Começar pela primeira lição" + `Button variant="secondary" size="lg"` "Já tenho conta"
- O painel da luz (`<Html>` do drei) vira um **inspetor**: `surface-card rounded-xl`, título mono `pointLight`, `Label` + seletor de cor, `Label` + range e coordenadas atuais em três `surface-tint` com `text-axis-x/y/z-fg`. Esconder abaixo de 900px.
- Loading: barra de progresso real (`useProgress`), ver [05-movimento](./05-movimento.md#6-carregamento-da-cena-3d).
- Créditos: linha de rodapé `text-[13px] text-muted-foreground` com borda superior, versão em `font-mono`. Sem card flutuante.

### Login (`src/app/login/page.tsx`)

- Sai `@nextui-org/react` (Card, Input, Button).
- Layout: coluna centralizada `max-w-sm`, logo, `h1` "Entrar", lead curto.
- `Label` "E-mail" + `Input type="email" autoComplete="email"`; `Label` "Senha" + `Input type="password" autoComplete="current-password"` com botão de mostrar/ocultar (`aria-label` dinâmico, `aria-pressed`). **Atenção:** hoje a senha começa visível (`isVisible = true`); o padrão deve ser oculto.
- Erro: mensagem com ícone abaixo do formulário, `role="alert"`, `text-destructive`.
- `Button` (default, `w-full`, `lg`) "Entrar" e `Button variant="ghost"` "Continuar como visitante".

### Shell do dashboard (`(dashboard)/layout.tsx`, `Sidebar`, `MobileHeader`)

**Sidebar** (`bg-panel border-r border-border w-[280px]`):

1. Logo (30px).
2. Busca (`surface-field rounded-lg`, atalho `Ctrl K` em `kbd surface-raise`). Pode começar só filtrando lições localmente.
3. Navegação: "Roadmap", "Minha equipe" / "Gestão de equipes": itens `h-9 rounded-md px-2.5 text-sm`, ícone lucide 16px, ativo com `surface-raise` e `aria-current="page"`.
4. Rótulo `font-mono text-xs text-muted-foreground` "lições" (sem acordeão externo escuro: **um nível só**).
5. Lista de lições, uma linha por lição:

```tsx
// lesson row — flat list, the selected row is raised
<AccordionItem value={lesson.id} className="border-0">
  <AccordionTrigger
    aria-current={isSelected ? "page" : undefined}
    className={cn(
      "h-10 rounded-md px-2.5 text-sm font-medium hover:no-underline",
      isSelected ? "surface-raise text-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground",
    )}
  >
    <span aria-hidden="true" className="size-3 shrink-0 rounded-[3px]" style={{ backgroundColor: lesson.colorTag }} />
    <span className="flex-1 truncate text-left">{lesson.title}</span>
    <span className="font-mono text-[11px] text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
  </AccordionTrigger>
  <AccordionContent>
    <ol className="ml-[15px] mt-1 flex flex-col border-l border-border pl-4">
      {topics.map((topic) => (
        <li key={topic}>
          <button
            type="button"
            onClick={() => setActiveTopic(topic)}
            className="w-full truncate py-1.5 text-left text-[13px] text-muted-foreground transition-colors duration-fast hover:text-foreground"
          >
            {topic}
          </button>
        </li>
      ))}
    </ol>
  </AccordionContent>
</AccordionItem>
```

   Os tópicos viram `<button>` (hoje são `<p onClick>`, inacessíveis por teclado). O número vermelho sai.
6. Admin: botão `Button variant="secondary" size="sm"` "Adicionar prática" ao fim da lista. O menu ⋮ continua.
7. Rodapé: avatar, nome, equipe e `PixelCounter` (no lugar do texto simples).

**MobileHeader:** `bg-panel/90 backdrop-blur border-b border-border` (aqui o blur é aceitável, pois é uma barra fixa sobre conteúdo rolando), botão de menu `Button variant="ghost" size="icon" aria-label="Abrir menu"`.

### Lições sem seleção (`(dashboard)/learn/page.tsx`)

- Faixas com emoji → `StatusChip`.
- O estado vazio com borda tracejada e ícone em tile → texto direto: `h1` "Escolha uma lição para começar", lead e, para visitantes, `Button variant="practice"` "Abrir a primeira lição". Sem caixa.

### Lição (`(dashboard)/learn/[lessonId]/page.tsx` + `LessonViewer` + `Viewer`)

- Barra superior: breadcrumb "Lições / Título" + `SegmentedTabs` (quando houver abas).
- Cabeçalho: pixel da cor + `font-mono text-xs` "lição 03 · 4 tópicos", `h1`, lead. O banner de imagem (`bannerImage`) continua opcional, com `rounded-xl` e altura fixa.
- Coluna de leitura `max-w-[720px]` e trilho "Nesta lição" à direita (≥1024px) com o tópico ativo em `text-axis-z-fg` e borda esquerda azul.
- Conteúdo com `animate-focus-in` e `key={lessonId}`.
- Bloco de código: [`CodeBlockComponent`](../base/lib/tiptap/extensions/CodeBlockComponent.tsx). Se houver botão "Rodar", ele é `variant="practice"`.
- Loading: skeleton do título e de três parágrafos, não "Carregando...".

### Roadmap (`(dashboard)/roadmap/page.tsx`, `QuestNode`, `DividerNode`, `QuestSheet`)

- Fundo do React Flow: `<Background color="var(--border)" gap={24} />` e container `bg-background`.
- `QuestNode`: [`base/features/roadmap/components/QuestNode.tsx`](../base/features/roadmap/components/QuestNode.tsx).
- Arestas: concluídas em `var(--axis-y)` sólidas (2px); demais tracejadas em `var(--input)`. Defina por `style` ao montar os edges no store.
- `DividerNode`: linha `border-border` tracejada e rótulo `font-mono text-xs text-muted-foreground` em minúsculas (sem `uppercase tracking-widest`).
- Barra de admin: `surface-card rounded-full p-1.5` com botões `ghost` ("Quest", "Módulo") e `default` "Salvar mapa". O `alert("Roadmap salvo…")` vira `toast.success`.
- `Controls` e `MiniMap`: estilizar com `surface-card` via `className`.
- `QuestSheet`: `SheetContent` com `bg-panel`; ícone de status em esfera pequena; botão "Começar quest" `variant="practice"`; controles de admin em `surface-card`, com `Label` em cada `select`/`input` e sem `uppercase tracking-wider`.

### Equipes (`StudentTeamView`, `AdminTeamView`)

- Cabeçalho da equipe: `surface-card rounded-xl` (não `bg-main-black rounded-3xl`), nome em `h1`, total em `PixelCounter` grande. O escudo decorativo gigante a 5% de opacidade sai.
- Lista de membros: linhas `h-14` separadas por `border-border`; o usuário atual com `surface-tint text-axis-z-fg` e o rótulo "você".
- Pixels sempre `font-mono`, unidade "px" em `axis-y`.
- `AdminTeamView` usa NextUI: migrar para `Input`, `Button` e `Dialog` da base.
