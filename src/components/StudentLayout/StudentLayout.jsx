import { Suspense } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { endSession } from '../../auth/session.js'
import PageFallback from '../PageFallback/PageFallback.jsx'
import styles from './StudentLayout.module.css'

const links = [
  { to: '/student/courses', label: 'Courses' },
  { to: '/student/assignments', label: 'Assignments' },
  { to: '/student/quizzes', label: 'Quizzes' },
  { to: '/student/grades', label: 'Grades' },
]

function StudentLayout() {
  const navigate = useNavigate()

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
          <div className={`d-flex align-items-center gap-3 gap-md-4 py-3 ${styles.headerRow}`}>
            <Link to="/student/courses" className={styles.logo}>
              Commit-Y
            </Link>
            <nav className={styles.nav} aria-label="Student">
              {links.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.active : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="ms-auto d-flex align-items-center gap-2">
              <Link to="/student/profile" className={styles.avatar} aria-label="Profile">
                YS
              </Link>
              <button
                type="button"
                className={styles.signOut}
                onClick={handleSignOut}
                aria-label="Sign out"
              >
                <i className="fa-solid fa-arrow-right-from-bracket" aria-hidden="true" />
                <span className="d-none d-sm-inline">Sign out</span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="container-fluid px-3 px-md-4 pt-3 pt-md-4 pb-4">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}

export default StudentLayout
