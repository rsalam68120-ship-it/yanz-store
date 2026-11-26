// YANZ STORE - TOP UP TERLENGKAP - 1 FILE
// by Yanz Official
const express = require('express');
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

const WA = "62882007650475";
const TG = "Yanzofficial1";

const DATA = {
  game: [
    {id:'ml1', name:'Mobile Legends', code:'MLBB', icon:'⚔️', cat:'GAME', color:'#ff0055', items:[
      {id:'ml-86', label:'86 Diamond', price:22000, old:28000},
      {id:'ml-172', label:'172 Diamond', price:43000, old:52000},
      {id:'ml-257', label:'257 Diamond', price:64000, old:78000},
      {id:'ml-344', label:'344 Diamond', price:85000, old:102000},
      {id:'ml-514', label:'514 Diamond', price:127000, old:150000},
      {id:'ml-706', label:'706 Diamond', price:172000, old:200000},
      {id:'ml-878', label:'878 Diamond', price:215000, old:250000},
      {id:'ml-1446', label:'1446 Diamond', price:345000, old:400000},
      {id:'ml-wdp', label:'Weekly Diamond Pass', price:29000, old:35000},
      {id:'ml-twilight', label:'Twilight Pass', price:145000, old:170000},
    ]},
    {id:'ff1', name:'Free Fire', code:'FF', icon:'🔥', cat:'GAME', color:'#ff6600', items:[
      {id:'ff-70', label:'70 Diamond', price:10000, old:13000},
      {id:'ff-140', label:'140 Diamond', price:20000, old:25000},
      {id:'ff-355', label:'355 Diamond', price:50000, old:62000},
      {id:'ff-720', label:'720 Diamond', price:100000, old:120000},
      {id:'ff-1450', label:'1450 Diamond', price:195000, old:230000},
      {id:'ff-mem', label:'Membership Mingguan', price:30000, old:38000},
      {id:'ff-booyah', label:'Booyah Pass', price:45000, old:55000},
    ]},
    {id:'hok1', name:'Honor of Kings', code:'HOK', icon:'👑', cat:'GAME', color:'#ffd700', items:[
      {id:'hok-60', label:'60 Token', price:15000, old:18000},
      {id:'hok-120', label:'120 Token', price:30000, old:36000},
      {id:'hok-240', label:'240 Token', price:60000, old:70000},
      {id:'hok-400', label:'400 Token', price:100000, old:115000},
      {id:'hok-800', label:'800 Token', price:195000, old:230000},
    ]},
    {id:'gi1', name:'Genshin Impact', code:'GSH IPCK', icon:'🌸', cat:'GAME', color:'#00c3ff', items:[
      {id:'gi-60', label:'60 Genesis Crystal', price:16000, old:19000},
      {id:'gi-300', label:'300 + 30 Crystal', price:79000, old:95000},
      {id:'gi-980', label:'980 + 110 Crystal', price:249000, old:290000},
      {id:'gi-1980', label:'1980 + 260 Crystal', price:499000, old:580000},
      {id:'gi-blessing', label:'Blessing of Welkin Moon', price:79000, old:90000},
    ]},
    {id:'pubg1', name:'PUBG Mobile', code:'PUBG', icon:'🎯', cat:'GAME', color:'#ffcc00', items:[
      {id:'pubg-60', label:'60 UC', price:15000, old:18000},
      {id:'pubg-325', label:'325 UC', price:79000, old:95000},
      {id:'pubg-660', label:'660 UC', price:158000, old:185000},
      {id:'pubg-1800', label:'1800 UC', price:399000, old:460000},
      {id:'pubg-royale', label:'Royale Pass', price:145000, old:165000},
    ]},
    {id:'valo1', name:'Valorant', code:'VALO', icon:'🎮', cat:'GAME', color:'#ff4655', items:[
      {id:'valo-300', label:'300 VP', price:38000, old:45000},
      {id:'valo-625', label:'625 VP', price:75000, old:88000},
      {id:'valo-1125', label:'1125 VP', price:135000, old:155000},
      {id:'valo-1650', label:'1650 VP', price:195000, old:225000},
    ]},
    {id:'roblox1', name:'Roblox', code:'RBX', icon:'🧱', cat:'GAME', color:'#ffffff', items:[
      {id:'rbx-80', label:'80 Robux', price:15000, old:18000},
      {id:'rbx-400', label:'400 Robux', price:70000, old:82000},
      {id:'rbx-800', label:'800 Robux', price:135000, old:155000},
    ]},
    {id:'coc1', name:'Clash of Clans', code:'COC', icon:'⚡', cat:'GAME', color:'#ff9900', items:[
      {id:'coc-gold', label:'Gold Pass', price:115000, old:135000},
      {id:'coc-500', label:'500 Gold', price:75000, old:88000},
    ]},
  ],
  ewallet: [
    {id:'dana', name:'DANA', code:'DANA', icon:'💙', cat:'E-WALLET', color:'#00a8ff', items:[
      {id:'dana-10', label:'Saldo DANA 10rb', price:11200, old:13000},
      {id:'dana-20', label:'Saldo DANA 20rb', price:21200, old:24000},
      {id:'dana-50', label:'Saldo DANA 50rb', price:51200, old:55000},
      {id:'dana-100', label:'Saldo DANA 100rb', price:101200, old:108000},
      {id:'dana-200', label:'Saldo DANA 200rb', price:201200, old:210000},
      {id:'dana-500', label:'Saldo DANA 500rb', price:501200, old:515000},
    ]},
    {id:'ovo', name:'OVO', code:'OVO', icon:'💜', cat:'E-WALLET', color:'#9b59ff', items:[
      {id:'ovo-10', label:'Saldo OVO 10rb', price:11200, old:13000},
      {id:'ovo-25', label:'Saldo OVO 25rb', price:26200, old:29000},
      {id:'ovo-50', label:'Saldo OVO 50rb', price:51200, old:55000},
      {id:'ovo-100', label:'Saldo OVO 100rb', price:101200, old:108000},
    ]},
    {id:'gopay', name:'GoPay', code:'GOPAY', icon:'💚', cat:'E-WALLET', color:'#00c853', items:[
      {id:'gopay-10', label:'GoPay 10rb', price:11200, old:13000},
      {id:'gopay-20', label:'GoPay 20rb', price:21200, old:24000},
      {id:'gopay-50', label:'GoPay 50rb', price:51200, old:55000},
      {id:'gopay-100', label:'GoPay 100rb', price:101200, old:108000},
    ]},
    {id:'shopee', name:'ShopeePay', code:'SHOPEE', icon:'🧡', cat:'E-WALLET', color:'#ff6600', items:[
      {id:'sp-10', label:'ShopeePay 10rb', price:11200, old:13000},
      {id:'sp-50', label:'ShopeePay 50rb', price:51200, old:55000},
      {id:'sp-100', label:'ShopeePay 100rb', price:101200, old:108000},
    ]},
    {id:'linkaja', name:'LinkAja', code:'LINKAJA', icon:'❤️', cat:'E-WALLET', color:'#ff0000', items:[
      {id:'link-20', label:'LinkAja 20rb', price:21200, old:24000},
      {id:'link-50', label:'LinkAja 50rb', price:51200, old:55000},
    ]},
  ],
  pulsa: [
    {id:'pulsa-telkomsel', name:'Pulsa Telkomsel', code:'TSEL', icon:'📱', cat:'PULSA', color:'#ff0000', items:[
      {id:'tsel-5', label:'Pulsa 5rb', price:6000, old:7000},
      {id:'tsel-10', label:'Pulsa 10rb', price:11000, old:12500},
      {id:'tsel-20', label:'Pulsa 20rb', price:21000, old:23000},
      {id:'tsel-50', label:'Pulsa 50rb', price:51000, old:54000},
      {id:'tsel-100', label:'Pulsa 100rb', price:101000, old:106000},
    ]},
    {id:'pulsa-xl', name:'Pulsa XL / AXIS', code:'XL', icon:'📲', cat:'PULSA', color:'#0000ff', items:[
      {id:'xl-10', label:'Pulsa 10rb', price:11000, old:12500},
      {id:'xl-25', label:'Pulsa 25rb', price:26000, old:28000},
      {id:'xl-50', label:'Pulsa 50rb', price:51000, old:54000},
    ]},
    {id:'pulsa-tri', name:'Pulsa Tri', code:'TRI', icon:'📞', cat:'PULSA', color:'#000000', items:[
      {id:'tri-10', label:'Pulsa 10rb', price:11000, old:12500},
      {id:'tri-20', label:'Pulsa 20rb', price:21000, old:23000},
    ]},
    {id:'pulsa-indosat', name:'Pulsa Indosat', code:'ISAT', icon:'📡', cat:'PULSA', color:'#ffcc00', items:[
      {id:'isat-10', label:'Pulsa 10rb', price:11000, old:12500},
      {id:'isat-25', label:'Pulsa 25rb', price:26000, old:28000},
      {id:'isat-50', label:'Pulsa 50rb', price:51000, old:54000},
    ]},
    {id:'kuota', name:'Kuota Internet', code:'KUOTA', icon:'🌐', cat:'PULSA', color:'#00e5ff', items:[
      {id:'kuota-5gb', label:'Kuota 5GB 7 Hari', price:25000, old:30000},
      {id:'kuota-10gb', label:'Kuota 10GB 30 Hari', price:45000, old:55000},
      {id:'kuota-20gb', label:'Kuota 20GB 30 Hari', price:75000, old:90000},
    ]},
    {id:'pln', name:'Token PLN', code:'PLN', icon:'💡', cat:'PULSA', color:'#ffe600', items:[
      {id:'pln-20', label:'Token PLN 20rb', price:21000, old:23000},
      {id:'pln-50', label:'Token PLN 50rb', price:51000, old:54000},
      {id:'pln-100', label:'Token PLN 100rb', price:101000, old:106000},
    ]},
  ],
  bank: [
    {id:'bri', name:'Bank BRI', code:'BRI', icon:'🏦', cat:'TF BANK', color:'#0056ff', items:[
      {id:'bri-10', label:'TF BRI 10rb', price:11000, old:13000},
      {id:'bri-50', label:'TF BRI 50rb', price:51000, old:54000},
      {id:'bri-100', label:'TF BRI 100rb', price:101000, old:106000},
      {id:'bri-500', label:'TF BRI 500rb', price:501000, old:508000},
    ]},
    {id:'jago', name:'Bank Jago', code:'JAGO', icon:'🟡', cat:'TF BANK', color:'#ffd700', items:[
      {id:'jago-10', label:'TF Jago 10rb', price:11000, old:13000},
      {id:'jago-50', label:'TF Jago 50rb', price:51000, old:54000},
      {id:'jago-100', label:'TF Jago 100rb', price:101000, old:106000},
    ]},
    {id:'mandiri', name:'Bank Mandiri', code:'MANDIRI', icon:'🔵', cat:'TF BANK', color:'#0000ff', items:[
      {id:'mandiri-10', label:'TF Mandiri 10rb', price:11000, old:13000},
      {id:'mandiri-50', label:'TF Mandiri 50rb', price:51000, old:54000},
      {id:'mandiri-100', label:'TF Mandiri 100rb', price:101000, old:106000},
    ]},
    {id:'bca', name:'Bank BCA', code:'BCA', icon:'🔷', cat:'TF BANK', color:'#00aaff', items:[
      {id:'bca-10', label:'TF BCA 10rb', price:11000, old:13000},
      {id:'bca-50', label:'TF BCA 50rb', price:51000, old:54000},
      {id:'bca-100', label:'TF BCA 100rb', price:101000, old:106000},
      {id:'bca-500', label:'TF BCA 500rb', price:501000, old:508000},
    ]},
    {id:'bni', name:'Bank BNI', code:'BNI', icon:'🟠', cat:'TF BANK', color:'#ff6600', items:[
      {id:'bni-50', label:'TF BNI 50rb', price:51000, old:54000},
      {id:'bni-100', label:'TF BNI 100rb', price:101000, old:106000},
    ]},
    {id:'sea', name:'SeaBank', code:'SEABANK', icon:'🌊', cat:'TF BANK', color:'#00c3ff', items:[
      {id:'sea-50', label:'TF SeaBank 50rb', price:51000, old:54000},
      {id:'sea-100', label:'TF SeaBank 100rb', price:101000, old:106000},
    ]},
  ]
};

let orders = [];
app.get('/api/data', (req,res)=> res.json({DATA, WA, TG}));
app.post('/api/order', (req,res)=>{ const o={id:'YZ'+Date.now().toString().slice(-6), ...req.body, status:'Menunggu Pembayaran', date:new Date().toLocaleString('id-ID')}; orders.push(o); res.json({success:true, order:o}); });
app.get('/api/orders', (req,res)=> res.json(orders));

app.get('/', (req,res)=> res.send(`<!DOCTYPE html>
<html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>YANZ STORE - Top Up Game, E-Wallet, Pulsa, TF Bank Termurah</title>
<meta name="description" content="Top Up MLBB, FF, HOK, Genshin, PUBG, DANA, OVO, GoPay, Pulsa, TF Bank BRI BCA Mandiri Jago Termurah & Tercepat - Yanz Store">
<style>
*{margin:0;padding:0;box-sizing:border-box;font-family:'Segoe UI',Arial,sans-serif}
body{background:#07070f;color:#fff;overflow-x:hidden}
a{color:inherit;text-decoration:none}
header{position:sticky;top:0;z-index:100;background:rgba(7,7,15,.95);backdrop-filter:blur(10px);border-bottom:1px solid #222;padding:10px 16px;display:flex;align-items:center;gap:12px}
.logo-box{display:flex;align-items:center;gap:10px}
.logo{width:48px;height:48px;background:linear-gradient(135deg,#ff0000,#ff6600,#ffe600);border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;color:#000;box-shadow:0 0 20px rgba(255,0,0,.6);border:2px solid #fff}
.logo-text b{font-size:19px;letter-spacing:.5px}.logo-text span{font-size:11px;color:#00ff88}
.search{flex:1}.search input{width:100%;padding:11px 16px;border-radius:25px;border:1px solid #333;background:#15151f;color:#fff;outline:none}
.search input:focus{border-color:#ff0000}
.badge-live{background:#00c853;padding:6px 10px;border-radius:20px;font-size:11px;font-weight:800;white-space:nowrap}
.hero{padding:28px 16px 18px;background:radial-gradient(circle at 20% 0%,#ff000033,transparent),linear-gradient(180deg,#1a0000,#07070f);text-align:center}
.hero h1{font-size:34px;line-height:1.1}.hero h1 span{background:linear-gradient(90deg,#ffe600,#ff4400);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero p{color:#bbb;margin:10px 0}
.hero-btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px}
.hero-btns button{padding:12px 20px;border-radius:25px;border:none;font-weight:800;cursor:pointer}
.btn-red{background:#ff0000;color:#fff}.btn-green{background:#25D366;color:#fff}.btn-blue{background:#0088cc;color:#fff}
.promo{display:flex;gap:10px;overflow-x:auto;padding:14px 16px}
.promo div{min-width:220px;background:linear-gradient(135deg,#1a1a2e,#ff000022);border:1px solid #333;padding:14px;border-radius:14px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:0 16px}
.stats div{background:#11111c;border:1px solid #222;padding:12px;border-radius:12px;text-align:center}.stats b{font-size:18px;color:#ffe600}
.tabs{position:sticky;top:68px;background:#07070f;z-index:90;display:flex;gap:8px;overflow-x:auto;padding:12px 16px}
.tabs button{padding:9px 16px;border-radius:20px;border:1px solid #333;background:#15151f;color:#fff;white-space:nowrap;cursor:pointer}
.tabs button.active{background:#ff0000;border-color:#ff0000;font-weight:800}
.section{padding:6px 16px 10px}.section h2{font-size:18px;margin:8px 0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}
.card{background:#12121e;border:1px solid #222;border-radius:16px;overflow:hidden;cursor:pointer;transition:.2}.card:hover{transform:translateY(-3px);border-color:#ff0000}
.card-top{padding:16px;text-align:center;font-size:42px;background:#1a1a2a}
.card-info{padding:12px}.card-info b{font-size:14px}.card-info p{font-size:11px;color:#aaa;margin:4px 0}
.price{color:#00ff88;font-weight:900}.old{color:#777;text-decoration:line-through;font-size:11px}
.btn-beli{width:100%;padding:9px;border:none;border-radius:10px;background:#ff0000;color:#fff;font-weight:800;cursor:pointer;margin-top:8px}
.detail{position:fixed;inset:0;background:rgba(0,0,0,.9);display:none;z-index:200;align-items:flex-end;justify-content:center}
.detail.open{display:flex}.detail-box{background:#14141f;width:100%;max-width:500px;max-height:90vh;overflow-y:auto;border-radius:20px 20px 0 0;padding:20px}
.item-row{display:flex;justify-content:space-between;align-items:center;background:#1c1c2a;padding:12px;border-radius:12px;margin:8px 0;border:1px solid #222;cursor:pointer}
.item-row.active{border-color:#00ff88;background:#003322}
input,select{width:100%;padding:12px;border-radius:12px;border:1px solid #333;background:#0f0f18;color:#fff;margin:6px 0}
.pay-btn{width:100%;padding:14px;border:none;border-radius:14px;font-weight:900;cursor:pointer;margin-top:6px}.pay-wa{background:#25D366;color:#fff}.pay-tg{background:#0088cc;color:#fff}
.testi{padding:16px}.testi div{background:#12121e;border:1px solid #222;padding:14px;border-radius:12px;margin:8px 0}
footer{background:#000;padding:30px 16px;text-align:center;border-top:1px solid #222}
footer h2{font-size:26px}.contact{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 0}
.contact a{padding:12px 18px;border-radius:25px;font-weight:800}
#toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#00c853;color:#fff;padding:12px 20px;border-radius:25px;display:none;z-index:500;font-weight:800;white-space:nowrap}
@media(max-width:600px){.hero h1{font-size:27px}.stats{grid-template-columns:repeat(2,1fr)}}
</style></head><body>
<header><div class="logo-box"><div class="logo">YZ</div><div class="logo-text"><b>YANZ STORE</b><br><span>● ONLINE • Top Up Tercepat</span></div></div><div class="search"><input id="q" placeholder="Cari ML, FF, DANA, BRI..." oninput="render()"></div><div class="badge-live">● LIVE</div></header>

<div class="hero"><p>⭐ 4.9 • 25.000+ Transaksi Sukses • Proses 1 Menit</p><h1>TOP UP <span>GAME & E-WALLET</span><br>PALING MURAH! 🔥</h1><p>MLBB • FF • HOK • Genshin • PUBG • DANA • OVO • GoPay • Pulsa • TF Bank BRI BCA Mandiri Jago</p><div class="hero-btns"><button class="btn-red" onclick="scrollToId('game')">🎮 TOP UP GAME</button><button class="btn-green" onclick="openWA('Halo Yanz Store!')">💬 WA ADMIN</button><button class="btn-blue" onclick="openTG()">✈️ TELEGRAM</button></div></div>

<div class="promo"><div>🎁 <b>GRATIS ADMIN</b><br>Order pertama hari ini</div><div>⚡ <b>PROSES 1 MENIT</b><br>Otomatis 24 Jam Nonstop</div><div>💎 <b>HARGA RESELLER</b><br>Join reseller untung 20%</div><div>✅ <b>GARANSI 100%</b><br>Gagal? Uang kembali!</div></div>

<div class="stats"><div>👥<br><b id="stUser">12.847</b><br>Member</div><div>📦<br><b id="stTrx">25.412</b><br>Transaksi</div><div>⭐<br><b>4.9/5</b><br>Rating</div><div>⚡<br><b>1 Menit</b><br>Proses</div></div>

<div class="tabs" id="tabs">
<button class="active" onclick="setCat('all',this)">🔥 Semua</button>
<button onclick="setCat('game',this)">🎮 Game</button>
<button onclick="setCat('ewallet',this)">💳 E-Wallet</button>
<button onclick="setCat('pulsa',this)">📱 Pulsa & Kuota</button>
<button onclick="setCat('bank',this)">🏦 TF Bank</button>
</div>

<div class="section" id="game"><h2>🎮 TOP UP GAME</h2><div class="grid" id="grid-game"></div></div>
<div class="section" id="ewallet"><h2>💳 E-WALLET</h2><div class="grid" id="grid-ewallet"></div></div>
<div class="section" id="pulsa"><h2>📱 PULSA, KUOTA & PLN</h2><div class="grid" id="grid-pulsa"></div></div>
<div class="section" id="bank"><h2>🏦 TRANSFER BANK</h2><div class="grid" id="grid-bank"></div></div>

<div class="testi"><h2>⭐ TESTIMONI - 25RB+ ORANG UDAH PERCAYA</h2>
<div>⭐⭐⭐⭐⭐ <b>Rizky - Jakarta</b><br>"Top up ML 1 menit langsung masuk! Yanz Store emang the best!"</div>
<div>⭐⭐⭐⭐⭐ <b>Sari - Surabaya</b><br>"TF DANA ke BRI cepet banget, adminnya ramah!"</div>
<div>⭐⭐⭐⭐⭐ <b>Andi - Bandung</b><br>"Udah langganan 1 tahun, gak pernah gagal!"</div></div>

<div class="section"><h2>❓ CARA ORDER</h2><div style="background:#12121e;padding:16px;border-radius:14px;line-height:1.9">1️⃣ Pilih Game / E-Wallet / Bank<br>2️⃣ Pilih Nominal<br>3️⃣ Masukkan ID / No HP / No Rekening<br>4️⃣ Pilih Bayar via WA / Telegram<br>5️⃣ Kirim bukti TF, langsung diproses 1 menit!</div></div>

<footer><div class="logo" style="margin:0 auto">YZ</div><h2>YANZ STORE</h2><p>YZ STORE • Yanz Official • Top Up Termurah & Tercepat</p><p style="color:#aaa;margin:8px 0">Hubungi Kami 👇</p><div class="contact"><a href="https://wa.me/${WA}" target="_blank" style="background:#25D366">💬 WA: 0882-0076-50475</a><a href="https://t.me/${TG}" target="_blank" style="background:#0088cc">✈️ TL: @Yanzofficial1</a></div><p style="font-size:12px;color:#777">📍 Kragan, Jawa Tengah • Buka 24 Jam<br>© 2026 Yanz Store. All Rights Reserved.</p></footer>

<div class="detail" id="detail"><div class="detail-box"><div style="display:flex;justify-content:space-between"><h2 id="dTitle"></h2><button onclick="closeDetail()" style="background:#333;color:#fff;border:none;padding:6px 12px;border-radius:10px">X</button></div><p id="dDesc" style="color:#aaa;font-size:13px;margin:6px 0"></p><div id="dItems"></div><label>ID Game / No HP / No Rekening</label><input id="userId" placeholder="Contoh: ML ID 123456 (Server) / 0882xxxx / 1234567890"><label>Metode Pembayaran</label><select id="pay"><option>DANA</option><option>OVO</option><option>GoPay</option><option>ShopeePay</option><option>Transfer BRI</option><option>Transfer BCA</option><option>Transfer Mandiri</option><option>Transfer Jago</option><option>QRIS</option></select><div id="totalBox" style="background:#1c1c2a;padding:12px;border-radius:12px;margin:10px 0">Pilih nominal dulu</div><button class="pay-btn pay-wa" onclick="checkout('WA')">💬 BELI VIA WHATSAPP</button><button class="pay-btn pay-tg" onclick="checkout('TG')">✈️ BELI VIA TELEGRAM</button><button class="pay-btn" style="background:#333" onclick="closeDetail()">Batal</button></div></div>
<div id="toast"></div>
<script>
let DATA={}, WA="", TG="", current=null, selected=null, cat='all';
async function load(){ let r=await fetch('/api/data'); let j=await r.json(); DATA=j.DATA; WA=j.WA; TG=j.TG; render(); }
function setCat(c,el){ cat=c; document.querySelectorAll('.tabs button').forEach(b=>b.classList.remove('active')); el.classList.add('active'); render(); }
function scrollToId(id){ document.getElementById(id).scrollIntoView({behavior:'smooth'}); }
function render(){ let q=(document.getElementById('q').value||'').toLowerCase();
  ['game','ewallet','pulsa','bank'].forEach(key=>{
    let el=document.getElementById('grid-'+key); if(!el) return;
    let show = cat==='all' || cat===key;
    document.getElementById(key).style.display = show?'block':'none';
    let list=(DATA[key]||[]).filter(p=>p.name.toLowerCase().includes(q)||p.code.toLowerCase().includes(q));
    el.innerHTML=list.map(p=>\`<div class="card" onclick="openDetail('\${key}','\${p.id}')"><div class="card-top">\${p.icon}</div><div class="card-info"><b>\${p.name}</b><p>\${p.code} • Mulai Rp \${Math.min(...p.items.map(i=>i.price)).toLocaleString()}</p><div><span class="price">Rp \${Math.min(...p.items.map(i=>i.price)).toLocaleString()}</span></div><div style="font-size:11px;color:#00ff88">⚡ 1 Menit • Stok Ready</div><button class="btn-beli">BELI SEKARANG →</button></div></div>\`).join('') || '<p style="color:#888">Tidak ditemukan</p>';
  });
}
function openDetail(key,id){ current=(DATA[key]||[]).find(p=>p.id===id); if(!current) return; selected=null;
  document.getElementById('dTitle').innerText=current.icon+' '+current.name;
  document.getElementById('dDesc').innerText='Pilih nominal '+current.name+' - Proses otomatis 1 menit, garansi 100% uang kembali jika gagal.';
  document.getElementById('dItems').innerHTML=current.items.map(it=>\`<div class="item-row" onclick="pickItem('\${it.id}',this)"><span><b>\${it.label}</b><br><span style="font-size:11px;color:#00ff88">Ready • 1 Menit</span></span><span><b style="color:#00ff88">Rp \${it.price.toLocaleString()}</b><br><span class="old">Rp \${it.old.toLocaleString()}</span></span></div>\`).join('');
  document.getElementById('totalBox').innerHTML='Pilih nominal dulu';
  document.getElementById('detail').classList.add('open');
}
function pickItem(id,el){ selected=current.items.find(i=>i.id===id); document.querySelectorAll('.item-row').forEach(e=>e.classList.remove('active')); el.classList.add('active'); let fee=1000; document.getElementById('totalBox').innerHTML='Total: <b style="color:#00ff88;font-size:18px">Rp '+(selected.price+fee).toLocaleString()+'</b><br><span style="font-size:12px;color:#aaa">Harga Rp '+selected.price.toLocaleString()+' + Admin Rp 1.000</span>'; }
function closeDetail(){ document.getElementById('detail').classList.remove('open'); }
async function checkout(via){ if(!selected) return toast('Pilih nominal dulu!'); let uid=document.getElementById('userId').value.trim(); if(!uid) return toast('Isi ID / No HP dulu!'); let pay=document.getElementById('pay').value; let total=selected.price+1000;
  await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({produk:current.name, nominal:selected.label, userId:uid, pay, total, via})});
  let pesan='Halo YANZ STORE! Saya mau order:%0A%0A🎮 Produk: '+current.name+'%0A💎 Nominal: '+selected.label+'%0A🆔 ID/No: '+uid+'%0A💳 Bayar via: '+pay+'%0A💰 Total: Rp '+total.toLocaleString()+'%0A%0AMohon diproses ya kak!';
  if(via==='WA') window.open('https://wa.me/'+WA+'?text='+pesan,'_blank'); else window.open('https://t.me/'+TG+'?text='+pesan,'_blank');
  toast('Order berhasil! Cek WA/Telegram!'); closeDetail();
}
function openWA(msg){ window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank'); }
function openTG(){ window.open('https://t.me/'+TG,'_blank'); }
function toast(t){ let e=document.getElementById('toast'); e.innerText=t; e.style.display='block'; setTimeout(()=>e.style.display='none',2500); }
load();
</script></body></html>`));
app.listen(PORT, ()=> console.log('🔥 YANZ STORE JALAN DI http://localhost:'+PORT));
