// Stato della demo, salvato solo in locale. Persone e sfide sono inventate.
import { ATTIVITA, type Ritmo } from "../core/catalogo";
import { parchiVicini, type Evento, type Parco, type Preferenze } from "../core/proposte";
import type { Persona } from "../core/promemoria";
import { QUARTIERI } from "../core/quartieri";
import dati from "../../data/parchi-roma.json";

export const PARCHI: readonly Parco[] = dati.parchi;

export type PuntoDiVista = "io" | "vicino" | "apripista";

export interface Stato {
  nome: string;
  profilo: Preferenze | null;
  eventi: Evento[];
  persone: Persona[];
  sentiti: string[];
  ultimaSfida: string | null;
  vista: PuntoDiVista;
  filtro?: string | null; // attività mostrate sulla mappa
}

const CHIAVE = "attivi-insieme:v1";
export const VICINO = "Gianni";
export const APRIPISTA = "Rosa";

const z = (n: number) => String(n).padStart(2, "0");
export function isoLocale(d: Date): string {
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}`;
}
export function oggiISO(d = new Date()): string {
  return isoLocale(d).slice(0, 10);
}
function alle(giorniDaOggi: number, ora: number, min = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + giorniDaOggi);
  d.setHours(ora, min, 0, 0);
  return isoLocale(d);
}
function minutiFa(m: number): string {
  return isoLocale(new Date(Date.now() - m * 60_000));
}

const NUOVI = ["Teresa", "Gino", "Ornella", "Vito", "Luisa"];
const NOMI = ["Lina", "Franco", "Ada", "Tonino", "Pina", "Sergio", "Carla", "Bruno", "Nella", "Mario", "Iole", "Renato"];

/** Eventi sintetici attorno a ogni quartiere, relativi ad adesso. */
export function eventiDemo(): Evento[] {
  const eventi: Evento[] = [];
  let k = 0;
  const id = () => `e${++k}`;
  const nomi = (n: number, da: number) => Array.from({ length: n }, (_, i) => NOMI[(da + i) % NOMI.length]);
  const ritmoDi = (att: string): Ritmo => ATTIVITA.find((a) => a.id === att)!.ritmi[0];

  QUARTIERI.forEach((q, qi) => {
    const vicini = parchiVicini(q, PARCHI, 4);
    const [a, b, c, d] = vicini;
    const conAttrezzi = vicini.find((p) => p.attrezzi) ?? a;
    // Apripista: appuntamenti fissi
    eventi.push(
      { id: id(), attivita: "ginnastica", parco: conAttrezzi.id, inizio: alle(1, 9, 30), durataMin: 45, ritmo: "tranquillo", tipo: "apripista", lanciataDa: APRIPISTA, partecipanti: nomi(5, qi) },
      { id: id(), attivita: "cammino", parco: b.id, inizio: alle(0, 17, 0) < isoLocale(new Date()) ? alle(1, 17) : alle(0, 17), durataMin: 40, ritmo: "medio", tipo: "apripista", lanciataDa: APRIPISTA, partecipanti: nomi(3, qi + 3) },
      { id: id(), attivita: "taichi", parco: c.id, inizio: alle(2, 10, 0), durataMin: 45, ritmo: "tranquillo", tipo: "apripista", lanciataDa: APRIPISTA, partecipanti: nomi(4, qi + 5) },
    );
    // Una sfida spontanea già in corso
    const att = qi % 2 ? "ballo" : "bocce";
    eventi.push({ id: id(), attivita: att, parco: d.id, inizio: minutiFa(10), durataMin: 60, ritmo: ritmoDi(att), tipo: "sfida", lanciataDa: NOMI[(qi + 7) % NOMI.length], partecipanti: nomi(2, qi + 8) });
    // Storico di tre settimane: nell'ultima arriva anche qualche persona nuova.
    vicini.forEach((p, pi) => {
      for (let g = 1; g <= 20; g++) {
        if ((g + pi + qi) % 3 === 0) continue;
        eventi.push({ id: id(), attivita: ATTIVITA[(g + pi) % ATTIVITA.length].id, parco: p.id, inizio: alle(-g, 9 + pi, 0), durataMin: 30 + 15 * ((g + pi) % 3), ritmo: "tranquillo", tipo: pi === 0 ? "apripista" : "sfida", lanciataDa: APRIPISTA, partecipanti: [...nomi(2 + ((g * (pi + 1) + qi) % 5), g), ...(g <= 5 && (g + pi) % 2 === 0 ? [NUOVI[(g + pi + qi) % NUOVI.length]] : [])] });
      }
    });
  });
  return eventi;
}

function personeDemo(): Persona[] {
  const giorni = (...g: number[]) => g.map((n) => oggiISO(new Date(Date.now() - n * 86_400_000)));
  return [
    { id: "p1", nome: "Lina", consensoPromemoria: true, presenze: giorni(9, 12, 16, 19, 23) },
    { id: "p2", nome: "Franco", consensoPromemoria: true, presenze: giorni(1, 4, 8, 11) },
    { id: "p3", nome: "Ada", consensoPromemoria: false, presenze: giorni(14, 17, 21, 24) },
    { id: "p4", nome: "Tonino", consensoPromemoria: true, presenze: giorni(12, 15, 19, 22, 26) },
    { id: "p5", nome: "Pina", consensoPromemoria: true, presenze: giorni(20) },
  ];
}

export function statoDemo(): Stato {
  return { nome: "", profilo: null, eventi: eventiDemo(), persone: personeDemo(), sentiti: [], ultimaSfida: null, vista: "io" };
}

let stato: Stato = carica();
const ascoltatori = new Set<() => void>();

function carica(): Stato {
  try {
    const grezzo = localStorage.getItem(CHIAVE);
    if (grezzo) {
      const s = JSON.parse(grezzo) as Stato;
      // Gli eventi demo sono relativi ad adesso: si rigenerano a ogni apertura,
      // tenendo solo le sfide lanciate dalla persona.
      const mie = s.eventi.filter((e) => e.id.startsWith("mia-"));
      return { ...s, eventi: [...eventiDemo(), ...mie] };
    }
  } catch {
    /* dati illeggibili: si riparte */
  }
  return statoDemo();
}

export function leggi(): Readonly<Stato> {
  return stato;
}

export function modifica(f: (s: Stato) => void, notifica = true): void {
  const copia = structuredClone(stato);
  f(copia);
  stato = copia;
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(stato));
  } catch {
    /* modalità privata: resta in memoria */
  }
  if (notifica) for (const a of ascoltatori) a();
}

export function suCambio(a: () => void): () => void {
  ascoltatori.add(a);
  return () => ascoltatori.delete(a);
}

// Due telefoni (iframe) sullo stesso dispositivo: quando l'altro salva, si ricarica.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key !== CHIAVE) return;
    stato = carica();
    for (const a of ascoltatori) a();
  });
}

/** Stato di partenza della scena a due telefoni: Maria al Flaminio, nessuna sfida lanciata. */
export function preparaScena(): void {
  modifica((st) => {
    st.nome = "Maria";
    st.profilo = { quartiere: "flaminio", attivita: ["taichi", "cammino"], ritmo: "tranquillo", fasce: ["mattina"] };
    st.eventi = st.eventi.filter((e) => !e.id.startsWith("mia-"));
    st.ultimaSfida = null;
  }, false);
}

export function ricomincia(): void {
  stato = statoDemo();
  try {
    localStorage.removeItem(CHIAVE);
  } catch {
    /* niente */
  }
}

export function nomeMio(): string {
  return stato.nome.trim() || "Maria";
}
