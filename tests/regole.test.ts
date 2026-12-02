// Test anti-regole: blocca la consegna se un testo o il codice violano il
// regolamento dell'hackathon. Vedi .kiro/steering/regole-hackathon.md.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { DISCLAIMER, T } from "../src/core/testi";

function file(dir: string, estensioni: RegExp): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? file(p, estensioni) : estensioni.test(n) ? [p] : [];
  });
}

const SORGENTI = [...file("src", /\.(ts|css)$/), "index.html", "scripts/scarica-parchi.mjs"];
const testo = (p: string) => readFileSync(p, "utf8");
/** Codice senza commenti, per non segnalare le regole scritte nei commenti. */
const codice = (p: string) => testo(p).replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");

/** Tutte le stringhe mostrate all'utente, appiattite. */
function stringhe(v: unknown): string[] {
  if (typeof v === "string") return [v];
  if (typeof v === "function") return [String((v as (...a: string[]) => string)("Nome", "2"))];
  if (Array.isArray(v)) return v.flatMap(stringhe);
  if (v && typeof v === "object") return Object.values(v).flatMap(stringhe);
  return [];
}
const TESTI = stringhe(T).join("\n").toLowerCase();

describe("regole dell'hackathon", () => {
  it("il disclaimer dice tutto ciò che serve", () => {
    for (const pezzo of ["non sostituiscono il medico", "farmacista", "Fermati", "112"]) {
      expect(DISCLAIMER).toContain(pezzo);
    }
  });

  it("il disclaimer compare nelle schermate principali", () => {
    const viste = testo("src/ui/viste.ts");
    for (const funzione of ["vistaBenvenuto", "vistaProposte", "vistaAttivita", "vistaSfida", "vistaInvito", "vistaNotifica", "vistaParco", "vistaApripista", "vistaCome"]) {
      const corpo = viste.split(`function ${funzione}(`)[1]?.split(/\n(?:export )?function /)[0] ?? "";
      expect(corpo, funzione).toContain("avvertenza()");
    }
  });

  it("nessun linguaggio da valutazione, diagnosi o gara nei testi", () => {
    const vietate = [
      "punteggio", "classifica", "livello", "prestazione", "voto alto", "bravo", "scarso",
      "rischio", "fragil", "diagnos", "sintom", "paziente", "terapia", "farmaco", "farmaci ", "integrator", "anzian", "obes", "sovrappeso",
      "kcal", "calorie", "test della sedia", "30 secondi",
    ];
    for (const v of vietate) expect(TESTI, v).not.toContain(v);
  });

  it("nessun prezzo, vendita o pubblicità nei sorgenti", () => {
    const pattern = [/€/, /\d\s?(eur|euro)\b/i, /\bprezz/i, /\bsconto/i, /\bacquist/i, /\bcompra\b/i, /\bsponsor/i, /\bpubblicit/i, /\babbonament/i];
    for (const p of SORGENTI) for (const re of pattern) expect(testo(p), `${p} ${re}`).not.toMatch(re);
  });

  it("solo domini ammessi nei sorgenti (nessun tracciamento o CDN di terzi)", () => {
    const ammessi = ["openstreetmap.org", "tile.openstreetmap.org", "www.openstreetmap.org", "localhost", "www.w3.org", "overpass-api.de", "overpass.private.coffee", "openfreemap.org"];
    for (const p of SORGENTI) {
      for (const m of testo(p).matchAll(/https?:\/\/([a-z0-9.-]+)/gi)) {
        const host = m[1].toLowerCase();
        expect(ammessi.some((a) => host === a || host.endsWith(`.${a}`)), `${p}: ${host}`).toBe(true);
      }
    }
  });

  it("le preferenze non chiedono dati di salute", () => {
    const proposte = codice("src/core/proposte.ts");
    const pref = proposte.split("export interface Preferenze")[1].split("}")[0];
    expect(pref).not.toMatch(/eta|età|salute|malatt|peso|farmac|patolog/i);
  });

  it("nessun modello di AI decide le proposte (niente chiamate di rete nel core)", () => {
    for (const p of file("src/core", /\.ts$/)) expect(codice(p), p).not.toMatch(/fetch\(|XMLHttpRequest|WebSocket/);
  });

  it("nessun innerHTML nelle viste (solo textContent e nodi)", () => {
    for (const p of file("src", /\.ts$/)) expect(codice(p), p).not.toMatch(/innerHTML|outerHTML|insertAdjacentHTML/);
  });

  it("i dati OSM citano la licenza ODbL", () => {
    const dati = JSON.parse(testo("data/parchi-roma.json"));
    expect(dati.fonte).toMatch(/OpenStreetMap/);
    expect(dati.fonte).toMatch(/ODbL/);
  });
});
