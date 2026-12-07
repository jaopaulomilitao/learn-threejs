# 01 · Conceito — Eixos de luz

## A ideia em uma frase

A plataforma ensina computação gráfica, então a interface fala a língua de um **viewport 3D**: fundo escuro de editor, linhas finas, números em fonte mono e as três cores do logo usadas como os eixos do `AxesHelper` do Three.js (**X vermelho, Y verde, Z azul**). Toda profundidade da interface vem de **uma única luz direcional vinda de cima**.

## De onde vem

- **O logo já é RGB.** "graphics" em vermelho (`#FF4B4B`), "is" em verde (`#00D287`) e "cool" em azul (`#1E88E5`), com raios de luz saindo do "l". Hoje essas cores não têm função na interface; a quest ativa e os pixels usam laranja, que não pertence à marca.
- **A cena 3D da landing é o melhor ativo do projeto.** Uma sala de aula com uma luz que dá para arrastar e mudar de cor. A identidade nasce dela: luz, cor aditiva e coordenadas.
- **O público** são estudantes de graduação aprendendo Three.js. Um visual próximo de ferramentas de 3D (Blender, editor do Three.js) cria familiaridade com o que eles vão usar.

## Princípios

1. **Os canais têm papel, não decoração.** Vermelho, verde e azul nunca são escolhidos "porque ficam bonitos": cada um significa uma coisa (ver [02-tokens](./02-tokens.md)). Quando os três aparecem juntos, somam luz branca. Por isso isso só acontece nos momentos de marca.
2. **Uma luz para tudo.** Botões, cards, nós do roadmap e avisos são iluminados pela mesma luz vinda de cima: borda superior clara, base mais escura, sombra de contato embaixo. O que é campo de digitação fica plano. Ver [03-elevação](./03-elevacao.md).
3. **O pixel é o elemento gráfico.** O quadradinho de 14px que já marca a cor de cada lição vira assinatura visual. Também é a moeda da gamificação ("px").
4. **Números em mono, sempre.** Pixels, coordenadas, versões, contagens, durações. Isso reforça o "instrumento técnico" e evita que os números pulem ao mudar de valor.
5. **Calma por padrão, dois momentos de destaque.** A cena 3D da landing e o "split RGB" ao concluir uma quest. O resto se move pouco e com motivo.

## O que sai

| Hoje | Por quê sai |
|---|---|
| Card de vidro fosco com `shadow-2xl` sobre a cena | Esconde o melhor ativo e é um padrão genérico |
| Card dentro de card na sidebar (acordeão escuro dentro da sidebar branca) | Três níveis de superfície para uma lista |
| `animate-pulse` na quest ativa | Movimento contínuo sem informação nova; cansa e distrai |
| Laranja e índigo no roadmap | Cores fora da marca; side quest se diferencia pela forma, não pela cor |
| Faixas com emoji (🛠️, 👋) | Tom informal demais e pouco acessível; viram `StatusChip` |
| `uppercase tracking-widest`, `font-black`, `rounded-[32px]` | Gritam; substituídos por hierarquia de tamanho e peso |
| `alert()` e `window.confirm()` | Bloqueiam a página e não seguem o visual; viram toast e `Dialog` |
| Três fontes carregadas (Inter, DM Sans, Geist), uma usada | Peso desnecessário; agora são três fontes com papéis definidos |

## Dois temas

- **Viewport (escuro)** é o tema principal, que combina com a cena 3D e com o editor.
- **Papel (claro)** é para leitura longa e projetor em sala. Mesmos papéis de cor, tons ajustados para contraste.

Durante a migração, o tema padrão continua **claro** para não misturar telas antigas e novas. O último PR vira o padrão para escuro (ver [plano de fases](../migracao/01-plano-de-fases.md)).

## Referências usadas

- [transitions.dev](https://transitions.dev): componentes como demos vivas, molas curtas, contador com dígitos rolando, entrada "desfoque → foco".
- [kobra.systems](https://kobra.systems): sistema de relevo em `::before` (placa iluminada, sombra de contato em camadas, tecla "push", switch com polegar líquido). Os valores de sombra foram estudados a partir do CSS público do site e adaptados à paleta. Nenhum código pago foi usado.
- [impeccable.style](https://impeccable.style): checklist de anti-padrões ("AI slop"), hierarquia de uma ação por tela, raios e espaçamentos consistentes.
- [taste-skill](https://github.com/Leonxlnx/taste-skill): um sistema de design por site, um ou dois momentos deliberados, texto simples.
- [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) (`web-design-guidelines`, `react-best-practices`): acessibilidade, foco, `prefers-reduced-motion`, `color-scheme`, `theme-color`.
- [uizze.com](https://uizze.com): a ideia de mostrar referências reais ao agente em vez de pedir algo genérico. Este `docs/` cumpre esse papel para quem continuar o projeto.
