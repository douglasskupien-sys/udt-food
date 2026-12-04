-- UDT FOOD: produtos e preços fictícios para testar a visualização dos cardápios.
INSERT OR IGNORE INTO products
  (id, store_id, name, description, price_cents, category, available, notes_allowed, sku)
VALUES
  (2001, 1001, 'Smash da Casa', 'Pão, carne, queijo e molho especial.', 2690, 'Hambúrgueres', 1, 1, 'DEMO-LAN-001'),
  (2002, 1001, 'Bacon Crocante', 'Burger, bacon, cheddar e cebola.', 3290, 'Hambúrgueres', 1, 1, 'DEMO-LAN-002'),
  (2003, 1001, 'Batata da Casa', 'Batata frita com tempero especial.', 1400, 'Acompanhamentos', 1, 1, 'DEMO-LAN-003'),

  (2004, 1002, 'Pizza Margherita', 'Muçarela, tomate, manjericão e molho.', 3990, 'Pizzas', 1, 1, 'DEMO-PIZ-001'),
  (2005, 1002, 'Pizza Calabresa Especial', 'Calabresa, cebola e muçarela.', 4490, 'Pizzas', 1, 1, 'DEMO-PIZ-002'),
  (2006, 1002, 'Pizza Quatro Queijos', 'Muçarela, provolone, parmesão e gorgonzola.', 4990, 'Pizzas', 1, 1, 'DEMO-PIZ-003'),

  (2007, 1003, 'Temaki de Salmão', 'Salmão, arroz e cream cheese.', 2990, 'Temakis', 1, 1, 'DEMO-JAP-001'),
  (2008, 1003, 'Combo 20 Peças', 'Seleção demonstrativa de uramakis e hossomakis.', 5490, 'Combinados', 1, 1, 'DEMO-JAP-002'),
  (2009, 1003, 'Hot Roll', 'Sushi empanado com molho da casa.', 3200, 'Combinados', 1, 1, 'DEMO-JAP-003'),

  (2010, 1004, 'Bowl Mediterrâneo', 'Grãos, folhas, tomate e frango.', 2990, 'Bowls', 1, 1, 'DEMO-SAU-001'),
  (2011, 1004, 'Salada da Horta', 'Mix de folhas, legumes e molho cítrico.', 2490, 'Saladas', 1, 1, 'DEMO-SAU-002'),
  (2012, 1004, 'Suco Natural', 'Suco de fruta da estação.', 990, 'Bebidas', 1, 1, 'DEMO-SAU-003'),

  (2013, 1005, 'Kit Café da Manhã', 'Café, leite, pão e manteiga.', 2990, 'Mercearia', 1, 1, 'DEMO-MER-001'),
  (2014, 1005, 'Cesta de Hortifruti', 'Seleção demonstrativa de frutas e legumes.', 2490, 'Hortifruti', 1, 1, 'DEMO-MER-002'),
  (2015, 1005, 'Água Mineral 1,5 L', 'Unidade.', 450, 'Bebidas', 1, 1, 'DEMO-MER-003'),

  (2016, 1006, 'Brownie de Chocolate', 'Brownie macio de chocolate.', 1200, 'Sobremesas', 1, 1, 'DEMO-DOC-001'),
  (2017, 1006, 'Fatia de Bolo', 'Sabor do dia.', 1490, 'Bolos', 1, 1, 'DEMO-DOC-002'),
  (2018, 1006, 'Caixa de Brigadeiros', 'Seis unidades sortidas.', 2490, 'Doces', 1, 1, 'DEMO-DOC-003');