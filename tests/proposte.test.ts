import { describe, expect, it } from "vitest";
import { ATTIVITA } from "../src/core/catalogo";
import { promemoria, type Persona } from "../src/core/promemoria";
import { distanzaKm, parchiVicini, personePerParco, presenti, proponi, RAGGIO_KM, type Evento, type Parco, type Preferenze } from "../src/core/proposte";
import { QUARTIERI } from "../src/core/quartieri";
import dati from "../data/parchi-roma.json";

const PARCHI: Parco[] = dati.parchi;
const casa = { id: "q", nome: "Casa", lat: 41.9, lon: 12.5 };
const vicino: Parco = { id: "p1", nome: "Parco Vicino", lat: 41.903, lon: 12.5, attrezzi: true };
const lontano: Parco = { id: "p2", nome: "Parco Lontano", lat: 41.95, lon: 12.5, attrezzi: false };
const medio: Parco = { id: "p3", nome: "Parco Medio", lat: 41.91, lon: 12.5, attrezzi: false };
const adesso = new Date("2026-12-02T10:00:00");
const ev = (o: Partial<Evento>): Evento => ({
  id: "e",
  attivita: "cammino",
  parco: "p1",
  inizio: "2026-12-02T17:00",
  durataMin: 30,
  ritmo: "tranquillo",
  tipo: "sfida",
  lanciataDa: "Lina",
  partecipanti: [],
  ...o,
});
const pref: Preferenze = { quartiere: "q", attivita: ["taichi"], ritmo: "tranquillo", fasce: ["mattina"] };

describe("proposte", () => {
  it("esclude i parchi oltre il raggio e gli eventi già finiti", () => {
    const r = proponi(pref, [casa], [vicino, lontano], [
      ev({ id: "a" }),
      ev({ id: "b", parco: "p2" }),
      ev({ id: "c", inizio: "2026-12-02T08:00" }),
    ], adesso);
    expect(r.map((p) => p.evento.id)).toEqual(["a"]);
  });

  it("mette prima ciò che è in corso, poi ciò che ha più motivi", () => {
    const r = proponi(pref, [casa], [vicino, medio], [
      ev({ id: "sera", attivita: "cammino", inizio: "2026-12-02T18:30" }),
      ev({ id: "mattina-taichi", attivita: "taichi", parco: "p3", inizio: "2026-12-03T09:00" }),
      ev({ id: "ora", attivita: "bocce", inizio: "2026-12-02T09:50" }),
    ], adesso);
    expect(r.map((p) => p.evento.id)).toEqual(["ora", "mattina-taichi", "sera"]);
    expect(r[0].inCorso).toBe(true);
  });

  it("spiega sempre il perché, con distanza, gusti, ritmo, orario e presenze", () => {
    const [p] = proponi(pref, [casa], [vicino], [ev({ attivita: "taichi", inizio: "2026-12-02T09:45", partecipanti: ["Ada", "Bruno"], tipo: "apripista", lanciataDa: "Rosa" })], adesso);
    expect(p.perche).toEqual([
      "È a 5 minuti a piedi da Casa.",
      "Ti piace: tai chi.",
      "Ha il tuo ritmo: tranquillo.",
      "È nel tuo orario: mattina.",
      "Ci sono già 2 persone, adesso.",
      "La apre Rosa, apripista del parco.",
    ]);
  });

  it("non usa dati di salute: le preferenze hanno solo quattro campi", () => {
    expect(Object.keys(pref).sort()).toEqual(["attivita", "fasce", "quartiere", "ritmo"]);
  });

  it("quartiere sconosciuto: nessuna proposta, nessun errore", () => {
    expect(proponi({ ...pref, quartiere: "x" }, [casa], [vicino], [ev({})], adesso)).toEqual([]);
  });

  it("è deterministico", () => {
    const eventi = [ev({ id: "1" }), ev({ id: "2" }), ev({ id: "3", parco: "p3" })];
    const a = proponi(pref, [casa], [vicino, medio], eventi, adesso).map((p) => p.evento.id);
    const b = proponi(pref, [casa], [medio, vicino], [...eventi].reverse(), adesso).map((p) => p.evento.id);
    expect(a).toEqual(b);
  });
});

describe("persone del parco", () => {
  it("chi lancia conta una volta sola", () => {
    expect(presenti(ev({ lanciataDa: "Lina", partecipanti: ["Lina", "Ada"] }))).toEqual(["Lina", "Ada"]);
  });
  it("distingue persone nuove e persone tornate, per parco", () => {
    const m = personePerParco([
      ev({ parco: "p1", inizio: "2026-11-20T10:00", lanciataDa: "Lina", partecipanti: ["Ada"] }),
      ev({ parco: "p1", inizio: "2026-11-30T10:00", lanciataDa: "Lina", partecipanti: ["Bruno", "Carla"] }),
      ev({ parco: "p1", inizio: "2026-12-01T10:00", lanciataDa: "Ada", partecipanti: ["Bruno"] }),
      ev({ parco: "p3", inizio: "2026-12-01T10:00", lanciataDa: "Lina", partecipanti: [] }),
    ], adesso);
    expect(m.get("p1")).toEqual({ persone: 4, nuove: 2, tornate: 2 });
    expect(m.get("p3")).toEqual({ persone: 1, nuove: 1, tornate: 0 });
  });
  it("ignora gli eventi futuri e i parchi senza nessuno nel periodo", () => {
    const m = personePerParco([ev({ parco: "p1", inizio: "2026-12-05T10:00" }), ev({ parco: "p3", inizio: "2026-11-01T10:00" })], adesso);
    expect(m.size).toBe(0);
  });
});

describe("dati reali", () => {
  it("ogni quartiere ha almeno 4 parchi entro il raggio", () => {
    for (const q of QUARTIERI) {
      const v = parchiVicini(q, PARCHI, 4);
      expect(v.length, q.nome).toBe(4);
      expect(Math.max(...v.map((p) => distanzaKm(q, p))), q.nome).toBeLessThan(RAGGIO_KM);
    }
  });
  it("ogni attività ha una versione con appoggio e chi l'ha validata", () => {
    for (const a of ATTIVITA) {
      expect(a.conAppoggio.length).toBeGreaterThan(10);
      expect(a.validataDa).toMatch(/fisioterapista|medico|professionista/i);
    }
  });
});

describe("promemoria all'apripista", () => {
  const p = (id: string, presenze: string[], consenso = true): Persona => ({ id, nome: id, consensoPromemoria: consenso, presenze });
  const oggi = "2026-12-02";
  const abituale = ["2026-11-01", "2026-11-05", "2026-11-12", "2026-11-20"];

  it("avvisa per chi veniva spesso e manca da almeno 7 giorni", () => {
    expect(promemoria([p("Lina", abituale)], oggi).map((x) => [x.persona.id, x.giorniDallUltima])).toEqual([["Lina", 12]]);
  });
  it("mai senza consenso", () => {
    expect(promemoria([p("Ada", abituale, false)], oggi)).toEqual([]);
  });
  it("non avvisa per chi è venuto di recente o veniva di rado", () => {
    expect(promemoria([p("Franco", [...abituale, "2026-11-30"]), p("Pina", ["2026-11-10"])], oggi)).toEqual([]);
  });
  it("sparisce dopo la telefonata", () => {
    expect(promemoria([p("Lina", abituale)], oggi, ["Lina"])).toEqual([]);
  });
});

import { codificaInvito, decodificaInvito } from "../src/core/invito";
describe("link Porta qualcuno", () => {
  const e = ev({ attivita: "taichi", parco: "w123", inizio: "2026-12-02T10:30", durataMin: 45, lanciataDa: "Maria Rosa" });
  it("va e torna senza perdere niente", () => {
    expect(decodificaInvito(codificaInvito(e))).toEqual({ attivita: "taichi", parco: "w123", inizio: "2026-12-02T10:30", durataMin: 45, da: "Maria Rosa" });
  });
  it("rifiuta link alterati", () => {
    expect(decodificaInvito("taichi~w123")).toBeNull();
    expect(decodificaInvito("taichi~w123~ieri~45~Maria")).toBeNull();
    expect(decodificaInvito("taichi~w123~2026-12-02T10:30~9999~Maria")).toBeNull();
    expect(decodificaInvito("<script>~w123~2026-12-02T10:30~45~Maria")).toBeNull();
    expect(decodificaInvito("%E0%A4%A~w~2026-12-02T10:30~45~M")).toBeNull();
  });
});
