// Helper DOM minimi. Mai innerHTML con dati: solo textContent e nodi.

type Figlio = Node | string | number | null | undefined | false;
type Attributi = Record<string, string | number | boolean | EventListener | undefined>;

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attr: Attributi = {},
  ...figli: Figlio[]
): HTMLElementTagNameMap[K] {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attr)) {
    if (v === undefined || v === false) continue;
    if (k.startsWith("on") && typeof v === "function") {
      n.addEventListener(k.slice(2), v as EventListener);
    } else if (k === "class") {
      n.className = String(v);
    } else {
      n.setAttribute(k, v === true ? "" : String(v));
    }
  }
  aggiungi(n, figli);
  return n;
}

export function aggiungi(n: Node, figli: Figlio[]): void {
  for (const f of figli) {
    if (f === null || f === undefined || f === false) continue;
    n.appendChild(typeof f === "object" ? f : document.createTextNode(String(f)));
  }
}

const SVG = "http://www.w3.org/2000/svg";

/** Icone a tratto, 24×24. Decorative: la parola accanto è sempre presente. */
const TRACCE: Record<string, string[]> = {
  play: ["M7 4l13 8-13 8z"],
  piu: ["M12 5v14", "M5 12h14"],
  indietro: ["M15 5l-7 7 7 7"],
  avanti: ["M9 5l7 7-7 7"],
  ok: ["M5 12l5 5 9-10"],
  info: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 11v6", "M12 7h.01"],
  attenzione: ["M12 3l10 18H2z", "M12 10v4", "M12 17h.01"],
  telefono: ["M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"],
  mappa: ["M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z", "M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"],
  lista: ["M8 6h13", "M8 12h13", "M8 18h13", "M3 6h.01", "M3 12h.01", "M3 18h.01"],
  sfida: ["M4 21V4", "M4 4h13l-3 4 3 4H4"],
  condividi: ["M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M8.6 13.5l6.8 4", "M15.4 6.5l-6.8 4"],
  audio: ["M4 9v6h4l5 4V5L8 9z", "M16 9a4 4 0 0 1 0 6", "M19 6a8 8 0 0 1 0 12"],
  parco: ["M12 3l5 8h-3l4 6H6l4-6H7z", "M12 17v4"],
  persone: ["M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M2 20c0-3 3-5 6-5s6 2 6 5", "M14 15c3 0 8 1 8 5"],
  profilo: ["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M4 21c0-4 4-6 8-6s8 2 8 6"],
  orologio: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 6v6l4 2"],
  cammino: ["M13 4a2 2 0 1 0 0-.01", "M10 21l2-7 3 3v4", "M8 12l3-4 4 3 3 1", "M12 14l-1-6"],
  ginnastica: ["M12 4a2 2 0 1 0 0-.01", "M5 9h14", "M12 9v6", "M12 15l-3 6", "M12 15l3 6"],
  taichi: ["M12 4a2 2 0 1 0 0-.01", "M12 8v7", "M12 10l-6 2", "M12 10l5-3", "M12 15l-3 6", "M12 15l4 6"],
  ballo: ["M10 4a2 2 0 1 0 0-.01", "M10 8l2 6-3 7", "M12 14l4 3", "M10 9l-4 2", "M11 9l5-3", "M18 3v5", "M18 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"],
  bocce: ["M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M17 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M20 8a1 1 0 1 0 0-.01"],
  allungamento: ["M3 5h18", "M7 5l3 6", "M10 11a2 2 0 1 0 0-.01", "M10 13v4l-2 4", "M10 17l4 4"],
  fascicolo: ["M6 3h9l4 4v14H6z", "M14 3v5h5", "M9 13h6", "M9 17h4"],
};

export function icona(nome: string, dimensione = 28): SVGSVGElement {
  const s = document.createElementNS(SVG, "svg");
  s.setAttribute("viewBox", "0 0 24 24");
  s.setAttribute("width", String(dimensione));
  s.setAttribute("height", String(dimensione));
  s.setAttribute("aria-hidden", "true");
  s.setAttribute("focusable", "false");
  s.setAttribute("class", "icona");
  for (const d of TRACCE[nome] ?? TRACCE.info) {
    const p = document.createElementNS(SVG, "path");
    p.setAttribute("d", d);
    s.appendChild(p);
  }
  return s;
}

/** Pulsante o link con icona + parola (mai solo icona). */
export function bottone(
  testo: string,
  nomeIcona: string,
  azione: (() => void) | string,
  variante: "primario" | "secondario" | "riga" = "secondario",
): HTMLElement {
  const contenuto = [icona(nomeIcona), el("span", {}, testo)];
  if (typeof azione === "string") {
    return el("a", { class: `btn btn-${variante}`, href: azione }, ...contenuto);
  }
  return el("button", { class: `btn btn-${variante}`, type: "button", onclick: () => azione() }, ...contenuto);
}
