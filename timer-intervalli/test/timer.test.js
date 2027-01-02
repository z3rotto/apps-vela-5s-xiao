const assert = require('assert')
const t = require('../src/common/timer.js')

const list = t.phases({ work: 10, rest: 5, cycles: 2 })
assert.deepStrictEqual(list.map(p => p.type + p.n), ['work1', 'rest1', 'work2'])
const s = { i: 0, end: 10000 }
assert.deepStrictEqual(t.advance(s, list, 9999), s)
assert.deepStrictEqual(t.advance(s, list, 10000), { i: 1, end: 15000 })
assert.deepStrictEqual(t.advance(s, list, 20000), { i: 2, end: 25000 }) // salto di due fasi
assert.strictEqual(t.advance(s, list, 25000).i, 3) // fine
assert.strictEqual(t.clock(1500000), '25:00')
assert.strictEqual(t.clock(4001), '00:05')
assert.deepStrictEqual(t.parse('rotto'), t.DEFAULTS)
assert.deepStrictEqual(t.parse('{"work":0,"rest":5,"cycles":2}'), t.DEFAULTS)
assert.deepStrictEqual(t.parse('{"work":10,"rest":5,"cycles":2}'), { work: 10, rest: 5, cycles: 2 })
assert.strictEqual(t.stepTime(600, 1), 900)
assert.strictEqual(t.stepTime(600, -1), 540)
assert.strictEqual(t.stepTime(60, -1), 60)
assert.strictEqual(t.stepTime(10, 1), 60)
const saved = o => JSON.stringify(Object.assign({ config: { work: 10, rest: 5, cycles: 2 }, i: 0, end: 10000, left: null }, o))
assert.strictEqual(t.restore('', 0), null)
assert.strictEqual(t.restore(saved({ i: 9 }), 0), null)
assert.strictEqual(t.restore(saved(), 9000).changed, false)
assert.strictEqual(t.restore(saved(), 12000).i, 1) // fase finita mentre era chiusa
assert.strictEqual(t.restore(saved(), 12000).changed, true)
assert.strictEqual(t.restore(saved(), 99000).i, 3) // tutto finito
assert.strictEqual(t.restore(saved({ left: 4000 }), 99000).i, 0) // in pausa non avanza
assert.strictEqual(t.label({ type: 'rest', sec: 60 }), 'Pausa, 1 min')
assert.strictEqual(t.label({ type: 'work', sec: 10 }), 'Lavoro, 10 s')
assert.strictEqual(t.label(undefined), 'Fine')
console.log('OK')
