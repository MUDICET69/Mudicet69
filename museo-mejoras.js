import * as THREE from "three";

const esTactil = matchMedia("(pointer: coarse)").matches;
const memoriaBaja = esTactil || (navigator.deviceMemory && navigator.deviceMemory <= 4);
const $ = (id) => document.getElementById(id);


function limitar(tex, max) {
  const im = tex && tex.image;
  if (!im) return;
  const w = im.width || im.naturalWidth, h = im.height || im.naturalHeight;
  if (!w || !h || Math.max(w, h) <= max) return;
  const k = max / Math.max(w, h), c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w * k));
  c.height = Math.max(1, Math.round(h * k));
  const g = c.getContext("2d");
  g.imageSmoothingQuality = "high";
  g.drawImage(im, 0, 0, c.width, c.height);
  tex.dispose();
  tex.image = c;
  tex.needsUpdate = true;
}


addEventListener("museo:modelo", (e) => {
  if (!memoriaBaja) return;
  try {
    const vistos = new Set();
    e.detail.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      [].concat(o.material).forEach((m) => {
        if (m.map && !vistos.has(m.map) && !m.transparent && !m.alphaTest) {
          vistos.add(m.map);
          limitar(m.map, esTactil ? 1280 : 1536);
        }
      });
    });
  } catch (err) { console.warn("[mejoras] texturas", err); }
});


addEventListener("museo:textura", (e) => {
  try { limitar(e.detail, esTactil ? 1024 : 2048); } catch (err) { /* sin cambios */ }
});


try {
  const car = $("cargando"), visor = $("visor");
  const chip = document.createElement("div");
  chip.id = "mjEntorno";
  chip.setAttribute("role", "status");
  chip.textContent = "Completando el entorno: árboles, pasto y fuentes…";
  visor.appendChild(chip);
  let pend = false;
  const act = () => chip.classList.toggle("on", pend && !!car && car.classList.contains("oculto"));
  const dm = THREE.DefaultLoadingManager, prevP = dm.onProgress, prevL = dm.onLoad;
  dm.onProgress = function (u, l, t) { if (prevP) prevP.call(this, u, l, t); pend = l < t; act(); };
  dm.onLoad = function () { if (prevL) prevL.call(this); pend = false; act(); };
  if (car) new MutationObserver(act).observe(car, { attributes: true, attributeFilter: ["class"] });
} catch (err) { console.warn("[mejoras] aviso de carga", err); }


function conApi(fn) {
  if (window.__museo) fn(window.__museo);
  else addEventListener("museo:api", () => fn(window.__museo), { once: true });
}

conApi((M) => {
  const visor = M.visor, der = document.querySelector(".hud .derecha");
  const css = document.createElement("style");
  css.textContent =
    ".mj-tarjeta{position:absolute;z-index:19;left:50%;top:calc(max(.9rem,env(safe-area-inset-top)) + 3.4rem);transform:translateX(-50%);display:none;flex-direction:column;gap:.55rem;width:max-content;max-width:min(26rem,92%);padding:.8rem 1rem;background:rgba(26,6,13,.88);backdrop-filter:blur(6px);color:#fff;border:1px solid rgba(232,165,180,.55);font-size:.8rem;line-height:1.4}" +
    ".mj-tarjeta.on{display:flex}.mj-tarjeta b{font-size:.95rem}.mj-tarjeta small{opacity:.75;letter-spacing:.08em}" +
    ".mj-fila{display:flex;flex-wrap:wrap;gap:.45rem}" +
    ".mj-fila button{font:inherit;font-size:.65rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;padding:.5rem .8rem;background:rgba(122,18,46,.85);color:#fff;border:1px solid rgba(255,255,255,.35);cursor:pointer}" +
    ".mj-fila button[hidden]{display:none}" +
    "#mjEntorno{position:absolute;z-index:18;left:50%;bottom:.9rem;transform:translateX(-50%);display:none;max-width:90%;padding:.35rem .8rem;background:rgba(26,6,13,.8);color:#fff;font-size:.68rem;letter-spacing:.08em;border:1px solid rgba(255,255,255,.25);text-align:center}" +
    "#mjEntorno.on{display:block}";
  document.head.appendChild(css);

  const CAL = ["auto", "ahorro", "alta"], ROT = { auto: "Auto", ahorro: "Ahorro", alta: "Alta" };
  const normal = () => Math.min(devicePixelRatio, esTactil ? 1.5 : 2);
  function calidad(q) {
    const r = M.resAuto;
    if (q === "auto") { r.bloqueada = false; r.i = 0; r.espera = 0; M.ajustarResolucion(false); return; }
    r.bloqueada = true;
    M.renderer.setPixelRatio(q === "ahorro" ? Math.max(0.6, normal() * 0.6) : normal());
    M.ajustarTamano();
  }
  let q = "auto";
  try { q = localStorage.getItem("mj_calidad") || "auto"; } catch (e) { /* sin almacenamiento */ }
  if (!CAL.includes(q)) q = "auto";
  const bCal = document.createElement("button");
  bCal.type = "button"; bCal.id = "botonCalidad";
  const pintarCal = () => { bCal.innerHTML = '<i class="fa-solid fa-gauge-high"></i> Calidad: ' + ROT[q]; };
  bCal.addEventListener("click", () => {
    q = CAL[(CAL.indexOf(q) + 1) % CAL.length];
    try { localStorage.setItem("mj_calidad", q); } catch (e) { /* sin almacenamiento */ }
    calidad(q); pintarCal();
  });
  pintarCal();
  if (q !== "auto") calidad(q);


  const T = { on: false, i: 0, info: null, t: 0 };
  const card = document.createElement("div");
  card.className = "mj-tarjeta"; card.setAttribute("role", "region"); card.setAttribute("aria-label", "Visita guiada");
  card.innerHTML = '<small data-r="paso"></small><b data-r="nombre"></b><div class="mj-fila">' +
    '<button type="button" data-a="atras">‹ Anterior</button><button type="button" data-a="info" hidden>Ver información</button>' +
    '<button type="button" data-a="sig">Siguiente ›</button><button type="button" data-a="fin">Terminar</button></div>' +
    '<small class="solo-pc">N siguiente · B anterior · I información · V terminar</small>';
  visor.appendChild(card);
  ["pointerdown", "mousedown", "touchstart"].forEach((ev) => card.addEventListener(ev, (e) => e.stopPropagation()));

  function pintar() {
    const p = M.paradas[T.i];
    card.querySelector('[data-r="nombre"]').textContent = p ? p.etiqueta : "";
    card.querySelector('[data-r="paso"]').textContent = "Visita guiada · paso " + (T.i + 1) + " de " + M.paradas.length;
    card.querySelector('[data-a="info"]').hidden = !T.info;
  }
  function paso(n) {
    const P = M.paradas;
    if (!P.length) return;
    T.i = (n + P.length) % P.length;
    T.info = null;
    M.irA(P[T.i]);
    pintar();
    clearTimeout(T.t);
    T.t = setTimeout(() => { const a = M.apuntar(M.centroPantalla); T.info = a ? a.id : null; pintar(); }, 450);
  }
  function inicio() {
    if (!M.listo || !M.activo) return;
    T.on = true; card.classList.add("on"); paso(0);
  }
  function fin() { T.on = false; clearTimeout(T.t); card.classList.remove("on"); }

  card.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-a]");
    if (!b) return;
    const a = b.dataset.a;
    if (a === "sig") paso(T.i + 1);
    else if (a === "atras") paso(T.i - 1);
    else if (a === "info" && T.info) M.abrirInfo(T.info);
    else if (a === "fin") fin();
  });

  const bVis = document.createElement("button");
  bVis.type = "button"; bVis.id = "botonVisita";
  bVis.innerHTML = '<i class="fa-solid fa-route"></i> Visita<span class="solo-pc"> · V</span>';
  bVis.addEventListener("click", () => (T.on ? fin() : inicio()));

  if (der) {
    const ref = $("ambientes");
    [bVis, bCal].forEach((b) => der.insertBefore(b, ref));
  }

  addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (!M.activo || M.modal) return;
    if (e.code === "KeyV") { e.preventDefault(); T.on ? fin() : inicio(); }
    else if (T.on && e.code === "KeyN") paso(T.i + 1);
    else if (T.on && e.code === "KeyB") paso(T.i - 1);
    else if (T.on && e.code === "KeyI" && T.info) M.abrirInfo(T.info);
  });


  setInterval(() => { if (T.on && !visor.classList.contains("inmersivo")) fin(); }, 700);
});


/* ---------- Diagnóstico: agrega ?perf=1 a la dirección para ver el rendimiento en pantalla ---------- */
if (new URLSearchParams(location.search).has("perf")) {
  conApi((M) => {
    const panel = document.createElement("pre");
    panel.id = "mjPerf";
    panel.style.cssText = "position:fixed;left:.5rem;top:.5rem;z-index:99999;margin:0;padding:.5rem .7rem;background:rgba(0,0,0,.8);color:#9fffb0;font:11px/1.35 ui-monospace,Consolas,monospace;pointer-events:none;white-space:pre;max-width:94vw;overflow:hidden";
    document.body.appendChild(panel);
    const eventos = [];
    const t0 = performance.now();
    const marca = (ms, tipo) => {
      eventos.push(((performance.now() - t0) / 1000).toFixed(1) + "s  " + tipo + "  " + Math.round(ms) + " ms");
      if (eventos.length > 8) eventos.shift();
    };
    try {
      new PerformanceObserver((lista) => lista.getEntries().forEach((e) => marca(e.duration, "tarea larga"))).observe({ type: "longtask", buffered: true });
    } catch (e) { /* este navegador no mide tareas largas */ }
    let ult = performance.now(), cuadros = 0, acum = 0, peor = 0;
    (function bucle(ahora) {
      const dt = ahora - ult;
      ult = ahora; cuadros++; acum += dt;
      if (dt > peor) peor = dt;
      if (dt > 120) marca(dt, "cuadro lento");
      requestAnimationFrame(bucle);
    })(performance.now());
    setInterval(() => {
      const r = M.renderer, i = r.info;
      const fps = acum ? (cuadros * 1000) / acum : 0;
      const prom = cuadros ? acum / cuadros : 0;
      const mem = performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) + " MB JS" : "n/d";
      const tam = r.getSize(new M.THREE.Vector2());
      panel.textContent = [
        "MUSEO · diagnóstico  (perfil: " + (M.PERFIL ? M.PERFIL.nivel : "?") + ")",
        "FPS " + fps.toFixed(0) + " · cuadro " + prom.toFixed(1) + " ms · peor " + peor.toFixed(0) + " ms",
        "llamadas " + i.render.calls + " · triángulos " + i.render.triangles.toLocaleString("es"),
        "geometrías " + i.memory.geometries + " · texturas " + i.memory.textures + " · programas " + (i.programs ? i.programs.length : "?"),
        "resolución " + Math.round(tam.x * r.getPixelRatio()) + "×" + Math.round(tam.y * r.getPixelRatio()) + " (×" + r.getPixelRatio().toFixed(2) + ")",
        "sombras " + (r.shadowMap.enabled ? "sí" : "no") + " · mapa Sol " + (M.sol ? M.sol.shadow.mapSize.x : "?") + " px · memoria " + mem,
        "estado: " + (M.listo ? "listo" : "cargando") + " · " + (M.activo ? "dentro" : "portada/pausa"),
        "carga: " + ((window.__museoMedidas || []).slice(-5).join(" · ") || "n/d"),
        "--- últimos tirones ---",
        eventos.length ? eventos.join("\n") : "(ninguno)"
      ].join("\n");
      cuadros = 0; acum = 0; peor = 0;
    }, 500);
  });
}
