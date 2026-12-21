import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { getAssignment } from '../../data/studentWork.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import styles from '../studentShared.module.css'
import detail from './AssignmentDetail.module.css'

function AssignmentDetail() {
  const { assignmentId } = useParams()
  const item = getAssignment(assignmentId)
  const [fileName, setFileName] = useState('')
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!item) return <Navigate to="/student/assignments" replace />

  const alreadyIn = item.status === 'Submitted' || item.status === 'Graded' || submitted

  function handleSubmit(event) {
    event.preventDefault()
    // TODO: send the submission to the API once the backend is ready,
    // e.g. const form = new FormData(); form.append('file', file)
    // await axios.post(`/student/assignments/${item.id}/submit`, form)
    setSubmitted(true)
  }

  return (
    <>
      <div className={styles.pageHead}>
        <p className={styles.meta}>Assignment · {item.courseTitle}</p>
        <h1 className={styles.pageTitle}>{item.title}</h1>
        <p className={styles.pageSub}>
          Deadline {item.dueLabel} · {item.points} points · {item.status}
          {item.grade !== null ? ` · Grade ${item.grade}` : ''}
        </p>
      </div>

      <div className="row g-3">
        <div className="col-12 col-xl-8">
          <section className={styles.card}>
            <p className={styles.sectionLabel}>What to build</p>
            <p className={styles.bodyText}>{item.description}</p>
            <ol className={detail.requirements}>
              {item.requirements.map((req, index) => (
                <li key={req}>
                  <span className={detail.reqNumber}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{req}</span>
                </li>
              ))}
            </ol>

            {item.feedback && (
              <div className={detail.feedback}>
                <p className={styles.sectionLabel}>Feedback</p>
                <p className={`${styles.bodyText} mb-0`}>“{item.feedback}” — Yusif Sameh</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4">
              <p className={styles.sectionLabel}>Your submission</p>
              <label className={detail.dropZone}>
                <i className="fa-solid fa-cloud-arrow-up" aria-hidden="true" />
                <span>{fileName || 'Drop your file here, or browse'}</span>
                <small>ZIP or GitHub link · up to 25 MB</small>
                <input
                  type="file"
                  className="visually-hidden"
                  onChange={(event) => setFileName(event.target.files?.[0]?.name || '')}
                />
              </label>
              <label className="form-label mt-3" htmlFor="submission-note">
                Note for your instructor (optional)
              </label>
              <textarea
                id="submission-note"
                className="form-control"
                rows="3"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Anything they should know before marking?"
              />
              <div className="d-flex flex-wrap align-items-center gap-3 mt-3">
                <button type="submit" className="btn btn-lime">
                  {alreadyIn ? 'Replace submission' : 'Submit assignment'}{' '}
                  <span aria-hidden="true">→</span>
                </button>
                <span className={styles.meta + ' mb-0'}>
                  {submitted
                    ? 'Submitted — saved on this device for now (front-end preview).'
                    : 'You can replace the file until the deadline.'}
                </span>
              </div>
            </form>
          </section>
        </div>

        <div className="col-12 col-xl-4">
          <section className={styles.card}>
            <p className={styles.sectionLabel}>Deadline</p>
            <p className={detail.deadline}>{item.dueLabel}</p>
            <p className={styles.meta}>{item.dueDetail}</p>
            <ul className={styles.list}>
              <li className={styles.row}>
                <span>Status</span>
                <span className={styles.meta}>{submitted ? 'Submitted' : item.status}</span>
              </li>
              <li className={styles.row}>
                <span>Points</span>
                <span className={styles.meta}>{item.points}</span>
              </li>
              <li className={styles.row}>
                <span>Attempts</span>
                <span className={styles.meta}>{item.attemptsLabel}</span>
              </li>
              {item.grade !== null && (
                <li className={styles.row}>
                  <span>Grade</span>
                  <span className={styles.meta}>{item.grade} / {item.points}</span>
                </li>
              )}
            </ul>
            <p className={`${styles.sectionLabel} mt-4`}>Rubric</p>
            <ul className={styles.list}>
              {item.rubric.map((row) => (
                <li className={styles.row} key={row.label}>
                  <span>{row.label}</span>
                  <span className={styles.meta}>{row.weight}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className={styles.backRow}>
        <BackButton to="/student/assignments" label="Back to assignments" />
        <BackButton />
      </div>
    </>
  )
}

export default AssignmentDetail
