# Mini app per Xiaomi Watch S5 (Xiaomi Vela JS): ricerca tecnica

Data: 27 dicembre 2026. Legenda: **[V]** pagina o file aperto e letto · **[S]** solo estratto di un motore di ricerca · **[D]** dedotto. Nessuna prova è stata fatta su un orologio o un emulatore.

`DOC` = https://iot.mi.com/vela/quickapp/en (versione inglese; la cinese sta in `/zh/`).

## Sintesi in 10 righe

1. Si può fare: le mini app sono pacchetti `.rpk` scritti in JavaScript con file `.ux` (stile Vue), e il Watch S5 è tra i dispositivi Vela con più API supportate. [V]
2. Toolchain ufficiale: AIoT-IDE (Windows, macOS, Ubuntu 20.04+) oppure CLI `aiot-toolkit` 2.x, con emulatore. [V]
3. Nessuno store aperto agli sviluppatori: per pubblicare si scrive a un contatto Xiaomi. Per uso personale si fa sideload. [V]
4. Sideload sul S5 globale: un progetto terzo riporta che funziona con **Notify for Xiaomi**; la pagina debug è sparita da Mi Fitness 3.60.0i. Alternativa: AstroBox. Non provato da noi. [V]
5. Solo sul S5 (tra i dispositivi in tabella): BLE, registrazione audio, controllo avanzato della vibrazione. Ha anche GPS, bussola, barometro, accelerometro, fetch. [V]
6. **Battito, passi, SpO2 e sonno non sono nelle API documentate.** Niente API per creare notifiche. [V]
7. Schermo tondo 480×480 (46 mm); 41 mm: 466×466 secondo due fonti, 464 secondo un'altra. [V/S]
8. RAM, CPU, spazio per le app e dimensione massima del `.rpk`: non dichiarati in nessuna fonte trovata.
9. Claude Code: in locale non c'è nulla. Online esiste il plugin `Aser-Mohamed/Vela-JS-Skill` (MIT, 2 stelle), tarato su altri schermi. [V]
10. Primo passo: un «ciao mondo» installato sul **tuo** orologio, prima di progettare qualsiasi app.

## 1. Come funziona lo sviluppo

### Linguaggio e struttura [V] (DOC/guide/framework/project-structure.html)
```
src/
  manifest.json      configurazione
  app.ux             ciclo di vita e risorse comuni
  pages/index/index.ux   <template> + <script> + <style>
  i18n/              defaults.json, zh-CN.json, en-US.json
  common/            immagini, CSS, utility
```
- Componenti documentati: `a, barcode, chart, image, image-animator, marquee, progress, qrcode, span, text, div, list, list-item, scroll, stack, swiper, input, picker, slider, switch` (DOC/components/). Nella lista non ci sono canvas, video o webview. [V]
- Layout flexbox. API importate come moduli `@system.*`, da dichiarare in `manifest.features`; alcune richiedono anche `permissions` (es. `hapjs.permission.LOCATION`). [V] (DOC/guide/framework/manifest.html)
- `manifest.json`: `package`, `name` (entro 6 caratteri cinesi), `icon` (192×192), `versionCode`, `minAPILevel`, `deviceTypeList: ["watch"]`, `features`, `config.designWidth`, `config.background`, `router`. [V]

Esempio per S5 (ridotto da https://github.com/ThanhNg224/moto-nav-hud/blob/HEAD/watch-app/src/manifest.json) [V]:
```json
{ "package": "dev.esempio.app", "name": "Esempio", "versionCode": 1,
  "icon": "/common/icon.png", "deviceTypeList": ["watch"],
  "features": [{ "name": "system.router" }, { "name": "system.storage" }],
  "config": { "designWidth": 480 },
  "router": { "entry": "pages/index", "pages": { "pages/index": { "component": "index" } } } }
```

### Toolchain [V] (DOC/tools/toolkit/start.html, DOC/guide/start/use-ide.html)
- AIoT-IDE: basata su VS Code, con simulatore, debug e pacchettizzazione. Richiede Windows 10+, macOS 14+ o Ubuntu 20.04+.
- CLI: `npm create aiot` · `aiot start` (emulatore) · `aiot build` · `aiot release` · `aiot getConnectedDevices` · `aiot crateVelaAvd` (refuso presente nel comando ufficiale).
- La FAQ dice che il simulatore gira anche su Ubuntu, ma per la creazione degli `.rpk` cita solo Windows e Mac (DOC/guide/other/faq.html). Che `aiot release` funzioni su Linux è **[D]** (è un pacchetto npm), da provare.
- Debug su orologio reale: passa da una versione di Mi Fitness che Xiaomi dà tramite contatto commerciale. [V] (FAQ)

### Firma [V] (DOC/guide/start/use-ide.html)
La build di rilascio vuole una coppia chiave privata + certificato nella cartella `sign/` del progetto: la genera l'IDE (pulsante «Publish») oppure OpenSSL, con il comando riportato nella pagina citata. Se l'orologio parla con un'app Android tramite `interconnect`, `.rpk` e APK vanno firmati con lo stesso certificato (FAQ). Conserva la coppia e tienila fuori da git.

### Installazione sull'orologio
Fonte principale: https://github.com/ThanhNg224/moto-nav-hud/blob/HEAD/docs/guides/S1-cai-rpk-len-s5.md (progetto terzo con 1 stella; prova riferita su S5 46 mm, firmware 3.222.007, Mi Fitness globale 3.60.0i). [V letto, esito non riprodotto]

| Via | Come | Stato sul S5 |
|---|---|---|
| Notify for Xiaomi (`com.mc.xiaomi1`, Android) | Device → Third party app → scegli `.rpk` | Riferito funzionante. Mi Fitness va chiuso o privato del permesso Bluetooth; forse serve la versione Pro (3 $); su S4 https://github.com/Nurdiansyah-Pratama/Navigation-For-Smartwatch dice che non serve |
| Mi Fitness + pagina debug nascosta via `adb` | `ThirdAppDebugFragment` | **Non va** su Mi Fitness 3.60.0i; riferita funzionante da https://github.com/CatWar2/xiaomi-watch-s5-notes-app |
| AstroBox (https://abox.run, https://github.com/AstralSightStudios/AstroBox-NG) | importa il dispositivo con l'account Xiaomi, sull'orologio «Connetti nuovo telefono», carica l'`.rpk` | La documentazione dice «Watch S3 e successivi»: S5 non citato [V]. https://github.com/xstrade/xiaomi-watch lo usa per il S5 [V] |
| Mi Fitness ufficiale, menu Debug | Me → About → Debug → Third-Party Apps | Solo con la build commerciale (FAQ) |

- **iPhone**: la guida di moto-nav-hud dice che da iOS non si installano `.rpk`; il README di AstroBox e xstrade indicano invece che AstroBox per iOS lo fa (con «Android spoofing»). Conflitto non risolto.
- **Sicurezza**: la chiave di pairing (AuthKey) dà il controllo completo dell'orologio. Notify e AstroBox sono app di terzi a cui si consegna la chiave o il login Xiaomi. Non incollarla in chat, repo o file. Non fare «Annulla associazione» senza motivo.

### Pubblicazione nello store [V]
DOC/guide/publish/: «contattare zhangyuanpu@xiaomi.com per il rilascio collaborativo». Per le esigenze di sviluppo terzo la FAQ indica changjian@xiaomi.com. Criterio di accettazione: primo contenuto della home entro 2000 ms (DOC/guide/publish/acceptance-criteria.html). Una recensione del S5 scrive che non si possono installare app di terze parti (https://www.notebookcheck.net/Xiaomi-Watch-S5-review-Great-battery-life-but-not-really-smart.1403355.0.html): per l'utente comune non c'è un canale ufficiale [D].

### Documentazione
Ufficiale in cinese e inglese (DOC). La skill Vela-JS-Skill avverte che la cinese è la più aggiornata. Copia in markdown: https://github.com/CheongSzesuen/VelaDocs.

## 2. Progetti su GitHub

Stelle e data dell'ultimo push letti il 27/12/2026 con l'API di GitHub. «Per il S5» = dichiarato dall'autore, non provato da noi.

### Per il Watch S5
| Progetto | ★ / push | Cosa fa |
|---|---|---|
| [ThanhNg224/moto-nav-hud](https://github.com/ThanhNg224/moto-nav-hud) | 1 / 14-12-2026 | HUD di navigazione moto via BLE + app Android; ottime guide di sideload (MIT) |
| [CatWar2/xiaomi-watch-s5-notes-app](https://github.com/CatWar2/xiaomi-watch-s5-notes-app) | 1 / 26-11-2026 | Note offline sincronizzate via `fetch` verso il telefono (nessuna licenza) |
| [xstrade/xiaomi-watch](https://github.com/xstrade/xiaomi-watch) | 1 / 30-11-2026 | Quotazioni di borsa, `.rpk` nelle release, installazione con AstroBox (MIT) |
| [doctorloveapp/xiaomis25](https://github.com/doctorloveapp/xiaomis25) | 5 / 16-10-2026 | «Xiaomi watch S5 studio» (MIT); contenuto non esaminato |
| [jordandoncev797-byte/s5-calculator](https://github.com/jordandoncev797-byte/s5-calculator) | 0 / 09-12-2026 | Calcolatrice scientifica |

### Strumenti di installazione, template, librerie, documentazione
| Progetto | ★ / push | Cosa fa |
|---|---|---|
| [AstralSightStudios/AstroBox-NG](https://github.com/AstralSightStudios/AstroBox-NG) | 410 / 26-12-2026 | Installa app di terze parti su wearable Xiaomi (AGPL-3.0) |
| [NEORUAA/Vela_input_method](https://github.com/NEORUAA/Vela_input_method) | 95 / 12-11-2026 | Tastiera a componente, anche per schermi tondi (MIT) |
| [Searchstars/HyperBilibili](https://github.com/Searchstars/HyperBilibili) | 73 / 14-07-2026 | App complessa di riferimento (GPL-3.0) |
| [oryonatan/xiaomi-band-development](https://github.com/oryonatan/xiaomi-band-development) | 43 / 03-04-2026 | Script di build e deploy senza IDE, esempio (MIT); orientato alle Band |
| [CheongSzesuen/VelaDocs](https://github.com/CheongSzesuen/VelaDocs) | 25 / 30-11-2026 | Documentazione ufficiale in markdown |
| [ashafizullah/klikband](https://github.com/ashafizullah/klikband) | 18 / 08-11-2026 | App di esempio per Band 9 (MIT) |
| [open-vela/packages_apps](https://github.com/open-vela/packages_apps) | 15 / 28-06-2026 | App di esempio di openvela |
| [KaiTeeDreamChai/xiaomi-band-dev-guide](https://github.com/KaiTeeDreamChai/xiaomi-band-dev-guide) | 15 / 01-10-2026 | Guida e trappole note, per le Band (MIT) |
| [AstroBox InterconnectFetch](https://github.com/AstralSightStudios/AstroBox-NG-Plugin-MiWear-InterconnectFetch) | 11 / 23-08-2026 | Plugin AstroBox per la rete via `interconnect` [D dal nome] (MIT) |
| [MingChengNetworkStudio/ResonaUI](https://github.com/MingChengNetworkStudio/ResonaUI) | 4 / 17-10-2026 | Libreria UI (MIT) |
| [Aser-Mohamed/vela-multilingual-keyboard](https://github.com/Aser-Mohamed/vela-multilingual-keyboard) | 3 / 25-09-2026 | Tastiera multilingue, schermi tondi e rettangolari (MIT) |

Esempi ufficiali (calendario, grafici, calcolatrice, to-do, player, impostazioni, tastiera, pub/sub, scambio immagini con Android): DOC/samples/.

## 3. Limiti hardware e software

### Hardware
| Voce | 46 mm | 41 mm |
|---|---|---|
| Schermo | AMOLED tondo 1,485", 480×480 [V] DOC/guide/multi-screens/ | 1,32", 466×466 [V] https://gadgetsandwearables.com/technical-specs/xiaomi-watch-s5-41mm/ (un progetto dice 464×464: https://github.com/jsczymm1015/xiaomi_watch_s5-relay) |
| Batteria | 815 mAh [S]; dichiarati 21 giorni, 15 nel test [V] Notebookcheck | 590 mAh, fino a 14 giorni [S] |
| Sistema | HyperOS 3.2 (Notebookcheck) [V] | HyperOS 4 [V] gadgetsandwearables |
| Connettività | Bluetooth 5.4, GPS [V] Notebookcheck; eSIM in alcuni mercati [S] | Bluetooth, NFC secondo regione, **niente Wi-Fi** [V] |
| CPU / RAM / spazio app | non dichiarati (Notebookcheck: «Xiaomi does not provide any details about the SiP») | non dichiarati |

Le specifiche del «Xiaomi Watch 5» (Snapdragon W5, 2+32 GB) **non** valgono per il S5: è un altro prodotto. Le pagine mi.com hanno risposto 403.

### API documentate con S5 supportato [V] (DOC/features/…)
| Cosa | Modulo | Note |
|---|---|---|
| Accelerometro | `system.sensor` | Band 9/10 e S5; non S3/S4 |
| Barometro (pressione) | `system.sensor` | S3, S4, S5, Band 9 Pro/10 |
| Bussola | `system.sensor` | S4, S5, REDMI Watch 5/6 |
| GPS | `system.geolocation` | permesso LOCATION; anche in background |
| Microfono | `system.record` | **solo S5**; pcm/opus/wav; interrotto da chiamate, sveglie, notifiche |
| BLE | `system.bluetooth.ble` | **solo S5** in tabella |
| Vibrazione | `system.vibrator` | `vibrate` ovunque; `start/stop` solo S5 |
| HTTP | `system.fetch`, `system.request`, `system.uploadtask` | passa dal telefono collegato [D, coerente col README di CatWar2, che cita Mi Fitness come tramite]. Con Notify va chiuso Mi Fitness: dopo il sideload riattivarlo e riprovare `fetch` |
| Stato rete, batteria, eventi, crypto | `network`, `battery`, `event`, `crypto` | supportati |
| Telefono ↔ orologio | `system.interconnect` | richiede app Android con la stessa firma; nessuna tabella dispositivi vista |
| Audio in uscita | `system.audio` | `voicecall` non supportato; può andare in background |
| Altri | `router, storage, file, zip, device, app, configuration, prompt, brightness, volume` | non ho verificato per ciascuno il supporto S5 |

### Cosa manca o è limitato
- **Salute**: nessun modulo documentato per battito, passi, SpO2, sonno (lista di DOC/features/). Alcuni progetti chiamano `sensor.subscribeHeartRate` / `subscribeStepCounter` (https://github.com/JohnwTec/Run360x, https://github.com/ahhuu/FitnessDiary, quest'ultimo come sonda, su Band 9 Pro): che funzionino sul S5 **non è verificato**.
- **Notifiche**: nessuna API documentata per crearle o leggerle [V sulla lista]. Esiste `prompt` (toast e dialoghi dentro l'app).
- **Background**: l'app in genere si ferma; resta viva solo con `system.audio`, `system.request` o `system.geolocation` in corso, dichiarati in `config.background` (DOC/guide/framework/other/background-running.html). [V]
- **Memoria**: la guida chiede un consumo basso: liberare timer e dati, poco stato reattivo, `static`, `global.runGC()` (DOC/guide/best-practice/memory.html). Nessun numero. [V]
- **Storage**: partizioni Cache (cancellabile dal sistema), Files (file piccoli permanenti), Mass (file grandi, disponibilità non garantita), Temp. A runtime: `device.getTotalStorage()` e `getAvailableStorage()`. [V]
- **Dimensione massima del pacchetto**: non trovata.

## 4. Che app hanno senso [D, basato sulle tabelle sopra]

### Sì
| Idea | Si appoggia a |
|---|---|
| Timer a intervalli, contapunti, metronomo aptico, pomodoro | `vibrator`, `storage` (app in primo piano) |
| Lista spesa / checklist / note / flashcard offline | `storage`, `list` |
| Telecomando domotico o per un server personale (pochi pulsanti) | `fetch`, telefono vicino |
| Cruscotto a colpo d'occhio: stato servizi, prezzi, un agente in attesa di un ok | `fetch`, `chart`, `progress` |
| Memo vocali inviati a un server per la trascrizione | `record` (solo S5) + `uploadtask` |
| Bussola, altimetro barometrico, waypoint | `sensor`, `geolocation` |
| Gadget BLE (ESP32, telecomando) | `bluetooth.ble` (solo S5) |
| Biglietti e codici da mostrare | `qrcode`, `barcode` |

### No, o solo con riserva
- App di fitness, battito o sonno: API non documentate.
- Promemoria che devono scattare ad app chiusa: niente notifiche né esecuzione generica in background.
- Chat che avvisa in tempo reale: stesso limite.
- Video, web, mappe interattive, grafica 2D libera: mancano i componenti (mappe solo come immagini generate dal telefono).
- Lunghi testi da digitare: schermo piccolo, serve una tastiera a componente.
- Pagamenti NFC: nessuna API documentata.
- Quadranti: sono un formato diverso, non quick app.
- Tracciati GPS di ore: possibile in teoria; batteria e sopravvivenza in background da misurare.

## 5. Claude Code: skill, plugin, MCP

### In locale
- `~/.claude/skills` e `~/.claude/plugins` (compresi i link simbolici e la cache dei marketplace): nessuna skill o plugin su Vela, quick app, Xiaomi o smartwatch. L'unico riscontro testuale è un elenco di enum dentro la skill notebooklm, non pertinente.
- `claude mcp list`: nessun server il cui nome o comando contenga vela, xiaomi, quickapp o watch.

### Online
| Cosa | Note |
|---|---|
| [Aser-Mohamed/Vela-JS-Skill](https://github.com/Aser-Mohamed/Vela-JS-Skill) (MIT, 2★, 20-12-2026) | Plugin Claude Code: `vela-js-skill`, `vela-optimize`, `vela-ui-design`, indice di 143 pagine ufficiali. Il più utile. La parte design è tarata su S4, Band e REDMI Watch 5, non S5 |
| [CheongSzesuen/vela-dev-skill](https://github.com/CheongSzesuen/vela-dev-skill) (GPL-3.0, 11★, 05-05-2026) | Ricerca vettoriale locale nella documentazione; usa un modello di embedding |
| [paraflu/hermes-skill-xiaomi-miband10-vela-js](https://github.com/paraflu/hermes-skill-xiaomi-miband10-vela-js) (MIT, 3★) | Skill per l'agente Hermes, Band 10 |
| [miband-mcp](https://github.com/Jasonatafricanow/miband11-personal-terminal) | MCP per i dati salute della Band 11: non serve a sviluppare app |

Nel registro MCP ufficiale (https://registry.modelcontextprotocol.io) le ricerche «xiaomi» e «quickapp» non hanno dato risultati, «miband» solo miband-mcp, «vela» solo risultati non pertinenti. Non ho installato né controllato il codice di queste skill.

### Proposta: skill `vela-watch-s5` (piccola, sopra Vela-JS-Skill)
```
vela-watch-s5/
  SKILL.md              quando usarla; regola: mai inventare API, controllare la tabella S5
  references/
    api-s5.md           API con supporto S5, permessi, URL della pagina ufficiale, data di verifica
    limiti.md           schermo 480/466 e designWidth, area tonda sicura, memoria, background, cosa non c'è
    installazione.md    vie di sideload provate sul TUO orologio, con versioni di firmware e app
  template/             manifest.json, app.ux, una pagina per schermo tondo, package.json
  scripts/
    build.sh            npm ci && aiot release, controllo di versionCode e peso dell'.rpk
  checklist.md          features dichiarate, timer puliti in onDestroy, versionCode aumentato,
                        materiale di firma fuori da git, prova su emulatore e su orologio
```
Scriverla **dopo** il ciao mondo: `installazione.md` deve contenere fatti provati.

## Prossimi passi consigliati

1. Annotare: modello (41 o 46 mm), firmware, regione, telefono (Android o iPhone), app abbinata (Mi Fitness internazionale o versione cinese) e sua versione.
2. Ciao mondo: `npm create aiot`, `designWidth` 480 (o 466), `aiot start` in emulatore, `aiot release`.
3. Installarlo sull'orologio con AstroBox o Notify. È il rischio principale del progetto: se non va, fermarsi qui.
4. Pagina sonda sul dispositivo: `device.getInfo`, spazio libero, `fetch` (con Mi Fitness ricollegato; quel progetto per S4 usa invece Notify come ponte, non provato su S5), `subscribeHeartRate` e `subscribeStepCounter`. Chiude i dubbi più grandi.
5. Scegliere la prima app vera tra le «Sì», poi scrivere la skill.
6. Scrivere a Xiaomi solo se si vuole pubblicare.

## Fonti
- Documentazione: https://iot.mi.com/vela/quickapp/en/ (guide, features, components, tools, samples, FAQ, publish)
- https://github.com/ThanhNg224/moto-nav-hud · https://github.com/CatWar2/xiaomi-watch-s5-notes-app · https://github.com/xstrade/xiaomi-watch
- https://abox.run/docs/usage/connection · https://github.com/AstralSightStudios/AstroBox-NG
- https://www.notebookcheck.net/Xiaomi-Watch-S5-review-Great-battery-life-but-not-really-smart.1403355.0.html
- https://gadgetsandwearables.com/technical-specs/xiaomi-watch-s5-41mm/
- [S] https://www.gizmochina.com/?p=741910 · https://www.mi.com/global/product/xiaomi-watch-s5-46mm/specs/
- Gli altri repository sono linkati nelle tabelle.
