# Regole dell'hackathon (vincolanti)

Beautiful Hack 2026, "Long Life Hack" (2/12/2026, MAXXI Roma), Challenge 1
"Welfare & Comunità: la comunità che previene". Se una regola viene violata il
progetto **non viene valutato**. Se una richiesta viola una regola, rifiutala e
spiega il motivo. Nel dubbio segnala invece di procedere.

## Divieti
- **Niente commerciale**: nessun modello di business, pubblicità, vendita,
  intermediazione, sponsor, raccolta dati a fini di marketing, tracciamento.
- **Niente marchi**: nessuna azienda, prodotto o brand (inclusi promotori e
  partner), nemmeno in test, commenti, nomi di file e commit. Nessun nome di
  farmaco o prodotto sanitario.
- **Niente diagnosi**: l'app informa, orienta, ricorda e collega. Non stima il
  rischio individuale, non interpreta sintomi o parametri, **non valuta
  l'esecuzione, la forma fisica o la forza di una persona**. Niente punteggi
  personali, classifiche, soglie "buono/cattivo", test a tempo (no "30 secondi
  sulla sedia": è un test clinico).
- **Niente farmaci**: non si suggeriscono, confrontano, dosano, modificano o
  sospendono farmaci, integratori o vaccini.
- **Niente dati sanitari reali**: solo dati aperti (citati) o sintetici.
  Persone, sfide e presenze della demo sono inventate e restano in locale.

## Obblighi
- Testo sempre visibile nelle schermate principali (`DISCLAIMER` in
  `src/core/testi.ts`): non sostituisce il medico, medico o farmacista per
  ogni dubbio, "Ti senti male? Fermati", 112.
- Per ogni dubbio di salute si rimanda al medico di famiglia o ai servizi
  del SSN.
- Ogni attività ha una versione da seduti o con appoggio e una scheda validata.
- Proposte e promemoria all'apripista sono regole deterministiche e testate
  (distanza, preferenze dichiarate, presenze, consenso). Nessuna AI che decide,
  nessun dato di salute, nessun confronto tra persone.
- Licenza PolyForm Noncommercial 1.0.0; attribuzioni nel README (MapLibre BSD-3, tessere OpenFreeMap, dati © OpenStreetMap ODbL, font OFL).
- **Il codice si scrive solo durante l'evento** (dalle 9:00 del 2/12). Non
  importare codice preparato prima (anche da progetti personali): si usano
  solo librerie, framework e API pubbliche.

## Prima di ogni consegna
`npm test` include il test anti-regole (`tests/regole.test.ts`): domini
ammessi, nessun pattern di prezzo, nessun termine vietato, disclaimer presenti.
Poi una persona che non ha scritto i testi li rilegge riga per riga.
# Attivi Insieme: il progetto

**Una riga.** Servizio pubblico che porta gli over 65 (ma aperto a tutti) a
muoversi insieme nei parchi già attrezzati: propone attività leggere vicino a
casa, chiunque lancia una sfida dal suo parco e gli altri si uniscono.
Motto: "Chi viene?". Challenge 1. Decisioni del team in `docs/DECISIONI-IDEA.md` (ramo dev).

## Cosa fa la demo (web app, un solo dispositivo, nessun server)
1. Profilo in 3 domande: nome facoltativo + quartiere, attività gradite, ritmo + orari. Solo preferenze.
2. Proposte vicino a casa (lista e mappa) con "Te lo proponiamo perché".
3. Lancia la sfida → arrivano persone simulate sulla mappa.
4. Barra demo: punto di vista "Un vicino" (notifica + Vengo, si cammina verso il parco) e "Apripista" (appuntamenti fissi + promemoria di chi non si vede, solo con consenso).
5. "Porta qualcuno": link che contiene la sfida, si apre senza profilo.
6. Chi viene al parco: persone, nuove e tornate per parco, mai tra persone.

## Struttura
- `src/core/` logica pura e testata: catalogo, proposte (regole), promemoria, invito, testi.
- `src/ui/` viste vanilla TS, helper `el()` (mai innerHTML), Ascolta (sintesi vocale locale).
- `data/parchi-roma.json` parchi OpenStreetMap (ODbL), `npm run parchi` per aggiornarli.

## Accessibilità (obbligatoria)
WCAG 2.2 AA (axe in chiaro e scuro), testo base 20px, target ≥ 56px, un'azione principale per schermata, icona + parola, mai solo colore.

## Comandi
`npm run dev` · `npm test` · `npm run build` (dist/ statico, base relativa)
