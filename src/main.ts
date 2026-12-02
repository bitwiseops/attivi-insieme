import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "@fontsource-variable/bricolage-grotesque";
import "./styles/token.css";
import "./styles/app.css";
import { T } from "./core/testi";
import { leggi, preparaScena, suCambio, type PuntoDiVista } from "./ui/archivio";
import { fermaLettura } from "./ui/ascolta";
import { el, icona } from "./ui/dom";
import {
  vistaApripista,
  vistaAttivita,
  vistaBenvenuto,
  vistaCitta,
  vistaCome,
  vistaInvito,
  vistaLancia,
  vistaNotifica,
  vistaParco,
  vistaProfilo,
  vistaProposte,
  vistaSfida,
  type Vista,
} from "./ui/viste";

const radice = document.getElementById("app")!;
/** ?scena: telefono dentro la presentazione, senza barra della demo. */
const SCENA = new URLSearchParams(location.search).has("scena");
if (SCENA) document.body.classList.add("scena");
let corrente: Vista | null = null;

function risolvi(hash: string): Vista {
  const [, sezione = "", a] = hash.replace(/^#/, "").split("/");
  const s = leggi();
  switch (sezione) {
    case "profilo":
      return vistaProfilo(Math.min(3, Math.max(1, Number(a) || 1)));
    case "proposte":
      return vistaProposte();
    case "attivita":
      return vistaAttivita(a ?? "");
    case "lancia":
      return vistaLancia();
    case "sfida":
      return vistaSfida(a ?? "");
    case "notifica":
      return vistaNotifica(a);
    case "parco":
      return vistaParco();
    case "apripista":
      return vistaApripista();
    case "come":
      return vistaCome();
    case "citta":
      return vistaCitta();
    case "invito":
      return vistaInvito(a ?? "");
    default:
      return s.profilo ? vistaProposte() : vistaBenvenuto();
  }
}

/** Il punto di vista segue la sezione aperta: non si salva, così due telefoni non si disturbano. */
function puntoDiVista(): PuntoDiVista {
  const sez = location.hash.split("/")[1] ?? "";
  return sez === "notifica" ? "vicino" : sez === "apripista" ? "apripista" : "io";
}

/** Barra della demo: passa dal punto di vista di chi lancia a chi riceve. */
function barraDemo(): HTMLElement | null {
  const s = leggi();
  if (!s.profilo || location.hash.startsWith("#/invito") || SCENA) return null;
  const attuale = puntoDiVista();
  const voce = (v: PuntoDiVista, testo: string, nomeIcona: string, dove: string) => {
    const b = el("button", { type: "button", class: "demo-voce", "aria-pressed": String(attuale === v) }, icona(nomeIcona, 20), el("span", {}, testo));
    b.addEventListener("click", () => {
      if (location.hash === dove) mostra();
      else location.hash = dove;
    });
    return b;
  };
  return el(
    "nav",
    { class: "barra-demo", "aria-label": T.demo.barra },
    el("span", { class: "barra-demo-titolo" }, T.demo.barra),
    voce("io", T.demo.io, "profilo", "#/proposte"),
    voce("vicino", T.demo.vicino, "persone", "#/notifica"),
    voce("apripista", T.demo.apripista, "parco", "#/apripista"),
  );
}

function mostra(spostaFocus = true): void {
  if (location.hash.startsWith("#/prepara")) {
    preparaScena();
    history.replaceState(null, "", `${location.pathname}${location.search}#/lancia`);
  }
  fermaLettura();
  corrente?.pulisci?.();
  corrente = risolvi(location.hash);
  radice.replaceChildren(...[barraDemo(), corrente.nodo].filter((n): n is HTMLElement => !!n));
  document.title = corrente.titolo === T.app ? T.app : `${corrente.titolo} · ${T.app}`;
  if (spostaFocus) {
    (corrente.nodo.querySelector("h1") as HTMLElement | null)?.focus();
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", () => mostra());
suCambio(() => {
  if (corrente?.aggiorna?.()) return;
  mostra(false);
});
mostra(false);
