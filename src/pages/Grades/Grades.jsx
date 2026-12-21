import { Link } from 'react-router-dom'
import { courseGrades } from '../../data/studentWork.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import styles from '../studentShared.module.css'

function Grades() {
  return (
    <>
      <div className={styles.pageHead}>
        <h1 className={styles.pageTitle}>My grades</h1>
        <p className={styles.pageSub}>
          Your courses, graded as you go.
        </p>
      </div>

      {courseGrades.length === 0 ? (
        <EmptyState
          icon="fa-solid fa-chart-simple"
          title="No grades yet"
          text="Your grades will appear here as your work is marked."
        />
      ) : (
      <div className="row g-3">
        {courseGrades.map((course) => (
          <div className="col-12 col-md-6 col-xl-4" key={course.courseId}>
            <Link
              to={`/student/grades/${course.courseId}`}
              className={`${styles.card} ${styles.clickCard}`}
              aria-label={`Open grades for ${course.courseTitle}`}
            >
              <div className="d-flex justify-content-between align-items-start gap-2">
                <p className={styles.meta}>
                  {course.lecturesLabel}
                </p>
                <span className={styles.badge}>{course.letter}</span>
              </div>
              <h2 className={styles.cardTitle}>{course.courseTitle}</h2>
              <p className={styles.gradeScore}>
                Overall {course.overall ?? '—'}
              </p>
              <div className={styles.cardFoot}>
                <p className={styles.meta}>
                  Assignments{' '}
                  {course.assignmentsAverage !== null
                    ? `${course.assignmentsAverage} average`
                    : '—'}
                </p>
                <p className={styles.meta}>
                  Quizzes{' '}
                  {course.quizzesAverage !== null ? `${course.quizzesAverage} average` : '—'}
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

export default Grades
