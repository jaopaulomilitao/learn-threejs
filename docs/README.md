# docs — Identidade visual "Eixos de luz"

Material para migrar a interface do **Graphics IsCool** para a nova identidade visual. Nada nesta pasta é carregado pela aplicação.

## Comece por aqui

1. **[DESIGN.md](./DESIGN.md)**: as regras em uma página. É o arquivo para ler antes de mexer em qualquer tela, e o arquivo para apontar a agentes de código.
2. **[migracao/01-plano-de-fases.md](./migracao/01-plano-de-fases.md)**: a ordem dos PRs. Todos são feitos dentro do fork; o original só recebe o [PR final](./migracao/pr-final.md).
3. **[base/](./base)**: arquivos prontos para copiar em cada fase.

## Estrutura

```
docs/
├── README.md                     este índice
├── DESIGN.md                     regras normativas (pessoas e agentes)
├── identidade/
│   ├── 01-conceito.md            a ideia, princípios, o que sai, referências
│   ├── 02-tokens.md              cores, eixos, código, forma, movimento + tabela de → para
│   ├── 03-elevacao.md            sistema de relevo "luz de cima" (placas, tecla, esfera)
│   ├── 04-tipografia.md          Funnel Display + Geist + Geist Mono, escala, TipTap
│   ├── 05-movimento.md           durações, curvas, padrões, reduced motion
│   ├── 06-componentes.md         primitivos e especificação de cada tela
│   └── 07-conteudo.md            microcopy: antes → depois
├── migracao/
│   ├── 00-diagnostico.md         levantamento do código atual
│   ├── 01-plano-de-fases.md      PR 0 a PR 7, dependências
│   ├── 02-mapa-de-arquivos.md    cada arquivo de src/: o que muda e em qual PR
│   ├── 03-checklist-pr.md        revisão: build, identidade, a11y, movimento
│   ├── 04-template-pr.md         modelos de PR interno (fork) e de issue opcional
│   └── pr-final.md               descrição do PR final para o repositório original
└── base/                         código pronto (ver base/README.md)
    ├── styles/globals.css
    ├── styles/code-theme.css
    ├── tailwind.config.ts
    ├── app/layout.tsx
    ├── components/ui/…           button, input, label, switch, segmented-tabs, pixel-counter, status-chip
    ├── features/roadmap/components/QuestNode.tsx
    └── lib/tiptap/extensions/CodeBlockComponent.tsx
```

## Em resumo

- **Conceito:** a interface como um viewport 3D. As cores do logo viram os eixos do Three.js (X vermelho = prática, Y verde = progresso, Z azul = foco), e toda a profundidade vem de uma luz vinda de cima.
- **Temas:** "viewport" (escuro, padrão final) e "papel" (claro, para leitura longa).
- **Tipografia:** Funnel Display nos títulos, Geist na interface, Geist Mono em números e código.
- **Relevo:** placas iluminadas em `::before` (hover acende, clique encolhe só a placa), tecla física para ações de prática, esferas no roadmap, campos planos.
- **Movimento:** 120/200/320ms, molas curtas, dois momentos de destaque (cena 3D e split RGB ao concluir uma quest).

## Protótipo visual

As telas de referência (identidade, componentes interativos, landing e lição) foram desenhadas num canvas de design. Para o PR, exporte prints das pranchas e anexe em `docs/assets/`, ou cole os links na descrição do PR.
