import { useEffect, useState } from 'react'
import Setup from './Setup.jsx'
import Game from './Game.jsx'

const STORAGE_KEY = 'domino-score'
const DEFAULT_STATE = {
  playing: false,
  game: { players: ['', ''], limit: 101, mode: 'lose', rounds: [] },
}

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? DEFAULT_STATE
  } catch {
    return DEFAULT_STATE
  }
}

export default function App() {
  const [{ playing, game }, setState] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ playing, game }))
    } catch {
      // Хранилище недоступно: игра работает, но не переживёт перезагрузку
    }
  }, [playing, game])

  const setRounds = (rounds) => setState({ playing: true, game: { ...game, rounds } })

  return playing ? (
    <Game
      game={game}
      onRounds={setRounds}
      onSetup={() => setState({ playing: false, game: { ...game, rounds: [] } })}
    />
  ) : (
    <Setup
      initial={game}
      onStart={(settings) => setState({ playing: true, game: { ...settings, rounds: [] } })}
    />
  )
}
