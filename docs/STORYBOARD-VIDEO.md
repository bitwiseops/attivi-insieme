# Storyboard del video (30 secondi): giro dell'app

Video per il pitch di Attivi Insieme. Mostra un giro dell'app, in modo realistico. Versione del 2 dicembre 2026, che sostituisce la precedente con gli occhiali in realtà aumentata, abbandonata dal team.

## Scelta di fondo: lo schermo è vero, non generato

Un giro dell'app credibile si ottiene registrando lo schermo del prototipo reale. I generatori di video non sanno disegnare un'interfaccia: le scritte escono storpiate, i pulsanti cambiano forma da un fotogramma all'altro, e il risultato è proprio l'effetto ridicolo da evitare.

Quindi:

- **Le schermate** sono una registrazione del prototipo, fatta sul telefono o nel browser in formato telefono.
- **L'AI serve, al massimo, per due brevi riprese di contorno** con persone vere in un parco, senza schermi leggibili. Sono facoltative: il video regge anche senza.

Conseguenza pratica: il video si può fare solo dopo che il prototipo esiste, e mostra esattamente ciò che la giuria vedrà nella demo.

## Scene e tempi

| # | Tempo | Cosa si vede | Testo in sovrimpressione | Fonte |
|---|---|---|---|---|
| 1 | 0-3 s | Persone sopra i 65 anni sedute sulle panchine di un parco romano. Una donna guarda il telefono. | "Oggi al parco si sta seduti a guardare." | Ripresa di contorno (AI o foto vera) |
| 2 | 3-8 s | Schermata del profilo: tre scelte rapide, quartiere, attività, ritmo. Un dito tocca "Cammino" e "Tranquillo". | "Dici solo cosa ti piace." | Registrazione dello schermo |
| 3 | 8-14 s | Schermata "Vicino a te": mappa con i parchi e due proposte, ognuna con la riga del perché. | "Ti propone un'attività vicino a casa, e ti spiega perché." | Registrazione dello schermo |
| 4 | 14-19 s | Schermata "Lancia la sfida": parco, attività, minuti, pulsante "Chi viene?". Tocco sul pulsante. | "Lanci una sfida dal tuo parco." | Registrazione dello schermo |
| 5 | 19-25 s | Un'altra persona riceve "Franco fa tai chi a Villa Ada. Chi viene?" e tocca "Vengo". I partecipanti aumentano, i minuti del parco salgono. | "Gli altri la vedono e si uniscono con un tocco." | Registrazione dello schermo |
| 6 | 25-30 s | Un piccolo gruppo cammina insieme in un parco. Poi il cartello finale. | "Attivi Insieme. Chi viene?" | Ripresa di contorno, poi cartello |

Le sei frasi in sovrimpressione, lette di seguito, sono la descrizione del progetto in trenta secondi.

## Indicazioni per farlo sembrare vero

- **Ritmo calmo:** un solo gesto per scena, senza scorrimenti veloci. Chi guarda deve poter leggere ogni schermata.
- **Niente effetti:** nessuna cornice tridimensionale del telefono che ruota, nessuno zoom brusco. Stacchi netti o dissolvenze brevi.
- **Schermo intero o telefono fermo:** la registrazione al centro su fondo neutro, oppure a tutto schermo.
- **Dati plausibili:** nomi comuni, parchi reali di Roma, distanze e minuti verosimili.
- **Audio:** musica strumentale leggera, a volume basso, senza voce. Nel pitch parlate voi sopra il video.
- **Niente marchi:** né nella barra del telefono, né nelle riprese.

## Riprese di contorno (facoltative)

Servono solo per le scene 1 e 6, tre secondi ciascuna. Tre modi, dal più sicuro:

1. **Nessuna ripresa:** la scena 1 diventa un cartello con la frase su fondo pieno, la scena 6 il solo cartello finale. Il video diventa un puro giro dell'app.
2. **Una foto vera** scattata da voi, senza volti riconoscibili, con un lento movimento in montaggio.
3. **Un clip generato** su Dreamina, in stile documentaristico: persone comuni, luce naturale, nessuno schermo leggibile, nessun effetto luminoso.

Prompt per l'opzione 3, due riprese da 4 secondi in un'unica generazione da 8:

```
Realistic documentary footage, natural light, handheld camera, a city park in
Rome with umbrella pines on an ordinary morning. No on-screen text, no logos,
no brand names, no dialogue, no visual effects, ambient park sound only.
Shot 1 (0-4s): ordinary people in their late sixties and seventies sit on park
benches; a woman with grey hair glances at the phone in her hand, smiles
slightly and stands up. The phone screen is never visible.
Shot 2 (4-8s): a small group of five older adults walks together at a relaxed
pace along a park path, chatting and smiling, everyday clothes, one of them
holds a phone at their side. Medium shot from the front, no close-ups of faces
or hands.
```

Costo su Dreamina con Seedance 2.0 Mini a 720p: 88 crediti per 8 secondi. L'utilizzo gratuito è già stato speso per la prova con gli occhiali.

## Come si produce

1. Prototipo funzionante con dati di demo fissi, così ogni registrazione è identica.
2. Registrazione dello schermo delle quattro schermate, in formato telefono, seguendo i tempi della tabella.
3. Montaggio: taglio ai tempi indicati, testi in sovrimpressione, cartello finale, musica.
4. Esportazione in 16:9 a 1080p, con il telefono al centro.

I passi 2, 3 e 4 si possono automatizzare: registrazione guidata dello schermo e montaggio con ffmpeg, senza programmi di editing.

## Nel pitch

Trenta secondi sono un sesto del tempo, e la giuria vuole vedere l'applicazione che funziona. Due usi possibili:

- **Come apertura:** il video presenta problema e soluzione, poi la demo dal vivo approfondisce una sola cosa, la sfida.
- **Come riserva:** se la demo dal vivo si inceppa, il video mostra comunque l'app funzionante.

Non conviene mostrare dal vivo le stesse identiche schermate subito dopo il video: sarebbe una ripetizione.
