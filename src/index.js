const REQUIRED_TABLES = ["users","stores","products","orders","suborders","order_items","settings","audit_log","coupons","support_tickets","product_options","store_hours","courier_profiles","delivery_assignments"];

const DEMO_USERS = [
  [9001,"Responsável Loja Lanches Demo","demo.lanches@udtfood.invalid"],
  [9002,"Responsável Loja Pizzaria Demo","demo.pizzaria@udtfood.invalid"],
  [9003,"Responsável Loja Japonesa Demo","demo.japonesa@udtfood.invalid"],
  [9004,"Responsável Loja Saudável Demo","demo.saudavel@udtfood.invalid"],
  [9005,"Responsável Mercado Demo","demo.mercado@udtfood.invalid"],
  [9006,"Responsável Doceria Demo","demo.doces@udtfood.invalid"]
];

const DEMO_STORES = [
  [1001,9001,"Brasa Burger","lanches","Endereço demonstrativo — Curitiba/PR","Hambúrgueres na brasa, combinações clássicas e molhos da casa.",35,2000],
  [1002,9002,"Pizza da Praça","pizzarias","Endereço demonstrativo — Curitiba/PR","Pizzas artesanais, massa de fermentação lenta e ingredientes selecionados.",45,3000],
  [1003,9003,"Temaki House","japonesa","Endereço demonstrativo — Curitiba/PR","Sushis preparados na hora, temakis e combinados para compartilhar.",50,3400],
  [1004,9004,"Verde Leve","saudavel","Endereço demonstrativo — Curitiba/PR","Saladas, bowls e refeições equilibradas preparadas diariamente.",35,2200],
  [1005,9005,"Mercado Bom Preço","mercados","Endereço demonstrativo — Curitiba/PR","Itens essenciais, bebidas, mercearia e produtos para sua casa.",30,2500],
  [1006,9006,"Doce Encanto","doces","Endereço demonstrativo — Curitiba/PR","Bolos, doces, tortas e sobremesas para adoçar o seu dia.",35,1800]
];

const DEMO_PRODUCTS = [
  [2001,1001,"Smash da Casa","Pão, carne, queijo e molho especial.",2690,"Hambúrgueres","DEMO-LAN-001"],
  [2002,1001,"Bacon Crocante","Burger, bacon, cheddar e cebola.",3290,"Hambúrgueres","DEMO-LAN-002"],
  [2003,1001,"Batata da Casa","Batata frita com tempero especial.",1400,"Acompanhamentos","DEMO-LAN-003"],
  [2004,1002,"Pizza Margherita","Muçarela, tomate, manjericão e molho.",3990,"Pizzas","DEMO-PIZ-001"],
  [2005,1002,"Pizza Calabresa Especial","Calabresa, cebola e muçarela.",4490,"Pizzas","DEMO-PIZ-002"],
  [2006,1002,"Pizza Quatro Queijos","Muçarela, provolone, parmesão e gorgonzola.",4990,"Pizzas","DEMO-PIZ-003"],
  [2007,1003,"Temaki de Salmão","Salmão, arroz e cream cheese.",2990,"Temakis","DEMO-JAP-001"],
  [2008,1003,"Combo 20 Peças","Seleção demonstrativa de uramakis e hossomakis.",5490,"Combinados","DEMO-JAP-002"],
  [2009,1003,"Hot Roll","Sushi empanado com molho da casa.",3200,"Combinados","DEMO-JAP-003"],
  [2010,1004,"Bowl Mediterrâneo","Grãos, folhas, tomate e frango.",2990,"Bowls","DEMO-SAU-001"],
  [2011,1004,"Salada da Horta","Mix de folhas, legumes e molho cítrico.",2490,"Saladas","DEMO-SAU-002"],
  [2012,1004,"Suco Natural","Suco de fruta da estação.",990,"Bebidas","DEMO-SAU-003"],
  [2013,1005,"Kit Café da Manhã","Café, leite, pão e manteiga.",2990,"Mercearia","DEMO-MER-001"],
  [2014,1005,"Cesta de Hortifruti","Seleção demonstrativa de frutas e legumes.",2490,"Hortifruti","DEMO-MER-002"],
  [2015,1005,"Água Mineral 1,5 L","Unidade.",450,"Bebidas","DEMO-MER-003"],
  [2016,1006,"Brownie de Chocolate","Brownie macio de chocolate.",1200,"Sobremesas","DEMO-DOC-001"],
  [2017,1006,"Fatia de Bolo","Sabor do dia.",1490,"Bolos","DEMO-DOC-002"],
  [2018,1006,"Caixa de Brigadeiros","Seis unidades sortidas.",2490,"Doces","DEMO-DOC-003"]
];

const SETUP_HTML = [
  "<!doctype html><html lang='pt-BR'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>",
  "<title>Preparar demonstração | UDT FOOD</title>",
  "<style>body{font:16px system-ui;background:#fffaf6;color:#211a16;display:grid;place-items:center;min-height:100vh;margin:0;padding:20px}.card{max-width:520px;background:#fff;border:1px solid #eee0d4;border-radius:20px;padding:30px;box-shadow:0 15px 50px #42200d12}h1{margin:0 0 8px}p{color:#766a60;line-height:1.5}button{background:#f97316;color:white;border:0;border-radius:10px;padding:14px 18px;font-weight:800;font-size:15px;cursor:pointer}button:disabled{opacity:.6;cursor:wait}pre{white-space:pre-wrap;background:#f7f2ed;padding:14px;border-radius:10px;margin-top:18px}</style>",
  "<body><main class='card'><h1>UDT FOOD</h1><p>Preparação do catálogo fictício de demonstração. Este botão cadastra seis lojas e dezoito produtos no banco de testes. Não cria pedidos nem ativa pagamentos.</p>",
  "<button id='seed'>Cadastrar lojas e produtos de teste</button><pre id='result'>Pronto para iniciar.</pre>",
  "<p><a href='/'>Voltar para a vitrine UDT FOOD</a></p></main>",
  "<script>document.getElementById('seed').addEventListener('click',async function(){const b=this,r=document.getElementById('result');b.disabled=true;b.textContent='Preparando...';r.textContent='Enviando os dados de demonstração para o banco...';try{const response=await fetch('/api/demo/seed',{method:'POST'});const data=await response.json();if(!response.ok||!data.ok)throw new Error(data.error||'Falha ao cadastrar dados.');r.textContent=JSON.stringify(data,null,2);b.textContent=data.already_seeded?'Dados já estavam cadastrados':'Catálogo criado com sucesso';}catch(e){r.textContent=e.message;b.disabled=false;b.textContent='Tentar novamente';}});</script></body></html>"
].join("");

function json(data,status=200){
  return new Response(JSON.stringify(data),{
    status,
    headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}
  });
}

async function seedDemoCatalog(db){
  const done=await db.prepare("SELECT setting_value FROM settings WHERE setting_key='demo_seed_v1'").first();
  if(done && done.setting_value==="complete") return {seeded:false,already_seeded:true};

  const batch=[];
  for(const [id,name,email] of DEMO_USERS){
    batch.push(db.prepare("INSERT OR IGNORE INTO users (id,name,email,phone,password_hash,role,status,permissions) VALUES (?,?,?,'','DEMO_ONLY_NO_LOGIN','merchant','active',?)").bind(id,name,email,JSON.stringify(["demo"])));
  }
  for(const [id,owner,name,category,address,description,minutes,minCents] of DEMO_STORES){
    batch.push(db.prepare("INSERT OR IGNORE INTO stores (id,owner_id,name,category,phone,address,description,status,is_open,delivery_minutes,minimum_order_cents,accepting_orders) VALUES (?,?,?,?,'',?,?,'approved',1,?,?,1)").bind(id,owner,name,category,address,description,minutes,minCents));
  }
  for(const [id,store,name,description,price,category,sku] of DEMO_PRODUCTS){
    batch.push(db.prepare("INSERT OR IGNORE INTO products (id,store_id,name,description,price_cents,category,available,notes_allowed,sku) VALUES (?,?,?,?,?,?,1,1,?)").bind(id,store,name,description,price,category,sku));
  }
  batch.push(db.prepare("INSERT INTO settings (setting_key,setting_value) VALUES ('demo_seed_v1','complete') ON CONFLICT(setting_key) DO UPDATE SET setting_value='complete'"));
  await db.batch(batch);
  return {seeded:true,already_seeded:false};
}

export default {
  async fetch(request,env){
    const url=new URL(request.url);
    const method=request.method.toUpperCase();

    if(url.pathname==="/demo-setup" && method==="GET"){
      return new Response(SETUP_HTML,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});
    }

    if(url.pathname==="/api/health" && method==="GET"){
      return json({ok:true,application:"UDT FOOD",environment:"test",message:"A estrutura inicial do Worker está funcionando."});
    }

    if(url.pathname.startsWith("/api/") && !env.DB){
      return json({ok:false,error:"Banco de dados ainda não configurado."},503);
    }

    if(url.pathname==="/api/demo/seed"){
      if(method!=="POST") return json({ok:false,error:"Use POST para inicializar o catálogo de demonstração."},405);
      try{
        const result=await seedDemoCatalog(env.DB);
        const counts=await env.DB.batch([
          env.DB.prepare("SELECT COUNT(*) AS total FROM users WHERE id BETWEEN 9001 AND 9006"),
          env.DB.prepare("SELECT COUNT(*) AS total FROM stores WHERE id BETWEEN 1001 AND 1006"),
          env.DB.prepare("SELECT COUNT(*) AS total FROM products WHERE id BETWEEN 2001 AND 2018")
        ]);
        return json({
          ok:true,
          environment:"test",
          ...result,
          demo_users:counts[0].results?.[0]?.total ?? 0,
          demo_stores:counts[1].results?.[0]?.total ?? 0,
          demo_products:counts[2].results?.[0]?.total ?? 0,
          message:"Catálogo fictício de demonstração preparado."
        });
      }catch{
        return json({ok:false,error:"Não foi possível criar os dados de demonstração."},500);
      }
    }

    if(url.pathname.startsWith("/api/") && method!=="GET"){
      return json({ok:false,error:"Método não permitido."},405);
    }

    if(url.pathname==="/api/db/health"){
      try{
        const result=await env.DB.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all();
        const existing=new Set((result.results||[]).map(row=>row.name));
        const missing=REQUIRED_TABLES.filter(name=>!existing.has(name));
        return json({ok:true,database:"connected",schema_ready:missing.length===0,table_count:existing.size,missing_table_count:missing.length});
      }catch{
        return json({ok:false,database:"error",message:"Não foi possível consultar o banco D1."},500);
      }
    }

    if(url.pathname==="/api/stores"){
      try{
        const category=(url.searchParams.get("category")||"").trim().toLowerCase();
        let query="SELECT id,name,category,description,cover_url,delivery_minutes,minimum_order_cents,accepting_orders,is_open FROM stores WHERE status='approved' AND accepting_orders=1";
        const params=[];
        if(category && category!=="all"){query+=" AND category=?";params.push(category);}
        query+=" ORDER BY name LIMIT 100";
        const result=await env.DB.prepare(query).bind(...params).all();
        return json({ok:true,stores:result.results||[]});
      }catch{
        return json({ok:false,error:"Não foi possível carregar os estabelecimentos."},500);
      }
    }

    const productsMatch=url.pathname.match(/^\\/api\\/stores\\/(\\d+)\\/products$/);
    if(productsMatch){
      const storeId=Number(productsMatch[1]);
      try{
        const store=await env.DB.prepare("SELECT id FROM stores WHERE id=? AND status='approved' AND accepting_orders=1").bind(storeId).first();
        if(!store) return json({ok:false,error:"Estabelecimento não encontrado."},404);
        const result=await env.DB.prepare("SELECT id,store_id,name,description,price_cents,promo_cents,category,photo_url,available FROM products WHERE store_id=? AND available=1 ORDER BY category,name LIMIT 200").bind(storeId).all();
        return json({ok:true,products:result.results||[]});
      }catch{
        return json({ok:false,error:"Não foi possível carregar o cardápio."},500);
      }
    }

    if(url.pathname.startsWith("/api/")) return json({ok:false,error:"Rota de API ainda não implementada."},404);
    return env.ASSETS.fetch(request);
  }
};