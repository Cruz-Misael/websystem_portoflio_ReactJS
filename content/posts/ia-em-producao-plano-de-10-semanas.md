---
title: "Vou estudar IA em produção em público: 10 semanas e um projeto final"
description: "O roteiro que montei no Google Skills, a regra que decide cada etapa e o copiloto que vou construir semana a semana."
date: 2026-12-20
category: ia-em-producao
tags: [Google Skills, Vertex AI, Gemini, RAG, Agentes, LLMOps]
---

Trabalhar com IA em produção hoje pede menos palpite sobre qual modelo é melhor e mais engenharia de sistemas. Em 2027 vou estudar isso de forma organizada e em público: cada semana vira um post aqui, um episódio no vlog e uma peça de um projeto final.

O roteiro completo, com o progresso atualizado, fica na página [Estudos](/estudos).

## A regra que guia tudo

Só subir um degrau de complexidade quando o anterior não resolve o problema:

| Degrau | Quando usar |
| --- | --- |
| Prompt + contexto | Sempre. É a base de qualquer sistema. |
| RAG / busca híbrida | Responder sobre documentos e políticas que mudam. |
| Tools / agentes / MCP | Consultar números exatos ou executar ações em sistemas. |
| Fine-tuning | Formato fixo, alto volume, modelo menor e mais barato. |
| Modelo próprio / edge | Privacidade, latência ou custo que nada acima resolve. |

O erro mais comum que quero evitar é usar fine-tuning para "ensinar fatos da empresa" que mudam toda semana. Isso é trabalho de RAG ou de banco de dados.

## Como decidir rápido

- **Pergunta sobre documento ou política?** RAG híbrido (vetorial + BM25), com permissão por usuário e citação da fonte.
- **Pergunta sobre número, KPI ou estoque?** Ferramenta, SQL ou API. Vetor não sabe somar nem filtrar com exatidão.
- **Precisa agir num sistema?** Agente com ferramentas tipadas, idempotência, log e aprovação humana.
- **Formato fixo em volume alto?** Saída estruturada primeiro; fine-tuning só se custo, latência ou consistência ainda não fecharem.

## O roteiro

| Semanas | Fase | No Google Skills |
| --- | --- | --- |
| 1–2 | Fundamentos e engenharia de contexto | Prompt Design in Vertex AI · Explore Generative AI with the Gemini API in Vertex AI |
| 3–4 | Apps, RAG e bancos vetoriais | Develop GenAI Apps with Gemini and Streamlit · Inspect Rich Documents with Gemini Multimodality and Multimodal RAG |
| 5 | Agentes e orquestração | Laboratórios de Agent Builder, ADK e GenAI Agents |
| 6 | Fine-tuning e pós-treinamento | Tuning no Vertex AI e trilha de Machine Learning Engineer |
| 7–8 | Evals, LLMOps e governança | Laboratórios de avaliação e monitoramento · trilha de MLOps |
| 9–10 | Projeto final | Integração, demo pública e retrospectiva |

São 4 a 6 horas por semana. O plano original tinha 8 semanas; acrescentei duas no fim só para juntar as peças e fechar o projeto, porque é aí que estudo costuma morrer.

## O projeto final: um copiloto de suporte para provedor de internet

Escolhi o domínio em que já trabalho, porque ali cada tipo de pergunta cai num degrau diferente da escada:

- "Qual a velocidade do plano X e o sinal óptico aceitável?" é documento, então **RAG com citação de página**.
- "Esse contrato teve queda essa semana?" é dado exato, então **ferramenta + SQL**.
- "Abre um chamado técnico para esse cliente" é ação, então **agente com aprovação humana**.
- "Classifica 10 mil mensagens por intenção" é formato fixo em volume, então **candidato a fine-tuning**, comparado com prompt antes de decidir.

Todos os dados serão fictícios, gerados por script, para o projeto poder ser público no GitHub.

> Cada semana entrega uma peça: o classificador de intenção na semana 1, as ferramentas na 2, a interface na 3, o RAG na 4, o agente na 5, o modelo ajustado na 6, a bateria de evals na 7 e o deploy com CI na 8.

## Critérios de pronto

Metas iniciais, que vou revisar quando tiver medição de verdade:

- 100% das saídas do classificador passam no schema JSON.
- Recall@5 de pelo menos 0,8 nas perguntas sobre o manual.
- Nenhuma ação executada sem aprovação humana registrada.
- 5 de 5 tentativas de prompt injection da bateria bloqueadas.
- Latência p95 abaixo de 6 s e custo abaixo de US$ 0,01 por pergunta.
- O CI barra o merge quando a nota da bateria cai.

## Como acompanhar

Toda semana sai um post nesta categoria e um episódio no vlog. A página [Estudos](/estudos) mostra em que semana estou e linka cada entrega.
