// Mappa vettoriale interattiva (MapLibre GL): edifici in 3D, volo verso il
// parco scelto, percorso a piedi da casa, segnaposti per ogni attività.
// Se la rete manca, la mappa mostra un avviso e le schede restano utilizzabili.
import "maplibre-gl/dist/maplibre-gl.css";
import * as maplibregl from "maplibre-gl";
// Il worker di MapLibre è un modulo a sé: Vite lo impacchetta e ne dà l'URL.
import urlWorker from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
maplibregl.setWorkerUrl(urlWorker);
type Mappa = maplibregl.Map;
type Marker = maplibregl.Marker;
import { trovaAttivita } from "../core/catalogo";
import type { Luogo, Proposta } from "../core/proposte";
import { icona } from "./dom";

const STILE = "https://tiles.openfreemap.org/styles/liberty";

export interface MappaAttivita {
  seleziona(idEvento: string): void;
  distruggi(): void;
}

const lento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Colori della mappa riportati alla tavolozza del marchio. */
function intonaStile(m: Mappa, scuro: boolean): void {
  const tinta: [string, string, string][] = scuro
    ? [["background", "background-color", "#18201d"], ["park", "fill-color", "#1f3a2f"], ["landcover_grass", "fill-color", "#1f3a2f"], ["landcover_wood", "fill-color", "#22402f"], ["water", "fill-color", "#1b2e3a"], ["landuse_residential", "fill-color", "#1d2522"]]
    : [["background", "background-color", "#f6f1e7"], ["park", "fill-color", "#cfe3d3"], ["landcover_grass", "fill-color", "#d8e8d6"], ["landcover_wood", "fill-color", "#c3dcc6"], ["water", "fill-color", "#bfd8e6"], ["landuse_residential", "fill-color", "#efe8da"]];
  for (const [layer, prop, val] of tinta) {
    if (m.getLayer(layer)) (m.setPaintProperty as (l: string, p: string, v: unknown) => void).call(m, layer, prop, val);
  }
  for (const id of ["building-3d", "building"]) {
    if (!m.getLayer(id)) continue;
    const prop = m.getLayer(id)!.type === "fill-extrusion" ? "fill-extrusion-color" : "fill-color";
    (m.setPaintProperty as (l: string, p: string, v: unknown) => void).call(m, id, prop, scuro ? "#2a3430" : "#e6dccb");
  }
}

function segnaposto(pr: Proposta, suScelta: () => void): HTMLButtonElement {
  const att = trovaAttivita(pr.evento.attivita)!;
  const b = document.createElement("button");
  b.type = "button";
  b.className = `pin${pr.inCorso ? " pin-live" : ""}`;
  b.style.setProperty("--c", att.colore);
  const n = pr.evento.partecipanti.length + 1;
  b.setAttribute("aria-label", `${att.nome} a ${pr.parco.nome}, ${n} persone${pr.inCorso ? ", in corso adesso" : ""}`);
  // La goccia è un elemento a sé: MapLibre usa il transform del pulsante per posizionarlo.
  const goccia = document.createElement("span");
  goccia.className = "pin-goccia";
  goccia.setAttribute("aria-hidden", "true");
  b.append(goccia, icona(att.icona, 26));
  const badge = document.createElement("span");
  badge.className = "pin-badge";
  badge.textContent = String(n);
  badge.setAttribute("aria-hidden", "true");
  b.append(badge);
  b.addEventListener("click", (ev) => {
    ev.stopPropagation();
    suScelta();
  });
  return b;
}

export function creaMappa(
  contenitore: HTMLElement,
  casa: Luogo & { nome: string },
  proposte: readonly Proposta[],
  suScelta: (idEvento: string) => void,
): MappaAttivita {
  const scuro = matchMedia("(prefers-color-scheme: dark)").matches;
  const m = new maplibregl.Map({
    container: contenitore,
    style: STILE,
    center: [casa.lon, casa.lat],
    zoom: 13,
    pitch: 0,
    bearing: 0,
    attributionControl: { compact: true },
    cooperativeGestures: true,
  });
  m.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");

  const segnaposti = new Map<string, { marker: Marker; el: HTMLButtonElement; pr: Proposta }>();
  let pronta = false;
  let inAttesa: string | null = null;

  const avviso = document.createElement("p");
  avviso.className = "mappa-avviso";
  avviso.hidden = true;
  avviso.textContent = "Mappa non disponibile senza rete. Le proposte sono qui sotto.";
  contenitore.append(avviso);
  const scadenza = setTimeout(() => {
    if (!pronta) avviso.hidden = false;
  }, 8000);

  // Casa
  const tu = document.createElement("div");
  tu.className = "pin-casa";
  tu.setAttribute("role", "img");
  tu.setAttribute("aria-label", `Casa tua, ${casa.nome}`);
  tu.textContent = "Tu";
  new maplibregl.Marker({ element: tu }).setLngLat([casa.lon, casa.lat]).addTo(m);

  for (const pr of proposte) {
    if (segnaposti.has(pr.evento.id)) continue;
    const el = segnaposto(pr, () => {
      seleziona(pr.evento.id);
      suScelta(pr.evento.id);
    });
    const marker = new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([pr.parco.lon, pr.parco.lat]).addTo(m);
    segnaposti.set(pr.evento.id, { marker, el, pr });
  }

  function seleziona(id: string): void {
    const s = segnaposti.get(id);
    if (!s) return;
    for (const x of segnaposti.values()) x.el.classList.toggle("pin-scelto", x === s);
    if (!pronta) {
      inAttesa = id;
      return;
    }
    const src = m.getSource("percorso") as maplibregl.GeoJSONSource | undefined;
    src?.setData({
      type: "Feature",
      properties: {},
      geometry: { type: "LineString", coordinates: [[casa.lon, casa.lat], [s.pr.parco.lon, s.pr.parco.lat]] },
    });
    const dest = {
      center: [(casa.lon + s.pr.parco.lon) / 2, (casa.lat + s.pr.parco.lat) / 2] as [number, number],
      zoom: 15.2 - Math.min(1.8, s.pr.distanzaKm),
      pitch: 55,
      bearing: -18,
    };
    if (lento()) m.jumpTo(dest);
    else m.flyTo({ ...dest, duration: 1600, essential: false });
  }

  m.on("load", () => {
    pronta = true;
    clearTimeout(scadenza);
    avviso.hidden = true;
    intonaStile(m, scuro);
    m.addSource("percorso", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    m.addLayer({
      id: "percorso",
      type: "line",
      source: "percorso",
      paint: { "line-color": scuro ? "#f2b33d" : "#1d2522", "line-width": 4, "line-dasharray": [1, 1.5] },
      layout: { "line-cap": "round" },
    });
    // Ingresso "cinematografico": dall'alto al quartiere inclinato.
    const primo = inAttesa ?? proposte[0]?.evento.id;
    if (primo) seleziona(primo);
    else if (!lento()) m.easeTo({ pitch: 50, bearing: -15, zoom: 14.5, duration: 1500 });
  });
  m.on("error", () => {
    if (!pronta) avviso.hidden = false;
  });

  return {
    seleziona,
    distruggi() {
      clearTimeout(scadenza);
      m.remove();
    },
  };
}

// ───────────── Mini mappa per sfida e notifica ─────────────

export interface MiniMappa {
  /** Fa camminare una persona verso il parco (o la piazza lì se `subito`). */
  arriva(nome: string, opzioni?: { da?: Luogo; subito?: boolean; durataMs?: number }): void;
  distruggi(): void;
}

function hash(s: string): number {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

/** Punto a ~`metri` dal parco, in una direzione che dipende dal nome. */
export function intorno(p: Luogo, seme: string, metri: number): Luogo {
  const a = (hash(seme) % 360) * (Math.PI / 180);
  return { lat: p.lat + (Math.sin(a) * metri) / 111000, lon: p.lon + (Math.cos(a) * metri) / 82000 };
}

export function miniMappa(
  contenitore: HTMLElement,
  parco: Luogo & { nome: string },
  colore: string,
  nomeIcona: string,
  casa?: Luogo,
): MiniMappa {
  const scuro = matchMedia("(prefers-color-scheme: dark)").matches;
  const m = new maplibregl.Map({
    container: contenitore,
    style: STILE,
    center: [parco.lon, parco.lat],
    zoom: 15.4,
    pitch: 50,
    bearing: -20,
    interactive: false,
    attributionControl: { compact: true },
  });
  let arrivati = 0;
  const marcatori: Marker[] = [];

  const pin = document.createElement("div");
  pin.className = "pin pin-fermo pin-live";
  pin.style.setProperty("--c", colore);
  pin.setAttribute("role", "img");
  pin.setAttribute("aria-label", parco.nome);
  const goccia = document.createElement("span");
  goccia.className = "pin-goccia";
  pin.append(goccia, icona(nomeIcona, 24));
  new maplibregl.Marker({ element: pin, anchor: "bottom" }).setLngLat([parco.lon, parco.lat]).addTo(m);

  if (casa) {
    const tu = document.createElement("div");
    tu.className = "pin-casa";
    tu.textContent = "Tu";
    tu.setAttribute("aria-hidden", "true");
    new maplibregl.Marker({ element: tu }).setLngLat([casa.lon, casa.lat]).addTo(m);
  }

  m.on("load", () => {
    intonaStile(m, scuro);
    if (!casa) return;
    m.addSource("percorso", {
      type: "geojson",
      data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [[casa.lon, casa.lat], [parco.lon, parco.lat]] } },
    });
    m.addLayer({ id: "percorso", type: "line", source: "percorso", paint: { "line-color": scuro ? "#f2b33d" : "#1d2522", "line-width": 4, "line-dasharray": [1, 1.5] }, layout: { "line-cap": "round" } });
    m.fitBounds([[Math.min(casa.lon, parco.lon), Math.min(casa.lat, parco.lat)], [Math.max(casa.lon, parco.lon), Math.max(casa.lat, parco.lat)]], { padding: { top: 70, bottom: 40, left: 50, right: 50 }, pitch: 45, bearing: -20, duration: 0 });
  });

  return {
    arriva(nome, opzioni = {}) {
      const posto = intorno(parco, `${nome}-posto`, 18 + 6 * (arrivati++ % 4));
      const da = opzioni.da ?? intorno(parco, nome, 380);
      // Il transform del contenitore è di MapLibre: l'aspetto e le animazioni stanno nel figlio.
      const el = document.createElement("div");
      el.setAttribute("aria-hidden", "true");
      const faccia = document.createElement("span");
      faccia.className = "avatar avatar-mappa";
      faccia.textContent = nome[0];
      el.append(faccia);
      const mk = new maplibregl.Marker({ element: el }).setLngLat([da.lon, da.lat]).addTo(m);
      marcatori.push(mk);
      if (opzioni.subito || lento()) return void mk.setLngLat([posto.lon, posto.lat]);
      const t0 = performance.now();
      const durata = opzioni.durataMs ?? 2600;
      const passo = (t: number) => {
        const f = Math.min(1, (t - t0) / durata);
        const e = f < 0.5 ? 2 * f * f : 1 - (-2 * f + 2) ** 2 / 2;
        mk.setLngLat([da.lon + (posto.lon - da.lon) * e, da.lat + (posto.lat - da.lat) * e]);
        if (f < 1) requestAnimationFrame(passo);
        else faccia.classList.add("arrivato");
      };
      requestAnimationFrame(passo);
    },
    distruggi() {
      for (const mk of marcatori) mk.remove();
      m.remove();
    },
  };
}

// ───────────── La città viva (presentazione) ─────────────
// Tutti i parchi di Roma: attività sintetiche e persone che camminano verso
// di esse. Dati inventati, deterministici; solo a scopo illustrativo.

export interface Attivita3D {
  lon: number;
  lat: number;
  colore: string;
  persone: number;
}

export function cittaViva(
  contenitore: HTMLElement,
  attivita: readonly Attivita3D[],
  suConteggio: (persone: number) => void,
): { distruggi(): void } {
  const scuro = matchMedia("(prefers-color-scheme: dark)").matches;
  const m = new maplibregl.Map({
    container: contenitore,
    style: STILE,
    center: [12.49, 41.895],
    zoom: 11.3,
    pitch: 55,
    bearing: -15,
    interactive: false,
    attributionControl: { compact: true },
  });
  type Pers = { da: [number, number]; a: [number, number]; t0: number; dur: number; colore: string };
  const persone: Pers[] = [];
  const ora = performance.now();
  attivita.forEach((a, i) => {
    for (let k = 0; k < a.persone; k++) {
      const p = intorno(a, `${i}-${k}`, 500 + ((i * 7 + k * 13) % 900));
      persone.push({ da: [p.lon, p.lat], a: [a.lon, a.lat], t0: ora + ((i * 97 + k * 431) % 9000), dur: 4000 + ((i + k * 3) % 5) * 900, colore: a.colore });
    }
  });
  let frame = 0;
  let attivo = true;

  m.on("load", () => {
    intonaStile(m, scuro);
    m.addSource("att", {
      type: "geojson",
      data: { type: "FeatureCollection", features: attivita.map((a) => ({ type: "Feature", properties: { c: a.colore, n: a.persone }, geometry: { type: "Point", coordinates: [a.lon, a.lat] } })) },
    });
    m.addSource("pers", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    m.addLayer({ id: "alone", type: "circle", source: "att", paint: { "circle-color": ["get", "c"], "circle-opacity": 0.22, "circle-radius": 14, "circle-blur": 0.4 } });
    m.addLayer({ id: "pers", type: "circle", source: "pers", paint: { "circle-color": ["get", "c"], "circle-radius": 2.6, "circle-opacity": ["get", "o"], "circle-stroke-color": "#fff", "circle-stroke-width": 0.6 } });
    m.addLayer({ id: "att", type: "circle", source: "att", paint: { "circle-color": ["get", "c"], "circle-radius": ["interpolate", ["linear"], ["get", "n"], 2, 5, 14, 10], "circle-stroke-color": scuro ? "#f6f1e7" : "#1d2522", "circle-stroke-width": 2 } });

    const passo = (t: number) => {
      if (!attivo) return;
      const fasi = Math.sin(t / 500);
      m.setPaintProperty("alone", "circle-radius", 16 + 6 * fasi);
      let arrivati = 0;
      const features = persone.map((p) => {
        const f = Math.max(0, Math.min(1, (t - p.t0) / p.dur));
        if (f >= 1) arrivati++;
        const e = 1 - (1 - f) ** 2;
        return { type: "Feature" as const, properties: { c: p.colore, o: f === 0 ? 0 : 0.95 }, geometry: { type: "Point" as const, coordinates: [p.da[0] + (p.a[0] - p.da[0]) * e, p.da[1] + (p.a[1] - p.da[1]) * e] } };
      });
      (m.getSource("pers") as maplibregl.GeoJSONSource).setData({ type: "FeatureCollection", features });
      if (frame++ % 10 === 0) suConteggio(arrivati);
      m.setBearing(-15 + ((t - ora) / 1000) * 1.2);
      requestAnimationFrame(passo);
    };
    if (lento()) {
      (m.getSource("pers") as maplibregl.GeoJSONSource).setData({ type: "FeatureCollection", features: persone.map((p) => ({ type: "Feature", properties: { c: p.colore, o: 0.95 }, geometry: { type: "Point", coordinates: p.a } })) });
      suConteggio(persone.length);
    } else requestAnimationFrame(passo);
  });

  return { distruggi() { attivo = false; m.remove(); } };
}
