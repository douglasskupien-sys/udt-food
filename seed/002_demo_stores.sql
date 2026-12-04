-- UDT FOOD: seis estabelecimentos fictícios, um por categoria.
-- Todos são marcados como demonstração; endereços não representam locais reais.
INSERT OR IGNORE INTO stores
  (id, owner_id, name, category, phone, address, description, status, is_open, delivery_minutes, minimum_order_cents, accepting_orders)
VALUES
  (1001, 9001, 'Brasa Burger', 'lanches', '', 'Endereço demonstrativo — Curitiba/PR', 'Hambúrgueres na brasa, combinações clássicas e molhos da casa.', 'approved', 1, 35, 2000, 1),
  (1002, 9002, 'Pizza da Praça', 'pizzarias', '', 'Endereço demonstrativo — Curitiba/PR', 'Pizzas artesanais, massa de fermentação lenta e ingredientes selecionados.', 'approved', 1, 45, 3000, 1),
  (1003, 9003, 'Temaki House', 'japonesa', '', 'Endereço demonstrativo — Curitiba/PR', 'Sushis preparados na hora, temakis e combinados para compartilhar.', 'approved', 1, 50, 3400, 1),
  (1004, 9004, 'Verde Leve', 'saudavel', '', 'Endereço demonstrativo — Curitiba/PR', 'Saladas, bowls e refeições equilibradas preparadas diariamente.', 'approved', 1, 35, 2200, 1),
  (1005, 9005, 'Mercado Bom Preço', 'mercados', '', 'Endereço demonstrativo — Curitiba/PR', 'Itens essenciais, bebidas, mercearia e produtos para sua casa.', 'approved', 1, 30, 2500, 1),
  (1006, 9006, 'Doce Encanto', 'doces', '', 'Endereço demonstrativo — Curitiba/PR', 'Bolos, doces, tortas e sobremesas para adoçar o seu dia.', 'approved', 1, 35, 1800, 1);