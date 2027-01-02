# Intervalli: timer lavoro/pausa per Xiaomi Watch S5

Durata del lavoro, della pausa e numero di cicli (default 25 / 5 / 4), preset «25/5», «50/10» e «Prova» (10 s / 5 s / 2), avvio, pausa, stop. Vibrazioni diverse: lavoro (una lunga), pausa (due brevi), fine (tre). Le ultime impostazioni restano salvate. Dopo l'ultimo lavoro non c'è pausa.

**Va tenuta aperta:** in background il timer non è garantito e non vibra. Se l'app viene solo sospesa, al ritorno dovrebbe riallinearsi (non provato); se la chiudi, il timer si perde.

## Stato
Provata solo nell'emulatore Vela 5.0, **non sull'orologio**.
- In emulatore: impostazioni, ciclo completo, pausa/ripresa, stop, impostazioni conservate dopo il riavvio.
- L'emulatore non ha `system.brightness`, quindi si vede l'avviso «Schermo acceso non supportato»; se sul S5 lo schermo resti acceso è da provare.
- La vibrazione non è verificabile in emulatore.

## Compilare
```bash
cd timer-intervalli
npm ci
npm test
npm run build   # -> dist/dev.esempio.timerintervalli.debug.1.0.0.rpk
HOME="$(realpath ../.vela-home)" node tools/prova-emulatore.js               # poi: ... persistenza
```
Installazione: come [Ciao mondo](../docs/installare-sul-orologio.md), con Notify for Xiaomi.

## Riconoscimento
Punto di riferimento: [Xiaomi-Watch-Pomodoro](https://github.com/ReidPu/Xiaomi-Watch-Pomodoro) di Reid Pu (licenza MIT), di cui ho guardato quali API usa per schermo, vibrazione e salvataggio. Il codice di questa app è scritto da zero: non ne è stato copiato.
