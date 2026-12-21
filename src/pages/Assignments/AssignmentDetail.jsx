import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { getAssignment } from '../../data/studentWork.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import styles from '../studentShared.module.css'
import detail from './AssignmentDetail.module.css'

// A submission link must point at a GitHub repository, e.g.
// https://github.com/youssef-sameh/commit-y
function validateGithubUrl(value) {
  const trimmed = value.trim()
  if (!trimmed) return ''
  let url
  try {
    url = new URL(trimmed)
  } catch {
    return 'Enter a full GitHub link, starting with https://github.com/'
  }
  const host = url.hostname.toLowerCase()
  const segments = url.pathname.split('/').filter(Boolean)
  if (
    url.protocol !== 'https:' ||
    (host !== 'github.com' && host !== 'www.github.com') ||
    segments.length < 2
  ) {
    return 'That does not look like a GitHub repository link (github.com/owner/repository).'
  }
  return ''
}

function AssignmentDetail() {
  const { assignmentId } = useParams()
  const item = getAssignment(assignmentId)
  const [fileName, setFileName] = useState('')
  const [githubUrl, setGithubUrl] = useState('')
  const [githubError, setGithubError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submittedSummary, setSubmittedSummary] = useState(null)
  const [questionOpen, setQuestionOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [questionError, setQuestionError] = useState('')
  const [sentQuestion, setSentQuestion] = useState('')

  if (!item) return <Navigate to="/student/assignments" replace />

  const alreadyIn = item.status === 'Submitted' || item.status === 'Graded' || submitted

  function handleGithubChange(event) {
    setGithubUrl(event.target.value)
    setGithubError('')
    setSubmitError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const linkError = validateGithubUrl(githubUrl)
    if (linkError) {
      setGithubError(linkError)
      return
    }
    if (!fileName && !githubUrl.trim()) {
      setSubmitError('Add a file or paste a GitHub link before you submit.')
      return
    }
    setSubmitError('')
    // TODO: send the submission to the API once the backend is ready,
    // e.g. const form = new FormData()
    // if (file) form.append('file', file)
    // form.append('githubUrl', githubUrl.trim())
    // form.append('note', note)
    // await axios.post(`/student/assignments/${item.id}/submit`, form)
    setSubmittedSummary({
      fileName,
      githubUrl: githubUrl.trim(),
      note: note.trim(),
    })
    setSubmitted(true)
  }

  function handleAskQuestion(event) {
    event.preventDefault()
    if (!question.trim()) {
      setQuestionError('Write your question first.')
      return
    }
    setQuestionError('')
    // TODO: send the question to the API once the backend is ready,
    // e.g. await axios.post(`/student/assignments/${item.id}/questions`, {
    //   question: question.trim(),
    // })
    setSentQuestion(question.trim())
    setQuestion('')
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
                <p className={`${styles.bodyText} mb-0`}>“{item.feedback}” — Youssef Sameh</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4">
              <p className={styles.sectionLabel}>Your submission</p>
              <label className={detail.dropZone}>
                <i className="fa-solid fa-cloud-arrow-up" aria-hidden="true" />
                <span>{fileName || 'Drop your file here, or browse'}</span>
                <small>ZIP, PDF or code file · up to 25 MB</small>
                <input
                  type="file"
                  className="visually-hidden"
                  onChange={(event) => {
                    setFileName(event.target.files?.[0]?.name || '')
                    setSubmitError('')
                  }}
                />
              </label>
              <p className={detail.orDivider} aria-hidden="true">
                <span>or</span>
              </p>
              <label className="form-label" htmlFor="submission-github">
                GitHub repository link
              </label>
              <input
                id="submission-github"
                type="url"
                inputMode="url"
                autoComplete="off"
                spellCheck="false"
                className={`form-control ${githubError ? 'is-invalid' : ''}`}
                value={githubUrl}
                onChange={handleGithubChange}
                onBlur={() => setGithubError(validateGithubUrl(githubUrl))}
                placeholder="https://github.com/youssef-sameh/your-project"
                aria-invalid={Boolean(githubError)}
                aria-describedby={githubError ? 'submission-github-error' : undefined}
              />
              {githubError && (
                <p className={detail.fieldError} id="submission-github-error">
                  {githubError}
                </p>
              )}
              <p className={`${styles.meta} mt-2 mb-0`}>
                Submit a file, a GitHub link, or both — whichever shows your work
                best.
              </p>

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
              {submitError && (
                <p className={detail.fieldError} role="alert">
                  {submitError}
                </p>
              )}
              <div className="d-flex flex-wrap align-items-center gap-3 mt-3">
                <button type="submit" className="btn btn-lime">
                  {alreadyIn ? 'Replace submission' : 'Submit assignment'}{' '}
                  <span aria-hidden="true">→</span>
                </button>
                <span className={styles.meta + ' mb-0'}>
                  {submitted
                    ? 'Submitted — saved on this device for now (front-end preview).'
                    : 'You can replace your submission until the deadline.'}
                </span>
              </div>
            </form>

            {submitted && submittedSummary && (
              <div className={detail.submittedBox} role="status">
                <p className={styles.sectionLabel}>What you submitted</p>
                <ul className={styles.list}>
                  {submittedSummary.fileName && (
                    <li className={styles.row}>
                      <span>File</span>
                      <span className={styles.meta}>{submittedSummary.fileName}</span>
                    </li>
                  )}
                  {submittedSummary.githubUrl && (
                    <li className={styles.row}>
                      <span>GitHub</span>
                      <a
                        className={detail.submittedLink}
                        href={submittedSummary.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {submittedSummary.githubUrl}
                      </a>
                    </li>
                  )}
                  {submittedSummary.note && (
                    <li className={styles.row}>
                      <span>Note</span>
                      <span className={styles.meta}>{submittedSummary.note}</span>
                    </li>
                  )}
                </ul>
              </div>
            )}
          </section>
        </div>

        <div className="col-12 col-xl-4">
          <section className={`${styles.card} ${detail.sideCard}`}>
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

          <section className={`${styles.card} ${detail.sideCard} mt-3`}>
            <p className={styles.sectionLabel}>Ask a question</p>
            <p className={`${styles.bodyText} mb-0`}>
              Stuck on part of this assignment? Ask your instructor here and the
              answer will come back by email.
            </p>

            {sentQuestion ? (
              <div className={detail.questionSent} role="status">
                <p className="mb-1">
                  <i className="fa-solid fa-check" aria-hidden="true" /> Question
                  sent — your instructor will reply by email.
                </p>
                <p className={`${styles.meta} mb-0`}>“{sentQuestion}”</p>
                <button
                  type="button"
                  className={`${detail.ghostBtn} mt-3`}
                  onClick={() => {
                    setSentQuestion('')
                    setQuestionOpen(true)
                  }}
                >
                  Ask another question
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  className={`${detail.ghostBtn} mt-3`}
                  aria-expanded={questionOpen}
                  aria-controls="ask-question-form"
                  onClick={() => setQuestionOpen((value) => !value)}
                >
                  {questionOpen ? 'Hide the form' : 'Ask a question'}{' '}
                  <span aria-hidden="true">{questionOpen ? '↑' : '→'}</span>
                </button>
                {questionOpen && (
                  <form
                    id="ask-question-form"
                    onSubmit={handleAskQuestion}
                    className="mt-3"
                    noValidate
                  >
                    <label className="form-label" htmlFor="assignment-question">
                      Your question
                    </label>
                    <textarea
                      id="assignment-question"
                      className="form-control"
                      rows="4"
                      value={question}
                      onChange={(event) => {
                        setQuestion(event.target.value)
                        setQuestionError('')
                      }}
                      placeholder="e.g. Should the error handler also cover the database routes?"
                      aria-invalid={Boolean(questionError)}
                      aria-describedby={
                        questionError ? 'assignment-question-error' : undefined
                      }
                    />
                    {questionError && (
                      <p className={detail.fieldError} id="assignment-question-error">
                        {questionError}
                      </p>
                    )}
                    <button type="submit" className="btn btn-lime mt-3">
                      Send question <span aria-hidden="true">→</span>
                    </button>
                  </form>
                )}
              </>
            )}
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
