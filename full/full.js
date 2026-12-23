/* Full: selección guardada, armador paso a paso y utilidades. window.S trae los datos del comercio */
(function(){
const S=window.S,$=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const F=window.F={S,$,$$,quieto:matchMedia('(prefers-reduced-motion: reduce)').matches};
const nf=n=>Math.round(n).toLocaleString('es-AR');
F.pesos=n=>'$'+nf(n);F.wa=t=>'https://wa.me/'+S.wa+'?text='+encodeURIComponent(t);
F.by=id=>S.items.find(i=>i.id===id)||(S.fuera||[]).find(i=>i.id===id)||S.items[0];F.hay=l=>{const v=l.map(x=>x[0]).filter(id=>S.items.some(i=>i.id===id));return v.length?v:[S.items[0].id]};F.ix=b=>[...b.parentNode.children].indexOf(b);
F.url=id=>F.by(id).u||'producto-'+id+'.html';F.armar=S.armar||'armar.html';F.img=k=>/[/:]/.test(k)?k:k==='foto'?'../assets/foto.webp':'../assets/ej/'+k+'.webp';
F.precio=i=>i.p?(i.usd?'USD ':'$')+nf(i.p):'Consultar precio';
F.grupo=(g,cb)=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!g.contains(b))return;$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));cb(b)});
F.fecha=d=>d.toLocaleDateString('es-AR',{day:'numeric',month:'long'});
// ---- selección ----
const K='sel.'+S.id;let L=[];try{L=JSON.parse(localStorage.getItem(K))||[]}catch(e){}
L=L.filter(x=>S.items.some(i=>i.id===x.id));
const save=()=>{try{localStorage.setItem(K,JSON.stringify(L))}catch(e){}draw()};
F.sumar=(id,o='')=>{const x=L.find(x=>x.id===id&&x.o===o);if(x){if(S.lista.q)x.q++}else L.push({id,o,q:1});save();const b=$('.sel b');if(b){b.classList.remove('pum');void b.offsetWidth;b.classList.add('pum')}};
F.lista=()=>L;
const caj=$('.cajon'),abrir=v=>{document.body.classList.toggle('abierto',v);$('.sel').setAttribute('aria-expanded',v);if(v)$('.cajon .x').focus();else $('.sel').focus()};F.abrir=abrir;
function draw(){const n=L.reduce((a,x)=>a+x.q,0);$('.sel b').textContent=n;const ul=$('.cajon ul');ul.innerHTML='';
 L.forEach((x,k)=>{const i=F.by(x.id),li=document.createElement('li');li.innerHTML=`<img src="${F.img(i.i)}" alt=""><div><b>${i.n}</b><small>${x.o?x.o+'. ':''}${F.precio(i)}</small></div><div class="qty"><button type="button" data-m="${k}" aria-label="Quitar ${i.n}">${S.lista.q&&x.q>1?'–':'×'}</button>${S.lista.q?`<b>${x.q}</b><button type="button" data-s="${k}" aria-label="Sumar ${i.n}">+</button>`:''}</div>`;ul.append(li)});
 $('.cajon .vac').hidden=!!L.length;$('.cajon .pie').hidden=!L.length;
 const t=L.reduce((a,x)=>a+x.q*F.by(x.id).p,0),T=$('.cajon .tot');T.hidden=!S.lista.q;$('b',T).textContent=F.pesos(t);
 $('.cajon .enviar').href=F.wa(S.lista.msg+'\n'+L.map(x=>'• '+(S.lista.q?x.q+' x ':'')+F.by(x.id).n+(x.o?' ('+x.o+')':'')).join('\n')+(S.lista.q?'\nTotal de referencia: '+F.pesos(t):''))}
draw();$('.sel').onclick=()=>abrir(true);$('.telon').onclick=()=>abrir(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('abierto'))abrir(false)});
document.addEventListener('click',e=>{const x=e.target.closest('.cajon .x,[data-m],[data-s],[data-sumar]');if(!x)return;
 if(x.matches('.x'))return abrir(false);
 if('m'in x.dataset){const i=+x.dataset.m;L[i].q>1?L[i].q--:L.splice(i,1);return save()}
 if('s'in x.dataset){L[+x.dataset.s].q++;return save()}
 const o=x.dataset.op||$('.datos [data-ops] [aria-pressed=true]')?.textContent||'';F.sumar(x.dataset.sumar,o);
 const t=x.dataset.t||(x.dataset.t=x.textContent);x.textContent='Listo, sumado';clearTimeout(x._t);x._t=setTimeout(()=>x.textContent=t,1300);$('.vivo').textContent=F.by(x.dataset.sumar).n+' sumado a '+S.lista.t.toLowerCase()});
$$('[data-ops]').forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(b)$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b))});
// ordenar catálogo
const or=$('#orden');if(or){const c=$('.cat'),base=$$('.prod',c);or.onchange=()=>{const v=or.value;[...base].sort((a,b)=>v?(a.dataset.p-b.dataset.p)*(v==='menor'?1:-1):0).forEach(n=>c.append(n))}}
// ---- armador paso a paso ----
const W=$('.pasos');
if(W&&S.form){const v={},fs=S.form.f;fs.forEach(f=>v[f.k]=f.t==='uno'?f.o[f.v||0]:f.t==='varios'?(f.v||[]).map(i=>f.o[i]):f.t==='rango'?f.v:'');
 const q=new URLSearchParams(location.search);const aho=(f,x)=>f.b?Object.keys(f.b).find(k=>f.b[k]===x)||x:x;q.forEach((x,k)=>{const f=fs.find(f=>f.k===k);if(!f)return;x=x.split('|').map(y=>aho(f,y)).join('|');if(f.t==='uno'&&f.o.includes(x))v[k]=x;else if(f.t==='varios')v[k]=x.split('|').filter(y=>f.o.includes(y));else if(f.t==='rango')v[k]=Math.min(f.max,Math.max(f.min,+x||f.v));else if(f.t!=='uno')v[k]=x});
 const ok=f=>{if(!f.si)return true;const[a,b]=f.si.split('=');return b.split('|').includes(v[a])};
 const grupos=()=>{const g=[];fs.filter(ok).forEach(f=>{const u=g.at(-1),c=f.t==='uno'||f.t==='varios'?'':f.t==='fecha'?'':f.t;if(c&&u&&u.c===c)u.f.push(f);else g.push({c,f:[f]})});return g};
 let n=0;const hoy=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
 const tx=f=>{const x=v[f.k];return f.t==='varios'?x.join(', '):f.t==='rango'?x+(f.u?' '+f.u:''):f.t==='fecha'&&x?x.split('-').reverse().join('/'):x};
 const foto=t=>{const i=S.items.find(i=>i.n===t);return i?`<img src="${F.img(i.i)}" alt="">`:''};
 const campo=f=>f.t==='uno'||f.t==='varios'?`<div class="ops" data-k="${f.k}">${f.o.map(o=>`<button type="button" class="op" aria-pressed="${f.t==='uno'?v[f.k]===o:v[f.k].includes(o)}">${foto(o)}<span>${o}</span></button>`).join('')}</div>`
  :f.t==='rango'?`<div class="campo"><div class="rng"><label class="lbl" for="w-${f.k}">${f.n}</label><output>${tx(f)}</output></div><input type="range" id="w-${f.k}" data-k="${f.k}" min="${f.min}" max="${f.max}" step="${/cm|m²/.test(f.u)?5:1}" value="${v[f.k]}"></div>`
  :`<div class="campo"><label class="lbl" for="w-${f.k}">${f.n}</label><input id="w-${f.k}" data-k="${f.k}" type="${f.t==='fecha'?'date':'text'}" ${f.t==='fecha'?`min="${hoy}"`:`placeholder="${f.ph}"`}></div>`;
 const res=()=>{const a=fs.filter(f=>ok(f)&&tx(f)!=='');$('.res ul').innerHTML='';a.forEach(f=>{const li=document.createElement('li'),s=document.createElement('span'),b=document.createElement('b');s.textContent=f.n.replace(/[¿?]/g,'');b.textContent=tx(f);li.append(s,b);$('.res ul').append(li)});
  const el=S.items.filter(i=>a.some(f=>[].concat(v[f.k]).includes(i.n))),t=el.reduce((s,i)=>s+i.p,0),e=$('.res .est');e.hidden=!t;if(t)e.textContent='Desde '+F.pesos(t)+' (precio de ejemplo)';
  $('.res .enviar').href=F.wa(S.form.msg+'\n'+a.map(f=>f.n.replace(/[¿?]/g,'')+': '+tx(f)).join('\n'));const ori=f=>x=>f.b?f.b[x]||x:x;if(window.VISTA)VISTA(Object.fromEntries(fs.map(f=>[f.k,Array.isArray(v[f.k])?v[f.k].map(ori(f)):ori(f)(v[f.k])])),$('.res .vista'))};
 const pinta=foco=>{const g=grupos(),fin=n>=g.length;n=Math.min(n,g.length);$('.avance i').style.width=(fin?100:n/g.length*100)+'%';$('.pasos .nro').textContent=fin?'Listo':`Paso ${n+1} de ${g.length}`;
  const p=document.createElement('div');p.className='paso';p.innerHTML=fin?`<h2 tabindex="-1">Tu mensaje está listo</h2><p class="lead">Revisá el resumen y mandalo. Se abre WhatsApp con todo escrito; no se envía hasta que toques enviar.</p>`:`<h2 tabindex="-1">${g[n].f.length>1?(g[n].c==='rango'?'Ajustá los números':'Últimos datos'):g[n].f[0].n}</h2>`+g[n].f.map(campo).join('');
  $('.paso').replaceWith(p);$$('input[data-k]',p).forEach(i=>{if(i.type!=='range')i.value=v[i.dataset.k]});$('.atras').style.visibility=n?'visible':'hidden';$('.sigue').hidden=fin;if(foco)$('h2',p).focus();res()};
 W.addEventListener('click',e=>{const o=e.target.closest('.op');if(o){const k=o.parentNode.dataset.k,f=fs.find(f=>f.k===k),t=$('span',o).textContent;if(f.t==='uno'){v[k]=t;$$('.op',o.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===o))}else{const i=v[k].indexOf(t);i<0?v[k].push(t):v[k].splice(i,1);o.setAttribute('aria-pressed',i<0)}res()}
  if(e.target.closest('.sigue')){n++;pinta(1)}if(e.target.closest('.atras')){n--;pinta(1)}});
 W.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;const f=fs.find(f=>f.k===k);v[k]=f.t==='rango'?+e.target.value:e.target.value;const u=$('output',e.target.parentNode);if(u&&f.t==='rango')u.textContent=tx(f);res()});
 pinta()}
// progreso de scroll 0..1 en --p para [data-p]
const ps=$$('[data-p]').filter(e=>!e.closest('.cat'));if(ps.length){let t=0;const u=()=>{t=0;ps.forEach(e=>{const r=e.getBoundingClientRect(),d=r.height-innerHeight,p=d>40?-r.top/d:(innerHeight-r.top)/(innerHeight+r.height);const x=Math.min(1,Math.max(0,p));e.style.setProperty('--p',x.toFixed(4));e.dispatchEvent(new CustomEvent('avance',{detail:x}))})};addEventListener('scroll',()=>{t=t||requestAnimationFrame(u)},{passive:true});addEventListener('resize',u);requestAnimationFrame(u)}
})();
