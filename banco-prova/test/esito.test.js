const assert = require('assert')
const e = require('../src/common/esito.js')

assert.strictEqual(e.errore('boom', 203), 'errore 203: boom')
assert.strictEqual(e.errore({ data: 'x' }, 1), 'errore 1: x')
assert.strictEqual(e.errore(undefined, undefined), 'errore ?: nessun messaggio')
const out = []
e.una(fine => { fine('a'); fine('b') }, 1, t => out.push(t))
e.una(() => { throw new Error('no') }, 1, t => out.push(t))
e.una(() => {}, 0.01, t => out.push(t))
setTimeout(() => {
  assert.deepStrictEqual(out, ['a', 'eccezione: no', 'errore: nessuna risposta in 0.01 s'])
  console.log('OK')
}, 50)
