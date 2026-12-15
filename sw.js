const VERSION='museo-cetis69-v25';
const PESADOS='museo-cetis69-pesados-v1';   
const EXTRA='museo-cetis69-extra-v1';       
const MAX_EXTRA=60;

const NUCLEO=[
 'index.html','salon-fama.html','libro-visitas.html','archivo-fotografico.html','espacios.html','Museo-3D.html','aviso-privacidad.html','terminos.html','creditos.html','offline.html',
 'estilos.css','museo.css','paginas.css','nix.css','tema.css',
 'comun.js','museo.js','museo-mejoras.js','puntos.js','nix.js','nix-cerebro.js','nix-ai.js','firebase-museo.js',
 'datos.json','manifest.webmanifest',
 'nix-alegre.png','nix-confundido.png','nix-enojado.png','nix-hablando.gif','nix-pensando.png','nix-sorprendido.png','nix-triste.png','nix-escuchando.png',
 'icono-180.png','icono-192.png','icono-512.png','icono-512.jpg','nix-avatar-sm.png','hero-fachada.jpg','fondo-nav.jpg',
 '1980.jpeg','1990.jpeg','1992.jpeg','2000.jpeg','2010.jpg','alumnos.jpg','aniversario.jpeg','baile.jpg','cetis69.jpg','comunidad.jpg','panteras.jpg','sin-foto.jpeg'
];
const LISTA_PESADOS=['arbol.glb','cetis69.glb','fuente.glb','museo3.1.glb','pantera.glb','pasto.glb','mapa-museo3D.png'];
const ES_PESADO=/\.glb$|mapa-museo3d\.png$/i;
const LIBS='museo-cetis69-libs-v1';   
const ES_LIB=/^(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|www\.gstatic\.com|fonts\.gstatic\.com)$/;
const FIJA=/@\d+\.\d+\.\d+|\/\d+\.\d+\.\d+\//;
const MODULOS=[
 'https://cdn.jsdelivr.net/npm/three@0.164.1/build/three.module.js',
 'https://cdn.jsdelivr.net/npm/three@0.164.1/examples/jsm/loaders/GLTFLoader.js',
 'https://cdn.jsdelivr.net/npm/three@0.164.1/examples/jsm/utils/BufferGeometryUtils.js',
 'https://cdn.jsdelivr.net/npm/three@0.164.1/examples/jsm/environments/RoomEnvironment.js',
 'https://cdn.jsdelivr.net/npm/three@0.164.1/examples/jsm/libs/meshopt_decoder.module.js',
 'https://cdn.jsdelivr.net/npm/three@0.164.1/examples/jsm/loaders/DRACOLoader.js',
 'https://cdn.jsdelivr.net/npm/three-mesh-bvh@0.7.3/src/index.js'
];
const RE_IMPORT=/(?:from|import)\s*['"](\.{1,2}\/[^'"]+)['"]/g;

const EXTERNOS=['https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/js/all.min.js','https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css','https://fonts.googleapis.com/css2?family=Montserrat:wght@200;300;400;500;600;700;800&display=swap'];
const ESPERA_RED=4000;
const DIRECTO=/^(firestore|identitytoolkit|securetoken|firebaseinstallations)\.googleapis\.com$|^firebasevertexai\.googleapis\.com$|^firebaseappcheck\.googleapis\.com$|^recaptchaenterprise\.googleapis\.com$|^www\.google\.com$|^api\.imgbb\.com$/;

const avisar=async msg=>{
 const clientes=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 clientes.forEach(c=>c.postMessage(msg));
};

const guardar=async(cache,url,opciones)=>{
 try{
  const r=await fetch(new Request(url,opciones));
  if(r.ok||r.type==='opaque'){await cache.put(url,r);return true}
 }catch(e){}
 return false;
};

const recortar=async(cache,max)=>{
 const claves=await cache.keys();
 for(let i=0;i<claves.length-max;i++)await cache.delete(claves[i]);
};

const poner=async(nombre,req,resp)=>{
 const cache=await caches.open(nombre);
 await cache.put(req,resp);
 if(nombre===EXTRA)await recortar(cache,MAX_EXTRA);
};

const precargarModulo=async(cache,url,vistos)=>{
 if(vistos.has(url)||vistos.size>150)return;
 vistos.add(url);
 try{
  const r=await fetch(url,{mode:'cors'});
  if(!r.ok)return;
  await cache.put(url,r.clone());
  const texto=await r.text();
  const hijos=[...texto.matchAll(RE_IMPORT)].map(m=>new URL(m[1],url).href);
  await Promise.all(hijos.map(h=>precargarModulo(cache,h,vistos)));
 }catch(e){}
};

self.addEventListener('install',e=>{
 e.waitUntil((async()=>{
  const cache=await caches.open(VERSION);
  let extra=[];
  try{
   const r=await fetch('datos.json',{cache:'reload'});
   if(r.ok){await cache.put('datos.json',r.clone());extra=(await r.json()).offline||[]}
  }catch(err){}
  const con=self.navigator&&self.navigator.connection;
  const lenta=!!(con&&(con.saveData||/(^|-)2g$/.test(con.effectiveType||'')));
  const esImagen=u=>/\.(jpe?g|png|gif|webp)$/i.test(u)&&!/^icono-/.test(u);
  const vistosCI=new Set();const todos=[...NUCLEO,...extra].filter(u=>{const k=u.toLowerCase();if(vistosCI.has(k))return false;vistosCI.add(k);return !(lenta&&esImagen(u))});
  const res=await Promise.all(todos.map(u=>guardar(cache,u,{cache:'reload'})));
  const fallos=todos.filter((_,i)=>!res[i]);
  if(fallos.length){
   console.warn('[sw] No se pudieron guardar '+fallos.length+' archivos:',fallos.join(', '));
   avisar({tipo:'fallos',lista:fallos});
  }
  await Promise.all(EXTERNOS.map(u=>guardar(cache,u,{mode:'no-cors'})));
  if(!lenta){
   const libs=await caches.open(LIBS),vistos=new Set();
   await Promise.all(MODULOS.map(u=>precargarModulo(libs,u,vistos)));
  }
 })());
});

self.addEventListener('activate',e=>{
 e.waitUntil((async()=>{
  const nombres=await caches.keys();
  await Promise.all(nombres.filter(n=>![VERSION,PESADOS,EXTRA,LIBS].includes(n)).map(n=>caches.delete(n)));
  if(self.registration.navigationPreload){try{await self.registration.navigationPreload.enable()}catch(err){}}
  await self.clients.claim();
 })());
});


let descargando=false;

const estadoPesados=async()=>{
 const cache=await caches.open(PESADOS);
 let guardados=0;
 for(const u of LISTA_PESADOS){if(await cache.match(u,{ignoreSearch:true}))guardados++}
 await avisar({tipo:'estado',total:LISTA_PESADOS.length,guardados});
};

const contar=async(resp,alAvanzar)=>{
 const lector=resp.body.getReader();
 let bytes=0;
 for(;;){
  const {done,value}=await lector.read();
  if(done)break;
  bytes+=value.length;
  alAvanzar(bytes);
 }
};

const descargarPesados=async()=>{
 if(descargando)return;
 descargando=true;
 const fallos=[];
 const total=LISTA_PESADOS.length;
 try{
  const cache=await caches.open(PESADOS);
  let hechos=0;
  for(const u of LISTA_PESADOS){
   try{
    if(!await cache.match(u,{ignoreSearch:true})){
     const r=await fetch(u,{cache:'reload'});
     if(!r.ok)throw new Error(r.status);
     const largo=+r.headers.get('content-length')||0;
     const copia=r.clone();
     let ultimo=0;
     await Promise.all([
      cache.put(u,r),
      copia.body?contar(copia,b=>{
       const ahora=Date.now();
       if(ahora-ultimo<250)return;
       ultimo=ahora;
       avisar({tipo:'progreso',hechos,total,archivo:u,fraccion:largo?b/largo:0});
      }):null
     ]);
    }
   }catch(err){fallos.push(u)}
   hechos++;
   avisar({tipo:'progreso',hechos,total,archivo:u,fraccion:0});
  }
 }finally{
  descargando=false;
 }
 await avisar({tipo:'listo',total,fallos});
};

self.addEventListener('message',e=>{
 const m=e.data||{};
 if(m.tipo==='SALTAR')self.skipWaiting();
 else if(m.tipo==='ESTADO')e.waitUntil(estadoPesados());
 else if(m.tipo==='DESCARGAR')e.waitUntil(descargarPesados());
});

const pedir=e=>{
 const controlador=new AbortController();
 const p=e.preloadResponse?Promise.resolve(e.preloadResponse).then(r=>r||fetch(e.request,{signal:controlador.signal})):fetch(e.request,{signal:controlador.signal});
 let manejador;
 const espera=new Promise((_,no)=>{manejador=setTimeout(()=>{controlador.abort();no(new Error('tiempo de espera agotado'))},ESPERA_RED)});
 return Promise.race([p,espera]).finally(()=>clearTimeout(manejador));
};

const redPrimero=async e=>{
 const req=e.request;
 const cache=await caches.open(VERSION);
 try{
  const r=await pedir(e);
  if(r.ok)e.waitUntil(cache.put(req,r.clone()));
  return r;
 }catch(err){
  const guardado=await cache.match(req,{ignoreSearch:true});
  if(guardado)return guardado;
  if(req.mode==='navigate'){
   const ruta=new URL(req.url).pathname;
   const pagina=await cache.match(ruta.endsWith('/')?'index.html':'offline.html');
   if(pagina)return pagina;
  }
  return Response.error();
 }
};


const guardadoPrimero=async(e,destino,soloCache)=>{
 const req=e.request;
 const guardado=await caches.match(req,{ignoreSearch:soloCache});
 if(guardado&&soloCache)return guardado;
 let fin=null;
 const red=fetch(req).then(r=>{
  if(r.ok||r.type==='opaque')fin=poner(destino,req,r.clone());
  return r;
 });

 e.waitUntil(red.then(()=>fin).catch(()=>{}));
 return guardado||red.catch(()=>Response.error());
};

const manejarFetch=e=>{
 const req=e.request;

 if(req.method!=='GET'||req.headers.has('range'))return;
 const url=new URL(req.url);
 if(url.protocol!=='http:'&&url.protocol!=='https:')return;
 if(DIRECTO.test(url.hostname))return;
 const propio=url.origin===location.origin;
 if(propio&&ES_PESADO.test(url.pathname)){e.respondWith(guardadoPrimero(e,PESADOS,true));return}
 if(!propio&&ES_LIB.test(url.hostname)&&FIJA.test(url.pathname)){e.respondWith(guardadoPrimero(e,LIBS,true));return}
 const codigo=propio&&(req.mode==='navigate'||/\.(html|css|js|json|webmanifest)$/i.test(url.pathname)||url.pathname.endsWith('/'));
 e.respondWith(codigo?redPrimero(e):guardadoPrimero(e,propio?VERSION:EXTRA,false));
};
self.addEventListener('fetch',e=>{try{manejarFetch(e)}catch(err){console.warn('[sw] fetch',err)}});
