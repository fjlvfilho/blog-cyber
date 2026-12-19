---
title: "CASB/SSE + Sensitivity Labels: a integração que faz o DLP funcionar na nuvem"
date: 2026-12-15
draft: false
description: "Rótulo de confidencialidade sem enforcement vira etiqueta decorativa. Como a integração entre CASB/SSE e MIP/Sensitivity Labels protege dados em SaaS, web e endpoint."
tags: ["CASB", "SSE", "Sensitivity Labels", "MIP", "Microsoft Purview", "SaaS"]
categories: ["Proteção de Dados"]
---

Um dos desenhos mais subestimados em proteção de dados é também um dos mais eficazes: usar **rótulos de confidencialidade** como linguagem comum entre o Microsoft 365 e a plataforma CASB/SSE. Quando essa integração funciona, a classificação feita no documento acompanha o arquivo para fora da tenant — e a política de DLP passa a decidir com base em sensibilidade, não só em padrão de conteúdo.

## O problema: classificação que morre na fronteira

Sem integração, acontece o seguinte: o documento é rotulado como "Confidencial" no SharePoint, o usuário baixa e faz upload para um SaaS pessoal, e o CASB enxerga apenas "um arquivo qualquer". A inteligência de classificação ficou para trás, e o controle de nuvem precisa redescobrir, via inspeção de conteúdo, aquilo que a empresa já sabia.

O resultado prático: mais falso positivo, mais ponto cego e duas consoles contando histórias diferentes sobre o mesmo dado.

## Como a integração resolve

Com MIP / Sensitivity Labels integrados ao CASB/SSE, o rótulo viaja nos metadados do arquivo. A plataforma de nuvem consegue então:

- **Ler o rótulo** em uploads, downloads e compartilhamentos em aplicações SaaS
- **Aplicar política por sensibilidade**: bloquear upload de "Altamente Confidencial" para destino não sancionado, alertar em "Confidencial", permitir "Público"
- **Aplicar ou corrigir rótulos** em arquivos em repouso no SaaS, conforme a classificação detectada
- **Gerar telemetria unificada**: o mesmo vocabulário de sensibilidade no endpoint, no e-mail, na web e na nuvem

Isso vale para o ecossistema em que atuo — Purview de um lado; Netskope, Zscaler e congêneres do outro — porque o conceito é o mesmo: **classificar uma vez, aplicar em todo lugar**.

## Desenho prático em quatro passos

### 1. Taxonomia curta e clara

Rótulo demais ninguém usa. Um conjunto enxuto — por exemplo Público, Interno, Confidencial e Altamente Confidencial — com definição objetiva e exemplos reais de cada nível, funciona melhor que uma árvore de quinze rótulos que só o time de segurança entende.

### 2. Rotulagem automática onde der, manual onde precisar

Auto-labeling por tipo de informação confidencial cobre o volume; o usuário decide nos casos de contexto que a máquina não vê. E rótulo padrão sensato para documentos novos evita o oceano de arquivos "sem classificação".

### 3. Política CASB/SSE por rótulo e destino

A matriz de decisão fica simples de explicar para a gestão:

| Rótulo | SaaS sancionado | SaaS não sancionado | E-mail externo |
|---|---|---|---|
| Público | Permitir | Permitir | Permitir |
| Interno | Permitir | Alertar | Alertar |
| Confidencial | Permitir com registro | Bloquear | Justificativa |
| Altamente Confidencial | Permitir com registro | Bloquear | Bloquear |

### 4. Telemetria e ajuste contínuo

Acompanhe quantos arquivos sensíveis tentam sair, para onde e por quem. Se um destino "não sancionado" aparece toda semana com uso legítimo, talvez ele deva ser sancionado — com controle — em vez de continuar sendo tratado como vazamento.

## Erros que já vi (e como evitar)

- **Rótulo sem proteção nem política:** etiqueta bonita, risco igual. Rótulo precisa estar ligado a criptografia, marcação e/ou enforcement.
- **Taxonomia importada de template:** copie a estrutura, mas defina os níveis com os dados reais da sua empresa.
- **Ignorar o endpoint:** o arquivo rotulado que sai por USB ou impressão não passa pelo CASB. Endpoint DLP fecha esse lado do triângulo.
- **Não comunicar o usuário:** quem não entende o rótulo escolhe o menor para "não dar problema". Treinamento curto e alerta bem escrito valem mais que política agressiva.

## Conclusão

CASB/SSE enxerga o movimento; Sensitivity Labels dizem o que o dado significa. Juntos, eles transformam DLP de inspeção reativa em programa de proteção de dados de verdade — com menos falso positivo, mais contexto e uma história única para contar à gestão e à auditoria.
