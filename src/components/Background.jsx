import { education, certifications } from '../data/content'

export default function Background() {
  return (
    <section className="band" id="background">
      <div className="wrap">
        <p className="eyebrow">Background</p>

        <div className="two-col">
          <div>
            <h2 className="band-title" style={{ marginBottom: '10px' }}>
              Education
            </h2>
            {education.map((e, i) => (
              <div className="edu" key={i}>
                <p className="edu-qual">{e.qualification}</p>
                <p className="edu-school">
                  {e.school} — {e.place}
                </p>
                <p className="edu-period">{e.period}</p>
              </div>
            ))}
          </div>

          <div>
            <h2 className="band-title" style={{ marginBottom: '10px' }}>
              Certifications
            </h2>
            <ul className="cert-list" style={{ marginTop: '24px' }}>
              {certifications.map((c, i) => (
                <li key={c}>
                  <span className="cert-mark">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
