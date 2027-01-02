# Idee per app sul Watch S5 (firmware 3.220.063)

Data: 2 gennaio 2027. Le API confermate sul tuo orologio sono nella tabella qui sotto; codice altrui e limiti vengono dalla documentazione e dai README, **non provati da noi**. Dettagli e fonti delle API: [ricerca tecnica](ricerca-xiaomi-vela-watch-s5-2026-12-27.md) (documentazione ufficiale: https://iot.mi.com/vela/quickapp/en).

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
| Background con audio muto (`system.audio`) | Confermata (Intervalli 1.1.0) |
| Telefono (`interconnect`) | Riferito ok senza il testo (non riportato nell'ultima prova): al massimo l'API risponde; **scambio di messaggi non provato** |
| Rete (`fetch`) | **Da capire:** errore 35 «ssl connect error» su https://example.com (quindi una via di rete sembra esserci) |
| GPS (`geolocation`) | **No:** errore 204 «get location time out» |
| Bluetooth (`bluetooth.ble`) | Confermata la **scansione** (10 s, 2 dispositivi); collegamento non provato |

## Fattibili subito, con le sole API confermate
| Idea (numero nella tabella sotto) | API confermate che usa |
|---|---|
| **Biglietto da visita con QR** (2): **fatto** (`biglietto-qr/`), provato solo in emulatore. Mostra il tuo contatto, non trasferisce quelli del telefono; i dati personali non vanno nel repo pubblico | `qrcode`, `storage` |
| **Note vocali** (3): lista di più registrazioni | `record`, `audio`, `file` |
| **Bussola e quota** (8) | `sensor` |
| **Lista spesa / checklist** (4), **segnapunti** (5), **flashcard** (6), **appunti da leggere** (7) | `storage`, `file`, `vibrator` |
| **Timer a intervalli** (1): già fatto (`timer-intervalli/`) | `vibrator`, `brightness`, `storage` |

Restano ferme: percorso GPS (9), finché `geolocation` non risponde; telecomando (10) e approva dal polso (11), finché non c'è rete; la navigazione dal telefono (12) non è più ferma per il Bluetooth (la scansione funziona), ma serve l'app Android e il collegamento non è provato.

## Limiti che valgono per tutte
- **Niente notifiche** create o lette da un'app: nessuna API documentata.
- **Background confermato sul S5** (3.220.063, Intervalli 1.1.0, esito del titolare del 02/01/2027): con `system.audio` dichiarato in `config.background.features` nel manifest e un audio muto in ciclo (`audio.loop`), con il motore in `app.ux`, l'app continua a funzionare in background. Vale da riusare nelle prossime app. Non riportati: durata massima, consumo di batteria, effetto sulla musica. Codice: `timer-intervalli/src/app.ux`. Senza questo accorgimento l'app va considerata ferma quando non è in primo piano (l'autore di [WaterReminderWatch](https://github.com/LonelyTangzz/WaterReminderWatch) riferisce che su Watch S4 non funziona: sul tuo S5 sì).
- **Battito, passi, SpO2, sonno:** nessuna API documentata.
- **Niente mappe interattive, canvas, webview, video.** Una mappa è possibile solo come immagine preparata dal telefono.
- **Rete e messaggi solo attraverso il telefono, e tu usi solo Notify for Xiaomi** (non Mi Fitness): `fetch` e `interconnect` **via Mi Fitness non sono disponibili per te**. Alternative da provare, nessuna verificata sul S5: due progetti per Watch S4 dicono che Notify fa da ponte internet per `fetch` ([WatchNav](https://github.com/Nurdiansyah-Pratama/Navigation-For-Smartwatch), [NothingAI](https://github.com/Nurdiansyah-Pratama/NothingAI)); per `interconnect` Notify ha una [sua libreria Android](https://mibandnotify.com/xiaomi-mi-band/notify-xms-app-instructions.php) con esempi (non quella ufficiale Xiaomi), che richiede di scrivere un'app compagna.
- **Anche mappe offline e importazione percorsi passano da Mi Fitness:** per te non sono disponibili.
- **Aggiornare l'app** richiede di reinstallare il `.rpk` con Notify. Non è provato se i dati salvati restano.

## Le idee

Licenze: **MIT / Apache-2.0** si possono riusare citando autore e licenza; **GPL / AGPL** obbligano a pubblicare il derivato con la stessa licenza; **senza licenza** il codice si può leggere ma non copiare.

| # | Idea: cosa fa | API | Codice da cui partire | Difficoltà | Cosa non si può fare |
|---|---|---|---|---|---|
| 1 | **Timer a intervalli / pomodoro:** cicli lavoro-pausa che vibrano | `vibrator`, `storage`, `brightness` | [Xiaomi-Watch-Pomodoro](https://github.com/ReidPu/Xiaomi-Watch-Pomodoro) (MIT, Watch S3/S4); [xiaomi-watch-timer](https://github.com/hongguangjun99999999/xiaomi-watch-timer) (MIT, REDMI Watch 6); [focus-buzz](https://github.com/1TRhez/focus-buzz) (MIT, Band 9 NFC) | Bassa | Garantire la durata in background oltre quanto provato |
| 2 | **Biglietto con QR:** il tuo contatto (vCard) da far inquadrare | componente `qrcode` | [QT-Vela-QuickApp](https://github.com/IKUN-CXKPRO/QT-Vela-QuickApp) (Apache-2.0) | Bassa | Inviare o ricevere contatti, leggere la rubrica, NFC |
| 3 | **Note vocali:** più registrazioni, lista, riascolto | `record`, `audio`, `file` | La nostra pagina Audio (verificata sul tuo orologio); [wrist-memo](https://github.com/xmgzxmgz/wrist-memo) (senza licenza, REDMI Watch 6) per leggere come spezza le registrazioni | Media | Trascrivere da sola; registrare durante chiamate o notifiche |
| 4 | **Lista spesa / checklist:** spunte salvate | `list`, `storage` | [CoraTodo-OSS](https://github.com/PieTech-WS/CoraTodo-OSS) (Apache-2.0); `multi_screen_todolist` negli [esempi openvela](https://github.com/open-vela/packages_apps/tree/dev/wearable) (intestazione Apache-2.0) | Bassa (lista fissa), media se si scrive sull'orologio | Sincronizzarsi col telefono senza rete o app Android |
| 5 | **Segnapunti / contatore:** tocchi grandi, vibrazione di conferma | `vibrator`, `storage` | `woodenFish` negli [esempi openvela](https://github.com/open-vela/packages_apps/tree/dev/wearable) come modello di interfaccia | Bassa | Contare movimenti in modo automatico senza lavoro sui sensori |
| 6 | **Flashcard offline:** parole e ripasso degli errori | `storage`, `swiper` | [ink-wordcard](https://github.com/2000lingyao-star/ink-wordcard) (MIT, per Band 9 Pro) | Bassa | Caricare mazzi nuovi senza rifare il pacchetto |
| 7 | **Appunti da leggere / gobbo:** testi che scorrono | `scroll`, `file` | [Notes-vela-quickapp](https://github.com/xizoia/Notes-vela-quickapp) (AGPL-3.0); tastiera [Vela_input_method](https://github.com/NEORUAA/Vela_input_method) (MIT) | Media | Scrivere comodamente testi lunghi |
| 8 | **Bussola e quota:** direzione, pressione, altitudine stimata | `sensor` | Non trovato con le ricerche fatte | Media | Quota precisa senza taratura |
| 9 | ⏸ **Ferma** (GPS). **Segui un percorso:** freccia e distanza verso il punto successivo, ritorno all'inizio | `geolocation`, `sensor`, `file` | [Run360x](https://github.com/JohnwTec/Run360x) usa `geolocation` a bordo (senza licenza); [xiaomi-watch-cockpit](https://github.com/ml3595541/xiaomi-watch-cockpit) (MIT) riferisce che alcuni firmware non danno la posizione alle app e la prende dal telefono; [moto-nav-hud](https://github.com/ThanhNg224/moto-nav-hud) (MIT) per l'interfaccia a frecce | Alta | Disegnare una mappa; affidarsi al tracciamento a schermo spento |
| 10 | ⛔ **Bloccata** (rete). **Telecomando di casa:** pochi pulsanti per Home Assistant o un tuo server | `fetch` o `interconnect` | [HA-Watch-Vela](https://github.com/BallTH24/HA-Watch-Vela) (senza licenza) | Media con `fetch`, alta con app Android | Funzionare senza telefono vicino |
| 11 | ⛔ **Bloccata** (rete). **Approva dal polso:** un agente chiede, tu rispondi sì o no | `fetch` o `interconnect`, `vibrator` | [t3-band-approver](https://github.com/lilinot/t3-band-approver) (MIT, Band 10 Pro, con plugin AstroBox) | Alta | Avvisarti se l'app è chiusa |
| 12 | **Navigazione dal telefono:** frecce di Google Maps al polso | `bluetooth.ble` | [moto-nav-hud](https://github.com/ThanhNg224/moto-nav-hud) (MIT, per S5, con app Android; prova dell'autore su firmware 3.222.007, non 3.220.063). Con mappa a immagini: [WatchNav](https://github.com/Nurdiansyah-Pratama/Navigation-For-Smartwatch) (senza licenza, Watch S4) | Media per provarlo così com'è | Funzionare senza l'app Android e il telefono |

## Per sbloccare le idee con la rete (10 e 11)
Con Notify collegato, apri nel Banco prova la pagina **Rete** (`fetch`). Se risponde «ok», le idee che usano `fetch` si sbloccano. La pagina **Telefono** dice solo se `interconnect` risponde: per usarlo serve l'app Android con la libreria di Notify.
