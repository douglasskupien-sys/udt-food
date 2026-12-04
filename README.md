# UDT FOOD

Ambiente inicial de desenvolvimento da plataforma UDT FOOD.

## Estrutura

- `public/index.html`: prévia visual demonstrativa.
- `src/index.js`: Worker Cloudflare e endpoint de verificação.
- `wrangler.jsonc`: configuração do deploy e dos arquivos estáticos.
- `package.json`: scripts e Wrangler.

## Rotas de teste

- `/`: página inicial.
- `/api/health`: verificação simples do Worker.

## Importante

Esta versão é apenas a base de publicação e validação visual. Os dados das lojas são fictícios. Login, cadastro, pedidos, painéis, pagamentos e banco de dados ainda não estão implementados nesta versão.

O projeto original em PHP foi mantido separado e não é executado diretamente pelo Cloudflare Workers. A migração da lógica para Workers e D1 será feita em etapas.
