import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getCourse } from '../../data/courses.js'
import styles from './CourseOverview.module.css'

const statusLabel = { done: 'Done', current: 'Resume', next: 'Next', locked: 'Locked' }

function CourseOverview() {
  const { courseId } = useParams()
  const [showAll, setShowAll] = useState(false)
  const course = getCourse(courseId)

  if (!course) return <Navigate to="/student/courses" replace />

  const current =
    course.lectures.find((item) => item.status === 'current') || course.lectures[0]
  const visibleLectures = showAll ? course.lectures : course.lectures.slice(6)

  return (
    <>
      <section className={styles.hero}>
        <div className="d-flex justify-content-between gap-3">
          <p className={styles.eyebrow}>Course</p>
          <p className={styles.heroMeta}>
            {course.term} · {course.lectures.length} lectures · {course.progressPercent}% complete
          </p>
        </div>
        <h1 className={styles.title}>{course.title}</h1>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mt-4">
          <p className={styles.heroText}>{course.longDescription}</p>
          <Link
            to={`/student/courses/${course.id}/lectures/${current.id}`}
            className="btn btn-lime"
          >
            Resume lesson {String(current.number).padStart(2, '0')}{' '}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <div className="row g-3 mt-1">
        <div className="col-12 col-xl-8">
          <section className={styles.card}>
            <div className="d-flex justify-content-between">
              <p className={styles.meta}>Lectures</p>
              <p className={styles.meta}>
                {course.completedLectures} of {course.lectures.length}
              </p>
            </div>
            <ul className={styles.list}>
              {visibleLectures.map((item) => {
                const row = (
                  <>
                    <span className={styles.number}>
                      {String(item.number).padStart(2, '0')}
                    </span>
                    <span className={styles.lectureText}>
                      <strong>{item.title}</strong>
                      <small>
                        {item.durationMin} min
                        {item.watchedLabel ? ` · ${item.watchedLabel}` : ''}
                        {item.status === 'current' && item.watchedPercent
                          ? ` · ${item.watchedPercent}% watched`
                          : ''}
                      </small>
                    </span>
                    <span
                      className={`${styles.badge} ${item.status === 'current' ? styles.badgeLime : ''}`}
                    >
                      {statusLabel[item.status]}
                    </span>
                  </>
                )
                return (
                  <li key={item.id}>
                    {item.status === 'locked' ? (
                      <div className={`${styles.row} ${styles.locked}`}>{row}</div>
                    ) : (
                      <Link
                        to={`/student/courses/${course.id}/lectures/${item.id}`}
                        className={styles.row}
                      >
                        {row}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
            <button
              type="button"
              className={styles.showAll}
              onClick={() => setShowAll((value) => !value)}
            >
              {showAll ? 'Show fewer lectures' : `Show all ${course.lectures.length} lectures`}{' '}
              <span aria-hidden="true">{showAll ? '↑' : '→'}</span>
            </button>
          </section>
        </div>

        <div className="col-12 col-xl-4">
          <aside className={`${styles.card} h-100 d-flex flex-column`}>
            <p className={styles.meta}>Your progress</p>
            <p className={styles.percent}>{course.progressPercent}%</p>
            <div className={styles.progressTrack} aria-hidden="true">
              <div
                className={styles.progressFill}
                style={{ width: `${course.progressPercent}%` }}
              />
            </div>
            <ul className={styles.list}>
              {course.stats.map((stat) => (
                <li key={stat.label} className={styles.statRow}>
                  <span>{stat.label}</span>
                  <span className={styles.meta}>{stat.value}</span>
                </li>
              ))}
            </ul>
            <p className={`${styles.meta} mt-4`}>Materials</p>
            <ul className={styles.list}>
              {course.materials.map((material) => (
                <li key={material.label} className={styles.statRow}>
                  <span>{material.label}</span>
                  <span className={styles.meta}>{material.type}</span>
                </li>
              ))}
            </ul>
            <p className={`${styles.meta} mt-auto pt-4 mb-0`}>{course.startedLabel}</p>
          </aside>
        </div>
      </div>
    </>
  )
}

export default CourseOverview
