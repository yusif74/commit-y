import { Link, NavLink, Outlet } from 'react-router-dom'
import styles from './StudentLayout.module.css'

const links = [
  { to: '/student/courses', label: 'Home', end: true },
  { to: '/student/courses', label: 'Courses' },
  { to: '/student/assignments', label: 'Assignments' },
  { to: '/student/quizzes', label: 'Quizzes' },
  { to: '/student/grades', label: 'Grades' },
]

function StudentLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className="container-fluid px-3 px-md-4">
          <div className="d-flex align-items-center gap-3 gap-md-4 py-3">
            <Link to="/student/courses" className={styles.logo}>Commit-Y</Link>
            <nav className={styles.nav} aria-label="Student">
              {links.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive && link.label !== 'Home' ? styles.active : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="ms-auto d-flex align-items-center gap-3">
              <span className={styles.search} aria-hidden="true">
                <i className="fa-solid fa-magnifying-glass" /> Search
                <kbd>⌘K</kbd>
              </span>
              <span className={`${styles.date} d-none d-lg-inline`}>Mon 21 Dec · Week 4</span>
              <Link to="/student/profile" className={styles.avatar} aria-label="Profile">
                MA
              </Link>
            </div>
          </div>
        </div>
      </header>
      <main className="container-fluid px-3 px-md-4 pb-4">
        <Outlet />
      </main>
    </div>
  )
}

export default StudentLayout
