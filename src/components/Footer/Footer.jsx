import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

function Footer({ reducedMotion }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(sectionRef.current.querySelectorAll('.footer__row'), 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <footer ref={sectionRef} className="footer container" role="contentinfo">
      <div className="footer__main">
        <div className="footer__row">
          <span className="label">CONTACT</span>
          <a href="mailto:vedant2250@gmail.com" className="footer__email">vedant2250@gmail.com</a>
        </div>
        <div className="footer__row">
          <span className="label">LOCATION</span>
          <address className="footer__address">Gandhinagar, Gujarat</address>
        </div>
        <div className="footer__row">
          <span className="label">AVAILABILITY</span>
          <p className="footer__text">Open to front-end roles with AI focus</p>
        </div>
      </div>

      <div className="footer__divider" aria-hidden="true">
        <hr className="ruled-line ruled-line--thick" />
      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">
          Built with React, Vite, GSAP & AI assistance. No frameworks harmed.
        </p>
        <p className="footer__credit">
          <span className="label">ROADBOOK v1.0</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer