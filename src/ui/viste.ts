// Viste di Attivi Insieme. Una schermata, un'azione principale.
import { ATTIVITA, FASCE, RITMI, trovaAttivita, type Fascia, type Ritmo } from "../core/catalogo";
import { distanzaKm, finito, minutiAPiedi, parchiVicini, personePerParco, presenti, proponi, type Evento, type Proposta } from "../core/proposte";
import { codificaInvito, decodificaInvito } from "../core/invito";
import { promemoria } from "../core/promemoria";
import { QUARTIERI } from "../core/quartieri";
import { DISCLAIMER, DISCLAIMER_BREVE, T } from "../core/testi";
import { APRIPISTA, PARCHI, VICINO, isoLocale, leggi, modifica, nomeMio, oggiISO, ricomincia } from "./archivio";
import { pulsanteAscolta } from "./ascolta";
import { bottone, el, icona } from "./dom";

export interface Vista {
  titolo: string;
  nodo: HTMLElement;
  pulisci?: () => void;
  /** Se presente, i cambi di dati si applicano sul posto (true) invece di ridisegnare. */
  aggiorna?: () => boolean;
}

const numero = new Intl.NumberFormat("it-IT");
const GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];

/** Riga discreta ma sempre visibile; si apre per il testo completo (regola dell'hackathon). */
export function avvertenza(): HTMLElement {
  return el(
    "details",
    { class: "avvertenza" },
    el("summary", {}, icona("info", 20), el("span", {}, DISCLAIMER_BREVE)),
    el("p", {}, DISCLAIMER),
  );
}

function testata(indietro: string | null, conAscolta: () => HTMLElement): HTMLElement {
  return el(
    "header",
    { class: "testata non-leggere" },
    el(
      "div",
      { class: "testata-riga" },
      indietro ? el("a", { class: "indietro", href: indietro }, icona("indietro"), el("span", {}, T.indietro)) : el("span"),
      pulsanteAscolta(conAscolta),
    ),
  );
}

function vista(titolo: string, indietro: string | null, ...figli: (Node | null | false)[]): HTMLElement {
  const main = el("main", { class: "vista", id: "contenuto" });
  main.append(testata(indietro, () => main), el("h1", { tabindex: "-1" }, titolo));
  for (const f of figli) if (f) main.append(f);
  return main;
}

function quando(e: Evento, adesso = new Date()): string {
  const inizio = new Date(e.inizio);
  const fine = new Date(inizio.getTime() + e.durataMin * 60_000);
  const hm = (d: Date) => `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
  if (inizio <= adesso && adesso < fine) return T.proposte.adesso(hm(fine));
  const giorno = Math.round((new Date(oggiISO(inizio)).getTime() - new Date(oggiISO(adesso)).getTime()) / 86_400_000);
  const g = giorno === 0 ? "Oggi" : giorno === 1 ? "Domani" : GIORNI[inizio.getDay()][0].toUpperCase() + GIORNI[inizio.getDay()].slice(1);
  return `${g} alle ${hm(inizio)}`;
}

function nomeParco(id: string): string {
  return PARCHI.find((p) => p.id === id)?.nome ?? "il parco";
}

function partecipo(e: Evento, chi: string): boolean {
  return e.lanciataDa === chi || e.partecipanti.includes(chi);
}

// ───────────────────────── Benvenuto e profilo ─────────────────────────

export function vistaBenvenuto(): Vista {
  const nodo = el(
    "main",
    { class: "vista vista-benvenuto", id: "contenuto" },
    el("img", { class: "logo-grande", src: `${import.meta.env.BASE_URL}logo.svg`, alt: T.app, width: 240, height: 64 }),
    el("h1", { tabindex: "-1", class: "motto" }, "Chi ", el("span", { class: "adesivo" }, "viene?")),
    el("div", { class: "manifesto-strisce", "aria-hidden": "true" }, ...ATTIVITA.map((a) => el("span", { style: `background:${a.colore}` }))),
    el("p", { class: "lead" }, T.benvenuto.testo),
    el("ul", { class: "chips-benvenuto", "aria-label": "Le attività" }, ...ATTIVITA.map((a) => el("li", { class: "chip", style: `--c:${a.colore}` }, icona(a.icona, 20), el("span", {}, a.nome)))),
    bottone(T.benvenuto.comincia, "avanti", "#/profilo/1", "primario"),
    el("p", { class: "nota" }, T.benvenuto.nota),
    el("p", {}, el("a", { href: "#/come" }, T.come.titolo)),
    avvertenza(),
  );
  return { titolo: T.app, nodo };
}

function gruppoScelta<V extends string>(
  legenda: string,
  nota: string | null,
  tipo: "radio" | "checkbox",
  nome: string,
  opzioni: readonly { id: V; nome: string; spiega?: string; icona?: string; colore?: string }[],
  scelti: readonly V[],
  griglia = false,
): HTMLFieldSetElement {
  return el(
    "fieldset",
    { class: `scelta${griglia ? " scelta-griglia" : ""}` },
    el("legend", {}, legenda),
    nota ? el("p", { class: "nota" }, nota) : null,
    ...opzioni.map((o) =>
      el(
        "label",
        { class: "opzione", style: o.colore ? `--c:${o.colore}` : undefined },
        el("input", { type: tipo, name: nome, value: o.id, checked: scelti.includes(o.id) }),
        o.icona ? icona(o.icona, 36) : null,
        el("span", { class: "opzione-testo" }, el("strong", {}, o.nome), o.spiega ? el("span", {}, o.spiega) : null),
      ),
    ),
  );
}

function valori(form: HTMLFormElement, nome: string): string[] {
  return [...form.querySelectorAll<HTMLInputElement>(`input[name="${nome}"]:checked`)].map((i) => i.value);
}

export function vistaProfilo(passo: number): Vista {
  const s = leggi();
  const p = s.profilo ?? { quartiere: "flaminio", attivita: [], ritmo: "tranquillo" as Ritmo, fasce: ["mattina"] as Fascia[] };
  const form = el("form", { class: "form-profilo", novalidate: true });
  const errore = el("p", { class: "errore", role: "alert" });
  let titolo = "";

  if (passo === 1) {
    titolo = T.profilo.doveTitolo;
    form.append(
      el("label", { for: "nome" }, T.profilo.nome),
      el("p", { class: "nota", id: "nota-nome" }, T.profilo.nomeNota),
      el("input", { id: "nome", name: "nome", class: "campo", autocomplete: "given-name", maxlength: 30, value: s.nome, "aria-describedby": "nota-nome" }),
      gruppoScelta(T.profilo.quartiere, null, "radio", "quartiere", QUARTIERI, [p.quartiere], true),
    );
  } else if (passo === 2) {
    titolo = T.profilo.cosaTitolo;
    form.append(
      gruppoScelta(T.profilo.cosaTitolo, T.profilo.cosaNota, "checkbox", "attivita", ATTIVITA.map((a) => ({ id: a.id, nome: a.nome, icona: a.icona, colore: a.colore })), p.attivita, true),
    );
  } else {
    titolo = T.profilo.comeTitolo;
    form.append(
      gruppoScelta(T.profilo.ritmo, T.profilo.ritmoNota, "radio", "ritmo", RITMI, [p.ritmo]),
      gruppoScelta(T.profilo.orari, null, "checkbox", "fasce", FASCE, p.fasce),
      el(
        "div",
        { class: "fascicolo" },
        el("button", { class: "btn btn-secondario", type: "button", disabled: true, "aria-describedby": "nota-fascicolo" }, icona("fascicolo"), el("span", {}, T.profilo.fascicolo)),
        el("p", { class: "nota", id: "nota-fascicolo" }, T.profilo.fascicoloNota),
      ),
    );
  }
  form.querySelector("legend")?.classList.toggle("sr", passo === 2);
  form.append(errore, el("button", { class: "btn btn-primario", type: "submit" }, icona("avanti"), el("span", {}, passo < 3 ? T.avanti : T.profilo.fine)));

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    if (passo === 2 && valori(form, "attivita").length === 0) {
      errore.textContent = T.profilo.scegliAlmenoUna;
      return;
    }
    modifica((st) => {
      const pr = st.profilo ?? { ...p };
      if (passo === 1) {
        st.nome = (form.elements.namedItem("nome") as HTMLInputElement).value.trim();
        pr.quartiere = valori(form, "quartiere")[0] ?? pr.quartiere;
      } else if (passo === 2) {
        pr.attivita = valori(form, "attivita");
      } else {
        pr.ritmo = (valori(form, "ritmo")[0] as Ritmo) ?? pr.ritmo;
        pr.fasce = valori(form, "fasce") as Fascia[];
      }
      st.profilo = pr;
    }, false);
    location.hash = passo < 3 ? `#/profilo/${passo + 1}` : "#/proposte";
  });

  const nodo = vista(titolo, passo > 1 ? `#/profilo/${passo - 1}` : "#/", el("p", { class: "passo" }, T.profilo.passo(passo)), form);
  return { titolo, nodo };
}

// ───────────────────────── Proposte ─────────────────────────

/** Pila di iniziali: chi viene, senza mostrare altro. */
export function pilaPersone(nomi: readonly string[], max = 3): HTMLElement {
  const visibili = nomi.slice(0, max);
  return el(
    "span",
    { class: "pila", "aria-hidden": "true" },
    ...visibili.map((n) => el("span", { class: "avatar" }, n[0])),
    nomi.length > max ? el("span", { class: "avatar avatar-altri" }, `+${nomi.length - max}`) : null,
  );
}

function schedaProposta(pr: Proposta, chi: string): HTMLElement {
  const att = trovaAttivita(pr.evento.attivita)!;
  const ci = partecipo(pr.evento, chi);
  const persone = [pr.evento.lanciataDa, ...pr.evento.partecipanti.filter((n) => n !== pr.evento.lanciataDa)];
  const bVengo = el(
    "button",
    { class: `btn ${ci ? "btn-ok" : "btn-primario"} btn-medio`, type: "button", "aria-pressed": String(ci) },
    icona(ci ? "ok" : "persone"),
    el("span", {}, ci ? T.proposte.ciSei : T.proposte.vengo),
  );
  bVengo.addEventListener("click", () => {
    modifica((st) => {
      const e = st.eventi.find((x) => x.id === pr.evento.id)!;
      if (e.partecipanti.includes(chi)) e.partecipanti = e.partecipanti.filter((n) => n !== chi);
      else if (e.lanciataDa !== chi) e.partecipanti.push(chi);
    });
  });
  return el(
    "li",
    { class: `card proposta${pr.inCorso ? " in-corso" : ""}`, "data-evento": pr.evento.id, style: `--c:${att.colore}` },
    el(
      "div",
      { class: "card-testa" },
      el("span", { class: "card-icona" }, icona(att.icona, 30)),
      el("span", { class: `stato-pill${pr.inCorso ? " live" : ""}` }, pr.inCorso ? el("span", { class: "punto", "aria-hidden": "true" }) : icona("orologio", 18), quando(pr.evento)),
    ),
    el("h2", {}, att.nome),
    el("p", { class: "card-dove" }, icona("parco", 20), el("span", {}, pr.parco.nome)),
    el(
      "p",
      { class: "card-meta" },
      pilaPersone(persone),
      el("span", {}, `${persone.length} ${persone.length === 1 ? "persona" : "persone"} · ${pr.minutiAPiedi} min a piedi`),
    ),
    el(
      "details",
      { class: "perche-box" },
      el("summary", {}, T.proposte.perche),
      el("ul", { class: "perche" }, ...pr.perche.map((m) => el("li", {}, m))),
    ),
    el("div", { class: "proposta-azioni" }, bVengo, el("a", { class: "btn btn-secondario btn-medio", href: `#/attivita/${att.id}` }, icona("info"), el("span", {}, T.proposte.scheda))),
  );
}

export function vistaProposte(): Vista {
  const s = leggi();
  if (!s.profilo) return vistaBenvenuto();
  const casa = QUARTIERI.find((q) => q.id === s.profilo!.quartiere)!;
  const io = nomeMio();
  const tutte = proponi(s.profilo, QUARTIERI, PARCHI, s.eventi, new Date()).filter((p) => p.evento.lanciataDa !== io);
  const filtro = s.filtro ?? null;
  const proposte = (filtro ? tutte.filter((p) => p.evento.attivita === filtro) : tutte).slice(0, 10);
  let mappa: { seleziona(id: string): void; distruggi(): void } | null = null;
  let osservatore: IntersectionObserver | null = null;

  const chip = (id: string | null, nome: string, ic?: string, colore?: string) =>
    el(
      "button",
      { class: "chip", type: "button", "aria-pressed": String(filtro === id), style: colore ? `--c:${colore}` : undefined, onclick: () => modifica((st) => (st.filtro = id)) },
      ic ? icona(ic, 20) : null,
      el("span", {}, nome),
    );
  const presenti = new Set(tutte.map((p) => p.evento.attivita));
  const filtri = el(
    "div",
    { class: "chips non-leggere", role: "group", "aria-label": "Filtra per attività" },
    chip(null, "Tutte"),
    ...ATTIVITA.filter((a) => presenti.has(a.id)).map((a) => chip(a.id, a.nome, a.icona, a.colore)),
  );

  const contenitoreMappa = el("div", { class: "mappa-hero", role: "region", "aria-label": "Mappa delle attività vicino a te" });
  const carosello =
    proposte.length === 0
      ? el("p", { class: "card stato-ok" }, icona("sfida", 24), el("span", {}, T.proposte.nessuna))
      : el("ul", { class: "carosello", role: "list", "aria-label": "Proposte vicino a te" }, ...proposte.map((p) => schedaProposta(p, io)));

  const evidenzia = (id: string) => {
    for (const c of carosello.querySelectorAll<HTMLElement>(".proposta")) c.classList.toggle("scelta", c.dataset.evento === id);
  };

  void import("./mappa").then(({ creaMappa }) => {
    if (!contenitoreMappa.isConnected) return;
    mappa = creaMappa(contenitoreMappa, casa, proposte, (id) => {
      evidenzia(id);
      carosello.querySelector<HTMLElement>(`[data-evento="${id}"]`)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", inline: "center", block: "nearest" });
    });
    if (proposte[0]) evidenzia(proposte[0].evento.id);
    // Scorrendo le schede, la mappa vola sul parco della scheda in vista.
    if ("IntersectionObserver" in window && proposte.length > 1) {
      let ultimo = proposte[0].evento.id;
      osservatore = new IntersectionObserver(
        (voci) => {
          const v = voci.filter((x) => x.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          const id = (v?.target as HTMLElement | undefined)?.dataset.evento;
          if (id && id !== ultimo) {
            ultimo = id;
            evidenzia(id);
            mappa?.seleziona(id);
          }
        },
        { root: carosello, threshold: [0.75] },
      );
      for (const c of carosello.querySelectorAll(".proposta")) osservatore.observe(c);
    }
  });

  const vicini = parchiVicini(casa, PARCHI, 5);
  const statistiche = personePerParco(s.eventi, new Date());
  const top = vicini.map((p) => ({ p, n: statistiche.get(p.id) ?? { persone: 0, nuove: 0, tornate: 0 } })).sort((a, b) => b.n.persone - a.n.persone)[0];

  const main = el("main", { class: "vista vista-proposte", id: "contenuto" });
  main.append(
    el(
      "header",
      { class: "saluto non-leggere" },
      el("div", {}, el("p", { class: "etichetta" }, `Ciao ${io}`), el("p", { class: "quartiere-pill" }, icona("mappa", 18), casa.nome)),
      pulsanteAscolta(() => main),
    ),
    el("h1", { tabindex: "-1" }, "Chi si muove vicino a ", el("span", { class: "evidenza" }, casa.nome)),
    contenitoreMappa,
    filtri,
    carosello,
    el(
      "div",
      { class: "bento non-leggere" },
      el(
        "a",
        { class: "card tile tile-sole", href: "#/parco" },
        el("span", { class: "etichetta" }, T.proposte.ilParco),
        el("strong", { class: "tile-numero" }, numero.format(top?.n.persone ?? 0)),
        el("span", {}, "persone questa settimana"),
        el("span", { class: "tile-dettaglio" }, `${T.parco.nuove(top?.n.nuove ?? 0)} · ${T.parco.tornate(top?.n.tornate ?? 0)}`),
      ),
      el("a", { class: "card tile", href: "#/profilo/1" }, icona("profilo", 28), el("span", {}, T.proposte.profilo)),
      el("a", { class: "card tile", href: "#/come" }, icona("info", 28), el("span", {}, T.come.titolo)),
    ),
    avvertenza(),
    el("div", { class: "azione-fissa non-leggere" }, bottone(T.proposte.lancia, "sfida", "#/lancia", "primario")),
  );
  return {
    titolo: T.proposte.titolo(casa.nome),
    nodo: main,
    pulisci: () => {
      osservatore?.disconnect();
      mappa?.distruggi();
    },
  };
}

// ───────────────────────── Scheda attività ─────────────────────────

export function vistaAttivita(id: string): Vista {
  const a = trovaAttivita(id);
  if (!a) return vistaProposte();
  const nodo = vista(
    a.nome,
    "#/proposte",
    el("p", { class: "lead" }, a.inBreve),
    el("h2", {}, T.scheda.comeSiFa),
    el("ol", { class: "passi" }, ...a.comeSiFa.map((p) => el("li", {}, p))),
    el("h2", {}, T.scheda.appoggio),
    el("p", {}, a.conAppoggio),
    el("h2", {}, T.scheda.ritmi),
    el("p", {}, a.ritmi.map((r) => RITMI.find((x) => x.id === r)!.nome).join(", ")),
    el("p", { class: "validata" }, icona("ok", 24), el("span", {}, el("strong", {}, `${T.scheda.validata}: `), a.validataDa)),
    avvertenza(),
  );
  return { titolo: a.nome, nodo };
}

// ───────────────────────── Lancia la sfida ─────────────────────────

export function vistaLancia(): Vista {
  const s = leggi();
  if (!s.profilo) return vistaBenvenuto();
  const casa = QUARTIERI.find((q) => q.id === s.profilo!.quartiere)!;
  const parchi = parchiVicini(casa, PARCHI, 5);
  const preferite = s.profilo.attivita.length ? s.profilo.attivita : [ATTIVITA[0].id];

  const form = el(
    "form",
    { class: "form-profilo" },
    gruppoScelta(T.lancia.cosa, null, "radio", "attivita", ATTIVITA.map((a) => ({ id: a.id, nome: a.nome, icona: a.icona, colore: a.colore })), [preferite[0]], true),
    gruppoScelta(
      T.lancia.dove,
      null,
      "radio",
      "parco",
      parchi.map((p) => ({ id: p.id, nome: p.nome, spiega: `${Math.max(1, Math.round((p.km / 4) * 60))} minuti a piedi${p.attrezzi ? `, ${T.lancia.attrezzi}` : ""}` })),
      [parchi[0].id],
    ),
    gruppoScelta(T.lancia.quando, null, "radio", "quando", [
      { id: "adesso", nome: T.lancia.adesso },
      { id: "tra30", nome: T.lancia.tra30 },
      { id: "domani", nome: T.lancia.domani },
    ], ["adesso"]),
    gruppoScelta(T.lancia.durata, null, "radio", "durata", ["30", "45", "60"].map((n) => ({ id: n, nome: T.lancia.minuti(Number(n)) })), ["45"]),
    el("button", { class: "btn btn-primario", type: "submit" }, icona("sfida"), el("span", {}, T.lancia.vai)),
  );
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const att = valori(form, "attivita")[0];
    const q = valori(form, "quando")[0];
    const d = new Date();
    if (q === "tra30") d.setMinutes(d.getMinutes() + 30);
    if (q === "domani") {
      d.setDate(d.getDate() + 1);
      d.setHours(10, 0, 0, 0);
    }
    const id = `mia-${Date.now().toString(36)}`;
    modifica((st) => {
      st.eventi.push({
        id,
        attivita: att,
        parco: valori(form, "parco")[0],
        inizio: isoLocale(d),
        durataMin: Number(valori(form, "durata")[0]),
        ritmo: st.profilo!.ritmo,
        tipo: "sfida",
        lanciataDa: nomeMio(),
        partecipanti: [],
      });
      st.ultimaSfida = id;
    }, false);
    location.hash = `#/sfida/${id}`;
  });

  const nodo = vista(T.lancia.titolo, "#/proposte", el("p", { class: "intro" }, T.lancia.intro), form);
  return { titolo: T.lancia.titolo, nodo };
}

// ───────────────────────── La sfida ─────────────────────────

function elencoArrivati(e: Evento): HTMLElement {
  return e.partecipanti.length === 0
    ? el("p", { class: "nota" }, T.sfida.nessuno)
    : el("ul", { class: "arrivati", role: "list" }, ...e.partecipanti.map((n) => el("li", {}, el("span", { class: "avatar", "aria-hidden": "true" }, n[0]), n)));
}

function parcoDi(e: Evento) {
  return PARCHI.find((p) => p.id === e.parco)!;
}

/** Monta la mini mappa quando il nodo è nel documento; restituisce un riferimento pigro. */
function montaMiniMappa(
  contenitore: HTMLElement,
  e: Evento,
  casa: { lat: number; lon: number } | undefined,
  pronta: (m: import("./mappa").MiniMappa) => void,
): { get(): import("./mappa").MiniMappa | null; distruggi(): void } {
  let mm: import("./mappa").MiniMappa | null = null;
  let finita = false;
  const att = trovaAttivita(e.attivita)!;
  void import("./mappa").then(({ miniMappa }) => {
    requestAnimationFrame(() => {
      if (finita || !contenitore.isConnected) return;
      mm = miniMappa(contenitore, parcoDi(e), att.colore, att.icona, casa);
      pronta(mm);
    });
  });
  return { get: () => mm, distruggi: () => { finita = true; mm?.distruggi(); } };
}

export function vistaSfida(id: string): Vista {
  const s = leggi();
  const e = s.eventi.find((x) => x.id === id);
  if (!e) return vistaProposte();
  const att = trovaAttivita(e.attivita)!;
  const parco = nomeParco(e.parco);
  const visti = new Set<string>(e.partecipanti);

  const arrivati = el("div", { "aria-live": "polite" }, elencoArrivati(e));
  const raggiunta = el("output", { class: "raggiunta", "aria-live": "polite" }, T.sfida.raggiunta(e.partecipanti.length));
  const stato = el("p", { class: "messaggio", role: "status" });
  const contenitore = el("div", { class: "mappa-mini", role: "region", "aria-label": `Mappa: ${parco}, le persone che arrivano` });
  const mappa = montaMiniMappa(contenitore, e, undefined, (mm) => e.partecipanti.forEach((n) => mm.arriva(n, { subito: true })));

  const allinea = (): boolean => {
    const agg = leggi().eventi.find((x) => x.id === id);
    if (!agg) return false;
    for (const n of agg.partecipanti) if (!visti.has(n)) { visti.add(n); mappa.get()?.arriva(n); }
    arrivati.replaceChildren(elencoArrivati(agg));
    const testo = T.sfida.raggiunta(agg.partecipanti.length);
    if (raggiunta.textContent !== testo) {
      raggiunta.textContent = testo;
      raggiunta.classList.remove("respiro");
      void raggiunta.offsetWidth;
      raggiunta.classList.add("respiro");
    }
    return true;
  };

  // Demo: arrivano due vicini simulati, uno ogni pochi secondi.
  const simulati = ["Lina", "Franco"];
  const timer = setInterval(() => {
    const st = leggi().eventi.find((x) => x.id === id);
    const prossimo = simulati.find((n) => !st?.partecipanti.includes(n));
    if (!st || !prossimo || finito(st, new Date())) return clearInterval(timer);
    modifica((x) => x.eventi.find((y) => y.id === id)!.partecipanti.push(prossimo), false);
    allinea();
  }, 5000);

  const link = `${location.origin}${location.pathname}#/invito/${codificaInvito(e)}`;
  const porta = bottone(T.sfida.porta, "condividi", async () => {
    const testo = T.sfida.messaggio(nomeMio(), att.nome.toLowerCase(), parco);
    try {
      if (navigator.share) return void (await navigator.share({ title: T.app, text: testo, url: link }));
      await navigator.clipboard.writeText(`${testo} ${link}`);
      stato.textContent = T.sfida.copiato;
    } catch {
      stato.textContent = link;
    }
  });

  const nodo = vista(
    T.sfida.partita,
    "#/proposte",
    el(
      "div",
      { class: "card scheda-mappa", style: `--c:${att.colore}` },
      contenitore,
      el(
        "div",
        { class: "scheda-mappa-testo" },
        el("p", { class: "riga-att" }, el("span", { class: "card-icona" }, icona(att.icona, 24)), el("span", {}, el("strong", {}, att.nome), el("br"), parco)),
        el("p", { class: "riga-numeri" }, el("span", { class: "stato-pill live" }, el("span", { class: "punto", "aria-hidden": "true" }), quando(e)), el("span", { class: "minuti-pill" }, icona("persone", 18), raggiunta)),
      ),
    ),
    el("h2", {}, T.sfida.arrivati),
    arrivati,
    el("p", { class: "nota" }, T.sfida.simulazione),
    porta,
    stato,
    avvertenza(),
  );
  return { titolo: T.sfida.partita, nodo, aggiorna: allinea, pulisci: () => { clearInterval(timer); mappa.distruggi(); } };
}

/** Chi apre il link "Porta qualcuno": vede la sfida e si unisce senza registrarsi. */
export function vistaInvito(codice: string): Vista {
  const inv = decodificaInvito(codice);
  const att = inv ? trovaAttivita(inv.attivita) : undefined;
  if (!inv || !att) return vistaBenvenuto();
  const e: Evento = { id: "invito", attivita: inv.attivita, parco: inv.parco, inizio: inv.inizio, durataMin: inv.durataMin, ritmo: "tranquillo", tipo: "sfida", lanciataDa: inv.da, partecipanti: [] };
  const campo = el("input", { id: "ospite", class: "campo", maxlength: 30, autocomplete: "given-name" });
  const esito = el("p", { class: "messaggio", role: "status" });
  const form = el(
    "form",
    { class: "form-profilo" },
    el("label", { for: "ospite" }, T.sfida.tuoNome),
    campo,
    el("button", { class: "btn btn-primario", type: "submit" }, icona("persone"), el("span", {}, T.proposte.vengo)),
  );
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    esito.textContent = T.sfida.ciVediamo;
    form.hidden = true;
  });
  const titolo = T.sfida.invito(inv.da);
  const nodo = vista(
    titolo,
    null,
    el("p", { class: "lead" }, T.sfida.messaggio(inv.da, att.nome.toLowerCase(), nomeParco(inv.parco))),
    el("p", { class: "proposta-quando" }, icona("orologio", 20), el("span", {}, quando(e))),
    el("p", {}, el("a", { href: `#/attivita/${att.id}` }, T.proposte.scheda)),
    form,
    esito,
    avvertenza(),
  );
  return { titolo, nodo };
}

// ───────────────────────── Il vicino riceve la notifica ─────────────────────────

export function vistaNotifica(id?: string): Vista {
  const s = leggi();
  const adesso = new Date();
  const scena = new URLSearchParams(location.search).has("scena");
  const e =
    s.eventi.find((x) => x.id === (id ?? s.ultimaSfida)) ??
    (scena ? undefined : s.eventi.find((x) => x.tipo === "sfida" && !finito(x, adesso) && new Date(x.inizio) <= adesso));
  if (!e && scena) {
    const nodo = vista(`Ciao ${VICINO}`, null, el("p", { class: "card stato-ok" }, icona("orologio", 24), el("span", {}, T.notifica.attesa)), avvertenza());
    return { titolo: `Ciao ${VICINO}`, nodo };
  }
  if (!e) {
    const nodo = vista(T.notifica.arrivata, null, el("p", {}, T.notifica.nessuna));
    return { titolo: T.notifica.arrivata, nodo };
  }
  const att = trovaAttivita(e.attivita)!;
  const parco = nomeParco(e.parco);
  const p = parcoDi(e);
  const casa = { lat: p.lat - 0.0034, lon: p.lon - 0.0042 }; // Gianni abita a pochi minuti
  const piedi = minutiAPiedi(distanzaKm(casa, p));
  const totale = () => presenti(leggi().eventi.find((x) => x.id === e.id) ?? e).length;
  const ci = e.partecipanti.includes(VICINO);
  const minuti = el("output", { class: "numero-medio", "aria-live": "polite" }, numero.format(totale() + (ci ? 0 : 1)));
  const conferma = el("p", { class: "messaggio", role: "status" }, ci ? T.sfida.ciVediamo : "");
  const quanti = () => (leggi().eventi.find((x) => x.id === e.id) ?? e).partecipanti.filter((x) => x !== VICINO).length + 1;
  const gia = el("span", {}, `${quanti()} ci ${quanti() === 1 ? "è" : "sono"} già`);
  const contenitore = el("div", { class: "mappa-mini", role: "region", "aria-label": `Mappa: da casa tua a ${parco}, ${piedi} minuti a piedi` });
  const sullaMappa = new Set<string>(e.partecipanti);
  const mappa = montaMiniMappa(contenitore, e, casa, (mm) => {
    for (const n of [e.lanciataDa, ...e.partecipanti.filter((x) => x !== VICINO)]) mm.arriva(n, { subito: true });
    if (ci) mm.arriva(VICINO, { subito: true });
  });

  const vengo = el("button", { class: "btn btn-primario", type: "button", hidden: ci }, icona("persone"), el("span", {}, T.proposte.vengo));
  vengo.addEventListener("click", () => {
    modifica((st) => st.eventi.find((x) => x.id === e.id)!.partecipanti.push(VICINO), false);
    const dopo = totale();
    const prima = dopo;
    vengo.hidden = true;
    conferma.textContent = T.sfida.ciVediamo;
    mappa.get()?.arriva(VICINO, { da: casa, durataMs: 3200 });
    const t0 = performance.now();
    const ridotto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const passo = (t: number) => {
      const f = ridotto ? 1 : Math.min(1, (t - t0) / 900);
      minuti.textContent = numero.format(Math.round(prima + (dopo - prima) * f));
      if (f < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
    minuti.classList.add("respiro");
    (minuti.parentElement!.previousElementSibling as HTMLElement).textContent = "Siete in";
  });

  const nodo = vista(
    `Ciao ${VICINO}`,
    null,
    el(
      "div",
      { class: "card scheda-mappa notifica", style: `--c:${att.colore}` },
      el("p", { class: "notifica-testa" }, icona("sfida", 20), el("span", {}, T.notifica.arrivata), el("span", { class: "nota" }, T.notifica.ora)),
      el("p", { class: "notifica-testo" }, `${e.lanciataDa}: ${att.nome.toLowerCase()}. Chi viene?`),
      contenitore,
      el(
        "p",
        { class: "riga-numeri" },
        el("span", { class: "stato-pill live" }, el("span", { class: "punto", "aria-hidden": "true" }), quando(e)),
        el("span", { class: "minuti-pill" }, icona("cammino", 18), `${piedi} min a piedi`),
        el("span", { class: "minuti-pill" }, icona("persone", 18), gia),
      ),
      el("p", { class: "nota" }, parco),
    ),
    vengo,
    conferma,
    el("div", { class: "contatore-sfida compatto" }, el("span", {}, ci ? "Siete in" : "Con te sareste in"), el("span", {}, minuti, " al parco")),
    avvertenza(),
  );
  return {
    titolo: `Ciao ${VICINO}`,
    nodo,
    // Altri che arrivano (simulati o dall'altro telefono): si aggiorna sul posto.
    aggiorna: () => {
      if (leggi().ultimaSfida !== e.id && !id && scena) return false;
      gia.textContent = `${quanti()} ci ${quanti() === 1 ? "è" : "sono"} già`;
      for (const n of (leggi().eventi.find((x) => x.id === e.id) ?? e).partecipanti) {
        if (n !== VICINO && !sullaMappa.has(n)) { sullaMappa.add(n); mappa.get()?.arriva(n); }
      }
      minuti.textContent = numero.format(totale() + (vengo.hidden ? 0 : 1));
      return true;
    },
    pulisci: () => mappa.distruggi(),
  };
}

// ───────────────────────── Chi viene al parco ──────────────────────────

export function vistaParco(): Vista {
  const s = leggi();
  if (!s.profilo) return vistaBenvenuto();
  const casa = QUARTIERI.find((q) => q.id === s.profilo!.quartiere)!;
  const vicini = parchiVicini(casa, PARCHI, 5);
  const m = personePerParco(s.eventi, new Date());
  const zero = { persone: 0, nuove: 0, tornate: 0 };
  const righe = vicini.map((p) => ({ p, n: m.get(p.id) ?? zero })).sort((a, b) => b.n.persone - a.n.persone);
  const max = Math.max(1, ...righe.map((r) => r.n.persone));
  const nodo = vista(
    T.parco.titolo,
    "#/proposte",
    el("p", { class: "intro" }, T.parco.intro),
    el(
      "ul",
      { class: "barre", role: "list" },
      ...righe.map(({ p, n }) =>
        el(
          "li",
          {},
          el("span", { class: "barre-nome" }, p.nome),
          el("span", { class: "barre-valore" }, T.parco.persone(n.persone)),
          el(
            "span",
            { class: "barre-binario", "aria-hidden": "true" },
            el("span", { class: "barre-pieno barre-tornate", style: `width:${(n.tornate / max) * 100}%` }),
            el("span", { class: "barre-pieno barre-nuove", style: `width:${(n.nuove / max) * 100}%` }),
          ),
          el("span", { class: "barre-legenda" }, el("span", { class: "segno segno-tornate" }), T.parco.tornate(n.tornate), el("span", { class: "segno segno-nuove" }), T.parco.nuove(n.nuove)),
        ),
      ),
    ),
    avvertenza(),
  );
  return { titolo: T.parco.titolo, nodo };
}

// ───────────────────────── Apripista ─────────────────────────

export function vistaApripista(): Vista {
  const s = leggi();
  const adesso = new Date();
  const fissi = s.eventi
    .filter((e) => e.tipo === "apripista" && !finito(e, adesso))
    .sort((a, b) => a.inizio.localeCompare(b.inizio))
    .slice(0, 3);
  const daSentire = promemoria(s.persone, oggiISO(), s.sentiti);

  const nodo = vista(
    T.apripista.titolo,
    null,
    el("p", { class: "lead" }, T.apripista.ciao(APRIPISTA)),
    el("h2", {}, T.apripista.chiSenti),
    el("p", { class: "nota" }, T.apripista.chiSentiNota),
    daSentire.length === 0
      ? el("p", { class: "stato-ok" }, icona("ok", 24), el("span", {}, T.apripista.tuttiVisti))
      : el(
          "ul",
          { class: "elenco-avvisi", role: "list" },
          ...daSentire.map((d) =>
            el(
              "li",
              { class: "avviso" },
              icona("telefono"),
              el(
                "div",
                {},
                el("p", {}, el("strong", {}, T.apripista.nonSiVede(d.persona.nome, d.giorniDallUltima))),
                el("p", {}, T.apripista.suggerimento),
                bottone(T.apripista.sentita, "ok", () => modifica((st) => st.sentiti.push(d.persona.id))),
              ),
            ),
          ),
        ),
    el("h2", {}, T.apripista.fissi),
    el(
      "ul",
      { class: "elenco-fissi", role: "list" },
      ...fissi.map((e) =>
        el("li", {}, icona(trovaAttivita(e.attivita)!.icona, 28), el("span", {}, el("strong", {}, trovaAttivita(e.attivita)!.nome), ` · ${nomeParco(e.parco)} · ${quando(e)} · ${e.partecipanti.length} iscritti`)),
      ),
    ),
    avvertenza(),
  );
  return { titolo: T.apripista.titolo, nodo };
}

// ───────────────────────── Come funziona ─────────────────────────

export function vistaCome(): Vista {
  const nodo = vista(
    T.come.titolo,
    "#/",
    avvertenza(),
    el("ol", { class: "passi" }, ...T.come.passi.map((p) => el("li", {}, p))),
    el("h2", {}, T.come.privacyTitolo),
    el("ul", { class: "punti" }, ...T.come.privacy.map((p) => el("li", {}, p))),
    el("h2", {}, T.come.minutiTitolo),
    el("p", {}, T.come.minuti),
    el("h2", {}, T.come.fontiTitolo),
    el("ul", { class: "punti nota" }, ...T.come.fonti.map((p) => el("li", {}, p))),
    bottone(T.come.ricomincia, "indietro", () => {
      ricomincia();
      location.hash = "#/";
      location.reload();
    }),
  );
  return { titolo: T.come.titolo, nodo };
}

// ───────────────────────── La città viva (per la presentazione) ─────────────────────────

/** Mappa di tutta Roma con attività sintetiche: mostra il servizio "a regime". */
export function vistaCitta(): Vista {
  const h = (t: string) => [...t].reduce((a, c) => (Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0), 2166136261);
  const att = PARCHI.filter((p) => h(p.id) % 5 < 3).map((p) => {
    const a = ATTIVITA[h(p.nome) % ATTIVITA.length];
    return { lon: p.lon, lat: p.lat, colore: a.colore, persone: 2 + (h(p.id + "n") % 11), attivita: a.id };
  });
  const totale = att.reduce((t, a) => t + a.persone, 0);
  const persone = el("strong", { class: "citta-numero" }, "0");
  const contenitore = el("div", { class: "citta-mappa", role: "img", "aria-label": `Roma: ${att.length} attività in ${att.length} parchi, ${totale} persone` });
  const legenda = el(
    "ul",
    { class: "citta-legenda", "aria-hidden": "true" },
    ...ATTIVITA.map((a) => el("li", {}, el("span", { class: "segno", style: `background:${a.colore}` }), a.nome)),
  );
  let mappa: { distruggi(): void } | null = null;
  let finita = false;
  void import("./mappa").then(({ cittaViva }) => {
    requestAnimationFrame(() => {
      if (finita) return;
      mappa = cittaViva(contenitore, att, (n) => (persone.textContent = numero.format(n)));
    });
  });
  const nodo = el(
    "main",
    { class: "vista-citta", id: "contenuto" },
    contenitore,
    el(
      "div",
      { class: "citta-pannello" },
      el("h1", { tabindex: "-1" }, "Roma, una mattina"),
      el("p", { class: "citta-riga" }, el("strong", { class: "citta-numero" }, numero.format(att.length)), " attività in corso nei parchi"),
      el("p", { class: "citta-riga" }, persone, ` persone arrivate su ${numero.format(totale)}`),
      legenda,
      el("p", { class: "nota" }, "Simulazione con parchi reali e persone inventate."),
    ),
  );
  return { titolo: "Roma, una mattina", nodo, pulisci: () => { finita = true; mappa?.distruggi(); } };
}
