---
title: "Como automatizei os indicadores do suporte com n8n e APIs"
description: "Um relatório manual, lento e sujeito a erro virou um fluxo agendado de hora em hora. 240 horas poupadas e 10% menos cancelamentos."
date: 2026-12-20
category: automacao
tags: [n8n, MariaDB, APIs REST, Rate limiting]
---

## O problema

Os indicadores do suporte técnico eram montados à mão. Os dados vinham de plataformas de mensageria, em grande volume, e o relatório saía lento e sujeito a erro.

## A solução

Montei um fluxo no **n8n** que consome as APIs REST das plataformas, grava no **MariaDB** e roda sozinho a cada 60 minutos.

O trabalho de verdade não foi chamar a API, e sim fazer isso sem derrubar nada:

- **Paginação controlada:** buscar página por página, sem tentar trazer tudo numa chamada só.
- **Tratamento de rate limit:** respeitar o limite de chamadas das plataformas de origem.
- **Timeout:** uma chamada travada não pode segurar o fluxo inteiro.
- **Janela de 60 minutos:** frequente o bastante para o indicador ser útil e espaçada o bastante para não sobrecarregar os servidores de origem.

## O resultado

| Indicador | Resultado |
| --- | --- |
| Horas operacionais poupadas | cerca de 240 |
| Cancelamentos de clientes | 10% a menos |
| Economia total estimada | R$ 442.096,41 |

Além dos números, a análise dos dados ficou mais confiável e mais ágil, com o indicador atualizado de hora em hora.

## O que vem no vídeo

No episódio do vlog sobre este projeto, a ideia é abrir o fluxo e mostrar como ficou a paginação e o tratamento de erro na prática.
