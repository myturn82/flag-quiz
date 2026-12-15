export default function ResultScreen({ studyFlags, poolFlags, selectedCodes, onRestart }) {
  const studyCodes = new Set(studyFlags.map(f => f.code))
  const poolMap = Object.fromEntries(poolFlags.map(f => [f.code, f]))

  const correct = studyFlags.filter(f => selectedCodes.has(f.code))
  const wrong = [...selectedCodes]
    .filter(code => !studyCodes.has(code))
    .map(code => poolMap[code])
    .filter(Boolean)
  const missed = studyFlags.filter(f => !selectedCodes.has(f.code))

  const score = correct.length
  const total = studyFlags.length

  const msg =
    score === total ? '완벽해요!' :
    score >= Math.ceil(total / 2) ? '잘했어요!' :
    '다시 도전해봐요!'

  return (
    <div className="screen result-screen">
      <div className="result-score">
        <span className="score-number">{score}</span>
        <span className="score-sep"> / </span>
        <span className="score-total">{total}</span>
      </div>
      <p className="result-msg">{msg}</p>

      {correct.length > 0 && (
        <div className="result-section">
          <h2 className="result-label correct-label">맞힌 국기</h2>
          <div className="result-flags">
            {correct.map(f => (
              <div key={f.code} className="result-flag correct">
                <img src={f.imageUrl} alt={f.name} className="result-flag-img" />
                <span>{f.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {wrong.length > 0 && (
        <div className="result-section">
          <h2 className="result-label wrong-label">잘못 고른 국기</h2>
          <div className="result-flags">
            {wrong.map(f => (
              <div key={f.code} className="result-flag wrong">
                <img src={f.imageUrl} alt={f.name} className="result-flag-img" />
                <span>{f.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {missed.length > 0 && (
        <div className="result-section">
          <h2 className="result-label missed-label">못 찾은 국기</h2>
          <div className="result-flags">
            {missed.map(f => (
              <div key={f.code} className="result-flag missed">
                <img src={f.imageUrl} alt={f.name} className="result-flag-img" />
                <span>{f.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <button className="btn btn-restart" onClick={onRestart}>
        다시 하기
      </button>
    </div>
  )
}
