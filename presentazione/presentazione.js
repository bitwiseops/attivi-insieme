// L'anteprima dell'app vive sul server di sviluppo: aperta da file punta a localhost.
// Relativo: funziona in sviluppo (/presentazione/) e su GitHub Pages (/repo/presentazione/).
const BASE = location.protocol === "file:" ? "http://localhost:5173/" : "../";
// Aperta da file, logo e icona stanno in public/.
if (location.protocol === "file:") {
  document.querySelectorAll('img[src="../logo.svg"]').forEach((i) => (i.src = "../public/logo.svg"));
}
const app = document.getElementById("app");
if (app) app.src = BASE;

// Scena a due telefoni: stesso dispositivo, si parlano tramite il salvataggio locale.
const telMaria = document.getElementById("tel-maria");
const telGianni = document.getElementById("tel-gianni");
function avviaScena() {
  telMaria.src = `${BASE}?scena&t=${Date.now()}#/prepara`;
  telGianni.src = "about:blank";
  setTimeout(() => (telGianni.src = `${BASE}?scena&t=${Date.now()}#/notifica`), 900);
}
const riquadro = document.getElementById("riquadro-citta");
const espandi = document.getElementById("espandi");
function mappaGrande(si) {
  riquadro.classList.toggle("espansa", si);
  espandi.setAttribute("aria-pressed", String(si));
  espandi.textContent = si ? "✕ Chiudi" : "⤢ Espandi la mappa";
}
espandi?.addEventListener("click", () => mappaGrande(!riquadro.classList.contains("espansa")));
addEventListener("keydown", (e) => { if (e.key === "Escape") mappaGrande(false); if (e.key.toLowerCase() === "m" && slide[i].contains(riquadro)) mappaGrande(!riquadro.classList.contains("espansa")); });
document.getElementById("ricarica-duo")?.addEventListener("click", avviaScena);

// Navigazione: frecce, spazio, clic, swipe. F = schermo intero. Hash = slide.
const slide = [...document.querySelectorAll(".slide")];
const contatore = document.getElementById("contatore");
const barra = document.getElementById("barra");
const lento = matchMedia("(prefers-reduced-motion: reduce)").matches;
let i = Math.min(slide.length - 1, Math.max(0, (parseInt(location.hash.slice(1), 10) || 1) - 1));
let bloccato = false;

function conta(el) {
  const fine = parseFloat(el.dataset.conta);
  const dec = Number(el.dataset.dec || 0);
  const fmt = (n) => n.toLocaleString("it-IT", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  if (lento) return void (el.textContent = fmt(fine));
  const t0 = performance.now();
  const passo = (t) => {
    const f = Math.min(1, (t - t0) / 1400);
    el.textContent = fmt(fine * (1 - (1 - f) ** 3));
    if (f < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

function vai(n, dir = 1) {
  if (riquadro?.classList.contains("espansa")) mappaGrande(false);
  if (n < 0 || n >= slide.length || n === i && slide[i].classList.contains("attiva")) return;
  if (bloccato) return;
  bloccato = true;
  const prima = slide[i];
  prima.classList.remove("attiva");
  prima.classList.add(dir > 0 ? "esce-avanti" : "esce-indietro");
  setTimeout(() => prima.classList.remove("esce-avanti", "esce-indietro"), 900);
  i = n;
  const ora = slide[i];
  ora.classList.toggle("da-indietro", dir < 0);
  ora.classList.add("attiva");
  document.body.dataset.tono = ora.dataset.tono;
  ora.querySelectorAll("[data-conta]").forEach(conta);
  if (ora.classList.contains("s-duo") && !telMaria.src) avviaScena();
  const citta = document.getElementById("citta");
  if (ora.contains(citta)) citta.src = `${BASE}?scena&t=${Date.now()}#/citta`;
  contatore.textContent = `${i + 1} / ${slide.length}`;
  barra.style.transform = `scaleX(${(i + 1) / slide.length})`;
  history.replaceState(null, "", `#${i + 1}`);
  setTimeout(() => (bloccato = false), lento ? 50 : 650);
}

const avanti = () => vai(i + 1, 1);
const indietro = () => vai(i - 1, -1);
document.getElementById("succ").addEventListener("click", avanti);
document.getElementById("prec").addEventListener("click", indietro);
addEventListener("keydown", (e) => {
  if (e.target.closest?.("button") && [" ", "Enter"].includes(e.key)) return;
  if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); avanti(); }
  if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); indietro(); }
  if (e.key === "Home") vai(0, -1);
  if (e.key === "End") vai(slide.length - 1, 1);
  if (e.key.toLowerCase() === "f") document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
});
let x0 = null;
addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
addEventListener("touchend", (e) => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 50) (dx < 0 ? avanti : indietro)();
  x0 = null;
});

// Parallasse leggera delle foto con il mouse
if (!lento) {
  addEventListener("pointermove", (e) => {
    const x = (e.clientX / innerWidth - 0.5) * 2;
    const y = (e.clientY / innerHeight - 0.5) * 2;
    document.documentElement.style.setProperty("--px", x.toFixed(3));
    document.documentElement.style.setProperty("--py", y.toFixed(3));
  });
}

vai(i, 1);
