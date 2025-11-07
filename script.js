const pressBtn = document.getElementById("pressBtn");
const contador = document.getElementById("contador");
const verCartaBtn = document.getElementById("verCartaBtn");
const seccionCarta = document.getElementById("seccionCarta");
const desbloquearRegaloBtn = document.getElementById("desbloquearRegaloBtn");
const seccionRegalo = document.getElementById("seccionRegalo");
const volverInicio = document.getElementById("volverInicio");

let clicks = 0;
let pausado = false;

// --- contador de clicks ---
pressBtn.addEventListener("click", () => {
  if (pausado) return;

  clicks++;
  pressBtn.classList.add("pulse");
  setTimeout(() => pressBtn.classList.remove("pulse"), 300);

  contador.textContent = `${clicks} / 999`;

  if (clicks === 10) {
    contador.textContent = 'Es bromita mi vida, solo pícales 5 veces mashhh';
    pausado = true;
    setTimeout(() => (pausado = false), 1000);
  }

  if (clicks === 15) {
    contador.textContent = 'meno... otras  5 veces y ya jiji';
    pausado = true;
    setTimeout(() => (pausado = false), 1000);
  }

  if (clicks === 20) {
    contador.textContent = '';
    pressBtn.innerHTML = '💖 Ayyyyy eué obediente mi amoooor! 💖';
    verCartaBtn.classList.remove("bloqueado");
    verCartaBtn.innerHTML = '💌 Ver carta 💌';
  }
});

// --- mostrar carta ---
verCartaBtn.addEventListener("click", () => {
  if (verCartaBtn.classList.contains("bloqueado")) return;
  seccionCarta.classList.remove("hidden");
  window.scrollTo({ top: seccionCarta.offsetTop, behavior: "smooth" });
});

// --- carta ---
const cartaImg = document.getElementById("cartaImg");
const prevCarta = document.getElementById("prevCarta");
const nextCarta = document.getElementById("nextCarta");
const paginaIndicador = document.getElementById("paginaIndicador");
let cartaIndex = 1;
const cartaTotal = 4;

function mostrarCarta() {
  cartaImg.classList.remove("animar");
  void cartaImg.offsetWidth;
  cartaImg.src = `carta${cartaIndex}.png`;
  cartaImg.classList.add("animar");
  paginaIndicador.textContent = `${cartaIndex} / ${cartaTotal}`;
  if (cartaIndex === cartaTotal) desbloquearRegaloBtn.classList.remove("hidden");
  else desbloquearRegaloBtn.classList.add("hidden");
}

prevCarta.addEventListener("click", () => {
  cartaIndex = cartaIndex > 1 ? cartaIndex - 1 : cartaTotal;
  mostrarCarta();
});
nextCarta.addEventListener("click", () => {
  cartaIndex = cartaIndex < cartaTotal ? cartaIndex + 1 : 1;
  mostrarCarta();
});

// --- regalo ---
const cuponImg = document.getElementById("cuponImg");
const prevCupon = document.getElementById("prevCupon");
const nextCupon = document.getElementById("nextCupon");
const cuponIndicador = document.getElementById("cuponIndicador");
const downloadBtn = document.getElementById("downloadBtn");
let cuponIndex = 1;
const cuponTotal = 8;

function mostrarCupon() {
  cuponImg.classList.remove("animar");
  void cuponImg.offsetWidth;
  cuponImg.src = `cupon${cuponIndex}.png`;
  cuponImg.classList.add("animar");
  cuponIndicador.textContent = `${cuponIndex} / ${cuponTotal}`;
  downloadBtn.href = `cupon${cuponIndex}.png`;
  downloadBtn.download = `cupon${cuponIndex}.png`;
}

prevCupon.addEventListener("click", () => {
  cuponIndex = cuponIndex > 1 ? cuponIndex - 1 : cuponTotal;
  mostrarCupon();
});
nextCupon.addEventListener("click", () => {
  cuponIndex = cuponIndex < cuponTotal ? cuponIndex + 1 : 1;
  mostrarCupon();
});

// --- pasar de carta a regalo ---
desbloquearRegaloBtn.addEventListener("click", () => {
  seccionRegalo.classList.remove("hidden");
  window.scrollTo({ top: seccionRegalo.offsetTop, behavior: "smooth" });
  mostrarCupon();
});

// --- volver al inicio ---
volverInicio.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
