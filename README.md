# UDT FOOD

Plataforma de delivery em desenvolvimento na Cloudflare Workers + D1.

## Funcionalidades demonstrativas implementadas

- Vitrine com filtros por categoria, pesquisa, seis lojas fictícias e cardápios consultados do D1.
- Carrinho de compra de uma loja por vez.
- Ajuste de quantidades, subtotal, taxa demonstrativa de entrega e validação do pedido mínimo.
- Checkout de teste com nome, telefone, endereço, observações e forma de pagamento apenas simulada.
- Registro de pedidos no D1 com validação de produtos e preços feita no servidor.

## Rotas da API

- `GET /api/health`: verifica o Worker.
- `GET /api/db/health`: verifica o banco e as tabelas esperadas.
- `GET /api/stores`: lista estabelecimentos aprovados.
- `GET /api/stores?category=lanches`: filtra por categoria.
- `GET /api/stores/:id/products`: consulta cardápio.
- `POST /api/demo/seed`: prepara dados fictícios de teste.
- `POST /api/orders`: cria um pedido demonstrativo sem pagamento real.

## Dados de demonstração

Os dados do catálogo podem ser preparados pela página temporária `/demo-setup`. Ela cria seis lojas, dezoito produtos, proprietários fictícios, conta técnica de cliente demonstrativo e a tabela de contato dos pedidos.

## Limitações conhecidas

- Não há autenticação real nem contas de cliente/comerciante funcionais.
- O checkout é apenas demonstrativo. PIX, dinheiro e qualquer outra opção são rótulos de simulação; não há cobrança ou transação.
- O carrinho permite produtos de um único estabelecimento por pedido.
- A taxa de entrega demonstrativa está definida em R$ 6,00.
- Os nomes, lojas, preços, endereços e produtos são fictícios.
- Antes de produção, implementar autenticação, proteção contra abuso, privacidade/consentimento, regras de frete, pagamentos reais, notificações, operação de entregadores, painel administrativo e revisão de segurança.

Código-fonte e histórico ficam no GitHub. A Cloudflare implanta a partir da branch conectada.
