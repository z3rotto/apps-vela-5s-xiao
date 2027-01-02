# Idee per app sul Watch S5 (firmware 3.220.063)

Data: 2 gennaio 2027. Sul tuo orologio è verificato **solo** che Ciao mondo si installa e funziona (Notify for Xiaomi). API, limiti e codice altrui qui sotto vengono dalla documentazione e dai README: **non sono provati sul tuo orologio**. Dettagli e fonti delle API: [ricerca tecnica](ricerca-xiaomi-vela-watch-s5-2026-12-27.md) (documentazione ufficiale: https://iot.mi.com/vela/quickapp/en).

## Le 3 consigliate
1. **Timer a intervalli con vibrazione** (idea 1): utile subito, difficoltà bassa, niente telefono né rete, e verifica la vibrazione sul tuo orologio, che serve a molte altre idee.
2. **Biglietto da visita con QR** (idea 2): è la richiesta che avevi già fatto, difficoltà bassa, funziona offline; chi lo inquadra salva il contatto.
3. **Note vocali** (idea 3): la registrazione c'è già nella pagina Audio ed è una funzione che la documentazione dà solo al S5. Prima serve confermare che microfono e altoparlante funzionino.

## Limiti che valgono per tutte
- **Niente notifiche** create o lette da un'app: nessuna API documentata.
- **Background non affidabile:** la documentazione cita solo audio, `request` e `geolocation`; l'autore di [WaterReminderWatch](https://github.com/LonelyTangzz/WaterReminderWatch) riferisce che su Watch S4 nessuno dei tre ha funzionato. Progettare per app aperta.
- **Battito, passi, SpO2, sonno:** nessuna API documentata.
- **Niente mappe, canvas, webview, video.**
- **Rete solo attraverso il telefono.** [CatWar2](https://github.com/CatWar2/xiaomi-watch-s5-notes-app) riferisce `fetch` sul S5 tramite Mi Fitness; [HA-Watch-Vela](https://github.com/BallTH24/HA-Watch-Vela) usa `interconnect` tramite Mi Fitness su S4. Dopo l'installazione con Notify, Mi Fitness va riaperta.
- **Aggiornare l'app** richiede di reinstallare il `.rpk` con Notify. Non è provato se i dati salvati restano.

## Le idee

Licenze: **MIT / Apache-2.0** si possono riusare citando autore e licenza; **GPL / AGPL** obbligano a pubblicare il derivato con la stessa licenza; **senza licenza** il codice si può leggere ma non copiare.

| # | Idea: cosa fa | API | Codice da cui partire | Difficoltà | Cosa non si può fare |
|---|---|---|---|---|---|
| 1 | **Timer a intervalli / pomodoro:** cicli lavoro-pausa che vibrano | `vibrator`, `storage`, `brightness` | Nessuno specifico trovato | Bassa | Suonare o vibrare in modo garantito ad app chiusa o schermo spento |
| 2 | **Biglietto con QR:** il tuo contatto (vCard) da far inquadrare | componente `qrcode` | [QT-Vela-QuickApp](https://github.com/IKUN-CXKPRO/QT-Vela-QuickApp) (Apache-2.0) | Bassa | Inviare o ricevere contatti, leggere la rubrica, NFC |
| 3 | **Note vocali:** più registrazioni, lista, riascolto | `record`, `audio`, `file` | La nostra pagina Audio | Media | Trascrivere da sola; registrare durante chiamate o notifiche |
| 4 | **Lista spesa / checklist:** spunte salvate | `list`, `storage` | [CoraTodo-OSS](https://github.com/PieTech-WS/CoraTodo-OSS) (Apache-2.0); `multi_screen_todolist` negli [esempi openvela](https://github.com/open-vela/packages_apps/tree/dev/wearable) (intestazione Apache-2.0) | Bassa (lista fissa), media se si scrive sull'orologio | Sincronizzarsi col telefono senza rete o app Android |
| 5 | **Segnapunti / contatore:** tocchi grandi, vibrazione di conferma | `vibrator`, `storage` | `24count` e `woodenFish` negli [esempi openvela](https://github.com/open-vela/packages_apps/tree/dev/wearable) come modello di interfaccia | Bassa | Contare movimenti in modo automatico senza lavoro sui sensori |
| 6 | **Flashcard offline:** parole e ripasso degli errori | `storage`, `swiper` | [ink-wordcard](https://github.com/2000lingyao-star/ink-wordcard) (MIT, per Band 9 Pro) | Bassa | Caricare mazzi nuovi senza rifare il pacchetto |
| 7 | **Appunti da leggere / gobbo:** testi che scorrono | `scroll`, `file` | [Notes-vela-quickapp](https://github.com/xizoia/Notes-vela-quickapp) (AGPL-3.0); tastiera [Vela_input_method](https://github.com/NEORUAA/Vela_input_method) (MIT) | Media | Scrivere comodamente testi lunghi |
| 8 | **Bussola e quota:** direzione, pressione, altitudine stimata | `sensor` | Nessuno specifico trovato | Media | Quota precisa senza taratura |
| 9 | **Segui un percorso:** freccia e distanza verso il punto successivo, ritorno all'inizio | `geolocation`, `sensor`, `file` | Nessuno per il GPS a bordo; [moto-nav-hud](https://github.com/ThanhNg224/moto-nav-hud) (MIT) per l'interfaccia a frecce | Alta | Disegnare una mappa; affidarsi al tracciamento a schermo spento |
| 10 | **Telecomando di casa:** pochi pulsanti per Home Assistant o un tuo server | `fetch` o `interconnect` | [HA-Watch-Vela](https://github.com/BallTH24/HA-Watch-Vela) (senza licenza) | Media con `fetch`, alta con app Android | Funzionare senza telefono vicino |
| 11 | **Approva dal polso:** un agente chiede, tu rispondi sì o no | `fetch` o `interconnect`, `vibrator` | [t3-band-approver](https://github.com/lilinot/t3-band-approver) (MIT, Band 10 Pro, con plugin AstroBox) | Alta | Avvisarti se l'app è chiusa |
| 12 | **Navigazione dal telefono:** frecce di Google Maps al polso | `bluetooth.ble` | [moto-nav-hud](https://github.com/ThanhNg224/moto-nav-hud) (MIT, fatto per S5, con app Android) | Media per provarlo così com'è | Funzionare senza l'app Android e il telefono |

## Prima di iniziare le idee con la rete (10 e 11)
Serve una prova di `fetch` sul tuo orologio con Mi Fitness riaperta: la pagina Sonda oggi mostra il tipo di rete, non fa richieste.
