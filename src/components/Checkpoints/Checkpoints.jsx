import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const CHECKPOINTS = [
  {
    id: 'internship-1',
    type: 'INTERNSHIP',
    number: '01',
    title: 'Web Developer Intern',
    org: 'Dharmakit Networks',
    date: 'December 2025',
    description: 'Front-end tasks and core layout improvements',
    stamp: 'COMPLETED'
  },
  {
    id: 'internship-2',
    type: 'INTERNSHIP',
    number: '02',
    title: 'Web Developer Intern',
    org: 'Uptake Infotech Pvt. Ltd.',
    date: 'June 2025',
    description: 'Web development internship',
    stamp: 'COMPLETED'
  },
  {
    id: 'education-1',
    type: 'EDUCATION',
    number: '03',
    title: 'B.Tech Information Technology',
    org: 'Indus University',
    date: 'Expected 2027',
    description: 'Bachelor of Technology in Information Technology',
    stamp: 'IN PROGRESS'
  },
  {
    id: 'cert-1',
    type: 'CERTIFICATION',
    number: '04',
    title: 'Complete Python Bootcamp',
    org: 'Udemy · Jose Portilla',
    date: 'May 2024',
    description: '22.5 hours',
    stamp: 'CERTIFIED'
  }
]

function Checkpoints({ reducedMotion }) {
  const sectionRef = useRef(null)
  const itemRefs = useRef([])

  useEffect(() => {
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      itemRefs.current.forEach((ref, index) => {
        if (!ref) return
        gsap.fromTo(ref,
          { y: 50, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ref,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const getStampColor = (stamp) => {
    switch (stamp) {
      case 'COMPLETED': return 'var(--signal)'
      case 'CERTIFIED': return 'var(--ink)'
      case 'IN PROGRESS': return 'var(--ink-muted)'
      default: return 'var(--ink)'
    }
  }

  return (
    <div ref={sectionRef} className="checkpoints container">
      <div className="checkpoints__timeline" role="list" aria-label="Career checkpoints">
        {CHECKPOINTS.map((checkpoint, index) => (
          <article
            ref={(el) => itemRefs.current[index] = el}
            key={checkpoint.id}
            className="checkpoint"
            role="listitem"
          >
            <div className="checkpoint__marker" aria-hidden="true">
              <span className="checkpoint__number">{checkpoint.number}</span>
              <div className="checkpoint__line" />
            </div>
            <div className="checkpoint__content">
              <header className="checkpoint__header">
                <span className="label">{checkpoint.type}</span>
                <span className="checkpoint__stamp" style={{ borderColor: getStampColor(checkpoint.stamp), color: getStampColor(checkpoint.stamp) }}>
                  {checkpoint.stamp}
                </span>
              </header>
              <h3 className="checkpoint__title">{checkpoint.title}</h3>
              <p className="checkpoint__org">{checkpoint.org}</p>
              <p className="checkpoint__date">{checkpoint.date}</p>
              <p className="checkpoint__description">{checkpoint.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Checkpoints