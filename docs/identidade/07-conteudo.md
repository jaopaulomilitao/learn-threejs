# 07 · Conteúdo e microcopy

A interface fala **português do Brasil**, direto, na segunda pessoa ("você"), sem gírias forçadas nem emoji. Frases curtas. O verbo do botão diz o que acontece.

## Substituições

| Onde | Hoje | Novo |
|---|---|---|
| Landing, título | "Explore a computação gráfica." | "Aprenda computação gráfica mexendo na luz." |
| Landing, lead | "Domine os fundamentos da computação gráfica de um jeito prático, visual e divertido." | "Lições práticas de Three.js da disciplina de Computação Gráfica da UFC Sobral. Arraste a luz da cena e veja a sombra responder." |
| Landing, CTA | "Entrar na Plataforma" | "Começar pela primeira lição" (prática) + "Já tenho conta" |
| Landing, loading | "calma só um pouquinho..." | "carregando cena · 64%" (com progresso real) |
| Login, título | "Bem-vindo(a) de volta" | "Entrar" |
| Login, placeholders | "Digite seu email" / "Digite sua senha" | labels "E-mail" e "Senha"; placeholder "voce@alu.ufc.br" |
| Login, botão | "Entrar na Plataforma" | "Entrar" |
| Login, visitante | (botão "ou") | "Continuar como visitante" |
| Login, erro | "Credenciais inválidas. Por favor, tente novamente." | "E-mail ou senha incorretos." |
| Learn, vazio | "Pronto para explorar a Computação Gráfica?" | "Escolha uma lição para começar" |
| Banner visitante | "👋 Modo Visitante: O progresso não será salvo. Faça login para acessar o Roadmap completo." | "Você está como visitante — o progresso não é salvo." + ação "Entrar" |
| Banner admin | "🛠️ Modo Edição Ativado: ..." | "Modo edição: arraste, oculte e crie práticas no menu lateral." |
| Sidebar, admin | "Adicionar prática" | mantém |
| Sidebar, vazio | "Nenhum tópico..." | "Sem tópicos ainda" |
| Lição, loading | "Carregando..." | skeleton (sem texto) |
| Roadmap, loading | "Carregando mapa..." | skeleton do canvas + "carregando roadmap" em mono |
| Roadmap, salvar | `alert("Roadmap salvo com sucesso!")` | `toast.success("Roadmap salvo")` |
| Lição, salvar | `alert('Prática salva com sucesso!')` | `toast.success("Prática salva")` |
| Upload | `alert('Erro ao fazer upload da imagem.')` | `toast.error("Não foi possível enviar a imagem. Tente de novo.")` |
| Tamanho de imagem | `alert('O tamanho máximo da imagem é 2MB.')` | `toast.error("A imagem passa de 2 MB.")` |
| Excluir lição | `window.confirm("Tem certeza que deseja apagar esta lição?")` | Dialog: "Excluir “Título”?" / "Excluir prática" |
| Equipe | "Pixels Coletados" / "Aliados (n)" | "pixels da equipe" / "Membros · n" |
| Equipe, vazio | "Você ainda não possui uma equipe." | "Você ainda não está em uma equipe" + "O professor vai adicionar você." |

## Regras

- **Botões:** verbo no infinitivo + objeto quando houver ambiguidade ("Excluir prática", "Salvar mapa"). Nada de "Clique aqui" ou "OK".
- **Erros:** dizem o que houve e o que fazer, sem culpar ("Não foi possível…", "Tente de novo").
- **Sucesso:** curto, no particípio ("Prática salva"). Sem exclamação.
- **Números:** `Intl.NumberFormat("pt-BR")` (1.240 px) e unidade em minúsculas.
- **Metadados em mono, minúsculos:** `lição 03 · 4 tópicos`, `v0.2.0`.
- **Créditos** (João Paulo Militão e Iális Cavalcante de Paula Junior) permanecem na landing, como texto de rodapé.
