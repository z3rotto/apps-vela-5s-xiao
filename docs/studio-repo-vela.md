# Studio di 7 repo Vela

Data: 2 gennaio 2027. Solo lettura dei cloni: niente eseguito, niente installato, **nulla di quanto segue è stato provato da noi**. «Dichiarato» = lo dice l'autore; «dedotto» = conclusione mia. I riferimenti `file:riga` sono relativi al repo, salvo dove è indicata una cartella base.

## Per il nostro caso: solo Notify
Il titolare usa solo Notify for Xiaomi: `fetch` e `interconnect` **via Mi Fitness non sono disponibili**. Da quanto trovato (niente provato sul S5):
- `fetch`: i README di [WatchNav](https://github.com/Nurdiansyah-Pratama/Navigation-For-Smartwatch) e [NothingAI](https://github.com/Nurdiansyah-Pratama/NothingAI) (Watch S4, senza licenza) dicono che Notify fa da ponte internet.
- `interconnect`: la [pagina sviluppatori di Notify](https://mibandnotify.com/xiaomi-mi-band/notify-xms-app-instructions.php) offre `xms-wearable-lib_1.4_release.aar` (libreria propria, non quella Xiaomi), un `.rpk` e un sorgente di esempio. Non cita S5, firma, versione a pagamento né `fetch`. Niente scaricato.

## API sul Watch S5 (firmware 3.220.063, solo Notify for Xiaomi)
Esiti del titolare del 02/01/2027. «Confermata» = provata sul suo orologio.

| API | Stato |
|---|---|
| Vibrazione (`vibrator`) | Confermata |
| Schermo acceso (`brightness.setKeepScreenOn`) | Confermata |
| `storage` | Confermata |
| `file` | Confermata |
| QR (componente `qrcode`) | Confermata |
| Bussola (`sensor`) | Confermata |
| Pressione (`sensor`) | Confermata |
| Registrazione e riascolto (`record`, `audio`) | Confermata (pagina Audio) |
| Telefono (`interconnect`) | Riferito ok senza il testo (non riportato nell'ultima prova): al massimo l'API risponde; **scambio di messaggi non provato** |
| Rete (`fetch`) | **Da capire:** errore 35 «ssl connect error» su https://example.com (quindi una via di rete sembra esserci) |
| GPS (`geolocation`) | **No:** errore 204 «get location time out» |
| Bluetooth (`bluetooth.ble`) | Confermata la **scansione** (10 s, 2 dispositivi); collegamento non provato |

## Background
**Background confermato sul S5** (3.220.063, Intervalli 1.1.0, esito del titolare del 02/01/2027): con `system.audio` dichiarato in `config.background.features` nel manifest e un audio muto in ciclo (`audio.loop`), con il motore in `app.ux`, l'app continua a funzionare in background. Vale da riusare nelle prossime app. Non riportati: durata massima, consumo di batteria, effetto sulla musica. Codice: `timer-intervalli/src/app.ux`.

## Notifiche
**Notifiche:** `@system.notification` **non è documentata** su Vela, nessuno dei 7 repo studiati la usa ed è **assente nell'emulatore** (`can not find feature`). Questo non dimostra che manchi sul S5: l'emulatore non ha nemmeno `brightness` e `bluetooth.ble`, che sull'orologio funzionano. **Sul S5 (fw 3.220.063) è da provare:** Intervalli 1.2.0 la dichiara, se c'è chiama `notification.show`, e nella schermata «Fine» scrive «Notifiche: assenti / chiamata inviata / errore». Ripieghi a ogni cambio di fase: `audio.meta` con la fase come titolo (forse visibile nel controllo musica), `setKeepScreenOn(true)` per 8 s (tentativo: potrebbe solo impedire lo spegnimento, non riaccendere) e, solo se la pagina non è davanti, `prompt.showToast`. La scritta a comparsa con l'app aperta **blocca i tocchi** sui pulsanti che copre (visto in emulatore), per questo lì non si usa. In background nulla di questo è verificato.

**Avviso che accende lo schermo, app in background: quale caso vale sul S5?** **Non ancora noto**, lo dice la prova sul polso di Intervalli 1.2.1. I tre casi: (1) **notifica di sistema**: `@system.notification` non documentata e assente in emulatore; (2) **schermo che si accende con la pagina davanti**: si tenta `setKeepScreenOn(true)` e, se la pagina risulta nascosta, `router.replace` (nessuna API documentata porta un'app davanti: la doc di `app` e `router` non ne ha); (3) **niente fuori dall'app**: resta la vibrazione. La schermata «Fine» scrive «Notif. no / inviata / errore · fuori N · avanti M»: N = cambi di fase con la pagina nascosta, M = richiami dopo i quali la pagina si è rimostrata (che la si veda davvero lo dice solo chi guarda).


## In breve

1. **BLE sul S5:** solo `moto-nav-hud` lo fa funzionare (dichiarato, S5 46 mm, firmware **3.222.007**, non il nostro 3.220.063): scansione con `filters: [{}]` e UUID confrontato nel codice.
2. **interconnect:** `send({ data })` vuole un **oggetto**, non una stringa (dichiarato su S4: errore 202). Servono app Android con stesso package e stessa firma; sul S5 non l'ha provato nessuno di questi repo.
3. **fetch:** due repo lo usano (HyperSurf, starter S4); la callback di errore dà `(messaggio, codice)`. Sulla rete le fonti non coincidono: lo starter S4 dice Wi-Fi **o** telefono con Mi Fitness (`README.md:101`), moto-nav-hud dice nessun internet diretto e segna come non verificato il passaggio da Mi Fitness (`docs/research/01-watch-platform-vela.md:140`). Sul S5 è da provare.
4. **Nessuno dei 7** chiama `sensor`, `geolocation` o `file`, né usa l'API o il componente `qrcode`: per queste non c'è codice da cui partire.
5. **miband-dev non ci semplifica** build né installazione: non adottarlo (non installato).

| Repo (commit) | Licenza | Dispositivo dichiarato | Riuso |
|---|---|---|---|
| [ThanhNg224/moto-nav-hud](https://github.com/ThanhNg224/moto-nav-hud) (`27e5d28`) | MIT, © 2026 Nguyen Phuc Thanh | Watch S5 46 mm, fw 3.222.007 | Codice, citando |
| [BallTH24/HA-Watch-Vela](https://github.com/BallTH24/HA-Watch-Vela) (`2dcda55`) | **nessuna** | Watch S4 | Solo lettura |
| [AetherZeng1145/HyperSurf](https://github.com/AetherZeng1145/HyperSurf) (`9062c42`) | MIT, © 2025 Aether | Watch serie S | Codice, citando |
| [sohamashodiya/miband-dev](https://github.com/sohamashodiya/miband-dev) (`4dfb09e`) | MIT, © 2026 Soham Ashodiya | Band 10/10 Pro/11 | Codice, citando |
| [ReidPu/Xiaomi-Watch-Pomodoro](https://github.com/ReidPu/Xiaomi-Watch-Pomodoro) (`9d5793d`) | MIT, © 2026 Reid Pu | Watch tondo 466×466 | Codice, citando |
| [anhpd912/vela-watch-s4-starter](https://github.com/anhpd912/vela-watch-s4-starter) (`14a26ca`) | **nessuna** | Watch S4 | Solo lettura |
| [lilinot/t3-band-approver](https://github.com/lilinot/t3-band-approver) (`c1dd63f`) | MIT, © 2026 lilinot | Band 10 Pro (non provato su hardware, `README.md:140`) | Codice, citando |

## 1. moto-nav-hud

HUD di navigazione: app Android → BLE → orologio. `common/`, `pages/` e `manifest.json` stanno in `watch-app/src/`; `docs/` e `watch-app/README.md` partono dalla radice.

**API**
- `bluetooth.ble` (`common/transport-ble.js`, orologio come *central*): `createScanner` :445, `subscribeBLEDeviceFind` :471 (prima di avviare), `startBLEScan` :568, `stopBLEScan` :277, `createGattClientDevice` :587, `onBLEConnectionStateChange` :597, `connect` :617, `setBLEMtuSize` :788, `getServices` :665, `setNotifyCharacteristicChanged` :694, `onBLECharacteristicChange` :763, `writeCharacteristicValue` :342.
- `vibrator` (`common/haptics.js`): `start({duration, interval, count})` :73-87, `stop(id)` :29, ripiego su `vibrate({mode})` :85. Un secondo `start` mentre uno è attivo dà 205 (:17).
- `brightness` (`pages/index/index.ux`): `getMode` :613, `getValue` :624, `setMode`/`setValue` :668-677 con ripristino all'uscita, `setKeepScreenOn` :686-689 con `fail(data, code)` mostrato a schermo.
- `storage`: `get({key, default})` `index.ux`:635-654, `set` :918 e :928.
- `interconnect` (`common/transport-interconnect.js`): `instance()` :46, eventi :47-50, `getReadyState` :31-36 ogni 2 s. **Non implementato sul telefono e disattivato sull'orologio** (`watch-app/README.md:69`, `common/config.js:24`).
- `app.getInfo()` `transport-ble.js`:14 (funziona sul S5, `docs/DEVLOG.md:23`); `configuration` `common/i18n.js`:102. Il manifest elenca le feature (`manifest.json:10-19`) senza blocco permessi.

**Trappole (dichiarate, fw 3.222.007)**
- La scansione con opzioni `dutyMode` è rifiutata con 202 (`transport-ble.js:44`). Default: `filters: [{}]` (:41, :45); il filtro di sistema non basta, l'UUID va cercato nei byte pubblicitari `data` (:47-60, :129-131).
- Lo stato «disconnesso» nei primi 3 s dopo `connect` va ignorato (:608-609). La callback MTU non dice il valore ottenuto.
- Codici: `10001` Bluetooth spento, `10012` connessione fallita, `10014` dispositivo non trovato, `205` comando duplicato, `203` non supportato; interconnect `1001` app telefono non installata, `1006` connessione persa (`watch-app/README.md:64`).
- Schermo spento: in una versione il sistema congelava l'app (`docs/DEVLOG.md:88`); in una successiva il collegamento ha retto circa 60 s (`:54-58`), un solo giro breve. Non è una garanzia.
- Avvio a freddo lento: 15-19 s nell'ultima misura (`DEVLOG.md:7`).
- Il README è in parte superato (MTU 185; il codice ha 247, `config.js:26`).
- La guida `docs/guides/S1-cai-rpk-len-s5.md` (:57-80) installa sul S5 con **Notify for Xiaomi**, come noi.

**Riuso (MIT, citare Nguyen Phuc Thanh):** `transport-ble.js` (impostazione per la scansione di banco-prova), `haptics.js`, salvataggio e ripristino della luminosità.

## 2. HA-Watch-Vela (solo lettura)

Comandi Home Assistant: orologio ↔ app Android ↔ Mi Fitness (servizio XMS) ↔ HA.

**API** (`watch/src/app.ux`)
- `interconnect`: `instance()` :219, `onmessage` :220, `onopen` :228, `onclose` :237, `onerror` :245, `getReadyState` :255 (`status === 1` = pronto), `send` :298.
- `storage` :86 e :101 (cache JSON); `vibrator.vibrate({mode:'short'})` :56; `prompt.showToast` :69. Manifest: `minPlatformVersion: 1200` (`watch/src/manifest.json:7`).

**Da sapere**
- `data` deve essere un oggetto semplice; una stringa dà 202 (`app.ux:289-290`, dichiarato su S4).
- Il primo invio aspetta `onopen` o `getReadyState` = 1 (`app.ux:450-451`).
- Una sola connessione in `app.ux`, non una per pagina (`app.ux:17-18`). Messaggi lunghi spezzati a 2400 caratteri (`watch/src/common/protocol.js:8`, :241).
- Codici interpretati dall'autore (`protocol.js:339-343`): `204` app telefono assente o non collegata, `1000` non supportato, `1001` Bluetooth non collegato al telefono, `1006` telefono/Mi Fitness non collegato, `202` dati non validi. Il 1001 è descritto diversamente da moto-nav-hud.
- rpk e APK con la stessa firma (`README.md:74`); Mi Fitness controlla lo SHA-1 e vuole un solo firmatario (`README.md:161`).
- La ricerca di moto-nav-hud (`docs/research/01-watch-platform-vela.md:176`) dice che Xiaomi potrebbe pretendere un'autorizzazione e rifiutare in silenzio; HA-Watch dichiara che su S4 funziona. **Sul S5 è da verificare.**

**Riuso:** nessun codice (senza licenza). Solo le idee: singleton, controllo di prontezza, codici.

## 3. HyperSurf

Browser testuale.

**API**
- `fetch.fetch({url, header, success, fail})`: `src/pages/browser/browser.ux`:277-291 (anche :442, :466). Legge `response.data`; `fail(error, code)` :283. La pagina non controlla il codice HTTP.
- `storage.get/set`: `src/pages/settings/engine/engine.ux`:109 e :130; `src/pages/welcome/welcome.ux`:296 e :342.
- `vibrator.vibrate({mode})`: `src/components/InputMethod/InputMethod.ux`:334.
- Manifest: `minPlatformVersion: 1000`, `designWidth: "device-width"`.

**Riuso (MIT, citare Aether):** la **tastiera a schermo** `src/components/InputMethod/`, larga 480 px come il nostro display (resa sul S5 non provata). Attenzione: né il componente né il dizionario `assets/dic.js` dichiarano un'origine; la licenza MIT del repo potrebbe non coprire parti prese altrove (**da verificare prima di ridistribuire**).

## 4. miband-dev (plugin Claude Code): conviene?

**Non installato.** Solo letto. I percorsi di questa sezione (tranne `README.md`) partono da `plugins/miband-dev/`.

**Cosa fa:** un agente e 6 skill per costruire app e quadranti per le Smart Band, calibrare il layout da fotografie e installare via adb pilotando **AstroBox** sul telefono.

**Cosa richiede:** telefono Android con debug USB, Mi Fitness e AstroBox con accesso all'account Xiaomi, `adb`, Node, `aiot-toolkit`; per l'APK JDK 21 e Android SDK; per la calibrazione Python con OpenCV (`README.md:151-158`).

**Cosa esegue:** nessun hook né server MCP trovato; ci sono script bash e istruzioni per l'agente.
- `skills/sideload/sideload.sh`: `adb push`, `am force-stop` di Mi Fitness e AstroBox (:67, :92), tocchi automatici sullo schermo del telefono, `logcat -c` (:93).
- `skills/new-project/setup-toolkit.sh`: `git clone` di un terzo repo (versione fissata), patch e `npm install` (:17-26).
- `make-keys.sh`: crea chiavi di firma con la password in chiaro in `signing/keystore.properties` (:70-85); non rigenera chiavi esistenti.
- `init-workspace.sh` esegue `git init`; `copy-kit.sh` cancella e ricrea `tools/plugin-defaults` (:17).

**Rischi**
- Ogni connessione di AstroBox rifà l'abbinamento Bluetooth; un'interruzione lascia il dispositivo non abbinato (`sideload.sh`:72-73).
- La skill fa cancellare le vecchie versioni dei quadranti senza chiedere (`skills/sideload/SKILL.md:58-59`) e l'agente fa commit da sé: contrari alle nostre regole.
- Lo script aspetta il testo «Xiaomi Smart Band» (:69): su un Watch S5 probabilmente va in timeout (dedotto).
- Profilo S5 `"verified": false` (`data/profiles/watchs5/device.json`).

**Confronto col nostro flusso** (`aiot build` con aiot-toolkit 2.0.5 su Linux, poi `.rpk` da Download con Notify): il build è lo stesso strumento; l'installazione richiederebbe cavo o adb, AstroBox e un altro abbinamento, contro pochi tocchi in Notify che già funzionano sul nostro orologio.

**Raccomandazione: non installarlo.** Da riprendere solo come lettura: l'uscita sempre garantita dall'app (`skills/build-band-app/SKILL.md:45-51`, misurata su Band 9/10 Pro) e le misure sul testo (:53 in poi; misurate su Band, non su S5).

## 5. Xiaomi-Watch-Pomodoro

Riferimento per la nostra app Intervalli, che secondo `timer-intervalli/README.md:24` è scritta da zero, senza codice copiato. Tutto in `src/pages/player/player.ux`.

**API:** `brightness.getValue` :397, `setKeepScreenOn` :473 e :482, `setValue` :493; `vibrator.vibrate` `short`/`long` :446 e :454; `audio` (`src`, `play`) :462-464; `storage.set/get` con un solo JSON :971-997; `onBackPress` che torna indietro dalle impostazioni :407-419.

**Trappole**
- Il conto alla rovescia sottrae 1 a ogni `setInterval` (:547-553): se l'app viene sospesa, il tempo si sfasa (dedotto). Meglio calcolare dalla scadenza.
- Gli errori di `setKeepScreenOn` sono ignorati (:472-477).
- L'«AOD» è solo luminosità a 10 (:489-495).
- Su 466×466 con `designWidth: "device-width"`: impaginazione da ricontrollare a 480.

**Riuso (MIT, citare Reid Pu):** audio di fine timer e gestione del tasto indietro.

## 6. vela-watch-s4-starter (solo lettura)

**API**
- `fetch` (`src/common/http.js`:13-42): `url, method, header, data, responseType`; `success` con `response.code`, `.data`, `.headers`; `fail(errMsg, errCode)` :31. `data` può arrivare già come oggetto o come testo (:57-66).
- `network.getType` (`src/pages/index/index.ux`:87); `storage` come cache se la rete manca (`src/common/service.js`:53-78); `vibrator` (`index.ux`:126).
- `designWidth: 466` (`src/manifest.json:31`).

**Da sapere (dichiarato):** dopo l'installazione con AstroBox si riapre Mi Fitness per avere la rete (`README.md:87`). Il README (:77) sostiene che il firmware rifiuta i rpk *release* autofirmati: **non prenderlo come regola**, moto-nav-hud dichiara di averne installato uno sul S5 (`docs/DEVLOG.md:52`). Noi abbiamo provato il debug.

**Riuso:** nessun codice. Utile lo schema della pagina di prova: esito, codice d'errore e registro a schermo.

## 7. t3-band-approver

Approvazioni di un agente di codice dal polso. Orologio: `watch-app/src/`.

**API** (`pages/index/index.ux`)
- `interconnect`: `instance()` :734, `onopen/onclose/onerror/onmessage` :735-751, `getReadyState` :757, `send({data, success, fail(data, code)})` :786-799. I dati inviati sono oggetti (`common/protocol.js`:84-90), coerente con HA-Watch; in ricezione accetta oggetto o stringa (:125-135).
- `vibrator.vibrate({mode:'short'})` :727.

**Da sapere:** il canale principale è un plugin AstroBox; il percorso con Mi Fitness è una «sonda» Android separata (`README.md:122-131`) di cui il repo non riporta un esito. L'installazione su hardware è ancora da fare (`README.md:140`).

**Riuso (MIT, citare lilinot):** il giro PING/PONG (`index.ux`:827-840, `protocol.js`:106) e la sonda Android in `android-probe/` per provare interconnect sul S5.

**Regola per tutto il codice MIT copiato:** vanno conservati l'avviso di copyright e il testo della licenza, non basta il nome dell'autore.

## Geolocalizzazione, sensori, sfondo: solo documentazione

Dalla ricerca scritta in moto-nav-hud (`docs/research/01-watch-platform-vela.md`), che cita la documentazione ufficiale; **non è una prova** e non l'ho ricontrollata.
- `geolocation` (:139): `getLocation` e `subscribe`, permesso `hapjs.permission.LOCATION`, S5 indicato come supportato.
- `sensor` (:141): non studiato nel dettaglio; segnalato un fallimento su REDMI Watch 4, affidabilità bassa per il S5.
- In sottofondo (:123) sono ammessi solo `audio`, `request` e `geolocation`, da dichiarare in `config.background.features`.

## Cosa portare in banco-prova (suggerimenti)

- Stampare sempre `code` e `data` di `fail`, e catturare anche le eccezioni.
- `bluetooth.ble`: prima `subscribeBLEDeviceFind`, poi `startBLEScan({filters:[{}]})`, alla fine `stopBLEScan` e disiscrizione. Risultato «ok» se arriva almeno un dispositivo.
- `interconnect`: senza app Android ci si può aspettare solo un errore o «non pronto»; è un esito normale (dedotto).
- `setKeepScreenOn`: «ok» della chiamata non prova che lo schermo resti acceso: va guardato l'orologio.
- `sensor`, `geolocation`, `file`, `qrcode`: partire dalla documentazione ufficiale; `geolocation` richiede il permesso nel manifest.
