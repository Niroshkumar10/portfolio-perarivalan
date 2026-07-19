import { experience } from '../data/content'

export default function Experience() {
  return (
    <section className="band" id="experience">
      <div className="wrap">
        <p className="eyebrow">Experience</p>
        <h2 className="band-title">Professional experience</h2>
        <p className="band-note">
          Applied analytics work in a team environment, delivered against real
          business questions.
        </p>

        {experience.map((e) => (
          <div className="exp" key={e.company}>
            <div className="exp-period">{e.period}</div>

            <div>
              <h3 className="exp-company">{e.company}</h3>
              <p className="exp-title">{e.title}</p>

              <ul className="points">
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>

              <div className="chips">
                {e.stack.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
