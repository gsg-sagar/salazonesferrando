/* Salazones Ferrando · lógica de la tienda (carrito, pedidos, bandejas) */
{
const {CFG,CATS,P,GAL}=window;
/* ========= utilidades ========= */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur = n => n.toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2}) + ' €';
const ICONS = {
 olive:'<svg viewBox="0 0 100 100" fill="none" stroke="#1f7a3a" stroke-width="3" stroke-linecap="round"><path d="M50 92V40"/><path d="M50 62c-14-2-24-10-28-22 12 0 24 6 28 22zM50 52c12-4 20-12 22-24-12 2-20 10-22 24z" fill="#1f7a3a22"/><ellipse cx="38" cy="24" rx="11" ry="15" transform="rotate(-20 38 24)" fill="#1f7a3a"/><ellipse cx="64" cy="18" rx="9" ry="12" transform="rotate(25 64 18)" fill="#4a3466"/></svg>',
 fish:'<svg viewBox="0 0 120 80" fill="none" stroke="#1f7a3a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 40c18-24 58-30 82-8l20-14-6 22 6 22-20-14C66 70 26 64 8 40z" fill="#1f7a3a14"/><circle cx="28" cy="36" r="3" fill="#1f7a3a"/><path d="M46 22c8 10 8 26 0 36M60 20l10-12M66 20l8-8M72 22l8-8"/></svg>',
 pepper:'<svg viewBox="0 0 100 100" fill="none" stroke="#1f7a3a" stroke-width="3" stroke-linecap="round"><path d="M30 18c4-6 10-8 14-6"/><path d="M34 22c-6 20 4 46 40 66-8-24-6-46-20-62-6-6-14-8-20-4z" fill="#5fae4a"/><path d="M60 14c4-6 10-6 13-4"/><path d="M62 18c-3 18 4 38 24 54-2-20-2-38-12-50-4-5-8-6-12-4z" fill="#b9372a" stroke="#7a2318"/></svg>'
};
const pic = (p, cls='') => p.img ? `<img class="${cls}" src="imagenes/productos/${p.img}" alt="${esc(p.n)}" loading="lazy">` : `<div class="ill ${cls}" aria-hidden="true">${ICONS[p.ic||'olive']}</div>`;

/* ========= carrito ========= */
let cart = [];
try { cart = JSON.parse(localStorage.getItem('sf-cart')||'[]'); if(!Array.isArray(cart)) cart=[]; } catch(e){ cart=[]; }
const save = () => { try{ localStorage.setItem('sf-cart', JSON.stringify(cart)); }catch(e){} };
const total = () => cart.reduce((s,i)=>s+i.price*i.q,0);
const units = () => cart.reduce((s,i)=>s+i.q,0);

function add(item){
  const key = item.id+'|'+item.v;
  const f = cart.find(i=>i.key===key);
  if(f) f.q += item.q||1; else cart.push({...item,key,q:item.q||1});
  save(); render(); toast(`Añadido: ${item.name}`);
}
let tt; function toast(m){ const t=$('#toast'); t.textContent=m; t.classList.add('on'); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove('on'),2200); }

/* ========= tienda ========= */
let cat = 'todo';
function drawTabs(){
  $('#tabs').innerHTML = CATS.map(([k,l])=>`<button type="button" data-cat="${k}" aria-pressed="${k===cat}">${l}</button>`).join('');
}
function drawGrid(){
  const list = P.filter(p=>cat==='todo'||p.c===cat);
  if(!list.length){ $('#grid').innerHTML = `<p class="empty" style="grid-column:1/-1">${window.tiendaError?'No hemos podido cargar la tienda. Recarga la página o escríbenos por WhatsApp.':'No hay productos en esta categoría.'}</p>`; return; }
  $('#grid').innerHTML = list.map(p=>`
   <article class="card" data-id="${p.id}">
    <div class="ph">${pic(p)}${p.tag?`<span class="tag">${esc(p.tag)}</span>`:''}</div>
    <div class="bd">
     <h3>${esc(p.n)}</h3>
     <p>${esc(p.d)}</p>
     <div class="row">
      <select aria-label="Formato de ${esc(p.n)}" id="v-${p.id}">${p.v.map((v,i)=>`<option value="${i}">${esc(v[0])}</option>`).join('')}</select>
      <span class="price" id="pr-${p.id}">${eur(p.v[0][1])}</span>
     </div>
     <button class="btn add" data-add="${p.id}">Añadir al pedido</button>
    </div>
   </article>`).join('');
}
function addProduct(id, btn){
  const p = P.find(x=>x.id===id); if(!p) return;
  const sel = document.getElementById('v-'+id); const vi = sel ? +sel.value : 0;
  add({id:p.id,name:p.n,v:p.v[vi][0],price:p.v[vi][1],img:p.img,ic:p.ic});
  if(btn && btn.classList.contains('add')){ btn.classList.add('done'); btn.textContent='Añadido ✓'; setTimeout(()=>{btn.classList.remove('done');btn.textContent='Añadir al pedido';},1400); }
}

/* ========= bandeja eventos ========= */
const EV = {ligero:{pz:3,pp:1.75,n:'Ligero'},completo:{pz:5,pp:1.7,n:'Completo'},festin:{pz:7,pp:1.85,n:'Festín'}};
let evK='completo';
function evCalc(){
  const pax=+$('#pax').value, o=EV[evK], pz=pax*o.pz;
  const price=Math.round(pz*o.pp + (evK==='festin'?pax*2.5:0));
  $('#paxOut').textContent=pax;
  $('#evPrice').textContent=eur(price).replace(',00','');
  $('#evDesc').textContent=` · ${pz} piezas variadas${evK==='festin'?' + tabla de salazones':''}`;
  return {pax,pz,price};
}

/* ========= dibujo del carrito ========= */
let sent = null;
function minDate(){ const d=new Date(); d.setDate(d.getDate()+CFG.diasAntelacion); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function render(){
  $('#count').textContent = units();
  const ob=$('#orderBar'); ob.hidden = !cart.length || !!sent; $('#obCount').textContent=units(); $('#obTotal').textContent=eur(total());
  document.body.classList.toggle('hasbar', !ob.hidden);
  const db=$('#db'), df=$('#df');
  if(sent){
    db.innerHTML = `<div class="ok"><h3>Pedido preparado</h3><p style="margin:0">Si no se ha abierto ${sent.via==='email'?'tu correo':'WhatsApp'}, usa los botones o copia el texto y envíalo al <b>+34 662 377 879</b>${sent.via==='email'?` o a <b>${esc(CFG.email)}</b>`:''}.</p><pre id="msg">${esc(sent.text)}</pre>
      <div class="links"><a class="btn" href="${esc(sent.wa)}" target="_blank" rel="noopener">WhatsApp</a>${CFG.email?`<a class="btn ghost" href="${esc(sent.mail)}">Correo</a>`:''}<button class="btn ghost" id="copy">Copiar</button></div>
      <p style="margin:0;font-size:14px;color:var(--mute)">${sent.pay==='bizum'?`Paga por Bizum al ${esc(CFG.bizum)} cuando te confirmemos el pedido.`:sent.pay==='tarjeta'?'Cuando confirmemos el pedido te enviaremos por WhatsApp un enlace de pago seguro para pagar con tarjeta.':'Pagas en tienda al recogerlo.'}</p></div>
      <button class="btn ghost" id="newOrder">Hacer otro pedido</button>`;
    df.innerHTML=''; return;
  }
  if(!cart.length){
    db.innerHTML = `<div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 7h14l-1.4 11.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg><p>Tu pedido está vacío.</p><a class="btn" href="#tienda" id="goShop">Ir a la tienda</a></div>`;
    df.innerHTML=''; return;
  }
  const prev = readForm();
  db.innerHTML = cart.map(i=>`
   <div class="it">${i.img?`<img src="imagenes/productos/${esc(i.img)}" alt="">`:`<div class="mini ill">${ICONS[i.ic||'olive']}</div>`}
    <div><b>${esc(i.name)}</b><small>${esc(i.v)} · ${eur(i.price)}</small>
     <div class="qty"><button data-q="-1" data-k="${esc(i.key)}" aria-label="Quitar uno">−</button><span>${i.q}</span><button data-q="1" data-k="${esc(i.key)}" aria-label="Añadir uno">+</button></div></div>
    <span class="pr">${eur(i.price*i.q)}</span></div>`).join('') + `
   <form class="co" id="co" novalidate>
    <h3>Datos de recogida</h3>
    <label>Nombre<input id="fName" autocomplete="name" required></label>
    <div class="two"><label>Teléfono<input id="fTel" type="tel" autocomplete="tel" inputmode="tel" required></label>
    <label>Día de recogida<input id="fDate" type="date" min="${minDate()}" required></label></div>
    <label>Hora aproximada<select id="fHour"><option>Por la mañana</option><option>Al mediodía</option><option>Por la tarde</option></select></label>
    <div><div style="font-size:14px;font-weight:600;margin-bottom:4px">Forma de pago</div>
     <div class="seg" style="--n:${CFG.tarjeta?3:2}"><label><input type="radio" name="pay" id="payB" value="bizum" checked><span>Bizum</span></label>${CFG.tarjeta?'<label><input type="radio" name="pay" id="payT" value="tarjeta"><span>Tarjeta</span></label>':''}<label><input type="radio" name="pay" id="payS" value="tienda"><span>En tienda</span></label></div></div>
    <label>Notas (opcional)<textarea id="fNote" placeholder="Alergias, cortes, mensaje para un regalo…"></textarea></label>
   </form>`;
  if(prev) writeForm(prev);
  const t = total(), short = CFG.pedidoMinimo && t < CFG.pedidoMinimo;
  df.innerHTML = `<div class="tot"><span>Total (${units()} art.)</span><b>${eur(t)}</b></div>
   ${short?`<p class="err">Pedido mínimo: ${eur(CFG.pedidoMinimo)}</p>`:''}
   <p class="err" id="err"></p>
   <button class="clear" id="clearCart" type="button">Vaciar pedido</button>
   <button class="btn wa" id="sendWa" ${short?'disabled':''}>Enviar pedido por WhatsApp</button>
   ${CFG.email?`<button class="btn ghost" id="sendMail" ${short?'disabled':''}>Enviar por correo</button>`:`<button class="btn ghost" disabled>Pedido por correo · próximamente</button>`}`;
}
function readForm(){ const f=$('#co'); if(!f) return null; return {n:$('#fName').value,t:$('#fTel').value,d:$('#fDate').value,h:$('#fHour').value,no:$('#fNote').value,p:(f.querySelector('input[name=pay]:checked')||{}).value}; }
function writeForm(o){ $('#fName').value=o.n||'';$('#fTel').value=o.t||'';$('#fDate').value=o.d||'';$('#fHour').value=o.h||'Por la mañana';$('#fNote').value=o.no||''; const r=document.querySelector(`input[name=pay][value="${o.p||'bizum'}"]`); if(r) r.checked=true; }

function buildOrder(via){
  const f=readForm(), err=$('#err');
  if(!f.n.trim()||f.t.replace(/\D/g,'').length<9||!f.d){ err.textContent='Rellena nombre, teléfono y día de recogida.'; return; }
  err.textContent='';
  const [y,m,d]=f.d.split('-'); const date=new Date(+y,+m-1,+d).toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'});
  const payTxt={bizum:'Bizum',tarjeta:'Tarjeta (enlace de pago)',tienda:'Al recoger'}[f.p];
  const text = `*NUEVO PEDIDO · Salazones Ferrando*\n\n` +
    cart.map(i=>`• ${i.q} × ${i.name} (${i.v}) — ${eur(i.price*i.q)}`).join('\n') +
    `\n\n*Total: ${eur(total())}*\n\nNombre: ${f.n.trim()}\nTeléfono: ${f.t.trim()}\nRecogida: ${date}, ${f.h.toLowerCase()}\nPago: ${payTxt}` + (f.no.trim()?`\nNotas: ${f.no.trim()}`:'');
  const wa = `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`;
  const mail = `mailto:${CFG.email}?subject=${encodeURIComponent('Pedido web · '+f.n.trim())}&body=${encodeURIComponent(text.replace(/\*/g,''))}`;
  sent = {text:text.replace(/\*/g,''),wa,mail,via,pay:f.p};
  cart=[]; save();
  if(via==='wa'){ const a=document.createElement('a'); a.href=wa; a.target='_blank'; a.rel='noopener'; a.click(); }
  else { location.href = mail; }
  render();
}

/* ========= galería ========= */
$('#gal').innerHTML = GAL.map((g,i)=>`<img src="${g}" alt="Producto de Salazones Ferrando ${i+1}" loading="lazy">`).join('');

/* ========= eventos ========= */
const drawer=$('#drawer'), scrim=$('#scrim'), nav=$('#nav');
const openCart=()=>{drawer.classList.add('on');scrim.classList.add('on');drawer.setAttribute('aria-hidden','false');nav.classList.remove('open');};
const closeCart=()=>{drawer.classList.remove('on');scrim.classList.remove('on');drawer.setAttribute('aria-hidden','true');};
$('#openCart').addEventListener('click',openCart);
$('#closeCart').addEventListener('click',closeCart);
scrim.addEventListener('click',()=>{closeCart();nav.classList.remove('open');});
addEventListener('keydown',e=>{ if(e.key==='Escape'){closeCart();nav.classList.remove('open');} });
$('#menuBtn').addEventListener('click',e=>{ e.stopPropagation(); const o=nav.classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded',o); scrim.classList.toggle('on',o); });
$('#closeNav').addEventListener('click',()=>{ nav.classList.remove('open'); scrim.classList.remove('on'); $('#menuBtn').setAttribute('aria-expanded','false'); });
nav.addEventListener('click',e=>{ if(e.target.closest('a')){ nav.classList.remove('open'); scrim.classList.remove('on'); } });

$('#tabs').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; cat=b.dataset.cat; drawTabs(); drawGrid(); });
document.addEventListener('change',e=>{ if(e.target.id&&e.target.id.startsWith('v-')){ const id=e.target.id.slice(2), p=P.find(x=>x.id===id); $('#pr-'+id).textContent=eur(p.v[+e.target.value][1]); } });
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]'); if(a){ addProduct(a.dataset.add,a); if(!a.classList.contains('add')) openCart(); return; }
  const q=e.target.closest('[data-q]'); if(q){ const it=cart.find(i=>i.key===q.dataset.k); if(it){ it.q+= +q.dataset.q; if(it.q<1) cart=cart.filter(i=>i!==it); save(); render(); } return; }
  if(e.target.id==='sendWa') buildOrder('wa');
  if(e.target.id==='sendMail'&&CFG.email) buildOrder('email');
  if(e.target.id==='goShop') closeCart();
  if(e.target.id==='clearCart'&&confirm('¿Vaciar todo el pedido?')){ cart=[]; save(); render(); }
  if(e.target.closest('#orderBar')) openCart();
  if(e.target.id==='newOrder'){ sent=null; render(); closeCart(); }
  if(e.target.id==='copy'){ navigator.clipboard.writeText(sent.text).then(()=>toast('Pedido copiado')).catch(()=>toast('Selecciona el texto y cópialo')); }
});
$('#pax').addEventListener('input',evCalc);
$('#evOpts').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; evK=b.dataset.k; document.querySelectorAll('#evOpts button').forEach(x=>x.setAttribute('aria-pressed',x===b)); evCalc(); });
$('#evAdd').addEventListener('click',()=>{ const r=evCalc(); add({id:'evento-'+evK+'-'+r.pax,name:`Bandeja de evento · ${EV[evK].n}`,v:`${r.pax} personas · ${r.pz} piezas`,price:r.price,img:'../web/eventos.jpg'}); openCart(); });

addEventListener('claude:export',e=>e.detail.setRows('#grid',P.map(p=>({Producto:p.n,Categoría:p.c,Descripción:p.d,Formatos:p.v.map(v=>v[0]+': '+eur(v[1])).join(' / ')}))));

if(CFG.tarjeta){
  const chips=document.querySelector('.pay'); if(chips) chips.insertAdjacentHTML('afterbegin','<span>Tarjeta (enlace seguro)</span>');
  const fq=[...document.querySelectorAll('.faqs details')].find(x=>/se paga/.test(x.textContent)); if(fq) fq.querySelector('p').textContent='Por Bizum, con tarjeta mediante un enlace de pago seguro que te enviamos por WhatsApp al confirmar el pedido, o al recogerlo. No se paga en la web.';
}
drawTabs(); drawGrid(); evCalc(); render();
const hot=window.claude?.hot;
if(hot){ hot.snapshot(()=>({f:readForm(),cat})); hot.ready(d=>{ if(d&&d.cat){cat=d.cat;drawTabs();drawGrid();} if(d&&d.f&&$('#co')) writeForm(d.f); }); }
}

/* SEO: datos estructurados del catalogo (se generan desde datos/catalogo.js) */
try{
  const {P:PP,CATS:CC}=window;
  const ld=document.createElement('script'); ld.type='application/ld+json';
  ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'ItemList',name:'Catálogo de Salazones Ferrando',
    itemListElement:PP.map((p,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Product',name:p.n,description:p.d,category:(CC.find(c=>c[0]===p.c)||[])[1]||''}}))});
  document.head.appendChild(ld);
}catch(_){}
