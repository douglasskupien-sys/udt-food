# UDT FOOD

Plataforma de delivery em desenvolvimento na Cloudflare Workers + D1.

## Catálogo de teste

A interface pública consome dados do D1:
- `GET /api/stores`: lista lojas aprovadas.
- `GET /api/stores?category=lanches`: filtra por categoria.
- `GET /api/stores/:id/products`: consulta produtos disponíveis da loja.
- `GET /api/db/health`: verifica conexão e tabelas.

## Inserir dados fictícios no D1

Execute os três arquivos, nesta ordem, no Console do banco `udt-food-db`:

1. `seed/001_demo_users.sql`
2. `seed/002_demo_stores.sql`
3. `seed/003_demo_products.sql`

Cada arquivo contém um único comando INSERT com vários registros. Execute um arquivo por vez. Os comandos usam `INSERT OR IGNORE` e podem ser repetidos sem duplicar os IDs de demonstração.

As lojas são fictícias e usam endereços apenas ilustrativos. As contas de proprietários são registros de apoio e **não são credenciais de login**.

## Teste após inserir os dados

- `https://udt-food.douglasskupien.workers.dev/api/stores`
- `https://udt-food.douglasskupien.workers.dev/api/stores/1001/products`
- `https://udt-food.douglasskupien.workers.dev`

A vitrine mostra categorias e cardápios consultados do D1. Ainda não há autenticação, carrinho persistente, finalização de compra, pagamentos, nem painel administrativo operacional.

## Desenvolvimento

Código-fonte e histórico ficam no GitHub. A Cloudflare implanta após commits na branch conectada.
