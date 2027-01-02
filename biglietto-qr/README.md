# Biglietto: il tuo contatto come QR per Xiaomi Watch S5

All'apertura mostra il QR di una vCard 3.0 (nome, telefono, posta, sito: tutti facoltativi). **Tocco lungo** per modificare i dati con la tastiera a schermo (al massimo 40 caratteri per campo: più lungo è il testo, più fitto è il QR). Lo schermo resta acceso mentre il QR è visibile.

I dati restano sull'orologio (`storage`): non sono nel codice né nel `.rpk`. Nel nome, l'ultima parola è trattata come cognome.

## Stato
Provata solo nell'emulatore Vela 5.0 con dati finti: inserimento con accenti, QR letto dallo screenshot (libreria jsQR) e identico al testo atteso, dati conservati dopo il riavvio. Letti anche con tutti e quattro i campi: realistici (versione 10) e lunghissimi, 60 caratteri (versione 20, molto fitto; provato prima di abbassare il limite a 40). **Non provata sull'orologio né inquadrata da un telefono vero.**

## Compilare
```bash
cd biglietto-qr
npm ci && npm test && npm run build   # -> dist/dev.esempio.bigliettoqr.debug.1.0.0.rpk
HOME="$(realpath ../.vela-home)" node tools/prova-emulatore.js   # poi: ... persistenza
```
Installazione: [guida](../docs/installare-sul-orologio.md), con Notify for Xiaomi. Codice scritto da zero.
