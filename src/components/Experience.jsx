import { experience } from '../data/portfolio'
import {
  IconCloud,
  IconCode,
  IconCpu,
  IconGraduation,
  IconTrophy,
  IconZap,
} from './Icons'

const milestoneIcon = (title) => {
  const t = title.toLowerCase()
  if (t.includes('ambassador') || t.includes('pw')) return IconGraduation
  if (t.includes('incubation')) return IconZap
  if (t.includes('finalist') || t.includes('hackathon')) return IconTrophy
  if (t.includes('project')) return IconCode
  if (t.includes('tmsl') || t.includes('b.tech') || t.includes('hs')) return IconGraduation
  if (t.includes('jee') || t.includes('pcm')) return IconCpu
  if (t.includes('10th') || t.includes('board')) return IconCloud
  return IconZap
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-head">
        <p className="eyebrow">Experience &amp; Milestones</p>
        <h2>Timeline</h2>
      </div>

      <ol className="timeline shifted-card">
        {experience.map((item) => {
          const MIcon = milestoneIcon(item.title)
          return (
            <li key={`${item.date}-${item.title}`} className="timeline-item">
              <span className="timeline-node" aria-hidden="true">
                <MIcon width={14} height={14} />
              </span>
              <div className="card timeline-card">
                <div className="timeline-top">
                  <span className="date-badge">{item.date}</span>
                  <h3>{item.title}</h3>
                </div>
                <p className="timeline-org">{item.org}</p>
                <p className="timeline-detail">{item.detail}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
