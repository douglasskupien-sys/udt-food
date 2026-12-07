# UDT FOOD

Plataforma de delivery em desenvolvimento com Cloudflare Workers, D1 e páginas estáticas servidas pelo Worker.

## Ambientes e páginas

- `/` — vitrine, categorias, busca, lojas, cardápios e carrinho.
- `/entrar` — login e cadastro de clientes, comerciantes e entregadores.
- `/minha-conta` — histórico de pedidos do cliente autenticado.
- `/painel-loja` — visão geral da loja, produtos, pedidos e dados do estabelecimento.
- `/painel-entregador` — disponibilidade, entregas atribuídas e atualização das etapas.
- `/administracao` — indicadores, aprovação de lojas, clientes, pedidos, entregadores, equipe e registros de atividade.

## Publicação

O deploy de produção é feito pelo workflow `.github/workflows/deploy.yml` na branch `main`, usando a ação oficial `cloudflare/wrangler-action`.

Segredos obrigatórios do repositório GitHub:
- `CLOUDFLARE_API_TOKEN` — token de API com permissão de edição do Worker existente.
- `CLOUDFLARE_ACCOUNT_ID` — identificador da conta Cloudflare.

Segredos necessários para criar o administrador principal automaticamente:
- `UDT_ADMIN_EMAIL` — e-mail do administrador.
- `UDT_ADMIN_PASSWORD` — senha do administrador, com pelo menos 12 caracteres.

Os segredos ficam nas configurações do GitHub Actions e são enviados ao Worker pelo Wrangler; nunca devem ser gravados neste repositório.

## Regras demonstrativas atualmente implementadas

- Taxa de entrega demonstrativa: R$ 6,00.
- Retirada no local ainda não faz parte do checkout atual.
- O checkout aceita somente produtos de uma loja por pedido.
- Os métodos PIX e dinheiro são apenas opções de demonstração: não existe cobrança real.
- Lojas, produtos, nomes, preços e endereços de teste são fictícios.
- O cadastro de loja e de entregador aguarda aprovação administrativa.
- A atribuição de entregas é manual pelo painel administrativo; a distribuição automática ainda não foi implementada.

## Antes de abrir ao público

Este código representa uma versão funcional para testes internos, não uma operação de delivery pronta para receber pedidos reais. Antes de apontar o domínio oficial, ainda é necessário substituir os dados fictícios por lojas reais e concluir pagamentos, despacho automático, rastreamento/GPS com consentimento, notificações, repasses e conciliação, regras completas de retirada/entrega, privacidade, suporte e testes de segurança.

## Banco de dados

O Worker usa a binding D1 `DB` para o banco `udt-food-db`. As tabelas de autenticação e contato de pedidos são verificadas/criadas pelo próprio Worker quando necessário.
