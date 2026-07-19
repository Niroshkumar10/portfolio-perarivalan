import { profile } from '../data/content'

export default function Contact() {
  const rows = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['Phone', profile.phone, `tel:${profile.phone.replace(/\s/g, '')}`],
    ['LinkedIn', 'View profile', profile.linkedin],
    ['GitHub', 'View repositories', profile.github],
    ['Location', profile.location, null],
  ]

  return (
    <section className="band band-tint" id="contact">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2 className="band-title">Open to data analyst roles</h2>
        <p className="band-note">
          Currently seeking a full-time data analyst position. I'm happy to talk
          through any of the projects above, or share the underlying queries and
          dashboards on request.
        </p>

        <div className="contact-grid">
          {rows.map(([key, val, href]) => {
            const external = href && href.startsWith('http')
            const Tag = href ? 'a' : 'div'

            return (
              <Tag
                className="contact-card"
                key={key}
                href={href || undefined}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
              >
                <span className="contact-key">{key}</span>
                <span className="contact-val">{val}</span>
              </Tag>
            )
          })}
        </div>

        <a className="btn btn-primary" href={profile.resumeUrl} download>
          Download resume (PDF)
        </a>
      </div>

      <div className="wrap foot" style={{ marginTop: 'clamp(48px, 7vw, 80px)' }}>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Built with React and Vite</span>
      </div>
    </section>
  )
}
