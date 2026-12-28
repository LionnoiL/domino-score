import { useState } from 'react'
import ConfirmDialog from './ConfirmDialog.jsx'
import { getResult, getTotals, parsePoints } from './game.js'

export default function Game({ game, onRounds, onSetup }) {
  const { players, limit, mode, rounds } = game
  const empty = players.map(() => '')
  const [points, setPoints] = useState(empty)
  const [editing, setEditing] = useState(null) // индекс исправляемого кона
  const [dialog, setDialog] = useState(null) // параметры открытого ConfirmDialog

  const totals = getTotals(game)
  const result = getResult(game)
  const marked = result ? [...result.winners, ...result.losers] : []
  const parsed = points.map(parsePoints)
  const canSave = points.some((p) => p.trim() !== '') && !parsed.includes(null)

  const reset = () => {
    setPoints(empty)
    setEditing(null)
  }

  const save = (e) => {
    e.preventDefault()
    if (!canSave) return
    onRounds(editing === null ? [...rounds, parsed] : rounds.with(editing, parsed))
    reset()
  }

  const remove = (i) => {
    setDialog({
      title: `Видалити раунд ${i + 1}?`,
      text: 'Очки цього раунду буде віднято від рахунку.',
      action: 'Видалити',
      onConfirm: () => {
        onRounds(rounds.toSpliced(i, 1))
        reset()
      },
    })
  }

  const leave = () => {
    if (rounds.length === 0 || result) {
      onSetup()
      return
    }
    setDialog({
      title: 'Закінчити гру?',
      text: 'Рахунок буде видалено.',
      action: 'Закінчити',
      onConfirm: onSetup,
    })
  }

  return (
    <main>
      <header>
        <h1>
          Граємо до {limit}
          <small>{mode === 'win' ? 'хто набрав — виграв' : 'хто набрав — програв'}</small>
        </h1>
        <button type="button" className="secondary" onClick={leave}>
          Нова гра
        </button>
      </header>

      <ul className="scores">
        {players.map((name, i) => (
          <li key={i} className={marked.includes(i) ? `tile ${mode}` : 'tile'}>
            <span className="name">{name}</span>
            <span className="total">{totals[i]}</span>
            <span className="left">
              {marked.includes(i)
                ? mode === 'win' ? 'Перемога' : 'Програш'
                : `до ${limit}: ${Math.max(0, limit - totals[i])}`}
            </span>
          </li>
        ))}
      </ul>

      {result && (
        <section className={`result ${mode}`} role="status">
          <p>
            {mode === 'win' ? 'Виграш: ' : 'Програш: '}
            {marked.map((i) => players[i]).join(', ')}
          </p>
          <button type="button" className="primary" onClick={() => { onRounds([]); reset() }}>
            Зіграти ще раз
          </button>
        </section>
      )}

      {(!result || editing !== null) && (
        <form onSubmit={save}>
          <fieldset>
            <legend>{editing === null ? `Раунд ${rounds.length + 1}` : `Виправити раунд ${editing + 1}`}</legend>
            {players.map((name, i) => (
              <label className="row" key={i}>
                <span>{name}</span>
                <input
                  className="points"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="0"
                  value={points[i]}
                  aria-invalid={parsed[i] === null}
                  onChange={(e) => setPoints(points.with(i, e.target.value))}
                />
              </label>
            ))}
            {parsed.includes(null) && <p className="error">Введіть ціле число, наприклад 25.</p>}
            <div className="row">
              <button className="primary" disabled={!canSave}>
                {editing === null ? 'Записати очки' : 'Зберегти'}
              </button>
              {editing !== null && (
                <button type="button" className="secondary" onClick={reset}>Скасувати</button>
              )}
            </div>
          </fieldset>
        </form>
      )}

      {rounds.length > 0 && (
        <section className="history">
          <h2>Історія</h2>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>Раунд</th>
                  {players.map((name, i) => <th key={i}>{name}</th>)}
                  <th aria-label="Дії" />
                </tr>
              </thead>
              <tbody>
                {rounds.map((round, r) => (
                  <tr key={r}>
                    <td>{r + 1}</td>
                    {round.map((p, i) => <td key={i}>{p}</td>)}
                    <td className="actions">
                      <button
                        type="button" className="icon" aria-label={`Виправити раунд ${r + 1}`}
                        onClick={() => { setEditing(r); setPoints(round.map(String)) }}
                      >✎</button>
                      <button
                        type="button" className="icon" aria-label={`Видалити раунд ${r + 1}`}
                        onClick={() => remove(r)}
                      >×</button>
                    </td>
                  </tr>
                )).reverse()}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {dialog && <ConfirmDialog {...dialog} onClose={() => setDialog(null)} />}
    </main>
  )
}
