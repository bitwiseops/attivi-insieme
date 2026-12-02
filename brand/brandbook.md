# Attivi Insieme: brand identity

## Essenza
**"Chi viene?"** Attivi Insieme è un invito, non un'app.
Il marchio deve sembrare un cartello di quartiere ben disegnato: pubblico,
caldo, solido, leggibile da lontano e da vicino. Minimalista perché chi lo
guarda può avere 80 anni e la vista stanca, moderno perché chi lo usa ne ha 20.

Valori → scelte visive:
| Valore | Si traduce in |
|---|---|
| Insieme | forme che si toccano, il "+1" collettivo, mai la persona isolata |
| Solidità | geometria piena, angoli poco arrotondati (8px), tratti spessi |
| Calore romano | colori di pietra, terracotta e pini, non il blu "sanitario" |
| Rispetto | niente icone mediche, niente cuori, niente pollici: si parla di forza, non di malattia |

## Stile: "Manifesto di quartiere"
Il linguaggio dei manifesti affissi in piazza, in chiave neo-brutalista:
- **Bordi d'inchiostro spessi (3px)** su card, pulsanti, chip e mappa.
- **Ombre piene sfalsate** (5px, nessuna sfocatura): gli oggetti sembrano
  cartoncini appoggiati. Toccandoli "si abbassano" (translate 3px).
- **Adesivi gialli inclinati** per ciò che succede adesso ("viene?", "Adesso").
- **Evidenziatore giallo** sulla parola chiave del titolo (il quartiere).
- **Striscia a sei colori**, uno per attività: la firma del marchio.
- Sfondo travertino con griglia di puntini leggerissima.

Perché questo e non pixel art o cyberpunk: entrambi si riconoscono subito,
ma i caratteri pixel sono poco leggibili e il neon su scuro ha contrasti
fragili; il pubblico è anche chi ha 80 anni. Il manifesto è altrettanto
riconoscibile e rafforza l'accessibilità: contorni netti, forme grandi,
nessun significato affidato a sfumature.

## Logo
Un **fumetto** terracotta, cioè l'invito "Chi viene?", con dentro tre persone
che si uniscono. Contorno d'inchiostro e ombra piena come tutta l'interfaccia.
- `public/logo.svg` (orizzontale), `public/simbolo.svg` (quadrato, favicon).
- Su fondo scuro il logo sta su una targhetta travertino.

## Teoria dei colori
**Schema: triade calda-fredda ancorata a neutri di pietra** (split
complementare). Terracotta (rosso-arancio, ~12°) e verde pino (~155°) sono
quasi complementari: si danno forza a vicenda senza vibrare, perché entrambe
sono desaturate e scure. Il giallo sole (~40°), analogo alla terracotta, porta
energia ed è riservato al **contatore** (la gioia del gruppo).

Psicologia dei colori, contestualizzata:
- **Terracotta = azione, calore, Roma.** È il colore dei muri di Trastevere:
  familiare agli anziani, "street" per i ragazzi. Solo per l'azione principale.
- **Pino = natura, parco, calma, "è andata bene".** Stato positivo e conferme.
- **Sole = energia collettiva.** I minuti del parco. Mai per errori.
- **Travertino = sfondo.** Un bianco caldo riduce l'abbagliamento rispetto al
  bianco puro (utile con cataratta e all'aperto) e non sa di ospedale.
- **Inchiostro = testo.** Nero-verde, non nero puro: contrasto altissimo ma
  meno duro.

Regola 60-30-10: 60% travertino, 30% inchiostro/pietra (testo, contorni),
10% terracotta (una sola azione principale per schermata). Il sole compare
solo nel contatore.

Colori delle attività (testo bianco ≥ 6:1): cammino `#1F5A43`, ginnastica
`#B03A1E`, tai chi `#0F5E63`, ballo `#6B2D6B`, bocce `#7A5300`,
allungamento `#1F4E8C`.

### Tavolozza e contrasti (WCAG 2.x, calcolati)
| Token | Hex | Uso | Contrasto |
|---|---|---|---|
| `--travertino` | `#F6F1E7` | sfondo | — |
| `--inchiostro` | `#1D2522` | testo principale | 13.9:1 su travertino (AAA) |
| `--pietra` | `#5A625E` | testo secondario | 5.6:1 su travertino (AA) |
| `--terracotta` | `#B03A1E` | pulsante principale, link | testo bianco 6.1:1 (AA) |
| `--terracotta-scura` | `#8E2C14` | pressione/hover | testo bianco 8.3:1 (AAA) |
| `--pino` | `#1F5A43` | conferme, stato attivo | testo bianco 8.1:1 (AAA) |
| `--pino-chiaro` | `#DCEBE2` | sfondo avvisi positivi | inchiostro 12.7:1 |
| `--sole` | `#F2B33D` | contatore collettivo | inchiostro 8.4:1 (AAA) |
| `--sole-chiaro` | `#FCEBC4` | sfondo "compagno da chiamare" | inchiostro 13.3:1 |
| `--notte` | `#121816` | sfondo tema scuro | travertino 16:1 |

Il colore non è mai l'unico segnale: ogni stato ha **icona + parola**.
Verificato per daltonismo: terracotta e pino si distinguono anche in
deuteranopia perché differiscono molto in luminosità oltre che in tinta.

## Tipografia
- **Bricolage Grotesque** (OFL), peso 800, per titoli e numeri: grottesco
  con carattere, da manifesto.
- **Atkinson Hyperlegible** (OFL) per tutto il testo: progettata per
  persone con ipovisione, lettere ambigue (I l 1, O 0) differenziate.
- Base 20px, interlinea 1.5, righe max 60 caratteri.
- Scala 1.25: 20 · 25 · 31 · 39 · 49. Contatore: `clamp(72px, 20vw, 160px)`,
  cifre tabulari.
- Mai maiuscolo su frasi, mai corsivo per informazioni.

## Interfaccia
- **Una schermata, una azione.** Il pulsante principale è terracotta, largo
  quanto lo schermo, alto 64px, in basso (raggiungibile col pollice).
- Target tocco ≥ 56px, spaziatura ≥ 8px tra target.
- Contorno di focus 4px pino + 2px travertino (visibile su ogni sfondo).
- Icone: tratto 2.5px, angoli arrotondati, sempre accompagnate da parola.
- Movimento: solo il contatore "respira" a ogni +1; con
  `prefers-reduced-motion` nessuna animazione.
- Tema scuro automatico (`prefers-color-scheme`) per uso serale al parco.

## Voce
Tono da vicino di casa: diretto, caldo, al "tu", frasi corte.
| Sì | No |
|---|---|
| "Villa Armonia sale a 1.230 minuti." | "Hai bruciato 87 kcal!" |
| "Si può fare da seduti." | "Livello principiante." |
| "Lina non si vede da 9 giorni." | "Rischio isolamento rilevato." |
| "Ti senti male? Fermati." | "Attenzione: parametri anomali." |

Parole vietate: punteggio, classifica, livello, prestazione, paziente,
rischio, fragile, anziano (si dice "persona", "partecipante").
