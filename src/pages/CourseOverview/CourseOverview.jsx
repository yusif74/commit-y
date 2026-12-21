import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getCourse } from '../../data/courses.js'
import styles from './CourseOverview.module.css'

const statusLabel = { done: 'Done', current: 'Resume', next: 'Next', locked: 'Locked' }

const materialIcon = {
  PDF: 'fa-regular fa-file-pdf',
  ZIP: 'fa-regular fa-file-zipper',
}

const materialDetail = {
  'Course notes': 'Notes for the whole course',
  'Starter files': 'Code to start the exercises from',
  'Course outline': 'What this course covers, lecture by lecture',
  'Code from this lecture': 'The finished code from the video',
  Transcript: 'Everything said in the lecture, as text',
}

// "7 of 12" -> { done: 7, total: 12, percent: 58 }
function parseStat(value) {
  const match = /^(\d+) of (\d+)$/.exec(value)
  if (!match) return null
  const done = Number(match[1])
  const total = Number(match[2])
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 }
}

function formatMinutes(totalMinutes) {
  const rounded = Math.round(totalMinutes)
  if (rounded < 60) return `${rounded} min`
  const hours = Math.floor(rounded / 60)
  const minutes = rounded % 60
  return minutes ? `${hours}h ${minutes}m` : `${hours}h`
}

function CourseOverview() {
  const { courseId } = useParams()
  const [showAll, setShowAll] = useState(false)
  const [materialNotice, setMaterialNotice] = useState('')
  const course = getCourse(courseId)

  if (!course) return <Navigate to="/student/courses" replace />

  const current =
    course.lectures.find((item) => item.status === 'current') || course.lectures[0]
  const visibleLectures = showAll ? course.lectures : course.lectures.slice(6)

  const lecturesLeft = course.lectures.filter((item) => item.status !== 'done')
  const minutesLeft = lecturesLeft.reduce((sum, item) => {
    if (item.status === 'current' && item.watchedPercent) {
      return sum + item.durationMin * (1 - item.watchedPercent / 100)
    }
    return sum + item.durationMin
  }, 0)
  const nextUp =
    course.lectures.find((item) => item.status === 'current') ||
    course.lectures.find((item) => item.status === 'next')

  // Course-level files first, then anything attached to a lecture.
  // TODO: load real download URLs from the API once the backend is ready,
  // e.g. const { data } = await axios.get(`/student/courses/${course.id}/materials`)
  const materials = [
    ...course.materials.map((material) => ({
      ...material,
      detail: materialDetail[material.label] || 'Course material',
    })),
    ...course.lectures.flatMap((item) =>
      (item.materials || []).map((material) => ({
        ...material,
        detail: `Lecture ${String(item.number).padStart(2, '0')} · ${item.title}`,
      })),
    ),
  ]

  function handleMaterialClick(material) {
    // TODO: download the file from the API once the backend is ready,
    // e.g. const { data } = await axios.get(material.downloadUrl, { responseType: 'blob' })
    setMaterialNotice(
      `${material.label} will download here once course files are connected — front-end preview for now.`,
    )
  }

  return (
    <>
      <section className={styles.hero}>
        <div className="d-flex justify-content-between gap-3">
          <p className={styles.eyebrow}>Course</p>
          <p className={styles.heroMeta}>
            {course.lectures.length} lectures · {course.progressPercent}% complete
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
          <aside className={`${styles.card} ${styles.sideCard}`}>
            <p className={styles.meta}>Your progress</p>
            <p className={styles.percent}>{course.progressPercent}%</p>
            <div className={styles.progressTrack} aria-hidden="true">
              <div
                className={styles.progressFill}
                style={{ width: `${course.progressPercent}%` }}
              />
            </div>

            <ul className={styles.list}>
              {course.stats.map((stat) => {
                const parsed = parseStat(stat.value)
                return (
                  <li key={stat.label} className={styles.statBlock}>
                    <div className={styles.statHead}>
                      <span>{stat.label}</span>
                      <span className={styles.meta}>
                        {stat.value}
                        {parsed ? ` · ${parsed.percent}%` : ''}
                      </span>
                    </div>
                    {parsed && (
                      <div className={styles.miniTrack} aria-hidden="true">
                        <div
                          className={styles.miniFill}
                          style={{ width: `${parsed.percent}%` }}
                        />
                      </div>
                    )}
                  </li>
                )
              })}
              <li className={styles.statRow}>
                <span>Lectures left</span>
                <span className={styles.meta}>
                  {lecturesLeft.length === 0
                    ? 'All done'
                    : `${lecturesLeft.length} · about ${formatMinutes(minutesLeft)}`}
                </span>
              </li>
              {nextUp && (
                <li className={styles.statRow}>
                  <span>Next up</span>
                  <span className={`${styles.meta} ${styles.nextUp}`}>
                    {String(nextUp.number).padStart(2, '0')} {nextUp.title}
                  </span>
                </li>
              )}
            </ul>
            <p className={`${styles.meta} mt-3 mb-0`}>{course.startedLabel}</p>
          </aside>

          <section className={`${styles.card} ${styles.sideCard} mt-3`}>
            <p className={styles.meta}>Materials</p>
            <ul className={styles.list}>
              {materials.map((material) => (
                <li key={`${material.label}-${material.detail}`}>
                  <button
                    type="button"
                    className={styles.materialRow}
                    onClick={() => handleMaterialClick(material)}
                    aria-label={`Download ${material.label} (${material.type})`}
                  >
                    <span className={styles.materialIcon} aria-hidden="true">
                      <i className={materialIcon[material.type] || 'fa-regular fa-file'} />
                    </span>
                    <span className={styles.materialText}>
                      <strong>{material.label}</strong>
                      <small>{material.detail}</small>
                    </span>
                    <span className={styles.badge}>{material.type}</span>
                    <i
                      className={`fa-solid fa-arrow-down ${styles.materialArrow}`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
            {materialNotice && (
              <p className={styles.materialNotice} role="status">
                {materialNotice}
              </p>
            )}
          </section>
        </div>
      </div>
    </>
  )
}

export default CourseOverview
