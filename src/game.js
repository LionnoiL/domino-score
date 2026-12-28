// Игра: { players: string[], limit: number, mode: 'win' | 'lose', rounds: number[][] }
// mode 'win'  — первый набравший limit выигрывает
// mode 'lose' — первый набравший limit проигрывает

export function getTotals({ players, rounds }) {
  return players.map((_, i) => rounds.reduce((sum, round) => sum + round[i], 0))
}

// null, пока никто не достиг предела; иначе индексы победителей и проигравших.
// Если за один кон предел перешли несколько игроков:
//   'win'  — побеждает набравший больше (при равенстве — все они);
//   'lose' — проигрывают все, кто дошёл до предела.
export function getResult(game) {
  const totals = getTotals(game)
  const reached = totals.flatMap((t, i) => (t >= game.limit ? [i] : []))
  if (reached.length === 0) return null
  if (game.mode === 'lose') return { winners: [], losers: reached }
  const best = Math.max(...totals)
  return { winners: reached.filter((i) => totals[i] === best), losers: [] }
}

// Пустое поле — 0 очков; null — если введено не целое число.
export function parsePoints(text) {
  const value = text.trim().replace('−', '-')
  if (value === '') return 0
  return /^-?\d{1,5}$/.test(value) ? Number(value) : null
}
