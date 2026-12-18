import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  title: string
  children: ReactNode
  tone?: 'white' | 'soft'
}

export function Section({ id, title, children, tone = 'white' }: SectionProps) {
  return (
    <section id={id} className={`content-section content-section--${tone}`} aria-labelledby={`${id}-title`}>
      <div className="content-section__inner">
        <div className="section-heading">
          <span className="section-index" aria-hidden="true">·</span>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  )
}
