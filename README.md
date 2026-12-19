# Francisco Jair Lobo — blog Hugo de cyber e proteção de dados

Blog pessoal em [Hugo](https://gohugo.io), com tema próprio (**ShieldNotes**, em `themes/shieldnotes/`), pronto para publicar no **GitHub Pages** via GitHub Actions. Sem npm, sem Tailwind, sem dependências de build além do próprio Hugo.

Identidade visual: fundo azul-marinho escuro, escudo/cadeado em ciano — a mesma da capa do LinkedIn (`static/images/hero.png`, usada como hero e imagem de compartilhamento).

---

## Análise dos temas Hugo mais bem avaliados — e o que aproveitei

Antes de criar o tema, comparei os temas mais populares e bem avaliados da comunidade Hugo (dez/2026):

| Tema | Por que é bem avaliado | O que aproveitei | O que evitei |
|---|---|---|---|
| **PaperMod** (~14 mil stars no GitHub, o mais popular) | Minimalista, rapidíssimo, dark mode, busca client-side, TOC, botão de copiar código, zero dependências npm | A filosofia: velocidade, leitura limpa, dark mode, busca local, TOC e copiar código — tudo sem dependências | Visual genérico demais para um blog de cyber com identidade própria |
| **Stack** | Card-style com sidebar, ótimo para bloggers, widgets e arquivo bem organizado (GPL-3.0) | Cards de artigos e sidebar com autor + temas na home | Licença GPL e estrutura mais pesada que o necessário |
| **Blowfish / Congo** | Tailwind, altíssima configurabilidade, vários layouts de home, dark mode, ótimas notas no Lighthouse | Hero com autor, chamada para ação (LinkedIn) e sensação premium de landing | Exigir Tailwind/npm e centenas de opções de configuração |
| **Coder / Terminal** | Estética terminal minimalista que combina com cyber | Toque sutil: eyebrow em fonte mono (`$ whoami`), detalhes em mono nos metadados | Terminal em tudo, que prejudica leitura longa e imagem profissional |
| **Hugo Blox** | Forte para portfólio acadêmico e páginas de blocos | Nada diretamente — referência de portfólio pessoal | Peso e complexidade desnecessários para um blog de artigos |

**Síntese do ShieldNotes:** velocidade e leitura do PaperMod + cards/sidebar do Stack + hero/autor/CTA do Blowfish/Congo + toque terminal discreto do Coder. Nenhum código foi copiado de outro tema; CSS e JS são próprios e enxutos.

### O que o tema inclui

- Dark-first com modo claro (botão ◐ no topo, preferência salva no navegador)
- Home com hero, artigos recentes em cards, painel do autor e nuvem de temas
- Busca client-side sobre índice JSON gerado pelo Hugo (`/buscar/`, sem servidor)
- Sumário (TOC) automático nos artigos, tempo de leitura e contagem de palavras
- Tags, categorias, artigos relacionados, RSS e sitemap
- SEO: meta description, OpenGraph, Twitter Card, canonical e imagem de compartilhamento
- Blocos de código legíveis com botão “copiar”
- Acessibilidade básica: contraste alto, foco visível, skip link, `aria-label`s e navegação por teclado
- Responsivo, com menu mobile

---

## Rodar localmente

Pré-requisito: [Hugo extended](https://gohugo.io/installation/) (este projeto foi testado com a versão **0.172.4**).

```bash
hugo version          # confirme que o Hugo está instalado
hugo server -D        # servidor local com rascunhos, em http://localhost:1313
hugo --gc --minify    # build de produção na pasta public/
```

## Criar um artigo novo

```bash
hugo new artigos/meu-novo-artigo.md
```

Isso usa o archetype `archetypes/artigos.md`, já com `description`, `tags` e `categories`. Escreva o texto, troque `draft: true` para `draft: false` e faça commit/push — o GitHub Actions publica sozinho.

Dicas de front matter:

```yaml
---
title: "Título do artigo"
date: 2026-12-20
draft: false
description: "Resumo para busca, LinkedIn e página inicial."
tags: ["DLP", "Microsoft Purview"]
categories: ["Proteção de Dados"]
---
```

## Publicar no GitHub Pages (passo a passo)

1. **Crie o repositório** no GitHub, por exemplo `blog-cyber` (público).
2. **Envie este projeto** para ele:

   ```bash
   git init
   git add .
   git commit -m "Blog Francisco Jair Lobo"
   git branch -M main
   git remote add origin https://github.com/fjlvfilho/blog-cyber.git
   git push -u origin main
   ```

3. No GitHub, abra **Settings → Pages** e, em **Build and deployment → Source**, escolha **GitHub Actions**.
4. Pronto: o workflow `.github/workflows/hugo.yaml` roda a cada push na `main`, instala o Hugo 0.172.4, faz o build e publica. O endereço aparece em **Settings → Pages** e na aba **Actions**.

## O que trocar antes de publicar

Tudo fica no `hugo.toml`:

| Item | Onde | Exemplo |
|---|---|---|
| Usuário do GitHub | `baseURL` e `params.github` | troque `fjlvfilho` pelo seu usuário real |
| Título do blog | `title` | `"Francisco Jair Lobo"` |
| Descrição/autor | `[params]` | `description`, `author`, `authorBio` |
| LinkedIn | `params.linkedin` | já preenchido |

Sobre a `baseURL`:

- **Site de projeto** (repositório `blog-cyber`): `https://fjlvfilho.github.io/blog-cyber/`
- **Site de usuário** (repositório chamado `fjlvfilho.github.io`): `https://fjlvfilho.github.io/`

O workflow também injeta automaticamente a URL correta do Pages no build, mas manter a `baseURL` certa no `hugo.toml` garante RSS, sitemap e links sociais corretos em qualquer ambiente.

## Estrutura de pastas

```text
blog-cyber/
├── hugo.toml                  # configuração do site (título, autor, menu, links)
├── archetypes/                # modelos para novos artigos
├── content/
│   ├── _index.md              # home
│   ├── sobre.md               # página Sobre
│   ├── buscar.md              # página de busca
│   └── artigos/               # os artigos (.md)
├── static/
│   ├── favicon.svg
│   └── images/hero.png        # capa/hero e imagem de compartilhamento
├── themes/shieldnotes/        # tema próprio
│   ├── layouts/               # base, home, lista, artigo, taxonomias, 404, busca
│   └── static/css|js/         # CSS e JS próprios, sem dependências
└── .github/workflows/hugo.yaml  # deploy automático no GitHub Pages
```

## Conteúdo inicial

- **Sobre** — trajetória em DLP, CASB/SSE e proteção de dados
- **Da operação de DLP à SC-401** — plano de preparação para a certificação
- **Como reduzir falsos positivos em DLP sem abrir brecha**
- **CASB/SSE + Sensitivity Labels** — a integração que faz o DLP funcionar na nuvem
