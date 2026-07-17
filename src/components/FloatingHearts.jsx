import { useEffect, useState } from 'react'
import './FloatingHearts.css'

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const initial = Array.from({ length: 15 }, (_, i) => createHeart(i))
    setHearts(initial)

    const interval = setInterval(() => {
      setHearts(prev => {
        const filtered = prev.filter(h => Date.now() - h.created < 8000)
        return [...filtered, createHeart(Date.now())]
      })
    }, 800)

    return () => clearInterval(interval)
  }, [])

  function createHeart(id) {
    const emojis = ['💖', '💕', '💗', '💓', '❤️', '💝', '✨', '🌸', '💫']
    return {
      id,
      x: Math.random() * 100,
      size: Math.random() * 20 + 14,
      duration: Math.random() * 4 + 5,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      created: Date.now(),
      opacity: Math.random() * 0.5 + 0.3,
    }
  }

  return (
    <div className="floating-hearts-container">
      {hearts.map(h => (
        <span
          key={h.id}
          className="floating-heart"
          style={{
            left: `${h.x}%`,
            fontSize: `${h.size}px`,
            animationDuration: `${h.duration}s`,
            opacity: h.opacity,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  )
}
