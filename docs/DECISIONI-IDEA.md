# Decisioni sull'idea

Esito della sessione di domande del 2 dicembre 2026, prima del checkpoint delle 12. Ogni voce è stata confermata dal team. Contesto in `BRAINSTORMING-1.md`, prove in `EVIDENZE-EFFETTO-TRASCINAMENTO.md`, regole in `INFO-HACKATHON.md`.

## L'idea in una frase (per il checkpoint)

"Oggi al parco gli over 65 stanno seduti a guardare. Vogliamo cambiare questa abitudine: un servizio pubblico che rende normale muoversi insieme nei parchi che i Comuni hanno già attrezzato. L'app propone un'attività leggera vicino a casa, e quando qualcuno lancia una sfida dal suo parco gli altri lo vedono e si uniscono."

Il centro del racconto è il cambiamento culturale; l'app è lo strumento.

## Posizionamento

| Tema | Decisione |
|---|---|
| Challenge | Una sola: la 1, Welfare & Comunità. La prevenzione si cita come effetto. |
| Per chi | Principalmente over 65 autonomi che vivono soli, ma aperto a tutti. |
| Chi lo gestisce | Servizio pubblico del Comune nei suoi parchi; catalogo delle attività validato da professionisti sanitari del territorio. Nessun privato, nessun ricavo. |
| Legame con "tra 30 anni" | Riga di apertura: "Nel 2056 gli over 65 saremo noi: lo progettiamo per come vorremmo invecchiare". |
| Smartphone | Si assume che tutti lo usino: chi avrà 65 anni tra 30 anni lo usa già oggi. |
| Occhiali in realtà aumentata | Fuori dal progetto e dal pitch. Video messo da parte. |

## Cosa fa il servizio

| Tema | Decisione |
|---|---|
| Profilo | Solo preferenze dichiarate dalla persona: quartiere, attività gradite, ritmo (tranquillo, medio, vivace), orari, dimensione del gruppo. Niente età esatta, malattie, farmaci o parametri. |
| Fascicolo sanitario | Collegamento facoltativo e futuro. Nel prototipo è una voce spenta, "Collega il fascicolo sanitario (in arrivo)": servirà a mostrare il ritmo consigliato dal proprio medico, con il consenso della persona. Nessun dato letto, nemmeno finto. |
| Attività | Solo predefinite, sei o sette (cammino, ginnastica dolce, tai chi, ballo, bocce, allungamento), ciascuna con scheda firmata da un professionista. Attività libere: sviluppo futuro, con approvazione. |
| Proposte | Regole semplici e spiegabili (distanza, preferenze, ritmo, chi c'è adesso), mostrando sempre il perché. Nessun modello di AI che decide. |
| Ruolo del sistema | Informa, non guida e non corregge. |
| Sfida | "Lancia la sfida": collettiva e di quartiere. Chi si unisce fa salire i minuti del parco, i parchi si confrontano tra loro. Nessuna classifica individuale. |
| Se nessuno inizia | Gli "apripista": volontari coetanei formati che aprono un'attività a orari fissi in ogni parco. |
| Chi sparisce | Se una persona abituale non si vede da un po', l'apripista del suo parco riceve un promemoria gentile. Solo con il consenso della persona. |
| Familiari e giovani | "Porta qualcuno": la sfida si condivide con un link, chi lo riceve si unisce senza profilo. Nessun account dedicato ai familiari. |
| Rimando al medico | Riga fissa su schede e profilo: per ogni dubbio medico o farmacista, in emergenza 112. |

## Prototipo e demo

| Tema | Decisione |
|---|---|
| Forma | Applicazione web per telefono, si apre da un link. |
| Dati | Parchi veri di Roma da OpenStreetMap, salvati in un file dentro il prototipo. Persone, presenze e notifiche inventate. |
| Dispositivi | Uno solo: un pulsante passa dal punto di vista di chi lancia a quello di chi riceve. Nessun server. |
| Percorso | Quattro schermate: profilo in tre domande; proposte vicino a te su mappa e lista con il perché; "Lancia la sfida"; la sfida vista da un'altra persona che tocca "Vengo", con i minuti del parco che salgono. In più una schermata simulata dell'apripista. |
| Accessibilità | Testo grande, contrasto alto, un'azione principale per schermata, pulsante "Ascolta". |
| Chi sviluppa | Una persona con l'assistente; gli altri su contenuti, dati e pitch. |

## Pitch (3 minuti)

- **Struttura:** 20 secondi di problema, 2 minuti di demo, 40 secondi tra prove, misure e futuro.
- **Chi fa cosa:** chi ha sviluppato guida la demo, un compagno racconta.
- **Tre numeri e basta:**
  - 6,6 milioni di over 65 vivranno soli nel 2050 (oggi 4,6);
  - circa 7 over 75 su 10 sono sedentari;
  - ogni km in più fatto da un amico ne fa fare 0,3 in più a chi lo vede (Nature Communications, 2017).
- **Come si misura l'impatto:** minuti di attività fatti insieme in ogni parco; persone che tornano la settimana dopo.
- **Domanda per i mentor al checkpoint:** "Un profilo fatto solo di preferenze dichiarate, con il fascicolo come collegamento futuro e facoltativo, è dentro le regole?"

## Nome e descrizione

- **Nome del progetto:** **Attivi Insieme**. Scelto dal team il 2 dicembre.
- **Motto:** "Chi viene?"
- **Nome del team:** già scelto dal team.
- **Descrizione inserita sulla piattaforma Codemotion** (testo definitivo, condiviso dal team il 2 dicembre):

> Oggi al parco chi ha più di 65 anni sta seduto a guardare. In Italia il 40% degli over 65 vive da solo e circa 7 over 75 su 10 sono sedentari. Eppure i Comuni hanno già attrezzato parchi e aree fitness: manca l'abitudine di usarli insieme.
>
> Il nostro servizio pubblico cambia questa abitudine. La persona indica solo le sue preferenze (quartiere, attività, ritmo, orari) e l'app propone attività leggere nei parchi vicino a casa: cammino, ginnastica dolce, tai chi, ballo. Le attività sono validate da professionisti e ogni proposta spiega sempre il perché.
>
> Chiunque può lanciare una sfida dal proprio parco ("Si fa tai chi, chi viene?"): gli altri la vedono e si uniscono con un tocco. I minuti fatti insieme fanno crescere il parco del quartiere, senza classifiche personali.
>
> Volontari coetanei, gli apripista, garantiscono che ci sia sempre qualcuno a cui unirsi e si accorgono di chi non si vede da un po'. Con un link si uniscono anche figli, nipoti e vicini.
>
> È una web app accessibile: testo grande, alto contrasto, un'azione per schermata.

## Cosa la descrizione promette alla giuria

Ogni frase della descrizione è una cosa che la demo deve far vedere.

| Promessa | Dove si vede nel prototipo |
|---|---|
| La persona indica solo le preferenze: quartiere, attività, ritmo, orari | Schermata del profilo |
| Proposte di attività leggere nei parchi vicino a casa | Lista e mappa delle proposte |
| Quattro attività nominate: cammino, ginnastica dolce, tai chi, ballo | Catalogo, con almeno queste quattro |
| Attività validate da professionisti | Scheda dell'attività con chi l'ha validata |
| Ogni proposta spiega il perché | Riga "te lo proponiamo perché..." su ogni proposta |
| Lanciare una sfida dal proprio parco | Schermata "Lancia la sfida" |
| Gli altri la vedono e si uniscono con un tocco | Cambio di punto di vista e pulsante "Vengo" |
| I minuti insieme fanno crescere il parco, senza classifiche personali | Contatore dei minuti del parco e confronto tra parchi |
| Apripista: sempre qualcuno a cui unirsi | Attività a orario fisso segnate come aperte da un apripista |
| Apripista: si accorgono di chi non si vede | Schermata simulata del promemoria |
| Con un link si uniscono figli, nipoti e vicini | Pulsante "Porta qualcuno" |
| Testo grande, alto contrasto, un'azione per schermata | Tutta l'interfaccia |

Il pulsante "Ascolta" e la voce spenta del fascicolo sanitario erano tra le decisioni ma non compaiono nella descrizione: sono facoltativi.
