# Changelog

## Intervalli 1.2.2 (02/01/2027)
- Dopo un richiamo riuscito lo schermo viene rilasciato dopo 8 s invece di restare acceso; la pagina lo chiede solo quando è davanti.
- Corretti i casi in cui la pagina risultava nascosta o visibile al contrario.

## Intervalli 1.2.1 (02/01/2027)
- Fuori dalla pagina prova anche a ricaricarla (`router.replace`) per riportare l'app davanti.
- La schermata «Fine» riporta: notifica di sistema, cambi di fase a pagina nascosta, ritorni davanti.

## Intervalli 1.2.0 (02/01/2027)
- A ogni cambio di fase: fase come titolo dell'audio, tentativo di accendere lo schermo e, fuori dalla pagina, scritta a comparsa.
- Notifica di sistema: non documentata e assente nell'emulatore; sul S5 da provare (l'esito compare alla fine).

## Biglietto 1.0.0 (02/01/2027)
- Nuova app in `biglietto-qr/`: contatto vCard come QR, dati inseriti sull'orologio.

## Intervalli 1.1.0 (02/01/2027)
- Il timer si basa sull'orario di fine fase salvato: riaprendo l'app è al punto giusto.
- Tentativo di vibrazione in background con audio muto (non verificato).

## Banco prova 1.0.0 (02/01/2027)
- Nuova app in `banco-prova/` e studio di 7 repo Vela.

## Intervalli 1.0.0 (02/01/2027)
- Nuova app in `timer-intervalli/`: timer lavoro/pausa con vibrazione, preset e impostazioni salvate.

## 1.2.0 (28/12/2026)
- Pagina Audio: registra 5 secondi e riascolta.
- Versione minima di piattaforma abbassata da 1200 a 1000.

## 1.1.0
- Pagina Sonda (sistema, spazio, rete, battito, passi).

## 1.0.0
- Mini app «Ciao mondo» con un pulsante, prova in emulatore e guide.
