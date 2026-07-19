import { profile, metrics } from '../data/content'

export default function Hero() {
  return (
    <header id="top">
      <div className="wrap hero">
        <p className="hero-role">{profile.role}</p>
        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-headline">{profile.headline}</p>
        <p className="hero-summary">{profile.summary}</p>

        <div className="hero-actions">
          <a className="btn btn-primary" href={profile.resumeUrl} download>
            Download resume
          </a>
          <a className="btn btn-secondary" href="#projects">
            View projects
          </a>
          <a className="btn btn-secondary" href={`mailto:${profile.email}`}>
            Get in touch
          </a>
        </div>
      </div>

      <div className="wrap">
        <div className="metrics">
          {metrics.map((m) => (
            <div className="metric" key={m.label}>
              <div className="metric-value">{m.value}</div>
              <div className="metric-label">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
