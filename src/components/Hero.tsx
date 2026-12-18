import { SiteHeader } from './SiteHeader'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <SiteHeader />
      <div className="hero__content">
        <p className="eyebrow hero__eyebrow">[YOUR FIELD] · [YOUR SPECIALTY]</p>
        <h1 id="hero-title">[YOUR NAME]</h1>
        <p className="hero__intro">[ADD YOUR INTRODUCTION HERE]</p>
        <p className="hero__supporting">
          [A short introduction about your work, interests, and what you are building.]
        </p>
      </div>
      <a className="hero__scroll" href="#experience" aria-label="Scroll to experience">
        <span aria-hidden="true" />
        Scroll to explore
      </a>
    </section>
  )
}
