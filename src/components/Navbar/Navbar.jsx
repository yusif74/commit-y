import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from '../Logo/Logo.jsx'
import styles from './Navbar.module.css'

const sectionLinks = [
  { to: '/platform', label: 'Platform' },
  { to: '/courses', label: 'Courses' },
  { to: '/instructor', label: 'Instructor' },
]

function Navbar() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  // Close the mobile menu whenever the route changes.
  const [lastPathname, setLastPathname] = useState(pathname)
  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setMenuOpen(false)
  }

  // Clicking the link for the section route we are already on does not
  // change the route, so scroll to the section manually.
  const scrollToSection = (event, to) => {
    setMenuOpen(false)
    if (pathname !== to) return
    event.preventDefault()
    document
      .getElementById(to.slice(1))
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToTop = (event) => {
    setMenuOpen(false)
    if (pathname !== '/') return
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className={styles.header}>
      <nav className="container d-flex align-items-center gap-3 gap-md-4 py-3" aria-label="Main">
        <Link to="/" className={`${styles.logo} d-inline-flex align-items-center gap-2`} onClick={scrollToTop}>
          <Logo />
          Commit-Y
        </Link>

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
          <Link to="/signup" className="btn btn-lime btn-sm px-3 py-2 d-none d-sm-inline-block">
            Enter the platform <span aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            className={`${styles.menuButton} d-md-none`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className={`${styles.mobileMenu} d-md-none`}>
          <nav className="container py-2" aria-label="Mobile">
            {sectionLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={styles.mobileLink}
                onClick={(event) => scrollToSection(event, to)}
              >
                {label}
              </Link>
            ))}
            <Link
              to="/signin"
              className={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              className="btn btn-lime w-100 mt-3 mb-2"
              onClick={() => setMenuOpen(false)}
            >
              Create account <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
