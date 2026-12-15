import { useState } from 'react'
import StartScreen from './components/StartScreen'
import StudyPhase from './components/StudyPhase'
import QuizPhase from './components/QuizPhase'
import ResultScreen from './components/ResultScreen'
import { FLAGS } from './data/flags'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function App() {
  const [phase, setPhase] = useState('start')
  const [config, setConfig] = useState(null)
  const [studyFlags, setStudyFlags] = useState([])
  const [poolFlags, setPoolFlags] = useState([])
  const [selectedCodes, setSelectedCodes] = useState(null)

  const POOL_SIZE = 16

  const handleStart = (cfg) => {
    const shuffled = shuffle(FLAGS)
    const study = shuffled.slice(0, cfg.flagCount)
    const pool = shuffle([
      ...study,
      ...shuffled.slice(cfg.flagCount, POOL_SIZE),
    ])
    setConfig(cfg)
    setStudyFlags(study)
    setPoolFlags(pool)
    setPhase('study')
  }

  const handleStudyDone = () => setPhase('quiz')

  const handleQuizDone = (selected) => {
    setSelectedCodes(selected)
    setPhase('result')
  }

  const handleRestart = () => {
    setPhase('start')
    setConfig(null)
    setStudyFlags([])
    setPoolFlags([])
    setSelectedCodes(null)
  }

  return (
    <>
      {phase === 'start' && <StartScreen onStart={handleStart} />}
      {phase === 'study' && (
        <StudyPhase
          flags={studyFlags}
          timePerFlag={config.timePerFlag}
          onDone={handleStudyDone}
        />
      )}
      {phase === 'quiz' && (
        <QuizPhase
          studyFlags={studyFlags}
          poolFlags={poolFlags}
          onDone={handleQuizDone}
        />
      )}
      {phase === 'result' && (
        <ResultScreen
          studyFlags={studyFlags}
          poolFlags={poolFlags}
          selectedCodes={selectedCodes}
          onRestart={handleRestart}
        />
      )}
    </>
  )
}
