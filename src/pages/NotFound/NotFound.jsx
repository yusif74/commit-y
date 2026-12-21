import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

function NotFound() {
  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="not-found-title">
        <p className={styles.code}>404</p>
        <h1 id="not-found-title" className={styles.title}>
          Page not found
        </h1>
        <p className={styles.text}>
          This page does not exist, or the link may have moved.
        </p>
        <div className={styles.actions}>
          <Link to="/" className={styles.primaryBtn}>
            Back to home
          </Link>
          <Link to="/student/courses" className={styles.quietBtn}>
            <span className={styles.arrow} aria-hidden="true">
              <i className="fa-solid fa-arrow-right" />
            </span>
            My courses
          </Link>
        </div>
      </section>
    </main>
  )
}

export default NotFound
