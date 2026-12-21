import { Link } from 'react-router-dom'
import { courses, recentLectures, termDates } from '../../data/courses.js'
import styles from './MyCourses.module.css'

function MyCourses() {
  return (
    <>
      <div className="row g-3">
        {courses.map((course) => (
          <div className="col-12 col-md-6 col-xl-4" key={course.id}>
            <article className={styles.card}>
              <div className="d-flex justify-content-between align-items-start gap-2">
                <p className={styles.meta}>
                  {course.term} · {course.lectures.length} lectures
                </p>
                <span className={styles.badge}>{course.status}</span>
              </div>
              <h2 className={styles.courseTitle}>{course.title}</h2>
              <p className={styles.description}>{course.description}</p>
              <div className={styles.progressTrack} aria-hidden="true">
                <div
                  className={styles.progressFill}
                  style={{ width: `${course.progressPercent}%` }}
                />
              </div>
              <div className="d-flex justify-content-between gap-2">
                <p className={styles.meta}>
                  {course.progressPercent > 0
                    ? `${course.progressPercent}% complete · ${course.completedLectures} of ${course.lectures.length}`
                    : 'Not started'}
                </p>
                <p className={styles.meta}>{course.nextLectureLabel}</p>
              </div>
              <Link to={`/student/courses/${course.id}`} className="text-link">
                {course.progressPercent > 0 ? 'Open course' : 'See the outline'}{' '}
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        ))}
      </div>

      <div className="row g-3 mt-1">
        <div className="col-12 col-xl-8">
          <section className={styles.card}>
            <p className={styles.meta}>Recent lectures</p>
            <ul className={styles.list}>
              {recentLectures.map((item) => (
                <li key={item.title}>
                  <Link
                    to={`/student/courses/${item.courseId}/lectures/${item.lectureId}`}
                    className={styles.row}
                  >
                    <span>{item.title}</span>
                    <span className={styles.meta}>{item.meta}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div className="col-12 col-xl-4">
          <section className={`${styles.card} h-100 d-flex flex-column`}>
            <p className={styles.meta}>Term dates</p>
            <ul className={styles.list}>
              {termDates.map((item) => (
                <li key={item.label} className={styles.row}>
                  <span>{item.label}</span>
                  <span className={styles.meta}>{item.value}</span>
                </li>
              ))}
            </ul>
            <p className={`${styles.meta} mt-auto pt-4 mb-0`}>
              Lectures go up on Monday and Thursday.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}

export default MyCourses
