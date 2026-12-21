import {db} from './firebase.js';
import {DEF,DEFCATS,SEC} from './schema.js';
import {collection,getDocs,doc,getDoc,addDoc,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
const $=s=>document.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Number(n).toLocaleString('en-IN'),cur=p=>p.d||p.price,para=t=>String(t||'').split('\n').filter(x=>x.trim()).map(x=>`<p>${esc(x)}</p>`).join('');
const ims=p=>Array.isArray(p.imgs)&&p.imgs.length?p.imgs:(p.img?[p.img]:[]),im0=p=>ims(p)[0]||'logo.jpg';
let S=Object.assign({},DEF),PR=[],CA=DEFCATS,TE=[],GA=[],cart=[],wish=[],sh=12,fail=false;
try{cart=JSON.parse(localStorage.getItem('na_cart')||'[]');wish=JSON.parse(localStorage.getItem('na_wish')||'[]')}catch(e){}
const sv=()=>{try{localStorage.setItem('na_cart',JSON.stringify(cart));localStorage.setItem('na_wish',JSON.stringify(wish))}catch(e){}};
const wa=t=>S.wa?'https://wa.me/'+S.wa+'?text='+encodeURIComponent(t):'#',find=id=>PR.find(p=>p.id===id),cname=c=>(CA.find(x=>x.id===c)||{name:c}).name;
const rows=(s)=>s.docs.map(d=>Object.assign({id:d.id},d.data())).filter(x=>x.on!==false).sort((a,b)=>(a.order||999)-(b.order||999));
async function load(){try{const c=JSON.parse(sessionStorage.getItem('na_c')||'null');if(c&&Date.now()-c.t<120000){S=Object.assign(S,c.S);PR=c.PR;CA=c.CA;TE=c.TE;GA=c.GA;return}}catch(e){}
try{const g=n=>getDocs(collection(db,n)),[s,p,ca,te,ga]=await Promise.all([getDoc(doc(db,'settings','site')),g('products'),g('categories'),g('testimonials'),g('gallery')]);
if(s.exists())S=Object.assign(S,s.data());PR=rows(p);if(ca.size)CA=rows(ca);TE=rows(te);GA=rows(ga);
try{sessionStorage.setItem('na_c',JSON.stringify({t:Date.now(),S,PR,CA,TE,GA}))}catch(e){}}catch(e){fail=true;console.error(e)}}
function card(p){const o=p.stock<=0;return `<article class="card"><button class="im" data-a="view" data-id="${esc(p.id)}" aria-label="View ${esc(p.name)}"><img loading="lazy" alt="${esc(p.name)}" src="${esc(im0(p))}"><span class="bd">${p.d?`<span>${Math.round(100-p.d*100/p.price)}% off</span>`:''}${p.n?'<span>New</span>':''}${o?'<span class="o">Out of stock</span>':''}</span></button><button class="hb" data-a="wish" data-id="${esc(p.id)}" aria-label="Wishlist">${wish.includes(p.id)?'♥':'♡'}</button><div class="body"><h3>${esc(p.name)}</h3>${p.short?`<p class="sp">${esc(p.short)}</p>`:''}<div class="pr">${p.d?`<s>${inr(p.price)}</s>`:''}${inr(cur(p))}</div><div class="row"><button class="btn alt sm" data-a="view" data-id="${esc(p.id)}">Quick view</button>${o?'':`<button class="btn sm" data-a="add" data-id="${esc(p.id)}">Add to cart</button>`}</div></div></article>`}
const empty=()=>fail?'<p class="msg err" style="display:block">Could not load products. Please refresh the page.</p>':'<p>No products yet.</p>';
const sec={featured:()=>pl('f'),best:()=>pl('b'),new:()=>pl('n'),
cats:()=>`<div class="grid">${CA.filter(c=>c.on!==false).map(c=>{const p=PR.find(x=>x.cat===c.id),i=c.img||(p&&im0(p));return `<a class="card" href="#shop" data-cat="${esc(c.id)}" style="text-decoration:none">${i?`<img alt="" style="height:170px;object-fit:cover;width:100%" src="${esc(i)}">`:''}<div class="body"><h3>${esc(c.name)}</h3></div></a>`}).join('')}</div>`,
why:()=>`<div class="grid">${[1,2,3].map(n=>S['why'+n+'t']?`<div class="box"><h3>${esc(S['why'+n+'t'])}</h3><p>${esc(S['why'+n+'d'])}</p></div>`:'').join('')}</div>`,
testi:()=>TE.length?`<div class="grid">${TE.map(t=>`<div class="box"><p>${'<span class="star">★</span>'.repeat(Math.min(5,Math.max(0,+t.rating||5)))}</p><p>“${esc(t.text)}”</p><h3 style="margin-top:8px">${esc(t.name)}</h3></div>`).join('')}</div>`:'',
gallery:()=>GA.length?`<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${GA.map(g=>`<img alt="${esc(g.title||'')}" loading="lazy" style="width:100%;height:150px;object-fit:cover;border-radius:8px" src="${esc(g.img)}">`).join('')}</div>`:'',
promo:()=>S.promo_img||S.promo_t?`<div class="box" style="padding:0">${S.promo_img?`<img alt="" class="bn" style="margin:0;border-radius:0" src="${esc(S.promo_img)}">`:''}<div style="padding:16px"><h3>${esc(S.promo_t)}</h3><p>${esc(S.promo_b)}</p>${S.promo_l?`<a class="btn sm" href="${esc(S.promo_l)}">Shop now</a>`:''}</div></div>`:''};
function pl(k){const L=PR.filter(p=>p[k]).slice(0,4);return L.length?`<div class="grid">${L.map(card).join('')}</div>`:''}
function rHome(){let h=`<div class="hero">${S.bimg?`<img class="bn" alt="" src="${esc(S.bimg)}">`:`<img alt="${esc(S.brand)}" src="${esc(S.logo)}">`}<p class="tag">${esc(S.bh)}</p><p>${esc(S.bd)}</p>${S.bbt?`<a class="btn" href="${esc(S.bbl||'#shop')}">${esc(S.bbt)}</a>`:''}${S.bb2?`<a class="btn alt" href="#customisation">${esc(S.bb2)}</a>`:''}</div>`;
(S.order||DEF.order).forEach(k=>{if(S['s_'+k]===false||!sec[k])return;const b=sec[k]();if(b)h+=`<div class="sec"><h2>${esc(S['t_'+k])}</h2>${b}</div>`});
if(!PR.length)h+=`<div class="sec">${empty()}</div>`;$('#home').innerHTML=h}
function rShop(){const q=$('#q').value.trim().toLowerCase(),c=$('#fc').value,s=$('#so').value;let L=PR.filter(p=>(!c||p.cat===c)&&(!q||((p.name||'')+' '+(p.desc||'')+' '+(p.sub||'')).toLowerCase().includes(q)));
if(s==='l')L.sort((a,b)=>cur(a)-cur(b));else if(s==='h')L.sort((a,b)=>cur(b)-cur(a));
$('#sg').innerHTML=L.slice(0,sh).map(card).join('');$('#se').style.display=L.length?'none':'block';$('#se').textContent=PR.length?'No products match your search.':(fail?'Could not load products. Please refresh.':'No products yet.');$('#lm').style.display=L.length>sh?'':'none'}
function rPages(){$('#about').innerHTML=`<h2>${esc(S.about_t)}</h2><div class="two"><div>${para(S.about_story)}${S.about_mission?`<div class="box" style="margin-bottom:10px"><h3>Our mission</h3><p>${esc(S.about_mission)}</p></div>`:''}${S.about_vision?`<div class="box"><h3>Our vision</h3><p>${esc(S.about_vision)}</p></div>`:''}</div>${S.about_quote?`<div class="quote">${esc(S.about_quote)}</div>`:''}</div>`;
$('#ch').innerHTML=`<h2>${esc(S.cust_t)}</h2>${para(S.cust_intro)}`;$('#cwhy').innerHTML=`<h3>How it works</h3>${para(S.cust_how)}`;$('#cth').innerHTML=`<h2>${esc(S.con_t)}</h2>${para(S.con_intro)}`;
$('#cfc').innerHTML=CA.map(c=>`<option>${esc(c.name)}</option>`).join('');
$('#fc').innerHTML='<option value="">All categories</option>'+CA.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
$('#cinfo').innerHTML=[S.addr,S.phone&&'Phone: '+S.phone,S.email&&'Email: '+S.email].filter(Boolean).map(esc).join('<br>');
$('#csoc').innerHTML=[['Instagram',S.ig],['Facebook',S.fbk],['Pinterest',S.pin],['Google Maps',S.maps]].filter(x=>/^https?:/.test(x[1]||'')).map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${x[0]}</a>`).join(' · ');
const P=[['privacy','Privacy Policy'],['terms','Terms & Conditions'],['shipping','Shipping Policy'],['returns','Return & Refund Policy']].filter(x=>S['pol_'+x[0]]&&S['pol_'+x[0]+'_on']!==false);
$('#ft').innerHTML=`<p>${esc(S.foot)}</p>${P.length?`<p>${P.map(x=>`<a href="#${x[0]}">${x[1]}</a>`).join(' ')}</p>`:''}<p>${esc(S.copy)}</p><p><a href="admin.html">Admin</a></p>`;POL=P}
let POL=[];
function view(id){const p=find(id);if(!p)return;const rel=PR.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,3),I=ims(p),col=p.col||[],sz=p.sz||[];
const sp=[['SKU',p.sku],['Category',cname(p.cat)+(p.sub?' › '+p.sub:'')],['Material',p.mat],['Dimensions',p.dim],['Weight',p.wt]].filter(x=>x[1]).map(x=>`<p class="sp"><b>${x[0]}:</b> ${esc(x[1])}</p>`).join('');
$('#pdb').innerHTML=`<button class="x" data-a="close" aria-label="Close">×</button><div class="pd"><div><img id="mi" class="z" alt="${esc(p.name)}" src="${esc(im0(p))}">${I.length>1?`<div class="th">${I.map(s=>`<img alt="" data-a="th" data-s="${esc(s)}" src="${esc(s)}">`).join('')}</div>`:''}</div><div><h2>${esc(p.name)}</h2><div class="pr">${p.d?`<s>${inr(p.price)}</s>`:''}${inr(cur(p))}</div>${p.short?`<p>${esc(p.short)}</p>`:''}${para(p.desc)}${sp}<p class="sp">${p.stock<=0?'Out of stock':p.stock<=3?'Only '+p.stock+' left':'In stock'}</p>
${col.length?`<label>Colour<select id="pv">${col.map(c=>`<option>${esc(c)}</option>`).join('')}</select></label>`:''}${sz.length?`<label>Size<select id="ps">${sz.map(c=>`<option>${esc(c)}</option>`).join('')}</select></label>`:''}<label>Quantity<input id="pq" type="number" min="1" max="20" value="1"></label>
<p style="margin-top:10px">${p.stock<=0?'':`<button class="btn" data-a="add2" data-id="${esc(p.id)}">Add to cart</button>${S.pwa!==false?`<a class="btn wa" target="_blank" rel="noopener" id="ow" href="#" data-id="${esc(p.id)}">Order on WhatsApp</a>`:''}`}<button class="btn alt" data-a="wish" data-id="${esc(p.id)}">Wishlist</button><button class="btn alt" data-a="share" data-id="${esc(p.id)}">Share</button></p></div></div>
${rel.length?`<h3 style="margin-top:14px">Related products</h3><div class="grid" style="grid-template-columns:repeat(3,1fr)">${rel.map(r=>`<button class="im" data-a="view" data-id="${esc(r.id)}"><img alt="${esc(r.name)}" style="height:110px" src="${esc(im0(r))}"></button>`).join('')}</div>`:''}`;$('#pd').showModal()}
const vr=()=>[$('#pv')&&$('#pv').value,$('#ps')&&$('#ps').value].filter(Boolean).join(', ');
function add(id,q,v){const p=find(id);if(!p||p.stock<=0)return;const e=cart.find(i=>i.id===id&&i.v===v);e?e.q+=q:cart.push({id,q,v});sv();upd()}
function cmsg(f){let t=S.tpl+'\n',tot=0;cart.forEach((i,n)=>{const p=find(i.id);if(!p)return;const l=cur(p)*i.q;tot+=l;t+=`${n+1}. ${p.name}${i.v?' ('+i.v+')':''} – ${i.q} × ${inr(cur(p))} = ${inr(l)}\n`});return[t+`Total: ${inr(tot)}\nName: ${f.n||''}\nPhone: ${f.p||''}\nAddress: ${f.a||''}\nNotes: ${f.o||''}`,tot]}
function rCart(){cart=cart.filter(i=>find(i.id));const b=$('#cdb'),x='<button class="x" data-a="close" aria-label="Close">×</button>';if(!cart.length){b.innerHTML=x+'<h2>Your cart</h2><p>Your cart is empty.</p>';return}
b.innerHTML=x+`<h2>Your cart</h2>${cart.map((i,n)=>{const p=find(i.id);return `<div class="ci"><b>${esc(p.name)}${i.v?' ('+esc(i.v)+')':''}<br>${inr(cur(p))}</b><button class="ib" data-a="dec" data-n="${n}">−</button>${i.q}<button class="ib" data-a="inc" data-n="${n}">+</button><button class="ib" data-a="rm" data-n="${n}" aria-label="Remove">×</button></div>`}).join('')}<p style="margin:10px 0"><b>Total: ${inr(cmsg({})[1])}</b></p><form id="of"><label>Name<input name="n" required maxlength="100"></label><label>Phone<input name="p" required inputmode="tel"></label><label>Address<textarea name="a" required maxlength="500"></textarea></label><label>Notes<input name="o" maxlength="300"></label><button class="btn wa" type="submit">Send order on WhatsApp</button></form><p style="font-size:.85rem;color:var(--muted);margin-top:8px">Orders are confirmed with us on WhatsApp. There is no online payment on this website.</p>`}
function theme(){const r=document.documentElement.style;r.setProperty('--rust',S.primary);r.setProperty('--bg',S.bg);r.setProperty('--ink',S.ink);r.setProperty('--surface',S.surface);r.setProperty('--r',(+S.radius||0)+'px');r.setProperty('--fh','"'+S.fontH+'"');r.setProperty('--fb','"'+S.fontB+'"');
let l=$('#gf');if(!l){l=document.createElement('link');l.id='gf';l.rel='stylesheet';document.head.appendChild(l)}l.href='https://fonts.googleapis.com/css2?family='+[S.fontH,S.fontB].map(f=>encodeURIComponent(f).replace(/%20/g,'+')+':wght@400;600;700').join('&family=')+'&display=swap';
document.title=S.seo_t||S.brand;const m=document.querySelector('meta[name=description]');if(m)m.content=S.seo_d||'';$('#fv').href=S.fav||'logo.jpg'}
function upd(){theme();$('#cc').textContent=cart.reduce((a,i)=>a+i.q,0);$('#wc').textContent=wish.length;$('#ann').textContent=S.ann;$('#ann').style.display=S.annOn&&S.ann?'':'none';
const f=$('#wf');f.style.display=S.fl&&S.wa?'':'none';f.textContent=S.fl_t;f.href=wa(S.tpl_contact);f.style.right=S.fl_pos==='left'?'auto':'14px';f.style.left=S.fl_pos==='left'?'14px':'auto';$('#cwa').href=wa(S.tpl_contact);
$('#lg').innerHTML=S.logo&&S.logo!=='logo.jpg'?`<img src="${esc(S.logo)}" alt="${esc(S.brand)}" style="height:38px;display:block">`:esc(S.brand);
$('#nv').innerHTML=[['home',S.n_home],['shop',S.n_shop],['about',S.n_about],['customisation',S.n_cust],['contact',S.n_contact]].map(x=>`<a href="#${x[0]}">${esc(x[1])}</a>`).join('')}
function route(){let h=(location.hash||'#home').slice(1);const pk=POL.find(x=>x[0]===h),v=['home','shop','about','customisation','contact'].includes(h)?h:(pk?'pol':'home');
if(S.maint&&v!=='pol'){document.querySelector('main').innerHTML=`<div class="sec"><h2>${esc(S.maint_t)}</h2></div>`;return}
document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id===v));if(pk)$('#pol').innerHTML=`<h2>${pk[1]}</h2>${para(S['pol_'+pk[0]])}`;
upd();document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(v==='home')rHome();if(v==='shop')rShop();scrollTo(0,0)}
async function send(type,d,box){const m=$(box);m.className='msg';m.style.display='block';m.textContent='Sending…';
try{await addDoc(collection(db,'enquiries'),{type,name:d.name.trim(),phone:d.phone.trim(),email:(d.email||'').trim(),message:d.message.trim(),status:'New',createdAt:serverTimestamp()});m.textContent='Thank you. We have received your message and will reply soon.';return true}
catch(e){console.error(e);m.className='msg err';m.textContent='Sorry, we could not send this. Please try again or message us on WhatsApp.';return false}}
document.addEventListener('click',async e=>{const t=e.target.closest('[data-a],[data-cat]');
if(e.target.id==='mi')e.target.style.transform=e.target.style.transform?'':'scale(1.9)';
if(!t)return;if(t.dataset.cat){$('#fc').value=t.dataset.cat;return}const a=t.dataset.a,id=t.dataset.id,n=+t.dataset.n;
if(a==='view')view(id);else if(a==='close')t.closest('dialog').close();else if(a==='add'){add(id,1,'');t.textContent='Added ✓'}
else if(a==='th'){$('#mi').src=t.dataset.s;$('#mi').style.transform=''}
else if(a==='add2'){add(id,Math.max(1,+$('#pq').value||1),vr());$('#pd').close();rCart();$('#cd').showModal()}
else if(a==='share'){const p=find(id),u=location.origin+location.pathname;try{navigator.share?await navigator.share({title:p.name,url:u}):(await navigator.clipboard.writeText(u),t.textContent='Link copied')}catch(x){}}
else if(a==='wish'){const i=wish.indexOf(id);i<0?wish.push(id):wish.splice(i,1);sv();upd();if(t.classList.contains('hb'))t.textContent=i<0?'♥':'♡'}
else if(a==='inc'){cart[n].q++;sv();upd();rCart()}else if(a==='dec'){if(cart[n].q>1)cart[n].q--;sv();upd();rCart()}else if(a==='rm'){cart.splice(n,1);sv();upd();rCart()}});
document.addEventListener('click',e=>{const a=e.target.closest('#ow');if(a){const p=find(a.dataset.id),q=Math.max(1,+$('#pq').value||1),v=vr();a.href=wa(`${S.tpl}\n${p.name}${v?' ('+v+')':''} – ${q} × ${inr(cur(p))} = ${inr(cur(p)*q)}`)}},true);
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));
if(f.id==='of'){if(!S.wa){alert('WhatsApp number is not set yet.');return}open(wa(cmsg(d)[0]),'_blank','noopener')}
else if(f.id==='ef'){if(await send('Enquiry',d,'#em'))f.reset()}
else if(f.id==='cf'){d.message=Object.entries({Category:d.category,Colour:d.colour,Size:d.size,Material:d.material,Design:d.desc,Budget:d.budget,'Required date':d.date}).filter(([k,v])=>v).map(([k,v])=>k+': '+v).join(' | ');if(await send('Custom',d,'#cm'))f.reset()}});
$('#cw').onclick=()=>{const d=Object.fromEntries(new FormData($('#cf')));if(!S.wa){alert('WhatsApp number is not set yet.');return}open(wa(S.tpl_custom+'\n'+Object.entries(d).filter(([k,v])=>v).map(([k,v])=>k+': '+v).join('\n')),'_blank','noopener')};
['#q','#fc','#so'].forEach(s=>$(s).addEventListener('input',()=>{sh=12;rShop()}));$('#lm').onclick=()=>{sh+=12;rShop()};
$('#cb').onclick=()=>{rCart();$('#cd').showModal()};$('#wb').onclick=()=>{$('#q').value='';location.hash='#shop'};
addEventListener('hashchange',route);
(async()=>{$('#home').innerHTML='<p class="ld">Loading…</p>';$('#home').classList.add('on');await load();rPages();route()})();
