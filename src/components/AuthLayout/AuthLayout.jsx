import { Link } from 'react-router-dom'
import Logo from '../Logo/Logo.jsx'
import styles from './AuthLayout.module.css'

// Shared shell for the auth screens: logo top-left, a contextual
// link top-right, the form column, and small notes in the footer.
function AuthLayout({ topRight, footerLeft, footerRight, children }) {
  return (
    <div className={styles.page}>
      <header className="container d-flex align-items-center justify-content-between py-3">
        <Link to="/" className={`${styles.logo} d-inline-flex align-items-center gap-2`}>
          <Logo />
          Commit-Y
        </Link>
        <div className={styles.topRight}>{topRight}</div>
      </header>

      <main className="container flex-grow-1 d-flex align-items-center">
        <div className={styles.column}>{children}</div>
      </main>

      <footer className="container d-flex flex-column flex-sm-row gap-1 justify-content-between py-4">
        <span className={styles.footerNote}>{footerLeft}</span>
        <span className={styles.footerNote}>{footerRight}</span>
      </footer>
    </div>
  )
}

export default AuthLayout
