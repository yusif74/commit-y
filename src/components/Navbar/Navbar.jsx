import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

function Navbar() {
  return (
    <header className={styles.header}>
      <nav className="container d-flex align-items-center gap-4 py-3" aria-label="Main">
        <Link to="/" className={styles.logo}>Commit-Y</Link>

        <div className="d-none d-md-flex align-items-center gap-4">
          <a href="#platform" className={styles.navLink}>Platform</a>
          <a href="#courses" className={styles.navLink}>Courses</a>
          <a href="#instructor" className={styles.navLink}>Instructor</a>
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
