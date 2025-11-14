import { useEffect, useState } from 'react'
import './App.css'

const resultMetrics = [
  { label: '속도', score: 26, comment: '하이라이트 구간이 빠르게 전개돼요' },
  { label: '장르 매칭', score: 22, comment: '댄스 팝 기반, EDM 요소가 섞인 구조' },
  { label: '템포 안정성', score: 18, comment: '128BPM에서 꾸준히 유지' },
  { label: '보컬 에너지', score: 24, comment: '후렴 파트에서 강한 샤우팅' },
  { label: '멜로디 중독성', score: 21, comment: '짧은 후렴 후크가 반복됨' },
  { label: '사운드 임팩트', score: 28, comment: '베이스 드롭이 확실하게 잡혀 있음' },
]

const usageSuggestions = [
  { label: '유튜브 숏츠', score: 27, reason: '인트로 5초 안에 훅이 등장' },
  { label: '운전', score: 19, reason: '지속적인 비트로 장거리 운전에 적합' },
  { label: '운동/헬스', score: 24, reason: '고른 킥과 스네어가 운동 템포 유지에 도움' },
  { label: '집중/공부', score: 8, reason: '보컬이 강해서 집중용으로는 낮은 점수' },
]

const Stage = {
  idle: 'idle',
  listening: 'listening',
  result: 'result',
}

const LoadingVisualizer = () => (
  <div className="eq-visualizer" aria-hidden="true">
    {Array.from({ length: 5 }).map((_, idx) => (
      <span className="eq-bar" key={idx} style={{ animationDelay: `${idx * 0.15}s` }} />
    ))}
  </div>
)

function App() {
  const [stage, setStage] = useState(Stage.idle)

  useEffect(() => {
    if (stage === Stage.listening) {
      const timer = setTimeout(() => setStage(Stage.result), 2500)
      return () => clearTimeout(timer)
    }
    return undefined
  }, [stage])

  return (
    <div className="app">
      <div className="analyzer-panel">
        {stage === Stage.idle && (
          <>
            <div className="panel-meta">
              <div className="orbiting-blob" aria-hidden="true" />
              <div>
                <p className="meta-label">AI MUSIC ANALYZER</p>
                <h1>버튼을 누르고 음악을 들려주세요1111</h1>
                <p className="meta-desc">30개 기준으로 곡의 성향과 활용처를 채점해 드릴게요.</p>
              </div>
            </div>
            <button className="primary-btn" onClick={() => setStage(Stage.listening)}>
              음악 재생 & 분석 시작
            </button>
          </>
        )}

        {stage === Stage.listening && (
          <div className="listening-state">
            <LoadingVisualizer />
            <p className="listening-label">AI가 음악을 듣고 있어요...</p>
            <p className="listening-desc">곡의 템포, 장르, 활용도를 실시간으로 분석 중입니다.</p>
          </div>
        )}

        {stage === Stage.result && (
          <div className="result-state">
            <div className="result-header">
              <div>
                <p className="meta-label">분석 완료</p>
                <h1>이 곡은 빠른 댄스 팝 성향이에요</h1>
                <p className="meta-desc">BPM 128 · 여성 보컬 중심 · EDM/Pop 크로스오버</p>
              </div>
              <button className="ghost-btn" onClick={() => setStage(Stage.idle)}>
                다시 분석하기
              </button>
            </div>

            <section className="metric-grid">
              {resultMetrics.map((metric) => (
                <article className="metric-card" key={metric.label}>
                  <div className="metric-score">{metric.score}</div>
                  <div>
                    <p className="metric-label">{metric.label}</p>
                    <p className="metric-comment">{metric.comment}</p>
                  </div>
                </article>
              ))}
            </section>

            <section className="usage-section">
              <h2>추천 활용도</h2>
              <div className="usage-list">
                {usageSuggestions.map((usage) => (
                  <article className="usage-card" key={usage.label}>
                    <div className="usage-top">
                      <span className="usage-label">{usage.label}</span>
                      <span className="usage-score">{usage.score}점</span>
                    </div>
                    <p className="usage-reason">{usage.reason}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
