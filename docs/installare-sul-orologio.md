# Installare «Ciao mondo» sul Watch S5 da Android

Il 02/01/2027 il titolare ha installato il rpk debug 1.2.0 sul suo Watch S5 (firmware 3.220.063) con Notify for Xiaomi, file da Download: «installata e funziona» (Via A). Gli altri passi e la Via B non sono stati provati da noi. La pagina viene da fonti di terzi lette il 27/12/2026:
[guida moto-nav-hud](https://github.com/ThanhNg224/moto-nav-hud/blob/HEAD/docs/guides/S1-cai-rpk-len-s5.md) (S5 46 mm, firmware 3.222.007, Mi Fitness 3.60.0i, telefono OPPO) e [documentazione AstroBox](https://abox.run/docs/usage/connection).

File da installare: `ciao-mondo/dist/dev.esempio.ciaomondo.debug.1.2.0.rpk` (si rigenera con `npm run build`).

## Stato per il firmware 3.220.063 (verificato il 28/12/2026)
- **Aggiornamento 02/01/2027: l'installazione con Notify funziona su questo firmware** (prova del titolare). Il resto di questa sezione è lo stato precedente.
- Un estratto di ricerca web attribuisce alla [FAQ Xiaomi del S5](https://www.mi.com/global/support/faq/details/KA-703529/) che l'orologio non supporta app di terze parti. La pagina ha risposto 403: **non l'abbiamo letta**. Di certo non c'è uno store o una via ufficiale: si passa da app di terzi, e l'orologio potrebbe rifiutare il pacchetto.
- Nessuna fonte indica una «modalità sviluppatore» da attivare sull'orologio.
- Versione minima di piattaforma: il manifest ora chiede `minPlatformVersion: 1000`, come le due app di terzi per S5 che lo dichiarano (CatWar2, xstrade). La versione di piattaforma del tuo orologio si leggerà nella pagina Sonda.
- Serve un telefono **Android**.

## Prima di cominciare (a mano)
- **AuthKey e account:** le app di terzi ottengono il controllo completo dell'orologio e chiedono il login Xiaomi. Decidi tu se ti sta bene. Non incollare mai password o AuthKey in chat, file o repo.
- **Non premere «Annulla associazione»** in Mi Fitness: invalida la chiave e può cancellare dati dell'orologio.
- Sull'orologio: Impostazioni → Informazioni, annota modello e firmware. In Mi Fitness annota la versione. Batteria sopra il 30%.

## Via A: Notify for Xiaomi (quella riferita funzionante su S5)
**Attenzione:** nella prova su S5 la chiave era stata presa da un'**esportazione dei log di Mi Fitness**, non dal login dentro Notify (il login è riportato da un altro progetto, su Redmi Watch 4). La guida non descrive i passi dell'esportazione, quindi non li riporto. Se il login in Notify non funziona serve quella strada, e va fatta **con Mi Fitness ancora funzionante**: non disinstallarla prima di essere connesso.

1. Copia il file `.rpk` nella cartella **Download** del telefono (cavo USB, Drive o allegato).
2. Installa **Notify for Xiaomi** (`com.mc.xiaomi1`) dal Play Store. Potrebbe servire la versione Pro (circa 3 $, non chiarito): l'acquisto è una tua scelta.
3. Android → Impostazioni → App → **Mi Fitness** → **Arresto forzato**, poi Autorizzazioni → **Dispositivi nelle vicinanze** → Non consentire.
4. Apri Notify, segui la procedura guidata, scegli il Watch S5 e accedi **dentro l'app** con l'account Xiaomi a cui l'orologio è **attualmente associato**. Conferma l'abbinamento sull'orologio se richiesto.
5. Attendi lo stato «connesso».
6. Notify → **Device** → **Third party app** → scegli il file `.rpk` da Download, con l'orologio vicino.
7. Sull'orologio apri l'elenco app (tasto superiore) → **Ciao mondo** → tocca il pulsante: deve comparire «Funziona!». Poi apri **Sonda**, scorri e fotografa tutte le righe (vedi [sonda](sonda.md)). Torna indietro, apri **Audio**, tocca «Registra 5 s», parla, poi «Riascolta». La registrazione viene cancellata uscendo dalla pagina.

Se Notify non si connette, la fonte riporta che può servire **disinstallare** Mi Fitness (senza annullare l'associazione).

### Ripristinare Mi Fitness
1. Disconnetti/arresta Notify e togligli il permesso «Dispositivi nelle vicinanze». Non rimuovere il dispositivo dall'account.
2. Ridai il permesso a Mi Fitness, aprila e attendi la riconnessione. Controlla che i dati salute si sincronizzino. Che la riconnessione avvenga senza riabbinare è una deduzione della fonte, non un fatto provato.

## Via B: AstroBox (riserva, interfaccia in cinese)
La documentazione AstroBox dice «Watch S3 e successivi»; il [progetto xstrade](https://github.com/xstrade/xiaomi-watch) la indica proprio per installare la sua app sul S5 e dichiara di averne verificato la home su un S5 reale.

Attenzione: richiede «Connetti nuovo telefono» sull'orologio, quindi potresti dover riabbinare Mi Fitness dopo.
1. Copia il `.rpk` in Download. Arresta Mi Fitness come al passo A3 (deduzione, AstroBox non lo chiede).
2. Scarica l'APK da https://abox.run (Android 10+) e concedi posizione precisa, Bluetooth e dispositivi nelle vicinanze.
3. Scheda dispositivo → cambia dispositivo → **导入** (importa) → accedi all'account Xiaomi → **登录**.
4. Orologio: Impostazioni → Il mio dispositivo → **Connetti nuovo telefono** → conferma. In AstroBox scegli il S5, conferma sull'orologio e accetta l'abbinamento Android.
5. Coda (队列) → **＋** → scegli il `.rpk`; se resta in coda premi **开始** (avvia).

## Se fallisce
- Nessuna voce «Third party app»: aggiorna Notify; forse serve Pro.
- Errore di installazione: copia il testo esatto, con versioni di firmware e app.
- Il pacchetto debug viene rifiutato: la prova con Notify usava un `.rpk` **release**. Genera la tua chiave (vedi [setup](setup.md)) e riprova con `npm run release`. Un `.rpk` debug su S5 è documentato solo via Mi Fitness (progetto CatWar2).
- Aggiornamento che non si vede: aumenta `versionCode` in `src/manifest.json` e ricompila.

La via con Mi Fitness + `adb` non funziona con Mi Fitness 3.60.0i secondo la stessa guida.
