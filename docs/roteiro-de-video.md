# Roteiro de vídeo (um episódio por post)

Modelo para gravar os vídeos do vlog. Cada vídeo acompanha um post do blog:
o post é a versão escrita, o vídeo mostra funcionando.

## Antes de gravar

- [ ] O post já está escrito (ele é o roteiro: o vídeo segue os mesmos títulos).
- [ ] Dados fictícios ou anonimizados na tela: nada de nome de cliente, CPF, contrato real, chave de API ou URL interna da empresa.
- [ ] Abas e notificações fechadas; zoom do editor em 150% para ler no celular.
- [ ] Demo testada uma vez do começo ao fim.

## Estrutura (8 a 12 minutos)

| Tempo | Parte | O que dizer ou mostrar |
| --- | --- | --- |
| 0:00 | Gancho | O resultado em uma frase ("reduzi X em Y"), mostrando a tela final. |
| 0:30 | O problema | Como era antes e por que doía. Um número, se tiver. |
| 1:30 | Por que era difícil | A restrição que impedia a solução óbvia. |
| 3:00 | A solução | Arquitetura em um desenho simples, depois o código ou fluxo aberto. |
| 7:00 | Funcionando | A demo, sem cortes no momento que importa. |
| 9:00 | O que deu errado | Um erro de verdade e como resolvi. É a parte que mais ensina. |
| 10:00 | Fechamento | O que eu faria diferente e onde ler o post (link na descrição). |

## Depois de gravar

1. Subir no YouTube com o link do post na descrição.
2. Colocar o link do vídeo no campo `youtube:` do post (`content/posts/<slug>.md`).
3. Se for semana do plano de estudos, marcar a semana em `lib/roadmap.ts`:
   `status: "done"`, `post: "<slug>"`, `video: "<link>"`.
4. Commit e push: o site atualiza no deploy da Vercel.

## Pautas já planejadas

As pautas dos 10 episódios do plano de IA estão em `lib/roadmap.ts` (campo `episode`)
e aparecem na página `/estudos`.
