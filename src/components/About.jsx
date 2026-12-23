import { about } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-head">
        <p className="eyebrow">About</p>
        <h2>{about.heading}</h2>
      </div>

      <div className="about-card card shifted-card">
        <div className="about-copy">
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div className="about-stats" aria-label="Key highlights">
          {about.stats.map((s) => (
            <div key={s.label} className="stat-tile">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
