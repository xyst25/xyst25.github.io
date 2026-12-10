import { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'

function Odometer({ progress, currentWaypoint, waypointData, showNav, onToggleNav, onNavigate, sections, reducedMotion }) {
  const [navOpen, setNavOpen] = useState(showNav)
  const buttonRef = useRef(null)
  const panelRef = useRef(null)
  const progressRef = useRef(null)
  const numbersRef = useRef(null)

  useEffect(() => {
    setNavOpen(showNav)
  }, [showNav])

  useEffect(() => {
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        strokeDashoffset: 283 * (1 - progress),
        ease: 'none',
        duration: 0.3
      })

      if (numbersRef.current) {
        gsap.to(numbersRef.current, {
          y: `-${currentWaypoint * 100}%`,
          ease: 'power2.out',
          duration: 0.4
        })
      }
    }, buttonRef)

    return () => ctx.revert()
  }, [progress, currentWaypoint, reducedMotion])

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setNavOpen(false)
      onToggleNav()
      buttonRef.current?.focus()
    }
    if (e.key === 'ArrowDown' && navOpen) {
      e.preventDefault()
      const next = Math.min(currentWaypoint + 1, sections.length - 1)
      onNavigate(next)
    }
    if (e.key === 'ArrowUp' && navOpen) {
      e.preventDefault()
      const prev = Math.max(currentWaypoint - 1, 0)
      onNavigate(prev)
    }
    if (e.key === 'Enter' && navOpen) {
      const target = e.target.closest('[data-waypoint]')
      if (target) {
        const index = parseInt(target.dataset.waypoint, 10)
        onNavigate(index)
      }
    }
  }

  useEffect(() => {
    if (navOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [navOpen])

  const percentage = Math.round(progress * 100)

  return (
    <>
      <button
        ref={buttonRef}
        className="odometer"
        onClick={() => { setNavOpen(!navOpen); onToggleNav() }}
        aria-label={`Navigation: ${percentage}% complete, Waypoint ${waypointData.waypoint} ${waypointData.label}`}
        aria-expanded={navOpen}
        aria-haspopup="dialog"
        aria-controls="odometer-panel"
      >
        <svg className="odometer__dial" viewBox="0 0 48 48" aria-hidden="true">
          <circle className="odometer__track" cx="24" cy="24" r="21" fill="none" stroke="var(--ink)" stroke-width="2" opacity="0.2" />
          <circle
            ref={progressRef}
            className="odometer__progress"
            cx="24"
            cy="24"
            r="21"
            fill="none"
            stroke="var(--signal)"
            stroke-width="3"
            stroke-linecap="round"
            stroke-dasharray="283"
            stroke-dashoffset="283"
            transform="rotate(-90 24 24)"
            style={{ transition: 'stroke-dashoffset 0.3s ease' }}
          />
        </svg>
        <div className="odometer__readout" aria-hidden="true">
          <div className="odometer__numbers" ref={numbersRef} style={{ transform: `translateY(-${currentWaypoint * 100}%)` }}>
            {sections.map((s, i) => (
              <span key={s.id} className={`odometer__number ${i === currentWaypoint ? 'active' : ''}`}>
                {s.waypoint}
              </span>
            ))}
          </div>
          <span className="odometer__percent">{percentage}%</span>
        </div>
        <span className="odometer__label label">{waypointData.label}</span>
        <span className="odometer__chevron" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {navOpen && (
        <div
          ref={panelRef}
          id="odometer-panel"
          className="odometer__panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="odometer-panel-title"
        >
          <div className="odometer__panel-backdrop" onClick={() => { setNavOpen(false); onToggleNav() }} />
          <div className="odometer__panel-content">
            <header className="odometer__panel-header">
              <h3 id="odometer-panel-title" className="section-title">NAVIGATION</h3>
              <button
                className="odometer__close"
                onClick={() => { setNavOpen(false); onToggleNav() }}
                aria-label="Close navigation"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </header>
            <nav className="odometer__nav">
              <ul role="listbox" aria-label="Waypoints">
                {sections.map((section, index) => (
                  <li key={section.id} role="option" aria-selected={index === currentWaypoint}>
                    <button
                      data-waypoint={index}
                      className={`odometer__nav-item ${index === currentWaypoint ? 'active' : ''}`}
                      onClick={() => onNavigate(index)}
                    >
                      <span className="odometer__nav-number">{section.waypoint}</span>
                      <span className="odometer__nav-label">{section.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <footer className="odometer__panel-footer">
              <div className="odometer__progress-bar" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
                <div className="odometer__progress-fill" style={{ width: `${percentage}%` }} />
              </div>
              <span className="label">ROUTE PROGRESS: {percentage}%</span>
            </footer>
          </div>
        </div>
      )}
    </>
  )
}

export default Odometer