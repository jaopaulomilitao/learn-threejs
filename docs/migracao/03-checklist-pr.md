# 03 · Checklist de revisão

Copie esta lista na descrição de cada PR e marque o que se aplica.

## Build

- [ ] `pnpm build` passa e `pnpm exec tsc --noEmit` não tem erros novos.
- [ ] `pnpm lint` não tem erros (o CI falha com qualquer erro; avisos são tolerados).
- [ ] Os mesmos fluxos funcionam como visitante, aluno e admin (login, abrir lição, roadmap, equipe).

## Identidade

- [ ] Nenhum hex novo em `.tsx` (exceto no `Canvas` do Three.js). Busca: `grep -rnE "#[0-9A-Fa-f]{3,6}\b" src --include=*.tsx`.
- [ ] Nenhuma classe nova de `main-*`, `slate-*`, `orange-*` ou `indigo-*`.
- [ ] Eixos usados pelo papel: X prática, Y progresso, Z foco.
- [ ] Uma ação principal por tela.
- [ ] Sem `shadow-*` ou `backdrop-blur` em cards; elevação pelas classes `surface-*`.
- [ ] Títulos `h1`/`h2` com `font-display`; números com `font-mono`.
- [ ] Sem `font-black`, `uppercase tracking-widest`, `rounded-2xl/3xl`.
- [ ] Sem emoji, `alert()` ou `window.confirm()`.
- [ ] Ícones de `lucide-react`.

## Acessibilidade (WCAG 2.2 AA)

- [ ] Contraste de texto de pelo menos 4.5:1 (3:1 para texto a partir de 24px), conferido no DevTools.
- [ ] Toda a tela navegável por teclado: Tab chega a tudo, a ordem faz sentido e o foco é visível.
- [ ] Ações são `<button>` ou `<a href>`, nunca `div`/`p` com `onClick`.
- [ ] Botões só com ícone têm `aria-label`.
- [ ] Campos têm `<Label>` visível; erros ligados com `aria-describedby`.
- [ ] Item ativo da navegação com `aria-current="page"`.
- [ ] Estado nunca indicado só por cor (ícone, texto ou forma junto).
- [ ] Alvos de toque de pelo menos 44×44px nas ações principais em telas pequenas.

## Movimento

- [ ] Durações dentro de 120/200/320ms (exceções documentadas: tecla, dígitos, split RGB).
- [ ] Nada de `animate-pulse` como estado nem de `transition-all`.
- [ ] Testado com "reduzir movimento" ligado no sistema (Windows: Configurações › Acessibilidade › Efeitos visuais › Efeitos de animação).

## Responsivo

- [ ] Testado em 390px, 768px, 1024px e 1440px.
- [ ] Sem rolagem horizontal da página; tabelas e blocos de código rolam dentro do próprio contêiner.

## Temas

- [ ] A tela funciona nos dois temas: adicione e remova a classe `dark` do `<html>` pelo DevTools.

## Evidência no PR

- [ ] Prints antes/depois (desktop e mobile) de cada tela alterada.
- [ ] Um GIF curto quando houver movimento novo.
