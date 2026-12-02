// Scarica da OpenStreetMap (ODbL) i parchi pubblici con nome di Roma e segna
// quelli con un'area fitness entro 250 m. Uso: npm run parchi
import { writeFile } from "node:fs/promises";

const BBOX = "41.78,12.38,41.98,12.62";
const Q_PARCHI = `[out:json][timeout:120];(way["leisure"="park"]["name"](${BBOX});relation["leisure"="park"]["name"](${BBOX}););out center tags;`;
const Q_FITNESS = `[out:json][timeout:120];(nwr["leisure"="fitness_station"](${BBOX});nwr["leisure"="outdoor_fitness"](${BBOX}););out center;`;
const SERVER = ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter"];

async function chiedi(query) {
  let attesa = 5000;
  for (let i = 0; i < 6; i++) {
    const url = SERVER[i % SERVER.length];
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: { "User-Agent": "attivi-insieme-hackathon", "Content-Type": "application/x-www-form-urlencoded" },
        body: "data=" + encodeURIComponent(query),
        signal: AbortSignal.timeout(120_000),
      });
      if (r.ok) return await r.json();
      console.log(`${url}: ${r.status}`);
    } catch (e) {
      console.log(`${url}: ${e.message}`);
    }
    await new Promise((ok) => setTimeout(ok, attesa));
    attesa *= 2;
  }
  throw new Error("Overpass non risponde");
}

const metri = (a, b) => Math.hypot((a.lat - b.lat) * 111000, (a.lon - b.lon) * 82000);
const centro = (e) => ({ lat: e.lat ?? e.center?.lat, lon: e.lon ?? e.center?.lon });

const parchi = await chiedi(Q_PARCHI);
const fitness = (await chiedi(Q_FITNESS)).elements.map(centro).filter((p) => p.lat != null);
const visti = new Set();
const out = [];
for (const e of parchi.elements) {
  const c = centro(e);
  const nome = e.tags.name.trim();
  if (c.lat == null || ["private", "no", "customers"].includes(e.tags.access)) continue;
  if (!/^(parco|villa|giardin|pineta)/i.test(nome) || visti.has(nome.toLowerCase())) continue;
  visti.add(nome.toLowerCase());
  const p = { lat: +c.lat.toFixed(5), lon: +c.lon.toFixed(5) };
  out.push({ id: `${e.type[0]}${e.id}`, nome, ...p, attrezzi: fitness.some((f) => metri(p, f) < 250) });
}
await writeFile(
  "data/parchi-roma.json",
  JSON.stringify({
    fonte: "© contributori OpenStreetMap, ODbL 1.0 (https://www.openstreetmap.org/copyright)",
    estratto: parchi.osm3s?.timestamp_osm_base ?? null,
    query: `leisure=park con nome (parco, villa, giardino, pineta), accesso pubblico, riquadro ${BBOX}; attrezzi = area fitness OSM entro 250 m`,
    parchi: out,
  }),
);
console.log(`${out.length} parchi, ${out.filter((p) => p.attrezzi).length} con attrezzi`);
