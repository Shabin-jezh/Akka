import { useState } from 'react'
import './PhotoFrame.css'

interface PhotoFrameProps {
  label?: string
  color?: string
  size?: 'sm' | 'md' | 'lg'
  src?: string
}

export default function PhotoFrame({ label, color = '#e8698a', size = 'md', src }: PhotoFrameProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`photo-frame photo-frame--${size} ${hovered ? 'hovered' : ''}`}
      style={{ '--frame-color': color } as React.CSSProperties}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="photo-frame-inner">
        {src ? (
          <img src={src} alt={label || 'Memory'} className="photo-real" />
        ) : (
          <div className="photo-placeholder">
            <div className="photo-icon">📸</div>
            <div className="photo-label dancing">{label || 'Our Memory'}</div>
            <div className="photo-sublabel">Photo coming soon ✨</div>
          </div>
        )}
        {label && src && (
          <div className="photo-caption dancing">{label}</div>
        )}
        <div className="photo-tape photo-tape-tl" />
        <div className="photo-tape photo-tape-tr" />
      </div>
    </div>
  )
}
