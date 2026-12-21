import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getCourse } from '../../data/courses.js'
import styles from './LecturePlayer.module.css'

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.floor(totalSeconds % 60)
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function LecturePlayer() {
  const { courseId, lectureId } = useParams()
  const course = getCourse(courseId)
  const lecture = course?.lectures.find((item) => item.id === lectureId)

  if (!course || !lecture) return <Navigate to="/student/courses" replace />

  // Keyed by lecture so the preview player state resets per lecture.
  return <LecturePlayerInner key={lecture.id} course={course} lecture={lecture} />
}

function LecturePlayerInner({ course, lecture }) {
  const durationSeconds = lecture.durationMin * 60
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(() =>
    lecture.watchedPercent
      ? Math.round((lecture.watchedPercent / 100) * durationSeconds)
      : 0,
  )
  const [finished, setFinished] = useState(lecture.status === 'done')
  const [notes, setNotes] = useState(lecture.notes || '')

  useEffect(() => {
    if (!playing) return undefined
    const timer = setInterval(() => {
      setPosition((value) => {
        if (value + 1 >= durationSeconds) {
          setPlaying(false)
          return durationSeconds
        }
        return value + 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [playing, durationSeconds])

  const index = course.lectures.indexOf(lecture)
  const previous = course.lectures[index - 1]
  const next = course.lectures[index + 1]
  const chapters = lecture.chapters || []
  const materials = lecture.materials || [
    { label: 'Code from this lecture', type: 'ZIP' },
    { label: 'Transcript', type: 'PDF' },
  ]
  const progress = durationSeconds ? (position / durationSeconds) * 100 : 0

  function seek(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    setPosition(Math.round(ratio * durationSeconds))
  }

  return (
    <>
      <div className="row g-3">
        <div className="col-12 col-xl-8">
          <section className={styles.player}>
            <div className={styles.screen}>
              <p className={styles.lessonLabel}>
                Lesson {String(lecture.number).padStart(2, '0')} of {course.lectures.length}
              </p>
              <p className={styles.time}>
                {formatTime(position)} / {formatTime(durationSeconds)}
              </p>
              <button
                type="button"
                className={styles.playButton}
                onClick={() => setPlaying((value) => !value)}
                aria-label={playing ? 'Pause lecture preview' : 'Play lecture preview'}
              >
                <i className={`fa-solid ${playing ? 'fa-pause' : 'fa-play'}`} />
              </button>
              <p className={styles.previewNote}>Front-end preview — the real video connects with the backend.</p>
            </div>
            <div
              className={styles.seekTrack}
              onClick={seek}
              role="slider"
              aria-label="Lecture progress"
              aria-valuemin={0}
              aria-valuemax={durationSeconds}
              aria-valuenow={position}
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight') setPosition((v) => Math.min(durationSeconds, v + 10))
                if (event.key === 'ArrowLeft') setPosition((v) => Math.max(0, v - 10))
              }}
            >
              <div className={styles.seekFill} style={{ width: `${progress}%` }} />
            </div>
            <div className={styles.playerFooter}>
              <div>
                <h1 className={styles.title}>{lecture.title}</h1>
                <p className={styles.subtitle}>
                  {course.title} · {lecture.durationMin} min
                  {lecture.recordedLabel ? ` · ${lecture.recordedLabel}` : ''}
                </p>
              </div>
              <div className="d-flex gap-2">
                {previous && (
                  <Link
                    to={`/student/courses/${course.id}/lectures/${previous.id}`}
                    className={styles.navButton}
                  >
                    ← {String(previous.number).padStart(2, '0')}
                  </Link>
                )}
                {next && (
                  <Link
                    to={`/student/courses/${course.id}/lectures/${next.id}`}
                    className={styles.navButton}
                  >
                    {String(next.number).padStart(2, '0')} →
                  </Link>
                )}
              </div>
            </div>
          </section>

          <section className={`${styles.card} mt-3`}>
            <div className="d-flex justify-content-between">
              <p className={styles.meta}>Your notes</p>
              <p className={styles.meta}>{notes ? 'Saved 12:41' : ''}</p>
            </div>
            <textarea
              className={styles.notes}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Write your notes for this lecture…"
              rows={5}
              aria-label="Your notes"
            />
            <p className={`${styles.meta} mb-0`}>
              Notes save as you type · only you can see them
            </p>
          </section>
        </div>

        <div className="col-12 col-xl-4 d-flex flex-column gap-3">
          <aside className={styles.card}>
            <div className="d-flex justify-content-between">
              <p className={styles.meta}>Chapters</p>
              <p className={styles.meta}>{chapters.length || '—'}</p>
            </div>
            {chapters.length > 0 ? (
              <ul className={styles.list}>
                {chapters.map((chapter, chapterIndex) => {
                  const nextChapter = chapters[chapterIndex + 1]
                  const isCurrent =
                    position >= chapter.seconds &&
                    (!nextChapter || position < nextChapter.seconds)
                  return (
                    <li key={chapter.title}>
                      <button
                        type="button"
                        className={`${styles.chapterRow} ${isCurrent ? styles.chapterCurrent : ''}`}
                        onClick={() => setPosition(chapter.seconds)}
                        aria-current={isCurrent || undefined}
                      >
                        <span>{chapter.title}</span>
                        <span className={styles.meta}>{chapter.time}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className={styles.meta}>Chapters for this lecture are on the way.</p>
            )}
            <p className={`${styles.meta} mt-4`}>Materials</p>
            <ul className={styles.list}>
              {materials.map((material) => (
                <li key={material.label}>
                  {/* TODO: point this at the real file URL from the API
                      (e.g. material.url) once the backend serves materials. */}
                  <button
                    type="button"
                    className={styles.materialRow}
                    aria-label={`Download ${material.label} (${material.type})`}
                  >
                    <span className={styles.materialLabel}>
                      <i className="fa-solid fa-download" aria-hidden="true" />
                      {material.label}
                    </span>
                    <span className={styles.typeBadge}>{material.type}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <aside className={`${styles.card} d-flex flex-column`}>
            <p className={styles.meta}>Next lecture</p>
            {next ? (
              <>
                <p className={styles.nextTitle}>
                  {String(next.number).padStart(2, '0')} — {next.title}
                </p>
                <p className={styles.meta}>
                  {next.durationMin} min · unlocks when this one is finished
                </p>
              </>
            ) : (
              <p className={styles.nextTitle}>This is the last lecture.</p>
            )}
            <button
              type="button"
              className={`${styles.finishButton} mt-auto`}
              onClick={() => setFinished((value) => !value)}
              aria-pressed={finished}
            >
              {finished ? 'Finished ✓' : 'Mark as finished →'}
            </button>
          </aside>
        </div>
      </div>
    </>
  )
}

export default LecturePlayer
