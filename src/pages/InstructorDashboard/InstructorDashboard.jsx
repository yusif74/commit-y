import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  instructorStats,
  pendingApprovals,
  needsGrading,
  upcoming,
} from '../../data/instructor.js'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import shared from '../studentShared.module.css'
import styles from './InstructorDashboard.module.css'

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
}

function InstructorDashboard() {
  const [pending, setPending] = useState(pendingApprovals)
  const [notice, setNotice] = useState('')

  function decide(student, decision) {
    // TODO: send the decision to the API with axios once the backend is
    // ready, e.g. await axios.post(`/instructor/students/${student.id}/${decision}`)
    setPending((current) => current.filter((item) => item.id !== student.id))
    setNotice(
      decision === 'approve'
        ? `${student.name} approved. They can sign in now.`
        : `${student.name} rejected. Their account stays closed.`,
    )
  }

  const { students, courses } = instructorStats

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>Dashboard</h1>
        <p className={shared.pageSub}>
          Welcome back, Youssef. Here is what needs you today.
        </p>
      </div>

      {notice && (
        <p className={styles.notice} role="status">
          {notice}
        </p>
      )}

      <div className="row g-3 g-md-4 mb-3 mb-md-4">
        <div className="col-12 col-md-4">
          <section className={`${shared.card} ${styles.statCard}`}>
            <p className={shared.meta}>Pending approval</p>
            <p className={styles.statNumber}>{pending.length}</p>
            <p className={styles.statText}>
              {pending.length === 1
                ? 'student asked to join and is waiting on you'
                : 'students asked to join and are waiting on you'}
            </p>
            <button
              type="button"
              className={styles.cardLinkBtn}
              onClick={() =>
                document
                  .getElementById('pending-approvals')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            >
              Review students <span aria-hidden="true">→</span>
            </button>
          </section>
        </div>
        <div className="col-12 col-md-4">
          <Link
            to="/instructor/students"
            className={`${shared.card} ${shared.clickCard} ${styles.statCard}`}
          >
            <p className={shared.meta}>Students</p>
            <p className={styles.statNumber}>{students.total}</p>
            <p className={styles.statText}>
              {students.active} active · {pending.length} pending
            </p>
            <p className={styles.statFoot}>{students.joinedThisMonth} joined this month</p>
          </Link>
        </div>
        <div className="col-12 col-md-4">
          <Link
            to="/instructor/courses"
            className={`${shared.card} ${shared.clickCard} ${styles.statCard}`}
          >
            <p className={shared.meta}>Courses</p>
            <p className={styles.statNumber}>{courses.total}</p>
            <p className={styles.statText}>
              {courses.published} published · {courses.draft} draft
            </p>
            <p className={styles.statFoot}>{courses.lecturesLive} lectures live</p>
          </Link>
        </div>
      </div>

      <div className="row g-3 g-md-4">
        <div className="col-12 col-lg-7">
          <section id="pending-approvals" className={`${shared.card} ${styles.panel}`}>
            <div className={styles.panelHead}>
              <h2 className={styles.panelTitle}>Pending approval</h2>
              <span className={shared.badge}>
                {pending.length} {pending.length === 1 ? 'student' : 'students'}
              </span>
            </div>
            {pending.length === 0 ? (
              <EmptyState
                icon="fa-solid fa-user-check"
                title="No one is waiting"
                text="New students who ask to join will appear here for your approval."
              />
            ) : (
              <ul className={shared.list}>
                {pending.map((student) => (
                  <li key={student.id} className={styles.approvalRow}>
                    <span className={styles.miniAvatar} aria-hidden="true">
                      {initials(student.name)}
                    </span>
                    <span className={styles.approvalInfo}>
                      <span className={styles.approvalName}>{student.name}</span>
                      <span className={styles.approvalMeta}>
                        {student.course} · {student.requestedLabel}
                      </span>
                    </span>
                    <span className={styles.approvalActions}>
                      <button
                        type="button"
                        className={styles.approveBtn}
                        onClick={() => decide(student, 'approve')}
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        className={styles.rejectBtn}
                        onClick={() => decide(student, 'reject')}
                      >
                        Reject
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className={`${shared.card} ${styles.panel} mt-3 mt-md-4`}>
            <div className={styles.panelHead}>
              <h2 className={styles.panelTitle}>Needs grading</h2>
              <span className={shared.badge}>{needsGrading.length} submissions</span>
            </div>
            <ul className={shared.list}>
              {needsGrading.map((submission, index) => (
                <li key={submission.id}>
                  <Link to={`/instructor/grading/${submission.id}`} className={styles.gradingRow}>
                    <span className={styles.gradingNumber}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.approvalInfo}>
                      <span className={styles.approvalName}>{submission.studentName}</span>
                      <span className={styles.approvalMeta}>
                        {submission.assignment} · {submission.submittedLabel}
                      </span>
                    </span>
                    <span className={styles.gradeAction}>
                      Grade <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/instructor/grading" className={styles.cardLink}>
              All submissions <span aria-hidden="true">→</span>
            </Link>
          </section>
        </div>

        <div className="col-12 col-lg-5">
          <section className={`${shared.card} ${styles.panel}`}>
            <div className={styles.panelHead}>
              <h2 className={styles.panelTitle}>Coming up</h2>
            </div>
            <ul className={shared.list}>
              {upcoming.map((item) => (
                <li key={item.id} className={shared.row}>
                  <span>{item.label}</span>
                  <span className={shared.badge}>{item.course}</span>
                </li>
              ))}
            </ul>
            <p className={styles.panelNote}>
              Lectures, quizzes and deadlines across your courses, in order.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}

export default InstructorDashboard
