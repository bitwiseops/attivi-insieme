# Attivi Insieme

*Chi viene?*

Progetto sviluppato durante il Long Life Hack (Beautiful Hack 2026), MAXXI, Roma, 2 dicembre 2026. Challenge 1, Welfare & Comunità.

Oggi al parco chi ha più di 65 anni sta seduto a guardare. Attivi Insieme è un servizio pubblico che rende normale muoversi insieme nei parchi che i Comuni hanno già attrezzato: propone attività leggere vicino a casa in base alle sole preferenze dichiarate, e chiunque può lanciare una sfida dal proprio parco a cui gli altri si uniscono con un tocco. Ogni parco vede quante persone arrivano, quante sono nuove e quante tornano; volontari coetanei, gli apripista, garantiscono che ci sia sempre qualcuno a cui unirsi.

> Attività leggere di comunità: non sostituiscono il medico. Per ogni dubbio chiedi al tuo medico o al farmacista. Ti senti male? Fermati. Emergenza: 112.

## Avvio

```sh
npm install
npm run dev     # http://localhost:5173
npm test        # logica + test anti-regole
npm run build   # dist/ statico, apribile da qualsiasi hosting
```

## La demo

Un solo dispositivo, nessun server. Dopo il profilo, la barra in alto cambia punto di vista: **Io** (proposte, lancia la sfida), **Un vicino** (riceve la sfida e si unisce), **Apripista** (appuntamenti fissi e persone da sentire). Le persone che arrivano sono simulate.

## Tecnologie

- Web app TypeScript con Vite, senza framework UI; mappa vettoriale 3D interattiva con MapLibre GL (tessere aperte OpenFreeMap).
- Parchi reali di Roma da OpenStreetMap (`data/parchi-roma.json`, aggiornabili con `npm run parchi`).
- Proposte e promemoria con regole deterministiche e spiegabili (`src/core/`), testate con Vitest. Nessun modello di AI decide.
- Accessibilità WCAG 2.2 AA verificata con axe in tema chiaro e scuro; pulsante "Ascolta" con la sintesi vocale del dispositivo.
- Dati della demo sintetici, salvati solo nel browser.

## Rami

- `main`: la soluzione consegnata.
- `dev`: materiali di lavoro del team (ricerca, appunti, progettazione).

## Licenza e attribuzioni

Codice: [PolyForm Noncommercial 1.0.0](LICENSE).

- Mappa: MapLibre GL JS, BSD-3-Clause; tessere OpenFreeMap / OpenMapTiles, dati © contributori OpenStreetMap.
- Dati dei parchi e tessere della mappa: © contributori OpenStreetMap, ODbL 1.0.
- Caratteri: Atkinson Hyperlegible e Bricolage Grotesque, SIL Open Font License 1.1.

Dati di contesto: Osservasalute 2025, ISS PASSI d'Argento 2023-2024, ISTAT previsioni demografiche. Evidenze: Aral e Nicolaides, Nature Communications 2017; Beauchamp et al., studio GOAL, Health Psychology 2018.
