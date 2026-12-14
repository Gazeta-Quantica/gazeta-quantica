# gazeta-quantica

sites da gazeta — https://gazetaquantica.com.br

## Desenvolvimento

```sh
npm install
npm run dev      # servidor local
npm run build    # gera dist/
```

## Deploy

Cada push na branch `main` é publicado automaticamente pelo Cloudflare Workers Builds
(`npm run build` → `npx wrangler deploy`). Para publicar manualmente: `npm run deploy`.

## Publicar um artigo

### Pelo editor (sem código)

Acesse **https://gazetaquantica.com.br/admin/** e entre com **Sign In Using Access Token**.
O token é criado uma única vez no GitHub em *Settings → Developer settings → Personal access tokens
→ Fine-grained tokens*, com acesso apenas ao repositório `Gazeta-Quantica/gazeta-quantica` e a
permissão **Contents: Read and write**. O navegador guarda o token.

Escreva o texto, preencha título, linha fina e seção e clique em **Save**. O artigo é salvo no
GitHub e o site é publicado automaticamente em cerca de um minuto. Marque **Rascunho** para salvar
sem publicar.

Para editar sem internet, abra `npm run dev` e use **Work with Local Repository** em
`http://localhost:4321/admin/` (Chrome/Edge). As mudanças ficam no seu computador até o `git push`.

### Manualmente

Crie um arquivo Markdown em `src/content/artigos/` (o nome do arquivo vira a URL `/artigos/<nome>/`):

```md
---
title: "Título"
dek: "Linha fina de uma frase."
section: noticias   # noticias | pesquisa | industria | explicadores | opiniao
date: 2026-12-13
author: Redação     # opcional
featured: true      # opcional: manchete da capa
draft: true         # opcional: não publica
---

Texto do artigo…
```
