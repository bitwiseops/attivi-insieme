# Brainstorming 1: bozza dell'idea (2 dicembre 2026, mattina)

Fonte: `docs/fonti/Bozza idea.m4a` (10 min 34 s). Versione con voce ripulita: `docs/fonti/Bozza idea - voce pulita.m4a`. Trascrizione grezza con i tempi: `docs/fonti/brainstorming-1-trascrizione-grezza.tsv`.

Trascrizione automatica (Whisper large-v3, in locale) sistemata a mano. Le voci non sono identificate per nome: l'attribuzione dei turni è una ricostruzione dal contenuto e può essere sbagliata.

## L'idea in breve

Usare i parchi e gli spazi pubblici che i Comuni hanno già attrezzato come punti di ritrovo dove le persone over 65 fanno attività fisica leggera insieme. Un sistema propone le zone e le attività, avvisa la comunità quando qualcuno ha cominciato ("Francesco è al parco a fare tai chi, perché non ti unisci?") e sul posto un istruttore virtuale guida il gruppo.

## Elementi emersi

**Il problema di partenza**
- Il limite principale è l'accesso alle risorse e ai finanziamenti; i Comuni però hanno già investito in parchi e attrezzature, che oggi sono sottoutilizzati dagli over 65.
- Nei parchi gli anziani "li vedo sempre seduti a guardare", mentre i bambini si avvicinano da soli a chi si allena. In Cina nei parchi si vedono gruppi di anziani fare attività con la musica.
- L'attività fisica viene consigliata dai medici, ma resta a discrezione della persona: "è un consiglio, non un obbligo".

**Il riferimento citato**
- Raccomandazione OMS: 150-300 minuti a settimana di attività moderata, oppure 75-150 minuti di attività intensa. Per gli anziani migliora soprattutto la qualità della vita presente.

**Come funzionerebbe**
- Il sistema propone zone della città per determinate attività (tai chi, corsa leggera, ballo), senza per forza un orario fisso.
- Eventi spontanei: una persona "rompe il ghiaccio", parte una notifica agli altri della comunità, il gruppo si forma sul momento.
- In alternativa o in aggiunta, eventi a cui iscriversi.
- Sul posto serve una guida che dia i consigli giusti e non faccia fare cose sbagliate: un istruttore virtuale.

**L'elemento "disruptive"**
- Occhiali in realtà aumentata: tutto il gruppo vede lo stesso istruttore virtuale nello stesso punto.
- Scartata, perché più complicata, l'idea di uno schermo che riprende il gruppo.

**Il dubbio sul target**
- Una voce avverte di un bias: si parla solo di "anziani", mentre la traccia guarda alla popolazione tra 30 anni. Per la società di gerontologia l'anziano è chi ha superato i 70-75 anni; a 65 anni le condizioni sono molto diverse da persona a persona.
- Risposta del gruppo: togliere la parola "anziano", ma restare sulla fascia over. Il punto di partenza è "come sei arrivato lì, a prescindere da come ci sei arrivato": serve un punto di intersezione tra chi si è sempre allenato e chi non ha mai fatto niente, cioè attività leggera o al massimo moderata.

**Collegamenti a ciò che esiste**
- Collegarsi a strutture esistenti senza reinventare niente (indicazione ricevuta da un mentor: "come diceva il ragazzo prima").
- Fascicolo sanitario elettronico: il sistema potrebbe conoscere gli acciacchi della persona per consigliare l'attività adatta.
- Nel fascicolo oggi l'attività fisica svolta non compare e non viene certificata: possibile altro punto d'attacco.

## A quale challenge risponde

- **Challenge 1, Welfare & Comunità:** copre direttamente "far muovere, mangiare bene e socializzare, facendo le cose insieme".
- **Challenge 3, Prevenzione:** copre "motivare a muoversi di più [...] a ogni età".

All'opening è stato detto che coprire più challenge non dà punti in più.

## Punti da verificare prima del checkpoint delle 12

Confronto tra l'idea e le regole e i criteri ufficiali (`INFO-HACKATHON.md`).

- **Cartella con gli acciacchi e fascicolo sanitario.** Le regole dicono "nessun dato sanitario reale" e "non stimano il rischio individuale e non interpretano sintomi o parametri clinici". Un sistema che sceglie l'attività in base alle condizioni di salute della persona rischia di violarle. Alternativa compatibile: la persona sceglie da sé il livello (per esempio "leggero" o "moderato") e per ogni dubbio il sistema rimanda al medico.
- **Istruttore virtuale che corregge.** "Non faccia fare cose sbagliate" si avvicina a una valutazione clinica. Va tenuto sul piano di informare e orientare, con il rimando al medico e al 112 per le emergenze.
- **Occhiali in realtà aumentata.** La giuria vuole un prototipo funzionante dal vivo entro le 16 e valuta l'accessibilità "anche per chi ha poca dimestichezza con il digitale", definita all'opening "più importante che mai". Gli occhiali sono difficili da dimostrare oggi e alzano la barriera d'uso. Possono restare come visione a 30 anni nel pitch, con una demo su telefono o su un canale ancora più semplice.
- **Chi non usa lo smartphone.** La notifica "Francesco è al parco" presuppone un telefono. Da decidere come raggiungere chi non lo usa (SMS, chiamata, un familiare o un vicino che fa da tramite).
- **Nessun marchio e nessun modello di business:** vale anche per eventuali dispositivi nominati nella demo.
- **Dati per il pitch già disponibili nelle slide:** circa 7 over 75 su 10 sono sedentari; 56% degli over 65 in sovrappeso o obeso; 14% degli over 65 a rischio di isolamento sociale; 93 € l'anno di spesa sociale dei Comuni per anziano.
- **Fonti aperte da cercare:** un elenco pubblico di parchi e aree attrezzate (open data comunali) per far vedere zone reali nella demo.

## Decisioni dopo il confronto sui punti sopra

Prese il 2 dicembre in tarda mattinata.

- **Dati sanitari:** la demo usa solo dati sintetici. Il collegamento al fascicolo sanitario elettronico è indicato come integrazione possibile nel sistema reale, non fa parte del prototipo.
- **Ruolo del sistema:** informa più che guidare. Promuove modelli di attività e di salute certificati da professionisti; non corregge e non prescrive.
- **Occhiali in realtà aumentata:** restano "future work". Al massimo un video generato con l'AI di un minuto, per l'effetto wow nel pitch.
- **Smartphone:** si assume che tutti lo abbiano e lo sappiano usare, perché chi avrà più di 65 anni tra 30 anni lo usa già oggi.
- **Effetto trascinamento:** le prove scientifiche sono raccolte in `EVIDENZE-EFFETTO-TRASCINAMENTO.md`.

Due attenzioni che restano aperte:

- Anche nel racconto del sistema reale conviene dire che è la persona a scegliere il proprio livello, o il suo medico a indicarlo. Un sistema che legge il fascicolo e decide l'attività adatta ricade in "non stimano il rischio individuale", e l'attinenza alle regole è il primo criterio di valutazione.
- L'ipotesi sullo smartphone regge per il 2056, ma la giuria prova la demo oggi e valuta la facilità d'uso "anche per chi ha poca dimestichezza con il digitale". Schermate con pochi elementi, testo grande e un solo gesto per unirsi bastano a coprire il criterio. Il pitch di tre minuti deve contenere anche il video, se lo fate.

## Trascrizione

**[00:00] Voce 1.** Metto il registratore qua, così possiamo parlare un attimo dell'idea. Dicevamo: per quello che riguarda l'aggregazione, pensiamo di utilizzare i parchi, comunque luoghi pubblici dove il Comune ha già fatto gli investimenti, perché il problema principale è l'accesso alle risorse e il finanziamento. Siccome i Comuni hanno già creato l'infrastruttura, questa può essere utilizzata al meglio creando un luogo di socializzazione e di aggregazione, dove le persone sanno di avere un punto di riferimento per fare attività fisica.

L'Organizzazione Mondiale della Sanità raccomanda almeno 150 minuti a settimana di attività fisica, dai 150 ai 300, di intensità moderata. Se uno vuole fare un'attività di intensità maggiore, è raccomandato fare tra i 75 e i 150 minuti. Per gli anziani è una cosa che, più che allungare la vita, incrementa la qualità della vita attuale.

Quindi vorremmo pensare a un sistema in grado di portare questi anziani ad aggregarsi per svolgere attività fisica insieme, che già fa bene dal punto di vista psicologico, e in più fa bene al fisico. Il sistema dovrebbe creare eventi e spazi nella città a cui gli anziani possano iscriversi, o a cui vengano invogliati a iscriversi, e così aggregarli. Non solo gli anziani di oggi, ma anche quelli che tra 30 anni saranno in quella fascia. Parliamo di un'età over 65, che sembra un po' il punto di rottura tra l'adulto e l'anziano, per il momento.

Non ci limitiamo agli strumenti che abbiamo oggi: sarebbe interessante pensare a degli occhiali con realtà aumentata, non virtuale. Per esempio un gruppo deve seguire un istruttore che non c'è fisicamente e che può anche dare dei consigli alle persone: con la realtà aumentata tutto il gruppo, indossando gli stessi occhiali, vede lo stesso personaggio virtuale in un punto, che li guida nell'attività. Oppure uno strumento che riprende il gruppo e lo mostra dentro uno schermo; questo però è più arzigogolato, forse meglio di no.

**[03:20] Voce 2.** Se dobbiamo inventarci qualcosa di disruptive, come dicevi tu, gli occhiali potrebbero essere una cosa. Prima il sistema che organizza e invoglia a venire; poi, una volta lì, ci deve essere una sorta di istruttore virtuale, qualcuno che segue, che dia i consigli giusti e non faccia fare cose sbagliate alle persone che seguono l'attività prescelta. Perlomeno è quello che mi sto immaginando. Se avete altri dettagli, metteteli, così ci pensiamo.

**[03:57] Voce 3.** Aggiungo il mio punto di vista da praticante di calisthenics. Nei parchi, come dicevo prima, gli anziani li vedo sempre seduti a guardare, non partecipano. Vedo invece che i bambini sono molto interessati: vengono ad arrampicarsi sulle sbarre e ovviamente occupano lo spazio di chi si allena. Però questo è anche un segnale: i parchi ci sono, nei weekend sono sempre frequentati, sarebbe carino espanderli in modo da avere spazio per tutti.

I bambini non sanno come si fa, hanno il loro modo di esplorare, però prendono esempio da chi fa cose belle: le skill del calisthenics, le verticali, gli elementi della ginnastica artistica. Quello è già un fattore sociale: il bambino si interessa, dice "wow, voglio farlo anch'io". Io sono aperto anche a insegnare; poi ci sono dei problemi, sono figli di altre persone e non posso incentivarli a fare queste cose, però almeno dà l'ispirazione.

Applicato agli anziani, bisogna trovare un modo che li invogli a fare attività fisica. Se fai un salto in Cina, nei parchi non li vedi seduti: li vedi fare attività fisica, mettono anche la musica e fanno le attività in gruppo. La sfida è trovare un modo per invogliarli un po' di più.

**[06:01] Voce 2.** Mi sto immaginando una cosa. C'è questo sistema che propone zone per determinate attività. L'anziano di turno, quello più sprint, va là, si mette le cuffiette e i suoi occhiali in realtà aumentata e comincia a fare tai chi. Arriva una notifica a tutti gli altri della comunità: "Guarda che c'è Francesco che sta lì a fare questo, perché non ti unisci?". E mi immagino gli altri che, se c'è qualcuno che lo fa, cominciano ad arrivare in gruppo, e piano piano si crea l'evento spontaneo. Non è una cosa programmata. Il sistema non ti dice per forza un orario preciso: ti dice soltanto che qui puoi fare tai chi, corsa leggera, puoi metterti a ballare. Per invogliare gli altri ci deve essere sempre qualcuno che rompe il ghiaccio.

**[07:05] Voce 4.** L'unica cosa su cui sono perplesso è che parliamo sempre degli anziani. Il bias è aver individuato, tra 30 anni, solo una classe di età e non tutte le altre. Dobbiamo pensare alla popolazione italiana. E poi, se parliamo di anziani, secondo la società di gerontologia l'anziano è chi ha superato i 70-75 anni: a 65 anni non sei anziano. Ovviamente c'è 65enne e 65enne, noi immaginiamo la scarsa mobilità [passaggio poco chiaro], ma alcuni se la passano bene. Secondo me stiamo entrando un po' in un bias a parlare di anziani. Non so come la pensate.

**[07:58] Voce 2.** Va bene, possiamo eliminare la parola "anziano", che magari rovina un po' la cosa. Però siamo comunque proiettati verso la fascia di età over. Non parliamo della prevenzione che può fare il giovane oggi per il domani: parliamo di come sei arrivato lì, a prescindere da come ci sei arrivato. Si parte da là e ci si chiede cosa si può fare per migliorare la situazione, che tu sia uno che fa calisthenics da una vita, e quindi ci arrivi bene, o uno che non ha mai fatto niente. Qual è per entrambi un punto di intersezione? Sicuramente attività fisica leggera, al massimo moderata. E poi bisogna mettere nel sistema qualcosa che ti consiglia: magari una cartella della persona, che sa quali sono i suoi acciacchi.

**[08:54] Voce 4.** Il fascicolo sanitario elettronico.

**[08:56] Voce 2.** Si può collegare al fascicolo, ecco. Come diceva il ragazzo prima: non si reinventa niente, ci si collega a qualche struttura che già esiste.

**[09:06] Voce 4.** L'attività fisica, nella pratica clinica, viene consigliata, però è sempre a discrezione della persona farla. C'è anche quello che dice "ma io sono pigro": non c'è un obbligo, è un consiglio. E sulla prevenzione, quello che dicono tutti i medici: non ha una data in cui inizia e una in cui termina; inizia, si può dire, nel momento in cui uno nasce.

[09:35 – 10:05: passaggio non comprensibile nella registrazione.]

**[10:05] Voce 4.** Tutti conoscono i benefici dell'attività fisica, però nei dati del fascicolo sanitario non c'è proprio questo aspetto: metterlo in evidenza, certificarlo. Può essere un altro punto su cui attaccare il problema, se volete.

**[10:27] Voce 1.** Ok, allora a questo punto prendiamo la prima bozza dell'idea e vediamo che cosa... [la registrazione si interrompe].
