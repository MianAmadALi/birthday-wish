import { useState, useEffect, useRef } from 'react'
import './LockScreen.css'

export default function LockScreen({ onUnlock }) {
  const [holding, setHolding] = useState(false)
  const [progress, setProgress] = useState(0)
  const [particles, setParticles] = useState([])
  const progressTimer = useRef(null)

  useEffect(() => {
    // Generate floating particles
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 5,
    }))
    setParticles(newParticles)
  }, [])

  const startHold = () => {
    setHolding(true)
    setProgress(0)
    let p = 0
    progressTimer.current = setInterval(() => {
      p += 2
      setProgress(p)
      if (p >= 100) {
        clearInterval(progressTimer.current)
        onUnlock()
      }
    }, 40)
  }

  const stopHold = () => {
    setHolding(false)
    setProgress(0)
    clearInterval(progressTimer.current)
  }

  return (
    <div className="lock-screen">
      {/* Animated stars */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="star"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      <div className="lock-content">
        <div className="seal-icon">𓆩❤︎𓆪</div>

        <h1 className="lock-title">Hold Me</h1>
        <p className="lock-subtitle">Don't let go until it opens!</p>

        {/* Hold Button */}
        <div
          className={`hold-btn ${holding ? 'holding' : ''}`}
          onMouseDown={startHold}
          onMouseUp={stopHold}
          onMouseLeave={stopHold}
          onTouchStart={startHold}
          onTouchEnd={stopHold}
        >
          <div
            className="hold-progress"
            style={{ '--progress': `${progress * 3.6}deg` }}
          />
          <div className="hold-inner">
            <span className="hold-heart">💖</span>
            <span className="hold-text">
              {holding ? `${progress}%` : 'Hold'}
            </span>
          </div>
        </div>

        <p className="hint-text">Press & hold to open your surprise 🎁</p>
      </div>
    </div>
  )
}
