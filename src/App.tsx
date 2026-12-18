import { useEffect, useState } from 'react'
import { education, experience, projects, skills } from './data/portfolio'

const navigation = [
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
]

function App() {
  const [activeSection, setActiveSection] = useState('experience')

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length) {
          setActiveSection(visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, .1, .25, .5, .75] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="portfolio-shell">
      <aside className="side-rail">
        <div className="sidebar-intro" id="about">
          <p className="kicker">[YOUR FIELD] · [YOUR SPECIALTY]</p>
          <h1 id="intro-title">Preetham Vasireddy</h1>
          <p className="sidebar-intro__lead">[ADD YOUR INTRODUCTION HERE]</p>
        </div>
        <nav className="rail-nav" aria-label="Portfolio sections">
          {navigation.map((item) => (
            <a
              href={`#${item.id}`}
              key={item.id}
              className={activeSection === item.id ? 'is-active' : undefined}
              aria-current={activeSection === item.id ? 'location' : undefined}
            >
              <span className="rail-nav__indicator" aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </aside>

      <main className="portfolio-main">
        <section className="content-section" id="experience" aria-labelledby="experience-title">
          <SectionHeading id="experience-title" title="Experience" />
          <div className="experience-list">
            {experience.map((item, index) => (
              <article className="experience-item" key={`${item.role}-${index}`}>
                <p className="entry-period">{item.period}</p>
                <div className="entry-copy">
                  <p className="entry-company">{item.company}</p>
                  <h3>{item.role}</h3>
                  <p className="entry-description">{item.description}</p>
                  <ul className="tag-list" aria-label="Technologies">
                    {item.tags.map((tag, tagIndex) => <li key={`${tag}-${tagIndex}`}>{tag}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="skills" aria-labelledby="skills-title">
          <SectionHeading id="skills-title" title="Skills" />
          <dl className="skills-list">
            {skills.map((group) => (
              <div className="skill-row" key={group.name}>
                <dt>{group.name}</dt>
                <dd>{group.skills.map((skill, index) => <span key={`${skill}-${index}`}>{skill}</span>)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="content-section" id="education" aria-labelledby="education-title">
          <SectionHeading id="education-title" title="Education" />
          <article className="education-item">
            <div>
              <p className="entry-period">{education.period}</p>
              <h3>{education.institution}</h3>
              <p className="entry-company">{education.degree}</p>
              <ul className="education-details">
                {education.details.map((detail, index) => <li key={`${detail}-${index}`}>{detail}</li>)}
              </ul>
            </div>
          </article>
        </section>

        <section className="content-section" id="projects" aria-labelledby="projects-title">
          <SectionHeading id="projects-title" title="Selected projects" />
          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project-item" key={`project-${index}`}>
                <div className="project-copy">
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <p className="entry-description">{project.details}</p>
                  <ul className="tag-list" aria-label="Project technologies">
                    {project.tags.map((tag, tagIndex) => <li key={`${tag}-${tagIndex}`}>{tag}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="site-footer">[YOUR NAME]</footer>
      </main>
    </div>
  )
}

function SectionHeading({ id, title }: { id: string; title: string }) {
  return <header className="section-heading"><h2 id={id}>{title}</h2></header>
}

export default App
