import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const RIDERS = [
  { id: 1, name: 'ALPHA', color: '#FF4F00', x: 120, y: 380 },
  { id: 2, name: 'BRAVO', color: '#161616', x: 140, y: 400 },
  { id: 3, name: 'CHARLIE', color: '#4a4a4a', x: 100, y: 400 },
  { id: 4, name: 'DELTA', color: '#6b6b6b', x: 130, y: 420 },
  { id: 5, name: 'ECHO', color: '#8c8c8c', x: 110, y: 420 },
]

const POIS = [
  { type: 'fuel', x: 300, y: 200, label: 'FUEL' },
  { type: 'fuel', x: 550, y: 500, label: 'FUEL' },
  { type: 'food', x: 180, y: 150, label: 'FOOD' },
  { type: 'food', x: 480, y: 320, label: 'FOOD' },
  { type: 'stay', x: 400, y: 100, label: 'STAY' },
  { type: 'stay', x: 250, y: 500, label: 'STAY' },
]

const ROUTE_POINTS = [
  { x: 120, y: 380 }, { x: 150, y: 350 }, { x: 180, y: 320 }, { x: 200, y: 280 },
  { x: 230, y: 240 }, { x: 270, y: 210 }, { x: 300, y: 200 }, { x: 340, y: 220 },
  { x: 380, y: 250 }, { x: 420, y: 290 }, { x: 460, y: 320 }, { x: 480, y: 320 },
  { x: 500, y: 340 }, { x: 530, y: 380 }, { x: 550, y: 420 }, { x: 560, y: 480 },
  { x: 550, y: 500 }, { x: 520, y: 530 }, { x: 480, y: 550 }, { x: 430, y: 560 },
]

function createRoutePath(points) {
  if (points.length < 2) return ''
  let path = `M${points[0].x},${points[0].y}`
  for (let i = 1; i < points.length; i++) {
    const p = points[i]
    const prev = points[i - 1]
    const cpX = (prev.x + p.x) / 2
    const cpY = (prev.y + p.y) / 2
    path += ` Q${cpX},${cpY} ${p.x},${p.y}`
  }
  return path
}

const ROUTE_PATH = createRoutePath(ROUTE_POINTS)
const ROUTE_LENGTH = 1800

function RiderPro({ reducedMotion }) {
  const sectionRef = useRef(null)
  const svgRef = useRef(null)
  const [activeFilter, setActiveFilter] = useState('all')
  const [animationId, setAnimationId] = useState(null)
  const riderPositions = useRef(RIDERS.map(r => ({ ...r, progress: 0, offset: Math.random() * 100 })))

  useEffect(() => {
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(sectionRef.current.querySelectorAll('.riderpro__row'), 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  useEffect(() => {
    if (reducedMotion) return

    const animate = () => {
      riderPositions.current = riderPositions.current.map(rider => {
        const newProgress = (rider.progress + 0.15 + Math.random() * 0.1) % 100
        return { ...rider, progress: newProgress }
      })
      setAnimationId(requestAnimationFrame(animate))
    }

    animate()
    return () => cancelAnimationFrame(animationId)
  }, [reducedMotion])

  const getPointOnPath = (progress) => {
    const distance = (progress / 100) * ROUTE_LENGTH
    const point = svgRef.current?.getPointAtLength?.(distance)
    if (point) return { x: point.x, y: point.y }
    
    const index = Math.floor((progress / 100) * (ROUTE_POINTS.length - 1))
    const nextIndex = Math.min(index + 1, ROUTE_POINTS.length - 1)
    const t = (progress / 100) * (ROUTE_POINTS.length - 1) - index
    const p1 = ROUTE_POINTS[index]
    const p2 = ROUTE_POINTS[nextIndex]
    return {
      x: p1.x + (p2.x - p1.x) * t,
      y: p1.y + (p2.y - p1.y) * t
    }
  }

  const filteredPOIs = activeFilter === 'all' 
    ? POIS 
    : POIS.filter(poi => poi.type === activeFilter)

  return (
    <div ref={sectionRef} className="riderpro container">
      <div className="riderpro__header">
        <div className="riderpro__row">
          <span className="label">TYPE</span>
          <h3 className="riderpro__project-title">MOBILE PROTOTYPE (EXPO)</h3>
        </div>
        <div className="riderpro__row">
          <span className="label">STATUS</span>
          <span className="riderpro__badge">SIMULATED DEMO</span>
        </div>
      </div>

      <div className="riderpro__filters" role="group" aria-label="Filter points of interest">
        <button
          className={`riderpro__filter ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
          aria-pressed={activeFilter === 'all'}
        >
          ALL
        </button>
        <button
          className={`riderpro__filter ${activeFilter === 'fuel' ? 'active' : ''}`}
          onClick={() => setActiveFilter('fuel')}
          aria-pressed={activeFilter === 'fuel'}
        >
          FUEL
        </button>
        <button
          className={`riderpro__filter ${activeFilter === 'food' ? 'active' : ''}`}
          onClick={() => setActiveFilter('food')}
          aria-pressed={activeFilter === 'food'}
        >
          FOOD
        </button>
        <button
          className={`riderpro__filter ${activeFilter === 'stay' ? 'active' : ''}`}
          onClick={() => setActiveFilter('stay')}
          aria-pressed={activeFilter === 'stay'}
        >
          STAY
        </button>
      </div>

      <div className="riderpro__map-wrapper">
        <svg
          ref={svgRef}
          className="riderpro__map"
          viewBox="0 0 640 640"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="RiderPro simulated map with route and points of interest"
        >
          <defs>
            <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--ink)" stroke-width="0.5" opacity="0.08"/>
            </pattern>
            <marker id="rider-arrow" markerWidth="8" markerHeight="6" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L8,3 Z" fill="currentColor" />
            </marker>
          </defs>

          <rect width="100%" height="100%" fill="url(#map-grid)" />
          
          <path
            className="riderpro__route"
            d={ROUTE_PATH}
            fill="none"
            stroke="var(--ink)"
            stroke-width="2"
            stroke-dasharray="8 6"
            stroke-linecap="round"
            opacity="0.3"
          />
          
          <path
            className="riderpro__route-progress"
            d={ROUTE_PATH}
            fill="none"
            stroke="var(--signal)"
            stroke-width="3"
            stroke-linecap="round"
            stroke-dasharray={ROUTE_LENGTH}
            stroke-dashoffset={ROUTE_LENGTH * 0.65}
            opacity="0.6"
          />

          {filteredPOIs.map((poi, i) => (
            <g key={i} className="riderpro__poi" transform={`translate(${poi.x}, ${poi.y})`}>
              <circle r="8" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5" />
              <circle r="4" fill={poi.type === 'fuel' ? '#FF4F00' : poi.type === 'food' ? '#161616' : '#4a4a4a'} />
              <text x="14" y="4" font-family="var(--font-mono)" font-size="8" fill="var(--ink)" font-weight="500">
                {poi.label}
              </text>
            </g>
          ))}

          {riderPositions.current.map((rider, i) => {
            const pos = getPointOnPath(rider.progress)
            const nextPos = getPointOnPath((rider.progress + 1) % 100)
            const angle = Math.atan2(nextPos.y - pos.y, nextPos.x - pos.x) * 180 / Math.PI
            return (
              <g key={rider.id} className="riderpro__rider" transform={`translate(${pos.x}, ${pos.y}) rotate(${angle})`}>
                <circle r="6" fill={rider.color} stroke="var(--paper)" stroke-width="2" />
                <circle r="3" fill="var(--paper)" opacity="0.8" />
                <text x="10" y="4" font-family="var(--font-mono)" font-size="7" fill="var(--ink)" font-weight="600">
                  {rider.name}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="riderpro__legend">
          <div className="riderpro__legend-item">
            <span className="riderpro__legend-dot" style={{ background: 'var(--signal)' }} />
            <span className="label">ACTIVE ROUTE</span>
          </div>
          <div className="riderpro__legend-item">
            <span className="riderpro__legend-dot" style={{ background: 'var(--ink)', opacity: 0.3 }} />
            <span className="label">PLANNED ROUTE</span>
          </div>
          <div className="riderpro__legend-item">
            <span className="riderpro__legend-dot" style={{ background: '#FF4F00' }} />
            <span className="label">FUEL</span>
          </div>
          <div className="riderpro__legend-item">
            <span className="riderpro__legend-dot" style={{ background: '#161616' }} />
            <span className="label">FOOD</span>
          </div>
          <div className="riderpro__legend-item">
            <span className="riderpro__legend-dot" style={{ background: '#4a4a4a' }} />
            <span className="label">STAY</span>
          </div>
        </div>
      </div>

      <div className="riderpro__tech">
        <span className="label">STACK</span>
        <ul className="riderpro__stack">
          <li>Expo</li>
          <li>JavaScript (ES6+)</li>
          <li>JSON</li>
          <li>React Native Components</li>
        </ul>
      </div>
    </div>
  )
}

export default RiderPro