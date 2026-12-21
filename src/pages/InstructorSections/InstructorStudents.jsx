import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { instructorStudents } from '../../data/instructor.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import shared from '../studentShared.module.css'
import styles from './instructorShared.module.css'

const filters = ['All', 'Pending', 'Approved', 'Paused']
// Students are grouped by course so a long list stays easy to scan.
const courseOrder = [
  'Front-End Development',
  'JavaScript Fundamentals',
  'Node.js and Express',
]

function initials(name) {
  return name.split(' ').map((part) => part[0]).slice(0, 2).join('')
}

export function InstructorStudents() {
  const [filter, setFilter] = useState('All')
  const shown = instructorStudents.filter(
    (student) => filter === 'All' || student.status === filter,
  )
  const groups = courseOrder
    .map((course) => ({
      course,
      students: shown.filter((student) => student.course === course),
    }))
    .filter((group) => group.students.length > 0)
  const pendingCount = instructorStudents.filter((s) => s.status === 'Pending').length

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>Students</h1>
        <p className={shared.pageSub}>
          {instructorStudents.length} students shown · {pendingCount} waiting for approval.
          Approving a student gives them access to the course they picked.
        </p>
      </div>

      <div className={styles.chips} role="group" aria-label="Filter students">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            className={`${styles.chip} ${filter === item ? styles.chipActive : ''}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <EmptyState
          icon="fa-solid fa-user-group"
          title="No students here"
          text="Students in this group will appear here."
        />
      ) : (
        groups.map((group) => (
          <section key={group.course} className={styles.studentGroup}>
            <div className={styles.groupHead}>
              <h2 className={styles.groupTitle}>{group.course}</h2>
              <span className={shared.badge}>
                {group.students.length}{' '}
                {group.students.length === 1 ? 'student' : 'students'}
              </span>
            </div>
            <ul className={styles.studentList}>
              {group.students.map((student) => (
                <li key={student.id}>
                  <Link
                    to={`/instructor/students/${student.id}`}
                    className={styles.studentRow}
                    aria-label={`Open ${student.name}`}
                  >
                    <span className={styles.miniAvatar} aria-hidden="true">
                      {initials(student.name)}
                    </span>
                    <span className={styles.studentInfo}>
                      <span className={styles.studentName}>{student.name}</span>
                      <span className={styles.studentMeta}>{student.email}</span>
                    </span>
                    <span className={styles.studentProgress}>
                      {student.status === 'Pending'
                        ? 'Waiting for approval'
                        : `${student.progressPercent}% complete`}
                      {student.averageMark !== null && (
                        <span className={styles.studentMeta}>
                          {' '}· Average {student.averageMark}
                        </span>
                      )}
                    </span>
                    <span
                      className={`${shared.badge} ${student.status === 'Pending' ? shared.badgeDue : ''}`}
                    >
                      {student.status}
                    </span>
                    <span className={styles.rowArrow} aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}

      <div className={shared.backRow}>
        <BackButton to="/instructor/dashboard" label="Back to dashboard" />
      </div>
    </>
  )
}

export function InstructorStudentDetail() {
  const { studentId } = useParams()
  const student = instructorStudents.find((item) => item.id === studentId)
  const [status, setStatus] = useState(student?.status)
  const [notice, setNotice] = useState('')

  if (!student) {
    return (
      <EmptyState
        icon="fa-solid fa-user-group"
        title="Student not found"
        text="This student is not on your list."
      />
    )
  }

  function decide(nextStatus, message) {
    // TODO: send the decision to the API with axios once the backend is
    // ready, e.g. await axios.post(`/instructor/students/${student.id}/status`, { status: nextStatus })
    setStatus(nextStatus)
    setNotice(message)
  }

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>{student.name}</h1>
        <p className={shared.pageSub}>{student.email} · {status}</p>
      </div>

      {notice && <p className={styles.notice} role="status">{notice}</p>}

      <div className="row g-3 g-md-4">
        <div className="col-12 col-lg-4">
          <section className={`${shared.card} ${styles.panel}`}>
            <span className={styles.avatar} aria-hidden="true">{initials(student.name)}</span>
            <p className={shared.meta}>{student.course}</p>
            <ul className={shared.list}>
              <li className={shared.row}><span>Average mark</span><span className={shared.meta}>{student.averageMark ?? '—'}</span></li>
              <li className={shared.row}><span>Attendance</span><span className={shared.meta}>{student.attendance}</span></li>
              <li className={shared.row}><span>On time</span><span className={shared.meta}>{student.onTime}</span></li>
              <li className={shared.row}><span>Enrolled</span><span className={shared.meta}>{student.enrolledLabel}</span></li>
              <li className={shared.row}><span>Last active</span><span className={shared.meta}>{student.lastActive}</span></li>
            </ul>
            <div className={styles.actions}>
              {status === 'Pending' && (
                <>
                  <button type="button" className={styles.primaryBtn}
                    onClick={() => decide('Approved', `${student.name} approved. They can sign in now.`)}>
                    Approve
                  </button>
                  <button type="button" className={styles.quietBtn}
                    onClick={() => decide('Rejected', `${student.name} rejected. Their account stays closed.`)}>
                    Reject
                  </button>
                </>
              )}
              {status === 'Approved' && (
                <button type="button" className={styles.quietBtn}
                  onClick={() => decide('Paused', `${student.name}'s access is paused.`)}>
                  Pause access
                </button>
              )}
              {status === 'Paused' && (
                <button type="button" className={styles.primaryBtn}
                  onClick={() => decide('Approved', `${student.name}'s access is back on.`)}>
                  Resume access
                </button>
              )}
            </div>
          </section>
        </div>

        <div className="col-12 col-lg-8">
          <section className={`${shared.card} ${styles.panel}`}>
            <h2 className={styles.panelTitle}>Progress</h2>
            {student.progress.length === 0 ? (
              <p className={shared.bodyText}>No progress yet. It starts once the account is approved.</p>
            ) : (
              student.progress.map((item) => (
                <div key={item.course}>
                  <div className="d-flex justify-content-between gap-2">
                    <span>{item.course}</span>
                    <span className={shared.meta}>{item.label} · {item.percent}%</span>
                  </div>
                  <div className={styles.progressTrack} aria-hidden="true">
                    <div className={styles.progressFill} style={{ width: `${item.percent}%` }} />
                  </div>
                </div>
              ))
            )}
          </section>

          <section className={`${shared.card} ${styles.panel} mt-3 mt-md-4`}>
            <h2 className={styles.panelTitle}>Recent work</h2>
            {student.recentWork.length === 0 ? (
              <p className={shared.bodyText}>Nothing submitted yet.</p>
            ) : (
              <ul className={shared.list}>
                {student.recentWork.map((item) => (
                  <li key={item.title} className={shared.row}>
                    <span>{item.title}</span>
                    <span className={shared.meta}>{item.mark} · {item.label}</span>
                  </li>
                ))}
              </ul>
            )}
            {student.note && <p className={`${shared.bodyText} mt-3 mb-0`}>{student.note}</p>}
          </section>
        </div>
      </div>

      <div className={shared.backRow}>
        <BackButton to="/instructor/students" label="Back to students" />
        <BackButton to="/instructor/dashboard" label="Back to dashboard" />
      </div>
    </>
  )
}
