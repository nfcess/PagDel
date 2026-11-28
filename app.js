/* ============================================================
   APP.JS  →  la lógica. No hace falta editarlo.
   Lee todo lo que está en config.js y arma la página.
   ============================================================ */

const pad = n => String(n).padStart(2, "0");
const $ = s => document.querySelector(s);

/* ---------- Armado de contenido ---------- */
function renderTextos() {
  $("#nombre").textContent = NOMBRE;
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = TEXTOS[el.dataset.t]);
}

function renderFotos() {
  const main = $("#fotos");
  FOTOS.forEach(([n, pos, lado, frase, tipo], i) => {
    const src = `fotos/${pad(n)}.jpg`;
    const s = document.createElement("section");
    s.className = `photo ${lado}${tipo === "shot" ? " shot" : ""}`;
    s.style.setProperty("--pos", pos);
    s.innerHTML =
      `<div class="bg"><img src="${src}" alt="" ${i ? 'loading="lazy"' : ""} decoding="async"></div>` +
      (tipo === "shot" ? `<div class="frame"><img src="${src}" alt="Pantalla de bloqueo"></div>` : "") +
      `<p class="t">${frase}</p>`;
    main.appendChild(s);
  });
}

function renderCarta() {
  $("#carta").innerHTML = CARTA.map(p => `<p>${p}</p>`).join("") + `<p class="sign">${FIRMA}</p>`;
}

function renderEstrellas() {
  const portada = $("#cover");
  for (let i = 0; i < 36; i++) {
    const e = document.createElement("i");
    e.className = "star";
    e.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;--d:${3 + Math.random() * 4}s;--l:${-Math.random() * 6}s`;
    portada.appendChild(e);
  }
}

/* ---------- Efectos de scroll ---------- */
function activarReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .35 });
  document.querySelectorAll(".photo, #carta p").forEach(el => io.observe(el));
}

function activarBarra() {
  const barra = $("#bar");
  addEventListener("scroll", () => {
    const h = document.documentElement;
    barra.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  }, { passive: true });
}

/* ---------- Contador (calendario real, hora de Argentina) ---------- */
function activarContador() {
  const inicio = new Date(INICIO);
  const AR = d => new Date(d.getTime() - 3 * 3600e3);   // se lee con getUTC*
  const meses = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const unidades = ["años", "meses", "días", "horas", "minutos", "segundos"];

  const grid = $("#grid");
  grid.innerHTML = unidades.map(u => `<div><b>0</b><span>${u}</span></div>`).join("");
  const celdas = grid.querySelectorAll("b");

  const a = AR(inicio);
  $("#since").textContent = `desde el ${a.getUTCDate()} de ${meses[a.getUTCMonth()]} de ${a.getUTCFullYear()}, a las ${pad(a.getUTCHours())}:${pad(a.getUTCMinutes())}`;

  function actualizar() {
    const ahora = new Date();
    if (ahora < inicio) { celdas.forEach(c => c.textContent = "0"); return; }
    const b = AR(ahora);
    let y  = b.getUTCFullYear() - a.getUTCFullYear(),  mo = b.getUTCMonth()   - a.getUTCMonth(),
        d  = b.getUTCDate()     - a.getUTCDate(),      h  = b.getUTCHours()   - a.getUTCHours(),
        mi = b.getUTCMinutes()  - a.getUTCMinutes(),   s  = b.getUTCSeconds() - a.getUTCSeconds();
    if (s < 0)  { s += 60; mi--; }
    if (mi < 0) { mi += 60; h--; }
    if (h < 0)  { h += 24; d--; }
    if (d < 0)  { d += new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 0)).getUTCDate(); mo--; }
    if (mo < 0) { mo += 12; y--; }
    [y, mo, d, h, mi, s].forEach((v, i) => celdas[i].textContent = i > 2 ? pad(v) : v);
  }
  actualizar();
  setInterval(actualizar, 1000);
}

/* ---------- Inicio ---------- */
renderTextos();
renderFotos();
renderCarta();
renderEstrellas();
activarReveal();     // va después de armar fotos y carta
activarBarra();
activarContador();
