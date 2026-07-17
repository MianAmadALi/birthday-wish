import { useState, useEffect, useRef } from 'react'
import './App.css'
import LockScreen from './components/LockScreen'
import BirthdayPage from './components/BirthdayPage'

function App() {
  const [unlocked, setUnlocked] = useState(false)

  return (
    <div className="app">
      {!unlocked ? (
        <LockScreen onUnlock={() => setUnlocked(true)} />
      ) : (
        <BirthdayPage />
      )}
    </div>
  )
}

export default App
