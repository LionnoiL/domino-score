import { useState } from 'react'

const MIN_PLAYERS = 2
const MAX_PLAYERS = 8

export default function Setup({ initial, onStart }) {
  const [players, setPlayers] = useState(initial.players)
  const [limit, setLimit] = useState(String(initial.limit))
  const [mode, setMode] = useState(initial.mode)

  const submit = (e) => {
    e.preventDefault()
    onStart({
      players: players.map((name, i) => name.trim() || `Гравець ${i + 1}`),
      limit: Number(limit),
      mode,
    })
  }

  return (
    <main>
      <h1>Нова гра</h1>
      <form onSubmit={submit}>
        <fieldset>
          <legend>Гравці</legend>
          {players.map((name, i) => (
            <div className="row" key={i}>
              <input
                value={name}
                maxLength={20}
                placeholder={`Гравець ${i + 1}`}
                aria-label={`Ім’я гравця ${i + 1}`}
                onChange={(e) => setPlayers(players.with(i, e.target.value))}
              />
              {players.length > MIN_PLAYERS && (
                <button
                  type="button"
                  className="icon"
                  aria-label={`Прибрати гравця ${i + 1}`}
                  onClick={() => setPlayers(players.toSpliced(i, 1))}
                >
                  ×
                </button>
              )}
            </div>
          ))}
          {players.length < MAX_PLAYERS && (
            <button type="button" className="secondary" onClick={() => setPlayers([...players, ''])}>
              Додати гравця
            </button>
          )}
        </fieldset>

        <fieldset>
          <legend>Правила</legend>
          <label className="row">
            <span>Граємо до</span>
            <input
              className="points"
              type="number"
              inputMode="numeric"
              min="1"
              max="99999"
              required
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
            />
          </label>
          <div className="modes">
            {[
              ['lose', 'Хто набрав — програв'],
              ['win', 'Хто набрав — виграв'],
            ].map(([value, text]) => (
              <label key={value}>
                <input
                  type="radio"
                  name="mode"
                  checked={mode === value}
                  onChange={() => setMode(value)}
                />
                {text}
              </label>
            ))}
          </div>
        </fieldset>

        <button className="primary">Почати гру</button>
      </form>
    </main>
  )
}
