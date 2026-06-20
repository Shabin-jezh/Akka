import { useEffect, useRef, useState } from 'react'
import Hero from './components/Hero'
import Timeline from './components/Timeline'
import LetterSection from './components/LetterSection'
import Footer from './components/Footer'
import FloatingParticles from './components/FloatingParticles'
import bgMusic from './assets/Akka/Happy Birthday (Background Score).mp3'
import './App.css'

function App() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    // Try autoplay on first user interaction (browsers block autoplay without interaction)
    const tryPlay = () => {
      audio.play().then(() => setPlaying(true)).catch(() => {})
    }

    // Try immediately (works if browser allows)
    tryPlay()

    // Fallback: play on first interaction anywhere on page
    const onInteract = () => {
      tryPlay()
      window.removeEventListener('click', onInteract)
      window.removeEventListener('keydown', onInteract)
      window.removeEventListener('touchstart', onInteract)
    }
    window.addEventListener('click', onInteract)
    window.addEventListener('keydown', onInteract)
    window.addEventListener('touchstart', onInteract)

    return () => {
      window.removeEventListener('click', onInteract)
      window.removeEventListener('keydown', onInteract)
      window.removeEventListener('touchstart', onInteract)
    }
  }, [])

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return
    if (!playing) {
      audio.play().then(() => setPlaying(true)).catch(() => {})
      setMuted(false)
    } else {
      audio.muted = !audio.muted
      setMuted(audio.muted)
    }
  }

  return (
    <div className="app">
      <audio ref={audioRef} src={bgMusic} loop autoPlay />

      {/* Music toggle button */}
      <button
        className="music-btn"
        onClick={toggleMute}
        title={muted ? 'Unmute music' : 'Mute music'}
        aria-label={muted ? 'Unmute music' : 'Mute music'}
      >
        <span className="music-icon">{muted ? '🔇' : '🎵'}</span>
        <span className="music-label dancing">{muted ? 'Unmute' : 'Playing'}</span>
      </button>

      <FloatingParticles />
      <Hero />
      <Timeline />
      <LetterSection />
      <Footer />
    </div>
  )
}

export default App
