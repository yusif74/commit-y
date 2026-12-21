import { Link, useParams } from 'react-router-dom'
import { instructorGrades } from '../../data/instructor.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import shared from '../studentShared.module.css'
import styles from './instructorShared.module.css'

export function InstructorGrades() {
  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>Grades</h1>
        <p className={shared.pageSub}>Your courses, graded as you go.</p>
      </div>

      {instructorGrades.length === 0 ? (
        <EmptyState
          icon="fa-solid fa-chart-simple"
          title="No grades yet"
          text="Course grades will appear here as work is marked."
        />
      ) : (
        <div className="row g-3">
          {instructorGrades.map((course) => (
            <div className="col-12 col-md-6 col-xl-4" key={course.courseId}>
              <Link
                to={`/instructor/grades/${course.courseId}`}
                className={`${shared.card} ${shared.clickCard}`}
                aria-label={`Open grades for ${course.courseTitle}`}
              >
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <p className={shared.meta}>{course.students} students</p>
                  <span className={shared.badge}>
                    {course.average !== null ? 'Graded' : 'No grades yet'}
                  </span>
                </div>
                <h2 className={shared.cardTitle}>{course.courseTitle}</h2>
                <p className={shared.gradeScore}>
                  {course.average !== null ? `Average ${course.average}` : '—'}
                </p>
                <div className={shared.cardFoot}>
                  <p className={shared.meta}>{course.rows.length} students shown</p>
                  <p className={shared.meta}>Open →</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}

      <div className={shared.backRow}>
        <BackButton to="/instructor/dashboard" label="Back to dashboard" />
      </div>
    </>
  )
}

export function InstructorGradeDetail() {
  const { courseId } = useParams()
  const course = instructorGrades.find((item) => item.courseId === courseId)

  if (!course) {
    return (
      <EmptyState
        icon="fa-solid fa-chart-simple"
        title="Course not found"
        text="These grades are not on your list."
      />
    )
  }

  const maxCount = Math.max(1, ...course.distribution.map((item) => item.count))

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>{course.courseTitle}</h1>
        <p className={shared.pageSub}>
          {course.students} students
          {course.average !== null ? ` · average ${course.average}` : ''}
        </p>
      </div>

      {course.rows.length === 0 ? (
        <EmptyState
          icon="fa-solid fa-chart-simple"
          title="No grades yet"
          text="Grades for this course will appear here as work is marked."
        />
      ) : (
        <div className="row g-3 g-md-4">
          <div className="col-12 col-lg-8">
            <section className={`${shared.card} ${styles.panel}`}>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Student</th><th>Assignments</th><th>Quizzes</th>
                      <th>Overall</th><th>Standing</th>
                    </tr>
                  </thead>
                  <tbody>
                    {course.rows.map((row) => (
                      <tr key={row.student}>
                        <td>{row.student}</td>
                        <td>{row.assignments}</td>
                        <td>{row.quizzes ?? '—'}</td>
                        <td>{row.overall}</td>
                        <td>
                          <span className={`${shared.badge} ${row.standing === 'Pass' ? shared.badgeDue : ''}`}>
                            {row.standing}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
          <div className="col-12 col-lg-4">
            <section className={`${shared.card} ${styles.panel}`}>
              <h2 className={styles.panelTitle}>Distribution</h2>
              <ul className={shared.list}>
                {course.distribution.map((item) => (
                  <li key={item.range} className={shared.row}>
                    <span>{item.range}</span>
                    <span className={styles.distBar} aria-hidden="true">
                      <span
                        className={styles.distFill}
                        style={{ display: 'block', width: `${(item.count / maxCount) * 100}%` }}
                      />
                    </span>
                    <span className={shared.meta}>{item.count}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      )}

      <div className={shared.backRow}>
        <BackButton to="/instructor/grades" label="Back to grades" />
        <BackButton to="/instructor/dashboard" label="Back to dashboard" />
      </div>
    </>
  )
}
