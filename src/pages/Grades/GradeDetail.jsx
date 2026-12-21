import { Navigate, useParams } from 'react-router-dom'
import { getCourseGrades } from '../../data/studentWork.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import styles from '../studentShared.module.css'

function GradeDetail() {
  const { courseId } = useParams()
  const course = getCourseGrades(courseId)

  if (!course) return <Navigate to="/student/grades" replace />

  return (
    <>
      <div className={styles.pageHead}>
        <p className={styles.meta}>Grades · {course.term}</p>
        <h1 className={styles.pageTitle}>{course.courseTitle}</h1>
        <p className={styles.pageSub}>
          {course.lecturesLabel}
          {course.overall !== null
            ? ` · Course grade ${course.overall} (${course.letter})`
            : ' · No grades yet'}
        </p>
      </div>

      <div className="row g-3">
        <div className="col-12 col-xl-4">
          <section className={styles.card}>
            <p className={styles.sectionLabel}>Course grade</p>
            <p className={styles.bigScore}>{course.overall ?? '—'}</p>
            <ul className={`${styles.list} mt-3`}>
              <li className={styles.row}>
                <span>Assignments average</span>
                <span className={styles.meta}>{course.assignmentsAverage ?? '—'}</span>
              </li>
              <li className={styles.row}>
                <span>Quizzes average</span>
                <span className={styles.meta}>{course.quizzesAverage ?? '—'}</span>
              </li>
              <li className={styles.row}>
                <span>Letter grade</span>
                <span className={styles.meta}>{course.letter}</span>
              </li>
            </ul>
            <p className={`${styles.bodyText} mt-3 mb-0`}>
              How the course grade is built: assignments and quizzes count equally,
              and graded work stays here for the whole term.
            </p>
          </section>
        </div>

        <div className="col-12 col-xl-8">
          <section className={styles.card}>
            <p className={styles.sectionLabel}>Graded items</p>
            {course.items.length === 0 ? (
              <p className={`${styles.bodyText} mb-0`}>
                Nothing graded in this course yet. Grades will appear here as your
                assignments and quizzes are marked.
              </p>
            ) : (
              <ul className={styles.list}>
                {course.items.map((item) => (
                  <li className={styles.row} key={`${item.type}-${item.title}`}>
                    <span>
                      <strong>{item.title}</strong>{' '}
                      <span className={styles.badge}>{item.type}</span>
                    </span>
                    <span className={styles.meta}>
                      {item.dateLabel} · <strong>{item.score}</strong>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>

      <div className={styles.backRow}>
        <BackButton to="/student/grades" label="Back to grades" />
        <BackButton />
      </div>
    </>
  )
}

export default GradeDetail
