type SectionLink = { id: string; label: string }

export function SiteHeader({ sections, active }: { sections: SectionLink[]; active: string }) {
  return <>
    <a className="skip-link" href="#experience">Skip to content</a>
    <nav className="section-nav" aria-label="Portfolio sections">
      {sections.map(({ id, label }) => <a href={`#${id}`} key={id} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined}>
        <span className="nav-rule" aria-hidden="true" /><span>{label}</span>
      </a>)}
    </nav>
  </>
}
