import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { gradingSubmissions, gradedSubmissions } from '../../data/instructor.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import shared from '../studentShared.module.css'
import styles from './instructorShared.module.css'

// Submissions are grouped by course, like Students, so a long
// grading queue stays easy to scan when there are many students.
const courseOrder = [
  'Front-End Development',
  'JavaScript Fundamentals',
  'Node.js and Express',
]

function initials(name) {
  return name.split(' ').map((part) => part[0]).slice(0, 2).join('')
}

export function InstructorGrading() {
  const location = useLocation()
  const [tab, setTab] = useState('Waiting')
  const [waiting, setWaiting] = useState(() =>
    location.state?.gradedId
      ? gradingSubmissions.filter((item) => item.id !== location.state.gradedId)
      : gradingSubmissions,
  )
  void setWaiting
  const graded = location.state?.gradedItem
    ? [location.state.gradedItem, ...gradedSubmissions]
    : gradedSubmissions
  const shown = tab === 'Waiting' ? waiting : graded
  const groups = courseOrder
    .map((course) => ({
      course,
      submissions: shown.filter((item) => item.course === course),
    }))
    .filter((group) => group.submissions.length > 0)

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>Grading</h1>
        <p className={shared.pageSub}>
          {waiting.length} submissions waiting · marks reach the student as soon as you save.
        </p>
      </div>

      {location.state?.notice && (
        <p className={styles.notice} role="status">{location.state.notice}</p>
      )}

      <div className={styles.chips} role="group" aria-label="Filter submissions">
        {['Waiting', 'Graded'].map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={tab === item}
            className={`${styles.chip} ${tab === item ? styles.chipActive : ''}`}
            onClick={() => setTab(item)}
          >
            {item} {item === 'Waiting' ? waiting.length : graded.length}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <EmptyState
          icon="fa-solid fa-circle-check"
          title={tab === 'Waiting' ? 'All caught up' : 'Nothing graded yet'}
          text={
            tab === 'Waiting'
              ? 'Every submission has a mark. New ones will appear here.'
              : 'Submissions you grade will appear here.'
          }
        />
      ) : (
        groups.map((group) => (
          <section key={group.course} className={styles.studentGroup}>
            <div className={styles.groupHead}>
              <h2 className={styles.groupTitle}>{group.course}</h2>
              <span className={shared.badge}>
                {group.submissions.length}{' '}
                {group.submissions.length === 1 ? 'submission' : 'submissions'}
              </span>
            </div>
            <ul className={styles.studentList}>
              {group.submissions.map((item) => (
                <li key={item.id}>
                  {tab === 'Waiting' ? (
                    <Link
                      to={`/instructor/grading/${item.id}`}
                      className={styles.studentRow}
                      aria-label={`Grade ${item.studentName}`}
                    >
                      <span className={styles.miniAvatar} aria-hidden="true">
                        {initials(item.studentName)}
                      </span>
                      <span className={styles.studentInfo}>
                        <span className={styles.studentName}>{item.studentName}</span>
                        <span className={styles.studentMeta}>
                          {item.assignment} · {item.course}
                        </span>
                      </span>
                      <span className={styles.studentProgress}>
                        Submitted {item.submittedLabel}
                      </span>
                      <span className={`${shared.badge} ${shared.badgeDue}`}>
                        Waiting
                      </span>
                      <span className={styles.rowArrow} aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <div className={styles.studentRow}>
                      <span className={styles.miniAvatar} aria-hidden="true">
                        {initials(item.studentName)}
                      </span>
                      <span className={styles.studentInfo}>
                        <span className={styles.studentName}>{item.studentName}</span>
                        <span className={styles.studentMeta}>
                          {item.assignment} · {item.course}
                        </span>
                      </span>
                      <span className={styles.studentProgress}>
                        Submitted {item.submittedLabel}
                      </span>
                      <span className={shared.badge}>Graded {item.score}</span>
                    </div>
                  )}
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

const gradeSchema = Yup.object({
  score: Yup.number()
    .typeError('Enter a mark out of 100.')
    .min(0, 'The mark cannot be below 0.')
    .max(100, 'The mark cannot be above 100.')
    .required('Enter a mark out of 100.'),
  feedback: Yup.string()
    .trim()
    .min(5, 'Write a short feedback note.')
    .required('Write a short feedback note.'),
})

export function InstructorGradingDetail() {
  const { submissionId } = useParams()
  const navigate = useNavigate()
  const submission = gradingSubmissions.find((item) => item.id === submissionId)

  const formik = useFormik({
    initialValues: { score: '', feedback: '' },
    validationSchema: gradeSchema,
    onSubmit: (values) => {
      // TODO: save the mark through the API with axios once the backend is
      // ready, e.g. await axios.put(`/instructor/grading/${submissionId}`, values)
      navigate('/instructor/grading', {
        state: {
          gradedId: submission.id,
          gradedItem: {
            ...submission,
            score: Number(values.score),
            feedback: values.feedback.trim(),
          },
          notice: `${submission.studentName} graded ${values.score} of 100.`,
        },
      })
    },
  })

  if (!submission) {
    return (
      <EmptyState
        icon="fa-solid fa-circle-check"
        title="Submission not found"
        text="This submission is not waiting to be graded."
      />
    )
  }

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>{submission.studentName}</h1>
        <p className={shared.pageSub}>
          {submission.assignment} · {submission.course} · submitted {submission.submittedLabel}
        </p>
      </div>

      <div className="row g-3 g-md-4">
        <div className="col-12 col-lg-5">
          <section className={`${shared.card} ${styles.panel}`}>
            <h2 className={styles.panelTitle}>Submission</h2>
            <ul className={shared.list}>
              <li className={shared.row}>
                <span><i className="fa-solid fa-file-zipper me-2" aria-hidden="true" />{submission.fileName}</span>
                <span className={shared.meta}>{submission.fileLabel}</span>
              </li>
            </ul>
            <p className={`${shared.bodyText} mt-3`}>{submission.note}</p>
            <p className={shared.meta}>Rubric: {submission.rubric}</p>
          </section>
        </div>

        <div className="col-12 col-lg-7">
          <section className={`${shared.card} ${styles.panel}`}>
            <h2 className={styles.panelTitle}>Grading</h2>
            <form onSubmit={formik.handleSubmit} noValidate>
              <div className={styles.field}>
                <label htmlFor="score" className={styles.label}>Mark out of 100</label>
                <input
                  id="score"
                  name="score"
                  type="number"
                  min="0"
                  max="100"
                  placeholder="88"
                  className={`${styles.input} ${formik.touched.score && formik.errors.score ? styles.inputError : ''}`}
                  value={formik.values.score}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.score && formik.errors.score && (
                  <p className={styles.error}>{formik.errors.score}</p>
                )}
              </div>
              <div className={styles.field}>
                <label htmlFor="feedback" className={styles.label}>Feedback</label>
                <textarea
                  id="feedback"
                  name="feedback"
                  placeholder="What worked, and what to watch next time."
                  className={`${styles.input} ${formik.touched.feedback && formik.errors.feedback ? styles.inputError : ''}`}
                  value={formik.values.feedback}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.feedback && formik.errors.feedback && (
                  <p className={styles.error}>{formik.errors.feedback}</p>
                )}
              </div>
              <button type="submit" className={styles.primaryBtn}>Save mark</button>
            </form>
          </section>
        </div>
      </div>

      <div className={shared.backRow}>
        <BackButton to="/instructor/grading" label="Back to grading" />
        <BackButton to="/instructor/dashboard" label="Back to dashboard" />
      </div>
    </>
  )
}
