import test from 'node:test'
import assert from 'node:assert/strict'
import { getTotals, getResult, parsePoints } from './game.js'

const game = (mode, rounds) => ({ players: ['А', 'Б', 'В'], limit: 101, mode, rounds })

test('суммирует очки по конам', () => {
  assert.deepEqual(getTotals(game('win', [])), [0, 0, 0])
  assert.deepEqual(getTotals(game('win', [[10, 0, 5], [20, 7, -5]])), [30, 7, 0])
})

test('игра идёт, пока предел не достигнут', () => {
  assert.equal(getResult(game('win', [[100, 0, 0]])), null)
})

test('ровно предел завершает игру', () => {
  assert.deepEqual(getResult(game('win', [[101, 0, 0]])), { winners: [0], losers: [] })
  assert.deepEqual(getResult(game('lose', [[101, 0, 0]])), { winners: [], losers: [0] })
})

test('предел перешли несколько игроков', () => {
  assert.deepEqual(getResult(game('win', [[105, 110, 0]])).winners, [1])
  assert.deepEqual(getResult(game('win', [[110, 110, 0]])).winners, [0, 1])
  assert.deepEqual(getResult(game('lose', [[105, 110, 0]])).losers, [0, 1])
})

test('разбор введённых очков', () => {
  assert.equal(parsePoints(''), 0)
  assert.equal(parsePoints(' 25 '), 25)
  assert.equal(parsePoints('-10'), -10)
  assert.equal(parsePoints('1.5'), null)
  assert.equal(parsePoints('abc'), null)
})
