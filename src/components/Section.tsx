import type { ReactNode } from 'react'

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="content-section" aria-labelledby={`${id}-heading`}>
    <header className="section-heading"><h2 id={`${id}-heading`}>{title}</h2><span aria-hidden="true" /></header>
    {children}
  </section>
}
