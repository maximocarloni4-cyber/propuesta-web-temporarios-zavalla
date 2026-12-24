/* Lógica común sin estilo: pedido, guardados y WhatsApp. El diseño vive en sitio.css y sitio.js */
window.F=(()=>{const S=window.NEG,$=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],K=S.id+'.';
const lee=k=>{try{return JSON.parse(localStorage.getItem(K+k))||[]}catch(e){return[]}},pone=(k,v)=>{try{localStorage.setItem(K+k,JSON.stringify(v))}catch(e){}};
const by=id=>S.items.find(i=>i.id===id),pesos=n=>'$'+Math.round(n).toLocaleString('es-AR'),esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
let fav=lee('fav').filter(by),ped=lee('ped2').filter(x=>by(x.id));const oy=[];
const wa=t=>'https://wa.me/'+S.wa+'?text='+encodeURIComponent(t.replace(/\n[^\n:•]+: ?(?=\n|$)/g,''));
const F={S,$,$$,by,pesos,esc,wa,img:k=>k==='foto'?'../assets/foto.webp':'../assets/ej/'+k+'.webp',url:id=>S.pre+id+'.html',
 get fav(){return fav},get ped(){return ped},n:()=>ped.reduce((a,x)=>a+x.q,0),total:()=>ped.reduce((a,x)=>a+x.q*by(x.id).p,0),
 cambio(f){oy.push(f);f()},emite(){pone('fav',fav);pone('ped2',ped);$$('[data-nped]').forEach(e=>{const n=F.n();e.textContent=n;e.classList.toggle('cero',!n)});$$('[data-nfav]').forEach(e=>{e.textContent=fav.length;e.classList.toggle('cero',!fav.length)});$$('[data-fav]').forEach(b=>b.setAttribute('aria-pressed',fav.includes(b.dataset.fav)));oy.forEach(f=>f())},
 sumar(id,o='',q=1){const x=ped.find(x=>x.id===id&&x.o===o);if(x)x.q=S.unico?1:x.q+q;else ped.push({id,o,q});F.emite()},
 cant(id,o,q){const x=ped.find(x=>x.id===id&&x.o===o);if(!x)return;x.q=q;if(q<1)ped=ped.filter(y=>y!==x);F.emite()},vacia(){ped=[];F.emite()},
 lineas:()=>ped.map(x=>'• '+(S.unico?'':x.q+' x ')+by(x.id).n+(x.o?' ('+x.o+')':'')).join('\n'),
 aviso(t){let a=$('.aviso');if(!a){a=document.createElement('div');a.className='aviso';a.setAttribute('role','status');document.body.append(a)}a.textContent=t;a.classList.add('on');clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('on'),1900)},
 val:g=>{const b=$('[aria-pressed=true]',g);return b?b.dataset.v??b.textContent.trim():''},
 rango(i,f){const u=()=>{i.style.setProperty('--p',(i.value-i.min)/(i.max-i.min)*100+'%');f(+i.value)};i.addEventListener('input',u);u()},
 dias(n,cerrado=[]){const r=[];for(let d=new Date();r.length<n;d.setDate(d.getDate()+1))if(!cerrado.includes(d.getDay())&&!/^(25-12|1-1)$/.test(d.getDate()+'-'+(d.getMonth()+1)))r.push(new Date(d));return r},
 iso:(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},
 fecha:d=>d.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'})};
document.addEventListener('click',e=>{const t=e.target.closest('button,[data-ir]');if(!t)return;const d=t.dataset;
 const g=t.closest('[data-g]');if(g&&t.hasAttribute('aria-pressed')){if(g.dataset.g==='varios')t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')!=='true');else $$('[aria-pressed]',g).forEach(x=>x.setAttribute('aria-pressed',x===t));g.dispatchEvent(new CustomEvent('elige',{bubbles:true,detail:t.dataset.v??t.textContent.trim()}))}
 if(d.fav!==undefined){fav=fav.includes(d.fav)?fav.filter(x=>x!==d.fav):[...fav,d.fav];F.emite();F.aviso(by(d.fav).n+(fav.includes(d.fav)?': guardado':': quitado de guardados'))}
 if(d.sumar!==undefined){const c=t.closest('[data-prod]'),s=c&&$('select[data-op]',c),b=c&&$('[data-op] [aria-pressed=true]',c),q=c&&$('[data-q]',c);F.sumar(d.sumar,s?s.value:b?b.textContent.trim():'',q?+q.value||1:1);F.aviso(by(d.sumar).n+': '+(S.sumado||'sumado al pedido'))}
 if(d.mas!==undefined||d.menos!==undefined){const[id,o]=(d.mas??d.menos).split('|'),x=ped.find(x=>x.id===id&&x.o===o);if(x)F.cant(id,o,x.q+(d.mas!==undefined?1:-1))}
 if(d.borra!==undefined){const[id,o]=d.borra.split('|');F.cant(id,o,0)}
 if(d.abre){const x=$(d.abre);x.showModal?x.showModal():x.hidden=!x.hidden;t.setAttribute('aria-expanded',true)}
 if(d.cierra!==undefined)t.closest('dialog').close()});
document.addEventListener('click',e=>{if(e.target.matches('dialog[open]')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
document.addEventListener('DOMContentLoaded',()=>F.emite());return F})();
