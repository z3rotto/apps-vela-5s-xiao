// Logica pura: si prova con node
function errore(data, code) {
  const msg = data && typeof data === 'object' ? data.message || data.data || JSON.stringify(data) : data
  return 'errore ' + (code === undefined ? '?' : code) + ': ' + (msg || 'nessun messaggio')
}

// consegna un solo esito: risposta, eccezione o silenzio oltre il tempo massimo
function una(run, seconds, done) {
  let finito = false
  let timer = null
  const chiudi = text => {
    if (finito) return
    finito = true
    clearTimeout(timer)
    done(text)
  }
  timer = setTimeout(() => chiudi('errore: nessuna risposta in ' + seconds + ' s'), seconds * 1000)
  try {
    run(chiudi)
  } catch (e) {
    chiudi('eccezione: ' + e.message)
  }
  return () => { finito = true; clearTimeout(timer) }
}

module.exports = { errore, una }
