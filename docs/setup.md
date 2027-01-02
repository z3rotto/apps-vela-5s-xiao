# Ambiente di sviluppo (27/12/2026, Ubuntu, Node 24.22.3)

Scelta: toolchain da riga di comando (`aiot-toolkit`), non AIoT-IDE. Nessun `sudo`, nessun account.

## Installato
| Cosa | Dove | Spazio |
|---|---|---|
| `aiot-toolkit` 2.0.5 + `@aiot-toolkit/jsc` (con `adb` incluso) | `ciao-mondo/node_modules/` | 364 MB |
| Emulatore Vela, skin, immagine `vela-watch-5.0` (e `vela-miwear-watch-5.0`), AVD `velaprova480` 480×480 tondo | `.vela-home/` (fuori da git) | 2,6 GB |

`npm audit` segnala 24 vulnerabilità nelle dipendenze del toolkit (2 critiche). Sono strumenti di build locali, non finiscono nell'app; non ho lanciato `audit fix --force`.

## Manca
- **Chiave di firma per la release** (`npm run release`): vedi sotto.
- AIoT-IDE e `adb` di sistema: non necessari finora.

## Comandi (da `ciao-mondo/`)
```bash
npm install
npm run build          # -> dist/dev.esempio.ciaomondo.debug.1.2.0.rpk
HOME="$(realpath ../.vela-home)" npm run test:emulatore   # build + emulatore senza finestra + screenshot in docs/screenshots/
```
Il giro Audio è separato (dopo `npm run build`): `HOME="$(realpath ../.vela-home)" node tools/prova-emulatore.js audio`. In emulatore registrazione e avvio della riproduzione funzionano, ma «Fine riproduzione» non è comparso entro circa 8 s (audio disattivato con `QEMU_AUDIO_DRV=none`): sull'orologio vero (S5, firmware 3.220.063) invece compare (verificato il 02/01/2027).

La prova non confronta le immagini: `SCREENSHOT OK` dice solo che sono state scattate, vanno guardate.

Su una macchina nuova vanno prima scaricati emulatore e AVD: `HOME="$(realpath ../.vela-home)" npx aiot crateVelaAvd` (interattivo; scegliere `vela-watch-5.0`, nome `velaprova480`, 480×480). Il nome non deve comparire in percorsi o nomi di progetto: se lo spegnimento fallisce, il toolkit fa `kill -9` su ogni processo che lo ha nella riga di comando (`s5` compariva in `xiaomi-watch-s5`). Io ho creato l'AVD con uno script temporaneo, quindi questo comando non è provato.

## Note
- L'emulatore usa KVM solo se disponibile; qui `/dev/kvm` è accessibile. L'immagine Vela è ARM.
- `aiot start` / toolkit 2.0.5: l'opzione interna `serialPort` genera un `-port` senza valore e l'emulatore esce; lo script usa `grpcPort`.
- All'avvio dell'app il toolkit stampa `Timeout` anche se l'app parte.
- L'immagine è un Vela 5.0 generico, non il firmware del Watch S5.

## Firma di release (da fare a mano)
La chiave la crea e la custodisce il proprietario, a mano. La build debug è firmata con il certificato pubblico incluso nel toolkit e basta per il sideload di un'app senza `interconnect` (riferito da terzi, non provato da noi). Se vuoi una release con chiave tua (comando e cartella `sign/` come nella [pagina ufficiale](https://iot.mi.com/vela/quickapp/en/guide/start/use-ide.html); la release non è stata provata):
```bash
cd ciao-mondo && mkdir sign
openssl req -newkey rsa:2048 -nodes -keyout sign/private.pem -x509 -days 3650 -out sign/certificate.pem -subj /CN=ciao-mondo
npm run release
```
`sign/` è già in `.gitignore`. Fanne una copia di sicurezza.
