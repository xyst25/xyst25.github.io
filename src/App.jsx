import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './components/Hero/Hero'
import RouteLine from './components/RouteLine/RouteLine'
import Odometer from './components/Odometer/Odometer'
import About from './components/About/About'
import ResumeBuilder from './components/ResumeBuilder/ResumeBuilder'
import RiderPro from './components/RiderPro/RiderPro'
import Skills from './components/Skills/Skills'
import Checkpoints from './components/Checkpoints/Checkpoints'
import Footer from './components/Footer/Footer'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const sections = [
  { id: 'hero', label: 'START', waypoint: '00' },
  { id: 'about', label: 'PROFILE', waypoint: '01' },
  { id: 'resume-builder', label: 'RESUME BUILDER', waypoint: '02' },
  { id: 'riderpro', label: 'RIDERPRO', waypoint: '03' },
  { id: 'skills', label: 'GEAR LIST', waypoint: '04' },
  { id: 'checkpoints', label: 'CHECKPOINTS', waypoint: '05' },
  { id: 'contact', label: 'FINISH', waypoint: '06' }
]

function App() {
  const [currentWaypoint, setCurrentWaypoint] = useState(0)
  const [showNav, setShowNav] = useState(false)
  const sectionRefs = useRef({})
  const scrollProgress = useRef(0)
  const routeLineRef = useRef(null)
  const reducedMotion = useRef(false)

  useEffect(() => {
    reducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e) => { reducedMotion.current = e.matches }
    mediaQuery.addEventListener('change', handler)
    
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      sections.forEach((section, index) => {
        const el = sectionRefs.current[section.id]
        if (!el) return

        ScrollTrigger.create({
          trigger: el,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setCurrentWaypoint(index),
          onEnterBack: () => setCurrentWaypoint(index),
          onLeave: () => {
            if (index < sections.length - 1) setCurrentWaypoint(index + 1)
          },
          onLeaveBack: () => {
            if (index > 0) setCurrentWaypoint(index - 1)
          }
        })
      })

      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          scrollProgress.current = self.progress
        }
      })
    })

    return () => ctx.revert()
  }, [])

  const scrollToSection = (index) => {
    const section = sections[index]
    const el = sectionRefs.current[section.id]
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion.current ? 'auto' : 'smooth' })
      setShowNav(false)
    }
  }

  return (
    <div className="app">
      <RouteLine ref={routeLineRef} progress={scrollProgress.current} reducedMotion={reducedMotion.current} />
      
      <Odometer
        progress={scrollProgress.current}
        currentWaypoint={currentWaypoint}
        waypointData={sections[currentWaypoint]}
        showNav={showNav}
        onToggleNav={() => setShowNav(!showNav)}
        onNavigate={scrollToSection}
        sections={sections}
        reducedMotion={reducedMotion.current}
      />

      <main className="main-content">
        <section id="hero" ref={(el) => sectionRefs.current.hero = el} className="section section--hero" aria-labelledby="hero-heading">
          <Hero waypoint="00" label="START" reducedMotion={reducedMotion.current} />
        </section>

        <section id="about" ref={(el) => sectionRefs.current.about = el} className="section section--about" aria-labelledby="about-heading">
          <div className="section-header">
            <span className="waypoint-number" aria-hidden="true">01</span>
            <div>
              <span className="label">WAYPOINT 01</span>
              <h2 id="about-heading" className="section-title">PROFILE</h2>
            </div>
          </div>
          <About />
        </section>

        <section id="resume-builder" ref={(el) => sectionRefs.current['resume-builder'] = el} className="section section--project" aria-labelledby="resume-heading">
          <div className="section-header">
            <span className="waypoint-number" aria-hidden="true">02</span>
            <div>
              <span className="label">WAYPOINT 02</span>
              <h2 id="resume-heading" className="section-title">RESUME BUILDER</h2>
            </div>
          </div>
          <ResumeBuilder />
        </section>

        <section id="riderpro" ref={(el) => sectionRefs.current.riderpro = el} className="section section--project" aria-labelledby="riderpro-heading">
          <div className="section-header">
            <span className="waypoint-number" aria-hidden="true">03</span>
            <div>
              <span className="label">WAYPOINT 03</span>
              <h2 id="riderpro-heading" className="section-title">RIDERPRO</h2>
            </div>
          </div>
          <RiderPro />
        </section>

        <section id="skills" ref={(el) => sectionRefs.current.skills = el} className="section section--skills" aria-labelledby="skills-heading">
          <div className="section-header">
            <span className="waypoint-number" aria-hidden="true">04</span>
            <div>
              <span className="label">WAYPOINT 04</span>
              <h2 id="skills-heading" className="section-title">GEAR LIST</h2>
            </div>
          </div>
          <Skills />
        </section>

        <section id="checkpoints" ref={(el) => sectionRefs.current.checkpoints = el} className="section section--checkpoints" aria-labelledby="checkpoints-heading">
          <div className="section-header">
            <span className="waypoint-number" aria-hidden="true">05</span>
            <div>
              <span className="label">WAYPOINT 05</span>
              <h2 id="checkpoints-heading" className="section-title">CHECKPOINTS</h2>
            </div>
          </div>
          <Checkpoints />
        </section>

        <section id="contact" ref={(el) => sectionRefs.current.contact = el} className="section section--contact" aria-labelledby="contact-heading">
          <div className="section-header">
            <span className="waypoint-number" aria-hidden="true">06</span>
            <div>
              <span className="label">WAYPOINT 06</span>
              <h2 id="contact-heading" className="section-title">FINISH</h2>
            </div>
          </div>
          <Footer />
        </section>
      </main>
    </div>
  )
}

export default App