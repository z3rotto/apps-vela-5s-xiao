# Banco prova: quali API funzionano sul Watch S5

Una schermata per API (vibrazione, schermo acceso, storage, file, QR, bussola, pressione, GPS, rete, telefono, Bluetooth) con il pulsante «Prova»: scrive «ok» e il dato letto, oppure codice e messaggio dell'errore. «Riepilogo» li elenca tutti (finché l'app resta aperta).

Non mostra coordinate GPS, né nomi o indirizzi Bluetooth.

## Provata solo in emulatore (Vela 5.0)
- Rispondono: vibrazione, storage, file, QR, pressione, rete (HTTP 200 da https://example.com). Storage conserva il valore dopo il riavvio.
- GPS: risposta senza coordinate.
- Nessuna risposta: bussola.
- Assenti nell'emulatore: schermo acceso, telefono (interconnect), Bluetooth.

Il titolare usa solo Notify for Xiaomi: «Rete» e «Telefono» vanno provate con Notify collegato (`fetch` e `interconnect` via Mi Fitness non sono disponibili).

**Sul Watch S5** (3.220.063, solo Notify, 02/01/2027): confermate vibrazione, schermo, storage, file, QR, bussola, pressione; «Telefono» riferito ok senza testo; Bluetooth ok (scansione, 2 dispositivi); GPS errore 204 (tempo scaduto); Rete errore 35 «ssl connect error».

Dalla 1.1.0 «Rete» fa tre richieste (https, http, https di un altro dominio). In emulatore una risposta vuota (`https://www.google.com/generate_204`) ha mandato in crash il sistema: non usata.

L'emulatore non dice nulla sull'orologio: «Telefono» senza app Android compagna può al massimo mostrare che l'API risponde.

```bash
cd banco-prova
npm ci && npm test && npm run build   # -> dist/dev.esempio.bancoprova.debug.1.0.0.rpk
HOME="$(realpath ../.vela-home)" node tools/prova-emulatore.js
```
La forma della scansione Bluetooth segue [moto-nav-hud](https://github.com/ThanhNg224/moto-nav-hud) (MIT, Nguyen Phuc Thanh); il codice è scritto da zero.
