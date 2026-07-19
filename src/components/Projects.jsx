import { projects } from '../data/content'

export default function Projects() {
  return (
    <section className="band band-tint" id="projects">
      <div className="wrap">
        <p className="eyebrow">Projects</p>
        <h2 className="band-title">Selected work</h2>
        <p className="band-note">
          Dashboards and analyses built end to end — from raw data through
          cleaning, modelling and reporting.
        </p>

        <div className="proj-grid">
          {projects.map((p) => (
            <article className="proj" key={p.id}>
              <div className="proj-head">
                <span className="proj-context">{p.context}</span>
                <span className="proj-context">{p.id}</span>
              </div>

              <h3 className="proj-title">{p.title}</h3>

              <div className="proj-metric">
                <div className="proj-metric-value">{p.metric.value}</div>
                <div className="proj-metric-label">{p.metric.label}</div>
              </div>

              <ul className="points">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>

              <div className="proj-foot">
                <div className="chips">
                  {p.stack.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                <a
                  className="link"
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View project →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
