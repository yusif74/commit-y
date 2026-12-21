import { Link } from 'react-router-dom'
import { quizzes } from '../../data/studentWork.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import styles from '../studentShared.module.css'

function badgeClass(status) {
  if (status === 'Open') return `${styles.badge} ${styles.badgeDue}`
  if (status === 'Graded') return `${styles.badge} ${styles.badgeDark}`
  return styles.badge
}

function Quizzes() {
  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>Quizzes</h1>
        <p className={styles.pageSub}>
          Quizzes open Friday at 09:00 and close Sunday at 23:59. One attempt each.
        </p>
      </div>

      {quizzes.length === 0 ? (
        <EmptyState
          icon="fa-solid fa-circle-question"
          title="No quizzes yet"
          text="New quizzes will appear here when they are added."
        />
      ) : (
      <div className="row g-3">
        {quizzes.map((quiz) => (
          <div className="col-12 col-md-6 col-xl-4" key={quiz.id}>
            <Link
              to={`/student/quizzes/${quiz.id}`}
              className={`${styles.card} ${styles.clickCard}`}
              aria-label={`Open ${quiz.title}`}
            >
              <div className="d-flex justify-content-between align-items-start gap-2">
                <p className={styles.meta}>{quiz.courseTitle}</p>
                <span className={badgeClass(quiz.status)}>{quiz.status}</span>
              </div>
              <h2 className={styles.cardTitle}>{quiz.title}</h2>
              <div className={styles.cardFoot}>
                <p className={styles.meta}>{quiz.metaLabel}</p>
                <p className={styles.meta}>
                  {quiz.score !== null ? `Score ${quiz.score}` : quiz.attemptsLabel}
                </p>
              </div>
            </Link>
          </div>
        ))}
      </div>
      )}

      <div className={styles.backRow}>
        <BackButton />
      </div>
    </>
  )
}

export default Quizzes
