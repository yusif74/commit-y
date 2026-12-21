import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { instructorGrades } from '../../data/instructor.js'
import { downloadCsv } from '../../utils/csv.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import shared from '../studentShared.module.css'
import styles from './instructorShared.module.css'

function initials(name) {
  return name.split(' ').map((part) => part[0]).slice(0, 2).join('')
}

function Toggle({ id, label, hint, checked, onChange }) {
  return (
    <div className={styles.toggleRow}>
      <span className={styles.toggleText}>
        <label htmlFor={id} className={styles.toggleLabel}>{label}</label>
        {hint && <span className={styles.toggleHint}>{hint}</span>}
      </span>
      <span className={styles.switch}>
        <input
          id={id}
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className={styles.switchTrack} aria-hidden="true" />
      </span>
    </div>
  )
}

// One page: pick a course, see its students as small stacked rows —
// built to stay quick to scan when there are many students.
export function InstructorGrades({ initialCourseId } = {}) {
  const [courseId, setCourseId] = useState(
    initialCourseId ?? instructorGrades[0]?.courseId,
  )
  const course =
    instructorGrades.find((item) => item.courseId === courseId) ??
    instructorGrades[0]
  const maxCount = Math.max(
    1,
    ...(course?.distribution.map((item) => item.count) ?? []),
  )
  // Publish/lock state per course, kept locally until the backend lands.
  const [release, setRelease] = useState(() =>
    Object.fromEntries(
      instructorGrades.map((item) => [
        item.courseId,
        {
          published: item.gradesPublished ?? false,
          locked: item.gradesLocked ?? false,
        },
      ]),
    ),
  )
  const courseRelease = course
    ? release[course.courseId] || { published: false, locked: false }
    : { published: false, locked: false }

  function updateRelease(patch) {
    // TODO: save through the API with axios once the backend is ready,
    // e.g. await axios.patch(`/instructor/grades/${course.courseId}`, patch)
    setRelease((current) => ({
      ...current,
      [course.courseId]: { ...courseRelease, ...patch },
    }))
  }

  function exportGrades() {
    // Real CSV download of the selected course's grades from mock rows.
    // TODO: fetch grades with axios once the backend is ready, e.g.
    // const { data } = await axios.get(`/instructor/grades/${course.courseId}`)
    downloadCsv(
      `${course.courseId}-grades.csv`,
      ['Student', 'Course', 'Assignments', 'Quizzes', 'Overall', 'Standing'],
      course.rows.map((row) => [
        row.student,
        course.courseTitle,
        row.assignments ?? '',
        row.quizzes ?? '',
        row.overall ?? '',
        row.standing,
      ]),
    )
  }

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>Grades</h1>
        <p className={shared.pageSub}>
          Pick a course to see the students enrolled in it and how they are doing.
        </p>
      </div>

      {instructorGrades.length === 0 || !course ? (
        <EmptyState
          icon="fa-solid fa-chart-simple"
          title="No grades yet"
          text="Course grades will appear here as work is marked."
        />
      ) : (
        <>
          <div className={styles.chips} role="group" aria-label="Choose a course">
            {instructorGrades.map((item) => (
              <button
                key={item.courseId}
                type="button"
                aria-pressed={course.courseId === item.courseId}
                className={`${styles.chip} ${course.courseId === item.courseId ? styles.chipActive : ''}`}
                onClick={() => setCourseId(item.courseId)}
              >
                {item.courseTitle}
              </button>
            ))}
          </div>

          <div className={styles.groupHead}>
            <h2 className={styles.groupTitle}>{course.courseTitle}</h2>
            <span className={shared.badge}>
              {course.students} students
              {course.average !== null ? ` · Average ${course.average}` : ''}
            </span>
          </div>

          <section className={`${shared.card} ${styles.panel} mb-3 mb-md-4`}>
            <div className={styles.headRow}>
              <h3 className={styles.panelTitle}>Release grades</h3>
              <span
                className={`${shared.badge} ${courseRelease.published ? shared.badgeDue : ''}`}
                role="status"
              >
                {courseRelease.published ? 'Published' : 'Not published'}
                {courseRelease.locked ? ' · Locked' : ''}
              </span>
            </div>
            <Toggle
              id="gradesPublished"
              label="Publish grades to students"
              hint={
                courseRelease.published
                  ? 'Students can see these grades now.'
                  : 'Students cannot see these grades yet.'
              }
              checked={courseRelease.published}
              onChange={(published) => updateRelease({ published })}
            />
            <Toggle
              id="gradesLocked"
              label="Lock grades"
              hint={
                courseRelease.locked
                  ? 'Marks are locked and cannot be changed.'
                  : 'Lock once marking is finished for this course.'
              }
              checked={courseRelease.locked}
              onChange={(locked) => updateRelease({ locked })}
            />
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.quietBtn}
                onClick={exportGrades}
                disabled={course.rows.length === 0}
              >
                <i className="fa-solid fa-download" aria-hidden="true" /> Export CSV
              </button>
            </div>
          </section>

          {course.rows.length === 0 ? (
            <EmptyState
              icon="fa-solid fa-chart-simple"
              title="No grades yet"
              text="Grades for this course will appear here as work is marked."
            />
          ) : (
            <>
              <ul className={styles.studentList}>
                {course.rows.map((row) => (
                  <li key={row.student} className={styles.gradeRow}>
                    <span className={styles.miniAvatar} aria-hidden="true">
                      {initials(row.student)}
                    </span>
                    <span className={styles.studentInfo}>
                      <span className={styles.studentName}>{row.student}</span>
                      <span className={styles.studentMeta}>
                        Assignments {row.assignments} · Quizzes {row.quizzes ?? '—'}
                      </span>
                    </span>
                    <span className={styles.gradeOverall}>
                      {row.overall}
                      <span className={styles.studentMeta}> overall</span>
                    </span>
                    <span
                      className={`${shared.badge} ${row.standing === 'Pass' ? shared.badgeDue : ''}`}
                    >
                      {row.standing}
                    </span>
                  </li>
                ))}
              </ul>

              {course.distribution.length > 0 && (
                <section className={`${shared.card} ${styles.panel} mt-3 mt-md-4`}>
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
              )}
            </>
          )}
        </>
      )}

      <div className={shared.backRow}>
        <BackButton to="/instructor/dashboard" label="Back to dashboard" />
      </div>
    </>
  )
}

// Deep links to a course keep working: same page, that course pre-selected.
export function InstructorGradeDetail() {
  const { courseId } = useParams()
  return <InstructorGrades key={courseId} initialCourseId={courseId} />
}
