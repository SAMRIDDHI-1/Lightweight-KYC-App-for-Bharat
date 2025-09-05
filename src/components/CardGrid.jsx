import React from 'react'

const items = [
  { title: 'Mobile‑first', text: 'Designed from small screens up. No overflow or layout shift.' },
  { title: 'Responsive grid', text: 'Auto‑fit grid using minmax() for clean scaling.' },
  { title: 'Flexible media', text: 'Images and video scale with container, not the viewport.' },
  { title: 'Accessible nav', text: 'Keyboard and screen‑reader friendly with ARIA labelling.' },
  { title: 'Touch targets', text: 'Buttons/links with comfortable hit‑areas (min 44px).' },
  { title: 'Dark theme', text: 'High contrast, prefers‑color‑scheme aware.' }
]

export default function CardGrid() {
  return (
    <section id="features" className="card">
      <h2 className="h2">Core features</h2>
      <div className="grid">
        {items.map((it, idx) => (
          <article key={idx} className="tile">
            <h3 className="h3">{it.title}</h3>
            <p>{it.text}</p>
          </article>
        ))}
      </div>

      <div id="how" className="steps">
        <h2 className="h2">Make anything responsive (4 steps)</h2>
        <ol>
          <li><strong>Mobile‑first CSS:</strong> start simple, then add media queries for ≥640px, ≥1024px.</li>
          <li><strong>Fluid sizes:</strong> use <code>clamp()</code> and percentages instead of fixed px.</li>
          <li><strong>Flexible layout:</strong> use Flexbox and CSS Grid with <code>minmax</code>/<code>auto-fit</code>.</li>
          <li><strong>Test:</strong> DevTools responsive mode; throttle network; check 320–414–768–1024 widths.</li>
        </ol>
      </div>
    </section>
  )
}