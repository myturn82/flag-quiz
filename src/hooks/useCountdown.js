import { useState, useEffect, useRef } from 'react'

export function useCountdown(duration, onDone, resetKey) {
  const [remaining, setRemaining] = useState(duration)
  const onDoneRef = useRef(onDone)

  useEffect(() => {
    onDoneRef.current = onDone
  })

  useEffect(() => {
    setRemaining(duration)
    const end = Date.now() + duration * 1000
    let rafId

    const tick = () => {
      const left = Math.max(0, (end - Date.now()) / 1000)
      setRemaining(left)
      if (left > 0) {
        rafId = requestAnimationFrame(tick)
      } else {
        onDoneRef.current()
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [duration, resetKey])

  return remaining
}
