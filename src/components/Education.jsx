import { education, certifications } from '../data/content'

export default function Education() {
  return (
    <section className="band" id="education">
      <div className="wrap">
        <p className="eyebrow">Background</p>
        <h2 className="band-title">Education & certifications</h2>
        <p className="band-note">
          Formal qualifications and continued training in analytics.
        </p>

        <div className="two-col">
          <div>
            <h3 className="sub-title">Education</h3>
            {education.map((e, i) => (
              <div className="edu" key={i}>
                <p className="edu-qual">{e.qualification}</p>
                <p className="edu-school">{e.school}</p>
                <p className="edu-period">{e.period}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="sub-title">Certifications</h3>
            <ul className="cert-list">
              {certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
