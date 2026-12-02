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
