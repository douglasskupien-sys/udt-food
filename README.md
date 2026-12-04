# UDT FOOD

Ambiente de desenvolvimento da plataforma UDT FOOD na Cloudflare.

## Estrutura do repositório

- `public/index.html`: prévia visual demonstrativa.
- `src/index.js`: Worker, verificação de saúde e primeiras rotas da API.
- `wrangler.jsonc`: configuração de publicação e arquivos estáticos.
- `migrations/0001_initial_schema.sql`: esquema inicial do banco Cloudflare D1.

## Rotas disponíveis

- `/`: página inicial.
- `/api/health`: verificação do Worker.
- `/api/db/health`: verifica o binding D1 e as tabelas esperadas.
- `/api/stores`: lista estabelecimentos aprovados (quando D1 estiver configurado).

## Configuração do banco D1

1. No painel Cloudflare, crie um banco chamado `udt-food-db`.
2. No Worker `udt-food`, adicione um binding do tipo D1 Database:
   - Variable name: `DB`
   - Database: `udt-food-db`
3. Copie o ID do banco e registre o binding no `wrangler.jsonc` antes de usar Wrangler para novos deploys:
   - binding: `DB`
   - database_name: `udt-food-db`
   - database_id: ID real apresentado pela Cloudflare
   - migrations_dir: `migrations`
4. Aplique a migration `migrations/0001_initial_schema.sql` ao banco remoto.
5. Faça um novo deploy e teste `/api/db/health`.

Não substitua o ID real do banco por um valor de exemplo. Mantenha o ambiente de teste separado de qualquer ambiente futuro de produção.

## Escopo atual

Esta é uma base de desenvolvimento. O schema acompanha as tabelas encontradas no arquivo PHP mais recente fornecido: usuários, estabelecimentos, produtos, pedidos, subpedidos, itens, configurações, auditoria, cupons, suporte, opções de produto, horários, perfis de entregadores e atribuições de entrega.

Login, permissões, cadastro, checkout, processamento de pedidos, pagamentos, notificações e painéis ainda precisam ser migrados e testados antes de qualquer operação comercial.

Os estabelecimentos e valores que aparecem na página inicial são apenas dados ilustrativos.
