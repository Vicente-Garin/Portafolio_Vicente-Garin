const $ = (s) => document.querySelector(s);
const fila = $(".fila");
const ficha = $(".ficha");
const flechas = [...document.querySelectorAll("[data-paso]")];
const suave = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
let actual = 0;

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
  return `<svg class="lienzo" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="#e9e0c9"/>${trazos}</svg>`;
}

function cuadro(obra) {
  const lienzo = obra.imagen ? `<img class="lienzo" src="${obra.imagen}" alt="Captura de ${obra.titulo}">` : dibujo(obra.arte);
  return `<span class="marco"><span class="paspartu">${lienzo}</span></span>`;
}

function marcarCentro() {
  const medio = fila.scrollLeft + fila.clientWidth / 2;
  const cuadros = [...fila.children];
  const distancias = cuadros.map((c) => Math.abs(c.offsetLeft - fila.offsetLeft + c.offsetWidth / 2 - medio));
  actual = distancias.indexOf(Math.min(...distancias));
  cuadros.forEach((c, i) => c.classList.toggle("centro", i === actual));
  flechas[0].disabled = actual === 0;
  flechas[1].disabled = actual === cuadros.length - 1;
}

function irA(i, modo = suave) {
  const c = fila.children[Math.max(0, Math.min(i, fila.children.length - 1))];
  fila.scrollTo({ left: c.offsetLeft - fila.offsetLeft + c.offsetWidth / 2 - fila.clientWidth / 2, behavior: modo });
}

function abrirFicha(obra) {
  const marco = $(".ficha-obra");
  marco.className = `ficha-obra ${obra.forma || ""}`;
  marco.innerHTML = cuadro(obra);
  for (const campo of ["tipo", "texto", "anio", "tecnica"]) $(`.ficha-${campo}`).textContent = obra[campo];
  $("#ficha-titulo").textContent = obra.titulo;
  const repo = $(".ficha-repo");
  repo.hidden = !obra.repo;
  if (obra.repo) repo.href = obra.repo;
  ficha.showModal();
}

function abrirSala(sala) {
  document.querySelectorAll(".salas button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.sala === sala.id));
  $(".sala-texto").textContent = sala.texto;
  fila.replaceChildren(...sala.obras.map((obra, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `obra ${obra.forma || ""}`;
    b.innerHTML = `${cuadro(obra)}<span class="placa"><b>${obra.titulo}</b><span>${obra.tipo.split(" · ")[0]}, ${obra.anio}.</span></span>`;
    b.addEventListener("click", () => (i === actual ? abrirFicha(obra) : irA(i)));
    return b;
  }));
  // La sala principal abre en el cuadro del medio.
  irA(Math.floor((sala.obras.length - 1) / 2), "instant");
  marcarCentro();
}

SALAS.forEach((sala) => {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.sala = sala.id;
  b.textContent = sala.nombre;
  b.addEventListener("click", () => abrirSala(sala));
  $(".salas").append(b);
});

const externo = (url, texto) => `<a class="boton" href="${url}" target="_blank" rel="noopener">${texto}</a>`;
$(".enlaces").innerHTML =
  externo(`https://wa.me/${CONTACTO.telefono.replace(/[^0-9]/g, "")}`, "WhatsApp") +
  `<a class="boton" href="mailto:${CONTACTO.correo}">Correo</a>` +
  externo(CONTACTO.linkedin, "LinkedIn") +
  externo(CONTACTO.github, "GitHub") +
  `<a class="boton" href="cv.html">Ver currículum</a>`;

fila.addEventListener("scroll", marcarCentro, { passive: true });
fila.addEventListener("keydown", (e) => {
  const paso = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (paso) { e.preventDefault(); irA(actual + paso); }
});
flechas.forEach((b) => b.addEventListener("click", () => irA(actual + Number(b.dataset.paso))));
$(".cerrar").addEventListener("click", () => ficha.close());
ficha.addEventListener("click", (e) => { if (e.target === ficha) ficha.close(); });
addEventListener("resize", () => irA(actual, "instant"));

abrirSala(SALAS[0]);
