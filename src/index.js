const REQUIRED_TABLES = [
  "users",
  "stores",
  "products",
  "orders",
  "suborders",
  "order_items",
  "settings",
  "audit_log",
  "coupons",
  "support_tickets",
  "product_options",
  "store_hours",
  "courier_profiles",
  "delivery_assignments"
];

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const method = request.method.toUpperCase();

    if (url.pathname === "/api/health") {
      return json({
        ok: true,
        application: "UDT FOOD",
        environment: "test",
        message: "A estrutura inicial do Worker está funcionando."
      });
    }

    if (url.pathname.startsWith("/api/") && method !== "GET") {
      return json({ ok: false, error: "Método não permitido." }, 405);
    }

    if (url.pathname === "/api/db/health") {
      if (!env.DB) {
        return json({
          ok: false,
          database: "not_configured",
          message: "Adicione ao Worker um binding D1 com o nome DB."
        }, 503);
      }

      try {
        const result = await env.DB
          .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
          .all();
        const existing = new Set((result.results || []).map((row) => row.name));
        const missing = REQUIRED_TABLES.filter((name) => !existing.has(name));

        return json({
          ok: true,
          database: "connected",
          schema_ready: missing.length === 0,
          table_count: existing.size,
          missing_table_count: missing.length
        });
      } catch (error) {
        return json({
          ok: false,
          database: "error",
          message: "Não foi possível consultar o banco D1."
        }, 500);
      }
    }

    if (url.pathname === "/api/stores") {
      if (!env.DB) {
        return json({ ok: false, error: "Banco de dados ainda não configurado." }, 503);
      }

      try {
        const result = await env.DB.prepare(
          `SELECT id, name, category, description, cover_url,
                  delivery_minutes, minimum_order_cents,
                  accepting_orders, is_open
           FROM stores
           WHERE status = 'approved' AND accepting_orders = 1
           ORDER BY name
           LIMIT 100`
        ).all();

        return json({ ok: true, stores: result.results || [] });
      } catch (error) {
        return json({ ok: false, error: "Não foi possível carregar os estabelecimentos." }, 500);
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return json({ ok: false, error: "Rota de API ainda não implementada." }, 404);
    }

    return env.ASSETS.fetch(request);
  }
};