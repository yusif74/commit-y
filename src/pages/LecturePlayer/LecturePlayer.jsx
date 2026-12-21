import { useEffect, useRef, useState } from 'react'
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

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]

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
  const [volume, setVolume] = useState(0.8)
  const [muted, setMuted] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [speedOpen, setSpeedOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const playerRef = useRef(null)
  // TODO: when the backend serves the real video, render a <video> here and
  // wire these same controls to it (video.playbackRate = speed,
  // video.volume = muted ? 0 : volume, video.currentTime for seek/skip).

  useEffect(() => {
    if (!playing) return undefined
    const timer = setInterval(() => {
      setPosition((value) => {
        const nextValue = value + speed * 0.25
        if (nextValue >= durationSeconds) {
          setPlaying(false)
          return durationSeconds
        }
        return nextValue
      })
    }, 250)
    return () => clearInterval(timer)
  }, [playing, durationSeconds, speed])

  useEffect(() => {
    function onFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange)
  }, [])

  const index = course.lectures.indexOf(lecture)
  const previous = course.lectures[index - 1]
  const next = course.lectures[index + 1]
  const chapters = lecture.chapters || []
  const materials = lecture.materials || [
    { label: 'Code from this lecture', type: 'ZIP' },
    { label: 'Transcript', type: 'PDF' },
  ]
  const progress = durationSeconds ? (position / durationSeconds) * 100 : 0

  function skipBy(seconds) {
    setPosition((value) => Math.min(durationSeconds, Math.max(0, value + seconds)))
  }

  function toggleMute() {
    setMuted((value) => !value)
  }

  function changeVolume(event) {
    const nextVolume = Number(event.target.value)
    setVolume(nextVolume)
    setMuted(nextVolume === 0)
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await playerRef.current?.requestFullscreen()
      }
    } catch {
      // Fullscreen can be blocked by the browser; controls stay usable inline.
    }
  }

  function onPlayerKeyDown(event) {
    const target = event.target
    if (target.closest('input, textarea, select, [contenteditable="true"]')) return
    const key = event.key.toLowerCase()
    if (key === ' ' || key === 'k') {
      if (target.closest('button, a')) return
      event.preventDefault()
      setPlaying((value) => !value)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      skipBy(10)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      skipBy(-10)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setVolume((value) => Math.min(1, Math.round((value + 0.1) * 10) / 10))
      setMuted(false)
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      setVolume((value) => Math.max(0, Math.round((value - 0.1) * 10) / 10))
    } else if (key === 'm') {
      toggleMute()
    } else if (key === 'f') {
      toggleFullscreen()
    } else if (event.key === 'Escape') {
      setSpeedOpen(false)
    }
  }

  const volumeIcon = muted || volume === 0
    ? 'fa-volume-xmark'
    : volume < 0.5
      ? 'fa-volume-low'
      : 'fa-volume-high'

  function seek(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    setPosition(Math.round(ratio * durationSeconds))
  }

  return (
    <>
      <div className="row g-3">
        <div className="col-12 col-xl-8">
          <section className={styles.player} ref={playerRef} tabIndex={0} onKeyDown={onPlayerKeyDown} aria-label="Lecture video player">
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
              aria-valuenow={Math.round(position)}
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight') setPosition((v) => Math.min(durationSeconds, v + 10))
                if (event.key === 'ArrowLeft') setPosition((v) => Math.max(0, v - 10))
              }}
            >
              <div className={styles.seekFill} style={{ width: `${progress}%` }} />
            </div>
            <div className={styles.controlsBar}>
              <div className={styles.controlsGroup}>
                <button type="button" className={styles.controlButton} onClick={() => setPlaying((v) => !v)} aria-label={playing ? 'Pause' : 'Play'}>
                  <i className={`fa-solid ${playing ? 'fa-pause' : 'fa-play'}`} aria-hidden="true" />
                </button>
                <button type="button" className={styles.controlButton} onClick={() => skipBy(-10)} aria-label="Back 10 seconds">
                  <i className="fa-solid fa-rotate-left" aria-hidden="true" />
                  <span className={styles.skipLabel}>10</span>
                </button>
                <button type="button" className={styles.controlButton} onClick={() => skipBy(10)} aria-label="Forward 10 seconds">
                  <i className="fa-solid fa-rotate-right" aria-hidden="true" />
                  <span className={styles.skipLabel}>10</span>
                </button>
                <div className={styles.volumeGroup}>
                  <button type="button" className={styles.controlButton} onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'} aria-pressed={muted}>
                    <i className={`fa-solid ${volumeIcon}`} aria-hidden="true" />
                  </button>
                  <input
                    type="range"
                    className={styles.volumeSlider}
                    min="0"
                    max="1"
                    step="0.05"
                    value={muted ? 0 : volume}
                    onChange={changeVolume}
                    aria-label="Volume"
                  />
                </div>
                <span className={styles.controlsTime}>
                  {formatTime(position)} / {formatTime(durationSeconds)}
                </span>
              </div>
              <div className={styles.controlsGroup}>
                <div
                  className={styles.speedWrap}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setSpeedOpen(false)
                  }}
                >
                  <button
                    type="button"
                    className={styles.speedButton}
                    onClick={() => setSpeedOpen((v) => !v)}
                    aria-haspopup="listbox"
                    aria-expanded={speedOpen}
                    aria-label={`Playback speed ${speed}x`}
                  >
                    {speed}x
                  </button>
                  {speedOpen && (
                    <div className={styles.speedMenu} role="listbox" aria-label="Playback speed">
                      {SPEEDS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          role="option"
                          aria-selected={option === speed}
                          className={`${styles.speedOption} ${option === speed ? styles.speedOptionActive : ''}`}
                          onClick={() => {
                            setSpeed(option)
                            setSpeedOpen(false)
                          }}
                        >
                          <span>{option === 1 ? 'Normal' : `${option}x`}</span>
                          {option === speed && <i className="fa-solid fa-check" aria-hidden="true" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  className={styles.fullscreenButton}
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Exit full screen' : 'Full screen'}
                  aria-pressed={isFullscreen}
                >
                  <i className={`fa-solid ${isFullscreen ? 'fa-compress' : 'fa-expand'}`} aria-hidden="true" />
                  <span>{isFullscreen ? 'Exit' : 'Full screen'}</span>
                </button>
              </div>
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
