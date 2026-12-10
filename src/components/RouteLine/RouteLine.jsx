import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

function RouteLine({ progress, reducedMotion }) {
  const svgRef = useRef(null)
  const pathRef = useRef(null)
  const lengthRef = useRef(0)

  useEffect(() => {
    if (reducedMotion) return

    const path = pathRef.current
    if (!path) return

    lengthRef.current = path.getTotalLength()

    path.style.strokeDasharray = lengthRef.current
    path.style.strokeDashoffset = lengthRef.current

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5
        }
      })
    }, svgRef)

    return () => ctx.revert()
  }, [reducedMotion])

  useEffect(() => {
    if (reducedMotion && pathRef.current) {
      pathRef.current.style.strokeDashoffset = lengthRef.current * (1 - progress)
    }
  }, [progress, reducedMotion])

  return (
    <svg
      ref={svgRef}
      className="route-line"
      viewBox="0 0 100 10000"
      preserveAspectRatio="none"
      aria-hidden="true"
      role="img"
      aria-label="Route progress line"
    >
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="var(--signal)" />
        </marker>
      </defs>
      <path
        ref={pathRef}
        d="M50,50 C50,1000 50,3000 50,5000 C50,7000 50,9000 50,9950"
        fill="none"
        stroke="var(--ink)"
        stroke-width="1.5"
        stroke-linecap="round"
        marker-end="url(#arrowhead)"
        style={{ opacity: 0.3 }}
      />
      <path
        d="M50,50 C50,1000 50,3000 50,5000 C50,7000 50,9000 50,9950"
        fill="none"
        stroke="var(--signal)"
        stroke-width="2"
        stroke-linecap="round"
        marker-end="url(#arrowhead)"
      />
      <circle
        className="route-line__marker"
        cx="50"
        cy="50"
        r="6"
        fill="var(--signal)"
        stroke="var(--paper)"
        stroke-width="2"
      />
    </svg>
  )
}

export default RouteLine