(function(){
const w=window,d=document,cuerpo=d.body;
w.$=s=>d.querySelector(s);
w.$$=s=>d.querySelectorAll(s);
w.alCargar=fn=>d.readyState==='(function(){
const w=window,d=document,cuerpo=d.body;
w.$=s=>d.querySelector(s);
w.$$=s=>d.querySelectorAll(s);
w.alCargar=fn=>d.readyState==='complete'?fn():addEventListener('load',fn);
w.DATOS=fetch('datos.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const archivoActual=decodeURIComponent(location.pathname.split('/').pop()||'').toLowerCase();
const esInicio=cuerpo.dataset.menu==='inicio';
const raiz=esInicio?'':'index.html';
const enlace=u=>u.charAt(0)==='#'?raiz+u:u;

let tEl,tT;
w.toast=t=>{
 if(!tEl){tEl=d.createElement('div');tEl.className='toast';tEl.setAttribute('role','status');d.body.appendChild(tEl)}
 tEl.textContent=t;tEl.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>tEl.classList.remove('on'),2400);
};

const estiloExtra=d.createElement('style');
estiloExtra.textContent=`

.psp{position:fixed;left:1.2rem;bottom:1.2rem;z-index:90;font-family:inherit}
.psp-btn{display:flex;align-items:center;gap:.65rem;padding:.72rem 1.2rem;background:linear-gradient(145deg,#3d0811,#691220);color:#f3e5ab;border:1px solid rgba(212,175,55,.45);font-size:.72rem;letter-spacing:.09em;font-weight:700;box-shadow:0 12px 30px -10px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.15);cursor:pointer;border-radius:30px;transition:transform .25s ease,box-shadow .25s ease}
.psp-btn:hover{transform:translateY(-2px);box-shadow:0 16px 36px -8px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.25)}
.psp-btn i{font-size:.95rem;color:#d4af37}


.psp-pop{
 position:absolute;left:0;bottom:calc(100% + .9rem);
 width:min(650px,94vw);
 height:460px;max-height:76vh;
 perspective:1800px;
 opacity:0;pointer-events:none;
 transform:translateY(16px) scale(.95);
 transform-origin:bottom left;
 transition:opacity .35s ease,transform .35s cubic-bezier(0.16,1,0.3,1);
}
.psp.open .psp-pop{opacity:1;pointer-events:auto;transform:translateY(0) scale(1)}


.psp-libro{
 position:relative;width:100%;height:100%;
 display:grid;grid-template-columns:1fr 1.15fr;
 transform-style:preserve-3d;
 filter:drop-shadow(0 28px 45px rgba(0,0,0,.48));
}


.psp-tapa-wrap{
 position:relative;width:100%;height:100%;
 transform-style:preserve-3d;
 transform-origin:right center;
 transform:rotateY(-165deg);
 transition:transform .85s cubic-bezier(0.22,1,0.36,1);
 z-index:3;
}
.psp.open .psp-tapa-wrap{transform:rotateY(0deg)}


.psp-tapa,.psp-tapa-back{
 position:absolute;inset:0;
 backface-visibility:hidden;
 border-radius:14px 3px 3px 14px;
 overflow:hidden;
}


.psp-tapa{
 background-color:#4b0b15;
 background-image:
  radial-gradient(circle at 30% 20%,rgba(255,255,255,.07),transparent 55%),
  repeating-linear-gradient(45deg,rgba(0,0,0,.06) 0px,rgba(0,0,0,.06) 1px,transparent 1px,transparent 3px),
  repeating-linear-gradient(-45deg,rgba(255,255,255,.02) 0px,rgba(255,255,255,.02) 1px,transparent 1px,transparent 3px),
  linear-gradient(155deg,#5a0e1b 0%,#3a070f 65%,#270409 100%);
 color:#e8cb7d;
 padding:1.4rem 1.1rem;
 text-align:center;
 display:flex;flex-direction:column;align-items:center;justify-content:space-between;
 border:1px solid #240408;
 box-shadow:inset 4px 0 12px rgba(255,255,255,.08),inset -6px 0 14px rgba(0,0,0,.55);
}

.psp-tapa::before{
 content:'';position:absolute;inset:10px;
 border:1.5px solid rgba(212,175,55,.55);
 border-radius:9px 2px 2px 9px;
 box-shadow:inset 0 0 0 1px rgba(0,0,0,.4),0 1px 0 rgba(255,255,255,.1);
 pointer-events:none;
}

.psp-tapa::after{
 content:'';position:absolute;top:0;bottom:0;left:14px;width:2px;
 background:linear-gradient(to right,rgba(0,0,0,.55),rgba(255,255,255,.12));
 pointer-events:none;
}

.psp-tapa-head{margin-top:.35rem;z-index:1}
.psp-marca{font-size:1.05rem;font-weight:800;letter-spacing:.16em;color:#f3d88b;text-shadow:0 1px 2px rgba(0,0,0,.75);margin:0}
.psp-marca2{font-size:.5rem;letter-spacing:.14em;color:#d6b665;text-transform:uppercase;margin:.2rem 0 0;opacity:.9}


.psp-emblema{
 position:relative;width:132px;height:132px;
 display:grid;place-items:center;
 margin:.2rem auto;z-index:1;
}
.psp-emblema img{
 width:100%;height:100%;object-fit:contain;
 border-radius:50%;
 border:2px solid rgba(212,175,55,.65);
 box-shadow:0 6px 18px rgba(0,0,0,.6),0 0 15px rgba(212,175,55,.22);
 background:#2c060c;
}
.psp-emblema svg{width:100%;height:100%;filter:drop-shadow(0 4px 8px rgba(0,0,0,.65))}

.psp-tapa-foot{margin-bottom:.35rem;z-index:1;width:100%}
.psp-nombre{
 font-size:1.25rem;font-weight:800;line-height:1.1;letter-spacing:.1em;
 color:#f5dc93;text-transform:uppercase;
 text-shadow:0 2px 3px rgba(0,0,0,.8);margin:0;
}
.psp-estrella{display:flex;align-items:center;justify-content:center;gap:.45rem;margin:.45rem 0 .35rem;color:#d4af37;font-size:.55rem}
.psp-estrella::before,.psp-estrella::after{content:'';height:1px;width:28px;background:linear-gradient(to right,transparent,#d4af37,transparent)}
.psp-lema{font-size:.52rem;letter-spacing:.18em;text-transform:uppercase;color:#e5c778;margin:0;font-weight:600}
.psp-chip{
 display:inline-flex;align-items:center;justify-content:center;
 margin-top:.55rem;width:28px;height:20px;
 border:1.5px solid #d4af37;border-radius:3px;
 position:relative;opacity:.85;
}
.psp-chip::before{content:'';position:absolute;width:10px;height:10px;border:1px solid #d4af37;border-radius:50%}

.psp-tapa-back{
 background:#efe6d5;
 transform:rotateY(180deg);
 border-right:1px solid #cbbba0;
}


.psp-pagina{
 position:relative;
 background-color:#f6efe2;
 background-image:
  radial-gradient(circle at 50% 50%,rgba(139,24,42,.035) 0%,transparent 70%),
  repeating-linear-gradient(0deg,rgba(139,24,42,.025) 0px,rgba(139,24,42,.025) 1px,transparent 1px,transparent 14px),
  repeating-linear-gradient(90deg,rgba(139,24,42,.025) 0px,rgba(139,24,42,.025) 1px,transparent 1px,transparent 14px);
 padding:1.15rem 1.15rem 1rem 1.35rem;
 border-radius:3px 14px 14px 3px;
 border:1px solid #cbbba0;
 border-left:none;
 overflow-y:auto;
 box-shadow:
  inset 18px 0 24px -14px rgba(45,10,16,.28),
  inset 0 0 0 6px #f6efe2,
  inset 0 0 0 7px rgba(105,18,32,.22),
  4px 0 0 #ebe1cf,
  5px 0 0 #c9b89c,
  8px 0 0 #e3d7c3,
  9px 0 0 #bfa988;
}


.psp-head-pag{text-align:center;margin-bottom:.75rem}
.psp-tit{
 display:inline-block;
 background:linear-gradient(90deg,#4b0b15,#6e1322,#4b0b15);
 color:#f4dca0;
 font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;font-weight:800;
 padding:.32rem 1.1rem;margin:0;
 border-radius:2px;
 box-shadow:0 2px 6px rgba(0,0,0,.18);
 border:1px solid rgba(212,175,55,.4);
}
.psp-ayuda{font-size:.63rem;color:#5a4638;margin:.4rem 0 0;font-style:italic;border-bottom:1px solid rgba(105,18,32,.2);padding-bottom:.35rem}


.psp-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:.55rem}
.psp-item{display:flex;flex-direction:column;align-items:center;gap:.28rem;font-size:.58rem;letter-spacing:.02em;text-align:center;color:#5c4a3e}
.psp-casilla{
 position:relative;width:100%;aspect-ratio:1.15/1;
 border:1.5px solid rgba(90,65,50,.35);
 background:rgba(255,253,249,.65);
 display:grid;place-items:center;
 font-size:1.05rem;color:rgba(90,65,50,.32);
 border-radius:8px;
 transition:all .3s ease;
}
.psp-ok{
 position:absolute;bottom:-.3rem;right:-.3rem;
 font-size:.48rem;background:#5e0f1c;color:#f3d88b;
 width:16px;height:16px;border-radius:50%;
 display:grid;place-items:center;
 opacity:0;transform:scale(.3) rotate(-25deg);
 transition:all .3s cubic-bezier(0.34,1.56,0.64,1);
 border:1px solid #d4af37;
}

.psp-item.on .psp-casilla{
 border-color:#691220;
 background:radial-gradient(circle,rgba(105,18,32,.09) 0%,rgba(255,252,245,.9) 75%);
 color:#691220;
 box-shadow:inset 0 0 0 2px rgba(105,18,32,.15);
 animation:estamparSello .45s cubic-bezier(0.22,1,0.36,1);
}
.psp-item.on .psp-casilla i:first-child{transform:rotate(-6deg) scale(1.08)}
.psp-item.on span{color:#4b0b15;font-weight:700}
.psp-item.on .psp-ok{opacity:1;transform:scale(1) rotate(0deg)}

@keyframes estamparSello{
 0%{transform:scale(1.35) rotate(-10deg);opacity:.4}
 60%{transform:scale(.94) rotate(2deg);opacity:1}
 100%{transform:scale(1) rotate(0deg)}
}


.psp-pie{
 margin-top:.85rem;padding-top:.65rem;
 border-top:1px dashed rgba(105,18,32,.3);
 display:flex;align-items:center;justify-content:space-between;gap:.6rem;
}
.psp-frase{
 background:#4b0b15;color:#f4dca0;
 font-size:.54rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;
 padding:.42rem .65rem;line-height:1.3;
 border-left:3px solid #d4af37;
 border-radius:2px;
}
.psp-sello{
 border:2px double #691220;color:#691220;
 border-radius:50%;width:58px;height:58px;
 display:flex;flex-direction:column;align-items:center;justify-content:center;
 text-align:center;font-size:.44rem;font-weight:800;letter-spacing:.04em;line-height:1.15;
 transform:rotate(-11deg);flex:0 0 auto;
 background:radial-gradient(circle,rgba(105,18,32,.07),transparent 70%);
 box-shadow:0 0 0 2px rgba(105,18,32,.15);
 animation:estamparSello .5s ease;
}
.psp-sello i{font-size:.75rem;margin-bottom:2px}

/* Scrollbar discreto dentro de la hoja */
.psp-pagina::-webkit-scrollbar{width:5px}
.psp-pagina::-webkit-scrollbar-thumb{background:rgba(105,18,32,.3);border-radius:4px}

@media (max-width:620px){
 .psp-pop{height:auto;max-height:78vh;width:min(380px,92vw)}
 .psp-libro{grid-template-columns:1fr;display:block}
 .psp-tapa-wrap{display:none}
 .psp-pagina{border-radius:12px;border-left:1px solid #cbbba0;max-height:74vh;padding:1.1rem}
 .psp-grid{grid-template-columns:1fr 1fr}
}

.instalar{position:fixed;right:1.2rem;bottom:1.2rem;z-index:90;display:flex;align-items:center;gap:.5rem;padding:.7rem 1.2rem;background:var(--negro,#1a1a1a);color:#fff;border:none;font-size:.7rem;letter-spacing:.08em;font-weight:600;box-shadow:0 10px 30px -14px rgba(0,0,0,.5);cursor:pointer;border-radius:30px}
.instalar:hover{opacity:.9}
.instalar:disabled{opacity:.6;cursor:wait}
.kiosco .instalar{display:none!important}
@media (max-width:560px){.psp{left:.8rem;bottom:.8rem}.instalar{right:.8rem;bottom:.8rem}}
`;
d.head.appendChild(estiloExtra);

if(w.emailjs)w.emailjs.init({publicKey:'m81axakcxsf80Ad10'});
w.avisarAdmin=(tipo,detalle)=>{
 if(!w.emailjs)return;
 w.emailjs.send('service_h5gdy08','template_8fur77f',{tipo,detalle}).catch(e=>console.warn('[email]',e));
};

w.DATOS.catch(()=>w.toast('No se pudieron cargar los datos del sitio. Ábrelo desde un servidor, no con doble clic en el archivo.'));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:+cuerpo.dataset.umbral||.1});
const vigilar=()=>$$('.rv:not(.in)').forEach(el=>io.observe(el));
if(cuerpo.dataset.reveal==='inmediato')vigilar();
w.alCargar(()=>setTimeout(()=>{const l=$('#loader');if(l)l.classList.add('off');vigilar()},+cuerpo.dataset.carga||900));

let previo=null;
const modal=d.createElement('div');
modal.className='modal';modal.id='modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-labelledby','mT');
modal.innerHTML='<div class="mbox"><button class="mx" aria-label="Cerrar"><i class="fa-solid fa-xmark"></i></button><figure class="slot" id="mImg"><i class="fa-regular fa-image"></i></figure><div class="mtxt"><h3 id="mT"></h3><div class="meta" id="mM"></div><p id="mD"></p><div class="thumbs" id="mTh"><figure class="slot"><i class="fa-regular fa-image"></i></figure><figure class="slot"><i class="fa-regular fa-image"></i></figure><figure class="slot"><i class="fa-regular fa-image"></i></figure></div></div></div>';
d.body.appendChild(modal);
w.modal=modal;
w.closeM=()=>{modal.classList.remove('on');if(previo&&d.contains(previo))previo.focus()};
w.openM=o=>{
 $('#mT').textContent=o.n;$('#mM').textContent=o.r;$('#mD').textContent=o.d;$('#mImg').dataset.slot=o.k;
 $('#mTh').style.display=o.th===false?'none':'';
 if(!modal.classList.contains('on'))previo=d.activeElement;
 modal.classList.add('on');modal.querySelector('.mx').focus();
};
modal.onclick=e=>{if(e.target===modal)w.closeM()};
modal.querySelector('.mx').onclick=w.closeM;
addEventListener('keydown',e=>{
 if(!modal.classList.contains('on'))return;
 if(e.key==='Escape')w.closeM();
 if(e.key==='Tab'){
  const f=[...modal.querySelectorAll('button')],a=f[0],z=f[f.length-1];
  if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}
  else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}
 }
});

function armarNav(nav,S){
 const items=esInicio?S.menuInicio:S.menu;
 const lis=items.map(m=>{
  const act=!esInicio&&m.u.toLowerCase()===archivoActual?' class="act"':'';
  return `<li><a href="${esc(m.u)}"${act}>${esc(m.t)}</a></li>`;
 }).join('');
 nav.innerHTML=`<a href="${esInicio?'#inicio':esc(S.inicio)}" class="logo" aria-label="CETIS 69"><span class="mark" ${esInicio?'':'role="img" '}aria-hidden="true"></span>CETIS 69</a><ul class="menu" id="menu">${lis}<li><button type="button" class="busq" id="busq" aria-label="Buscar en el sitio (tecla /)" title="Buscar (tecla /)"><i class="fa-solid fa-magnifying-glass"></i></button></li></ul><button class="burger" id="burger" aria-label="Abrir menú" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>`;
 const menu=$('#menu'),burger=$('#burger');
 burger.addEventListener('click',()=>{burger.setAttribute('aria-expanded',menu.classList.toggle('open'))});
 const cerrar=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded','false')};
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',cerrar));
 d.addEventListener('click',e=>{if(menu.classList.contains('open')&&!menu.contains(e.target)&&!burger.contains(e.target))cerrar()});
 if(!nav.classList.contains('solid')){
  const alDesplazar=()=>nav.classList.toggle('solid',scrollY>40);
  addEventListener('scroll',alDesplazar,{passive:true});
  alDesplazar();
 }
}

function armarPie(pie,S){
 const P=S.pie;
 pie.innerHTML=`
 <div class="f-grid">
  <div>
   <a href="${raiz}#inicio" class="logo"><span class="mark dgeti" role="img" aria-label="DGETI"></span>CETIS 69</a>
   <p>${esc(P.descripcion)}</p>
  </div>
  <div>
   <h4>Contacto</h4>
   ${P.contacto.map(c=>`<p><i class="${esc(c.i)}"></i> ${esc(c.t)}</p>`).join('')}
  </div>
  <div>
   <h4>Enlaces</h4>
   <ul>${P.enlaces.map(l=>`<li><a href="${esc(enlace(l.u))}">${esc(l.t)}</a></li>`).join('')}</ul>
  </div>
  <div>
   <h4>Redes sociales</h4>
   <div class="soc">${P.redes.map(r=>`<a href="${esc(enlace(r.u))}" aria-label="${esc(r.t)}"><i class="${esc(r.i)}"></i></a>`).join('')}</div>
  </div>
 </div>
 <div class="copy">${esc(P.copyright)}</div>`;
}

function indice(D){
 const lista=[],vistos=new Set();
 const inicio=D.sitio.inicio;
 const destino=u=>esInicio&&u.startsWith(inicio+'#')?u.slice(inicio.length):u;
 const add=(k,t,x,u)=>{
  const clave=u+'|'+t+'|'+x;
  if(!t||vistos.has(clave))return;
  vistos.add(clave);
  lista.push({k,t,x:x||'',u:destino(u),n:norm(t),m:norm((x||'')+' '+k)});
 };
 D.sitio.paginas.forEach(p=>add('Página',p.t,p.x,p.u));
 (D.hitos||[]).forEach(h=>{
  add('Línea del tiempo',h.y+' · '+h.t,h.d,inicio+'#linea');
  (h.s||[]).forEach(s=>add('Oferta educativa',s[1],'Especialidad',inicio+'#oferta'));
  (h.docentes||[]).forEach(o=>add('Docentes',o.n,o.m+' · Generación '+h.y,inicio+'#docentes'));
 });
 (D.eventos||[]).forEach(e=>add('Eventos',e.n,e.t,inicio+'#eventos'));
 (D.proyectos||[]).forEach(p=>add('Proyectos de estudiantes',p.n,p.t,inicio+'#eventos'));
 (D.exalumnos||[]).forEach(e=>add('Exalumnos',e.n,e.r+' · '+e.d,inicio+'#exalumnos'));
 (D.ciencia||[]).forEach(c=>add('Ciencia',c.n,c.r+' · '+c.d,inicio+'#ciencia'));
 (D.premios||[]).forEach(p=>add('Salón de la fama',p.n,p.l+' · '+p.y+' · '+p.p,'salon-fama.html'));
 (D.archivo||[]).forEach(a=>add('Archivo fotográfico',a.c,'Década '+a.d+'0s','archivo-fotografico.html'));
 const C=D.creditos||{};
 (C.equipo||[]).forEach(p=>add('Créditos',p.nombre,p.rol+(p.detalle?' · '+p.detalle:''),'creditos.html'));
 (C.fuentes||[]).forEach(f=>add('Créditos',f.tipo,f.fuente,'creditos.html'));
 return lista;
}

function armarBuscador(D){
 const items=indice(D);
 const panel=d.createElement('div');
 panel.className='bq';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label','Buscar en el sitio');
 panel.innerHTML='<div class="bq-box"><div class="bq-in"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" id="bqIn" placeholder="Buscar en todo el museo" aria-label="Buscar en todo el museo" autocomplete="off"><kbd>ESC</kbd></div><ul class="bq-list" id="bqLista" role="listbox"></ul></div>';
 d.body.appendChild(panel);
 const input=panel.querySelector('#bqIn'),lista=panel.querySelector('#bqLista');
 let sel=-1,retorno=null,res=[];
 const abierto=()=>panel.classList.contains('on');
 const pintar=()=>{
  if(!res.length){lista.innerHTML=input.value.trim()?'<li class="bq-vacio">Nada coincide con tu búsqueda.</li>':'<li class="bq-vacio">Escribe un nombre, un año o una palabra.</li>';return}
  lista.innerHTML=res.map((r,i)=>`<li role="option"><a href="${esc(r.u)}"${i===sel?' class="on"':''}><small>${esc(r.k)}</small><b>${esc(r.t)}</b>${r.x?`<span>${esc(r.x.length>110?r.x.slice(0,107)+'…':r.x)}</span>`:''}</a></li>`).join('');
 };
 const buscar=()=>{
  const ts=norm(input.value).split(/\s+/).filter(Boolean);
  res=ts.length?items.map(it=>{
   let p=0;
   for(const t of ts){
    if(it.n.includes(t))p+=it.n.startsWith(t)?4:3;
    else if(it.m.includes(t))p+=1;
    else return null;
   }
   return {it,p};
  }).filter(Boolean).sort((a,b)=>b.p-a.p).slice(0,12).map(o=>o.it):[];
  sel=res.length?0:-1;
  pintar();
 };
 const abrir=()=>{
  if(abierto())return;
  retorno=d.activeElement;
  panel.classList.add('on');
  input.value='';res=[];sel=-1;pintar();
  input.focus();
 };
 const cerrar=()=>{
  if(!abierto())return;
  panel.classList.remove('on');
  if(retorno&&d.contains(retorno))retorno.focus();
 };
 const mover=n=>{
  if(!res.length)return;
  sel=(sel+n+res.length)%res.length;
  lista.querySelectorAll('a').forEach((a,i)=>a.classList.toggle('on',i===sel));
  const a=lista.querySelectorAll('a')[sel];
  if(a)a.scrollIntoView({block:'nearest'});
 };
 input.addEventListener('input',buscar);
 panel.addEventListener('click',e=>{if(e.target===panel||e.target.closest('a'))cerrar()});
 addEventListener('keydown',e=>{
  if(abierto()){
   if(e.key==='Escape'){e.preventDefault();cerrar()}
   else if(e.key==='ArrowDown'){e.preventDefault();mover(1)}
   else if(e.key==='ArrowUp'){e.preventDefault();mover(-1)}
   else if(e.key==='Enter'&&sel>=0){e.preventDefault();location.href=res[sel].u;cerrar()}
   else if(e.key==='Tab'){e.preventDefault();input.focus()}
   return;
  }
  const t=e.target,campo=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  if(e.key==='/'&&!campo&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!modal.classList.contains('on')){e.preventDefault();abrir()}
 });
 const boton=$('#busq');
 if(boton)boton.addEventListener('click',abrir);
}


const KP='cetis69_pasaporte';
const PARADAS=[
 {clave:'historia',etiqueta:'Historia',icono:'fa-landmark',pag:'index.html',sel:'#historia'},
 {clave:'linea',etiqueta:'Línea del tiempo',icono:'fa-clock-rotate-left',pag:'index.html',sel:'#linea'},
 {clave:'oferta',etiqueta:'Oferta educativa',icono:'fa-graduation-cap',pag:'index.html',sel:'#oferta'},
 {clave:'docentes',etiqueta:'Docentes',icono:'fa-chalkboard-user',pag:'index.html',sel:'#docentes'},
 {clave:'archivo-visual',etiqueta:'Archivo visual',icono:'fa-images',pag:'index.html',sel:'#archivo'},
 {clave:'exalumnos',etiqueta:'Exalumnos',icono:'fa-user-graduate',pag:'index.html',sel:'#exalumnos'},
 {clave:'ciencia',etiqueta:'Ciencia',icono:'fa-lightbulb',pag:'index.html',sel:'#ciencia'},
 {clave:'salon-fama',etiqueta:'Salón de la fama',icono:'fa-trophy',pag:'salon-fama.html'},
 {clave:'archivo-foto',etiqueta:'Archivo fotográfico',icono:'fa-camera-retro',pag:'archivo-fotografico.html'},
 {clave:'museo-3d',etiqueta:'Recorrido 3D',icono:'fa-cube',pag:'museo-3d.html'},
 {clave:'libro',etiqueta:'Libro de visitas',icono:'fa-feather',pag:'libro-visitas.html'}
];
let sellos=[],cajaPasaporte=null;
try{sellos=JSON.parse(localStorage.getItem(KP))||[]}catch(e){}
const guardarPasaporte=()=>{try{localStorage.setItem(KP,JSON.stringify(sellos))}catch(e){}};

function pintarPasaporte(){
 if(!cajaPasaporte)return;
 cajaPasaporte.querySelector('.psp-cont').textContent=sellos.length+' / '+PARADAS.length;
 cajaPasaporte.querySelectorAll('.psp-item').forEach(li=>li.classList.toggle('on',sellos.includes(li.dataset.clave)));
 const sello=cajaPasaporte.querySelector('.psp-sello');
 if(sello)sello.hidden=sellos.length<PARADAS.length;
}

function sellar(clave){
 if(sellos.includes(clave))return;
 sellos.push(clave);guardarPasaporte();
 const p=PARADAS.find(x=>x.clave===clave);
 if(p)w.toast('Sello obtenido: '+p.etiqueta);
 pintarPasaporte();
 if(sellos.length===PARADAS.length)setTimeout(()=>w.toast('¡Pasaporte completo! Recorriste todo el museo.'),2500);
}

function crearPasaporte(){
 if(archivoActual==='moderar.html'||$('.psp'))return null;
 const box=d.createElement('div');box.className='psp';
 
 const svgPantera=`<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs><linearGradient id="oroPsp" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7e29c"/><stop offset="50%" stop-color="#d4af37"/><stop offset="100%" stop-color="#9e7b22"/></linearGradient></defs>
  <circle cx="60" cy="60" r="46" fill="none" stroke="url(#oroPsp)" stroke-width="7" stroke-dasharray="11 5"/>
  <circle cx="60" cy="60" r="39" fill="#2c060c" stroke="url(#oroPsp)" stroke-width="2"/>
  <path d="M35 44 L45 36 L58 38 L74 34 L84 44 L89 55 L82 62 L85 71 L74 75 L64 68 L52 76 L37 70 L32 56 Z" fill="#140306" stroke="url(#oroPsp)" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M68 46 L76 48 L72 52 Z" fill="#f7e29c"/>
  <path d="M76 58 L84 60 L78 65 L83 68 L74 69" fill="none" stroke="#f7e29c" stroke-width="1.8" stroke-linecap="round"/>
 </svg>`;
 box.innerHTML='<button type="button" class="psp-btn" aria-expanded="false" aria-label="Pasaporte del museo"><i class="fa-solid fa-passport" aria-hidden="true"></i><span class="psp-cont"></span></button>'+
  '<div class="psp-pop" role="group" aria-label="Pasaporte del museo">'+
   '<div class="psp-libro">'+
    '<div class="psp-tapa-wrap">'+
     '<div class="psp-tapa">'+
      '<div class="psp-tapa-head"><p class="psp-marca">MUDICET69</p><p class="psp-marca2">Museo Digital del CETIS 69</p></div>'+
      '<div class="psp-emblema"><img src="icono-512.jpg" alt="Pantera CETIS 69" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\'"><div style="display:none;width:100%;height:100%">'+svgPantera+'</div></div>'+
      '<div class="psp-tapa-foot"><p class="psp-nombre">Pasaporte<br>Digital</p><div class="psp-estrella"><i class="fa-solid fa-star"></i></div><p class="psp-lema">Explora · Aprende · Descubre</p><span class="psp-chip" aria-hidden="true"></span></div>'+
     '</div>'+
     '<div class="psp-tapa-back"></div>'+
    '</div>'+
    '<div class="psp-pagina">'+
     '<div class="psp-head-pag"><p class="psp-tit">Registro de Sesiones</p><p class="psp-ayuda">Marca cada sección que visites en el museo digital.</p></div>'+
     '<ul class="psp-grid">'+
      PARADAS.map(p=>'<li class="psp-item" data-clave="'+p.clave+'"><div class="psp-casilla"><i class="fa-solid '+p.icono+'" aria-hidden="true"></i><i class="fa-solid fa-check psp-ok" aria-hidden="true"></i></div><span>'+esc(p.etiqueta)+'</span></li>').join('')+
     '</ul>'+
     '<div class="psp-pie"><div class="psp-frase">Tu exploración también deja huella</div><div class="psp-sello" hidden><i class="fa-solid fa-paw"></i><span>MUDICET69<br>CETIS 69</span></div></div>'+
    '</div>'+
   '</div>'+
  '</div>';
 d.body.appendChild(box);
 const btn=box.querySelector('.psp-btn');
 btn.addEventListener('click',()=>btn.setAttribute('aria-expanded',String(box.classList.toggle('open'))));
 d.addEventListener('click',e=>{if(box.classList.contains('open')&&!box.contains(e.target))box.classList.remove('open')});
 return box;
}

function iniciarPasaporte(){
 cajaPasaporte=crearPasaporte();
 if(!cajaPasaporte)return;
 pintarPasaporte();
 const directa=PARADAS.find(p=>p.pag===archivoActual&&!p.sel);
 if(directa)sellar(directa.clave);
 if(esInicio)PARADAS.filter(p=>p.pag==='index.html'&&p.sel).forEach(p=>{
  const el=$(p.sel);
  if(!el)return;
  const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){sellar(p.clave);obs.disconnect()}}),{threshold:.4});
  obs.observe(el);
 });
}


let promptInstalar=null,botonInstalar=null;
function crearBotonInstalar(){
 if(botonInstalar||archivoActual==='moderar.html'||d.documentElement.classList.contains('kiosco'))return null;
 if(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true)return null;
 const b=d.createElement('button');
 b.type='button';b.className='instalar';b.hidden=true;
 b.innerHTML='<i class="fa-solid fa-circle-down" aria-hidden="true"></i> Instalar app';
 b.addEventListener('click',async()=>{
  if(!promptInstalar)return;
  b.disabled=true;
  promptInstalar.prompt();
  try{await promptInstalar.userChoice}catch(e){}
  promptInstalar=null;b.hidden=true;b.disabled=false;
 });
 d.body.appendChild(b);
 return b;
}
addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();
 if(d.documentElement.classList.contains('kiosco'))return;
 promptInstalar=e;
 if(!botonInstalar)botonInstalar=crearBotonInstalar();
 if(botonInstalar)botonInstalar.hidden=false;
});
addEventListener('appinstalled',()=>{
 promptInstalar=null;
 if(botonInstalar)botonInstalar.hidden=true;
 w.toast('Museo instalado. Ya puedes abrirlo como app.');
});

function armarKiosco(D){
 const K='c69_kiosco',par=new URLSearchParams(location.search).get('kiosco');
 let activo=false;
 try{
  if(par==='1')localStorage.setItem(K,'1');
  if(par==='0')localStorage.removeItem(K);
  activo=localStorage.getItem(K)==='1';
 }catch(e){activo=par==='1'}
 if(!activo)return;
 d.documentElement.classList.add('kiosco');
 const espera=((D&&D.ajustes&&D.ajustes.kiosco&&D.ajustes.kiosco.segundosInactividad)||90)*1000;
 const inicio=(D&&D.sitio&&D.sitio.inicio)||'index.html';
 let ultimo=Date.now();
 const tocar=()=>{ultimo=Date.now()};
 ['pointerdown','pointermove','keydown','wheel','touchstart','scroll'].forEach(n=>addEventListener(n,tocar,{passive:true,capture:true}));
 setInterval(()=>{
  if(Date.now()-ultimo<espera)return;
  ultimo=Date.now();
  if(modal.classList.contains('on')){modal.classList.remove('on');previo=null}
  const bq=$('.bq.on');if(bq)bq.classList.remove('on');
  if(d.fullscreenElement&&d.exitFullscreen)d.exitFullscreen().catch(()=>{});
  if(sellos.length){sellos=[];try{localStorage.removeItem(KP)}catch(e){}pintarPasaporte()}
  if(!esInicio){location.href=inicio;return}
  if(scrollY>0)scrollTo({top:0,behavior:'smooth'});
 },1000);
}

w.DATOS.then(D=>{
 const S=D.sitio,nav=$('#nav'),pie=$('footer');
 if(nav)armarNav(nav,S);
 if(pie)armarPie(pie,S);
 armarBuscador(D);
}).catch(()=>{});
w.DATOS.catch(()=>({})).then(armarKiosco);

w.alCargar(iniciarPasaporte);

w.alCargar(()=>{
 if(cuerpo.dataset.nix==='off'||w.__nixUI)return;
 const css=d.createElement('link');css.rel='stylesheet';css.href='nix.css';d.head.appendChild(css);
 ['nix-cerebro.js','nix.js'].forEach(u=>{const s=d.createElement('script');s.src=u;s.async=false;d.body.appendChild(s)});
});

if('serviceWorker' in navigator&&location.protocol!=='file:')w.alCargar(()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();complete'?fn():addEventListener('load',fn);
w.DATOS=fetch('datos.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const archivoActual=decodeURIComponent(location.pathname.split('/').pop()||'').toLowerCase();
const esInicio=cuerpo.dataset.menu==='inicio';
const raiz=esInicio?'':'index.html';
const enlace=u=>u.charAt(0)==='#'?raiz+u:u;

let tEl,tT;
w.toast=t=>{
 if(!tEl){tEl=d.createElement('div');tEl.className='toast';tEl.setAttribute('role','status');d.body.appendChild(tEl)}
 tEl.textContent=t;tEl.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>tEl.classList.remove('on'),2400);
};

const estiloExtra=d.createElement('style');
estiloExtra.textContent=`
/* ---------- PASAPORTE DIGITAL REALISTA 3D ---------- */
.psp{position:fixed;left:1.2rem;bottom:1.2rem;z-index:90;font-family:inherit}
.psp-btn{display:flex;align-items:center;gap:.65rem;padding:.72rem 1.2rem;background:linear-gradient(145deg,#3d0811,#691220);color:#f3e5ab;border:1px solid rgba(212,175,55,.45);font-size:.72rem;letter-spacing:.09em;font-weight:700;box-shadow:0 12px 30px -10px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.15);cursor:pointer;border-radius:30px;transition:transform .25s ease,box-shadow .25s ease}
.psp-btn:hover{transform:translateY(-2px);box-shadow:0 16px 36px -8px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.25)}
.psp-btn i{font-size:.95rem;color:#d4af37}

/* Escenario 3D del libro */
.psp-pop{
 position:absolute;left:0;bottom:calc(100% + .9rem);
 width:min(650px,94vw);
 height:460px;max-height:76vh;
 perspective:1800px;
 opacity:0;pointer-events:none;
 transform:translateY(16px) scale(.95);
 transform-origin:bottom left;
 transition:opacity .35s ease,transform .35s cubic-bezier(0.16,1,0.3,1);
}
.psp.open .psp-pop{opacity:1;pointer-events:auto;transform:translateY(0) scale(1)}

/* Estructura del libro abierto */
.psp-libro{
 position:relative;width:100%;height:100%;
 display:grid;grid-template-columns:1fr 1.15fr;
 transform-style:preserve-3d;
 filter:drop-shadow(0 28px 45px rgba(0,0,0,.48));
}

/* Tapa frontal que gira como libro real */
.psp-tapa-wrap{
 position:relative;width:100%;height:100%;
 transform-style:preserve-3d;
 transform-origin:right center;
 transform:rotateY(-165deg);
 transition:transform .85s cubic-bezier(0.22,1,0.36,1);
 z-index:3;
}
.psp.open .psp-tapa-wrap{transform:rotateY(0deg)}

/* Cara exterior e interior de la tapa */
.psp-tapa,.psp-tapa-back{
 position:absolute;inset:0;
 backface-visibility:hidden;
 border-radius:14px 3px 3px 14px;
 overflow:hidden;
}

/* Exterior de cuero guinda con estampado dorado */
.psp-tapa{
 background-color:#4b0b15;
 background-image:
  radial-gradient(circle at 30% 20%,rgba(255,255,255,.07),transparent 55%),
  repeating-linear-gradient(45deg,rgba(0,0,0,.06) 0px,rgba(0,0,0,.06) 1px,transparent 1px,transparent 3px),
  repeating-linear-gradient(-45deg,rgba(255,255,255,.02) 0px,rgba(255,255,255,.02) 1px,transparent 1px,transparent 3px),
  linear-gradient(155deg,#5a0e1b 0%,#3a070f 65%,#270409 100%);
 color:#e8cb7d;
 padding:1.4rem 1.1rem;
 text-align:center;
 display:flex;flex-direction:column;align-items:center;justify-content:space-between;
 border:1px solid #240408;
 box-shadow:inset 4px 0 12px rgba(255,255,255,.08),inset -6px 0 14px rgba(0,0,0,.55);
}
/* Marco dorado grabado */
.psp-tapa::before{
 content:'';position:absolute;inset:10px;
 border:1.5px solid rgba(212,175,55,.55);
 border-radius:9px 2px 2px 9px;
 box-shadow:inset 0 0 0 1px rgba(0,0,0,.4),0 1px 0 rgba(255,255,255,.1);
 pointer-events:none;
}
/* Pliegue del lomo izquierdo */
.psp-tapa::after{
 content:'';position:absolute;top:0;bottom:0;left:14px;width:2px;
 background:linear-gradient(to right,rgba(0,0,0,.55),rgba(255,255,255,.12));
 pointer-events:none;
}

.psp-tapa-head{margin-top:.35rem;z-index:1}
.psp-marca{font-size:1.05rem;font-weight:800;letter-spacing:.16em;color:#f3d88b;text-shadow:0 1px 2px rgba(0,0,0,.75);margin:0}
.psp-marca2{font-size:.5rem;letter-spacing:.14em;color:#d6b665;text-transform:uppercase;margin:.2rem 0 0;opacity:.9}

/* Emblema central de la pantera */
.psp-emblema{
 position:relative;width:132px;height:132px;
 display:grid;place-items:center;
 margin:.2rem auto;z-index:1;
}
.psp-emblema img{
 width:100%;height:100%;object-fit:contain;
 border-radius:50%;
 border:2px solid rgba(212,175,55,.65);
 box-shadow:0 6px 18px rgba(0,0,0,.6),0 0 15px rgba(212,175,55,.22);
 background:#2c060c;
}
.psp-emblema svg{width:100%;height:100%;filter:drop-shadow(0 4px 8px rgba(0,0,0,.65))}

.psp-tapa-foot{margin-bottom:.35rem;z-index:1;width:100%}
.psp-nombre{
 font-size:1.25rem;font-weight:800;line-height:1.1;letter-spacing:.1em;
 color:#f5dc93;text-transform:uppercase;
 text-shadow:0 2px 3px rgba(0,0,0,.8);margin:0;
}
.psp-estrella{display:flex;align-items:center;justify-content:center;gap:.45rem;margin:.45rem 0 .35rem;color:#d4af37;font-size:.55rem}
.psp-estrella::before,.psp-estrella::after{content:'';height:1px;width:28px;background:linear-gradient(to right,transparent,#d4af37,transparent)}
.psp-lema{font-size:.52rem;letter-spacing:.18em;text-transform:uppercase;color:#e5c778;margin:0;font-weight:600}
.psp-chip{
 display:inline-flex;align-items:center;justify-content:center;
 margin-top:.55rem;width:28px;height:20px;
 border:1.5px solid #d4af37;border-radius:3px;
 position:relative;opacity:.85;
}
.psp-chip::before{content:'';position:absolute;width:10px;height:10px;border:1px solid #d4af37;border-radius:50%}

/* Reverso de la tapa */
.psp-tapa-back{
 background:#efe6d5;
 transform:rotateY(180deg);
 border-right:1px solid #cbbba0;
}

/* Página interior derecha (papel crema con textura de seguridad) */
.psp-pagina{
 position:relative;
 background-color:#f6efe2;
 background-image:
  radial-gradient(circle at 50% 50%,rgba(139,24,42,.035) 0%,transparent 70%),
  repeating-linear-gradient(0deg,rgba(139,24,42,.025) 0px,rgba(139,24,42,.025) 1px,transparent 1px,transparent 14px),
  repeating-linear-gradient(90deg,rgba(139,24,42,.025) 0px,rgba(139,24,42,.025) 1px,transparent 1px,transparent 14px);
 padding:1.15rem 1.15rem 1rem 1.35rem;
 border-radius:3px 14px 14px 3px;
 border:1px solid #cbbba0;
 border-left:none;
 overflow-y:auto;
 box-shadow:
  inset 18px 0 24px -14px rgba(45,10,16,.28),
  inset 0 0 0 6px #f6efe2,
  inset 0 0 0 7px rgba(105,18,32,.22),
  4px 0 0 #ebe1cf,
  5px 0 0 #c9b89c,
  8px 0 0 #e3d7c3,
  9px 0 0 #bfa988;
}

/* Encabezado estilo cinta de pasaporte */
.psp-head-pag{text-align:center;margin-bottom:.75rem}
.psp-tit{
 display:inline-block;
 background:linear-gradient(90deg,#4b0b15,#6e1322,#4b0b15);
 color:#f4dca0;
 font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;font-weight:800;
 padding:.32rem 1.1rem;margin:0;
 border-radius:2px;
 box-shadow:0 2px 6px rgba(0,0,0,.18);
 border:1px solid rgba(212,175,55,.4);
}
.psp-ayuda{font-size:.63rem;color:#5a4638;margin:.4rem 0 0;font-style:italic;border-bottom:1px solid rgba(105,18,32,.2);padding-bottom:.35rem}

/* Cuadrícula de sellos */
.psp-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:.55rem}
.psp-item{display:flex;flex-direction:column;align-items:center;gap:.28rem;font-size:.58rem;letter-spacing:.02em;text-align:center;color:#5c4a3e}
.psp-casilla{
 position:relative;width:100%;aspect-ratio:1.15/1;
 border:1.5px solid rgba(90,65,50,.35);
 background:rgba(255,253,249,.65);
 display:grid;place-items:center;
 font-size:1.05rem;color:rgba(90,65,50,.32);
 border-radius:8px;
 transition:all .3s ease;
}
.psp-ok{
 position:absolute;bottom:-.3rem;right:-.3rem;
 font-size:.48rem;background:#5e0f1c;color:#f3d88b;
 width:16px;height:16px;border-radius:50%;
 display:grid;place-items:center;
 opacity:0;transform:scale(.3) rotate(-25deg);
 transition:all .3s cubic-bezier(0.34,1.56,0.64,1);
 border:1px solid #d4af37;
}
/* Efecto de sello de tinta estampado cuando está visitado */
.psp-item.on .psp-casilla{
 border-color:#691220;
 background:radial-gradient(circle,rgba(105,18,32,.09) 0%,rgba(255,252,245,.9) 75%);
 color:#691220;
 box-shadow:inset 0 0 0 2px rgba(105,18,32,.15);
 animation:estamparSello .45s cubic-bezier(0.22,1,0.36,1);
}
.psp-item.on .psp-casilla i:first-child{transform:rotate(-6deg) scale(1.08)}
.psp-item.on span{color:#4b0b15;font-weight:700}
.psp-item.on .psp-ok{opacity:1;transform:scale(1) rotate(0deg)}

@keyframes estamparSello{
 0%{transform:scale(1.35) rotate(-10deg);opacity:.4}
 60%{transform:scale(.94) rotate(2deg);opacity:1}
 100%{transform:scale(1) rotate(0deg)}
}

/* Pie de página del pasaporte con sello oficial */
.psp-pie{
 margin-top:.85rem;padding-top:.65rem;
 border-top:1px dashed rgba(105,18,32,.3);
 display:flex;align-items:center;justify-content:space-between;gap:.6rem;
}
.psp-frase{
 background:#4b0b15;color:#f4dca0;
 font-size:.54rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;
 padding:.42rem .65rem;line-height:1.3;
 border-left:3px solid #d4af37;
 border-radius:2px;
}
.psp-sello{
 border:2px double #691220;color:#691220;
 border-radius:50%;width:58px;height:58px;
 display:flex;flex-direction:column;align-items:center;justify-content:center;
 text-align:center;font-size:.44rem;font-weight:800;letter-spacing:.04em;line-height:1.15;
 transform:rotate(-11deg);flex:0 0 auto;
 background:radial-gradient(circle,rgba(105,18,32,.07),transparent 70%);
 box-shadow:0 0 0 2px rgba(105,18,32,.15);
 animation:estamparSello .5s ease;
}
.psp-sello i{font-size:.75rem;margin-bottom:2px}

/* Scrollbar discreto dentro de la hoja */
.psp-pagina::-webkit-scrollbar{width:5px}
.psp-pagina::-webkit-scrollbar-thumb{background:rgba(105,18,32,.3);border-radius:4px}

@media (max-width:620px){
 .psp-pop{height:auto;max-height:78vh;width:min(380px,92vw)}
 .psp-libro{grid-template-columns:1fr;display:block}
 .psp-tapa-wrap{display:none}
 .psp-pagina{border-radius:12px;border-left:1px solid #cbbba0;max-height:74vh;padding:1.1rem}
 .psp-grid{grid-template-columns:1fr 1fr}
}

.instalar{position:fixed;right:1.2rem;bottom:1.2rem;z-index:90;display:flex;align-items:center;gap:.5rem;padding:.7rem 1.2rem;background:var(--negro,#1a1a1a);color:#fff;border:none;font-size:.7rem;letter-spacing:.08em;font-weight:600;box-shadow:0 10px 30px -14px rgba(0,0,0,.5);cursor:pointer;border-radius:30px}
.instalar:hover{opacity:.9}
.instalar:disabled{opacity:.6;cursor:wait}
.kiosco .instalar{display:none!important}
@media (max-width:560px){.psp{left:.8rem;bottom:.8rem}.instalar{right:.8rem;bottom:.8rem}}
`;
d.head.appendChild(estiloExtra);

if(w.emailjs)w.emailjs.init({publicKey:'m81axakcxsf80Ad10'});
w.avisarAdmin=(tipo,detalle)=>{
 if(!w.emailjs)return;
 w.emailjs.send('service_h5gdy08','template_8fur77f',{tipo,detalle}).catch(e=>console.warn('[email]',e));
};

w.DATOS.catch(()=>w.toast('No se pudieron cargar los datos del sitio. Ábrelo desde un servidor, no con doble clic en el archivo.'));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:+cuerpo.dataset.umbral||.1});
const vigilar=()=>$$('.rv:not(.in)').forEach(el=>io.observe(el));
if(cuerpo.dataset.reveal==='inmediato')vigilar();
w.alCargar(()=>setTimeout(()=>{const l=$('#loader');if(l)l.classList.add('off');vigilar()},+cuerpo.dataset.carga||900));

let previo=null;
const modal=d.createElement('div');
modal.className='modal';modal.id='modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-labelledby','mT');
modal.innerHTML='<div class="mbox"><button class="mx" aria-label="Cerrar"><i class="fa-solid fa-xmark"></i></button><figure class="slot" id="mImg"><i class="fa-regular fa-image"></i></figure><div class="mtxt"><h3 id="mT"></h3><div class="meta" id="mM"></div><p id="mD"></p><div class="thumbs" id="mTh"><figure class="slot"><i class="fa-regular fa-image"></i></figure><figure class="slot"><i class="fa-regular fa-image"></i></figure><figure class="slot"><i class="fa-regular fa-image"></i></figure></div></div></div>';
d.body.appendChild(modal);
w.modal=modal;
w.closeM=()=>{modal.classList.remove('on');if(previo&&d.contains(previo))previo.focus()};
w.openM=o=>{
 $('#mT').textContent=o.n;$('#mM').textContent=o.r;$('#mD').textContent=o.d;$('#mImg').dataset.slot=o.k;
 $('#mTh').style.display=o.th===false?'none':'';
 if(!modal.classList.contains('on'))previo=d.activeElement;
 modal.classList.add('on');modal.querySelector('.mx').focus();
};
modal.onclick=e=>{if(e.target===modal)w.closeM()};
modal.querySelector('.mx').onclick=w.closeM;
addEventListener('keydown',e=>{
 if(!modal.classList.contains('on'))return;
 if(e.key==='Escape')w.closeM();
 if(e.key==='Tab'){
  const f=[...modal.querySelectorAll('button')],a=f[0],z=f[f.length-1];
  if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}
  else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}
 }
});

function armarNav(nav,S){
 const items=esInicio?S.menuInicio:S.menu;
 const lis=items.map(m=>{
  const act=!esInicio&&m.u.toLowerCase()===archivoActual?' class="act"':'';
  return `<li><a href="${esc(m.u)}"${act}>${esc(m.t)}</a></li>`;
 }).join('');
 nav.innerHTML=`<a href="${esInicio?'#inicio':esc(S.inicio)}" class="logo" aria-label="CETIS 69"><span class="mark" ${esInicio?'':'role="img" '}aria-hidden="true"></span>CETIS 69</a><ul class="menu" id="menu">${lis}<li><button type="button" class="busq" id="busq" aria-label="Buscar en el sitio (tecla /)" title="Buscar (tecla /)"><i class="fa-solid fa-magnifying-glass"></i></button></li></ul><button class="burger" id="burger" aria-label="Abrir menú" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>`;
 const menu=$('#menu'),burger=$('#burger');
 burger.addEventListener('click',()=>{burger.setAttribute('aria-expanded',menu.classList.toggle('open'))});
 const cerrar=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded','false')};
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',cerrar));
 d.addEventListener('click',e=>{if(menu.classList.contains('open')&&!menu.contains(e.target)&&!burger.contains(e.target))cerrar()});
 if(!nav.classList.contains('solid')){
  const alDesplazar=()=>nav.classList.toggle('solid',scrollY>40);
  addEventListener('scroll',alDesplazar,{passive:true});
  alDesplazar();
 }
}

function armarPie(pie,S){
 const P=S.pie;
 pie.innerHTML=`
 <div class="f-grid">
  <div>
   <a href="${raiz}#inicio" class="logo"><span class="mark dgeti" role="img" aria-label="DGETI"></span>CETIS 69</a>
   <p>${esc(P.descripcion)}</p>
  </div>
  <div>
   <h4>Contacto</h4>
   ${P.contacto.map(c=>`<p><i class="${esc(c.i)}"></i> ${esc(c.t)}</p>`).join('')}
  </div>
  <div>
   <h4>Enlaces</h4>
   <ul>${P.enlaces.map(l=>`<li><a href="${esc(enlace(l.u))}">${esc(l.t)}</a></li>`).join('')}</ul>
  </div>
  <div>
   <h4>Redes sociales</h4>
   <div class="soc">${P.redes.map(r=>`<a href="${esc(enlace(r.u))}" aria-label="${esc(r.t)}"><i class="${esc(r.i)}"></i></a>`).join('')}</div>
  </div>
 </div>
 <div class="copy">${esc(P.copyright)}</div>`;
}

function indice(D){
 const lista=[],vistos=new Set();
 const inicio=D.sitio.inicio;
 const destino=u=>esInicio&&u.startsWith(inicio+'#')?u.slice(inicio.length):u;
 const add=(k,t,x,u)=>{
  const clave=u+'|'+t+'|'+x;
  if(!t||vistos.has(clave))return;
  vistos.add(clave);
  lista.push({k,t,x:x||'',u:destino(u),n:norm(t),m:norm((x||'')+' '+k)});
 };
 D.sitio.paginas.forEach(p=>add('Página',p.t,p.x,p.u));
 (D.hitos||[]).forEach(h=>{
  add('Línea del tiempo',h.y+' · '+h.t,h.d,inicio+'#linea');
  (h.s||[]).forEach(s=>add('Oferta educativa',s[1],'Especialidad',inicio+'#oferta'));
  (h.docentes||[]).forEach(o=>add('Docentes',o.n,o.m+' · Generación '+h.y,inicio+'#docentes'));
 });
 (D.eventos||[]).forEach(e=>add('Eventos',e.n,e.t,inicio+'#eventos'));
 (D.proyectos||[]).forEach(p=>add('Proyectos de estudiantes',p.n,p.t,inicio+'#eventos'));
 (D.exalumnos||[]).forEach(e=>add('Exalumnos',e.n,e.r+' · '+e.d,inicio+'#exalumnos'));
 (D.ciencia||[]).forEach(c=>add('Ciencia',c.n,c.r+' · '+c.d,inicio+'#ciencia'));
 (D.premios||[]).forEach(p=>add('Salón de la fama',p.n,p.l+' · '+p.y+' · '+p.p,'salon-fama.html'));
 (D.archivo||[]).forEach(a=>add('Archivo fotográfico',a.c,'Década '+a.d+'0s','archivo-fotografico.html'));
 const C=D.creditos||{};
 (C.equipo||[]).forEach(p=>add('Créditos',p.nombre,p.rol+(p.detalle?' · '+p.detalle:''),'creditos.html'));
 (C.fuentes||[]).forEach(f=>add('Créditos',f.tipo,f.fuente,'creditos.html'));
 return lista;
}

function armarBuscador(D){
 const items=indice(D);
 const panel=d.createElement('div');
 panel.className='bq';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label','Buscar en el sitio');
 panel.innerHTML='<div class="bq-box"><div class="bq-in"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" id="bqIn" placeholder="Buscar en todo el museo" aria-label="Buscar en todo el museo" autocomplete="off"><kbd>ESC</kbd></div><ul class="bq-list" id="bqLista" role="listbox"></ul></div>';
 d.body.appendChild(panel);
 const input=panel.querySelector('#bqIn'),lista=panel.querySelector('#bqLista');
 let sel=-1,retorno=null,res=[];
 const abierto=()=>panel.classList.contains('on');
 const pintar=()=>{
  if(!res.length){lista.innerHTML=input.value.trim()?'<li class="bq-vacio">Nada coincide con tu búsqueda.</li>':'<li class="bq-vacio">Escribe un nombre, un año o una palabra.</li>';return}
  lista.innerHTML=res.map((r,i)=>`<li role="option"><a href="${esc(r.u)}"${i===sel?' class="on"':''}><small>${esc(r.k)}</small><b>${esc(r.t)}</b>${r.x?`<span>${esc(r.x.length>110?r.x.slice(0,107)+'…':r.x)}</span>`:''}</a></li>`).join('');
 };
 const buscar=()=>{
  const ts=norm(input.value).split(/\s+/).filter(Boolean);
  res=ts.length?items.map(it=>{
   let p=0;
   for(const t of ts){
    if(it.n.includes(t))p+=it.n.startsWith(t)?4:3;
    else if(it.m.includes(t))p+=1;
    else return null;
   }
   return {it,p};
  }).filter(Boolean).sort((a,b)=>b.p-a.p).slice(0,12).map(o=>o.it):[];
  sel=res.length?0:-1;
  pintar();
 };
 const abrir=()=>{
  if(abierto())return;
  retorno=d.activeElement;
  panel.classList.add('on');
  input.value='';res=[];sel=-1;pintar();
  input.focus();
 };
 const cerrar=()=>{
  if(!abierto())return;
  panel.classList.remove('on');
  if(retorno&&d.contains(retorno))retorno.focus();
 };
 const mover=n=>{
  if(!res.length)return;
  sel=(sel+n+res.length)%res.length;
  lista.querySelectorAll('a').forEach((a,i)=>a.classList.toggle('on',i===sel));
  const a=lista.querySelectorAll('a')[sel];
  if(a)a.scrollIntoView({block:'nearest'});
 };
 input.addEventListener('input',buscar);
 panel.addEventListener('click',e=>{if(e.target===panel||e.target.closest('a'))cerrar()});
 addEventListener('keydown',e=>{
  if(abierto()){
   if(e.key==='Escape'){e.preventDefault();cerrar()}
   else if(e.key==='ArrowDown'){e.preventDefault();mover(1)}
   else if(e.key==='ArrowUp'){e.preventDefault();mover(-1)}
   else if(e.key==='Enter'&&sel>=0){e.preventDefault();location.href=res[sel].u;cerrar()}
   else if(e.key==='Tab'){e.preventDefault();input.focus()}
   return;
  }
  const t=e.target,campo=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  if(e.key==='/'&&!campo&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!modal.classList.contains('on')){e.preventDefault();abrir()}
 });
 const boton=$('#busq');
 if(boton)boton.addEventListener('click',abrir);
}

/* ---------- pasaporte digital ---------- */
const KP='cetis69_pasaporte';
const PARADAS=[
 {clave:'historia',etiqueta:'Historia',icono:'fa-landmark',pag:'index.html',sel:'#historia'},
 {clave:'linea',etiqueta:'Línea del tiempo',icono:'fa-clock-rotate-left',pag:'index.html',sel:'#linea'},
 {clave:'oferta',etiqueta:'Oferta educativa',icono:'fa-graduation-cap',pag:'index.html',sel:'#oferta'},
 {clave:'docentes',etiqueta:'Docentes',icono:'fa-chalkboard-user',pag:'index.html',sel:'#docentes'},
 {clave:'archivo-visual',etiqueta:'Archivo visual',icono:'fa-images',pag:'index.html',sel:'#archivo'},
 {clave:'exalumnos',etiqueta:'Exalumnos',icono:'fa-user-graduate',pag:'index.html',sel:'#exalumnos'},
 {clave:'ciencia',etiqueta:'Ciencia',icono:'fa-lightbulb',pag:'index.html',sel:'#ciencia'},
 {clave:'salon-fama',etiqueta:'Salón de la fama',icono:'fa-trophy',pag:'salon-fama.html'},
 {clave:'archivo-foto',etiqueta:'Archivo fotográfico',icono:'fa-camera-retro',pag:'archivo-fotografico.html'},
 {clave:'museo-3d',etiqueta:'Recorrido 3D',icono:'fa-cube',pag:'museo-3d.html'},
 {clave:'libro',etiqueta:'Libro de visitas',icono:'fa-feather',pag:'libro-visitas.html'}
];
let sellos=[],cajaPasaporte=null;
try{sellos=JSON.parse(localStorage.getItem(KP))||[]}catch(e){}
const guardarPasaporte=()=>{try{localStorage.setItem(KP,JSON.stringify(sellos))}catch(e){}};

function pintarPasaporte(){
 if(!cajaPasaporte)return;
 cajaPasaporte.querySelector('.psp-cont').textContent=sellos.length+' / '+PARADAS.length;
 cajaPasaporte.querySelectorAll('.psp-item').forEach(li=>li.classList.toggle('on',sellos.includes(li.dataset.clave)));
 const sello=cajaPasaporte.querySelector('.psp-sello');
 if(sello)sello.hidden=sellos.length<PARADAS.length;
}

function sellar(clave){
 if(sellos.includes(clave))return;
 sellos.push(clave);guardarPasaporte();
 const p=PARADAS.find(x=>x.clave===clave);
 if(p)w.toast('Sello obtenido: '+p.etiqueta);
 pintarPasaporte();
 if(sellos.length===PARADAS.length)setTimeout(()=>w.toast('¡Pasaporte completo! Recorriste todo el museo.'),2500);
}

function crearPasaporte(){
 if(archivoActual==='moderar.html'||$('.psp'))return null;
 const box=d.createElement('div');box.className='psp';
 /* SVG de respaldo de la pantera con engrane dorado por si la imagen externa no está disponible */
 const svgPantera=`<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs><linearGradient id="oroPsp" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7e29c"/><stop offset="50%" stop-color="#d4af37"/><stop offset="100%" stop-color="#9e7b22"/></linearGradient></defs>
  <circle cx="60" cy="60" r="46" fill="none" stroke="url(#oroPsp)" stroke-width="7" stroke-dasharray="11 5"/>
  <circle cx="60" cy="60" r="39" fill="#2c060c" stroke="url(#oroPsp)" stroke-width="2"/>
  <path d="M35 44 L45 36 L58 38 L74 34 L84 44 L89 55 L82 62 L85 71 L74 75 L64 68 L52 76 L37 70 L32 56 Z" fill="#140306" stroke="url(#oroPsp)" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M68 46 L76 48 L72 52 Z" fill="#f7e29c"/>
  <path d="M76 58 L84 60 L78 65 L83 68 L74 69" fill="none" stroke="#f7e29c" stroke-width="1.8" stroke-linecap="round"/>
 </svg>`;
 box.innerHTML='<button type="button" class="psp-btn" aria-expanded="false" aria-label="Pasaporte del museo"><i class="fa-solid fa-passport" aria-hidden="true"></i><span class="psp-cont"></span></button>'+
  '<div class="psp-pop" role="group" aria-label="Pasaporte del museo">'+
   '<div class="psp-libro">'+
    '<div class="psp-tapa-wrap">'+
     '<div class="psp-tapa">'+
      '<div class="psp-tapa-head"><p class="psp-marca">MUDICET69</p><p class="psp-marca2">Museo Digital del CETIS 69</p></div>'+
      '<div class="psp-emblema"><img src="icono-512.jpg" alt="Pantera CETIS 69" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\'"><div style="display:none;width:100%;height:100%">'+svgPantera+'</div></div>'+
      '<div class="psp-tapa-foot"><p class="psp-nombre">Pasaporte<br>Digital</p><div class="psp-estrella"><i class="fa-solid fa-star"></i></div><p class="psp-lema">Explora · Aprende · Descubre</p><span class="psp-chip" aria-hidden="true"></span></div>'+
     '</div>'+
     '<div class="psp-tapa-back"></div>'+
    '</div>'+
    '<div class="psp-pagina">'+
     '<div class="psp-head-pag"><p class="psp-tit">Registro de Sesiones</p><p class="psp-ayuda">Marca cada sección que visites en el museo digital.</p></div>'+
     '<ul class="psp-grid">'+
      PARADAS.map(p=>'<li class="psp-item" data-clave="'+p.clave+'"><div class="psp-casilla"><i class="fa-solid '+p.icono+'" aria-hidden="true"></i><i class="fa-solid fa-check psp-ok" aria-hidden="true"></i></div><span>'+esc(p.etiqueta)+'</span></li>').join('')+
     '</ul>'+
     '<div class="psp-pie"><div class="psp-frase">Tu exploración también deja huella</div><div class="psp-sello" hidden><i class="fa-solid fa-paw"></i><span>MUDICET69<br>CETIS 69</span></div></div>'+
    '</div>'+
   '</div>'+
  '</div>';
 d.body.appendChild(box);
 const btn=box.querySelector('.psp-btn');
 btn.addEventListener('click',()=>btn.setAttribute('aria-expanded',String(box.classList.toggle('open'))));
 d.addEventListener('click',e=>{if(box.classList.contains('open')&&!box.contains(e.target))box.classList.remove('open')});
 return box;
}

function iniciarPasaporte(){
 cajaPasaporte=crearPasaporte();
 if(!cajaPasaporte)return;
 pintarPasaporte();
 const directa=PARADAS.find(p=>p.pag===archivoActual&&!p.sel);
 if(directa)sellar(directa.clave);
 if(esInicio)PARADAS.filter(p=>p.pag==='index.html'&&p.sel).forEach(p=>{
  const el=$(p.sel);
  if(!el)return;
  const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){sellar(p.clave);obs.disconnect()}}),{threshold:.4});
  obs.observe(el);
 });
}

/* ---------- instalar app ---------- */
let promptInstalar=null,botonInstalar=null;
function crearBotonInstalar(){
 if(botonInstalar||archivoActual==='moderar.html'||d.documentElement.classList.contains('kiosco'))return null;
 if(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true)return null;
 const b=d.createElement('button');
 b.type='button';b.className='instalar';b.hidden=true;
 b.innerHTML='<i class="fa-solid fa-circle-down" aria-hidden="true"></i> Instalar app';
 b.addEventListener('click',async()=>{
  if(!promptInstalar)return;
  b.disabled=true;
  promptInstalar.prompt();
  try{await promptInstalar.userChoice}catch(e){}
  promptInstalar=null;b.hidden=true;b.disabled=false;
 });
 d.body.appendChild(b);
 return b;
}
addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();
 if(d.documentElement.classList.contains('kiosco'))return;
 promptInstalar=e;
 if(!botonInstalar)botonInstalar=crearBotonInstalar();
 if(botonInstalar)botonInstalar.hidden=false;
});
addEventListener('appinstalled',()=>{
 promptInstalar=null;
 if(botonInstalar)botonInstalar.hidden=true;
 w.toast('Museo instalado. Ya puedes abrirlo como app.');
});

function armarKiosco(D){
 const K='c69_kiosco',par=new URLSearchParams(location.search).get('kiosco');
 let activo=false;
 try{
  if(par==='1')localStorage.setItem(K,'1');
  if(par==='0')localStorage.removeItem(K);
  activo=localStorage.getItem(K)==='1';
 }catch(e){activo=par==='1'}
 if(!activo)return;
 d.documentElement.classList.add('kiosco');
 const espera=((D&&D.ajustes&&D.ajustes.kiosco&&D.ajustes.kiosco.segundosInactividad)||90)*1000;
 const inicio=(D&&D.sitio&&D.sitio.inicio)||'index.html';
 let ultimo=Date.now();
 const tocar=()=>{ultimo=Date.now()};
 ['pointerdown','pointermove','keydown','wheel','touchstart','scroll'].forEach(n=>addEventListener(n,tocar,{passive:true,capture:true}));
 setInterval(()=>{
  if(Date.now()-ultimo<espera)return;
  ultimo=Date.now();
  if(modal.classList.contains('on')){modal.classList.remove('on');previo=null}
  const bq=$('.bq.on');if(bq)bq.classList.remove('on');
  if(d.fullscreenElement&&d.exitFullscreen)d.exitFullscreen().catch(()=>{});
  if(sellos.length){sellos=[];try{localStorage.removeItem(KP)}catch(e){}pintarPasaporte()}
  if(!esInicio){location.href=inicio;return}
  if(scrollY>0)scrollTo({top:0,behavior:'smooth'});
 },1000);
}

w.DATOS.then(D=>{
 const S=D.sitio,nav=$('#nav'),pie=$('footer');
 if(nav)armarNav(nav,S);
 if(pie)armarPie(pie,S);
 armarBuscador(D);
}).catch(()=>{});
w.DATOS.catch(()=>({})).then(armarKiosco);

w.alCargar(iniciarPasaporte);

w.alCargar(()=>{
 if(cuerpo.dataset.nix==='off'||w.__nixUI)return;
 const css=d.createElement('link');css.rel='stylesheet';css.href='nix.css';d.head.appendChild(css);
 ['nix-cerebro.js','nix.js'].forEach(u=>{const s=d.createElement('script');s.src=u;s.async=false;d.body.appendChild(s)});
});

if('serviceWorker' in navigator&&location.protocol!=='file:')w.alCargar(()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
