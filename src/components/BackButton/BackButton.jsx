import { Link } from 'react-router-dom'
import styles from '../../pages/studentShared.module.css'

// Pill back button (no underline). Defaults to Back to my courses.
function BackButton({ to = '/student/courses', label = 'Back to my courses' }) {
  return (
    <Link to={to} className={styles.backBtn}>
      <i className="fa-solid fa-arrow-left" aria-hidden="true" />
      {label}
    </Link>
  )
}

export default BackButton
