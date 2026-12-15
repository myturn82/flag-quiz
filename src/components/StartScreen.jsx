import { useState } from 'react'

export default function StartScreen({ onStart }) {
  const [flagCount, setFlagCount] = useState(5)
  const [timePerFlag, setTimePerFlag] = useState(3)

  return (
    <div className="screen start-screen">
      <div className="start-title">
        <span className="start-emoji">🌍</span>
        <h1>국기 외우기</h1>
        <p className="start-desc">국기를 외우고 찾아보세요!</p>
      </div>

      <div className="settings">
        <div className="setting-row">
          <label>외울 국기 수</label>
          <div className="setting-control">
            <input
              type="range"
              min={3} max={7}
              value={flagCount}
              onChange={e => setFlagCount(Number(e.target.value))}
            />
            <span className="setting-value">{flagCount}개</span>
          </div>
        </div>

        <div className="setting-row">
          <label>국기당 시간</label>
          <div className="setting-control">
            <input
              type="range"
              min={2} max={5}
              value={timePerFlag}
              onChange={e => setTimePerFlag(Number(e.target.value))}
            />
            <span className="setting-value">{timePerFlag}초</span>
          </div>
        </div>
      </div>

      <button
        className="btn"
        onClick={() => onStart({ flagCount, timePerFlag })}
      >
        시작하기
      </button>
    </div>
  )
}
