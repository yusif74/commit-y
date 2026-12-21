import { Link } from 'react-router-dom'
import { courses, recentLectures } from '../../data/courses.js'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import styles from './MyCourses.module.css'

function MyCourses() {
  return (
    <>
      {courses.length === 0 ? (
        <EmptyState
          icon="fa-solid fa-book-open"
          title="No courses yet"
          text="Your courses will appear here once you are enrolled."
        />
      ) : (
      <div className="row g-3">
        {courses.map((course) => (
          <div className="col-12 col-md-6 col-xl-4" key={course.id}>
            <Link
              to={`/student/courses/${course.id}`}
              className={`${styles.card} ${styles.courseCard}`}
              aria-label={`Open ${course.title}`}
            >
              <div className="d-flex justify-content-between align-items-start gap-2">
                <p className={styles.meta}>
                  {course.lectures.length} lectures
                </p>
                <span className={styles.badge}>{course.status}</span>
              </div>
              <h2 className={styles.courseTitle}>{course.title}</h2>
              <div className={styles.progressTrack} aria-hidden="true">
                <div
                  className={styles.progressFill}
                  style={{ width: `${course.progressPercent}%` }}
                />
              </div>
              <div className="d-flex justify-content-between gap-2">
                <p className={`${styles.meta} mb-0`}>
                  {course.progressPercent > 0
                    ? `${course.progressPercent}% complete · ${course.completedLectures} of ${course.lectures.length}`
                    : 'Not started'}
                </p>
                <p className={`${styles.meta} mb-0`}>{course.nextLectureLabel}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
      )}

      <div className="row g-3 mt-1">
        <div className="col-12">
          <section className={styles.card}>
            <p className={styles.meta}>Recent lectures</p>
            {recentLectures.length === 0 ? (
              <p className={`${styles.meta} mb-0`}>No lectures watched yet.</p>
            ) : (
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
            )}
          </section>
        </div>
      </div>
    </>
  )
}

export default MyCourses
