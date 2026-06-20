import { useEffect, useRef } from 'react'
import './FloatingParticles.css'

const EMOJIS = ['😘', '🫂', '😍', '❤️', '🥰', '🤗', '✨', '🌸', '💕', '⭐']

export default function FloatingParticles() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const particles: HTMLSpanElement[] = []

    const spawn = () => {
      const el = document.createElement('span')
      el.className = 'particle'
      const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
      el.textContent = emoji
      const size = 14 + Math.random() * 18
      el.style.fontSize = `${size}px`
      el.style.left = `${Math.random() * 100}vw`
      el.style.animationDuration = `${8 + Math.random() * 12}s`
      el.style.animationDelay = `${Math.random() * 4}s`
      el.style.opacity = `${0.15 + Math.random() * 0.35}`
      container.appendChild(el)
      particles.push(el)
      setTimeout(() => {
        el.remove()
        const idx = particles.indexOf(el)
        if (idx > -1) particles.splice(idx, 1)
      }, 22000)
    }

    const interval = setInterval(spawn, 1200)
    for (let i = 0; i < 10; i++) setTimeout(spawn, i * 300)

    return () => {
      clearInterval(interval)
      particles.forEach(p => p.remove())
    }
  }, [])

  return <div ref={containerRef} className="particles-container" aria-hidden="true" />
}
