export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        application: "UDT FOOD",
        environment: "test",
        message: "A estrutura inicial do Worker está funcionando."
      });
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json(
        { ok: false, error: "Rota de API ainda não implementada." },
        { status: 404 }
      );
    }

    return env.ASSETS.fetch(request);
  }
};