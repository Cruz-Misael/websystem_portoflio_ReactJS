# Posts do blog

Cada arquivo `.md` desta pasta é um post. O nome do arquivo vira a URL:
`meu-projeto.md` → `/blog/meu-projeto`.

- Arquivos que começam com `_` não vão ao ar (use para rascunhos).
- `draft: true` no cabeçalho também tira o post do ar.
- O post entra no site no próximo deploy (push no GitHub → Vercel).

## Cabeçalho

```yaml
---
title: "Título do post"
description: "Uma frase que aparece no card e no topo do post."
date: 2027-01-10          # AAAA-MM-DD
category: projetos        # projetos | ia-em-producao | dados | automacao | carreira
tags: [n8n, MariaDB]
youtube: https://youtu.be/XXXXXXXXXXX   # opcional: vídeo do vlog, aparece no topo e vira a miniatura
cover: /blog/minha-capa.png             # opcional: capa quando não há vídeo (arquivo em public/blog/)
draft: false
---
```

## Corpo

Markdown comum, com tabelas, listas de tarefa (`- [x]`) e blocos de código.

- `## Título` e `### Subtítulo` montam o índice "Nesta página" (aparece com 2+ títulos `##`).
- Um link de YouTube ou Vimeo sozinho numa linha vira player embutido.
- `> texto` vira caixa de destaque.
- HTML dentro do Markdown é ignorado.

## Estrutura que funciona para post de projeto

1. O problema (com número, se tiver)
2. Por que era difícil
3. A solução e as decisões técnicas
4. O resultado medido
5. O que eu faria diferente

O roteiro do vídeo correspondente está em `docs/roteiro-de-video.md`.
