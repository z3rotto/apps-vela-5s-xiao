// Una prova per API. run(fine) chiama fine(testo); ask = domanda a cui solo chi guarda può rispondere
import vibrator from '@system.vibrator'
import brightness from '@system.brightness'
import storage from '@system.storage'
import file from '@system.file'
import sensor from '@system.sensor'
import geolocation from '@system.geolocation'
import fetch from '@system.fetch'
import interconnect from '@system.interconnect'
import bluetoothBLE from '@system.bluetooth.ble'
import esito from './esito.js'

const errore = esito.errore
const ko = fine => (data, code) => fine(errore(data, code))

export default [
  {
    id: 'vibrazione', nome: 'Vibrazione', ask: 'Hai sentito vibrare?', sec: 8,
    run(fine) {
      vibrator.vibrate({ mode: 'long' })
      setTimeout(() => {
        try {
          vibrator.start({ duration: 200, interval: 200, count: 3, success: d => fine('ok: vibrate e start (id ' + d.id + ')'), fail: (d, c) => fine('vibrate ok, start ' + errore(d, c)) })
        } catch (e) {
          fine('vibrate ok, start eccezione: ' + e.message)
        }
      }, 1500)
    }
  },
  {
    id: 'schermo', nome: 'Schermo', ask: 'Dopo 1 minuto è ancora acceso?', sec: 8,
    run(fine) {
      brightness.setKeepScreenOn({ keepScreenOn: true, success: () => fine('ok: setKeepScreenOn accettato. Non toccare per 1 minuto'), fail: ko(fine) })
    },
    stop() { brightness.setKeepScreenOn({ keepScreenOn: false }) }
  },
  {
    id: 'storage', nome: 'Storage', sec: 8,
    run(fine) {
      storage.get({
        key: 'banco',
        fail: ko(fine),
        success: prima => {
          const v = String(Date.now())
          storage.set({
            key: 'banco', value: v, fail: ko(fine),
            success: () => storage.get({ key: 'banco', fail: ko(fine), success: dopo => fine(dopo === v ? 'ok: scritto e riletto. Di prima: ' + (prima || 'niente') : 'errore: riletto "' + dopo + '"') })
          })
        }
      })
    }
  },
  {
    id: 'file', nome: 'File', sec: 8,
    run(fine) {
      const uri = 'internal://files/banco.txt'
      file.writeText({
        uri, text: 'banco', fail: ko(fine),
        success: () => file.readText({
          uri, fail: ko(fine),
          success: d => file.delete({ uri, success: () => fine(d.text === 'banco' ? 'ok: scritto, letto, cancellato' : 'errore: letto "' + d.text + '"'), fail: ko(fine) })
        })
      })
    }
  },
  { id: 'qr', nome: 'QR', ask: 'Il telefono lo legge?', qr: 'https://example.com', sec: 5, run(fine) { fine('componente disegnato') } },
  {
    id: 'bussola', nome: 'Bussola', sec: 10,
    run(fine) {
      sensor.subscribeCompass({ callback: r => { sensor.unsubscribeCompass(); fine('ok: direzione ' + Math.round(r.direction * 180 / Math.PI) + '°, precisione ' + r.accuracy) }, fail: ko(fine) })
    },
    stop() { sensor.unsubscribeCompass() }
  },
  {
    id: 'pressione', nome: 'Pressione', sec: 10,
    run(fine) {
      sensor.subscribePressure({ callback: r => { sensor.unsubscribePressure(); fine('ok: ' + Math.round(r.pressure) + ' hPa') }, fail: ko(fine) })
    },
    stop() { sensor.unsubscribePressure() }
  },
  {
    // niente coordinate a schermo: la foto dell'esito verrà condivisa
    id: 'gps', nome: 'GPS', sec: 95,
    run(fine) {
      geolocation.getLocation({ timeout: 90000, success: d => fine(typeof d.latitude === 'number' && typeof d.longitude === 'number' ? 'ok: posizione ricevuta, precisione ' + (d.accuracy ? Math.round(d.accuracy) + ' m' : 'non data') : 'errore: risposta senza coordinate'), fail: ko(fine) })
    }
  },
  {
    // tre richieste per distinguere: nessuna rete, solo TLS che fallisce, o certificato di un dominio
    id: 'rete', nome: 'Rete', sec: 70,
    run(fine) {
      const urls = [['https example', 'https://example.com'], ['http example', 'http://example.com'], ['https altro', 'https://letsencrypt.org/robots.txt']]
      const righe = []
      const prossima = () => {
        if (righe.length === urls.length) return fine(righe.join('\n'))
        const nome = urls[righe.length][0]
        const url = urls[righe.length][1]
        esito.una(
          chiudi => fetch.fetch({ url, responseType: 'text', success: r => chiudi('ok HTTP ' + r.code), fail: (d, c) => chiudi(errore(d, c).replace('errore ', 'err ')) }),
          20,
          testo => {
            righe.push(nome + ': ' + testo)
            prossima()
          }
        )
      }
      prossima()
    }
  },
  {
    id: 'telefono', nome: 'Telefono', sec: 20,
    run(fine) {
      interconnect.instance().diagnosis({ timeout: 10000, success: d => fine('ok: API risponde, status ' + d.status + (d.status === 1001 ? ' (app compagna assente)' : '')), fail: ko(fine) })
    }
  },
  {
    // solo il numero di dispositivi: nomi e indirizzi restano fuori
    id: 'ble', nome: 'Bluetooth', sec: 20,
    run(fine) {
      const s = bluetoothBLE.createScanner()
      const visti = {}
      this.scanner = s
      s.subscribeBLEDeviceFind({ callback: list => (list || []).forEach(d => { visti[d.deviceId] = true }), fail: ko(fine) })
      s.startBLEScan({
        filters: [{}], fail: ko(fine), // [{}] come in moto-nav-hud: sul S5 è la forma dichiarata funzionante
        success: () => setTimeout(() => { s.stopBLEScan(); const n = Object.keys(visti).length; fine(n ? 'ok: scansione di 10 s, dispositivi visti ' + n : 'scansione avviata, nessun dispositivo visto') }, 10000)
      })
    },
    stop() { if (this.scanner) this.scanner.stopBLEScan() }
  }
]
