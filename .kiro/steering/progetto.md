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
