// Proposte vicino a casa. Regole semplici e spiegabili, deterministiche:
// distanza, attività gradite, ritmo, orario e "c'è già qualcuno".
// Nessun dato di salute, nessun modello che decide.
import { fasciaDi, trovaAttivita, type Fascia, type Ritmo } from "./catalogo";

export interface Luogo {
  lat: number;
  lon: number;
}

export interface Parco extends Luogo {
  id: string;
  nome: string;
  attrezzi: boolean;
}

export interface Quartiere extends Luogo {
  id: string;
  nome: string;
}

export interface Preferenze {
  quartiere: string;
  attivita: string[];
  ritmo: Ritmo;
  fasce: Fascia[];
}

export interface Evento {
  id: string;
  attivita: string;
  parco: string;
  inizio: string; // ISO data-ora locale "AAAA-MM-GGTHH:MM"
  durataMin: number;
  ritmo: Ritmo;
  tipo: "sfida" | "apripista";
  lanciataDa: string; // nome di chi l'ha lanciata o dell'apripista
  partecipanti: string[];
}

export interface Proposta {
  evento: Evento;
  parco: Parco;
  distanzaKm: number;
  minutiAPiedi: number;
  inCorso: boolean;
  perche: string[];
}

export const RAGGIO_KM = 1.5; // circa 20 minuti a piedi
const PASSO_KMH = 4; // passo tranquillo

export function distanzaKm(a: Luogo, b: Luogo): number {
  const R = 6371;
  const rad = (g: number) => (g * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function minutiAPiedi(km: number): number {
  return Math.max(1, Math.round((km / PASSO_KMH) * 60));
}

function oraDi(iso: string): number {
  return Number(iso.slice(11, 13));
}

/** Un evento è in corso se adesso è tra l'inizio e la fine. */
export function inCorso(e: Evento, adesso: Date): boolean {
  const inizio = new Date(e.inizio).getTime();
  const t = adesso.getTime();
  return t >= inizio && t < inizio + e.durataMin * 60_000;
}

export function finito(e: Evento, adesso: Date): boolean {
  return adesso.getTime() >= new Date(e.inizio).getTime() + e.durataMin * 60_000;
}

/**
 * Proposte per una persona. Restano solo eventi non finiti entro RAGGIO_KM.
 * Ordine: prima quelli in corso, poi quelli con più motivi, poi i più vicini.
 */
export function proponi(
  pref: Preferenze,
  quartieri: readonly Quartiere[],
  parchi: readonly Parco[],
  eventi: readonly Evento[],
  adesso: Date,
): Proposta[] {
  const casa = quartieri.find((q) => q.id === pref.quartiere);
  if (!casa) return [];
  const perId = new Map(parchi.map((p) => [p.id, p]));
  const proposte: Proposta[] = [];

  for (const e of eventi) {
    const parco = perId.get(e.parco);
    const att = trovaAttivita(e.attivita);
    if (!parco || !att || finito(e, adesso)) continue;
    const km = distanzaKm(casa, parco);
    if (km > RAGGIO_KM) continue;

    const ora = inCorso(e, adesso);
    const perche: string[] = [];
    const piedi = minutiAPiedi(km);
    perche.push(`È a ${piedi} minuti a piedi da ${casa.nome}.`);
    if (pref.attivita.includes(e.attivita)) perche.push(`Ti piace: ${att.nome.toLowerCase()}.`);
    if (e.ritmo === pref.ritmo) perche.push(`Ha il tuo ritmo: ${e.ritmo}.`);
    const fascia = fasciaDi(oraDi(e.inizio));
    if (fascia && pref.fasce.includes(fascia)) perche.push(`È nel tuo orario: ${fascia}.`);
    if (e.partecipanti.length > 0) {
      const n = e.partecipanti.length;
      perche.push(ora ? `Ci ${n === 1 ? "è già 1 persona" : `sono già ${n} persone`}, adesso.` : `${n === 1 ? "Viene già 1 persona" : `Vengono già ${n} persone`}.`);
    }
    if (e.tipo === "apripista") perche.push(`La apre ${e.lanciataDa}, apripista del parco.`);

    proposte.push({ evento: e, parco, distanzaKm: km, minutiAPiedi: piedi, inCorso: ora, perche });
  }

  return proposte.sort(
    (a, b) =>
      Number(b.inCorso) - Number(a.inCorso) ||
      b.perche.length - a.perche.length ||
      a.distanzaKm - b.distanzaKm ||
      a.evento.inizio.localeCompare(b.evento.inizio) ||
      a.evento.id.localeCompare(b.evento.id),
  );
}

/** Parchi vicino a casa, dal più vicino: servono per lanciare una sfida. */
export function parchiVicini(casa: Luogo, parchi: readonly Parco[], quanti = 6): (Parco & { km: number })[] {
  return parchi
    .map((p) => ({ ...p, km: distanzaKm(casa, p) }))
    .sort((a, b) => a.km - b.km || a.nome.localeCompare(b.nome, "it"))
    .slice(0, quanti);
}

/** Chi c'era a un evento: chi l'ha lanciato più chi si è unito. */
export function presenti(e: Evento): string[] {
  return [e.lanciataDa, ...e.partecipanti.filter((n) => n !== e.lanciataDa)];
}

export interface PersoneParco {
  persone: number; // persone diverse venute nel periodo
  nuove: number; // venute nel periodo e mai prima in quel parco
  tornate: number; // venute nel periodo ed erano già venute prima
}

/**
 * Persone di un parco negli ultimi `giorni` fino ad `adesso`. Conta soltanto
 * presenze dichiarate ("Vengo"), aggregate per parco: nessun dato per persona
 * esce da qui e nessuna persona viene confrontata con un'altra.
 */
export function personePerParco(eventi: readonly Evento[], adesso: Date, giorni = 7): Map<string, PersoneParco> {
  const fine = adesso.getTime();
  const inizio = fine - giorni * 86_400_000;
  const prima = new Map<string, Set<string>>();
  const ora = new Map<string, Set<string>>();
  for (const e of eventi) {
    const t = new Date(e.inizio).getTime();
    if (t > fine) continue;
    const m = t >= inizio ? ora : prima;
    if (!m.has(e.parco)) m.set(e.parco, new Set());
    for (const n of presenti(e)) m.get(e.parco)!.add(n);
  }
  const out = new Map<string, PersoneParco>();
  for (const [parco, chi] of ora) {
    const gia = prima.get(parco) ?? new Set<string>();
    const tornate = [...chi].filter((n) => gia.has(n)).length;
    out.set(parco, { persone: chi.size, nuove: chi.size - tornate, tornate });
  }
  return out;
}
