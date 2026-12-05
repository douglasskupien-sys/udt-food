const REQUIRED_TABLES = ["users","stores","products","orders","suborders","order_items","settings","audit_log","coupons","support_tickets","product_options","store_hours","courier_profiles","delivery_assignments","order_contacts","auth_sessions","auth_attempts"];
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

function json(data,status=200,extra={}) {
  const headers=new Headers({"content-type":"application/json; charset=utf-8","cache-control":"no-store"});
  for(const [key,value] of Object.entries(extra)) headers.set(key,value);
  return new Response(JSON.stringify(data),{status,headers});
}
function moneyText(cents) {
  return (Number(cents||0)/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
}
function cleanText(value,max=500) {
  return String(value??"").trim().slice(0,max);
}
function validEmail(value) {
  const email=String(value||"").trim().toLowerCase();
  return email.length<=254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function safeEqual(a,b) {
  const left=String(a||"");
  const right=String(b||"");
  let diff=left.length^right.length;
  for(let i=0;i<Math.max(left.length,right.length);i++) diff|=(left.charCodeAt(i)||0)^(right.charCodeAt(i)||0);
  return diff===0;
}
function toB64(bytes) {
  let binary="";
  for(const byte of bytes) binary+=String.fromCharCode(byte);
  return btoa(binary);
}
function fromB64(value) {
  const binary=atob(value);
  return Uint8Array.from(binary.charCodeAt(0),c=>c);
}
async function sha256Hex(value) {
  const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
async function hashPassword(password) {
  const iterations=310000;
  const salt=crypto.getRandomValues(new Uint8Array(16));
  const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveBits"]);
  const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt,iterations,hash:"SHA-256"},key,256);
  return "pbkdf2$"+iterations+"$"+toB64(salt)+"$"+toB64(new Uint8Array(bits));
}
async function verifyPassword(password,encoded) {
  try {
    const parts=String(encoded||"").split("$");
    if(parts.length!==4||parts[0]!=="pbkdf2") return false;
    const iterations=Number(parts[1]);
    if(!Number.isInteger(iterations)||iterations<100000||iterations>1000000) return false;
    const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveBits"]);
    const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:fromB64(parts[2]),iterations,hash:"SHA-256"},key,256);
    return safeEqual(toB64(new Uint8Array(bits)),parts[3]);
  } catch { return false; }
}
function getCookie(request,name) {
  const cookie=request.headers.get("Cookie")||"";
  for(const part of cookie.split(";")) {
    const [key,...rest]=part.trim().split("=");
    if(key===name) return rest.join("=");
  }
  return "";
}
function cookieHeader(token,maxAge) {
  return "udt_session="+token+"; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age="+maxAge;
}
async function ensureAuthSchema(db) {
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS auth_sessions (token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, csrf_token TEXT NOT NULL, expires_at TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)"),
    db.prepare("CREATE INDEX IF NOT EXISTS idx_auth_sessions_user ON auth_sessions(user_id)"),
    db.prepare("CREATE TABLE IF NOT EXISTS auth_attempts (email TEXT PRIMARY KEY, attempts INTEGER NOT NULL DEFAULT 0, window_started INTEGER NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS order_contacts (order_id INTEGER PRIMARY KEY REFERENCES orders(id) ON DELETE CASCADE, customer_name TEXT NOT NULL, customer_phone TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)")
  ]);
}
async function createSession(db,userId) {
  const token=toB64(crypto.getRandomValues(new Uint8Array(32))).replace(/=+$/,"");
  const csrf=toB64(crypto.getRandomValues(new Uint8Array(24))).replace(/=+$/,"");
  const expires=new Date(Date.now()+7*24*60*60*1000).toISOString();
  await db.prepare("INSERT INTO auth_sessions(token_hash,user_id,csrf_token,expires_at) VALUES(?,?,?,?)")
    .bind(await sha256Hex(token),userId,csrf,expires).run();
  return {token,csrf};
}
async function getSession(request,db) {
  const token=getCookie(request,"udt_session");
  if(!token) return null;
  const tokenHash=await sha256Hex(token);
  const row=await db.prepare("SELECT s.token_hash,s.csrf_token,u.id,u.name,u.email,u.phone,u.role,u.permissions FROM auth_sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? AND u.status='active'")
    .bind(tokenHash,new Date().toISOString()).first();
  if(!row) return null;
  let permissions=[];
  try { permissions=JSON.parse(row.permissions||"[]"); } catch {}
  return {tokenHash,csrfToken:row.csrf_token,user:{id:Number(row.id),name:row.name,email:row.email,phone:row.phone,role:row.role,permissions:Array.isArray(permissions)?permissions:[]}};
}
function canAdmin(user,permission="dashboard") {
  if(!user) return false;
  if(user.role==="admin") return true;
  return user.role==="staff"&&Array.isArray(user.permissions)&&user.permissions.includes(permission);
}
async function ensureOwnerAdmin(db,env) {
  const email=String(env.UDT_ADMIN_EMAIL||"").trim().toLowerCase();
  const password=String(env.UDT_ADMIN_PASSWORD||"");
  if(!validEmail(email)||password.length<12) return {configured:false,created:false};
  const existing=await db.prepare("SELECT id,role FROM users WHERE email=?").bind(email).first();
  if(existing) return {configured:existing.role==="admin",created:false,conflict:existing.role!=="admin"};
  await db.prepare("INSERT INTO users(name,email,password_hash,role,status,permissions) VALUES(?,?,?,'admin','active','[]')")
    .bind("Administrador Principal UDT FOOD",email,await hashPassword(password)).run();
  return {configured:true,created:true};
}
async function audit(db,userId,action,details="") {
  await db.prepare("INSERT INTO audit_log(user_id,action,details) VALUES(?,?,?)").bind(userId||null,action,details).run();
}
async function loginLimited(db,email) {
  const row=await db.prepare("SELECT attempts,window_started FROM auth_attempts WHERE email=?").bind(email).first();
  const now=Math.floor(Date.now()/1000);
  return !!(row&&Number(row.window_started)>now-900&&Number(row.attempts)>=8);
}
async function recordLoginFailure(db,email) {
  const now=Math.floor(Date.now()/1000);
  await db.prepare("INSERT INTO auth_attempts(email,attempts,window_started) VALUES(?,1,?) ON CONFLICT(email) DO UPDATE SET attempts=CASE WHEN window_started<? THEN 1 ELSE attempts+1 END,window_started=CASE WHEN window_started<? THEN excluded.window_started ELSE window_started END")
    .bind(email,now,now-900,now-900).run();
}
function canOrigin(request,url) {
  const origin=request.headers.get("Origin");
  return !origin||origin===url.origin;
}
async function parseBody(request) {
  try { return await request.json(); } catch { throw new Error("Dados inválidos."); }
}
async function getMerchantStore(db,user) {
  if(!user||user.role!=="merchant") return null;
  return db.prepare("SELECT * FROM stores WHERE owner_id=?").bind(user.id).first();
}
async function createDemoOrder(db,body,customerId=9999) {
  const name=String(body.customerName||"").trim();
  const phone=String(body.customerPhone||"").trim();
  const address=String(body.address||"").trim();
  const notes=String(body.notes||"").trim().slice(0,500);
  const paymentMethod=String(body.paymentMethod||"");
  if(name.length<2||name.length>100) throw new Error("Informe um nome válido.");
  const digits=phone.replace(/\D/g,"");
  if(digits.length<10||digits.length>13) throw new Error("Informe um telefone com DDD.");
  if(address.length<8||address.length>300) throw new Error("Informe um endereço de entrega válido.");
  if(!["dinheiro_entrega","pix_simulado"].includes(paymentMethod)) throw new Error("Selecione uma forma de pagamento para a simulação.");
  if(!Array.isArray(body.items)||body.items.length<1||body.items.length>25) throw new Error("O carrinho está vazio ou possui itens demais.");
  const quantities=new Map();
  for(const item of body.items){
    const id=Number(item.productId),quantity=Number(item.quantity);
    if(!Number.isSafeInteger(id)||id<1||!Number.isSafeInteger(quantity)||quantity<1||quantity>20) throw new Error("Há um produto ou quantidade inválida no carrinho.");
    quantities.set(id,(quantities.get(id)||0)+quantity);
  }
  const ids=[...quantities.keys()],placeholders=ids.map(()=>"?").join(",");
  const found=await db.prepare("SELECT id,store_id,name,price_cents,promo_cents,available FROM products WHERE id IN ("+placeholders+")").bind(...ids).all();
  const products=found.results||[];
  if(products.length!==ids.length) throw new Error("Um ou mais produtos não estão mais disponíveis.");
  const storeIds=new Set(products.map(p=>Number(p.store_id)));
  if(storeIds.size!==1) throw new Error("Para este teste, finalize um pedido por estabelecimento.");
  const storeId=[...storeIds][0];
  if(products.some(p=>Number(p.available)!==1)) throw new Error("Um dos produtos está indisponível.");
  const store=await db.prepare("SELECT id,name,minimum_order_cents,delivery_minutes FROM stores WHERE id=? AND status='approved' AND accepting_orders=1 AND is_open=1").bind(storeId).first();
  if(!store) throw new Error("Este estabelecimento não está aceitando pedidos no momento.");
  const lineItems=products.map(p=>({productId:Number(p.id),name:p.name,price:(p.promo_cents&&Number(p.promo_cents)<Number(p.price_cents))?Number(p.promo_cents):Number(p.price_cents),quantity:quantities.get(Number(p.id))}));
  const subtotal=lineItems.reduce((sum,item)=>sum+item.price*item.quantity,0);
  if(subtotal<Number(store.minimum_order_cents||0)) throw new Error("O pedido mínimo deste estabelecimento é "+moneyText(store.minimum_order_cents)+".");
  const deliveryFee=600,total=subtotal+deliveryFee;
  const orderResult=await db.prepare("INSERT INTO orders (customer_id,total_cents,delivery_fee_cents,payment_method,payment_status,fulfillment,address,notes,status) VALUES (?,?,?,?,'pending','delivery',?,?,'received')").bind(customerId,total,deliveryFee,paymentMethod,address,notes).run();
  const orderId=Number(orderResult.meta?.last_row_id);
  if(!Number.isSafeInteger(orderId)||orderId<1) throw new Error("Não foi possível registrar o pedido.");
  try{
    await db.prepare("INSERT INTO order_contacts (order_id,customer_name,customer_phone) VALUES (?,?,?)").bind(orderId,name,digits).run();
    const sub=await db.prepare("INSERT INTO suborders (order_id,store_id,subtotal_cents,status) VALUES (?,?,?,'received')").bind(orderId,storeId,subtotal).run();
    const subId=Number(sub.meta?.last_row_id);
    await db.batch(lineItems.map(item=>db.prepare("INSERT INTO order_items (suborder_id,product_id,product_name,quantity,unit_price_cents,notes) VALUES (?,?,?,?,?,'')").bind(subId,item.productId,item.name,item.quantity,item.price)));
  }catch(error){
    await db.prepare("DELETE FROM orders WHERE id=?").bind(orderId).run();
    throw error;
  }
  return {orderId,storeName:store.name,subtotalCents:subtotal,deliveryFeeCents:deliveryFee,totalCents:total,itemCount:lineItems.reduce((sum,item)=>sum+item.quantity,0),status:"received",paymentStatus:"pending",paymentMethod,message:"Pedido demonstrativo registrado. Nenhum pagamento foi cobrado."};
}
async function createUser(db,body,role) {
  const name=cleanText(body.name,100),email=String(body.email||"").trim().toLowerCase(),password=String(body.password||"");
  if(!name||!validEmail(email)||password.length<10||password.length>128) throw new Error("Informe nome, e-mail válido e senha entre 10 e 128 caracteres.");
  let courierDocument="",vehicleType="bike",vehicleInfo="";
  if(role==="courier"){
    courierDocument=String(body.document||"").replace(/\D/g,"");
    vehicleType=String(body.vehicleType||"bike");
    vehicleInfo=cleanText(body.vehicleInfo,120);
    if(courierDocument.length!==11) throw new Error("Informe um CPF com 11 números.");
    if(!["bike","motorcycle","car","other"].includes(vehicleType)) throw new Error("Selecione um veículo válido.");
  }
  const result=await db.prepare("INSERT INTO users(name,email,phone,password_hash,role,status,permissions) VALUES(?,?,?,?,?,'active','[]')")
    .bind(name,email,cleanText(body.phone,30),await hashPassword(password),role).run();
  const userId=Number(result.meta?.last_row_id);
  if(role==="merchant"){
    const storeName=cleanText(body.storeName,120);
    if(!storeName) throw new Error("Informe o nome do estabelecimento.");
    await db.prepare("INSERT INTO stores(owner_id,name,category,phone,address,description,delivery_minutes,status,is_open,accepting_orders) VALUES(?,?,?,?,?,?,?,'pending',0,1)")
      .bind(userId,storeName,cleanText(body.category,60)||"outros",cleanText(body.phone,30),cleanText(body.address,300),cleanText(body.description,500),Math.max(5,Math.min(240,Number(body.deliveryMinutes)||45))).run();
  }
  if(role==="courier"){
    await db.prepare("INSERT INTO courier_profiles(user_id,document,vehicle_type,vehicle_info,status,is_online) VALUES(?,?,?,?,'pending',0)")
      .bind(userId,courierDocument,vehicleType,vehicleInfo).run();
  }
  return userId;
}
async function handleApi(request,env,url) {
  const db=env.DB,method=request.method.toUpperCase();
  await ensureAuthSchema(db);
  let session=await getSession(request,db);
  const mutation=["POST","PUT","PATCH","DELETE"].includes(method);
  if(mutation&&!canOrigin(request,url)) return json({ok:false,error:"Origem não permitida."},403);

  if(url.pathname==="/api/auth/admin-status"&&method==="GET"){
    const status=await ensureOwnerAdmin(db,env);
    return json({ok:true,configured:status.configured,created:status.created,conflict:!!status.conflict});
  }
  if(url.pathname==="/api/auth/register"&&method==="POST"){
    try{
      const body=await parseBody(request),role=["merchant","courier"].includes(body.role)?body.role:"customer";
      const userId=await createUser(db,body,role);
      const auth=await createSession(db,userId);
      const me=await db.prepare("SELECT id,name,email,phone,role,permissions FROM users WHERE id=?").bind(userId).first();
      await audit(db,userId,"account_created","role="+role);
      return json({ok:true,user:me,csrfToken:auth.csrf,message:role==="merchant"?"Cadastro enviado. A loja aguarda aprovação da UDT FOOD.":role==="courier"?"Cadastro enviado. O perfil de entregador aguarda aprovação da UDT FOOD.":"Conta criada."},201,{"set-cookie":cookieHeader(auth.token,604800)});
    }catch(error){
      if(String(error.message).includes("UNIQUE constraint failed")) return json({ok:false,error:"Já existe uma conta com este e-mail."},409);
      return json({ok:false,error:error.message||"Não foi possível criar a conta."},400);
    }
  }
  if(url.pathname==="/api/auth/login"&&method==="POST"){
    try{
      const body=await parseBody(request),email=String(body.email||"").trim().toLowerCase();
      if(!validEmail(email)||String(body.password||"").length>128) return json({ok:false,error:"E-mail ou senha inválidos."},401);
      if(await loginLimited(db,email)) return json({ok:false,error:"Muitas tentativas. Aguarde 15 minutos e tente novamente."},429);
      await ensureOwnerAdmin(db,env);
      const user=await db.prepare("SELECT * FROM users WHERE email=? AND status='active'").bind(email).first();
      if(!user||!await verifyPassword(String(body.password||""),user.password_hash)){
        await recordLoginFailure(db,email);
        return json({ok:false,error:"E-mail ou senha inválidos."},401);
      }
      await db.prepare("DELETE FROM auth_attempts WHERE email=?").bind(email).run();
      const auth=await createSession(db,Number(user.id));
      await audit(db,Number(user.id),"login");
      let permissions=[];try{permissions=JSON.parse(user.permissions||"[]")}catch{}
      return json({ok:true,user:{id:user.id,name:user.name,email:user.email,role:user.role,permissions},csrfToken:auth.csrf},200,{"set-cookie":cookieHeader(auth.token,604800)});
    }catch{return json({ok:false,error:"Não foi possível entrar. Verifique as configurações e tente novamente."},500);}
  }
  if(url.pathname==="/api/auth/me"&&method==="GET"){
    if(!session) return json({ok:false,error:"Sessão não encontrada."},401);
    const user={...session.user};
    if(user.role==="merchant") user.store=await getMerchantStore(db,user);
    return json({ok:true,user,store:user.store||null,csrfToken:session.csrfToken});
  }
  if(url.pathname==="/api/auth/logout"&&method==="POST"){
    if(!session) return json({ok:true},200,{"set-cookie":cookieHeader("",0)});
    if(!safeEqual(request.headers.get("x-csrf-token"),session.csrfToken)) return json({ok:false,error:"Token de segurança inválido."},403);
    await db.prepare("DELETE FROM auth_sessions WHERE token_hash=?").bind(session.tokenHash).run();
    return json({ok:true},200,{"set-cookie":cookieHeader("",0)});
  }

  if(url.pathname!=="/api/orders"&&url.pathname.startsWith("/api/")&&mutation){
    if(!session) return json({ok:false,error:"Faça login para continuar."},401);
    if(!safeEqual(request.headers.get("x-csrf-token"),session.csrfToken)) return json({ok:false,error:"Token de segurança inválido. Atualize a página."},403);
  }

  if(url.pathname==="/api/orders"&&method==="POST"){
    try{
      const body=await parseBody(request);
      const customerId=session&&session.user.role==="customer"?session.user.id:9999;
      return json({ok:true,environment:"test",order:await createDemoOrder(db,body,customerId)},201);
    }catch(error){return json({ok:false,error:error.message||"Não foi possível registrar o pedido demonstrativo."},400);}
  }

  if(url.pathname==="/api/customer/orders"&&method==="GET"){
    if(!session||session.user.role!=="customer") return json({ok:false,error:"Acesso exclusivo de clientes."},403);
    const result=await db.prepare("SELECT o.id,o.total_cents,o.status,o.created_at,GROUP_CONCAT(s.name,', ') AS stores FROM orders o LEFT JOIN suborders so ON so.order_id=o.id LEFT JOIN stores s ON s.id=so.store_id WHERE o.customer_id=? GROUP BY o.id ORDER BY o.id DESC LIMIT 100").bind(session.user.id).all();
    return json({ok:true,orders:result.results||[]});
  }

  if(url.pathname==="/api/merchant/dashboard"&&method==="GET"){
    if(!session||session.user.role!=="merchant") return json({ok:false,error:"Acesso exclusivo de comerciantes."},403);
    const store=await getMerchantStore(db,session.user);
    if(!store) return json({ok:false,error:"Loja não encontrada."},404);
    const metrics=await db.batch([
      db.prepare("SELECT COUNT(*) AS total FROM products WHERE store_id=?").bind(store.id),
      db.prepare("SELECT COUNT(*) AS total FROM suborders WHERE store_id=?").bind(store.id),
      db.prepare("SELECT COUNT(*) AS total FROM suborders WHERE store_id=? AND status NOT IN ('delivered','cancelled')").bind(store.id)
    ]);
    return json({ok:true,store,metrics:{products:metrics[0].results[0].total,orders:metrics[1].results[0].total,activeOrders:metrics[2].results[0].total}});
  }
  if(url.pathname==="/api/merchant/products"&&method==="GET"){
    if(!session||session.user.role!=="merchant") return json({ok:false,error:"Acesso exclusivo de comerciantes."},403);
    const store=await getMerchantStore(db,session.user);
    if(!store||store.status!=="approved") return json({ok:false,error:"Sua loja ainda aguarda aprovação."},403);
    const result=await db.prepare("SELECT id,name,description,price_cents,promo_cents,category,photo_url,stock_quantity,sku,available FROM products WHERE store_id=? ORDER BY id DESC").bind(store.id).all();
    return json({ok:true,products:result.results||[]});
  }
  if(url.pathname==="/api/merchant/products"&&method==="POST"){
    if(!session||session.user.role!=="merchant") return json({ok:false,error:"Acesso exclusivo de comerciantes."},403);
    const store=await getMerchantStore(db,session.user);
    if(!store||store.status!=="approved") return json({ok:false,error:"Sua loja ainda aguarda aprovação."},403);
    const body=await parseBody(request),name=cleanText(body.name,120),price=Math.round(Number(body.price)*100),promo=body.promoPrice?Math.round(Number(body.promoPrice)*100):null;
    if(!name||!Number.isSafeInteger(price)||price<1||price>100000000||(promo!==null&&(!Number.isSafeInteger(promo)||promo<1||promo>=price))) return json({ok:false,error:"Confira o nome e os preços. A promoção deve ser menor que o preço normal."},400);
    const stock=body.stockQuantity===""||body.stockQuantity==null?null:Math.max(0,Math.min(100000,Number(body.stockQuantity)));
    const result=await db.prepare("INSERT INTO products(store_id,name,description,price_cents,promo_cents,category,photo_url,stock_quantity,sku,available) VALUES(?,?,?,?,?,?,?,?,?,1)")
      .bind(store.id,name,cleanText(body.description,500),price,promo,cleanText(body.category,80),cleanText(body.photoUrl,1000),stock,cleanText(body.sku,80)).run();
    await audit(db,session.user.id,"merchant_product_created","product="+result.meta.last_row_id+";store="+store.id);
    return json({ok:true,productId:result.meta.last_row_id},201);
  }
  const merchantProduct=url.pathname.match(/^\/api\/merchant\/products\/(\d+)(?:\/(toggle))?$/);
  if(merchantProduct&&(method==="DELETE"||method==="POST"||method==="PUT")){
    if(!session||session.user.role!=="merchant") return json({ok:false,error:"Acesso exclusivo de comerciantes."},403);
    const store=await getMerchantStore(db,session.user);
    if(!store||store.status!=="approved") return json({ok:false,error:"Sua loja ainda aguarda aprovação."},403);
    const productId=Number(merchantProduct[1]);
    if(method==="DELETE"&&!merchantProduct[2]){
      const result=await db.prepare("DELETE FROM products WHERE id=? AND store_id=?").bind(productId,store.id).run();
      if(!result.meta.changes) return json({ok:false,error:"Produto não encontrado nesta loja."},404);
      await audit(db,session.user.id,"merchant_product_deleted","product="+productId);
      return json({ok:true});
    }
    if(method==="POST"&&merchantProduct[2]){
      const result=await db.prepare("UPDATE products SET available=CASE available WHEN 1 THEN 0 ELSE 1 END WHERE id=? AND store_id=?").bind(productId,store.id).run();
      if(!result.meta.changes) return json({ok:false,error:"Produto não encontrado nesta loja."},404);
      return json({ok:true});
    }
    if(method==="PUT"&&!merchantProduct[2]){
      const body=await parseBody(request),name=cleanText(body.name,120),price=Math.round(Number(body.price)*100),promo=body.promoPrice?Math.round(Number(body.promoPrice)*100):null;
      if(!name||!Number.isSafeInteger(price)||price<1||(promo!==null&&(!Number.isSafeInteger(promo)||promo<1||promo>=price))) return json({ok:false,error:"Confira o nome e os preços."},400);
      const stock=body.stockQuantity===""||body.stockQuantity==null?null:Math.max(0,Math.min(100000,Number(body.stockQuantity)));
      const result=await db.prepare("UPDATE products SET name=?,description=?,price_cents=?,promo_cents=?,category=?,photo_url=?,stock_quantity=?,sku=? WHERE id=? AND store_id=?")
        .bind(name,cleanText(body.description,500),price,promo,cleanText(body.category,80),cleanText(body.photoUrl,1000),stock,cleanText(body.sku,80),productId,store.id).run();
      if(!result.meta.changes) return json({ok:false,error:"Produto não encontrado nesta loja."},404);
      return json({ok:true});
    }
  }
  if(url.pathname==="/api/merchant/store"&&method==="POST"){
    if(!session||session.user.role!=="merchant") return json({ok:false,error:"Acesso exclusivo de comerciantes."},403);
    const store=await getMerchantStore(db,session.user);
    if(!store) return json({ok:false,error:"Loja não encontrada."},404);
    const body=await parseBody(request),name=cleanText(body.name,120);
    if(!name) return json({ok:false,error:"Informe o nome da loja."},400);
    await db.prepare("UPDATE stores SET name=?,category=?,phone=?,address=?,description=?,delivery_minutes=? WHERE id=? AND owner_id=?")
      .bind(name,cleanText(body.category,60),cleanText(body.phone,30),cleanText(body.address,300),cleanText(body.description,500),Math.max(5,Math.min(240,Number(body.deliveryMinutes)||45)),store.id,session.user.id).run();
    await audit(db,session.user.id,"merchant_store_updated","store="+store.id);
    return json({ok:true});
  }
  if(url.pathname==="/api/merchant/store/toggle"&&method==="POST"){
    if(!session||session.user.role!=="merchant") return json({ok:false,error:"Acesso exclusivo de comerciantes."},403);
    const store=await getMerchantStore(db,session.user);
    if(!store||store.status!=="approved") return json({ok:false,error:"Loja não aprovada."},403);
    const body=await parseBody(request);
    await db.prepare("UPDATE stores SET is_open=? WHERE id=? AND owner_id=?").bind(body.isOpen?1:0,store.id,session.user.id).run();
    return json({ok:true});
  }
  if(url.pathname==="/api/merchant/orders"&&method==="GET"){
    if(!session||session.user.role!=="merchant") return json({ok:false,error:"Acesso exclusivo de comerciantes."},403);
    const store=await getMerchantStore(db,session.user);
    if(!store||store.status!=="approved") return json({ok:false,error:"Loja não aprovada."},403);
    const rows=await db.prepare("SELECT so.id AS suborder_id,so.order_id,so.subtotal_cents,so.status,so.created_at,o.address,o.notes,o.payment_method,o.payment_status,oc.customer_name,oc.customer_phone FROM suborders so JOIN orders o ON o.id=so.order_id LEFT JOIN order_contacts oc ON oc.order_id=o.id WHERE so.store_id=? ORDER BY so.id DESC LIMIT 100").bind(store.id).all();
    const orders=[];
    for(const row of rows.results||[]){
      const items=await db.prepare("SELECT product_name,quantity,unit_price_cents FROM order_items WHERE suborder_id=?").bind(row.suborder_id).all();
      orders.push({...row,items:items.results||[]});
    }
    return json({ok:true,orders});
  }
  if(url.pathname==="/api/merchant/orders/status"&&method==="POST"){
    if(!session||session.user.role!=="merchant") return json({ok:false,error:"Acesso exclusivo de comerciantes."},403);
    const store=await getMerchantStore(db,session.user);
    if(!store||store.status!=="approved") return json({ok:false,error:"Loja não aprovada."},403);
    const body=await parseBody(request),status=String(body.status||"");
    if(!["confirmed","preparing","ready","cancelled"].includes(status)) return json({ok:false,error:"Status de pedido inválido."},400);
    const result=await db.prepare("UPDATE suborders SET status=? WHERE id=? AND store_id=? AND status NOT IN ('delivered','cancelled')").bind(status,Number(body.suborderId),store.id).run();
    if(!result.meta.changes) return json({ok:false,error:"Pedido não encontrado ou não pode ser alterado."},404);
    await db.prepare("UPDATE orders SET status=? WHERE id=(SELECT order_id FROM suborders WHERE id=?)").bind(status,Number(body.suborderId)).run();
    await audit(db,session.user.id,"merchant_suborder_status","suborder="+body.suborderId+";status="+status);
    return json({ok:true});
  }


  if(url.pathname==="/api/courier/dashboard"&&method==="GET"){
    if(!session||session.user.role!=="courier") return json({ok:false,error:"Acesso exclusivo de entregadores."},403);
    const profile=await db.prepare("SELECT user_id,document,vehicle_type,vehicle_info,status,is_online,approved_at,created_at FROM courier_profiles WHERE user_id=?").bind(session.user.id).first();
    if(!profile) return json({ok:false,error:"Perfil de entregador não localizado."},404);
    if(profile.status!=="approved") return json({ok:true,profile,jobs:[]});
    const result=await db.prepare("SELECT da.id AS assignment_id,da.order_id,da.status AS assignment_status,da.assigned_at,da.accepted_at,da.picked_up_at,da.delivered_at,o.status AS order_status,o.total_cents,o.delivery_fee_cents,o.address,o.notes,o.created_at,COALESCE(oc.customer_name,u.name) AS customer_name,COALESCE(oc.customer_phone,u.phone) AS customer_phone,GROUP_CONCAT(DISTINCT s.name, ' / ') AS store_names FROM delivery_assignments da JOIN orders o ON o.id=da.order_id JOIN users u ON u.id=o.customer_id LEFT JOIN order_contacts oc ON oc.order_id=o.id LEFT JOIN suborders so ON so.order_id=o.id LEFT JOIN stores s ON s.id=so.store_id WHERE da.courier_id=? GROUP BY da.id ORDER BY da.id DESC LIMIT 100").bind(session.user.id).all();
    return json({ok:true,profile,jobs:result.results||[]});
  }
  if(url.pathname==="/api/courier/availability"&&method==="POST"){
    if(!session||session.user.role!=="courier") return json({ok:false,error:"Acesso exclusivo de entregadores."},403);
    const profile=await db.prepare("SELECT status FROM courier_profiles WHERE user_id=?").bind(session.user.id).first();
    if(!profile||profile.status!=="approved") return json({ok:false,error:"Seu cadastro ainda não foi aprovado."},403);
    const body=await parseBody(request),online=body.isOnline?1:0;
    await db.prepare("UPDATE courier_profiles SET is_online=? WHERE user_id=? AND status='approved'").bind(online,session.user.id).run();
    await audit(db,session.user.id,"courier_availability","online="+online);
    return json({ok:true,isOnline:!!online});
  }
  if(url.pathname==="/api/courier/assignments/status"&&method==="POST"){
    if(!session||session.user.role!=="courier") return json({ok:false,error:"Acesso exclusivo de entregadores."},403);
    const profile=await db.prepare("SELECT status FROM courier_profiles WHERE user_id=?").bind(session.user.id).first();
    if(!profile||profile.status!=="approved") return json({ok:false,error:"Seu cadastro não está aprovado."},403);
    const body=await parseBody(request),id=Number(body.assignmentId),status=String(body.status||"");
    const transitions={accepted:["assigned","accepted_at","collecting"],picked_up:["accepted","picked_up_at","out_for_delivery"],delivered:["picked_up","delivered_at","delivered"]};
    if(!Number.isSafeInteger(id)||!transitions[status]) return json({ok:false,error:"Etapa de entrega inválida."},400);
    const [required,dateColumn,orderStatus]=transitions[status];
    const result=await db.prepare("UPDATE delivery_assignments SET status=?, "+dateColumn+"=CURRENT_TIMESTAMP WHERE id=? AND courier_id=? AND status=?")
      .bind(status,id,session.user.id,required).run();
    if(!result.meta.changes) return json({ok:false,error:"Esta etapa não pode ser aplicada. Confira o status da entrega."},409);
    const job=await db.prepare("SELECT order_id FROM delivery_assignments WHERE id=? AND courier_id=?").bind(id,session.user.id).first();
    if(job) await db.prepare("UPDATE orders SET status=? WHERE id=?").bind(orderStatus,job.order_id).run();
    await audit(db,session.user.id,"courier_job_status","assignment="+id+";status="+status);
    return json({ok:true,status});
  }

  if(url.pathname==="/api/admin/dashboard"&&method==="GET"){
    if(!session||!canAdmin(session.user,"dashboard")) return json({ok:false,error:"Acesso administrativo não autorizado."},403);
    const r=await db.batch([
      db.prepare("SELECT COUNT(*) AS total FROM stores WHERE status='approved'"),
      db.prepare("SELECT COUNT(*) AS total FROM stores WHERE status='pending'"),
      db.prepare("SELECT COUNT(*) AS total FROM users WHERE role='customer'"),
      db.prepare("SELECT COUNT(*) AS total FROM orders"),
      db.prepare("SELECT COUNT(*) AS total FROM courier_profiles"),
      db.prepare("SELECT COUNT(*) AS total FROM courier_profiles WHERE is_online=1"),
      db.prepare("SELECT COUNT(*) AS total FROM support_tickets WHERE status IN ('open','in_progress')"),
      db.prepare("SELECT COALESCE(SUM(total_cents),0) AS total FROM orders WHERE status!='cancelled'")
    ]);
    return json({ok:true,metrics:{"Lojas aprovadas":r[0].results[0].total,"Lojas aguardando aprovação":r[1].results[0].total,"Clientes cadastrados":r[2].results[0].total,"Pedidos registrados":r[3].results[0].total,"Entregadores cadastrados":r[4].results[0].total,"Entregadores online":r[5].results[0].total,"Atendimentos abertos":r[6].results[0].total},grossCents:r[7].results[0].total});
  }
  if(url.pathname==="/api/admin/stores"&&method==="GET"){
    if(!session||!canAdmin(session.user,"stores")) return json({ok:false,error:"Sem permissão para gerenciar estabelecimentos."},403);
    const result=await db.prepare("SELECT s.id,s.name,s.category,s.status,s.trial_started_at,s.trial_ends_at,u.name AS owner_name,u.email FROM stores s JOIN users u ON u.id=s.owner_id ORDER BY CASE s.status WHEN 'pending' THEN 0 ELSE 1 END,s.id DESC LIMIT 300").all();
    return json({ok:true,stores:result.results||[]});
  }
  if(url.pathname==="/api/admin/stores/status"&&method==="POST"){
    if(!session||!canAdmin(session.user,"stores")) return json({ok:false,error:"Sem permissão para gerenciar estabelecimentos."},403);
    const body=await parseBody(request),status=String(body.status||""),id=Number(body.storeId);
    if(!Number.isSafeInteger(id)||id<1||!["approved","suspended","rejected"].includes(status)) return json({ok:false,error:"Status ou estabelecimento inválido."},400);
    if(status==="approved") await db.prepare("UPDATE stores SET status='approved',is_open=1,trial_started_at=COALESCE(trial_started_at,CURRENT_TIMESTAMP),trial_ends_at=COALESCE(trial_ends_at,datetime('now','+30 days')) WHERE id=?").bind(id).run();
    else await db.prepare("UPDATE stores SET status=?,is_open=0 WHERE id=?").bind(status,id).run();
    await audit(db,session.user.id,"admin_store_status","store="+id+";status="+status);
    return json({ok:true});
  }
  if(url.pathname==="/api/admin/customers"&&method==="GET"){
    if(!session||!canAdmin(session.user,"customers")) return json({ok:false,error:"Sem permissão para gerenciar clientes."},403);
    const result=await db.prepare("SELECT id,name,email,phone,status,created_at FROM users WHERE role='customer' ORDER BY id DESC LIMIT 300").all();
    return json({ok:true,customers:result.results||[]});
  }
  if(url.pathname==="/api/admin/users/status"&&method==="POST"){
    if(!session||!canAdmin(session.user,"customers")) return json({ok:false,error:"Sem permissão para gerenciar clientes."},403);
    const body=await parseBody(request),status=String(body.status||""),id=Number(body.userId);
    if(!Number.isSafeInteger(id)||id<1||!["active","blocked"].includes(status)) return json({ok:false,error:"Status de usuário inválido."},400);
    await db.prepare("UPDATE users SET status=? WHERE id=? AND role='customer'").bind(status,id).run();
    return json({ok:true});
  }
  if(url.pathname==="/api/admin/orders"&&method==="GET"){
    if(!session||!canAdmin(session.user,"orders")) return json({ok:false,error:"Sem permissão para consultar pedidos."},403);
    const result=await db.prepare("SELECT o.id,o.total_cents,o.status,o.created_at,o.payment_method,oc.customer_name,oc.customer_phone,u.email AS customer_email,GROUP_CONCAT(s.name,', ') AS stores FROM orders o LEFT JOIN order_contacts oc ON oc.order_id=o.id LEFT JOIN users u ON u.id=o.customer_id LEFT JOIN suborders so ON so.order_id=o.id LEFT JOIN stores s ON s.id=so.store_id GROUP BY o.id ORDER BY o.id DESC LIMIT 300").all();
    return json({ok:true,orders:result.results||[]});
  }
  if(url.pathname==="/api/admin/orders/status"&&method==="POST"){
    if(!session||!canAdmin(session.user,"orders")) return json({ok:false,error:"Sem permissão para atualizar pedidos."},403);
    const body=await parseBody(request),id=Number(body.orderId),status=String(body.status||"");
    if(!Number.isSafeInteger(id)||id<1||!["received","confirmed","preparing","ready","collecting","out_for_delivery","delivered","cancelled"].includes(status)) return json({ok:false,error:"Status de pedido inválido."},400);
    const result=await db.prepare("UPDATE orders SET status=? WHERE id=?").bind(status,id).run();
    if(!result.meta.changes) return json({ok:false,error:"Pedido não encontrado."},404);
    await audit(db,session.user.id,"admin_order_status","order="+id+";status="+status);
    return json({ok:true});
  }
  if(url.pathname==="/api/admin/couriers"&&method==="GET"){
    if(!session||!canAdmin(session.user,"couriers")) return json({ok:false,error:"Sem permissão para gerenciar entregadores."},403);
    const result=await db.prepare("SELECT u.id AS user_id,u.name,u.email,u.phone,u.status AS user_status,cp.document,cp.vehicle_type,cp.vehicle_info,cp.status,cp.is_online FROM courier_profiles cp JOIN users u ON u.id=cp.user_id ORDER BY cp.id DESC LIMIT 300").all();
    return json({ok:true,couriers:result.results||[]});
  }
  if(url.pathname==="/api/admin/couriers/status"&&method==="POST"){
    if(!session||!canAdmin(session.user,"couriers")) return json({ok:false,error:"Sem permissão para gerenciar entregadores."},403);
    const body=await parseBody(request),id=Number(body.courierId),status=String(body.status||"");
    if(!Number.isSafeInteger(id)||!["approved","suspended","rejected"].includes(status)) return json({ok:false,error:"Status de entregador inválido."},400);
    await db.prepare("UPDATE courier_profiles SET status=?,is_online=0,approved_at=CASE WHEN ?='approved' THEN COALESCE(approved_at,CURRENT_TIMESTAMP) ELSE approved_at END WHERE user_id=?").bind(status,status,id).run();
    if(status==="suspended") await db.prepare("UPDATE users SET status='blocked' WHERE id=? AND role='courier'").bind(id).run();
    else await db.prepare("UPDATE users SET status='active' WHERE id=? AND role='courier'").bind(id).run();
    return json({ok:true});
  }

  if(url.pathname==="/api/admin/courier-dispatch"&&method==="GET"){
    if(!session||!canAdmin(session.user,"couriers")) return json({ok:false,error:"Sem permissão para distribuir entregas."},403);
    const orders=await db.prepare("SELECT o.id,o.address,o.status,o.delivery_fee_cents,o.created_at,COUNT(so.id) AS store_count FROM orders o LEFT JOIN suborders so ON so.order_id=o.id WHERE o.fulfillment='delivery' AND o.status NOT IN ('delivered','cancelled') AND o.id NOT IN (SELECT order_id FROM delivery_assignments WHERE status!='delivered') GROUP BY o.id ORDER BY o.id DESC LIMIT 100").all();
    const couriers=await db.prepare("SELECT u.id,u.name,u.phone,cp.vehicle_type,cp.vehicle_info,cp.is_online FROM users u JOIN courier_profiles cp ON cp.user_id=u.id WHERE cp.status='approved' AND cp.is_online=1 AND u.status='active' ORDER BY u.name").all();
    const active=await db.prepare("SELECT da.id,da.order_id,da.status,u.name AS courier_name,o.address FROM delivery_assignments da JOIN users u ON u.id=da.courier_id JOIN orders o ON o.id=da.order_id WHERE da.status!='delivered' ORDER BY da.id DESC LIMIT 100").all();
    return json({ok:true,orders:orders.results||[],couriers:couriers.results||[],active:active.results||[]});
  }
  if(url.pathname==="/api/admin/courier-dispatch"&&method==="POST"){
    if(!session||!canAdmin(session.user,"couriers")) return json({ok:false,error:"Sem permissão para distribuir entregas."},403);
    const body=await parseBody(request),orderId=Number(body.orderId),courierId=Number(body.courierId);
    if(!Number.isSafeInteger(orderId)||!Number.isSafeInteger(courierId)) return json({ok:false,error:"Selecione um pedido e um entregador válidos."},400);
    const order=await db.prepare("SELECT id,status,fulfillment FROM orders WHERE id=?").bind(orderId).first();
    if(!order||order.fulfillment!=="delivery"||["delivered","cancelled"].includes(order.status)) return json({ok:false,error:"Pedido não encontrado ou sem entrega pendente."},404);
    const courier=await db.prepare("SELECT cp.user_id FROM courier_profiles cp JOIN users u ON u.id=cp.user_id WHERE cp.user_id=? AND cp.status='approved' AND cp.is_online=1 AND u.status='active'").bind(courierId).first();
    if(!courier) return json({ok:false,error:"O entregador precisa estar aprovado e online."},400);
    const existing=await db.prepare("SELECT id,status FROM delivery_assignments WHERE order_id=?").bind(orderId).first();
    if(existing&&existing.status!=="delivered") return json({ok:false,error:"Este pedido já possui uma entrega atribuída."},409);
    await db.prepare("INSERT INTO delivery_assignments(order_id,courier_id,status,assigned_at,accepted_at,picked_up_at,delivered_at) VALUES(?,?,'assigned',CURRENT_TIMESTAMP,NULL,NULL,NULL) ON CONFLICT(order_id) DO UPDATE SET courier_id=excluded.courier_id,status='assigned',assigned_at=CURRENT_TIMESTAMP,accepted_at=NULL,picked_up_at=NULL,delivered_at=NULL").bind(orderId,courierId).run();
    await audit(db,session.user.id,"courier_assigned","order="+orderId+";courier="+courierId);
    return json({ok:true,message:"Entrega atribuída ao entregador."},201);
  }

  if(url.pathname==="/api/admin/staff"&&method==="GET"){
    if(!session||session.user.role!=="admin") return json({ok:false,error:"Somente o administrador principal pode gerenciar a equipe."},403);
    const result=await db.prepare("SELECT id,name,email,status,permissions FROM users WHERE role='staff' ORDER BY id DESC").all();
    return json({ok:true,staff:result.results||[]});
  }
  if(url.pathname==="/api/admin/staff"&&method==="POST"){
    if(!session||session.user.role!=="admin") return json({ok:false,error:"Somente o administrador principal pode criar administradores auxiliares."},403);
    const body=await parseBody(request),name=cleanText(body.name,100),email=String(body.email||"").trim().toLowerCase(),password=String(body.password||"");
    const allowed=["dashboard","stores","customers","couriers","orders","logs"];
    const permissions=[...new Set((Array.isArray(body.permissions)?body.permissions:[]).filter(p=>allowed.includes(p)))];
    if(!name||!validEmail(email)||password.length<12||!permissions.length) return json({ok:false,error:"Informe nome, e-mail, senha de pelo menos 12 caracteres e uma permissão."},400);
    try{await db.prepare("INSERT INTO users(name,email,password_hash,role,status,permissions) VALUES(?,?,?,'staff','active',?)").bind(name,email,await hashPassword(password),JSON.stringify(permissions)).run();}
    catch{return json({ok:false,error:"Não foi possível criar o acesso. Verifique se o e-mail já existe."},409);}
    await audit(db,session.user.id,"admin_staff_created","email="+email);
    return json({ok:true},201);
  }
  if(url.pathname==="/api/admin/logs"&&method==="GET"){
    if(!session||!canAdmin(session.user,"logs")) return json({ok:false,error:"Sem permissão para consultar atividades."},403);
    const result=await db.prepare("SELECT a.created_at,a.action,a.details,u.name AS user_name FROM audit_log a LEFT JOIN users u ON u.id=a.user_id ORDER BY a.id DESC LIMIT 300").all();
    return json({ok:true,logs:result.results||[]});
  }
  return json({ok:false,error:"Rota de API não encontrada."},404);
}

async function seedDemoCatalog(db){
  await ensureAuthSchema(db);
  await db.prepare("INSERT OR IGNORE INTO users (id,name,email,phone,password_hash,role,status,permissions) VALUES (9999,'Cliente de demonstração UDT FOOD','demo.cliente@udtfood.invalid','','DEMO_ONLY_NO_LOGIN','customer','active','[\\\"demo\\\"]')").run();
  const done=await db.prepare("SELECT setting_value FROM settings WHERE setting_key='demo_seed_v1'").first();
  if(done&&done.setting_value==="complete") return {seeded:false,already_seeded:true};
  const batch=[];
  for(const [id,name,email] of DEMO_USERS) batch.push(db.prepare("INSERT OR IGNORE INTO users (id,name,email,phone,password_hash,role,status,permissions) VALUES (?,?,?,'','DEMO_ONLY_NO_LOGIN','merchant','active','[\\\"demo\\\"]')").bind(id,name,email));
  for(const [id,owner,name,category,address,description,minutes,minCents] of DEMO_STORES) batch.push(db.prepare("INSERT OR IGNORE INTO stores (id,owner_id,name,category,phone,address,description,status,is_open,delivery_minutes,minimum_order_cents,accepting_orders) VALUES (?,?,?,?,'',?,?,'approved',1,?,?,1)").bind(id,owner,name,category,address,description,minutes,minCents));
  for(const [id,store,name,description,price,category,sku] of DEMO_PRODUCTS) batch.push(db.prepare("INSERT OR IGNORE INTO products (id,store_id,name,description,price_cents,category,available,notes_allowed,sku) VALUES (?,?,?,?,?,?,1,1,?)").bind(id,store,name,description,price,category,sku));
  batch.push(db.prepare("INSERT INTO settings (setting_key,setting_value) VALUES ('demo_seed_v1','complete') ON CONFLICT(setting_key) DO UPDATE SET setting_value='complete'"));
  await db.batch(batch);
  return {seeded:true,already_seeded:false};
}

export default {
  async fetch(request,env){
    const url=new URL(request.url),path=url.pathname;
    if(path==="/entrar") return env.ASSETS.fetch(new Request(new URL("/entrar.html",url),request));
    if(path==="/painel-loja") return env.ASSETS.fetch(new Request(new URL("/painel-loja.html",url),request));
    if(path==="/administracao") return env.ASSETS.fetch(new Request(new URL("/administracao.html",url),request));
    if(path==="/minha-conta") return env.ASSETS.fetch(new Request(new URL("/minha-conta.html",url),request));
    if(path==="/painel-entregador") return env.ASSETS.fetch(new Request(new URL("/painel-entregador.html",url),request));
    if(path==="/demo-setup"&&request.method==="GET") return htmlResponse("<!doctype html><html lang='pt-BR'><meta charset='utf-8'><title>UDT FOOD Demo</title><body style='font:16px system-ui;padding:40px'><h1>Preparar catálogo UDT FOOD</h1><button id='seed'>Cadastrar lojas e produtos de teste</button><pre id='out'></pre><script>document.getElementById('seed').onclick=async()=>{const b=document.getElementById('seed'),o=document.getElementById('out');b.disabled=true;try{const r=await fetch('/api/demo/seed',{method:'POST'});const d=await r.json();o.textContent=JSON.stringify(d,null,2);b.textContent='Concluído';}catch(e){o.textContent=e.message;b.disabled=false;}}</script></body></html>");
    if(path.startsWith("/api/")&&!env.DB) return json({ok:false,error:"Banco de dados ainda não configurado."},503);
    if(path.startsWith("/api/")){
      try{
        await ensureAuthSchema(env.DB);
        if(path==="/api/health"&&request.method==="GET") return json({ok:true,application:"UDT FOOD",environment:"test"});
        if(path==="/api/db/health"&&request.method==="GET"){
          const result=await env.DB.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all();
          const existing=new Set((result.results||[]).map(r=>r.name));
          const missing=REQUIRED_TABLES.filter(name=>!existing.has(name));
          return json({ok:true,database:"connected",schema_ready:missing.length===0,table_count:existing.size,missing_table_count:missing.length});
        }
        if(path==="/api/stores"&&request.method==="GET"){
          const category=(url.searchParams.get("category")||"").trim().toLowerCase();
          let query="SELECT id,name,category,description,cover_url,delivery_minutes,minimum_order_cents,accepting_orders,is_open FROM stores WHERE status='approved' AND accepting_orders=1";
          const params=[];
          if(category&&category!=="all"){query+=" AND category=?";params.push(category);}
          query+=" ORDER BY name LIMIT 100";
          const result=await env.DB.prepare(query).bind(...params).all();
          return json({ok:true,stores:result.results||[]});
        }
        const productMatch=path.match(/^\/api\/stores\/(\d+)\/products$/);
        if(productMatch&&request.method==="GET"){
          const storeId=Number(productMatch[1]);
          const store=await env.DB.prepare("SELECT id FROM stores WHERE id=? AND status='approved' AND accepting_orders=1").bind(storeId).first();
          if(!store) return json({ok:false,error:"Estabelecimento não encontrado."},404);
          const result=await env.DB.prepare("SELECT id,store_id,name,description,price_cents,promo_cents,category,photo_url,available FROM products WHERE store_id=? AND available=1 ORDER BY category,name LIMIT 200").bind(storeId).all();
          return json({ok:true,products:result.results||[]});
        }
        if(path==="/api/demo/seed"&&request.method==="POST"){
          if(!canOrigin(request,url)) return json({ok:false,error:"Origem não permitida."},403);
          const result=await seedDemoCatalog(env.DB);
          const counts=await env.DB.batch([
            env.DB.prepare("SELECT COUNT(*) AS total FROM users WHERE id BETWEEN 9001 AND 9006"),
            env.DB.prepare("SELECT COUNT(*) AS total FROM stores WHERE id BETWEEN 1001 AND 1006"),
            env.DB.prepare("SELECT COUNT(*) AS total FROM products WHERE id BETWEEN 2001 AND 2018")
          ]);
          return json({ok:true,environment:"test",...result,demo_users:counts[0].results[0].total,demo_stores:counts[1].results[0].total,demo_products:counts[2].results[0].total});
        }
        return await handleApi(request,env,url);
      }catch(error){
        return json({ok:false,error:"Falha interna ao processar a solicitação."},500);
      }
    }
    return env.ASSETS.fetch(request);
  }
};