# Pagina sonda

Si apre con il pulsante **Sonda** nella schermata iniziale; si scorre con il dito. Legge e mostra soltanto: nessun `fetch`, `interconnect` o salvataggio, quindi nulla esce dall'orologio. Per la sonda servono le feature `system.device`, `system.network`, `system.sensor` (più `system.router`); il manifest dichiara anche `system.record`, `system.audio` e `system.file` per la pagina Audio. Nessun `permissions`.

| Riga | In emulatore (27/12/2026) | Cosa vale |
|---|---|---|
| Sistema | NuttX 12.3.0 | **Solo sull'orologio** |
| Piattaforma | 1.2.0 / API 2 | **Solo sull'orologio** |
| Modello | Emulator-Vela | **Solo sull'orologio** |
| Schermo | 480x480 circle | da confermare sull'orologio |
| Spazio libero / totale | 156 MB / 256 MB | **Solo sull'orologio** |
| Rete | wifi (finta, dell'emulatore) | **Solo sull'orologio**; dice il tipo di rete, non prova che internet risponda |
| Battito | API assente | **Solo sull'orologio** |
| Passi | errore 203 (funzione non supportata) | **Solo sull'orologio** |

In emulatore si verifica solo che la pagina si apra, che le letture documentate rispondano e che quelle mancanti non blocchino le altre.

## Sull'orologio, come leggere il risultato
Fotografa tutte le righe.
- Battito e passi non sono nella documentazione: i nomi (`subscribeHeartRate`, `subscribeStepCounter`) vengono da progetti di terzi.
- **API assente**: la funzione non esiste. **eccezione: …**: esiste ma la chiamata è andata in errore. **errore N …**: la richiesta è stata rifiutata (203 non supportata, 201 rifiutata dall'utente).
- **Rete** può cambiare mentre Notify è connesso e Mi Fitness è ferma: rileggila anche dopo aver ripristinato Mi Fitness.
- **in attesa...** che non cambia: la chiamata è accettata ma non arrivano dati. Per il battito indossa l'orologio e aspetta un minuto; per i passi fai qualche passo.
- Un errore su battito o passi può anche dipendere da un permesso non documentato che non abbiamo dichiarato: non dimostra che il dato sia irraggiungibile.
