import { skills } from '../data/content'

export default function Skills() {
  return (
    <section className="band band-tint" id="skills">
      <div className="wrap">
        <p className="eyebrow">Capabilities</p>
        <h2 className="band-title">Technical skills</h2>
        <p className="band-note">
          Tools and methods I use day to day across the analysis workflow.
        </p>

        <div className="skill-rows">
          {skills.map((s) => (
            <div className="skill-row" key={s.group}>
              <p className="skill-group">{s.group}</p>
              <div className="chips">
                {s.items.map((i) => (
                  <span className="chip" key={i}>
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
