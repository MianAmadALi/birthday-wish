import { useEffect, useRef, useState } from 'react'
import './PhotoSection.css'

const memories = [
  {
    id: 0,
    emoji: '🌹',
    title: 'Pehli Baar',
    caption: 'Jab pehli baar mile the — woh lamha hamesha yaad rahega',
    color: '#ff69b4',
    detail: 'Tumse milna zindagi ka sabse khoobsurat waqia tha. Woh muskurahatt, woh aankhein — sab yaad hai mujhe. 💕',
  },
  {
    id: 1,
    emoji: '💑',
    title: 'Saath Mein',
    caption: 'Har khushi, har gham — tum mere saath rahe',
    color: '#9b59b6',
    detail: 'Tumhara saath hona meri taaqat hai. Har pal tumhare saath bitaana chahta hun. Hamesha. 🌸',
  },
  {
    id: 2,
    emoji: '🌙',
    title: 'Raaton Ko',
    caption: 'Late night baatein, jo sirf hum dono jaante hain',
    color: '#3498db',
    detail: 'Wo raatein jo sirf hamare liye thi — baatein, hansi, aur woh sukoon jo sirf tumse milta hai. ✨',
  },
  {
    id: 3,
    emoji: '☀️',
    title: 'Subah Ka Noor',
    caption: 'Tumhari hansi meri subah roshan karti hai',
    color: '#ffd700',
    detail: 'Tumhari hansi duniya ki sabse pyari awaaz hai. Har subah tumhara sochna hi meri dua hai. 💛',
  },
  {
    id: 4,
    emoji: '💌',
    title: 'Unsaid Words',
    caption: 'Jo keh na saka, woh sab tumhare naam',
    color: '#e74c3c',
    detail: 'Kuch alfaaz hote hain jo zuban tak nahi aate — lekin dil mein hamesha rehte hain. Sirf tumhare liye. 💖',
  },
  {
    id: 5,
    emoji: '🎆',
    title: 'Hamesha',
    caption: 'Aaj se agle janm tak — hamesha tumhara',
    color: '#ff6b6b',
    detail: 'Is janm mein nahi, agle janm mein bhi — main tumhara hi rahun ga. Happy Birthday Meri Jaan. 🎂💖',
  },
]

export default function PhotoSection() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // Close on Escape
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const openMemory = memories.find(m => m.id === selected)

  return (
    <section ref={sectionRef} className={`photo-section ${visible ? 'visible' : ''}`}>
      <div className="section-label">🌸 Memories</div>
      <h2 className="section-title">Hamare Lamhe</h2>
      <p className="section-sub">Har card par click karo 💕</p>

      <div className="memories-grid">
        {memories.map((mem, i) => (
          <div
            key={mem.id}
            className={`memory-card ${visible ? 'mem-visible' : ''}`}
            style={{ '--mc': mem.color, animationDelay: `${i * 0.1}s` }}
            onClick={() => setSelected(mem.id)}
          >
            {/* Shimmer */}
            <div className="mem-shimmer" />

            {/* Content */}
            <div className="mem-emoji">{mem.emoji}</div>
            <h4 className="mem-title">{mem.title}</h4>
            <p className="mem-caption">{mem.caption}</p>

            {/* Corner glow */}
            <div className="mem-corner tl" />
            <div className="mem-corner br" />

            {/* Click hint */}
            <div className="mem-click-hint">tap to open ✦</div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {openMemory && (
        <div className="lightbox-overlay" onClick={() => setSelected(null)}>
          <div
            className="lightbox-card"
            style={{ '--lc': openMemory.color }}
            onClick={e => e.stopPropagation()}
          >
            <button className="lb-close" onClick={() => setSelected(null)}>✕</button>

            <div className="lb-emoji-big">{openMemory.emoji}</div>
            <h3 className="lb-title">{openMemory.title}</h3>

            <div className="lb-divider" />

            <p className="lb-caption">"{openMemory.caption}"</p>
            <p className="lb-detail">{openMemory.detail}</p>

            {/* Nav arrows */}
            <div className="lb-nav">
              <button
                className="lb-nav-btn"
                onClick={() => setSelected((selected - 1 + memories.length) % memories.length)}
              >‹</button>
              <span className="lb-counter">{selected + 1} / {memories.length}</span>
              <button
                className="lb-nav-btn"
                onClick={() => setSelected((selected + 1) % memories.length)}
              >›</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
