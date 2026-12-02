// Il link "Porta qualcuno" porta con sé la sfida, così chi lo riceve la vede
// senza registrarsi e senza server. Contiene solo attività, parco, orario,
// durata e il nome scelto da chi invita: nessun altro dato.
import type { Evento } from "./proposte";

export interface Invito {
  attivita: string;
  parco: string;
  inizio: string;
  durataMin: number;
  da: string;
}

const ID = /^[a-z0-9-]{1,30}$/i;
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

export function codificaInvito(e: Evento): string {
  const campi = [e.attivita, e.parco, e.inizio, String(e.durataMin), e.lanciataDa.slice(0, 30)];
  return campi.map(encodeURIComponent).join("~");
}

/** Restituisce null se il link è stato alterato o è incompleto. */
export function decodificaInvito(testo: string): Invito | null {
  const parti = testo.split("~");
  if (parti.length !== 5) return null;
  let v: string[];
  try {
    v = parti.map(decodeURIComponent);
  } catch {
    return null;
  }
  const [attivita, parco, inizio, durata, da] = v;
  const durataMin = Number(durata);
  if (!ID.test(attivita) || !ID.test(parco) || !ISO.test(inizio)) return null;
  if (!Number.isInteger(durataMin) || durataMin < 10 || durataMin > 180) return null;
  if (da.length === 0 || da.length > 30) return null;
  return { attivita, parco, inizio, durataMin, da };
}
