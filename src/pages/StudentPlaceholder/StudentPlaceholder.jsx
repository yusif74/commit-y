import { Link } from 'react-router-dom'
import styles from './StudentPlaceholder.module.css'

function StudentPlaceholder({ title }) {
  return (
    <section className={styles.card}>
      <p className={styles.meta}>Commit-Y · Student</p>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.text}>
        This page is coming in the next milestone. For now, your courses and
        lectures are ready to review.
      </p>
      <Link to="/student/courses" className="text-link">
        Back to my courses <span aria-hidden="true">→</span>
      </Link>
    </section>
  )
}

export default StudentPlaceholder
