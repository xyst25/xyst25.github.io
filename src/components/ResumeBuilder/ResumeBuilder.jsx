import { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const TEMPLATES = {
  classic: {
    name: 'CLASSIC',
    render: (data) => `
      <div class="resume-preview resume-preview--classic">
        <header class="resume-preview__header">
          <h1 class="resume-preview__name">${data.name || 'YOUR NAME'}</h1>
          <p class="resume-preview__role">${data.role || 'YOUR ROLE'}</p>
        </header>
        <hr class="ruled-line ruled-line--thick" />
        <section class="resume-preview__section">
          <h2 class="resume-preview__section-title">SUMMARY</h2>
          <p>AI-assisted front-end developer specializing in React, Vite, and modern JavaScript. Leveraging LLM tools to accelerate development workflows and optimize code quality.</p>
        </section>
        <section class="resume-preview__section">
          <h2 class="resume-preview__section-title">SKILLS</h2>
          <div class="resume-preview__skills">
            <span>React</span><span>Vite</span><span>JavaScript (ES6+)</span><span>HTML5</span><span>CSS3</span><span>Python</span><span>SQL</span><span>REST APIs</span><span>Expo</span><span>AI-Assisted Development</span>
          </div>
        </section>
        <section class="resume-preview__section">
          <h2 class="resume-preview__section-title">PROJECTS</h2>
          <article class="resume-preview__project">
            <h3>AI-Assisted Resume Builder</h3>
            <p>Responsive resume app with customizable templates, real-time editing with live preview, and modular reusable components.</p>
          </article>
          <article class="resume-preview__project">
            <h3>RiderPro</h3>
            <p>Mobile prototype for riders: navigation screens, rider statistics, group member tracking, and search for fuel, food and accommodation.</p>
          </article>
        </section>
      </div>
    `
  },
  modern: {
    name: 'MODERN',
    render: (data) => `
      <div class="resume-preview resume-preview--modern">
        <div class="resume-preview__sidebar">
          <header class="resume-preview__header">
            <h1 class="resume-preview__name">${data.name || 'YOUR NAME'}</h1>
            <p class="resume-preview__role">${data.role || 'YOUR ROLE'}</p>
          </header>
          <section class="resume-preview__section">
            <h2 class="resume-preview__section-title">CONTACT</h2>
            <p class="resume-preview__contact">vedant2250@gmail.com</p>
            <p class="resume-preview__contact">Gandhinagar, Gujarat</p>
          </section>
          <section class="resume-preview__section">
            <h2 class="resume-preview__section-title">SKILLS</h2>
            <div class="resume-preview__skills">
              <span>React</span><span>Vite</span><span>JavaScript</span><span>HTML5</span><span>CSS3</span><span>Python</span><span>SQL</span><span>REST APIs</span><span>Expo</span><span>AI Tools</span>
            </div>
          </section>
        </div>
        <div class="resume-preview__main">
          <section class="resume-preview__section">
            <h2 class="resume-preview__section-title">SUMMARY</h2>
            <p>AI-assisted front-end developer specializing in React, Vite, and modern JavaScript. Leveraging LLM tools to accelerate development workflows and optimize code quality.</p>
          </section>
          <section class="resume-preview__section">
            <h2 class="resume-preview__section-title">PROJECTS</h2>
            <article class="resume-preview__project">
              <h3>AI-Assisted Resume Builder</h3>
              <p>Responsive resume app with customizable templates, real-time editing with live preview, and modular reusable components.</p>
            </article>
            <article class="resume-preview__project">
              <h3>RiderPro</h3>
              <p>Mobile prototype for riders: navigation screens, rider statistics, group member tracking, and search for fuel, food and accommodation.</p>
            </article>
          </section>
          <section class="resume-preview__section">
            <h2 class="resume-preview__section-title">EDUCATION</h2>
            <p>B.Tech Information Technology, Indus University (Expected 2027)</p>
            <p>Complete Python Bootcamp, Udemy (2024)</p>
          </section>
        </div>
      </div>
    `
  }
}

function ResumeBuilder({ reducedMotion }) {
  const sectionRef = useRef(null)
  const previewRef = useRef(null)
  const [formData, setFormData] = useState({ name: '', role: '' })
  const [template, setTemplate] = useState('classic')
  const [previewHtml, setPreviewHtml] = useState('')

  useEffect(() => {
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(sectionRef.current.querySelectorAll('.resume-builder__row'), 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  useEffect(() => {
    const tpl = TEMPLATES[template]
    setPreviewHtml(tpl.render(formData))
  }, [formData, template])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleTemplateChange = (newTemplate) => {
    setTemplate(newTemplate)
  }

  return (
    <div ref={sectionRef} className="resume-builder container">
      <div className="resume-builder__layout">
        <div className="resume-builder__controls">
          <div className="resume-builder__row">
            <span className="label">INPUT</span>
            <div className="resume-builder__fields">
              <div className="resume-builder__field">
                <label htmlFor="name" className="label">NAME</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Vedant Trivedi"
                  autoComplete="off"
                />
              </div>
              <div className="resume-builder__field">
                <label htmlFor="role" className="label">ROLE</label>
                <input
                  id="role"
                  name="role"
                  type="text"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="AI-Assisted Front-End Developer"
                  autoComplete="off"
                />
              </div>
            </div>
          </div>

          <div className="resume-builder__row">
            <span className="label">TEMPLATE</span>
            <div className="resume-builder__templates" role="radiogroup" aria-label="Resume template">
              {Object.entries(TEMPLATES).map(([key, tpl]) => (
                <button
                  key={key}
                  role="radio"
                  aria-checked={template === key}
                  className={`resume-builder__template ${template === key ? 'active' : ''}`}
                  onClick={() => handleTemplateChange(key)}
                >
                  {tpl.name}
                </button>
              ))}
            </div>
          </div>

          <div className="resume-builder__row">
            <span className="label">TECH STACK</span>
            <ul className="resume-builder__stack">
              <li>React</li>
              <li>JavaScript (ES6+)</li>
              <li>Vite</li>
              <li>AI Tools (Claude Code)</li>
            </ul>
          </div>
        </div>

        <div className="resume-builder__preview-wrapper">
          <div className="resume-builder__preview-header">
            <span className="label">LIVE PREVIEW</span>
            <span className="resume-builder__badge">DEMO</span>
          </div>
          <div
            ref={previewRef}
            className="resume-builder__preview"
            dangerouslySetInnerHTML={{ __html: previewHtml || TEMPLATES.classic.render(formData) }}
          />
        </div>
      </div>
    </div>
  )
}

export default ResumeBuilder