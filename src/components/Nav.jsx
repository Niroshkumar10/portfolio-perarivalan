import { profile } from '../data/content'

export default function Nav() {
  const links = [
    ['Projects', '#projects'],
    ['Experience', '#experience'],
    ['Skills', '#skills'],
    ['Education', '#education'],
  ]

  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <a className="nav-name" href="#top">
          {profile.name}
        </a>

        <ul className="nav-links">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
          <li>
            <a className="nav-cta" href="#contact">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
