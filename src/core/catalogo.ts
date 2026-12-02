// Catalogo delle attività: solo attività predefinite, leggere o moderate,
// ognuna con una scheda validata da un professionista. Nessuna attività è
// "adatta a te" per motivi di salute: la persona sceglie da sé il ritmo.

export type Ritmo = "tranquillo" | "medio" | "vivace";
export type Fascia = "mattina" | "pomeriggio" | "sera";

export interface Attivita {
  id: string;
  nome: string;
  icona: string;
  colore: string; // colore della categoria, testo bianco ≥ 6:1
  ritmi: readonly Ritmo[];
  inBreve: string;
  comeSiFa: readonly string[];
  conAppoggio: string;
  validataDa: string;
  serveAttrezzatura: boolean; // meglio nei parchi con attrezzi
}

/** Le schede sono dati di esempio: nel servizio reale le firma un professionista sanitario del territorio. */
const VALIDAZIONE = "Fisioterapista del distretto sanitario (scheda di esempio)";

export const ATTIVITA: readonly Attivita[] = [
  {
    id: "cammino",
    nome: "Cammino",
    icona: "cammino",
    colore: "#1F5A43",
    ritmi: ["tranquillo", "medio", "vivace"],
    inBreve: "Una passeggiata insieme lungo i viali del parco.",
    comeSiFa: ["Si parte tutti insieme dall'ingresso.", "Si cammina al passo di chi va più piano.", "A metà strada una pausa sulla panchina."],
    conAppoggio: "Con il bastone o al braccio di un compagno, su percorso piano.",
    validataDa: VALIDAZIONE,
    serveAttrezzatura: false,
  },
  {
    id: "ginnastica",
    nome: "Ginnastica dolce",
    icona: "ginnastica",
    colore: "#B03A1E",
    ritmi: ["tranquillo", "medio"],
    inBreve: "Movimenti semplici di braccia, gambe ed equilibrio.",
    comeSiFa: ["Riscaldamento camminando sul posto.", "Braccia in alto e in fuori, piano.", "Alzarsi e sedersi dalla panchina."],
    conAppoggio: "Tutto si può fare da seduti o tenendosi alla sbarra.",
    validataDa: VALIDAZIONE,
    serveAttrezzatura: true,
  },
  {
    id: "taichi",
    nome: "Tai chi",
    icona: "taichi",
    colore: "#0F5E63",
    ritmi: ["tranquillo", "medio"],
    inBreve: "Movimenti lenti e fluidi, tutti insieme, con la musica.",
    comeSiFa: ["Ci si dispone in cerchio.", "Chi guida mostra un movimento, gli altri lo seguono.", "Si respira con calma."],
    conAppoggio: "Si può seguire da seduti, con le sole braccia.",
    validataDa: VALIDAZIONE,
    serveAttrezzatura: false,
  },
  {
    id: "ballo",
    nome: "Ballo",
    icona: "ballo",
    colore: "#6B2D6B",
    ritmi: ["medio", "vivace"],
    inBreve: "Balli di gruppo con la musica, senza bisogno di un partner.",
    comeSiFa: ["Si impara un passo alla volta.", "Si balla in fila o in cerchio.", "Pause tra un brano e l'altro."],
    conAppoggio: "Si può ballare con le braccia restando seduti.",
    validataDa: VALIDAZIONE,
    serveAttrezzatura: false,
  },
  {
    id: "bocce",
    nome: "Bocce",
    icona: "bocce",
    colore: "#7A5300",
    ritmi: ["tranquillo"],
    inBreve: "Una partita a bocce, a squadre miste.",
    comeSiFa: ["Si formano due squadre.", "Si tira a turno.", "Si cammina fino al pallino e ritorno."],
    conAppoggio: "Si tira anche da seduti.",
    validataDa: VALIDAZIONE,
    serveAttrezzatura: false,
  },
  {
    id: "allungamento",
    nome: "Allungamento",
    icona: "allungamento",
    colore: "#1F4E8C",
    ritmi: ["tranquillo", "medio"],
    inBreve: "Esercizi di allungamento alle sbarre basse del parco.",
    comeSiFa: ["Mani sulla sbarra, schiena dritta.", "Si allungano braccia e gambe, senza forzare.", "Si tiene la posizione per qualche respiro."],
    conAppoggio: "Sempre con le mani sulla sbarra o sullo schienale della panchina.",
    validataDa: VALIDAZIONE,
    serveAttrezzatura: true,
  },
];

export function trovaAttivita(id: string): Attivita | undefined {
  return ATTIVITA.find((a) => a.id === id);
}

export const RITMI: readonly { id: Ritmo; nome: string; spiega: string }[] = [
  { id: "tranquillo", nome: "Tranquillo", spiega: "Con calma, con tante pause." },
  { id: "medio", nome: "Medio", spiega: "Un po' di fiato, si chiacchiera ancora." },
  { id: "vivace", nome: "Vivace", spiega: "Si suda un po', con allegria." },
];

export const FASCE: readonly { id: Fascia; nome: string; da: number; a: number }[] = [
  { id: "mattina", nome: "Mattina", da: 7, a: 12 },
  { id: "pomeriggio", nome: "Pomeriggio", da: 12, a: 18 },
  { id: "sera", nome: "Sera", da: 18, a: 22 },
];

export function fasciaDi(ora: number): Fascia | null {
  return FASCE.find((f) => ora >= f.da && ora < f.a)?.id ?? null;
}
