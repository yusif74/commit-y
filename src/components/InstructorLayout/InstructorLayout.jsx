import { Suspense, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { endSession } from '../../auth/session.js'
import PageFallback from '../PageFallback/PageFallback.jsx'
import styles from './InstructorLayout.module.css'

// Instructor nav: the design's sections, plus Grades (screen 28).
const links = [
  { to: '/instructor/dashboard', label: 'Dashboard' },
  { to: '/instructor/students', label: 'Students' },
  { to: '/instructor/courses', label: 'Courses' },
  { to: '/instructor/assignments', label: 'Assignments' },
  { to: '/instructor/quizzes', label: 'Quizzes' },
  { to: '/instructor/grading', label: 'Grading' },
  { to: '/instructor/grades', label: 'Grades' },
]

function InstructorLayout() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  function handleSignOut() {
    // TODO: call the API logout and clear the stored token once the backend
    // is ready, e.g. await axios.post('/auth/signout'); localStorage.removeItem('token')
    endSession()
    navigate('/')
  }

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className="container-fluid px-3 px-md-4">
          <div className="d-flex align-items-center gap-3 gap-md-4 py-3">
            <Link to="/instructor/dashboard" className={styles.logo}>
              Commit-Y
            </Link>
            <span className={styles.roleBadge}>Instructor</span>
            <nav className={styles.nav} aria-label="Instructor">
              {links.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="ms-auto d-flex align-items-center gap-2">
              <span className={styles.avatar} aria-label="Youssef Sameh">
                YS
              </span>
              <button
                type="button"
                className={styles.signOut}
                onClick={handleSignOut}
                aria-label="Sign out"
              >
                <i className="fa-solid fa-arrow-right-from-bracket" aria-hidden="true" />
                <span className="d-none d-sm-inline">Sign out</span>
              </button>
              <button
                type="button"
                className={styles.menuButton}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <i
                  className={menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
        {menuOpen && (
          <nav className={styles.mobileNav} aria-label="Instructor">
            {links.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `${styles.mobileLink} ${isActive ? styles.mobileActive : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
      <main className="container-fluid px-3 px-md-4 pt-3 pt-md-4 pb-4">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}

export default InstructorLayout
