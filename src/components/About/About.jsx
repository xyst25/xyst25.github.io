import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

function About({ reducedMotion }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(sectionRef.current.querySelectorAll('.about__row'), 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <div ref={sectionRef} className="about container">
      <div className="about__grid">
        <div className="about__main">
          <div className="about__row">
            <span className="label">STATUS</span>
            <p className="about__text">
              B.Tech IT student at Indus University (class of 2027) who uses AI/LLM tools such as Claude Code to build, debug and structure React applications. Looking for a front-end role with an AI focus.
            </p>
          </div>
          <div className="about__row">
            <span className="label">LOCATION</span>
            <p className="about__text">Gandhinagar, Gujarat</p>
          </div>
          <div className="about__row">
            <span className="label">CONTACT</span>
            <a href="mailto:vedant2250@gmail.com" className="about__link">vedant2250@gmail.com</a>
          </div>
        </div>

        <div className="about__side">
          <div className="about__card">
            <span className="label">CERTIFICATION</span>
            <h3 className="about__card-title">Complete Python Bootcamp</h3>
            <p className="about__card-meta">Udemy · Jose Portilla · 22.5 hours · May 2024</p>
          </div>
          <div className="about__card">
            <span className="label">EDUCATION</span>
            <h3 className="about__card-title">B.Tech Information Technology</h3>
            <p className="about__card-meta">Indus University · Expected 2027</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About