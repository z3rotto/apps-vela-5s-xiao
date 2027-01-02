# Idee per app sul Watch S5 (firmware 3.220.063)

Data: 2 gennaio 2027. Sul tuo orologio sono verificati: installazione con Notify for Xiaomi e pagina Audio (registrazione, riascolto, «Fine riproduzione»). Tutte le altre API, i limiti e codice altrui qui sotto vengono dalla documentazione e dai README: **non sono provati sul tuo orologio**. Dettagli e fonti delle API: [ricerca tecnica](ricerca-xiaomi-vela-watch-s5-2026-12-27.md) (documentazione ufficiale: https://iot.mi.com/vela/quickapp/en).

## Le 3 consigliate
1. **Timer a intervalli con vibrazione** (idea 1): utile subito, difficoltà bassa, niente telefono né rete, c'è codice MIT da cui partire. La vibrazione è [documentata per il S5](https://iot.mi.com/vela/quickapp/en/features/system/vibrator.html). **Primo rischio da provare:** se `setKeepScreenOn` ([brightness](https://iot.mi.com/vela/quickapp/en/features/system/brightness.html)) tiene davvero acceso lo schermo: la pagina non dice quali orologi lo supportano.
2. **Biglietto da visita con QR** (idea 2): difficoltà bassa e offline; chi lo inquadra salva il contatto. È la **versione ridotta** della tua richiesta: mostra il tuo contatto, non trasferisce biglietti e contatti dal telefono. Il repository è **pubblico**: i dati personali non vanno nei sorgenti né nel `.rpk` di una release.
3. **Note vocali** (idea 3): la registrazione e il riascolto **funzionano già sul tuo orologio** (pagina Audio), resta da fare la lista di più note. [Registrare è documentato](https://iot.mi.com/vela/quickapp/en/features/system/record.html) per il S5 e non per gli altri orologi in tabella.
## Limiti che valgono per tutte
- **Niente notifiche** create o lette da un'app: nessuna API documentata.
- **Background non affidabile:** la documentazione cita solo audio, `request` e `geolocation`; l'autore di [WaterReminderWatch](https://github.com/LonelyTangzz/WaterReminderWatch) riferisce che su Watch S4 nessuno dei tre ha funzionato. Progettare per app aperta.
- **Battito, passi, SpO2, sonno:** nessuna API documentata.
- **Niente mappe interattive, canvas, webview, video.** Una mappa è possibile solo come immagine preparata dal telefono.
- Per [`storage`](https://iot.mi.com/vela/quickapp/en/features/data/storage.html), [`file`](https://iot.mi.com/vela/quickapp/en/features/data/file.html), [`brightness`](https://iot.mi.com/vela/quickapp/en/features/system/brightness.html) e [`qrcode`](https://iot.mi.com/vela/quickapp/en/components/basic/qrcode.html) il supporto specifico del S5 **non è verificato**.
- **Rete solo attraverso il telefono.** [CatWar2](https://github.com/CatWar2/xiaomi-watch-s5-notes-app) riferisce `fetch` sul S5 tramite Mi Fitness; [HA-Watch-Vela](https://github.com/BallTH24/HA-Watch-Vela) usa `interconnect` tramite Mi Fitness su S4. Dopo l'installazione con Notify, Mi Fitness va riaperta.
- **Aggiornare l'app** richiede di reinstallare il `.rpk` con Notify. Non è provato se i dati salvati restano.

## Le idee

Licenze: **MIT / Apache-2.0** si possono riusare citando autore e licenza; **GPL / AGPL** obbligano a pubblicare il derivato con la stessa licenza; **senza licenza** il codice si può leggere ma non copiare.

| # | Idea: cosa fa | API | Codice da cui partire | Difficoltà | Cosa non si può fare |
|---|---|---|---|---|---|
| 1 | **Timer a intervalli / pomodoro:** cicli lavoro-pausa che vibrano | `vibrator`, `storage`, `brightness` | [Xiaomi-Watch-Pomodoro](https://github.com/ReidPu/Xiaomi-Watch-Pomodoro) (MIT, Watch S3/S4); [xiaomi-watch-timer](https://github.com/hongguangjun99999999/xiaomi-watch-timer) (MIT, REDMI Watch 6); [focus-buzz](https://github.com/1TRhez/focus-buzz) (MIT, Band 9 NFC) | Bassa | Suonare o vibrare in modo garantito ad app chiusa o schermo spento |
| 2 | **Biglietto con QR:** il tuo contatto (vCard) da far inquadrare | componente `qrcode` | [QT-Vela-QuickApp](https://github.com/IKUN-CXKPRO/QT-Vela-QuickApp) (Apache-2.0) | Bassa | Inviare o ricevere contatti, leggere la rubrica, NFC |
| 3 | **Note vocali:** più registrazioni, lista, riascolto | `record`, `audio`, `file` | La nostra pagina Audio (verificata sul tuo orologio); [wrist-memo](https://github.com/xmgzxmgz/wrist-memo) (senza licenza, REDMI Watch 6) per leggere come spezza le registrazioni | Media | Trascrivere da sola; registrare durante chiamate o notifiche |
| 4 | **Lista spesa / checklist:** spunte salvate | `list`, `storage` | [CoraTodo-OSS](https://github.com/PieTech-WS/CoraTodo-OSS) (Apache-2.0); `multi_screen_todolist` negli [esempi openvela](https://github.com/open-vela/packages_apps/tree/dev/wearable) (intestazione Apache-2.0) | Bassa (lista fissa), media se si scrive sull'orologio | Sincronizzarsi col telefono senza rete o app Android |
| 5 | **Segnapunti / contatore:** tocchi grandi, vibrazione di conferma | `vibrator`, `storage` | `woodenFish` negli [esempi openvela](https://github.com/open-vela/packages_apps/tree/dev/wearable) come modello di interfaccia | Bassa | Contare movimenti in modo automatico senza lavoro sui sensori |
| 6 | **Flashcard offline:** parole e ripasso degli errori | `storage`, `swiper` | [ink-wordcard](https://github.com/2000lingyao-star/ink-wordcard) (MIT, per Band 9 Pro) | Bassa | Caricare mazzi nuovi senza rifare il pacchetto |
| 7 | **Appunti da leggere / gobbo:** testi che scorrono | `scroll`, `file` | [Notes-vela-quickapp](https://github.com/xizoia/Notes-vela-quickapp) (AGPL-3.0); tastiera [Vela_input_method](https://github.com/NEORUAA/Vela_input_method) (MIT) | Media | Scrivere comodamente testi lunghi |
| 8 | **Bussola e quota:** direzione, pressione, altitudine stimata | `sensor` | Non trovato con le ricerche fatte | Media | Quota precisa senza taratura |
| 9 | **Segui un percorso:** freccia e distanza verso il punto successivo, ritorno all'inizio | `geolocation`, `sensor`, `file` | [Run360x](https://github.com/JohnwTec/Run360x) usa `geolocation` a bordo (senza licenza); [xiaomi-watch-cockpit](https://github.com/ml3595541/xiaomi-watch-cockpit) (MIT) riferisce che alcuni firmware non danno la posizione alle app e la prende dal telefono; [moto-nav-hud](https://github.com/ThanhNg224/moto-nav-hud) (MIT) per l'interfaccia a frecce | Alta | Disegnare una mappa; affidarsi al tracciamento a schermo spento |
| 10 | **Telecomando di casa:** pochi pulsanti per Home Assistant o un tuo server | `fetch` o `interconnect` | [HA-Watch-Vela](https://github.com/BallTH24/HA-Watch-Vela) (senza licenza) | Media con `fetch`, alta con app Android | Funzionare senza telefono vicino |
| 11 | **Approva dal polso:** un agente chiede, tu rispondi sì o no | `fetch` o `interconnect`, `vibrator` | [t3-band-approver](https://github.com/lilinot/t3-band-approver) (MIT, Band 10 Pro, con plugin AstroBox) | Alta | Avvisarti se l'app è chiusa |
| 12 | **Navigazione dal telefono:** frecce di Google Maps al polso | `bluetooth.ble` | [moto-nav-hud](https://github.com/ThanhNg224/moto-nav-hud) (MIT, per S5, con app Android; prova dell'autore su firmware 3.222.007, non 3.220.063). Con mappa a immagini: [WatchNav](https://github.com/Nurdiansyah-Pratama/Navigation-For-Smartwatch) (senza licenza, Watch S4) | Media per provarlo così com'è | Funzionare senza l'app Android e il telefono |

## Prima di iniziare le idee con la rete (10 e 11)
Serve una prova di `fetch` sul tuo orologio con Mi Fitness riaperta: la pagina Sonda oggi mostra il tipo di rete, non fa richieste.
