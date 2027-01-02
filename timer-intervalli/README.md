# Intervalli: timer lavoro/pausa per Xiaomi Watch S5

Durata del lavoro, della pausa e numero di cicli (default 25 / 5 / 4), preset «25/5», «50/10» e «Prova» (10 s / 5 s / 2), avvio, pausa, stop. Vibrazioni diverse: lavoro (una lunga), pausa (due brevi), fine (tre). Le ultime impostazioni restano salvate. Dopo l'ultimo lavoro non c'è pausa.

**Il tempo non si perde:** l'orario di fine fase è salvato. Riaprendo l'app vedi la fase e il tempo giusti, e se nel frattempo è finita una fase vibra subito.

## Vibrazione ad app chiusa
- Nella documentazione Vela non c'è un'API per sveglie, promemoria o notifiche.
- L'unica strada documentata è il [background](https://iot.mi.com/vela/quickapp/en/guide/framework/other/background-running.html): `system.audio`, `system.request` o `system.geolocation` dichiarati e in uso. L'app suona un audio muto in ciclo mentre il timer gira (può interrompere la musica e consuma batteria).
- **Confermato sul S5** (3.220.063, esito del titolare del 02/01/2027): la 1.1.0 funziona in background. In emulatore non si poteva provare.

In `moto-nav-hud`, sul S5 con firmware 3.222.007, una versione dell'app si congelava a schermo spento; in una prova breve successiva (circa 60 s, con un collegamento Bluetooth attivo) no. Non dice se valga per un timer senza Bluetooth ([DEVLOG](https://github.com/ThanhNg224/moto-nav-hud/blob/HEAD/docs/DEVLOG.md)). Anche l'elenco cinese delle API non ha sveglie né promemoria.

## Avviso di fase (1.2.2)
**Notifiche:** `@system.notification` **non è documentata** su Vela, nessuno dei 7 repo studiati la usa ed è **assente nell'emulatore** (`can not find feature`). Questo non dimostra che manchi sul S5: l'emulatore non ha nemmeno `brightness` e `bluetooth.ble`, che sull'orologio funzionano. **Sul S5 (fw 3.220.063) è da provare:** Intervalli 1.2.0 la dichiara, se c'è chiama `notification.show`, e nella schermata «Fine» scrive «Notifiche: assenti / chiamata inviata / errore». Ripieghi a ogni cambio di fase: `audio.meta` con la fase come titolo (forse visibile nel controllo musica), `setKeepScreenOn(true)` per 8 s (tentativo: potrebbe solo impedire lo spegnimento, non riaccendere) e, solo se la pagina non è davanti, `prompt.showToast`. La scritta a comparsa con l'app aperta **blocca i tocchi** sui pulsanti che copre (visto in emulatore), per questo lì non si usa. In background nulla di questo è verificato.

**Avviso che accende lo schermo, app in background: quale caso vale sul S5?** **Non ancora noto**, lo dice la prova sul polso di Intervalli 1.2.2. I tre casi: (1) **notifica di sistema**: `@system.notification` non documentata e assente in emulatore; (2) **schermo che si accende con la pagina davanti**: si tenta `setKeepScreenOn(true)` e, se la pagina risulta nascosta, `router.replace` (nessuna API documentata porta un'app davanti: la doc di `app` e `router` non ne ha); (3) **niente fuori dall'app**: resta la vibrazione. La schermata «Fine» scrive «Notif. no / inviata / errore · fuori N · avanti M»: N = cambi di fase con la pagina nascosta, M = richiami dopo i quali la pagina si è rimostrata (che la si veda davvero lo dice solo chi guarda).


## Schermo acceso
«Schermo acceso non supportato» compare se `setKeepScreenOn` fallisce o lancia un'eccezione. Se l'orologio accetta la chiamata e la ignora, non compare nulla.

## Stato
La 1.1.0 è confermata in background sul S5; la 1.2.2 è provata solo nell'emulatore Vela 5.0.
- In emulatore: impostazioni, ciclo completo, pausa/ripresa, stop, impostazioni e timer in corso conservati dopo il riavvio.
- La versione 1.0.0 sull'orologio funziona ad app aperta (prova del titolare, 02/01/2027).
- L'emulatore non ha `system.brightness`, quindi si vede l'avviso «Schermo acceso non supportato»; se sul S5 lo schermo resti acceso è da provare.
- La vibrazione non è verificabile in emulatore.

## Compilare
```bash
cd timer-intervalli
npm ci
npm test
npm run build   # -> dist/dev.esempio.timerintervalli.debug.1.2.2.rpk
HOME="$(realpath ../.vela-home)" node tools/prova-emulatore.js               # poi: ... persistenza (ferma anche il timer rimasto); "ciclo" fa un giro senza pause
```
Installazione: come [Ciao mondo](../docs/installare-sul-orologio.md), con Notify for Xiaomi.

## Riconoscimento
Punto di riferimento: [Xiaomi-Watch-Pomodoro](https://github.com/ReidPu/Xiaomi-Watch-Pomodoro) di Reid Pu (licenza MIT), di cui ho guardato quali API usa per schermo, vibrazione e salvataggio. Il codice di questa app è scritto da zero: non ne è stato copiato.
