-- UDT FOOD: contas fictícias de proprietários para lojas de demonstração.
-- Não são contas de login. A autenticação ainda não foi implementada.
INSERT OR IGNORE INTO users (id, name, email, phone, password_hash, role, status, permissions)
VALUES
  (9001, 'Responsável Loja Lanches Demo', 'demo.lanches@udtfood.invalid', '', 'DEMO_ONLY_NO_LOGIN', 'merchant', 'active', '["demo"]'),
  (9002, 'Responsável Loja Pizzaria Demo', 'demo.pizzaria@udtfood.invalid', '', 'DEMO_ONLY_NO_LOGIN', 'merchant', 'active', '["demo"]'),
  (9003, 'Responsável Loja Japonesa Demo', 'demo.japonesa@udtfood.invalid', '', 'DEMO_ONLY_NO_LOGIN', 'merchant', 'active', '["demo"]'),
  (9004, 'Responsável Loja Saudável Demo', 'demo.saudavel@udtfood.invalid', '', 'DEMO_ONLY_NO_LOGIN', 'merchant', 'active', '["demo"]'),
  (9005, 'Responsável Mercado Demo', 'demo.mercado@udtfood.invalid', '', 'DEMO_ONLY_NO_LOGIN', 'merchant', 'active', '["demo"]'),
  (9006, 'Responsável Doceria Demo', 'demo.doces@udtfood.invalid', '', 'DEMO_ONLY_NO_LOGIN', 'merchant', 'active', '["demo"]');