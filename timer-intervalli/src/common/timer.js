// Logica pura, senza API dell'orologio: così si prova con node
const DEFAULTS = { work: 25 * 60, rest: 5 * 60, cycles: 4 } // secondi

const ok = (v, max) => Number.isInteger(v) && v >= 1 && v <= max

function parse(text) {
  try {
    const c = JSON.parse(text)
    if (ok(c.work, 5400) && ok(c.rest, 5400) && ok(c.cycles, 20)) return { work: c.work, rest: c.rest, cycles: c.cycles }
  } catch (e) {}
  return { work: DEFAULTS.work, rest: DEFAULTS.rest, cycles: DEFAULTS.cycles }
}

// minuti: passo 1 fino a 10, poi 5; i valori in secondi (preset Prova) salgono a 1 minuto
function stepTime(sec, dir) {
  if (sec < 60) return dir > 0 ? 60 : sec
  const m = Math.floor(sec / 60)
  const step = (dir > 0 ? m >= 10 : m > 10) ? 5 : 1
  return Math.min(90, Math.max(1, m + dir * step)) * 60
}

// dopo l'ultimo lavoro non c'è pausa
function phases(c) {
  const list = []
  for (let n = 1; n <= c.cycles; n++) {
    list.push({ type: 'work', sec: c.work, n })
    if (n < c.cycles) list.push({ type: 'rest', sec: c.rest, n })
  }
  return list
}

// porta {i, end} alla fase giusta per l'istante now, anche saltandone più di una
function advance(state, list, now) {
  let i = state.i
  let end = state.end
  while (i < list.length && now >= end) {
    i++
    if (i < list.length) end += list[i].sec * 1000
  }
  return { i, end }
}

// ripresa dallo stato salvato: come se non si fosse mai fermato. left = tempo residuo se era in pausa
function restore(text, now) {
  try {
    const s = JSON.parse(text)
    const config = parse(JSON.stringify(s.config))
    const list = phases(config)
    if (!Number.isInteger(s.i) || s.i < 0 || s.i >= list.length || !Number.isFinite(s.end)) return null
    const left = Number.isFinite(s.left) ? s.left : null
    const next = left === null ? advance(s, list, now) : { i: s.i, end: s.end }
    return { config, list, i: next.i, end: next.end, left, changed: next.i !== s.i }
  } catch (e) {
    return null
  }
}

function clock(ms) {
  const s = Math.ceil(ms / 1000)
  const two = n => (n < 10 ? '0' : '') + n
  return two(Math.floor(s / 60)) + ':' + two(s % 60)
}

// testo da mostrare a ogni cambio di fase; p assente = timer finito
function label(p) {
  if (!p) return 'Fine'
  return (p.type === 'work' ? 'Lavoro, ' : 'Pausa, ') + (p.sec < 60 ? p.sec + ' s' : p.sec / 60 + ' min')
}

module.exports = { DEFAULTS, parse, stepTime, phases, advance, restore, clock, label }
