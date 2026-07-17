import { useEffect, useRef, useState } from 'react'
import './MessageSection.css'

const notes = [
  {
    id: 0,
    from: 'Tumhara',
    title: 'Meri Pyari Jaan 💖',
    preview: 'Ek khaas paigham sirf tumhare liye...',
    message: `Aaj tera janam din hai, aur main chahta hun ke tu jaane ke tu meri zindagi ka sabse khoobsurat hissa hai.

Teri muskurahatt mere liye sab kuch hai. Tum jo bhi ho, jo bhi karo — mujhe tumse pyaar hai.

Allah tumhe khushiyan de, sehat de, kamiyabi de. Tumhari har dua qubool ho. 🌹

Hamesha tumhara, hamesha saath. 💕`,
    color: '#ff69b4',
    stamp: '💌',
  },
  {
    id: 1,
    from: 'Dil Se',
    title: 'Meri Tamana ✨',
    preview: 'Tumhare liye dua aur pyaar...',
    message: `Tumhari zindagi phoolon ki tarah mehke aur chamkti rahe hamesha.

Is dunya mein bahut log hain, lekin tum meri nazar mein sab se alag ho. Tumhara hona meri duniya ko roshan karta hai — har roz, har lamha. 🌸

Chahe koi bhi waqt aye, main tumhare saath hun. Tumhari tamam khwahishaat poori hon.

Happy Birthday meri jaan — tum deserve karti ho duniya ki tamam khushiyan! 🎂💖`,
    color: '#9b59b6',
    stamp: '💝',
  },
]

export default function MessageSection() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleOpen = (id) => setOpenId(id)
  const handleClose = () => setOpenId(null)

  const openNote = notes.find(n => n.id === openId)

  return (
    <section ref={sectionRef} className={`message-section ${visible ? 'visible' : ''}`}>
      <div className="section-label">💌 Love Notes</div>
      <h2 className="section-title">Dil Ki Baat</h2>

      <div className="envelopes-row">
        {notes.map((note, i) => (
          <div
            key={note.id}
            className={`envelope-card ${visible ? 'card-visible' : ''}`}
            style={{ '--ec': note.color, animationDelay: `${i * 0.2}s` }}
            onClick={() => handleOpen(note.id)}
          >
            {/* Envelope flap */}
            <div className="env-flap">
              <div className="env-flap-inner" />
            </div>

            {/* Envelope body */}
            <div className="env-body">
              <div className="env-stamp">{note.stamp}</div>
              <div className="env-lines">
                <div className="env-line" />
                <div className="env-line short" />
              </div>
              <div className="env-to">To: Meri Jaan 💕</div>
              <div className="env-from">From: {note.from}</div>
            </div>

            {/* Bottom fold lines */}
            <div className="env-fold-left" />
            <div className="env-fold-right" />

            <div className="env-label">
              <span>{note.title}</span>
              <span className="env-open-hint">Click to open 💕</span>
            </div>
          </div>
        ))}
      </div>

      {/* Full-screen letter modal */}
      {openNote && (
        <div className="letter-overlay" onClick={handleClose}>
          <div className="letter-modal" onClick={e => e.stopPropagation()}>
            <button className="letter-close" onClick={handleClose}>✕</button>

            <div className="letter-header" style={{ '--lc': openNote.color }}>
              <div className="letter-stamp-big">{openNote.stamp}</div>
              <h3 className="letter-title">{openNote.title}</h3>
              <div className="letter-divider" />
            </div>

            <div className="letter-body">
              {openNote.message.split('\n\n').map((para, i) => (
                <p key={i} className="letter-para">{para}</p>
              ))}
            </div>

            <div className="letter-footer">
              <span className="letter-seal">𓆩❤︎𓆪</span>
              <span className="letter-footer-text">With all my love 💖</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
