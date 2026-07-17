import { useState, useRef, useEffect } from 'react'
import './CakeSection.css'

export default function CakeSection() {
  const [phase, setPhase] = useState('idle') // idle → blowing → cut → sliced → wish
  const [sparkles, setSparkles] = useState([])
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleBlowCandles = () => {
    if (phase !== 'idle') return
    setPhase('blowing')
    setTimeout(() => setPhase('cut'), 1500)
  }

  const handleCutCake = () => {
    if (phase !== 'cut') return
    setPhase('slicing')
    // Generate sparkles
    const s = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: 40 + Math.random() * 20,
      y: 20 + Math.random() * 60,
      angle: Math.random() * 360,
      dist: 60 + Math.random() * 80,
      color: ['#ff69b4', '#ffd700', '#ff1493', '#fff', '#9b59b6'][Math.floor(Math.random() * 5)],
    }))
    setSparkles(s)
    setTimeout(() => setPhase('sliced'), 600)
    setTimeout(() => setPhase('wish'), 1800)
  }

  return (
    <section ref={sectionRef} className={`cake-section ${visible ? 'visible' : ''}`}>
      <div className="section-label">🎂 Make a Wish</div>
      <h2 className="section-title">
        {phase === 'idle' && 'Candles Blow Karo!'}
        {phase === 'blowing' && 'Phoonk Maar Rahi Hai... 💨'}
        {phase === 'cut' && 'Ab Cake Kato! 🔪'}
        {phase === 'slicing' && '✨ Cutting...'}
        {phase === 'sliced' && 'Mubarak Ho! 🎉'}
        {phase === 'wish' && 'Happy Birthday Jaan! 🎂💖'}
      </h2>

      <div className="cake-scene">
        {/* Sparkles on cut */}
        {sparkles.map(s => (
          <div
            key={s.id}
            className="sparkle"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              '--angle': `${s.angle}deg`,
              '--dist': `${s.dist}px`,
              background: s.color,
            }}
          />
        ))}

        {/* Full Cake */}
        <div
          className={`cake-full ${phase === 'sliced' || phase === 'wish' ? 'cake-hidden' : ''} ${phase === 'cut' ? 'cake-glow' : ''}`}
          onClick={phase === 'cut' ? handleCutCake : handleBlowCandles}
        >
          {/* Candles row */}
          <div className="candles-row">
            {[0, 1, 2, 3, 4].map(i => (
              <div key={i} className="candle-wrap">
                {(phase === 'idle' || phase === 'blowing') && (
                  <div className={`flame-wrap ${phase === 'blowing' ? 'blowing' : ''}`}>
                    <div className="flame-outer" />
                    <div className="flame-inner" />
                  </div>
                )}
                {(phase === 'cut' || phase === 'sliced' || phase === 'wish') && (
                  <div className="smoke-wrap">
                    <div className="smoke-trail" style={{ animationDelay: `${i * 0.1}s` }} />
                  </div>
                )}
                <div className={`candle-stick color-${i}`} />
              </div>
            ))}
          </div>

          {/* Cake body */}
          <div className="cake-body">
            <div className="cake-tier tier-1">
              <div className="tier-frosting" />
              <div className="tier-body" />
              <div className="tier-drips">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="drip" style={{ left: `${5 + i * 12}%`, height: `${8 + (i % 3) * 5}px` }} />
                ))}
              </div>
            </div>
            <div className="cake-tier tier-2">
              <div className="tier-frosting" />
              <div className="tier-body" />
              <div className="tier-drips">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="drip drip-2" style={{ left: `${2 + i * 10}%`, height: `${6 + (i % 4) * 4}px` }} />
                ))}
              </div>
              <div className="cake-decoration">
                <span>🎂</span>
                <span>Happy Birthday</span>
              </div>
            </div>
            <div className="cake-tier tier-3">
              <div className="tier-body tier-3-body" />
            </div>
          </div>
          <div className="cake-base" />

          {/* Knife overlay when cut phase */}
          {phase === 'cut' && (
            <div className="knife-hint">
              <span className="knife-icon">🔪</span>
              <span className="knife-text">Click to cut!</span>
            </div>
          )}
        </div>

        {/* Sliced Cake */}
        {(phase === 'sliced' || phase === 'wish') && (
          <div className="cake-sliced">
            <div className="slice-left">
              <div className="slice-body" />
              <div className="slice-inner-layer" />
            </div>
            <div className="slice-gap" />
            <div className="slice-right">
              <div className="slice-body slice-body-r" />
              <div className="slice-inner-layer" />
            </div>
          </div>
        )}

        {/* Action hint */}
        {phase === 'idle' && (
          <p className="action-hint">👆 Cake par click karo candles bujhaane k liye</p>
        )}
        {phase === 'cut' && (
          <p className="action-hint pulse">👆 Ab cake par click karo katne k liye!</p>
        )}
      </div>

      {/* Wish Message */}
      {phase === 'wish' && (
        <div className="wish-box">
          <div className="wish-emoji-row">🎉 🎂 🎊 💖 🎁 ✨</div>
          <h3 className="wish-heading">Mubarak Ho Meri Jaan!</h3>
          <p className="wish-message">
            Tumhari tamam duaen qubool hon 🌹<br />
            Allah tumhe dono jahaan ki khushiyaan de 💫<br />
            <span>Happy Birthday 💖</span>
          </p>
        </div>
      )}
    </section>
  )
}
