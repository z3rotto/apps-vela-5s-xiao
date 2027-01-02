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
console.log('OK')
