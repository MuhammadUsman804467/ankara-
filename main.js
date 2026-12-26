function load(){try{return JSON.parse(localStorage.cart||'{}')}catch{return {}}}

const S={},$=id=>document.getElementById(id)||(S[id]??=document.createElement(id=='q'?'input':'div')),base='https://www.kmumehmetusta.com/api/media/file/';
let en=false,tab=0;
[['testi-kebabi-1-1140x815','Testi Kebabı','Testi kebab, sealed in clay','1.100'],['aksaray-bicak-arasi-kmu-kardesler-1-1-900x570','Bıçak Arası','Hand-cut meat pide','550'],['aksaray-kahvalti-1-1','Serpme Kahvaltı','Spread breakfast, per person','600']].forEach(([f,tr,e,p])=>$('d').insertAdjacentHTML('beforeend',`<article class="dish"><img src="${base+f}.webp" alt="${tr}" loading="lazy"><h3 data-en="${e}">${tr}</h3><p>${p} ₺</p></article>`));
const P=s=>s.split(';').map(r=>r.split('|'));
const menu=[['Izgara ve kebap','Grill and kebab',P('testi-kebabi-1-1140x815|Testi Kebabı|Clay pot kebab|1100;adana-kebap-1|Adana Kebap|Adana kebab|750;beyti-1|Beyti|Beyti|850;pirzola-1|Pirzola|Lamb chops|1100;kuzu-lokum-1|Kuzu Lokum|Lamb tenderloin|1600;firin-kebabi-1|Fırın Kebabı|Oven lamb|850;sutlu-et-sis-1-1140x815|Sütlü Et Şiş|Milk-marinated skewer|900;karisik-izgara-aksaray-2022-1-1-1024x570|Karışık Izgara (2)|Mixed grill for two|3500')],
['Pide ve çorba','Pide and soup',P('aksaray-bicak-arasi-kmu-kardesler-1-1-900x570|Bıçak Arası|Hand-cut meat pide|550;etli-ekmek-1|Etli Ekmek|Etli ekmek|500;lahmacun-1-1140x815|Lahmacun|Lahmacun|300;bamya-corbasi-1|Bamya Çorbası|Okra soup|400;mercimek-corbasi-1-1140x815|Mercimek Çorbası|Lentil soup|250')],
['Tatlı ve kahvaltı','Sweets and breakfast',P('k-nefe-kmu-mehmet-usta|Künefe|Künefe|380;kabak-tatl-s--kmu-mehmet-usta|Kabak Tatlısı|Pumpkin dessert|350;kremal-s-tla--kmu-mehmet-usta|Sütlaç|Rice pudding|250;aksaray-kahvalti-1-1|Serpme Kahvaltı|Spread breakfast|600')]];
const all=menu.flatMap(m=>m[2]),cart=load(),tl=n=>n.toLocaleString('tr-TR')+' ₺';
function draw(){
const q=$('q').value.toLocaleLowerCase('tr');
$('tabs').innerHTML=menu.map((m,i)=>`<button aria-pressed="${i==tab}" onclick="tab=${i};$('q').value='';draw()">${m[en?1:0]}</button>`).join('');
$('list').innerHTML=(q?all.filter(x=>(x[1]+' '+x[2]).toLocaleLowerCase('tr').includes(q)):menu[tab][2]).map(x=>`<li><img src="${base+x[0]}.webp" alt="${x[1]}" loading="lazy"><h3>${x[en?2:1]}</h3><b>${tl(+x[3])}</b><button onclick="add(${all.indexOf(x)},1)">${en?'Add':'Ekle'}</button></li>`).join('')||(en?'No dish found':'Yemek bulunamadı');
basket()}
function add(i,d){cart[i]=(cart[i]||0)+d;if(cart[i]<1)delete cart[i];basket()}
function basket(){
try{localStorage.cart=JSON.stringify(cart)}catch{}
const e=Object.entries(cart),sum=e.reduce((s,[i,n])=>s+all[i][3]*n,0),count=e.reduce((s,x)=>s+x[1],0);
$('cartbtn').textContent=(en?'My table':'Soframız')+' ('+count+')';
const text=e.map(([i,n])=>n+' x '+all[i][1]).join('\n');
$('cart').innerHTML=`<button onclick="$('cart').classList.remove('on')">×</button><h2>${en?'My table':'Soframız'}</h2>`+e.map(([i,n])=>`<p>${all[i][en?2:1]} × ${n} <button onclick="add(${i},-1)">−</button> <button onclick="add(${i},1)">+</button></p>`).join('')+`<h3>${tl(sum)}</h3>`+(count?`<a class="btn" href="https://wa.me/905353729235?text=${encodeURIComponent('Sipariş talebi:\n'+text+'\nToplam: '+tl(sum))}">${en?'Send on WhatsApp':'WhatsApp’tan gönder'}</a>`:`<p>${en?'Add dishes from the menu.':'Menüden yemek ekleyin.'}</p>`)}
$('q').oninput=draw;$('cartbtn').onclick=()=>$('cart').classList.add('on');
draw();
$('lang').onclick=()=>{en=!en;document.documentElement.lang=en?'en':'tr';document.querySelectorAll('[data-en]').forEach(el=>{el.dataset.tr??=el.textContent;el.textContent=en?el.dataset.en:el.dataset.tr});$('lang').textContent=en?'Türkçe':'English';draw();status();try{localStorage.lang=en?'en':'tr'}catch{}};
[1,2,3,4,5].map(n=>`kmu-restoran-aksaray-${n}-1-1`).concat('kmu-restoran-aksaray-6-1-3','kmu-restoran-aksaray-8-1-1','kmu-restoran-aksaray-10-1-1','karisik-izgara-aksaray-2022-1-1-1024x570').forEach(n=>{const i=new Image();i.loading='lazy';i.alt='KMU Mehmet Usta';i.src=base+n+'.webp';i.tabIndex=0;i.onclick=()=>{cur=[...$('g').children].indexOf(i);$('box').firstChild.src=i.src;$('box').showModal()};i.onkeydown=e=>e.key=='Enter'&&i.click();$('g').append(i)});
$('f').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);location.href='https://wa.me/905353729235?text='+encodeURIComponent(`Rezervasyon talebi: ${d.get('n')}, ${d.get('p')} kişi, ${d.get('d')} saat ${d.get('t')}`)};
if(matchMedia('(prefers-reduced-motion:reduce)').matches)$('bg').pause();

let cur=0;
$('arrows').onclick=e=>{const s=e.target.dataset.s;if(s===undefined)return;if(s=='0')return $('box').close();const a=$('g').children;cur=(cur+ +s+a.length)%a.length;$('box').firstChild.src=a[cur].src};
function status(){const h=+new Intl.DateTimeFormat('en-GB',{hour:'numeric',hourCycle:'h23',timeZone:'Europe/Istanbul'}).format(new Date()),o=h>=9&&h<22;$('open').textContent=o?(en?'● Open now until 22:00':'● Şu an açık, 22.00’ye kadar'):(en?'○ Closed now, opens 09:00':'○ Şu an kapalı, 09.00’da açılır')}
status();
addEventListener('scroll',()=>{$('prog').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%';document.querySelector('nav').classList.toggle('small',scrollY>60)},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
document.querySelectorAll('section h2,.dish').forEach(x=>{x.classList.add('rv');io.observe(x)});
document.querySelectorAll('[data-n]').forEach(b=>{const n=+b.dataset.n,t0=performance.now();(function f(t){const k=Math.max(0,Math.min(1,(t-t0)/1500));b.textContent=n<10?(n*k).toFixed(1):Math.round(n*k).toLocaleString('tr-TR');if(k<1)requestAnimationFrame(f)})(t0)});
const c=$('embers'),x=c.getContext('2d'),E=Array.from({length:45},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2+.5,s:Math.random()*.0015+.0005}));
(function f(){if(c.width!=innerWidth||c.height!=innerHeight){c.width=innerWidth;c.height=innerHeight}x.clearRect(0,0,c.width,c.height);for(const e of E){e.y-=e.s;if(e.y<0)e.y=1;x.fillStyle=`rgba(255,${130+e.r*30},50,${e.y*.8})`;x.beginPath();x.arc(e.x*c.width+Math.sin(e.y*20)*8,e.y*c.height,e.r,0,7);x.fill()}requestAnimationFrame(f)})();
try{if(localStorage.lang=='en')$('lang').click()}catch{}

const nv=document.querySelector('nav');
nv.querySelector('strong').insertAdjacentHTML('afterend','<button id="burger" aria-label="Menu">☰</button>');
$('burger').onclick=()=>nv.classList.toggle('open');
document.body.insertAdjacentHTML('beforeend','<button id="top" aria-label="Back to top">↑</button>');
$('top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>$('top').style.display=scrollY>500?'block':'none',{passive:true});

if(document.getElementById('list')){
let fav=[];try{fav=JSON.parse(localStorage.fav||'[]')}catch{}
$('q').insertAdjacentHTML('afterend','<div id="tools"><select id="sort" aria-label="Sort"><option value="">Sıralama / Sort</option><option value="1">₺ ↑</option><option value="-1">₺ ↓</option></select><button id="onlyfav" aria-pressed="false">♥ Favoriler / Favourites</button><input id="budget" type="number" min="0" step="500" placeholder="Bütçe / Budget ₺"><button id="share">Paylaş / Share</button></div>');
let favs=false;
const base_draw=draw;
draw=()=>{base_draw();
const L=$('list'),max=+$('budget').value,s=+$('sort').value;
if(favs||max||s){
let ids=all.map((x,i)=>i).filter(i=>(!favs||fav.includes(i))&&(!max||+all[i][3]<=max));
const q=$('q').value.toLocaleLowerCase('tr');if(q)ids=ids.filter(i=>(all[i][1]+' '+all[i][2]).toLocaleLowerCase('tr').includes(q));
if(s)ids.sort((a,b)=>s*(all[a][3]-all[b][3]));
L.innerHTML=ids.map(i=>{const x=all[i];return `<li><img src="${base+x[0]}.webp" alt="${x[1]}" loading="lazy"><h3>${x[en?2:1]}</h3><b>${tl(+x[3])}</b><button onclick="add(${i},1)">${en?'Add':'Ekle'}</button></li>`}).join('')||(en?'No dish found':'Yemek bulunamadı')}
L.querySelectorAll('li').forEach(li=>{const i=all.findIndex(x=>x[1]==li.querySelector('img').alt),b=document.createElement('button');b.textContent=fav.includes(i)?'♥':'♡';b.setAttribute('aria-label','Favourite '+all[i][1]);b.onclick=()=>{fav=fav.includes(i)?fav.filter(n=>n!=i):[...fav,i];try{localStorage.fav=JSON.stringify(fav)}catch{}draw()};li.append(b)})};
$('q').oninput=()=>draw();$('sort').onchange=draw;$('budget').oninput=draw;
$('onlyfav').onclick=e=>{favs=!favs;e.target.setAttribute('aria-pressed',favs);draw()};
$('share').onclick=()=>navigator.share?navigator.share({title:document.title,url:location.href}):navigator.clipboard?.writeText(location.href);
draw()}
const ld=document.createElement('script');ld.type='application/ld+json';ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Restaurant',name:'KMU Mehmet Usta',telephone:'+905353729235',address:'Taşpazar Mah., 854. Sok. No:7, Aksaray',servesCuisine:'Turkish'});document.head.append(ld);
