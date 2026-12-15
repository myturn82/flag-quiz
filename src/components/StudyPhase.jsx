import { useState } from 'react'
import { useCountdown } from '../hooks/useCountdown'

export default function StudyPhase({ flags, timePerFlag, onDone }) {
  const [index, setIndex] = useState(0)

  const handleNext = () => {
    if (index + 1 >= flags.length) {
      onDone()
    } else {
      setIndex(i => i + 1)
    }
  }

  const remaining = useCountdown(timePerFlag, handleNext, index)
  const progress = remaining / timePerFlag

  return (
    <div className="study-phase">
      <img
        className="study-flag-img"
        src={flags[index].imageUrl}
        alt={flags[index].name}
      />
      <div className="study-overlay">
        <div className="study-overlay-row">
          <span className="study-counter">{index + 1} / {flags.length}</span>
          <span className="flag-name">{flags[index].name}</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>
    </div>
  )
}
