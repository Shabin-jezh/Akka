import { useEffect, useRef, useState } from 'react'
import { memories } from '../data/memories'
import PhotoFrame from './PhotoFrame'
import './Timeline.css'

import p1 from '../assets/Akka/1.jpg'
import p2 from '../assets/Akka/2.jpeg'
import p3 from '../assets/Akka/3.jpeg'
import p4 from '../assets/Akka/4.jpeg'
import p5 from '../assets/Akka/5.jpeg'
import p6 from '../assets/Akka/6.jpeg'
import p7 from '../assets/Akka/7.jpeg'
import p8 from '../assets/Akka/8.jpeg'
import p9 from '../assets/Akka/9.jpeg'
import p10 from '../assets/Akka/10.jpeg'
import p15 from '../assets/Akka/15.jpeg'

// Map memory id → photos to show
const memoryPhotos: Record<number, { src: string; label: string }[]> = {
  1:  [{ src: p1, label: 'First Birthday ✨' }, { src: p2, label: 'Us 🥰' }],
  2:  [{ src: p3, label: 'Kandavilai 🌟' }],
  3:  [{ src: p4, label: '3 Golden Days 🫂' }],
  5:  [{ src: p5, label: 'Office Days 💼' }, { src: p15, label: 'Everyday Magic ✨' }],
  7:  [{ src: p6, label: 'The Perfect Week 🌸' }, { src: p7, label: 'Together 🥰' }],
  9:  [{ src: p8, label: 'Bride to Be 👰' }, { src: p9, label: 'Surprise! 🎉' }],
  10: [{ src: p10, label: 'KitKat Moment 😍' }],
  15: [{ src: p2, label: 'Unbreakable ❤️' }],
}

export default function Timeline() {
  const [activeId, setActiveId] = useState<number | null>(null)
  const cardRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )
    cardRefs.current.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const eras = [...new Set(memories.map(m => m.era))]

  return (
    <section className="timeline-section">
      <div className="timeline-header">
        <div className="section-tag dancing">💕 Our Story</div>
        <h2 className="section-title playfair">
          The Timeline of Us
        </h2>
        <p className="section-subtitle cormorant">
          Every chapter of a story that neither of us planned — but both of us needed.
        </p>
      </div>

      <div className="timeline-eras">
        {eras.map(era => (
          <span key={era} className="era-chip dancing">{era}</span>
        ))}
      </div>

      <div className="timeline-body">
        <div className="timeline-line" />

        {memories.map((memory, idx) => {
          const isLeft = idx % 2 === 0
          const photos = memoryPhotos[memory.id] || []
          return (
            <div
              key={memory.id}
              ref={el => { if (el) cardRefs.current.set(memory.id, el) }}
              className={`timeline-item ${isLeft ? 'left' : 'right'}`}
              onClick={() => setActiveId(activeId === memory.id ? null : memory.id)}
            >
              <div className="timeline-dot" style={{ background: memory.color }}>
                <span>{memory.emoji}</span>
              </div>

              <div className="timeline-card" style={{ '--card-color': memory.color } as React.CSSProperties}>
                <div className="card-era-badge dancing">{memory.era}</div>
                {memory.tag && (
                  <div className="card-tag" style={{ color: memory.color, borderColor: `${memory.color}50` }}>
                    {memory.tag}
                  </div>
                )}
                <div className="card-date cormorant">{memory.date}</div>
                <h3 className="card-title playfair">{memory.title}</h3>

                <div className={`card-story ${activeId === memory.id ? 'expanded' : ''}`}>
                  <p className="cormorant">{memory.story}</p>
                  {memory.highlight && (
                    <div className="card-highlight dancing" style={{ color: memory.color }}>
                      ✨ {memory.highlight}
                    </div>
                  )}
                  {photos.length > 0 && (
                    <div className="card-photos">
                      {photos.map((p, i) => (
                        <PhotoFrame key={i} src={p.src} label={p.label} color={memory.color} size="sm" />
                      ))}
                    </div>
                  )}
                  {photos.length === 0 && (
                    <div className="card-photos">
                      <PhotoFrame label={memory.title} color={memory.color} size="sm" />
                    </div>
                  )}
                </div>

                <button className="card-expand-btn" style={{ color: memory.color }}>
                  {activeId === memory.id ? '▲ Less' : '▼ Read our story'}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="timeline-end">
        <div className="timeline-end-dot">∞</div>
        <p className="dancing timeline-end-text">To be continued… forever 😘🫂❤️</p>
      </div>
    </section>
  )
}
