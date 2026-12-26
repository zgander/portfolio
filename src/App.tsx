import { useEffect, useState } from 'react'
import { education, experience, projects, skills } from './data/portfolio'
import { Section } from './components/Section'
import { SiteHeader } from './components/SiteHeader'

const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
]

function App() {
  const [active, setActive] = useState(sections[0].id)

  useEffect(() => {
    let frame = 0
    let pointerX = window.innerWidth / 2
    let pointerY = window.innerHeight / 2
    let glowX = pointerX
    let glowY = pointerY
    const animateGlow = () => {
      glowX += (pointerX - glowX) * 0.14
      glowY += (pointerY - glowY) * 0.14
      document.documentElement.style.setProperty('--pointer-x', `${glowX}px`)
      document.documentElement.style.setProperty('--pointer-y', `${glowY}px`)
      frame = window.requestAnimationFrame(animateGlow)
    }
    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX
      pointerY = event.clientY
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    frame = window.requestAnimationFrame(animateGlow)
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (current) setActive(current.target.id)
    }, { rootMargin: '-15% 0px -70% 0px', threshold: [0, .1, .3, .6] })
    sections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => {
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="layout">
      <aside className="profile-column">
        <SiteHeader sections={sections} active={active} />
        <div className="profile-bottom">
          <h1>Preetham Vasireddy</h1>
          <p className="profile-summary">Hey! I'm Preetham, a CS undergraduate focused on building modular backend services, automating ML pipelines with NLP and semantic similarity, and AI-powered web applications while broadening my knowledge everyday. Currently working on 
            <a href='https://arxiv.org/pdf/2408.00803'> implementating root-cause analysis (RCA) in microservices.</a></p>
        </div>
        <nav className="social-links" aria-label="Social links">
          <a href="https://github.com/zgander" target="_blank" rel="noreferrer" aria-label="GitHub"><SocialIcon name="github" /></a>
          <a href="https://www.linkedin.com/in/preetham-vasireddy-967924327/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><SocialIcon name="linkedin" /></a>
          <a href="mailto:preethamdeoxys@gmail.com" aria-label="Email"><SocialIcon name="mail" /></a>
          <a href="https://leetcode.com/" target="_blank" rel="noreferrer" aria-label="LeetCode"><SocialIcon name="leetcode" /></a>
        </nav>
      </aside>

      <main className="content-column">
        <Section id="experience" title="Experience">
          <div className="experience-list">
            {experience.map((item, index) => (
              <article className="experience-entry" key={`${item.company}-${index}`}>
                <p className="date-label">{item.period}</p>
                <div>
                  <h3>{item.role} <span className="at">·</span> <span className="accent-text">{item.company}</span></h3>
                  <p>{item.description}</p>
                  <ul className="tag-list">{item.tags.map((tag, i) => <li key={`${tag}-${i}`}>{tag}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="skills-grid">
            {skills.map((group) => <article className="skill-group" key={group.name}>
              <h3>{group.name}</h3><ul>{group.skills.map((skill, i) => <li key={`${skill}-${i}`}>{skill}</li>)}</ul>
            </article>)}
          </div>
        </Section>

        <Section id="education" title="Education">
          <article className="education-entry">
            <p className="date-label">{education.period}</p>
            <div><h3>{education.institution}</h3><p className="accent-text">{education.degree}</p>
              <ul className="plain-list">{education.details.map((detail, i) => <li key={`${detail}-${i}`}>{detail}</li>)}</ul>
            </div>
          </article>
        </Section>

        <Section id="projects" title="Selected projects">
          <div className="project-grid">
            {projects.map((project, index) => <article className="project-card" key={`project-${index}`}>
              <div className="project-card-top"><span aria-hidden="true">↗</span><span>0{index + 1}</span></div>
              <h3>{project.name}</h3><p>{project.summary}</p><p>{project.details}</p>
              <ul className="tag-list">{project.tags.map((tag, i) => <li key={`${tag}-${i}`}>{tag}</li>)}</ul>
            </article>)}
          </div>
        </Section>

        <footer id="contact" className="site-footer">Designed in a structured, reusable React layout.</footer>
      </main>
    </div>
  )
}

function SocialIcon({ name }: { name: 'github' | 'linkedin' | 'mail' | 'leetcode' }) {
  const paths = {
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.2 15 3a13.4 13.4 0 0 0-7 0C5.5 1.2 4.3 1.5 4.3 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 8 18v4" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 7L2 7" /></>,
    leetcode: <><path d="m16 3 4 4M8 17l8-8m-4 13H8a5 5 0 0 1-3.5-8.5l8-8A5 5 0 0 1 16 4" /><path d="M7 20h9a4 4 0 0 0 4-4" /></>,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

export default App
