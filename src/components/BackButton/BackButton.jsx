import { Link } from 'react-router-dom'
import styles from '../../pages/studentShared.module.css'

// Calm transparent back button with a lime arrow chip (no underline,
// no background flip on hover — only the arrow moves).
// Defaults to Back to my courses.
function BackButton({ to = '/student/courses', label = 'Back to my courses' }) {
  return (
    <Link to={to} className={styles.backBtn}>
      <span className={styles.backArrow} aria-hidden="true">
        <i className="fa-solid fa-arrow-left" />
      </span>
      {label}
    </Link>
  )
}

export default BackButton
