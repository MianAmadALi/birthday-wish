import { useState, useEffect, useRef } from 'react'
import './BirthdayPage.css'
import FloatingHearts from './FloatingHearts'
import Confetti from './Confetti'
import CakeSection from './CakeSection'
import PhotoSection from './PhotoSection'
import MessageSection from './MessageSection'

export default function BirthdayPage() {
  const [showContent, setShowContent] = useState(false)
  const [showConfetti, setShowConfetti] = useState(true)
  const audioRef = useRef(null)

  useEffect(() => {
    setTimeout(() => setShowContent(true), 300)
    setTimeout(() => setShowConfetti(false), 8000)

    // Auto-play music attempt
    if (audioRef.current) {
      audioRef.current.play().catch(() => {})
    }
  }, [])

  return (
    <div className="birthday-page">
      {showConfetti && <Confetti />}
      <FloatingHearts />

      {/* Hero Section */}
      <section className={`hero ${showContent ? 'visible' : ''}`}>
        <div className="hero-stars">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="hero-star" style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}>✦</span>
          ))}
        </div>

        <div className="hero-content">
          <div className="hero-badge">🎂 Special Day 🎂</div>
          <h1 className="hero-title">
            <span className="title-line">Happy</span>
            <span className="title-line birthday-text">Birthday</span>
            <span className="title-line name-text">Meri Jaan 💖</span>
          </h1>
          <p className="hero-subtitle">
            Aaj ka din sirf tumhara hai — bilkul tumhari tarah khaas ✨
          </p>
          <div className="scroll-hint">Neeche scroll karo 👇</div>
        </div>

        {/* Animated balloons */}
        <div className="balloons">
          {['🎈', '🎀', '🎁', '🎊', '💝', '🎈'].map((b, i) => (
            <span key={i} className="balloon" style={{
              left: `${10 + i * 15}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + i * 0.5}s`
            }}>{b}</span>
          ))}
        </div>
      </section>

      {/* Sections */}
      <CakeSection />
      <MessageSection />
      <PhotoSection />

      {/* Footer */}
      <footer className="footer">
        <div className="footer-hearts">
          {'💖💕💗💓💘'.split('').map((h, i) => (
            <span key={i} className="footer-heart">{h}</span>
          ))}
        </div>
        <p className="footer-text">Made with 💖 just for you</p>
        <p className="footer-name">𓆩❤︎𓆪 Always yours</p>
      </footer>
    </div>
  )
}
