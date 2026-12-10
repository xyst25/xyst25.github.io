import { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const SKILLS = [
  { id: 'huggingface', category: 'AI/LLM', name: 'Hugging Face', projects: ['resume-builder', 'riderpro'] },
  { id: 'claudecode', category: 'AI/LLM', name: 'Claude Code', projects: ['resume-builder', 'riderpro'] },
  { id: 'ai-dev', category: 'AI/LLM', name: 'AI-Assisted Development', projects: ['resume-builder', 'riderpro'] },
  { id: 'debugging', category: 'AI/LLM', name: 'Debugging & Optimization', projects: ['resume-builder', 'riderpro'] },
  { id: 'python', category: 'Languages', name: 'Python', projects: ['resume-builder', 'riderpro'] },
  { id: 'sql', category: 'Languages', name: 'SQL', projects: ['resume-builder'] },
  { id: 'javascript', category: 'Languages', name: 'JavaScript (ES6+)', projects: ['resume-builder', 'riderpro'] },
  { id: 'html', category: 'Languages', name: 'HTML5', projects: ['resume-builder', 'riderpro'] },
  { id: 'css', category: 'Languages', name: 'CSS3', projects: ['resume-builder', 'riderpro'] },
  { id: 'react', category: 'Web & Mobile', name: 'React', projects: ['resume-builder'] },
  { id: 'expo', category: 'Web & Mobile', name: 'Expo', projects: ['riderpro'] },
  { id: 'vite', category: 'Tools', name: 'Vite', projects: ['resume-builder'] },
  { id: 'rest', category: 'Tools', name: 'REST APIs', projects: ['resume-builder', 'riderpro'] },
  { id: 'json', category: 'Tools', name: 'JSON', projects: ['riderpro'] },
  { id: 'expogo', category: 'Tools', name: 'Expo Go', projects: ['riderpro'] },
]

const PROJECTS = {
  'resume-builder': { name: 'RESUME BUILDER', waypoint: '02' },
  'riderpro': { name: 'RIDERPRO', waypoint: '03' }
}

function Skills({ reducedMotion }) {
  const sectionRef = useRef(null)
  const [selectedSkill, setSelectedSkill] = useState(null)
  const [expandedCategory, setExpandedCategory] = useState(null)

  useEffect(() => {
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(sectionRef.current.querySelectorAll('.skills__category'), 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' } }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const categories = [...new Set(SKILLS.map(s => s.category))]

  const handleSkillClick = (skill) => {
    setSelectedSkill(selectedSkill === skill.id ? null : skill.id)
  }

  const getProjectNames = (projectIds) => {
    return projectIds.map(id => PROJECTS[id]?.name).filter(Boolean)
  }

  return (
    <div ref={sectionRef} className="skills container">
      <div className="skills__intro">
        <p className="skills__text">
          Select a gear item to highlight the projects where it was used.
        </p>
      </div>

      <div className="skills__categories" role="list" aria-label="Skill categories">
        {categories.map(category => (
          <div key={category} className="skills__category" role="listitem">
            <button
              className="skills__category-toggle"
              onClick={() => setExpandedCategory(expandedCategory === category ? null : category)}
              aria-expanded={expandedCategory === category}
              aria-controls={`skills-${category.toLowerCase()}`}
            >
              <span className="label">{category}</span>
              <svg className="skills__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <div
              id={`skills-${category.toLowerCase()}`}
              className="skills__gear-list"
              role="list"
              aria-label={`${category} skills`}
              hidden={expandedCategory !== category}
            >
              {SKILLS.filter(s => s.category === category).map(skill => (
                <button
                  key={skill.id}
                  role="listitem"
                  className={`skills__gear ${selectedSkill === skill.id ? 'active' : ''}`}
                  onClick={() => handleSkillClick(skill)}
                  aria-pressed={selectedSkill === skill.id}
                >
                  <span className="skills__gear-name">{skill.name}</span>
                  <span className="skills__gear-projects">
                    {getProjectNames(skill.projects).join(' · ')}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedSkill && (
        <div className="skills__highlight" role="status" aria-live="polite">
          <span className="label">USED IN</span>
          <div className="skills__highlight-projects">
            {SKILLS.find(s => s.id === selectedSkill)?.projects.map(projectId => (
              <span key={projectId} className="skills__highlight-tag">
                {PROJECTS[projectId]?.name} <span className="skills__waypoint">WP {PROJECTS[projectId]?.waypoint}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Skills