import React from 'react'

export default function Hero() {
  return (
    <section className="hero card" aria-labelledby="hero-title">
      <h1 id="hero-title" className="h1">
        Build mobile‑responsive React apps <span className="accent">fast</span>
      </h1>
      <p className="lead">
        Mobile‑first layout, accessible components, fluid typography, and a responsive grid.
      </p>
      <div className="cta-row">
        <a className="btn" href="#features">See Features</a>
        <a className="btn ghost" href="#how">How it works</a>
      </div>
    </section>
  )
}