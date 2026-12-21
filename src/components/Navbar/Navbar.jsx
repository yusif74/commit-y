import { Link, useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'

const sectionLinks = [
  { to: '/platform', label: 'Platform' },
  { to: '/courses', label: 'Courses' },
  { to: '/instructor', label: 'Instructor' },
]

function Navbar() {
  const { pathname } = useLocation()

  // Clicking the link for the section route we are already on does not
  // change the route, so scroll to the section manually.
  const scrollToSection = (event, to) => {
    if (pathname !== to) return
    event.preventDefault()
    document
      .getElementById(to.slice(1))
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToTop = (event) => {
    if (pathname !== '/') return
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className={styles.header}>
      <nav className="container d-flex align-items-center gap-4 py-3" aria-label="Main">
        <Link to="/" className={styles.logo} onClick={scrollToTop}>Commit-Y</Link>

        <div className="d-none d-md-flex align-items-center gap-4">
          {sectionLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={styles.navLink}
              onClick={(event) => scrollToSection(event, to)}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="ms-auto d-flex align-items-center gap-3 gap-md-4">
          <Link to="/signin" className={styles.navLink}>Sign in</Link>
          <Link to="/signup" className="btn btn-lime btn-sm px-3 py-2">
            Enter the platform <span aria-hidden="true">→</span>
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
