/* Interacciones: menú, filtros, lista de pedido, armador y aparición suave */
(function(){
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
document.documentElement.classList.add('js');
const C=window.COMERCIO;
const wa=t=>'https://wa.me/'+C.wa+'?text='+encodeURIComponent(t);
const bg=$('.burger');
if(bg){const h=$('.hdr'),set=o=>{h.classList.toggle('menu-open',o);bg.setAttribute('aria-expanded',o)};
 bg.onclick=()=>set(!h.classList.contains('menu-open'));$$('.nav a').forEach(a=>a.onclick=()=>set(false));
 addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});}
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(e=>io.observe(e))}else $$('.rv').forEach(e=>e.classList.add('in'));

// fotos del destacado
const th=$('.thumbs');if(th)th.onclick=e=>{const b=e.target.closest('button');if(!b)return;$('.dest .big').src=$('img',b).src;$$('button',th).forEach(x=>x.setAttribute('aria-pressed',x===b))};

// filtros por categoría
const fb=$('.filt');
if(fb)fb.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',fb).forEach(x=>x.setAttribute('aria-pressed',x===b));
 $$('[data-cat]').forEach(i=>i.hidden=!!b.dataset.f&&i.dataset.cat!==b.dataset.f)};

// lista de pedido
const L=$('.lista');
if(L){const m=new Map(),ul=$('ul',L),em=$('.vacia',L),go=$('.enviar',L),live=$('.live',L);
 const draw=()=>{ul.innerHTML='';m.forEach((q,k)=>{const li=document.createElement('li'),s=document.createElement('span');s.textContent=k;
   const d=document.createElement('div');d.className='qty';
   const mk=(t,l,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label',l+' '+k);b.onclick=f;return b};
   const n=document.createElement('b');n.textContent=q;
   d.append(mk('–','Quitar uno de',()=>{q>1?m.set(k,q-1):m.delete(k);draw()}));
   if(!C.unico)d.append(n,mk('+','Sumar uno de',()=>{m.set(k,q+1);draw()}));
   li.append(s,d);ul.append(li)});
  em.hidden=m.size>0;go.hidden=!m.size;
  const ex=$$('.chips',L).map(g=>g.dataset.l+': '+$('[aria-pressed=true]',g).textContent);
  go.href=wa([C.listaMsg,...[...m].map(([k,q])=>'• '+(C.unico?'':q+' x ')+k),...ex].join('\n'))};
 $$('[data-add]').forEach(b=>b.onclick=()=>{const s=b.parentNode.querySelector('select'),k=b.dataset.add+(s?' ('+s.value+')':'');
  m.set(k,C.unico?1:(m.get(k)||0)+1);draw();live.textContent=k+' agregado a tu lista';
  const t=b.textContent;b.textContent='Agregado';clearTimeout(b._t);b._t=setTimeout(()=>b.textContent=b.dataset.t||t,1200);b.dataset.t=b.dataset.t||t});
 $$('.chips',L).forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});draw()}

// armador
const F=$('.cfg form');
if(F){const val=f=>{const t=f.dataset.t;if(t==='uno'||t==='varios')return $$('[aria-pressed=true]',f).map(b=>b.textContent).join(', ');
  const i=$('input,textarea',f);if(t==='rango')return i.value+(i.dataset.u?' '+i.dataset.u:'');
  if(t==='fecha')return i.value?i.value.split('-').reverse().join('/'):'';return i.value.trim()};
 const fs=$$('[data-k]',F),by=k=>fs.find(f=>f.dataset.k===k);
 const hoy=new Date();hoy.setMinutes(hoy.getMinutes()-hoy.getTimezoneOffset());$$('input[type=date]',F).forEach(i=>i.min=hoy.toISOString().slice(0,10));
 const upd=()=>{fs.forEach(f=>{if(f.dataset.si){const[k,v]=f.dataset.si.split('=');f.hidden=!v.split('|').includes(val(by(k)))}});
  const o={},ln=[F.dataset.msg];fs.forEach(f=>{if(f.hidden)return;const v=val(f);o[f.dataset.k]=v;if(v)ln.push(f.dataset.n+': '+v);const u=$('output',f);if(u)u.textContent=v});
  const t=ln.join('\n');$('.msg').textContent=t;$('.cfg .enviar').href=wa(t);const V=$('.vis');if(V&&VIS[V.dataset.v])VIS[V.dataset.v](V,o)};
 F.onsubmit=e=>e.preventDefault();F.oninput=upd;
 F.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;const f=b.closest('[data-k]');
  if(f.dataset.t==='uno')$$('.chip',f).forEach(x=>x.setAttribute('aria-pressed',x===b));else b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');upd()};
 $$('[data-pick]').forEach(a=>a.addEventListener('click',()=>{const[k,v]=a.dataset.pick.split('=');const f=by(k);if(!f)return;
  $$('.chip',f).forEach(b=>{const h=b.textContent===v;if(f.dataset.t==='uno')b.setAttribute('aria-pressed',h);else if(h)b.setAttribute('aria-pressed','true')});upd()}));
 var VIS={
  torta(V,o){const n=+o.pisos[0]||1,c={'Blanco':'#FFFFFF','Rosa':'#F3A9BC','Verde agua':'#A9D8C6','Celeste':'#A9CDEB','Chocolate':'#6A4030'}[o.color]||'#fff';let s='',y=250;
   for(let i=0;i<n;i++){const w=220-i*56,h=66;y-=h;s+=`<rect x="${160-w/2}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}" stroke="#4a3a3a" stroke-width="2"/><path d="M${160-w/2} ${y+18}`+Array.from({length:Math.round(w/20)},()=>`q${w/Math.round(w/20)/2} 16 ${w/Math.round(w/20)} 0`).join('')+`" fill="none" stroke="#4a3a3a" stroke-width="2" opacity=".5"/>`}
   s+=`<path d="M160 ${y}v-26" stroke="#4a3a3a" stroke-width="3"/><path d="M160 ${y-44}q10 12 0 20q-10-8 0-20" fill="#E9A23B"/><path d="M36 250H284M160 250v26M104 278H216" stroke="#4a3a3a" stroke-width="4" stroke-linecap="round"/>`;
   V.innerHTML=`<svg viewBox="0 0 320 290" role="img" aria-label="Dibujo de la torta">${s}</svg><p>Dibujo orientativo, ${o.porciones}</p>`},
  mueble(V,o){const w=parseInt(o.ancho),h=parseInt(o.alto),k=Math.min(230/w,190/h),W=w*k,H=h*k,x=170-W/2,y=225-H;const st='fill="none" stroke="currentColor" stroke-width="2.5"';let s=`<rect x="${x}" y="${y}" width="${W}" height="${H}" ${st}/>`;
   const ti=o.mueble,v=n=>{for(let i=1;i<n;i++)s+=`<path d="M${x+W*i/n} ${y}v${H}" ${st}/>`},z=n=>{for(let i=1;i<n;i++)s+=`<path d="M${x} ${y+H*i/n}h${W}" ${st}/>`};
   if(ti==='Placard'){const n=Math.max(2,Math.round(w/60));v(n)}else if(ti==='Biblioteca'){v(Math.max(1,Math.round(w/80)));z(Math.max(2,Math.round(h/35)))}
   else if(ti==='Mesa'||ti==='Escritorio'){s=`<path d="M${x} ${y+5}h${W}" fill="none" stroke="currentColor" stroke-width="9"/><path d="M${x+8} ${y+8}V225M${x+W-8} ${y+8}V225" ${st}/>`;if(ti==='Escritorio')s+=`<rect x="${x+W*.64}" y="${y+10}" width="${W*.36-10}" height="${H*.4}" ${st}/>`}
   else{v(Math.max(2,Math.round(w/50)));z(2)}
   s+=`<g style="stroke:var(--accent-t)" stroke-width="1.8"><path d="M${x} 246h${W}M${x} 240v12M${x+W} 240v12M${x-18} ${y}v${H}M${x-24} ${y}h12M${x-24} 225h12"/></g><g style="fill:var(--accent-t)" font-size="14" font-weight="700" text-anchor="middle"><text x="170" y="268">${w} cm</text><text transform="translate(${x-26} ${y+H/2}) rotate(-90)">${h} cm</text></g>`;
   V.innerHTML=`<svg viewBox="0 0 340 276" role="img" aria-label="${ti} de ${w} por ${h} cm">${s}</svg><p>Esquema orientativo, se ajusta con el plano</p>`},
  cupo(V,o){let s='';for(let i=0;i<8;i++){const x=28+(i%4)*72,y=20+(i>>2)*122;s+=`<rect x="${x}" y="${y}" width="48" height="104" rx="8" style="fill:${i?'none':'var(--accent)'};stroke:var(--accent-t)" stroke-width="2.5"/>`}
   V.innerHTML=`<svg viewBox="0 0 320 262" role="img" aria-label="Ocho lugares por clase, uno es el tuyo">${s}</svg><p>8 lugares por clase. Uno puede ser el tuyo.</p>`}};
 upd()}
})();
