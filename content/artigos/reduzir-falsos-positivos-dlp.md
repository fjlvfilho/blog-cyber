---
title: "Como reduzir falsos positivos em DLP sem abrir brecha"
date: 2026-12-17
draft: false
description: "Falso positivo em excesso mata a credibilidade do programa de DLP. Um método prático de ajuste fino: classificação, contexto, exceções e monitoramento contínuo."
tags: ["DLP", "Falso Positivo", "Proteção de Dados", "Microsoft Purview", "Endpoint"]
categories: ["Proteção de Dados"]
---

Todo programa de DLP morre do mesmo jeito: a política bloqueia o trabalho legítimo, o usuário reclama, a gestão pede para "desligar esse negócio" — e o controle que deveria proteger a empresa vira sinônimo de burocracia. Reduzir falso positivo não é cosmética. É o que mantém o programa vivo.

O erro mais comum é tratar falso positivo como problema de regra. Na maioria das vezes, é problema de **classificação e contexto**.

## 1. Comece pela classificação, não pelo bloqueio

Política de DLP sem classificação confiável é chute com consequência. Antes de bloquear qualquer canal, responda:

- Quais dados são realmente confidenciais aqui? (dados pessoais, financeiros, propriedade intelectual, credenciais)
- Como eles são identificados: padrão, palavra-chave, fingerprint, EDM ou rótulo de confidencialidade?
- Qual é a taxa de acerto dessa identificação em dados reais, não em documento de teste?

Se a identificação acerta pouco, nenhuma regra salva. Invista em tipos de informações confidenciais bem desenhados, com validação de contexto — palavras de apoio próximas ao padrão, por exemplo — em vez de depender só de regex solta.

## 2. Use o contexto do evento, não só o conteúdo

O mesmo arquivo pode ser vazamento ou trabalho normal dependendo de quem envia, para onde e por qual canal. Sinais que reduzem falso positivo sem enfraquecer o controle:

- **Destino:** domínio corporativo conhecido é diferente de e-mail pessoal ou SaaS não sancionado.
- **Usuário e grupo:** áreas que legitimamente manipulam dados sensíveis precisam de política própria, não de exceção eterna.
- **Canal:** copiar para USB, imprimir, enviar por e-mail e fazer upload web têm riscos e perfis de uso distintos.
- **Volume e comportamento:** um arquivo é rotina; centenas em minutos é investigação.

Política boa combina conteúdo + contexto. Política preguiçosa olha só o conteúdo e bloqueia o mundo.

## 3. Audite antes de bloquear — e meça

Minha regra prática: política nova nasce em modo de auditoria/monitoramento. Nesse período, eu meço:

- Quantos eventos por dia a política gera?
- Quantos são verdadeiros positivos, amostrando e classificando manualmente?
- Quais usuários, grupos e destinos concentram os falsos positivos?

Só depois de ajustar a identificação e as condições é que a ação sobe para alerta ao usuário, justificativa (override com motivo) e, por fim, bloqueio. Pular a fase de auditoria é fabricar crise de credibilidade.

## 4. Exceção boa tem dono, prazo e motivo

Exceção sem prazo vira brecha permanente. Toda exceção que crio tem:

- Escopo mínimo (usuário/grupo, destino e tipo de dado específicos)
- Motivo de negócio registrado
- Data de revisão

Na revisão, a pergunta é simples: o motivo ainda existe? Se não, a exceção sai. É assim que se reduz falso positivo sem transformar o programa num queijo suíço.

## 5. Feche o ciclo com o usuário

Alerta bem escrito reduz falso positivo futuro. Em vez de "ação bloqueada pela política de segurança", prefira mensagens que dizem **o que** foi detectado e **o que fazer**: usar o canal aprovado, aplicar o rótulo correto ou solicitar exceção com justificativa.

E quando o usuário reporta um falso positivo legítimo, trate como dado de qualidade, não como reclamação. Cada reporte confirmado é um ajuste de classificação esperando para acontecer.

## Resumo do método

1. Classifique bem antes de bloquear.
2. Decida com conteúdo + contexto.
3. Audite, meça e só então bloqueie.
4. Exceção com dono, motivo e prazo.
5. Alerta que educa e canal de reporte que funciona.

DLP maduro não é o que bloqueia mais. É o que bloqueia o certo, quase sempre — e consegue provar isso com números quando a gestão pergunta.
