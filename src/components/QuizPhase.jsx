import { useState } from 'react'

export default function QuizPhase({ studyFlags, poolFlags, onDone }) {
  const [selected, setSelected] = useState(new Set())
  const maxSelect = studyFlags.length

  const toggle = (code) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(code)) {
        next.delete(code)
      } else if (next.size < maxSelect) {
        next.add(code)
      }
      return next
    })
  }

  return (
    <div className="quiz-phase">
      {poolFlags.map(flag => (
        <button
          key={flag.code}
          className={`quiz-flag${selected.has(flag.code) ? ' selected' : ''}`}
          onClick={() => toggle(flag.code)}
        >
          <img src={flag.imageUrl} alt={flag.name} />
          <span className="quiz-flag-label">{flag.name}</span>
        </button>
      ))}
      <div className="quiz-hud">
        <span className="quiz-hud-counter">{selected.size} / {maxSelect}</span>
        <button
          className="btn"
          disabled={selected.size < maxSelect}
          onClick={() => onDone(selected)}
        >
          정답 확인
        </button>
      </div>
    </div>
  )
}
