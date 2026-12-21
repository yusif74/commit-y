import { Link } from 'react-router-dom'
import { assignments } from '../../data/studentWork.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import styles from '../studentShared.module.css'

function badgeClass(status) {
  if (status === 'Due today') return `${styles.badge} ${styles.badgeDue}`
  if (status === 'Graded') return `${styles.badge} ${styles.badgeDark}`
  return styles.badge
}

function Assignments() {
  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Assignments</h1>
        <p className={styles.pageSub}>
          One due tonight · one not started · graded work stays here for the whole term.
        </p>
      </div>

      <div className="row g-3">
        {assignments.map((item) => (
          <div className="col-12 col-md-6 col-xl-4" key={item.id}>
            <Link
              to={`/student/assignments/${item.id}`}
              className={`${styles.card} ${styles.clickCard}`}
              aria-label={`Open ${item.title}`}
            >
              <div className="d-flex justify-content-between align-items-start gap-2">
                <p className={styles.meta}>{item.courseTitle}</p>
                <span className={badgeClass(item.status)}>{item.status}</span>
              </div>
              <h2 className={styles.cardTitle}>{item.title}</h2>
              <div className={styles.cardFoot}>
                <p className={styles.meta}>Due {item.dueLabel}</p>
                <p className={styles.meta}>
                  {item.grade !== null ? `Grade ${item.grade}` : `${item.points} points`}
                </p>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <div className={styles.backRow}>
        <BackButton />
      </div>
    </>
  )
}

export default Assignments
