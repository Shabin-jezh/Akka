import { useEffect, useRef, useState } from 'react'
import './Hero.css'

const CANDLES = Array.from({ length: 24 })

export default function Hero() {
  const [blown, setBlown] = useState(false)
  const [confetti, setConfetti] = useState(false)
  const [age] = useState(24)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(40px)'
    requestAnimationFrame(() => {
      el.style.transition = 'opacity 1.4s ease, transform 1.4s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    })
  }, [])

  const blowCandles = () => {
    if (blown) return
    setBlown(true)
    setTimeout(() => setConfetti(true), 300)
    setTimeout(() => setConfetti(false), 4000)
  }

  return (
    <section className="hero-section">
      <div className="hero-bg-glow" />

      {confetti && <ConfettiBurst />}

      <div className="hero-content">
        <div className="hero-tag dancing">Today is your day ✨</div>

        <h1 ref={titleRef} className="hero-title playfair">
          Happy Birthday
          <span className="hero-title-akka dancing"> Akka <span className="hero-emoji">😘</span></span>
        </h1>

        <p className="hero-subtitle cormorant">
          To the one who is my Akka, my second mom, my best friend, my life's caretaker —<br />
          words will never be enough, but today I try.
        </p>

        <div className="tamil-wish tamil">
          என்னைக்கு நாளும் நீங்கள் தான் Akka — என்னோட Akka <span className="wish-emoji">😘</span>
        </div>

        <div className="cake-wrapper">
          <div className={`cake ${blown ? 'blown' : ''}`} onClick={blowCandles}>
            <div className="cake-top">
              {CANDLES.slice(0, age).map((_, i) => (
                <div key={i} className="candle" style={{ '--i': i } as React.CSSProperties}>
                  {!blown && <div className="flame"><div className="flame-inner" /></div>}
                  <div className="candle-stick" />
                </div>
              ))}
            </div>
            <div className="cake-body">
              <div className="cake-layer layer-top">
                <span className="cake-deco">🌸 Happy Birthday 🌸</span>
              </div>
              <div className="cake-layer layer-mid" />
              <div className="cake-layer layer-bot" />
            </div>
          </div>
          {!blown && (
            <p className="cake-hint dancing">Click the cake to blow the candles! 🎂</p>
          )}
          {blown && (
            <p className="cake-blown dancing">Make a wish Akka! ❤️🤗</p>
          )}
        </div>

        <div className="hero-scroll-hint">
          <span className="scroll-text lato">Scroll to relive our memories</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </div>
    </section>
  )
}

function ConfettiBurst() {
  const items = Array.from({ length: 60 }, (_, i) => i)
  const colors = ['#e8698a', '#f4a7bb', '#d4af7a', '#f0d9b5', '#c0496a', '#ffffff', '#ffe4f0']
  return (
    <div className="confetti-container" aria-hidden="true">
      {items.map(i => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            '--x': `${Math.random() * 200 - 100}vw`,
            '--rot': `${Math.random() * 720}deg`,
            '--delay': `${Math.random() * 0.5}s`,
            '--dur': `${2 + Math.random() * 2}s`,
            background: colors[i % colors.length],
            left: `${Math.random() * 100}vw`,
            width: `${6 + Math.random() * 8}px`,
            height: `${10 + Math.random() * 14}px`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}
