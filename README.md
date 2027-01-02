# App Vela per Xiaomi Watch S5

Mini app (quick app Xiaomi Vela) per lo Xiaomi Watch S5 46 mm globale. Progetto personale, non affiliato a Xiaomi.

## Cosa c'è
`ciao-mondo/`, versione 1.2.0:
- **Ciao mondo**: un pulsante che cambia il testo.
- **Sonda**: mostra sistema, spazio, rete, battito e passi ([dettagli](docs/sonda.md)).
- **Audio**: registra 5 secondi e li riascolta.

Il 02/01/2027 il titolare ha installato il rpk debug 1.2.0 sul suo Watch S5 (firmware 3.220.063) con Notify for Xiaomi, file da Download: «installata e funziona». Verificata sull'orologio anche la pagina Audio: la registrazione si sente e compare «Fine riproduzione».

`timer-intervalli/`, versione 1.2.0: timer lavoro/pausa con vibrazione ([dettagli](timer-intervalli/README.md)); la 1.1.0 funziona in background sul S5, la 1.2.2 è provata solo in emulatore.

`banco-prova/`: una schermata di prova per ogni API non ancora confermata sull'orologio ([dettagli](banco-prova/README.md)). Studio dei repo: [docs/studio-repo-vela.md](docs/studio-repo-vela.md).

`biglietto-qr/`: il proprio contatto come QR ([dettagli](biglietto-qr/README.md)); provato solo in emulatore.

## Compilare
Serve Node.js (usato: 24).
```bash
cd ciao-mondo
npm ci
npm run build      # -> dist/dev.esempio.ciaomondo.debug.1.2.0.rpk
```
Emulatore e firma di release: [docs/setup.md](docs/setup.md).

## Installare
Il proprietario usa solo Notify for Xiaomi (non Mi Fitness): rete e messaggi verso l'orologio via Mi Fitness non sono disponibili; il ponte di Notify è [da verificare](docs/studio-repo-vela.md).

Non c'è uno store: serve un telefono Android e un'app di terzi (Notify for Xiaomi o AstroBox), che ottiene il controllo dell'orologio. Passi e limiti in [docs/installare-sul-orologio.md](docs/installare-sul-orologio.md).

## Altro
[Ricerca tecnica](docs/ricerca-xiaomi-vela-watch-s5-2026-12-27.md) · [Changelog](CHANGELOG.md)
