# Stato del progetto (passaggio di consegne)

Aggiornato il 2 dicembre 2026, ore 13:40. Deadline consegna: **16:00** (form sulla
piattaforma: nome progetto, nome team, repository pubblico, tecnologie). Pitch: 3 minuti.

Prima di toccare il codice leggi `AGENTS.md` (regole dell'hackathon + progetto):
le stesse regole sono in `.kiro/steering/` per Kiro.

## Avvio rapido

```sh
npm install
npm run dev          # app: http://localhost:5173/  presentazione: http://localhost:5173/presentazione/
npm test             # 25 test, incluso il test anti-regole (deve restare verde)
npm run build        # dist/ statico (solo l'app, non la presentazione)
```

## Cosa c'è

### App (`index.html`, `src/`)
Web app per telefono, un solo dispositivo, nessun server. Dati salvati solo in `localStorage`.

| Schermata | Route | File |
|---|---|---|
| Benvenuto "Chi viene?" | `#/` | `src/ui/viste.ts` → `vistaBenvenuto` |
| Profilo in 3 domande (nome facoltativo + quartiere, attività, ritmo + orari, fascicolo "in arrivo" disattivato) | `#/profilo/1..3` | `vistaProfilo` |
| Proposte: mappa 3D MapLibre + filtri + carosello di card con "Te lo proponiamo perché" e "Vengo" | `#/proposte` | `vistaProposte`, `src/ui/mappa.ts` |
| Scheda attività validata | `#/attivita/:id` | `vistaAttivita` |
| Lancia la sfida | `#/lancia` | `vistaLancia` |
| Sfida partita: arrivano Lina e Franco (simulati), minuti insieme, "Porta qualcuno" | `#/sfida/:id` | `vistaSfida` |
| Vista del vicino (Gianni): notifica + Vengo, cammina verso il parco sulla mappa | `#/notifica` | `vistaNotifica` |
| Scena a due telefoni (usata dalla presentazione): `?scena` toglie la barra demo, `#/prepara` imposta Maria al Flaminio | `/?scena#/prepara`, `/?scena#/notifica` | `src/main.ts`, `preparaScena` in `archivio.ts` |
| Apripista (Rosa): persone da sentire (solo con consenso) + appuntamenti fissi | `#/apripista` | `vistaApripista` |
| Chi viene al parco: persone, nuove, tornate negli ultimi 7 giorni (mai tra persone) | `#/parco` | `vistaParco` |
| Invito da link, senza profilo | `#/invito/:codice` | `vistaInvito`, `src/core/invito.ts` |
| Come funziona + "Ricomincia la demo" | `#/come` | `vistaCome` |

La barra in alto (Io / Un vicino / Apripista) cambia punto di vista ed è in `src/main.ts`.

**Logica pura e testata** (`src/core/`, nessun DOM):
- `catalogo.ts`: 6 attività con colore, versione con appoggio, scheda "validata" (di esempio).
- `proposte.ts`: regole deterministiche (raggio 1,5 km, gusti, ritmo, orario, presenze, apripista) e persone per parco (nuove/tornate, `personePerParco`).
- `promemoria.ts`: abituale (≥3 presenze in 4 settimane) assente da ≥7 giorni, solo con consenso.
- `invito.ts`: codifica/decodifica validata del link "Porta qualcuno".
- `quartieri.ts`: 11 quartieri di Roma, **Flaminio (MAXXI) è il predefinito**.
- `testi.ts`: **tutti i testi** e il `DISCLAIMER`. Si modificano solo qui.

**Dati**: `data/parchi-roma.json`, 344 parchi pubblici di Roma da OpenStreetMap (ODbL),
23 con area fitness vicina. Si rigenera con `npm run parchi`. Persone ed eventi della demo
sono sintetici e generati rispetto all'ora attuale (`src/ui/archivio.ts` → `eventiDemo`), quindi
c'è sempre una sfida "in corso".

**Stile**: "Manifesto di quartiere" (bordi d'inchiostro, ombre piene, adesivi gialli).
Token in `src/styles/token.css`, stile in `src/styles/app.css`, regole in `brand/brandbook.md`.
Logo: `public/logo.svg`, `public/simbolo.svg`.

**Verificato**: 25 test verdi, build ok, axe WCAG 2.2 AA senza violazioni su tutte le
schermate in tema chiaro e scuro, nessun errore in console (percorso completo con Playwright).

### Presentazione (`presentazione/`)
HTML a slide. Si apre in due modi: dal server (`http://localhost:5173/presentazione/`)
oppure con doppio clic su `presentazione/index.html` (serve aver fatto `npm install` per i
caratteri). Il telefono con l'app nella slide 4 funziona solo con `npm run dev` acceso. 8 slide: copertina, problema, strutture,
soluzione (con l'app vera in un telefono), **dal vivo** (due telefoni, Maria e Gianni, che si
aggiornano a vicenda tramite il salvataggio locale; "Ricomincia la scena" la azzera), piattaforma,
futuro/Cina, chiusura. Nel pitch la demo si fa sulla slide 5.
Frecce/spazio/clic/swipe, **F** = schermo intero, `#n` = slide n.

**Le foto (`images/`) NON sono nel repository** (vedi sotto). Servono in locale nella
cartella `images/` alla radice con questi nomi:
`pre-anziano-solo.jpg`, `pre-anziani-cilento.jpg`, `pre-un-gruppo-di-vecchi-uomini-che-parlano-in-un-parco.jpg`,
`parchi-esistenti-proclamazione.jpg`, `parchi-esistenti-proclamazione-dimostrazione-calisthenics.jpg`,
`post-idea-1.jpg`, `post-idea-2.jpg`, `post-idea-3.jpg`, `post-idea-4-china.png`, `post-idea-5-china.jpg`.

## Cosa manca (in ordine di priorità)

1. **Sostituire le foto problematiche** (regola "niente marchi"):
   - `pre-un-gruppo-di-vecchi-uomini-...jpg` ha il watermark di un sito di foto stock: sostituirla.
   - `post-idea-3.jpg` (copertina): scarpa con logo visibile, ritagliare o cambiare.
   - Le foto dell'inaugurazione mostrano persone reali riconoscibili: ok nel pitch, non pubblicarle.
2. **Video di Flavio nella presentazione**: aggiungere una slide in `presentazione/index.html`:
   ```html
   <section class="slide" data-tono="scuro" aria-label="Video">
     <video class="r" src="../video/nome.mp4" autoplay muted playsinline loop style="width:100%;border-radius:22px"></video>
   </section>
   ```
   Il contatore delle slide si aggiorna da solo. Video pesanti: tenerli fuori da git o in `video/` con Git LFS.
3. **Video di riserva della demo** (se il Wi-Fi in sala cade la mappa non si carica; la lista resta).
4. **Pubblicare la demo** (facoltativo): `npm run build` e GitHub Pages dalla cartella `dist/`
   (`base: "./"` è già impostato). La fotocamera non serve, quindi basta HTTP statico.
5. **Rilettura dei testi** di `src/core/testi.ts` da parte di chi non li ha scritti (obbligo in `AGENTS.md`).
6. **Prove del pitch con cronometro**: 20 s problema, ~1:45 demo, 30 s video, chiusura.
   Percorso consigliato: slide 5 della presentazione → Maria tocca "Lancia la sfida" →
   Gianni tocca "Vengo" → Maria lo vede arrivare sulla mappa. Per mappa e apripista usare l'app a schermo intero.
7. **Idee se resta tempo**: mini-mappa nella schermata della sfida con le persone che arrivano;
   pulsante "Ascolta" anche nella presentazione.

## Come lavorare con un agent

- Testi nuovi: in `src/core/testi.ts`. Il test `tests/regole.test.ts` blocca parole vietate
  (punteggio, classifica, rischio, fragile, anziano, farmaco…), prezzi, `innerHTML`, domini non ammessi.
- Nuove schermate: funzione `vistaX()` in `src/ui/viste.ts`, route in `src/main.ts`,
  con `avvertenza()` nelle schermate principali (il test lo controlla).
- Nuova logica: in `src/core/` senza DOM, con un test in `tests/`.
- Dopo ogni modifica: `npm test && npm run build`.

## Rami

- `main`: la consegna (app, presentazione, brand). Niente `docs/` e niente materiali con marchi.
- `dev`: materiali di lavoro del team (`docs/`, ricerche, storyboard).
