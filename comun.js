document.documentElement.classList.add('js');
(function(){var b=document.body;if(b&&b.dataset.tema==='off')return;if(!document.querySelector('link[href*="tema.css"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='tema.css';document.head.appendChild(l)}})();

(function(){

const w=window,d=document,cuerpo=d.body;

w.$=s=>d.querySelector(s);

w.$$=s=>d.querySelectorAll(s);

w.alCargar=fn=>d.readyState==='complete'?fn():addEventListener('load',fn);

w.DATOS=fetch('datos.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});



const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

const sinExt=s=>String(s).toLowerCase().replace(/\.html$/,'');

const num=(v,def)=>(v!==undefined&&v!==''&&!isNaN(+v))?+v:def;

const archivoActual=(()=>{

 let a='';

 try{a=decodeURIComponent(location.pathname.split('/').pop()||'')}catch(e){a=location.pathname.split('/').pop()||''}

 return sinExt(a);

})();

const esInicio=cuerpo.dataset.menu==='inicio';

const raiz=esInicio?'':'index.html';

const enlace=u=>u.charAt(0)==='#'?raiz+u:u;

const bloquear=b=>{d.documentElement.style.overflow=b?'hidden':''};

let swEsperando=null,botonOffline=null;



let tEl,tT;

w.toast=t=>{

 if(!tEl){tEl=d.createElement('div');tEl.className='toast';tEl.setAttribute('role','status');d.body.appendChild(tEl)}

 tEl.textContent=t;tEl.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>tEl.classList.remove('on'),2400);

};



const estiloExtra=d.createElement('style');

estiloExtra.textContent=`



.instalar[hidden]{display:none!important}



.instalar{position:fixed;right:1.2rem;bottom:1.2rem;z-index:90;display:flex;align-items:center;gap:.5rem;padding:.7rem 1.2rem;background:var(--negro,#1a1a1a);color:#fff;border:none;font-size:.7rem;letter-spacing:.08em;font-weight:600;box-shadow:0 10px 30px -14px rgba(0,0,0,.5);cursor:pointer;border-radius:30px}

.instalar:hover{opacity:.9}

.instalar:disabled{opacity:.6;cursor:wait}

.kiosco .instalar,.kiosco .offline-btn,.kiosco .sw-aviso{display:none!important}
body:has(.visor.inmersivo) :is(.instalar,.offline-btn,.sw-aviso){display:none!important}
.vm{position:fixed;inset:0;z-index:400;display:grid;place-items:center;padding:1rem;background:rgba(10,4,7,.88);backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}
.vm.on{opacity:1;visibility:visible}
.vm-box{position:relative;width:min(1100px,100%);border-radius:16px;overflow:hidden;background:#000;border:1px solid rgba(201,162,39,.5);box-shadow:0 30px 80px -20px rgba(0,0,0,.8);transform:scale(.97);transition:transform .3s}
.vm.on .vm-box{transform:none}
.vm video{display:block;width:100%;max-height:82vh;max-height:82dvh;background:#000}
.vm-x{position:absolute;top:.6rem;right:.6rem;z-index:2;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(20,18,20,.7);color:#fff;font-size:1.1rem;cursor:pointer}
.vm-x:hover{background:var(--guinda,#7a122e)}
@media (prefers-reduced-motion:reduce){.vm,.vm-box{transition:none}}

.offline-btn[hidden],.sw-aviso[hidden]{display:none!important}

.offline-btn{--p:0%;position:fixed;right:1.2rem;bottom:4.4rem;z-index:90;display:flex;align-items:center;gap:.5rem;padding:.7rem 1.2rem;color:#fff;border:1px solid rgba(255,255,255,.18);font-size:.7rem;letter-spacing:.08em;font-weight:600;box-shadow:0 10px 30px -14px rgba(0,0,0,.5);cursor:pointer;border-radius:30px;background:linear-gradient(to right,#7a122e var(--p),#1a1a1a var(--p))}

.offline-btn:hover{opacity:.9}

.offline-btn:disabled{cursor:progress}

.sw-aviso{position:fixed;left:50%;bottom:1.2rem;transform:translateX(-50%);z-index:95;display:flex;align-items:center;gap:.8rem;flex-wrap:wrap;justify-content:center;max-width:min(92vw,30rem);padding:.75rem 1.1rem;background:#1a1a1a;color:#fff;border:1px solid rgba(212,175,55,.45);border-radius:14px;font-size:.78rem;box-shadow:0 14px 40px -12px rgba(0,0,0,.6)}

.sw-aviso button{font:inherit;font-size:.68rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;padding:.45rem .9rem;border-radius:20px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff}

.sw-aviso button[data-a="si"]{background:#d4af37;border-color:#d4af37;color:#3a070f}

@media (max-width:560px){.instalar{right:.8rem;bottom:.8rem}}

[id]{scroll-margin-top:96px}

.dest-resalta{animation:destResalta 2.4s ease 1}

@keyframes destResalta{0%{box-shadow:0 0 0 0 rgba(122,18,46,0)}25%,60%{box-shadow:0 0 0 5px rgba(122,18,46,.5)}100%{box-shadow:0 0 0 0 rgba(122,18,46,0)}}



`;

d.head.appendChild(estiloExtra);



if(w.emailjs)w.emailjs.init({publicKey:'m81axakcxsf80Ad10'});

w.avisarAdmin=(tipo,detalle)=>{

 if(!w.emailjs)return;

 w.emailjs.send('service_h5gdy08','template_8fur77f',{tipo,detalle}).catch(e=>console.warn('[email]',e));

};



w.DATOS.catch(()=>w.toast('No se pudieron cargar los datos del sitio. Ábrelo desde un servidor, no con doble clic en el archivo.'));



const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:num(cuerpo.dataset.umbral,.1)});

const vigilar=()=>$$('.rv:not(.in)').forEach(el=>io.observe(el));

w.vigilar=vigilar;

if(cuerpo.dataset.reveal==='inmediato')vigilar();

const LOADER='<div class="ld-wrap" role="status" aria-live="polite"><span class="sr">Cargando el museo MUDICET69…</span>'+'<svg class="ld-svg" viewBox="-60 -820 6920 940" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ld-g" gradientUnits="userSpaceOnUse" x1="0" y1="-820" x2="6800" y2="120"><stop offset="0" stop-color="#5c0d22"/><stop offset=".5" stop-color="#7a122e"/><stop offset="1" stop-color="#c2185b"/></linearGradient></defs><path class="ld-l" pathLength="360" style="--i:0" d="M70.34370257966617 0.0V-700.0H233.31183611532626L522.6213960546282 -223.76024279210924H436.75796661608496L719.3088012139606 -700.0H882.2769347496206L883.9666160849772 0.0H701.5500758725341L699.8603945371775 -422.54779969650986H731.067526555387L520.242033383915 -68.89605462822459H432.37860394537176L215.10470409711684 -422.54779969650986H252.76024279210927V0.0Z"/><path class="ld-f" style="--i:0" d="M70.34370257966617 0.0V-700.0H233.31183611532626L522.6213960546282 -223.76024279210924H436.75796661608496L719.3088012139606 -700.0H882.2769347496206L883.9666160849772 0.0H701.5500758725341L699.8603945371775 -422.54779969650986H731.067526555387L520.242033383915 -68.89605462822459H432.37860394537176L215.10470409711684 -422.54779969650986H252.76024279210927V0.0Z"/><path class="ld-l" pathLength="360" style="--i:1" d="M1416.9309559939302 13.827769347496208Q1262.1373292867981 13.827769347496208 1175.240515933232 -71.0Q1088.3437025796661 -155.8277693474962 1088.3437025796661 -311.5864946889226V-700.0H1286.4848254931715V-317.6555386949924Q1286.4848254931715 -227.72534142640365 1321.6911987860394 -188.63960546282246Q1356.8975720789074 -149.55386949924127 1418.6206373292869 -149.55386949924127Q1481.0333839150228 -149.55386949924127 1515.8949165402123 -188.63960546282246Q1550.756449165402 -227.72534142640365 1550.756449165402 -317.6555386949924V-700.0H1745.5182094081943V-311.5864946889226Q1745.5182094081943 -155.8277693474962 1658.6213960546283 -71.0Q1571.7245827010622 13.827769347496208 1416.9309559939302 13.827769347496208Z"/><path class="ld-f" style="--i:1" d="M1416.9309559939302 13.827769347496208Q1262.1373292867981 13.827769347496208 1175.240515933232 -71.0Q1088.3437025796661 -155.8277693474962 1088.3437025796661 -311.5864946889226V-700.0H1286.4848254931715V-317.6555386949924Q1286.4848254931715 -227.72534142640365 1321.6911987860394 -188.63960546282246Q1356.8975720789074 -149.55386949924127 1418.6206373292869 -149.55386949924127Q1481.0333839150228 -149.55386949924127 1515.8949165402123 -188.63960546282246Q1550.756449165402 -227.72534142640365 1550.756449165402 -317.6555386949924V-700.0H1745.5182094081943V-311.5864946889226Q1745.5182094081943 -155.8277693474962 1658.6213960546283 -71.0Q1571.7245827010622 13.827769347496208 1416.9309559939302 13.827769347496208Z"/><path class="ld-l" pathLength="360" style="--i:2" d="M1950.3437025796661 0.0V-700.0H2281.3793626707134Q2397.1380880121396 -700.0 2485.0519726858874 -657.0345220030349Q2572.9658573596357 -614.0690440060698 2622.345220030349 -535.913884673748Q2671.724582701062 -457.7587253414264 2671.724582701062 -350.0Q2671.724582701062 -242.93095599393018 2622.345220030349 -164.43095599393018Q2572.9658573596357 -85.9309559939302 2485.0519726858874 -42.9654779969651Q2397.1380880121396 0.0 2281.3793626707134 0.0ZM2148.4848254931712 -157.6229135053111H2272.6206373292866Q2332.861153262519 -157.6229135053111 2377.4984825493175 -180.50189681335357Q2422.1358118361154 -203.38088012139605 2447.0147951441577 -246.77693474962064Q2471.8937784522004 -290.1729893778452 2471.8937784522004 -350.0Q2471.8937784522004 -410.8270106221548 2447.0147951441577 -453.72306525037936Q2422.1358118361154 -496.61911987860395 2377.4984825493175 -519.4981031866464Q2332.861153262519 -542.3770864946889 2272.6206373292866 -542.3770864946889H2148.4848254931712Z"/><path class="ld-f" style="--i:2" d="M1950.3437025796661 0.0V-700.0H2281.3793626707134Q2397.1380880121396 -700.0 2485.0519726858874 -657.0345220030349Q2572.9658573596357 -614.0690440060698 2622.345220030349 -535.913884673748Q2671.724582701062 -457.7587253414264 2671.724582701062 -350.0Q2671.724582701062 -242.93095599393018 2622.345220030349 -164.43095599393018Q2572.9658573596357 -85.9309559939302 2485.0519726858874 -42.9654779969651Q2397.1380880121396 0.0 2281.3793626707134 0.0ZM2148.4848254931712 -157.6229135053111H2272.6206373292866Q2332.861153262519 -157.6229135053111 2377.4984825493175 -180.50189681335357Q2422.1358118361154 -203.38088012139605 2447.0147951441577 -246.77693474962064Q2471.8937784522004 -290.1729893778452 2471.8937784522004 -350.0Q2471.8937784522004 -410.8270106221548 2447.0147951441577 -453.72306525037936Q2422.1358118361154 -496.61911987860395 2377.4984825493175 -519.4981031866464Q2332.861153262519 -542.3770864946889 2272.6206373292866 -542.3770864946889H2148.4848254931712Z"/><path class="ld-l" pathLength="360" style="--i:3" d="M2846.343702579666 0.0V-700.0H3044.4848254931712V0.0Z"/><path class="ld-f" style="--i:3" d="M2846.343702579666 0.0V-700.0H3044.4848254931712V0.0Z"/><path class="ld-l" pathLength="360" style="--i:4" d="M3603.6896813353565 13.827769347496208Q3520.93095599393 13.827769347496208 3450.5170713201824 -12.672230652503792Q3380.103186646434 -39.17223065250379 3328.3789833080427 -88.0170713201821Q3276.654779969651 -136.8619119878604 3247.9650986342945 -203.39643399089528Q3219.275417298938 -269.9309559939302 3219.275417298938 -350.0Q3219.275417298938 -430.0690440060698 3247.9650986342945 -496.6035660091047Q3276.654779969651 -563.1380880121396 3328.534142640364 -611.9829286798179Q3380.413505311077 -660.8277693474962 3450.8273899848255 -687.3277693474962Q3521.2412746585737 -713.8277693474962 3604.0 -713.8277693474962Q3700.793626707132 -713.8277693474962 3777.3455993930197 -680.1551593323218Q3853.8975720789076 -646.4825493171472 3904.656297420334 -582.206373292868L3778.930197268589 -468.1358118361153Q3745.4476479514415 -508.06676783004553 3704.534142640364 -529.2564491654022Q3663.6206373292866 -550.4461305007587 3613.827769347496 -550.4461305007587Q3570.6213960546283 -550.4461305007587 3535.0356600910472 -536.2738998482549Q3499.4499241274657 -522.1016691957511 3473.6054628224583 -495.53300455235205Q3447.7610015174505 -468.964339908953 3433.433611532625 -431.9647192716237Q3419.1062215477996 -394.9650986342944 3419.1062215477996 -350.0Q3419.1062215477996 -305.0349013657056 3433.433611532625 -268.03528072837634Q3447.7610015174505 -231.03566009104705 3473.6054628224583 -204.46699544764795Q3499.4499241274657 -177.89833080424887 3535.0356600910472 -163.72610015174507Q3570.6213960546283 -149.55386949924127 3613.827769347496 -149.55386949924127Q3663.6206373292866 -149.55386949924127 3704.534142640364 -170.74355083459787Q3745.4476479514415 -191.93323216995447 3778.930197268589 -232.17450682852808L3904.656297420334 -118.10394537177541Q3853.8975720789076 -54.51745068285281 3777.3455993930197 -20.3448406676783Q3700.793626707132 13.827769347496208 3603.6896813353565 13.827769347496208Z"/><path class="ld-f" style="--i:4" d="M3603.6896813353565 13.827769347496208Q3520.93095599393 13.827769347496208 3450.5170713201824 -12.672230652503792Q3380.103186646434 -39.17223065250379 3328.3789833080427 -88.0170713201821Q3276.654779969651 -136.8619119878604 3247.9650986342945 -203.39643399089528Q3219.275417298938 -269.9309559939302 3219.275417298938 -350.0Q3219.275417298938 -430.0690440060698 3247.9650986342945 -496.6035660091047Q3276.654779969651 -563.1380880121396 3328.534142640364 -611.9829286798179Q3380.413505311077 -660.8277693474962 3450.8273899848255 -687.3277693474962Q3521.2412746585737 -713.8277693474962 3604.0 -713.8277693474962Q3700.793626707132 -713.8277693474962 3777.3455993930197 -680.1551593323218Q3853.8975720789076 -646.4825493171472 3904.656297420334 -582.206373292868L3778.930197268589 -468.1358118361153Q3745.4476479514415 -508.06676783004553 3704.534142640364 -529.2564491654022Q3663.6206373292866 -550.4461305007587 3613.827769347496 -550.4461305007587Q3570.6213960546283 -550.4461305007587 3535.0356600910472 -536.2738998482549Q3499.4499241274657 -522.1016691957511 3473.6054628224583 -495.53300455235205Q3447.7610015174505 -468.964339908953 3433.433611532625 -431.9647192716237Q3419.1062215477996 -394.9650986342944 3419.1062215477996 -350.0Q3419.1062215477996 -305.0349013657056 3433.433611532625 -268.03528072837634Q3447.7610015174505 -231.03566009104705 3473.6054628224583 -204.46699544764795Q3499.4499241274657 -177.89833080424887 3535.0356600910472 -163.72610015174507Q3570.6213960546283 -149.55386949924127 3613.827769347496 -149.55386949924127Q3663.6206373292866 -149.55386949924127 3704.534142640364 -170.74355083459787Q3745.4476479514415 -191.93323216995447 3778.930197268589 -232.17450682852808L3904.656297420334 -118.10394537177541Q3853.8975720789076 -54.51745068285281 3777.3455993930197 -20.3448406676783Q3700.793626707132 13.827769347496208 3603.6896813353565 13.827769347496208Z"/><path class="ld-l" pathLength="360" style="--i:5" d="M4055.343702579666 0.0V-700.0H4603.5523520485585V-546.5151745068285H4250.726100151745V-153.48482549317148H4616.862670713202V0.0ZM4236.898330804249 -281.48179059180575V-428.8285280728376H4561.931714719271V-281.48179059180575Z"/><path class="ld-f" style="--i:5" d="M4055.343702579666 0.0V-700.0H4603.5523520485585V-546.5151745068285H4250.726100151745V-153.48482549317148H4616.862670713202V0.0ZM4236.898330804249 -281.48179059180575V-428.8285280728376H4561.931714719271V-281.48179059180575Z"/><path class="ld-l" pathLength="360" style="--i:6" d="M4945.619878603946 0.0V-543.0667678300456H4731.0V-700H5358.380880121396V-543.0667678300456H5143.7610015174505V0.0Z"/><path class="ld-f" style="--i:6" d="M4945.619878603946 0.0V-543.0667678300456H4731.0V-700H5358.380880121396V-543.0667678300456H5143.7610015174505V0.0Z"/><path class="ld-l" pathLength="360" style="--i:7" d="M5790.483308042489 13.827769347496208Q5692.345220030349 13.827769347496208 5619.482928679818 -25.29286798179059Q5546.620637329287 -64.41350531107739 5506.448027314113 -141.2238239757208Q5466.275417298938 -218.0341426403642 5466.275417298938 -331.4135053110774Q5466.275417298938 -453.4825493171472 5513.413505311078 -538.7412746585736Q5560.551593323217 -624.0 5644.482928679818 -668.913884673748Q5728.414264036419 -713.8277693474962 5838.449165402124 -713.8277693474962Q5897.035660091047 -713.8277693474962 5951.277314112292 -700.5690440060698Q6005.518968133536 -687.3103186646434 6043.657056145676 -662.551593323217L5971.690440060698 -521.1358118361153Q5941.621396054628 -542.2048558421851 5909.34559939302 -549.7048558421851Q5877.069802731411 -557.2048558421851 5842.518209408194 -557.2048558421851Q5761.588012139606 -557.2048558421851 5713.502276176025 -508.1881638846737Q5665.416540212443 -459.1714719271624 5665.416540212443 -364.5174506828528Q5665.416540212443 -347.96585735963583 5665.882018209408 -329.5868740515933Q5666.347496206374 -311.2078907435508 5668.519726858877 -292.4840667678301L5619.484825493171 -333.035660091047Q5638.553869499241 -369.51820940819425 5667.260622154779 -394.56980273141124Q5695.967374810319 -419.62139605462824 5735.294764795144 -432.5868740515933Q5774.62215477997 -445.5523520485584 5824.242792109257 -445.5523520485584Q5890.104704097117 -445.5523520485584 5944.449544764795 -418.36267071320185Q5998.794385432473 -391.1729893778452 6031.673748103187 -341.79362670713203Q6064.5531107739 -292.41426403641884 6064.5531107739 -224.6555386949924Q6064.5531107739 -151.8277693474962 6027.949544764795 -98.2242033383915Q5991.34597875569 -44.6206373292868 5929.173368740516 -15.396433990895297Q5867.000758725341 13.827769347496208 5790.483308042489 13.827769347496208ZM5777.896813353566 -127.44992412746586Q5805.723823975721 -127.44992412746586 5827.344081942337 -138.12215477996966Q5848.964339908953 -148.79438543247346 5860.912367223065 -168.67336874051594Q5872.860394537178 -188.55235204855842 5872.860394537178 -215.5174506828528Q5872.860394537178 -256.2754172989378 5846.498861911989 -280.27503793626704Q5820.137329286798 -304.27465857359635 5776.655538694992 -304.27465857359635Q5748.207890743551 -304.27465857359635 5726.62215477997 -292.94726858877084Q5705.0364188163885 -281.6198786039454 5692.433232169955 -261.7408952959029Q5679.83004552352 -241.8619119878604 5679.83004552352 -215.20713201820942Q5679.83004552352 -189.4833080424886 5691.967754172989 -169.60432473444612Q5704.105462822458 -149.72534142640365 5726.0015174506825 -138.58763277693475Q5747.897572078908 -127.44992412746586 5777.896813353566 -127.44992412746586Z"/><path class="ld-f" style="--i:7" d="M5790.483308042489 13.827769347496208Q5692.345220030349 13.827769347496208 5619.482928679818 -25.29286798179059Q5546.620637329287 -64.41350531107739 5506.448027314113 -141.2238239757208Q5466.275417298938 -218.0341426403642 5466.275417298938 -331.4135053110774Q5466.275417298938 -453.4825493171472 5513.413505311078 -538.7412746585736Q5560.551593323217 -624.0 5644.482928679818 -668.913884673748Q5728.414264036419 -713.8277693474962 5838.449165402124 -713.8277693474962Q5897.035660091047 -713.8277693474962 5951.277314112292 -700.5690440060698Q6005.518968133536 -687.3103186646434 6043.657056145676 -662.551593323217L5971.690440060698 -521.1358118361153Q5941.621396054628 -542.2048558421851 5909.34559939302 -549.7048558421851Q5877.069802731411 -557.2048558421851 5842.518209408194 -557.2048558421851Q5761.588012139606 -557.2048558421851 5713.502276176025 -508.1881638846737Q5665.416540212443 -459.1714719271624 5665.416540212443 -364.5174506828528Q5665.416540212443 -347.96585735963583 5665.882018209408 -329.5868740515933Q5666.347496206374 -311.2078907435508 5668.519726858877 -292.4840667678301L5619.484825493171 -333.035660091047Q5638.553869499241 -369.51820940819425 5667.260622154779 -394.56980273141124Q5695.967374810319 -419.62139605462824 5735.294764795144 -432.5868740515933Q5774.62215477997 -445.5523520485584 5824.242792109257 -445.5523520485584Q5890.104704097117 -445.5523520485584 5944.449544764795 -418.36267071320185Q5998.794385432473 -391.1729893778452 6031.673748103187 -341.79362670713203Q6064.5531107739 -292.41426403641884 6064.5531107739 -224.6555386949924Q6064.5531107739 -151.8277693474962 6027.949544764795 -98.2242033383915Q5991.34597875569 -44.6206373292868 5929.173368740516 -15.396433990895297Q5867.000758725341 13.827769347496208 5790.483308042489 13.827769347496208ZM5777.896813353566 -127.44992412746586Q5805.723823975721 -127.44992412746586 5827.344081942337 -138.12215477996966Q5848.964339908953 -148.79438543247346 5860.912367223065 -168.67336874051594Q5872.860394537178 -188.55235204855842 5872.860394537178 -215.5174506828528Q5872.860394537178 -256.2754172989378 5846.498861911989 -280.27503793626704Q5820.137329286798 -304.27465857359635 5776.655538694992 -304.27465857359635Q5748.207890743551 -304.27465857359635 5726.62215477997 -292.94726858877084Q5705.0364188163885 -281.6198786039454 5692.433232169955 -261.7408952959029Q5679.83004552352 -241.8619119878604 5679.83004552352 -215.20713201820942Q5679.83004552352 -189.4833080424886 5691.967754172989 -169.60432473444612Q5704.105462822458 -149.72534142640365 5726.0015174506825 -138.58763277693475Q5747.897572078908 -127.44992412746586 5777.896813353566 -127.44992412746586Z"/><path class="ld-l" pathLength="360" style="--i:8" d="M6393.448406676783 13.827769347496208Q6334.86191198786 13.827769347496208 6280.775417298937 0.5690440060698032Q6226.688922610015 -12.689681335356601 6188.240515933232 -37.44840667678301L6260.207132018209 -178.86418816388468Q6290.276176024279 -157.7951441578149 6322.707132018209 -150.2951441578149Q6355.13808801214 -142.7951441578149 6389.379362670713 -142.7951441578149Q6470.309559939302 -142.7951441578149 6518.395295902883 -191.81183611532626Q6566.481031866464 -240.82852807283763 6566.481031866464 -335.4825493171472Q6566.481031866464 -352.03414264036417 6566.015553869499 -370.4131259484067Q6565.550075872534 -388.7921092564492 6563.37784522003 -407.5159332321699L6612.412746585736 -366.964339908953Q6594.343702579667 -330.48179059180575 6565.136949924128 -305.43019726858876Q6535.930197268589 -280.37860394537176 6496.7579666160855 -267.4131259484067Q6457.585735963581 -254.44764795144158 6407.654779969651 -254.44764795144158Q6342.103186646434 -254.44764795144158 6287.603186646434 -281.63732928679815Q6233.103186646434 -308.8270106221548 6200.223823975721 -358.5512139605463Q6167.344461305008 -408.2754172989378 6167.344461305008 -475.3444613050076Q6167.344461305008 -548.4825493171472 6203.948027314113 -601.9309559939302Q6240.551593323217 -655.3793626707132 6302.879362670714 -684.6035660091047Q6365.207132018209 -713.8277693474962 6441.414264036419 -713.8277693474962Q6539.862670713202 -713.8277693474962 6612.569802731411 -674.7071320182094Q6685.2769347496205 -635.5864946889226 6725.449544764795 -559.1210166919575Q6765.62215477997 -482.6555386949924 6765.62215477997 -368.5864946889226Q6765.62215477997 -246.5174506828528 6718.48406676783 -161.25872534142638Q6671.34597875569 -76.0 6587.91464339909 -31.086115326251896Q6504.483308042489 13.827769347496208 6393.448406676783 13.827769347496208ZM6455.242033383915 -395.72534142640365Q6483.689681335357 -395.72534142640365 6505.775417298938 -407.05273141122916Q6527.861153262519 -418.3801213960546 6539.964339908953 -438.4142640364188Q6552.067526555387 -458.448406676783 6552.067526555387 -484.7928679817906Q6552.067526555387 -510.8270106221548 6540.274658573597 -530.5508345978756Q6528.481790591806 -550.2746585735963 6506.396054628225 -561.4123672230652Q6484.310318664643 -572.5500758725341 6454.000758725341 -572.5500758725341Q6426.173748103187 -572.5500758725341 6404.898330804249 -561.8778452200304Q6383.622913505311 -551.2056145675266 6371.33004552352 -531.4817905918057Q6359.03717754173 -511.75796661608496 6359.03717754173 -484.4825493171472Q6359.03717754173 -443.7245827010622 6385.743550834598 -419.72496206373296Q6412.449924127466 -395.72534142640365 6455.242033383915 -395.72534142640365Z"/><path class="ld-f" style="--i:8" d="M6393.448406676783 13.827769347496208Q6334.86191198786 13.827769347496208 6280.775417298937 0.5690440060698032Q6226.688922610015 -12.689681335356601 6188.240515933232 -37.44840667678301L6260.207132018209 -178.86418816388468Q6290.276176024279 -157.7951441578149 6322.707132018209 -150.2951441578149Q6355.13808801214 -142.7951441578149 6389.379362670713 -142.7951441578149Q6470.309559939302 -142.7951441578149 6518.395295902883 -191.81183611532626Q6566.481031866464 -240.82852807283763 6566.481031866464 -335.4825493171472Q6566.481031866464 -352.03414264036417 6566.015553869499 -370.4131259484067Q6565.550075872534 -388.7921092564492 6563.37784522003 -407.5159332321699L6612.412746585736 -366.964339908953Q6594.343702579667 -330.48179059180575 6565.136949924128 -305.43019726858876Q6535.930197268589 -280.37860394537176 6496.7579666160855 -267.4131259484067Q6457.585735963581 -254.44764795144158 6407.654779969651 -254.44764795144158Q6342.103186646434 -254.44764795144158 6287.603186646434 -281.63732928679815Q6233.103186646434 -308.8270106221548 6200.223823975721 -358.5512139605463Q6167.344461305008 -408.2754172989378 6167.344461305008 -475.3444613050076Q6167.344461305008 -548.4825493171472 6203.948027314113 -601.9309559939302Q6240.551593323217 -655.3793626707132 6302.879362670714 -684.6035660091047Q6365.207132018209 -713.8277693474962 6441.414264036419 -713.8277693474962Q6539.862670713202 -713.8277693474962 6612.569802731411 -674.7071320182094Q6685.2769347496205 -635.5864946889226 6725.449544764795 -559.1210166919575Q6765.62215477997 -482.6555386949924 6765.62215477997 -368.5864946889226Q6765.62215477997 -246.5174506828528 6718.48406676783 -161.25872534142638Q6671.34597875569 -76.0 6587.91464339909 -31.086115326251896Q6504.483308042489 13.827769347496208 6393.448406676783 13.827769347496208ZM6455.242033383915 -395.72534142640365Q6483.689681335357 -395.72534142640365 6505.775417298938 -407.05273141122916Q6527.861153262519 -418.3801213960546 6539.964339908953 -438.4142640364188Q6552.067526555387 -458.448406676783 6552.067526555387 -484.7928679817906Q6552.067526555387 -510.8270106221548 6540.274658573597 -530.5508345978756Q6528.481790591806 -550.2746585735963 6506.396054628225 -561.4123672230652Q6484.310318664643 -572.5500758725341 6454.000758725341 -572.5500758725341Q6426.173748103187 -572.5500758725341 6404.898330804249 -561.8778452200304Q6383.622913505311 -551.2056145675266 6371.33004552352 -531.4817905918057Q6359.03717754173 -511.75796661608496 6359.03717754173 -484.4825493171472Q6359.03717754173 -443.7245827010622 6385.743550834598 -419.72496206373296Q6412.449924127466 -395.72534142640365 6455.242033383915 -395.72534142640365Z"/></svg>'+'</div>';

const ldEl=$('#loader');if(ldEl)ldEl.innerHTML=LOADER;

w.alCargar(()=>setTimeout(()=>{const l=$('#loader');if(l)l.classList.add('off');vigilar()},num(cuerpo.dataset.carga,900)));



let previo=null;

const modal=d.createElement('div');

modal.className='modal';modal.id='modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-labelledby','mT');

modal.innerHTML='<div class="mbox"><button class="mx" aria-label="Cerrar"><i class="fa-solid fa-xmark"></i></button><figure class="slot" id="mImg"><i class="fa-regular fa-image"></i></figure><div class="mtxt"><h3 id="mT"></h3><div class="meta" id="mM"></div><p id="mD"></p><div class="thumbs" id="mTh"><figure class="slot"><i class="fa-regular fa-image"></i></figure><figure class="slot"><i class="fa-regular fa-image"></i></figure><figure class="slot"><i class="fa-regular fa-image"></i></figure></div></div></div>';

d.body.appendChild(modal);

w.modal=modal;

w.closeM=()=>{modal.classList.remove('on');bloquear(false);if(previo&&d.contains(previo))previo.focus()};

w.openM=o=>{

 $('#mT').textContent=o.n;$('#mM').textContent=o.r;$('#mD').textContent=o.d;$('#mImg').dataset.slot=o.k;

 $('#mTh').style.display=o.th===false?'none':'';

 if(!modal.classList.contains('on'))previo=d.activeElement;

 modal.classList.add('on');bloquear(true);modal.querySelector('.mx').focus();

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

  const act=!esInicio&&sinExt(m.u.split(/[?#]/)[0])===archivoActual?' class="act"':'';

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



const RELLENO=/nombre del (docente|proyecto)|describe aqu[ií]|t[ií]tulo de la imagen|breve descripci[oó]n del registro|informaci[oó]n ampliada|^materia$/i;

w.esRelleno=s=>RELLENO.test(String(s||'').trim());

const PALABRAS_VACIAS=new Set(['de','del','la','las','el','los','y','en','a','al','un','una','para','por','con','sobre']);

const distancia=(a,b)=>{

 if(Math.abs(a.length-b.length)>1)return 9;

 let fila=Array.from({length:b.length+1},(_,j)=>j);

 for(let i=1;i<=a.length;i++){

  const nueva=[i];

  for(let j=1;j<=b.length;j++)nueva[j]=Math.min(fila[j]+1,nueva[j-1]+1,fila[j-1]+(a[i-1]===b[j-1]?0:1));

  fila=nueva;

 }

 return fila[b.length];

};

function puntuar(it,ts){

 let p=0;

 for(const t of ts){

  const pos=it.n.indexOf(t);

  if(pos===0)p+=6;

  else if(pos>0&&/[^a-z0-9]/.test(it.n[pos-1]))p+=4;

  else if(pos>0&&t.length>=3)p+=2;

  else if(t.length>=3&&it.m.includes(t))p+=1;

  else if(t.length>=5&&it.nw.some(x=>distancia(x,t)<=1))p+=1;

  else return 0;

 }

 const frase=ts.join(' ');

 if(ts.length>1&&it.n.includes(frase))p+=5;

 if(it.n===frase)p+=10;

 return p;

}

function indice(D){

 const lista=[],vistos=new Set();

 const inicio=D.sitio.inicio;

 const rel=u=>(esInicio&&u.startsWith(inicio))?(u.slice(inicio.length)||'#inicio'):u;

 const dest=(pag,id,era)=>pag+'?ir=1'+(era?'&era='+era:'')+(id?'#'+id:'');

 const add=(k,t,x,u)=>{

  const clave=u+'|'+t+'|'+x;

  if(!t||vistos.has(clave))return;

  vistos.add(clave);

  const n=norm(t);

  lista.push({k,t,x:x||'',u:rel(u),n,nw:n.split(/[^a-z0-9]+/).filter(Boolean),m:norm((x||'')+' '+k)});

 };

 D.sitio.paginas.forEach(p=>add('Página',p.t,p.x,p.u));

 (D.hitos||[]).forEach(h=>{

  const y=h.y;

  add('Línea del tiempo',y+' · '+h.t,h.d,dest(inicio,'linea',y));

  (h.s||[]).forEach((s,i)=>add('Oferta educativa',s[1],'Especialidad · '+y,dest(inicio,'espec-'+y+'-'+(i+1),y)));

  (h.docentes||[]).forEach((o,k)=>{

   if(w.esRelleno(o.n))return;

   add('Docentes',o.n,(w.esRelleno(o.m)?'':o.m+' · ')+'Generación '+y,dest(inicio,'docente-'+y+'-'+(k+1),y));

  });

 });

 (D.eventos||[]).forEach((e,i)=>add('Eventos',e.n,e.t,dest(inicio,'evento-'+(i+1))));

 (D.proyectos||[]).forEach((p,i)=>add('Proyectos de estudiantes',p.n,p.t,dest(inicio,'proyecto-'+(i+1))));

 (D.exalumnos||[]).forEach((e,i)=>add('Exalumnos',e.n,[e.r,e.d].filter(Boolean).join(' · '),dest(inicio,'exalumno-'+(i+1))));

 (D.ciencia||[]).forEach((c,i)=>{if(!w.esRelleno(c.n))add('Ciencia',c.n,[c.r,c.d].filter(Boolean).join(' · '),dest(inicio,'ciencia-'+(i+1)))});

 (D.premios||[]).forEach((p,i)=>add('Salón de la fama',p.n,[p.l,p.y,p.p].filter(Boolean).join(' · '),dest('salon-fama.html','premio-'+(i+1))));

 (D.archivo||[]).forEach((a,i)=>add('Archivo fotográfico',a.c,'Década '+a.d+'0s',dest('archivo-fotografico.html','archivo-'+(i+1))));

 const C=D.creditos||{};

 (C.equipo||[]).forEach(p=>add('Créditos',p.nombre,p.rol+(p.detalle?' · '+p.detalle:''),'creditos.html'));

 (C.fuentes||[]).forEach(f=>add('Créditos',f.tipo,f.fuente,'creditos.html'));

 return lista;

}

function armarBuscador(D){

 const items=indice(D);

 const panel=d.createElement('div');

 panel.className='bq';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label','Buscar en el sitio');

 panel.innerHTML='<div class="bq-box"><div class="bq-in"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" id="bqIn" role="combobox" aria-controls="bqLista" aria-expanded="true" aria-autocomplete="list" placeholder="Buscar en todo el museo" aria-label="Buscar en todo el museo" autocomplete="off"><kbd>ESC</kbd></div><ul class="bq-list" id="bqLista" role="listbox"></ul></div>';

 d.body.appendChild(panel);

 const input=panel.querySelector('#bqIn'),lista=panel.querySelector('#bqLista');

 let sel=-1,retorno=null,res=[];

 const abierto=()=>panel.classList.contains('on');

 const marcar=()=>{

  lista.querySelectorAll('li[role=option]').forEach((li,i)=>{

   li.setAttribute('aria-selected',String(i===sel));

   li.firstElementChild.classList.toggle('on',i===sel);

  });

  if(sel>=0)input.setAttribute('aria-activedescendant','bq-o'+sel);

  else input.removeAttribute('aria-activedescendant');

 };

 const pintar=()=>{

  if(!res.length){

   lista.innerHTML=input.value.trim()?'<li class="bq-vacio">Nada coincide con tu búsqueda. Prueba con una palabra menos o revisa la ortografía.</li>':'<li class="bq-vacio">Escribe un nombre, un año o una palabra.</li>';

   marcar();return;

  }

  lista.innerHTML=res.map((r,i)=>`<li role="option" id="bq-o${i}" aria-selected="false"><a href="${esc(r.u)}"><small>${esc(r.k)}</small><b>${esc(r.t)}</b>${r.x?`<span>${esc(r.x.length>110?r.x.slice(0,107)+'…':r.x)}</span>`:''}</a></li>`).join('');

  marcar();

 };

 const buscar=()=>{

  const crudas=norm(input.value).split(/[^a-z0-9]+/).filter(t=>t.length>1);

  let ts=crudas.filter(t=>!PALABRAS_VACIAS.has(t));

  if(!ts.length)ts=crudas;

  res=ts.length?items.map(it=>({it,p:puntuar(it,ts)})).filter(o=>o.p>0).sort((a,b)=>b.p-a.p).slice(0,12).map(o=>o.it):[];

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

  marcar();

  const a=lista.querySelectorAll('a')[sel];

  if(a)a.scrollIntoView({block:'nearest'});

 };

 input.addEventListener('input',buscar);

 panel.addEventListener('click',e=>{if(e.target===panel)cerrar()});

 lista.addEventListener('click',e=>{

  const a=e.target.closest('a');

  if(!a)return;

  e.preventDefault();

  cerrar();

  navegar(a.getAttribute('href'));

 });

 addEventListener('keydown',e=>{

  if(abierto()){

   if(e.key==='Escape'){e.preventDefault();cerrar()}

   else if(e.key==='ArrowDown'){e.preventDefault();mover(1)}

   else if(e.key==='ArrowUp'){e.preventDefault();mover(-1)}

   else if(e.key==='Enter'&&sel>=0){e.preventDefault();const h=res[sel].u;cerrar();navegar(h)}

   else if(e.key==='Tab'){e.preventDefault();input.focus()}

   return;

  }

  const t=e.target,campo=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

  if(e.key==='/'&&!campo&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!modal.classList.contains('on')){e.preventDefault();abrir()}

 });

 const boton=$('#busq');

 if(boton)boton.addEventListener('click',abrir);

}

function navegar(href){

 const u=new URL(href,location.href);

 const pag=p=>(p.split('/').pop()||'index.html').toLowerCase();

 if(pag(u.pathname)===pag(location.pathname)){

  if(u.searchParams.get('ir')==='1'){

   history.pushState(null,'',u.pathname+u.search+u.hash);

   irADestino();

  }else location.hash=u.hash;

 }else location.href=u.href;

}

let destinoN=0;

function irADestino(){

 const p=new URLSearchParams(location.search);

 if(p.get('ir')!=='1')return;

 const era=p.get('era');let id=location.hash.slice(1);try{id=decodeURIComponent(id)}catch(e){}

 const n=++destinoN,t0=Date.now();

 const paso=()=>{

  if(n!==destinoN)return;

  const b=era?$('[data-year="'+era+'"]'):null;

  if(b&&!b.classList.contains('on'))b.click();

  const el=id?d.getElementById(id):null;

  if(!el||(era&&!b)){

   if(Date.now()-t0<8000)setTimeout(paso,90);

   return;

  }

  el.scrollIntoView({behavior:'smooth',block:'start'});

  el.classList.remove('dest-resalta');void el.offsetWidth;el.classList.add('dest-resalta');

  setTimeout(()=>el.classList.remove('dest-resalta'),2600);

  if(el.hasAttribute('data-abrir'))setTimeout(()=>{if(n===destinoN)el.click()},700);

 };

 paso();

}

w.alCargar(irADestino);



try{localStorage.removeItem('cetis69_pasaporte')}catch(e){}

let promptInstalar=null,botonInstalar=null;

function crearBotonInstalar(){

 if(botonInstalar||archivoActual==='moderar'||d.documentElement.classList.contains('kiosco'))return null;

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

  if(swEsperando){swEsperando.postMessage({tipo:'SALTAR'});swEsperando=null;return}

  if(modal.classList.contains('on')){modal.classList.remove('on');bloquear(false);previo=null}

  const bq=$('.bq.on');if(bq)bq.classList.remove('on');

  if(d.fullscreenElement&&d.exitFullscreen)d.exitFullscreen().catch(()=>{});

  

  if(!esInicio){location.href=inicio;return}

  if(scrollY>0)scrollTo({top:0,behavior:'smooth'});

 },1000);

}



w.DATOS.then(D=>{

 const S=D.sitio,nav=$('#nav'),pie=$('footer');

 /* cada bloque va aparte: si uno falla, los demás se arman igual y el error se ve en consola */

 [()=>{if(nav)armarNav(nav,S)},()=>{if(pie)armarPie(pie,S)},()=>armarBuscador(D)].forEach(f=>{

  try{f()}catch(e){console.error('[comun]',e)}

 });

 w.vigilar();

}).catch(e=>console.error('[comun] datos',e));

w.DATOS.catch(()=>({})).then(armarKiosco);







w.alCargar(()=>{

 if(cuerpo.dataset.nix==='off'||w.__nixUI)return;

 const css=d.createElement('link');css.rel='stylesheet';css.href='nix.css';d.head.appendChild(css);

 ['nix-cerebro.js','nix.js'].forEach(u=>{const s=d.createElement('script');s.src=u;s.async=false;d.body.appendChild(s)});

});



const enviarSW=msg=>navigator.serviceWorker.ready.then(reg=>{if(reg.active)reg.active.postMessage(msg)}).catch(()=>{});



function ofrecerActualizacion(sw){

 swEsperando=sw;

 if(d.documentElement.classList.contains('kiosco')||$('.sw-aviso'))return;

 const b=d.createElement('div');

 b.className='sw-aviso';b.setAttribute('role','status');

 b.innerHTML='<span>Hay una versión nueva del museo.</span><button type="button" data-a="si">Actualizar</button><button type="button" data-a="no">Después</button>';

 b.addEventListener('click',e=>{

  const a=e.target.dataset&&e.target.dataset.a;

  if(a==='si'){sw.postMessage({tipo:'SALTAR'});b.querySelector('span').textContent='Actualizando…'}

  else if(a==='no')b.remove();

 });

 d.body.appendChild(b);

}



function crearBotonOffline(){

 if(botonOffline||archivoActual==='moderar'||d.documentElement.classList.contains('kiosco'))return;

 const b=d.createElement('button');

 b.type='button';b.className='offline-btn';b.hidden=true;

 b.innerHTML='<i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i><span>Usar sin conexión</span>';

 b.addEventListener('click',()=>{

  if(!navigator.onLine){w.toast('Necesitas conexión para descargar.');return}

  b.disabled=true;

  b.querySelector('span').textContent='Preparando…';

  enviarSW({tipo:'DESCARGAR'});

 });

 d.body.appendChild(b);

 botonOffline=b;

}



function alMensajeSW(e){

 const m=e.data||{};

 if(m.tipo==='fallos'){

  if(m.lista&&m.lista.length)console.warn('[sw] Archivos que no se pudieron guardar:',m.lista);

 }else if(m.tipo==='estado'){

  if(m.guardados<m.total){crearBotonOffline();if(botonOffline)botonOffline.hidden=false}

  else if(botonOffline)botonOffline.hidden=true;

 }else if(m.tipo==='progreso'){

  if(!botonOffline)return;

  const p=Math.round(100*Math.min(1,(m.hechos+Math.min(1,m.fraccion||0))/m.total));

  botonOffline.disabled=true;

  botonOffline.style.setProperty('--p',p+'%');

  botonOffline.querySelector('span').textContent='Descargando '+p+' %';

 }else if(m.tipo==='listo'){

  if(!botonOffline)return;

  if(m.fallos&&m.fallos.length){

   botonOffline.disabled=false;

   botonOffline.style.setProperty('--p','0%');

   botonOffline.querySelector('span').textContent='Reintentar descarga';

   w.toast('No se pudieron descargar '+m.fallos.length+' archivos.');

   console.warn('[sw] Descarga incompleta:',m.fallos);

  }else{

   botonOffline.hidden=true;

   w.toast('Listo: el recorrido 3D ya funciona sin conexión.');

   try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(err){}

  }

 }

}



function iniciarSW(){

 if(!('serviceWorker' in navigator)||location.protocol==='file:')return;

 const habiaControl=!!navigator.serviceWorker.controller;

 let recargando=false;



 navigator.serviceWorker.addEventListener('controllerchange',()=>{

  if(!habiaControl||recargando)return;

  recargando=true;location.reload();

 });

 navigator.serviceWorker.addEventListener('message',alMensajeSW);

 navigator.serviceWorker.register('sw.js').then(reg=>{

  if(reg.waiting&&navigator.serviceWorker.controller)ofrecerActualizacion(reg.waiting);

  reg.addEventListener('updatefound',()=>{

   const nuevo=reg.installing;

   if(!nuevo)return;

   nuevo.addEventListener('statechange',()=>{

    if(nuevo.state==='installed'&&navigator.serviceWorker.controller)ofrecerActualizacion(nuevo);

   });

  });

  const buscar=()=>reg.update().catch(()=>{});

  setInterval(buscar,60*60*1000);

  d.addEventListener('visibilitychange',()=>{if(d.visibilityState==='visible')buscar()});

  enviarSW({tipo:'ESTADO'});

 }).catch(()=>{});

}

/* ---------- video del botón "Explorar" de la portada ---------- */
let vm=null,vmPrevio=null,vmLat=0;
function crearVideoModal(){
 if(vm)return vm;
 vm=d.createElement('div');
 vm.className='vm';vm.setAttribute('role','dialog');vm.setAttribute('aria-modal','true');vm.setAttribute('aria-label','Video del CETIS 69');
 vm.innerHTML='<div class="vm-box"><button type="button" class="vm-x" aria-label="Cerrar video">✕</button><video controls playsinline preload="none" poster="cetis69-poster.jpg" title="Video del CETIS 69">Tu navegador no puede reproducir este video.</video></div>';
 d.body.appendChild(vm);
 const v=vm.querySelector('video'),x=vm.querySelector('.vm-x');
 x.addEventListener('click',cerrarVideo);
 vm.addEventListener('click',e=>{if(e.target===vm)cerrarVideo()});
 /* en modo kiosco, mientras el video corre cuenta como actividad para que no reinicie la pantalla */
 v.addEventListener('playing',()=>{clearInterval(vmLat);vmLat=setInterval(()=>w.dispatchEvent(new Event('pointermove')),5000)});
 ['pause','ended'].forEach(n=>v.addEventListener(n,()=>clearInterval(vmLat)));
 v.addEventListener('ended',()=>{if(d.documentElement.classList.contains('kiosco'))cerrarVideo()});
 addEventListener('keydown',e=>{
  if(!vm.classList.contains('on'))return;
  if(e.key==='Escape'){e.preventDefault();cerrarVideo()}
  else if(e.key==='Tab'){e.preventDefault();(d.activeElement===x?v:x).focus()}
 });
 return vm;
}
function abrirVideo(src){
 const m=crearVideoModal(),v=m.querySelector('video');
 vmPrevio=d.activeElement;
 if(v.getAttribute('src')!==src){v.preload='auto';v.src=src}
 m.classList.add('on');bloquear(true);
 m.querySelector('.vm-x').focus();
 const p=v.play();if(p&&p.catch)p.catch(()=>{});
}
function cerrarVideo(){
 if(!vm||!vm.classList.contains('on'))return;
 const v=vm.querySelector('video');
 v.pause();clearInterval(vmLat);
 vm.classList.remove('on');bloquear(false);
 v.removeAttribute('src');v.load();
 if(vmPrevio&&d.contains(vmPrevio))vmPrevio.focus();
}
w.abrirVideo=abrirVideo;w.cerrarVideo=cerrarVideo;

/* el botón "Explorar" de la portada (o cualquier elemento con data-video="archivo.mp4") abre el video */
const textoBoton=b=>String(b.textContent||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const esExplorar=b=>{
 if(b.hasAttribute('data-video'))return true;
 if(!esInicio)return false;
 const t=textoBoton(b);
 return (!!b.closest('.hero')&&/^explorar\b/.test(t))||t==='explorar';
};
d.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('a,button');
 if(!b||!esExplorar(b))return;
 e.preventDefault();e.stopPropagation();
 abrirVideo(b.getAttribute('data-video')||'cetis69.mp4');
},true);
function marcarExplorar(){
 d.querySelectorAll('.hero a,.hero button,a.btn,button.btn,[data-video]').forEach(b=>{
  if(b.dataset.vmListo||!esExplorar(b))return;
  b.dataset.vmListo='1';
  if(!b.querySelector('i,svg')){const i=d.createElement('i');i.className='fa-solid fa-play';i.setAttribute('aria-hidden','true');i.style.marginRight='.6rem';b.insertBefore(i,b.firstChild)}
  b.setAttribute('aria-haspopup','dialog');
  if(!b.title)b.title='Ver el video del CETIS 69';
 });
}
w.alCargar(marcarExplorar);
w.DATOS.then(()=>setTimeout(marcarExplorar,400)).catch(()=>{});

w.alCargar(iniciarSW);



addEventListener('offline',()=>w.toast('Sin conexión: se usan las copias guardadas.'));

addEventListener('online',()=>w.toast('Conexión restablecida.'));

w.alCargar(()=>{if(!navigator.onLine)w.toast('Sin conexión: se usan las copias guardadas.')});

})();
