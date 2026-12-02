# Storyboard del video (30 secondi): giro dell'app

Video per il pitch di Attivi Insieme. Versione del 2 dicembre 2026, ore 13: riprese generate con l'AI in cui lo smartphone ha lo schermo di un colore uniforme, da sostituire in post-produzione con le schermate dell'app quando saranno pronte.

## Come funziona

- **Le riprese** (persone, parco, mani, telefono) sono generate su Dreamina.
- **Lo schermo del telefono** è magenta pieno, senza contenuto. In post-produzione il magenta viene sostituito con le immagini dell'app.
- **Le schermate** si inseriscono dopo: bastano immagini fisse in formato verticale, anche semplici screenshot.

### Perché magenta e non verde

Il video è girato in un parco: prato e alberi sono verdi, il cielo è blu. Con uno schermo verde o blu la sostituzione mangerebbe anche lo sfondo. Il magenta (#FF00FF) non compare in natura né sulla pelle, quindi si isola senza errori.

### Regole di ripresa per rendere facile la sostituzione

- Telefono fermo e camera ferma nelle inquadrature con lo schermo: la schermata si incolla una volta sola, senza inseguire il movimento.
- Schermo intero in vista, in verticale, quasi di fronte alla camera.
- Nessun dito sopra lo schermo: il pollice resta sul bordo. I tocchi si simulano in post con un cerchio che compare sulla schermata.
- Nessun riflesso e nessuna scritta sullo schermo.

## Scene e tempi

Tre clip da 10 secondi, ognuna con due inquadrature.

| Clip | # | Tempo | Cosa si vede | Schermo | Da inserire in post | Testo in sovrimpressione |
|---|---|---|---|---|---|---|
| A | 1 | 0-4 s | Persone sopra i 65 anni sedute sulle panchine di un parco romano. Una donna con i capelli grigi e una sciarpa rossa tira fuori il telefono. | Non visibile | Niente | "Oggi al parco si sta seduti a guardare." |
| A | 2 | 4-10 s | Da sopra la spalla della donna: il telefono in verticale, fermo, riempie metà inquadratura. | Magenta | Profilo (3 s), poi "Vicino a te" con le proposte (3 s) | "Dici cosa ti piace. Ti propone un'attività vicino a casa." |
| B | 3 | 10-14 s | La donna sorride, si alza e va verso il prato, dove inizia movimenti lenti di tai chi. | Non visibile | Niente | "Lanci una sfida dal tuo parco." |
| B | 4 | 14-20 s | Un uomo sui 70 anni seduto su un'altra panchina guarda il telefono, fermo, in verticale. | Magenta | Notifica "Chi viene?" (3 s), poi la sfida con "Vengo" premuto (3 s) | "Gli altri la vedono e si uniscono con un tocco." |
| C | 5 | 20-26 s | Un gruppo di sette persone fa tai chi insieme sul prato, tra loro la donna e l'uomo; un nipote si unisce. Sorrisi. | Non visibile | Niente | "Insieme, anche con figli e nipoti." |
| C | 6 | 26-30 s | Una mano tiene il telefono fermo in primo piano; dietro, sfocato, il gruppo in movimento. | Magenta | Il parco del quartiere con i minuti che salgono | "Attivi Insieme. Chi viene?" |

Schermate da preparare per la post-produzione, cinque in tutto: profilo, proposte vicino a te, notifica della sfida, sfida con "Vengo", parco con i minuti.

## Prompt per Dreamina

Impostazioni per tutte e tre: Seedance 2.0 Mini, riferimento universale, 16:9, 720p, 10 secondi. Costo indicato dallo strumento: 50 crediti a clip, 150 in tutto.

Clip A:

```
Realistic documentary footage, natural light, a city park in Rome with umbrella
pines on an ordinary morning. No logos, no brand names, no dialogue, no visual
effects, no text anywhere. Ambient park sound only.
Shot 1 (0-4s): wide shot, ordinary people in their late sixties and seventies
sit on park benches; a woman of about 70 with short grey hair and a red scarf
takes a smartphone out of her coat pocket.
Shot 2 (4-10s): locked-off over-the-shoulder close-up, camera completely still.
She holds the smartphone upright and perfectly still, the screen faces the
camera and fills half of the frame. The entire screen is a flat, uniform, solid
magenta colour (#FF00FF), like a chroma key screen: no content, no icons, no
text, no reflections, no glare. Her thumb rests on the edge of the phone and
never covers the screen.
```

Clip B:

```
Realistic documentary footage, natural light, a city park in Rome with umbrella
pines on an ordinary morning. No logos, no brand names, no dialogue, no visual
effects, no text anywhere. Ambient park sound only.
Shot 1 (0-4s): a woman of about 70 with short grey hair and a red scarf smiles,
stands up from a park bench, walks onto the lawn and begins slow tai chi
movements. Medium shot.
Shot 2 (4-10s): locked-off close-up, camera completely still. A man of about 70
with white hair and a blue jacket sits on another bench and holds a smartphone
upright and perfectly still, the screen faces the camera and fills half of the
frame. The entire screen is a flat, uniform, solid magenta colour (#FF00FF),
like a chroma key screen: no content, no icons, no text, no reflections, no
glare. His fingers hold the edges of the phone and never cover the screen. He
looks at it and smiles.
```

Clip C:

```
Realistic documentary footage, natural light, a city park in Rome with umbrella
pines on an ordinary morning. No logos, no brand names, no dialogue, no visual
effects, no text anywhere. Ambient park sound, light laughter.
Shot 1 (0-6s): medium-wide shot, a group of seven ordinary older adults does
slow tai chi together on the lawn, among them a woman with short grey hair and
a red scarf and a man with white hair and a blue jacket; a boy of about ten
runs in and joins them, everyone smiles. Everyday clothes, no close-ups of
faces or hands.
Shot 2 (6-10s): locked-off shot, camera completely still. In the foreground a
hand holds a smartphone upright and perfectly still, the screen faces the
camera. The entire screen is a flat, uniform, solid magenta colour (#FF00FF),
like a chroma key screen: no content, no icons, no text, no reflections, no
glare. Fingers hold the edges and never cover the screen. In the background,
out of focus, the group keeps moving.
```

## Post-produzione

1. Per ogni inquadratura con lo schermo magenta si rilevano i quattro angoli dello schermo.
2. La schermata dell'app viene deformata in prospettiva sui quattro angoli e incollata sopra il magenta.
3. Si aggiungono i tocchi simulati, i testi in sovrimpressione, il cartello finale e la musica.
4. Si uniscono le tre clip ed esporta in 16:9.

Tutto si fa con ffmpeg, senza programmi di montaggio.

## Rischi

- **Lo schermo non esce uniforme:** il generatore può aggiungere riflessi, sfumature o icone. Se succede, si rigenera solo quella clip (50 crediti).
- **Il telefono si muove:** la sostituzione resta possibile ma va inseguito il movimento, con un risultato meno pulito.
- **Le persone cambiano aspetto tra una clip e l'altra:** sciarpa rossa e giacca blu servono a renderle riconoscibili comunque.

## Nel pitch

Trenta secondi sono un sesto del tempo, e la giuria vuole vedere l'applicazione che funziona. Il video apre il pitch, poi la demo dal vivo approfondisce una cosa sola, la sfida. Le schermate inserite nel video devono essere quelle vere del prototipo.
