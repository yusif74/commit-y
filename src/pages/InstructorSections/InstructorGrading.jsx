import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useFormik } from 'formik'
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
  const [waiting] = useState(() => {
    const gradedIds = new Set([
      ...(location.state?.gradedIds || []),
      ...(location.state?.gradedId ? [location.state.gradedId] : []),
    ])
    return gradingSubmissions.filter((item) => !gradedIds.has(item.id))
  })
  const graded = [
    ...(location.state?.gradedItems || []),
    ...(location.state?.gradedItem ? [location.state.gradedItem] : []),
    ...gradedSubmissions,
  ].filter(
    (item, index, items) => items.findIndex((other) => other.id === item.id) === index,
  )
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

function rubricItemsFor(submission) {
  if (submission.rubricItems?.length > 0) return submission.rubricItems
  // Fallback for older mock rows that only carry the rubric as text,
  // e.g. "Routes 40 · errors 30".
  return (submission.rubric || '')
    .split('·')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const match = part.match(/^(.*?)\s+(\d+)$/)
      return match
        ? { label: match[1], max: Number(match[2]) }
        : { label: part, max: 0 }
    })
}

function GradingDetailInner() {
  const { submissionId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const submission = gradingSubmissions.find((item) => item.id === submissionId)
  const rubricItems = submission ? rubricItemsFor(submission) : []
  const maxScore =
    submission?.maxScore ??
    rubricItems.reduce((sum, item) => sum + item.max, 0) ??
    100
  const [notice, setNotice] = useState(location.state?.notice || '')
  const [draftSaved, setDraftSaved] = useState(false)
  const submitAction = useRef('save')

  const formik = useFormik({
    initialValues: {
      rubricScores: rubricItems.map(() => ''),
      feedback: '',
    },
    validate: (values) => {
      const errors = {}
      const scoreErrors = rubricItems.map((item, index) => {
        const raw = values.rubricScores[index]
        if (raw === '' || raw === null || raw === undefined) {
          return `Enter a score for ${item.label.toLowerCase()}.`
        }
        const score = Number(raw)
        if (Number.isNaN(score)) return 'Enter a number.'
        if (score < 0) return 'A score cannot be below 0.'
        if (score > item.max) return `At most ${item.max} for ${item.label.toLowerCase()}.`
        return ''
      })
      if (scoreErrors.some(Boolean)) errors.rubricScores = scoreErrors
      const total = values.rubricScores.reduce(
        (sum, raw) => sum + (Number(raw) || 0),
        0,
      )
      if (total > maxScore) {
        errors.total = `The total cannot be above ${maxScore}.`
      }
      if (values.feedback.trim().length < 5) {
        errors.feedback = 'Write a short feedback note.'
      }
      return errors
    },
    onSubmit: (values) => {
      const total = values.rubricScores.reduce(
        (sum, raw) => sum + (Number(raw) || 0),
        0,
      )
      const gradedItem = {
        ...submission,
        score: total,
        maxScore,
        rubricScores: rubricItems.map((item, index) => ({
          label: item.label,
          score: Number(values.rubricScores[index]),
          max: item.max,
        })),
        feedback: values.feedback.trim(),
      }
      const gradedIds = [...(location.state?.gradedIds || []), submission.id]
      const gradedItems = [...(location.state?.gradedItems || []), gradedItem]
      // TODO: save the mark through the API with axios once the backend is
      // ready, e.g. await axios.put(`/instructor/grading/${submissionId}`,
      // { rubricScores: gradedItem.rubricScores, feedback: gradedItem.feedback })
      if (submitAction.current === 'next') {
        const remaining = gradingSubmissions.filter(
          (item) => !gradedIds.includes(item.id),
        )
        const currentIndex = gradingSubmissions.findIndex(
          (item) => item.id === submission.id,
        )
        const next =
          remaining.find(
            (item) =>
              gradingSubmissions.findIndex((other) => other.id === item.id) >
              currentIndex,
          ) || remaining[0]
        if (next) {
          navigate(`/instructor/grading/${next.id}`, {
            state: {
              gradedIds,
              gradedItems,
              notice: `${submission.studentName} graded ${total} of ${maxScore}. Next submission below.`,
            },
          })
          return
        }
      }
      navigate('/instructor/grading', {
        state: {
          gradedIds,
          gradedItems,
          notice: `${submission.studentName} graded ${total} of ${maxScore}.`,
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

  const total = formik.values.rubricScores.reduce(
    (sum, raw) => sum + (Number(raw) || 0),
    0,
  )
  const remainingCount = gradingSubmissions.filter(
    (item) =>
      item.id !== submission.id &&
      !(location.state?.gradedIds || []).includes(item.id),
  ).length

  function saveDraft() {
    const invalid = rubricItems.some((item, index) => {
      const raw = formik.values.rubricScores[index]
      if (raw === '' || raw === null || raw === undefined) return false
      const score = Number(raw)
      return Number.isNaN(score) || score < 0 || score > item.max
    })
    if (invalid) {
      setNotice('Fix the rubric scores first — each one must sit within its maximum.')
      return
    }
    // TODO: save the draft through the API with axios once the backend
    // is ready, e.g. await axios.put(`/instructor/grading/${submissionId}/draft`,
    // { rubricScores: formik.values.rubricScores, feedback: formik.values.feedback })
    // The student does not see a draft.
    setDraftSaved(true)
    setNotice('Draft saved. The student does not see it until you save the mark.')
  }

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>{submission.studentName}</h1>
        <p className={shared.pageSub}>
          {submission.assignment} · {submission.course} · submitted {submission.submittedLabel}
          {draftSaved && (
            <span className={`${shared.badge} ${styles.draftBadge}`}>Draft saved</span>
          )}
        </p>
      </div>

      {notice && <p className={styles.notice} role="status">{notice}</p>}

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
              <p className={shared.sectionLabel}>Rubric scores</p>
              {rubricItems.map((item, index) => {
                const error =
                  formik.touched.rubricScores?.[index] &&
                  formik.errors.rubricScores?.[index]
                return (
                  <div key={item.label}>
                    <div className={styles.rubricRow}>
                      <label htmlFor={`rubric-${index}`} className={styles.rubricLabel}>
                        {item.label}
                      </label>
                      <input
                        id={`rubric-${index}`}
                        name={`rubricScores.${index}`}
                        type="number"
                        min="0"
                        max={item.max}
                        placeholder="0"
                        className={`${styles.rubricInput} ${error ? styles.inputError : ''}`}
                        value={formik.values.rubricScores[index] ?? ''}
                        onChange={(event) => {
                          formik.handleChange(event)
                          setDraftSaved(false)
                        }}
                        onBlur={formik.handleBlur}
                      />
                      <span className={styles.rubricMax}>/ {item.max}</span>
                    </div>
                    {error && <p className={styles.error}>{error}</p>}
                  </div>
                )
              })}
              <div className={styles.totalRow}>
                <span>Total</span>
                <span>
                  {total} <span className={shared.meta}>of {maxScore}</span>
                </span>
              </div>
              {formik.submitCount > 0 && formik.errors.total && (
                <p className={styles.error}>{formik.errors.total}</p>
              )}

              <div className={`${styles.field} mt-3`}>
                <label htmlFor="feedback" className={styles.label}>Feedback</label>
                <textarea
                  id="feedback"
                  name="feedback"
                  placeholder="What worked, and what to watch next time."
                  className={`${styles.input} ${formik.touched.feedback && formik.errors.feedback ? styles.inputError : ''}`}
                  value={formik.values.feedback}
                  onChange={(event) => {
                    formik.handleChange(event)
                    setDraftSaved(false)
                  }}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.feedback && formik.errors.feedback && (
                  <p className={styles.error}>{formik.errors.feedback}</p>
                )}
              </div>

              <div className={styles.actions}>
                <button type="button" className={styles.quietBtn} onClick={saveDraft}>
                  Save draft
                </button>
                <button
                  type="submit"
                  className={styles.quietBtn}
                  onClick={() => { submitAction.current = 'next' }}
                >
                  Save and next{remainingCount > 0 ? ` (${remainingCount} waiting)` : ''}
                </button>
                <button
                  type="submit"
                  className={styles.primaryBtn}
                  onClick={() => { submitAction.current = 'save' }}
                >
                  Save mark
                </button>
              </div>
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

// Keyed by submission so "Save and next" starts the next form clean.
export function InstructorGradingDetail() {
  const { submissionId } = useParams()
  return <GradingDetailInner key={submissionId} />
}
