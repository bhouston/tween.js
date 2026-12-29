import assert from 'node:assert/strict'
import Interpolation from './src/Interpolation.ts'

assert.equal(Interpolation.Bezier(Array(171).fill(1), 0), 1)
assert.ok(Number.isNaN(Interpolation.Bezier(Array(172).fill(1), 0)))
console.log('A constant Bézier curve returns NaN at t = 0 with 172 control values.')
