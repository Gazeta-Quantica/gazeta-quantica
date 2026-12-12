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
