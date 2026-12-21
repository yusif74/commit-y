import { Link } from 'react-router-dom'
import styles from './InstructorPlaceholder.module.css'

// Calm placeholder for instructor pages that are built one at a time,
// in order, after the dashboard.
function InstructorPlaceholder({ title }) {
  return (
    <section className={styles.card}>
      <p className={styles.meta}>Commit-Y · Instructor</p>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.text}>
        This page is coming next, one page at a time. For now, your dashboard
        is ready to review.
      </p>
      <Link to="/instructor/dashboard" className="text-link">
        Back to dashboard <span aria-hidden="true">→</span>
      </Link>
    </section>
  )
}

export default InstructorPlaceholder
