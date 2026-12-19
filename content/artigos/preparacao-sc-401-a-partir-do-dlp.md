---
title: "Da operação de DLP à SC-401: meu plano de preparação"
date: 2026-12-19
draft: false
description: "Como estou usando a experiência prática com DLP, CASB/SSE e Purview para me preparar para a Microsoft SC-401 sem começar do zero."
tags: ["SC-401", "Microsoft Purview", "DLP", "Certificação", "Carreira"]
categories: ["Certificação"]
---

Quem já operou DLP no dia a dia não começa a SC-401 do zero — mas também não pode confiar só na prática. A prova cobra o ecossistema Microsoft de ponta a ponta, com nomes, fluxos e decisões que nem sempre aparecem na rotina de quem trabalha com várias ferramentas ao mesmo tempo. Este é o plano que estou seguindo.

## O que a prova realmente mede

A SC-401, *Administering Information Security in Microsoft 365*, é a prova da certificação **Information Security Administrator Associate**. O guia oficial do Microsoft Learn organiza o conteúdo em três domínios, todos com peso parecido:

1. **Implementar a proteção de informações** — classificação de dados, tipos de informações confidenciais, rótulos de confidencialidade e criptografia de mensagens.
2. **Implementar DLP e retenção** — políticas de prevenção contra perda de dados, Endpoint DLP e ciclo de vida da informação.
3. **Gerenciar riscos, alertas e atividades** — Insider Risk Management, auditoria, investigação e proteção de dados usados por serviços de IA.

Ou seja: não é uma prova de "ferramenta de DLP" no sentido genérico. É uma prova de **Microsoft Purview como programa de proteção de dados**.

## Onde a experiência prática ajuda

Anos ajustando política de DLP ensinam coisas que o material teórico não ensina: por que falso positivo destrói a credibilidade do programa, por que canal importa (endpoint, web, e-mail, SaaS e dispositivo removível têm comportamentos bem diferentes) e por que classificação vem antes de bloqueio.

Essa base acelera muito o estudo de:

- **Tipos de informações confidenciais (SITs)** — a lógica é a mesma dos classificadores que já usei em outras plataformas; muda a sintaxe e onde cada tipo se aplica.
- **Endpoint DLP** — quem já sofreu com agente, extensão de navegador e just-in-time em outras soluções entende rápido o que o Purview está tentando resolver.
- **Investigação de exfiltração** — correlacionar evento, usuário, arquivo e destino é o trabalho diário, independente da console.

## Onde a prática pode atrapalhar

O risco é responder à prova com o "jeito da ferramenta que eu conheço" em vez do jeito Microsoft. Três exemplos que estou estudando com atenção redobrada:

- **Rótulos de confidencialidade x rótulos de retenção.** Um protege e marca o conteúdo; o outro governa por quanto tempo ele vive. Confundir os dois é erro clássico.
- **Precedência de políticas.** Em DLP e em retenção, a ordem e o escopo decidem o resultado. A prova adora cenário de "duas políticas se aplicam, o que acontece?".
- **Adaptive Protection.** A integração entre Insider Risk e DLP/rótulos — o nível de risco do usuário mudando a política aplicada a ele — é um conceito bem Microsoft e bem cobrado.

## Meu roteiro de estudo

Estou seguindo a trilha oficial do Microsoft Learn na ordem do curso, sem pular módulos:

1. **Information Protection** — classificação, SITs, EDM, fingerprinting, classificadores treináveis, rótulos e criptografia.
2. **Data Loss Prevention** — desenho de políticas, precedência e Endpoint DLP.
3. **Retention and Recovery** — rótulos e políticas de retenção, escopos adaptativos e recuperação de conteúdo.
4. **Insider Risk Management** — indicadores, modelos de política, alertas, casos e Adaptive Protection.
5. **Audit and Search** — auditoria, Activity Explorer e eDiscovery.
6. **Secure AI** — controles do Purview para Copilot e outros serviços de IA, incluindo DSPM para IA.

Para cada trilha, fecho com duas perguntas: *eu saberia configurar isso numa tenant real?* e *eu saberia explicar por que essa opção e não a outra?* Se a resposta for "mais ou menos", volto ao módulo antes de avançar.

## O objetivo por trás do certificado

A certificação não é um fim em si. O mercado de proteção de dados está migrando para plataformas integradas — DLP, classificação, retenção, risco interno e IA na mesma console. Dominar o Purview nesse nível, somado à experiência com Netskope, Forcepoint, Zscaler e Proofpoint, é o que transforma "operador de ferramenta" em "arquiteto de programa de proteção de dados".

Vou registrar aqui o que for aprendendo no caminho. Se você também está se preparando, acompanhe — e me conte nos comentários do LinkedIn em qual domínio você está travando.
