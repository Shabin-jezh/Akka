import { useEffect, useRef } from 'react'
import PhotoFrame from './PhotoFrame'
import './LetterSection.css'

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
import akka1 from '../assets/Akka/Akka1.jpeg'
import akka2 from '../assets/Akka/Akka2.jpeg'
import akka3 from '../assets/Akka/Akka3.jpeg'
import sgt from '../assets/Akka/sgt.jpeg'

const allPhotos = [
  { src: p1,    label: 'First Meeting ✨',       color: '#e8698a', size: 'md' as const },
  { src: p2,    label: 'Us 🥰',                  color: '#d4af7a', size: 'lg' as const },
  { src: p3,    label: 'Kandavilai 🌟',           color: '#c0496a', size: 'md' as const },
  { src: p4,    label: '3 Golden Days 🫂',         color: '#e8698a', size: 'md' as const },
  { src: p5,    label: 'Office Days 💼',           color: '#d4af7a', size: 'md' as const },
  { src: p6,    label: 'The Perfect Week 🌸',      color: '#c0496a', size: 'lg' as const },
  { src: p7,    label: 'Together 🥰',              color: '#e8698a', size: 'md' as const },
  { src: p8,    label: 'Bride to Be 👰',           color: '#d4af7a', size: 'md' as const },
  { src: p9,    label: 'Surprise! 🎉',             color: '#c0496a', size: 'md' as const },
  { src: p10,   label: 'KitKat Moment 😍',         color: '#e8698a', size: 'lg' as const },
  { src: p15,   label: 'Everyday Magic ✨',        color: '#d4af7a', size: 'md' as const },
  { src: akka1, label: 'My Akka 😘',              color: '#e8698a', size: 'lg' as const },
  { src: akka2, label: 'Always ❤️',               color: '#c0496a', size: 'md' as const },
  { src: akka3, label: 'Forever 🫂',              color: '#d4af7a', size: 'md' as const },
  { src: sgt,   label: 'Our Memory 🌸',            color: '#e8698a', size: 'md' as const },
]

export default function LetterSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="letter-section" ref={sectionRef}>
      <div className="letter-glow" />
      <div className="letter-content">
        <div className="section-tag dancing">💌 From the heart</div>
        <h2 className="section-title playfair">A Letter to My Akka</h2>

        <div className="letter-paper">
          <div className="letter-lines" aria-hidden="true" />
          <div className="letter-body cormorant">
            <p className="letter-opening dancing">Dear Akka, 😘</p>

            <p>
              No words can define what you are to me. I've tried a hundred times, and every time
              language falls short. So today, on your birthday, let me try one more time —
              not to define, but just to remind you.
            </p>

            <p>
              You are not only my Akka. Even though I'm not your blooded thambi,
              you take care of me like your own. You expect me in all your good moments and bad moments.
              And I want to be there — always. <span className="emoji-inline">🤗</span>
            </p>

            <p>
              Akka, you are my second mom. My best friend. My life's caretaker.
              I have noticed how everyone's face changes when we are together —
              the possessiveness, the cousins, everyone knowing that we know everything about each other.
              <span className="emoji-inline"> 😍</span>
            </p>

            <p>
              We never expected we would become like this. We never expected this togetherness.
              From that first birthday we shared space in without knowing each other, to now —
              talking most days, being in each other's every phase. It is the most beautiful
              coincidence life gave me. <span className="emoji-inline">❤️</span>
            </p>

            <p>
              I still remember that Thursday when I left. My eyes were full of water.
              I was playing that one song on loop all night. I've forgotten which song it was —
              but one day, Akka, I will remember it and I will get it to you.
              <span className="emoji-inline"> 🥰</span>
            </p>

            <p>
              We still don't have a single photo together — all we have are AI-generated or
              cropped from group photos. <span className="emoji-inline">😄</span> One day, Akka —
              we will take a photo together and frame it. That frame will sit somewhere special.
              I promise you that.
            </p>

            <p>
              And Akka — no one can replace you. Not in any situation.
              Even if she says anything about you, I will never leave you.
              We will grow together. No one can stop us.
              <span className="emoji-inline"> 😘🫂</span>
            </p>

            <p className="letter-tamil tamil">
              என்னைக்கு நாளும் நீங்கள் தான் Akka — என்னோட Akka 🥰
            </p>

            <p className="letter-closing dancing">
              With all my heart, always — <br />
              உங்கள் தம்பி ❤️
            </p>
          </div>
        </div>

        <div className="photo-wall">
          <h3 className="photo-wall-title dancing">Our Photo Wall 📸</h3>
          <p className="photo-wall-sub cormorant">
            Every frame, a memory. Every memory, a treasure. 🥰
          </p>
          <div className="photo-grid">
            {allPhotos.map((p, i) => (
              <PhotoFrame key={i} src={p.src} label={p.label} color={p.color} size={p.size} />
            ))}
          </div>
          <p className="photo-wall-promise dancing">
            "One day we have to take a photo together and frame it" — I'm holding you to that promise 😘
          </p>
        </div>
      </div>
    </section>
  )
}
