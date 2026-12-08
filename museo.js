const $ = (s) => document.querySelector(s);
const fila = $(".fila");
const ficha = $(".ficha");
const flechas = [...document.querySelectorAll("[data-paso]")];
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const suave = quieto ? "auto" : "smooth";
const rebote = "cubic-bezier(.2, .8, .2, 1)";
let actual = 0;
let origen = null; // cuadro de la pared desde el que se abrió la ficha
let turno = 0;
let salaVista = quieto;

// Dibujos provisorios para las obras que todavía no tienen captura.
function dibujo(tipo) {
  let trazos = "";
  if (tipo === "qr") {
    const esquina = (x, y) => `<path fill="#1f2c4d" d="M${x} ${y}h35v35h-35zM${x + 5} ${y + 5}v25h25v-25z" fill-rule="evenodd"/><rect fill="#1f2c4d" x="${x + 10}" y="${y + 10}" width="15" height="15"/>`;
    for (let f = 0; f < 25; f++)
      for (let c = 0; c < 25; c++) {
        const enEsquina = (f < 8 && (c < 8 || c > 16)) || (f > 16 && c < 8);
        if (!enEsquina && (f * 7 + c * 13 + f * c) % 5 < 2) trazos += `<rect fill="#1f2c4d" x="${137.5 + c * 5}" y="${87.5 + f * 5}" width="5" height="5"/>`;
      }
    trazos += esquina(137.5, 87.5) + esquina(227.5, 87.5) + esquina(137.5, 177.5);
  } else if (tipo === "lentes") {
    trazos = `<g fill="none" stroke="#3a2f23" stroke-width="7" stroke-linecap="round"><circle cx="140" cy="155" r="48"/><circle cx="260" cy="155" r="48"/><path d="M186 143q14-14 28 0M93 143L60 118M307 143l33-25"/></g>`;
  } else {
    [30, 70, 120, 60, 160, 90, 130, 50, 25].forEach((alto, i) => {
      trazos += `<rect fill="#7a3b2e" x="${100 + i * 24}" y="${150 - alto / 2}" width="10" height="${alto}" rx="5"/>`;
    });
  }
  return `<svg class="lienzo" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="#e9e0c9"/>${trazos}${tipo === "qr" ? '<text x="200" y="262" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="38" font-weight="600" fill="#1f2c4d">BetaQR</text>' : ""}</svg>`;
}

// En la pared, una obra con logo lo muestra como su pintura; en la ficha se ve la captura.
function cuadro(obra, enPared) {
  const lienzo = enPared && obra.logo
    ? `<span class="lienzo portada"><img src="${obra.logo}" alt="Logo de ${obra.titulo}"><b>${obra.titulo}</b></span>`
    : obra.imagen ? `<img class="lienzo" src="${obra.imagen}" alt="Captura de ${obra.titulo}">` : dibujo(obra.arte);
  return `<span class="marco"><span class="paspartu">${lienzo}</span></span>`;
}

// Cada cuadro cambia de tamaño, giro y luz según qué tan lejos está del centro.
function marcarCentro() {
  const medio = fila.scrollLeft + fila.clientWidth / 2;
  const cuadros = [...fila.children];
  const hueco = parseFloat(getComputedStyle(fila).columnGap) || 0;
  const lejos = cuadros.map((c) => c.offsetLeft - fila.offsetLeft + c.offsetWidth / 2 - medio);
  actual = lejos.reduce((m, d, i) => (Math.abs(d) < Math.abs(lejos[m]) ? i : m), 0);
  cuadros.forEach((c, i) => {
    const t = Math.min(Math.abs(lejos[i]) / (c.offsetWidth + hueco), 1);
    const giro = quieto ? 0 : -Math.sign(lejos[i]) * t * 16;
    c.style.transform = `perspective(1100px) scale(${1.07 - 0.23 * t}) rotateY(${giro}deg)`;
    c.style.setProperty("--luz", 1 - t);
    c.classList.toggle("centro", i === actual);
  });
  flechas[0].disabled = actual === 0;
  flechas[1].disabled = actual === cuadros.length - 1;
}

function irA(i, modo = suave) {
  const c = fila.children[Math.max(0, Math.min(i, fila.children.length - 1))];
  fila.scrollTo({ left: c.offsetLeft - fila.offsetLeft + c.offsetWidth / 2 - fila.clientWidth / 2, behavior: modo });
}

// Los cuadros caen sobre su clavo y se balancean hasta quedar quietos.
function colgar() {
  if (quieto) return;
  [...fila.children].forEach((c, i) => {
    c.querySelector(".colgado").animate([
      { transform: "translateY(-70px) rotate(-9deg)", opacity: 0 },
      { transform: "translateY(0) rotate(6deg)", opacity: 1, offset: 0.3 },
      { transform: "rotate(-3.5deg)", offset: 0.5 },
      { transform: "rotate(2deg)", offset: 0.68 },
      { transform: "rotate(-.8deg)", offset: 0.84 },
      { transform: "rotate(0)" }
    ], { duration: 1900, delay: i * 160, easing: "ease-out", fill: "backwards" });
    c.querySelector(".placa").animate(
      [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }],
      { duration: 600, delay: 700 + i * 160, easing: rebote, fill: "backwards" });
  });
}

// Transformación que lleva el marco de la ficha hasta la posición del cuadro en la pared.
function haciaOrigen(marco) {
  const a = origen.querySelector(".marco").getBoundingClientRect();
  const b = marco.getBoundingClientRect();
  return `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`;
}

function abrirFicha(obra, boton) {
  const caja = $(".ficha-obra");
  caja.className = `ficha-obra ${obra.forma || ""}`;
  caja.innerHTML = cuadro(obra);
  for (const campo of ["tipo", "texto", "anio", "tecnica"]) $(`.ficha-${campo}`).textContent = obra[campo];
  $("#ficha-titulo").textContent = obra.titulo;
  const logo = $(".ficha-logo");
  logo.hidden = !obra.logo;
  if (obra.logo) logo.src = obra.logo;
  const repo = $(".ficha-repo");
  repo.hidden = !obra.repo;
  if (obra.repo) repo.href = obra.repo;
  origen = boton;
  ficha.showModal();
  if (quieto) return;

  const marco = caja.querySelector(".marco");
  const desde = haciaOrigen(marco);
  origen.querySelector(".marco").style.visibility = "hidden";
  ficha.style.overflow = "visible";
  ficha.animate([{ backgroundColor: "transparent", offset: 0 }], { duration: 450 });
  marco.animate([{ transformOrigin: "0 0", transform: desde }, { transformOrigin: "0 0", transform: "none" }],
    { duration: 700, easing: rebote }).finished.then(() => (ficha.style.overflow = ""));
  [...$(".ficha-datos").children].forEach((el, i) => el.animate(
    [{ opacity: 0, transform: "translateX(24px)" }, { opacity: 1, transform: "none" }],
    { duration: 500, delay: 250 + i * 80, easing: rebote, fill: "backwards" }));
}

async function cerrarFicha() {
  if (!ficha.open || ficha.classList.contains("saliendo")) return;
  if (!quieto && origen) {
    const marco = $(".ficha-obra .marco");
    ficha.classList.add("saliendo");
    ficha.style.overflow = "visible";
    const vuelo = marco.animate([{ transformOrigin: "0 0", transform: "none" }, { transformOrigin: "0 0", transform: haciaOrigen(marco) }],
      { duration: 450, easing: "cubic-bezier(.5, 0, .2, 1)", fill: "forwards" });
    await vuelo.finished;
    ficha.close();
    vuelo.cancel();
  } else ficha.close();
}

function llenarSala(sala) {
  $(".sala-texto").textContent = sala.texto;
  fila.dataset.sala = ficha.dataset.sala = sala.id;
  fila.replaceChildren(...sala.obras.map((obra, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `obra ${obra.forma || ""}`;
    b.innerHTML = `<span class="colgado">${cuadro(obra, true)}</span><span class="placa"><span><b>${obra.titulo}</b><span>${obra.tipo.split(" · ")[0]}, ${obra.anio}.</span></span></span>`;
    b.addEventListener("click", () => (i === actual ? abrirFicha(obra, b) : irA(i)));
    return b;
  }));
  // La sala principal abre en el cuadro del medio.
  irA(Math.floor((sala.obras.length - 1) / 2), "instant");
  marcarCentro();
}

function subrayar() {
  const activo = $('.salas button[aria-pressed="true"]');
  const raya = $(".subrayado");
  raya.style.width = `${activo.offsetWidth}px`;
  raya.style.transform = `translate(${activo.offsetLeft}px, ${activo.offsetTop + activo.offsetHeight}px)`;
}

async function abrirSala(sala) {
  const mio = ++turno;
  document.querySelectorAll(".salas button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.sala === sala.id));
  subrayar();
  let salida;
  if (!quieto && fila.children.length) {
    salida = fila.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(30px)" }], { duration: 220, fill: "forwards" });
    await salida.finished;
    if (mio !== turno) return salida.cancel();
  }
  llenarSala(sala);
  salida?.cancel();
  if (salaVista) colgar();
}

SALAS.forEach((sala) => {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.sala = sala.id;
  b.textContent = sala.nombre;
  b.addEventListener("click", () => abrirSala(sala));
  $(".salas").append(b);
});
$(".salas").insertAdjacentHTML("beforeend", '<span class="subrayado" aria-hidden="true"></span>');

// Cada logo es una máscara que se pinta con el color indicado.
const logoDe = (nombre, color) => `<i class="logo" aria-hidden="true" style="--img: url(img/logos/${nombre}.svg)${color ? `; --color: ${color}` : ""}"></i>`;

$(".vitrinas").innerHTML = HERRAMIENTAS.map(({ grupo, items }) =>
  `<div class="vitrina"><h3>${grupo}</h3><ul>${items.map(([logo, nombre, color], n) =>
    `<li style="--n: ${n}">${logoDe(logo, color)}<span>${nombre}</span></li>`).join("")}</ul></div>`).join("");

const boton = (url, logo, texto, afuera = true) =>
  `<a class="boton" href="${url}"${afuera ? ' target="_blank" rel="noopener"' : ""}>${logoDe(logo)}${texto}</a>`;
$(".enlaces").innerHTML =
  boton(`https://wa.me/${CONTACTO.telefono.replace(/[^0-9]/g, "")}`, "whatsapp", "WhatsApp") +
  boton(`mailto:${CONTACTO.correo}`, "gmail", "Correo", false) +
  boton(CONTACTO.linkedin, "linkedin", "LinkedIn") +
  boton(CONTACTO.github, "github", "GitHub") +
  boton("cv.html", "cv", "Ver currículum", false);

fila.addEventListener("scroll", marcarCentro, { passive: true });
fila.addEventListener("keydown", (e) => {
  const paso = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (paso) { e.preventDefault(); irA(actual + paso); }
});
flechas.forEach((b) => b.addEventListener("click", () => irA(actual + Number(b.dataset.paso))));
$(".cerrar").addEventListener("click", cerrarFicha);
ficha.addEventListener("click", (e) => { if (e.target === ficha) cerrarFicha(); });
ficha.addEventListener("cancel", (e) => { e.preventDefault(); cerrarFicha(); });
ficha.addEventListener("close", () => {
  ficha.classList.remove("saliendo");
  ficha.style.overflow = "";
  if (origen) origen.querySelector(".marco").style.visibility = "";
});
addEventListener("resize", () => { irA(actual, "instant"); marcarCentro(); subrayar(); });
document.fonts.ready.then(subrayar);
new ResizeObserver(subrayar).observe($(".salas button"));

// Arrastrar la pared con el mouse (en el celular ya se desliza con el dedo).
let arrastre = null;
let huboArrastre = false;
fila.addEventListener("pointerdown", (e) => {
  huboArrastre = false;
  if (e.pointerType === "mouse" && e.button === 0) arrastre = { x: e.clientX, desde: fila.scrollLeft };
});
addEventListener("pointermove", (e) => {
  if (!arrastre) return;
  const dx = e.clientX - arrastre.x;
  if (Math.abs(dx) > 6) { huboArrastre = true; fila.classList.add("arrastrando"); }
  if (huboArrastre) fila.scrollLeft = arrastre.desde - dx;
});
addEventListener("pointerup", () => {
  if (!arrastre) return;
  arrastre = null;
  if (!huboArrastre) return;
  irA(actual);
  setTimeout(() => fila.classList.remove("arrastrando"), 450);
});
fila.addEventListener("click", (e) => { if (huboArrastre) { e.stopPropagation(); huboArrastre = false; } }, true);

// El marco se inclina siguiendo el mouse y el vidrio refleja la luz.
if (!quieto) {
  const soltar = (m) => ["--rx", "--ry", "--gx"].forEach((v) => m.style.removeProperty(v));
  fila.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || arrastre) return;
    const marco = e.target.closest(".obra")?.querySelector(".marco");
    fila.querySelectorAll(".marco").forEach((m) => m !== marco && soltar(m));
    if (!marco) return;
    const r = marco.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    marco.style.setProperty("--ry", `${x * 14}deg`);
    marco.style.setProperty("--rx", `${-y * 12}deg`);
    marco.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
  });
  fila.addEventListener("pointerleave", () => fila.querySelectorAll(".marco").forEach(soltar));
}

// Visita nocturna: se apagan las luces generales y quedan los focos sobre los cuadros.
const luces = $(".luces");
function ponerNoche(noche) {
  document.body.classList.toggle("noche", noche);
  luces.setAttribute("aria-pressed", noche);
  $(".luces-texto").textContent = noche ? "Encender las luces" : "Apagar las luces";
}
luces.addEventListener("click", () => {
  const noche = !document.body.classList.contains("noche");
  ponerNoche(noche);
  try { sessionStorage.setItem("noche", noche ? "1" : "0"); } catch {}
  if (quieto) return;
  // El foco parpadea un instante, como al prender una galería.
  fila.animate([{ filter: "brightness(1)" }, { filter: "brightness(.35)", offset: 0.15 }, { filter: "brightness(1.15)", offset: 0.3 }, { filter: "brightness(.55)", offset: 0.45 }, { filter: "brightness(1)" }], { duration: 700 });
});
// El museo abre de noche, salvo que el visitante haya encendido las luces.
ponerNoche(true);
try { ponerNoche(sessionStorage.getItem("noche") !== "0"); } catch {}

// En la noche, el visitante lleva una linterna que sigue al mouse.
$("#sala").addEventListener("pointermove", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
});

// Puertas de entrada: se ven una vez por visita y se pueden saltar con un clic o una tecla.
function entrar() {
  return new Promise((listo) => {
    let visto = false;
    try { visto = sessionStorage.getItem("entrada"); sessionStorage.setItem("entrada", "1"); } catch {}
    if (quieto || visto || location.hash) return listo();
    document.body.insertAdjacentHTML("beforeend",
      '<div class="puertas" aria-hidden="true"><div class="hoja"></div><div class="hoja"></div><p><b>Vicente Garín</b><span>Museo de proyectos</span></p></div>');
    const puertas = $(".puertas");
    let abiertas = false;
    const abrir = () => {
      if (abiertas) return;
      abiertas = true;
      removeEventListener("keydown", abrir);
      puertas.classList.add("abiertas");
      setTimeout(listo, 450);
      setTimeout(() => puertas.remove(), 1400);
    };
    puertas.addEventListener("click", abrir);
    addEventListener("keydown", abrir);
    setTimeout(abrir, 1500);
  });
}

if (!quieto) document.documentElement.classList.add("anima");
abrirSala(SALAS[0]);
if (!quieto) fila.style.visibility = "hidden";

entrar().then(() => {
  document.documentElement.classList.add("listo");
  if (quieto) return;
  const mirar = new IntersectionObserver((vistas) => vistas.forEach((v) => {
    if (!v.isIntersecting) return;
    mirar.unobserve(v.target);
    if (v.target === fila) {
      salaVista = true;
      fila.style.visibility = "";
      colgar();
    } else v.target.classList.add("visible");
  }), { threshold: 0.2 });
  [fila, $(".piso"), ...document.querySelectorAll(".vitrina"), $("footer")].forEach((el) => mirar.observe(el));
});
