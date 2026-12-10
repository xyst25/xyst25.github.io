import { Fragment, useEffect, useRef } from 'react'
import { gsap } from 'gsap'

// Letters animate one by one, but lines only break between words
const splitText = (text) => text.split(' ').map((word, w) => (
  <Fragment key={w}>
    {w > 0 && ' '}
    <span className="split-word" aria-hidden="true">
      {word.split('').map((char, i) => <span key={i} className="split-char">{char}</span>)}
    </span>
  </Fragment>
))

function Hero({ waypoint, label, reducedMotion }) {
  const heroRef = useRef(null)
  const nameRef = useRef(null)
  const titleRef = useRef(null)
  const locationRef = useRef(null)
  const arrowRef = useRef(null)

  useEffect(() => {
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      const nameChars = nameRef.current?.querySelectorAll('.split-char') || []
      const titleChars = titleRef.current?.querySelectorAll('.split-char') || []
      const locationChars = locationRef.current?.querySelectorAll('.split-char') || []

      const tl = gsap.timeline()

      tl.fromTo(nameChars, 
        { y: '100%', rotationX: -90, opacity: 0 },
        { y: '0%', rotationX: 0, opacity: 1, duration: 1, stagger: 0.05, ease: 'back.out(1.5)' }
      )
      .fromTo(titleChars,
        { y: '100%', rotationX: -90, opacity: 0 },
        { y: '0%', rotationX: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: 'back.out(1.5)' },
        '-=0.5'
      )
      .fromTo(locationChars,
        { y: '100%', rotationX: -90, opacity: 0 },
        { y: '0%', rotationX: 0, opacity: 1, duration: 0.6, stagger: 0.02, ease: 'back.out(1.5)' },
        '-=0.3'
      )
      .fromTo(arrowRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
        '-=0.2'
      )
    }, heroRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const name = "VEDANT TRIVEDI"
  const title = "AI-ASSISTED FRONT-END DEVELOPER"
  const location = "GANDHINAGAR, GUJARAT"

  return (
    <header ref={heroRef} className="hero" role="banner">
      <div className="hero__bg" aria-hidden="true">
        <svg className="hero__grid" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="var(--ink)" stroke-width="0.5" opacity="0.05"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      <div className="hero__content container">
        <div className="hero__waypoint" aria-hidden="true">
          <span className="waypoint-number">{waypoint}</span>
          <span className="label">{label}</span>
        </div>

        <div className="hero__main">
          <h1 className="hero__name" ref={nameRef} aria-label="Vedant Trivedi">
            {splitText(name)}
          </h1>

          <p className="hero__title" ref={titleRef} aria-label="AI-Assisted Front-End Developer">
            {splitText(title)}
          </p>

          <address className="hero__location" ref={locationRef} aria-label="Gandhinagar, Gujarat">
            {splitText(location)}
          </address>
        </div>

        <div className="hero__arrow" ref={arrowRef} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7"/>
          </svg>
          <span className="label">SCROLL TO RIDE</span>
        </div>

        <div className="hero__rule" aria-hidden="true">
          <hr className="ruled-line ruled-line--thick" />
        </div>
      </div>
    </header>
  )
}

export default Hero