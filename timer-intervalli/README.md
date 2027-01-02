# Intervalli: timer lavoro/pausa per Xiaomi Watch S5

Durata del lavoro, della pausa e numero di cicli (default 25 / 5 / 4), preset «25/5», «50/10» e «Prova» (10 s / 5 s / 2), avvio, pausa, stop. Vibrazioni diverse: lavoro (una lunga), pausa (due brevi), fine (tre). Le ultime impostazioni restano salvate. Dopo l'ultimo lavoro non c'è pausa.

**Il tempo non si perde:** l'orario di fine fase è salvato. Riaprendo l'app vedi la fase e il tempo giusti, e se nel frattempo è finita una fase vibra subito.

## Vibrazione ad app chiusa
- Nella documentazione Vela non c'è un'API per sveglie, promemoria o notifiche.
- L'unica strada documentata è il [background](https://iot.mi.com/vela/quickapp/en/guide/framework/other/background-running.html): `system.audio`, `system.request` o `system.geolocation` dichiarati e in uso. L'app suona un audio muto in ciclo mentre il timer gira (può interrompere la musica e consuma batteria).
- **Confermato sul S5** (3.220.063, esito del titolare del 02/01/2027): la 1.1.0 funziona in background. In emulatore non si poteva provare.

In `moto-nav-hud`, sul S5 con firmware 3.222.007, una versione dell'app si congelava a schermo spento; in una prova breve successiva (circa 60 s, con un collegamento Bluetooth attivo) no. Non dice se valga per un timer senza Bluetooth ([DEVLOG](https://github.com/ThanhNg224/moto-nav-hud/blob/HEAD/docs/DEVLOG.md)). Anche l'elenco cinese delle API non ha sveglie né promemoria.

## Avviso di fase (1.2.0)
**Notifiche:** sul firmware dell'emulatore Vela 5.0 `@system.notification` **non esiste** (`can not find feature: system.notification`, `typeof notification` = `undefined`; non è fra le feature registrate nell'immagine `nuttx`), la documentazione delle API non la elenca e nessuno dei 7 repo studiati la usa. Sul S5 (fw 3.220.063) non è stata provata a parte. Ripieghi in Intervalli 1.2.0, a ogni cambio di fase: `prompt.showToast` (visto in emulatore con l'app aperta), `audio.meta` con la fase come titolo (forse visibile nel controllo musica dell'orologio) e `brightness.setKeepScreenOn(true)` per 8 s (forse accende lo schermo). **In background nessuno dei tre è verificato.**

## Schermo acceso
«Schermo acceso non supportato» compare se `setKeepScreenOn` fallisce o lancia un'eccezione. Se l'orologio accetta la chiamata e la ignora, non compare nulla.

## Stato
Versione 1.1.0 provata solo nell'emulatore Vela 5.0.
- In emulatore: impostazioni, ciclo completo, pausa/ripresa, stop, impostazioni e timer in corso conservati dopo il riavvio.
- La versione 1.0.0 sull'orologio funziona ad app aperta (prova del titolare, 02/01/2027).
- L'emulatore non ha `system.brightness`, quindi si vede l'avviso «Schermo acceso non supportato»; se sul S5 lo schermo resti acceso è da provare.
- La vibrazione non è verificabile in emulatore.

## Compilare
```bash
cd timer-intervalli
npm ci
npm test
npm run build   # -> dist/dev.esempio.timerintervalli.debug.1.2.0.rpk
HOME="$(realpath ../.vela-home)" node tools/prova-emulatore.js               # poi: ... persistenza
```
Installazione: come [Ciao mondo](../docs/installare-sul-orologio.md), con Notify for Xiaomi.

## Riconoscimento
Punto di riferimento: [Xiaomi-Watch-Pomodoro](https://github.com/ReidPu/Xiaomi-Watch-Pomodoro) di Reid Pu (licenza MIT), di cui ho guardato quali API usa per schermo, vibrazione e salvataggio. Il codice di questa app è scritto da zero: non ne è stato copiato.
