// Promemoria per l'apripista: chi veniva spesso e non si vede da un po'.
// Regola deterministica sulle sole presenze, e solo per chi ha dato il
// consenso. Nessun punteggio, nessuna stima di rischio.

export const GIORNI_ASSENZA = 7;
export const PRESENZE_ABITUALE = 3; // nelle ultime 4 settimane prima dell'assenza

export interface Persona {
  id: string;
  nome: string;
  consensoPromemoria: boolean;
  presenze: string[]; // date ISO "AAAA-MM-GG"
}

export interface Promemoria {
  persona: Persona;
  giorniDallUltima: number;
}

function giorni(da: string, a: string): number {
  return Math.round((Date.parse(a) - Date.parse(da)) / 86_400_000);
}

export function promemoria(persone: readonly Persona[], oggi: string, sentiti: readonly string[] = []): Promemoria[] {
  const out: Promemoria[] = [];
  for (const p of persone) {
    if (!p.consensoPromemoria || sentiti.includes(p.id) || p.presenze.length === 0) continue;
    const ordinate = [...p.presenze].sort();
    const ultima = ordinate[ordinate.length - 1];
    const assenza = giorni(ultima, oggi);
    if (assenza < GIORNI_ASSENZA) continue;
    const prima = ordinate.filter((d) => giorni(d, ultima) <= 28).length;
    if (prima < PRESENZE_ABITUALE) continue;
    out.push({ persona: p, giorniDallUltima: assenza });
  }
  return out.sort((a, b) => b.giorniDallUltima - a.giorniDallUltima || a.persona.nome.localeCompare(b.persona.nome, "it"));
}
