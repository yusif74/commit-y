import { Navigate, useParams } from 'react-router-dom'
import { getCourseGrades, gradeWeights } from '../../data/studentWork.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import styles from '../studentShared.module.css'
import grades from './Grades.module.css'

function GradeDetail() {
  const { courseId } = useParams()
  const course = getCourseGrades(courseId)

  if (!course) return <Navigate to="/student/grades" replace />

  const best =
    course.items.length > 0
      ? course.items.reduce((top, item) => (item.score > top.score ? item : top))
      : null
  const lowest =
    course.items.length > 0
      ? course.items.reduce((low, item) => (item.score < low.score ? item : low))
      : null

  return (
    <>
      <div className={styles.pageHead}>
        <p className={styles.meta}>Grades</p>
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
                <span>Lectures watched</span>
                <span className={styles.meta}>{course.lecturesLabel}</span>
              </li>
              <li className={styles.row}>
                <span>Letter grade</span>
                <span className={styles.meta}>{course.letter}</span>
              </li>
              {best && (
                <li className={styles.row}>
                  <span>Best mark</span>
                  <span className={styles.meta}>
                    {best.score} · {best.title}
                  </span>
                </li>
              )}
              {lowest && lowest !== best && (
                <li className={styles.row}>
                  <span>Lowest mark</span>
                  <span className={styles.meta}>
                    {lowest.score} · {lowest.title}
                  </span>
                </li>
              )}
            </ul>

            <p className={`${styles.sectionLabel} mt-4`}>
              How the final grade is built
            </p>
            <ul className={styles.list}>
              {gradeWeights.map((part) => (
                <li className={styles.row} key={part.label}>
                  <span>{part.label}</span>
                  <span className={styles.meta}>{part.weight}%</span>
                </li>
              ))}
            </ul>
            <p className={`${styles.bodyText} mt-3 mb-0`}>
              Assignments count for 40%, quizzes for 30% and lectures watched for
              30%. The overall above reflects work graded so far and settles as
              the rest of the course is marked.
            </p>

            {course.courseFeedback && (
              <div className={grades.feedback}>
                <p className={grades.feedbackLabel}>Instructor feedback</p>
                <p className={grades.feedbackText}>
                  “{course.courseFeedback}” — Youssef Sameh
                </p>
              </div>
            )}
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
                  <li
                    className={grades.itemRow}
                    key={`${item.type}-${item.title}`}
                  >
                    <div className={grades.itemHead}>
                      <span className={grades.itemTitle}>
                        <strong>{item.title}</strong>{' '}
                        <span className={styles.badge}>{item.type}</span>
                        {item === best && (
                          <span className={grades.markBadge}>Best mark</span>
                        )}
                        {item === lowest && lowest !== best && (
                          <span
                            className={`${grades.markBadge} ${grades.markBadgeLow}`}
                          >
                            Lowest mark
                          </span>
                        )}
                      </span>
                      <span className={`${styles.meta} ${grades.itemScore} mb-0`}>
                        {item.dateLabel} · <strong>{item.score}</strong>
                      </span>
                    </div>
                    {item.feedback && (
                      <p className={grades.itemFeedback}>
                        “{item.feedback}” — Youssef Sameh
                      </p>
                    )}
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
