import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { FieldArray, FormikProvider, getIn, useFormik } from 'formik'
import * as Yup from 'yup'
import { instructorQuizzes, instructorCourses } from '../../data/instructor.js'
import { downloadCsv } from '../../utils/csv.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import shared from '../studentShared.module.css'
import styles from './instructorShared.module.css'

// Quizzes grouped by course as small stacked rows, like Students
// and Grading, so a long list stays easy to scan.
const courseOrder = [
  'Front-End Development',
  'JavaScript Fundamentals',
  'Node.js and Express',
]

function groupByCourse(items) {
  const titles = [...new Set(items.map((item) => item.courseTitle))]
  const ordered = [
    ...courseOrder.filter((title) => titles.includes(title)),
    ...titles.filter((title) => !courseOrder.includes(title)).sort(),
  ]
  return ordered
    .map((course) => ({
      course,
      items: items.filter((item) => item.courseTitle === course),
    }))
    .filter((group) => group.items.length > 0)
}

function mergeItem(base, location) {
  let items = base
  if (location.state?.newItem) items = [...items, location.state.newItem]
  if (location.state?.updatedItem) {
    const updated = location.state.updatedItem
    items = items.some((item) => item.id === updated.id)
      ? items.map((item) => (item.id === updated.id ? updated : item))
      : [...items, updated]
  }
  return items
}

const gradeReleaseLabels = {
  immediately: 'Immediately after submitting',
  'after-close': 'After the quiz closes',
  manual: 'Manually, when you release them',
}

function formatCloseDate(closeDate) {
  if (!closeDate) return ''
  const date = new Date(closeDate)
  if (Number.isNaN(date.getTime())) return closeDate
  return date.toLocaleString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short',
    hour: '2-digit', minute: '2-digit',
  })
}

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

export function InstructorQuizzes() {
  const location = useLocation()
  const [quizzes] = useState(() => mergeItem(instructorQuizzes, location))
  const groups = groupByCourse(quizzes)

  return (
    <>
      <div className={`${shared.pageHead} ${styles.headRow}`}>
        <div>
          <h1 className={shared.pageTitle}>Quizzes</h1>
          <p className={shared.pageSub}>
            {quizzes.length} quizzes · auto-marked the moment a student submits.
          </p>
        </div>
        <Link to="/instructor/quizzes/new" className={styles.primaryBtn}>
          New quiz <span aria-hidden="true">→</span>
        </Link>
      </div>

      {location.state?.notice && (
        <p className={styles.notice} role="status">{location.state.notice}</p>
      )}

      {quizzes.length === 0 ? (
        <EmptyState
          icon="fa-solid fa-circle-question"
          title="No quizzes yet"
          text="Create your first quiz and it will appear here."
        />
      ) : (
        groups.map((group) => (
          <section key={group.course} className={styles.studentGroup}>
            <div className={styles.groupHead}>
              <h2 className={styles.groupTitle}>{group.course}</h2>
              <span className={shared.badge}>
                {group.items.length}{' '}
                {group.items.length === 1 ? 'quiz' : 'quizzes'}
              </span>
            </div>
            <ul className={styles.studentList}>
              {group.items.map((quiz) => (
                <li key={quiz.id}>
                  <Link
                    to={`/instructor/quizzes/${quiz.id}`}
                    state={{ item: quiz }}
                    className={styles.studentRow}
                    aria-label={`Open ${quiz.title}`}
                  >
                    <span className={styles.miniAvatar} aria-hidden="true">
                      <i className="fa-solid fa-circle-question" />
                    </span>
                    <span className={styles.studentInfo}>
                      <span className={styles.studentName}>{quiz.title}</span>
                      <span className={styles.studentMeta}>
                        {quiz.courseTitle} · {quiz.questions.length} questions ·{' '}
                        {quiz.durationMin} min
                      </span>
                    </span>
                    <span className={styles.studentProgress}>
                      {quiz.attempts ?? 0} attempts
                    </span>
                    <span
                      className={`${shared.badge} ${quiz.status === 'Open' ? shared.badgeDue : ''}`}
                    >
                      {quiz.status}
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

export function InstructorQuizDetail() {
  const { quizId } = useParams()
  const location = useLocation()
  const quiz =
    location.state?.item || instructorQuizzes.find((item) => item.id === quizId)

  if (!quiz) {
    return (
      <EmptyState
        icon="fa-solid fa-circle-question"
        title="Quiz not found"
        text="This quiz is not on your list."
      />
    )
  }

  const recentAttempts = quiz.recentAttempts || []

  function exportMarks() {
    // Real CSV download of this quiz's marks from the mock attempts.
    // TODO: fetch marks with axios once the backend is ready, e.g.
    // const { data } = await axios.get(`/instructor/quizzes/${quiz.id}/marks`)
    downloadCsv(
      `${quiz.id}-marks.csv`,
      ['Student', 'Email', 'Quiz', 'Course', 'Score', 'Max score', 'Attempt', 'Status', 'Submitted'],
      recentAttempts.map((attempt) => [
        attempt.studentName,
        attempt.email || '',
        quiz.title,
        quiz.courseTitle,
        attempt.score ?? '',
        attempt.maxScore ?? '',
        attempt.attemptNumber ?? '',
        attempt.status || '',
        attempt.submittedLabel || '',
      ]),
    )
  }

  const totalPoints = quiz.questions.reduce(
    (sum, question) => sum + (Number(question.points) || 0),
    0,
  )

  return (
    <>
      <div className={`${shared.pageHead} ${styles.headRow}`}>
        <div>
          <h1 className={shared.pageTitle}>{quiz.title}</h1>
          <p className={shared.pageSub}>
            {quiz.courseTitle} · {quiz.questions.length} questions ·{' '}
            {quiz.durationMin} min · pass {quiz.passScore}% · {totalPoints}{' '}
            points · {quiz.attempts ?? 0} attempts · {quiz.status}
            {quiz.closeDate
              ? ` · closes ${formatCloseDate(quiz.closeDate)}`
              : quiz.closesLabel
                ? ` · ${quiz.closesLabel}`
                : ''}
          </p>
        </div>
        <div className={styles.headActions}>
          <button type="button" className={styles.quietBtn} onClick={exportMarks}>
            <i className="fa-solid fa-download" aria-hidden="true" /> Export marks
          </button>
          <Link
            to={`/instructor/quizzes/${quiz.id}/edit`}
            state={{ item: quiz }}
            className={styles.primaryBtn}
          >
            Edit quiz <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {location.state?.notice && (
        <p className={styles.notice} role="status">{location.state.notice}</p>
      )}

      <div className="row g-3 g-md-4 mb-3 mb-md-4">
        <div className="col-12 col-lg-5">
          <section className={`${shared.card} ${styles.panel}`}>
            <h2 className={styles.panelTitle}>Quiz settings</h2>
            <ul className={shared.list}>
              <li className={shared.row}><span>Attempts allowed</span><span className={styles.studentMeta}>{quiz.attemptsAllowed ?? 1}</span></li>
              <li className={shared.row}><span>Shuffle questions</span><span className={styles.studentMeta}>{quiz.shuffleQuestions ? 'On' : 'Off'}</span></li>
              <li className={shared.row}><span>Shuffle options</span><span className={styles.studentMeta}>{quiz.shuffleOptions ? 'On' : 'Off'}</span></li>
              <li className={shared.row}><span>Closes</span><span className={styles.studentMeta}>{quiz.closeDate ? formatCloseDate(quiz.closeDate) : '—'}</span></li>
              <li className={shared.row}><span>Grades released</span><span className={styles.studentMeta}>{gradeReleaseLabels[quiz.gradeRelease] || 'Immediately after submitting'}</span></li>
            </ul>
          </section>
        </div>
        <div className="col-12 col-lg-7">
          <section className={`${shared.card} ${styles.panel}`}>
            <h2 className={styles.panelTitle}>Recent attempts</h2>
            {recentAttempts.length === 0 ? (
              <p className={shared.bodyText}>No attempts yet. They will appear here as students submit.</p>
            ) : (
              <ul className={styles.studentList}>
                {recentAttempts.map((attempt) => (
                  <li key={attempt.id} className={styles.gradeRow}>
                    <span className={styles.miniAvatar} aria-hidden="true">
                      {initials(attempt.studentName)}
                    </span>
                    <span className={styles.studentInfo}>
                      <span className={styles.studentName}>{attempt.studentName}</span>
                      <span className={styles.studentMeta}>
                        Attempt {attempt.attemptNumber ?? 1} · {attempt.submittedLabel}
                      </span>
                    </span>
                    <span className={styles.gradeOverall}>
                      {attempt.score}
                      <span className={styles.studentMeta}> / {attempt.maxScore}</span>
                    </span>
                    <span className={shared.badge}>{attempt.status || 'Submitted'}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>

      <section className={`${shared.card} ${styles.panel}`}>
        <h2 className={styles.panelTitle}>Questions</h2>
        <p className={shared.meta}>
          Correct answers are marked here only — students never see them.
        </p>
        {quiz.questions.length === 0 ? (
          <EmptyState
            icon="fa-solid fa-circle-question"
            title="No questions yet"
            text="Edit this quiz to add its first question."
          />
        ) : (
          quiz.questions.map((question, qIndex) => (
            <div key={`${question.question}-${qIndex}`} className={styles.previewQuestion}>
              <p className={styles.previewTitle}>
                {qIndex + 1}. {question.question}{' '}
                <span className={shared.meta}>({question.points} points)</span>
              </p>
              <ul className={styles.previewOptions}>
                {question.options.map((option, oIndex) => {
                  const correct = oIndex === question.correctIndex
                  return (
                    <li
                      key={`${option}-${oIndex}`}
                      className={`${styles.previewOption} ${correct ? styles.previewCorrect : ''}`}
                    >
                      {correct && (
                        <i className="fa-solid fa-check" aria-hidden="true" />
                      )}
                      <span>{option}</span>
                      {correct && <span className={`${shared.badge} ${shared.badgeDue}`}>Correct</span>}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))
        )}
      </section>

      <div className={shared.backRow}>
        <BackButton to="/instructor/quizzes" label="Back to quizzes" />
        <BackButton to="/instructor/dashboard" label="Back to dashboard" />
      </div>
    </>
  )
}

const emptyQuestion = () => ({
  question: '',
  options: ['', '', '', ''],
  correctIndex: '',
  points: 1,
})

const quizSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(3, 'Give the quiz a title.')
    .required('Give the quiz a title.'),
  courseId: Yup.string().required('Choose a course.'),
  durationMin: Yup.number()
    .typeError('Enter the duration in minutes.')
    .positive('Duration must be above 0.')
    .max(600, 'That looks too long.')
    .required('Enter the duration in minutes.'),
  passScore: Yup.number()
    .typeError('Enter the pass score.')
    .min(0, 'Pass score cannot be below 0.')
    .max(100, 'Pass score cannot be above 100.')
    .required('Enter the pass score.'),
  availableDate: Yup.string().required('Set the date it becomes available.'),
  closeDate: Yup.string()
    .required('Set when the quiz closes.')
    .test('after-available', 'The quiz must close after it becomes available.', function (value) {
      if (!value || !this.parent.availableDate) return true
      return new Date(value) > new Date(`${this.parent.availableDate}T00:00:00`)
    }),
  attemptsAllowed: Yup.number()
    .typeError('Enter how many attempts students get.')
    .integer('Attempts must be a whole number.')
    .min(1, 'Allow at least 1 attempt.')
    .max(10, 'That looks like too many attempts.')
    .required('Enter how many attempts students get.'),
  gradeRelease: Yup.string()
    .oneOf(['immediately', 'after-close', 'manual'])
    .required('Choose when grades are released.'),
  status: Yup.string()
    .oneOf(['Open', 'Closed', 'Draft'])
    .required('Choose a status.'),
  questions: Yup.array()
    .of(
      Yup.object({
        question: Yup.string()
          .trim()
          .min(3, 'Write the question.')
          .required('Write the question.'),
        options: Yup.array()
          .of(Yup.string().trim().required('Fill in every option.'))
          .length(4),
        correctIndex: Yup.number()
          .typeError('Mark the correct answer.')
          .min(0)
          .max(3)
          .required('Mark the correct answer.'),
        points: Yup.number()
          .typeError('Enter the points.')
          .positive('Points must be above 0.')
          .required('Enter the points.'),
      }),
    )
    .min(1, 'Add at least one question.')
    .required('Add at least one question.'),
})

function Field({ formik, name, label, children }) {
  return (
    <div className={styles.field}>
      <label htmlFor={name} className={styles.label}>{label}</label>
      {children}
      {formik.touched[name] && formik.errors[name] && (
        <p className={styles.error}>{formik.errors[name]}</p>
      )}
    </div>
  )
}

function inputProps(formik, name) {
  return {
    id: name,
    name,
    className: `${styles.input} ${formik.touched[name] && formik.errors[name] ? styles.inputError : ''}`,
    value: formik.values[name],
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
  }
}

function nestedError(formik, path) {
  return getIn(formik.touched, path) && getIn(formik.errors, path)
}

export function InstructorQuizForm() {
  const { quizId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const existing = quizId
    ? location.state?.item || instructorQuizzes.find((item) => item.id === quizId)
    : null
  const isEdit = Boolean(quizId)

  const formik = useFormik({
    initialValues: {
      title: existing?.title || '',
      courseId: existing?.courseId || instructorCourses[0]?.id || '',
      durationMin: existing?.durationMin ?? 20,
      passScore: existing?.passScore ?? 60,
      availableDate: existing?.availableDate || '',
      closeDate: existing?.closeDate || '',
      attemptsAllowed: existing?.attemptsAllowed ?? 1,
      shuffleQuestions: existing?.shuffleQuestions ?? false,
      shuffleOptions: existing?.shuffleOptions ?? false,
      gradeRelease: existing?.gradeRelease || 'immediately',
      status: existing?.status || 'Draft',
      questions: existing?.questions?.length
        ? existing.questions.map((question) => ({
            question: question.question,
            options: [...question.options],
            correctIndex: question.correctIndex,
            points: question.points ?? 1,
          }))
        : [emptyQuestion()],
    },
    validationSchema: quizSchema,
    onSubmit: (values) => {
      const course = instructorCourses.find((item) => item.id === values.courseId)
      const item = {
        ...existing,
        id: existing?.id || `quiz-${Date.now()}`,
        title: values.title.trim(),
        courseId: values.courseId,
        courseTitle: course?.title || '',
        durationMin: Number(values.durationMin),
        passScore: Number(values.passScore),
        availableDate: values.availableDate,
        closeDate: values.closeDate,
        closesLabel: '',
        attemptsAllowed: Number(values.attemptsAllowed),
        shuffleQuestions: values.shuffleQuestions,
        shuffleOptions: values.shuffleOptions,
        gradeRelease: values.gradeRelease,
        attempts: existing?.attempts ?? 0,
        status: values.status,
        questions: values.questions.map((question) => ({
          question: question.question.trim(),
          options: question.options.map((option) => option.trim()),
          correctIndex: Number(question.correctIndex),
          points: Number(question.points),
        })),
      }
      // TODO: save through the API with axios once the backend is ready,
      // e.g. await axios.post('/instructor/quizzes', item)
      // or await axios.put(`/instructor/quizzes/${item.id}`, item)
      navigate('/instructor/quizzes', {
        state: isEdit
          ? { updatedItem: item, notice: `“${item.title}” updated.` }
          : { newItem: item, notice: `“${item.title}” created as ${item.status.toLowerCase()}.` },
      })
    },
  })

  if (isEdit && !existing) {
    return (
      <EmptyState
        icon="fa-solid fa-circle-question"
        title="Quiz not found"
        text="This quiz is not on your list."
      />
    )
  }

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>{isEdit ? 'Edit quiz' : 'New quiz'}</h1>
        <p className={shared.pageSub}>
          Mark the correct answer for every question — students never see it.
        </p>
      </div>

      <section className={`${shared.card} ${styles.panel}`}>
        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit} noValidate>
            <Field formik={formik} name="title" label="Title">
              <input {...inputProps(formik, 'title')} placeholder="Quiz 5 — Fetch and errors" />
            </Field>
            <div className="row">
              <div className="col-12 col-md-6">
                <Field formik={formik} name="courseId" label="Course">
                  <select {...inputProps(formik, 'courseId')}>
                    {instructorCourses.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <div className="col-12 col-md-6">
                <Field formik={formik} name="status" label="Status">
                  <select {...inputProps(formik, 'status')}>
                    <option value="Draft">Draft</option>
                    <option value="Open">Open</option>
                    <option value="Closed">Closed</option>
                  </select>
                </Field>
              </div>
            </div>
            <div className="row">
              <div className="col-12 col-md-4">
                <Field formik={formik} name="durationMin" label="Duration (minutes)">
                  <input {...inputProps(formik, 'durationMin')} type="number" min="1" />
                </Field>
              </div>
              <div className="col-12 col-md-4">
                <Field formik={formik} name="passScore" label="Pass score (%)">
                  <input {...inputProps(formik, 'passScore')} type="number" min="0" max="100" />
                </Field>
              </div>
              <div className="col-12 col-md-4">
                <Field formik={formik} name="availableDate" label="Available from">
                  <input {...inputProps(formik, 'availableDate')} type="date" />
                </Field>
              </div>
            </div>

            <div className="row">
              <div className="col-12 col-md-4">
                <Field formik={formik} name="attemptsAllowed" label="Attempts allowed">
                  <input {...inputProps(formik, 'attemptsAllowed')} type="number" min="1" max="10" />
                </Field>
              </div>
              <div className="col-12 col-md-4">
                <Field formik={formik} name="closeDate" label="Closes">
                  <input {...inputProps(formik, 'closeDate')} type="datetime-local" />
                </Field>
              </div>
              <div className="col-12 col-md-4">
                <Field formik={formik} name="gradeRelease" label="Grades released">
                  <select {...inputProps(formik, 'gradeRelease')}>
                    <option value="immediately">Immediately after submitting</option>
                    <option value="after-close">After the quiz closes</option>
                    <option value="manual">Manually, when I release them</option>
                  </select>
                </Field>
              </div>
            </div>
            <Toggle
              id="shuffleQuestions"
              label="Shuffle questions"
              hint="Every student sees the questions in a different order."
              checked={formik.values.shuffleQuestions}
              onChange={(checked) => formik.setFieldValue('shuffleQuestions', checked)}
            />
            <Toggle
              id="shuffleOptions"
              label="Shuffle options"
              hint="The answer options move around for every student."
              checked={formik.values.shuffleOptions}
              onChange={(checked) => formik.setFieldValue('shuffleOptions', checked)}
            />

            <p className={`${shared.sectionLabel} mt-4`}>Questions</p>
            <FieldArray name="questions">
              {({ push, remove }) => (
                <>
                  {formik.values.questions.map((question, qIndex) => {
                    const base = `questions.${qIndex}`
                    return (
                      <div key={qIndex} className={styles.questionCard}>
                        <div className={styles.questionHead}>
                          <span className={styles.questionLabel}>
                            Question {qIndex + 1}
                          </span>
                          {formik.values.questions.length > 1 && (
                            <button
                              type="button"
                              className={styles.smallBtn}
                              onClick={() => remove(qIndex)}
                            >
                              <i className="fa-solid fa-trash-can" aria-hidden="true" />
                              Remove
                            </button>
                          )}
                        </div>
                        <div className={styles.field}>
                          <label htmlFor={`${base}.question`} className={styles.label}>
                            Question
                          </label>
                          <input
                            id={`${base}.question`}
                            name={`${base}.question`}
                            placeholder="Which of these…?"
                            className={`${styles.input} ${nestedError(formik, `${base}.question`) ? styles.inputError : ''}`}
                            value={question.question}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {nestedError(formik, `${base}.question`) && (
                            <p className={styles.error}>
                              {getIn(formik.errors, `${base}.question`)}
                            </p>
                          )}
                        </div>
                        {question.options.map((option, oIndex) => (
                          <div key={oIndex} className={styles.optionRow}>
                            <input
                              type="radio"
                              name={`${base}.correctIndex`}
                              value={oIndex}
                              checked={Number(question.correctIndex) === oIndex && question.correctIndex !== ''}
                              onChange={() =>
                                formik.setFieldValue(`${base}.correctIndex`, oIndex)
                              }
                              onBlur={formik.handleBlur}
                              className={styles.optionRadio}
                              aria-label={`Mark option ${oIndex + 1} of question ${qIndex + 1} as correct`}
                            />
                            <input
                              id={`${base}.options.${oIndex}`}
                              name={`${base}.options.${oIndex}`}
                              placeholder={`Option ${oIndex + 1}`}
                              aria-label={`Option ${oIndex + 1} of question ${qIndex + 1}`}
                              className={`${styles.input} ${nestedError(formik, `${base}.options.${oIndex}`) ? styles.inputError : ''}`}
                              value={option}
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                            />
                          </div>
                        ))}
                        <p className={styles.correctHint}>
                          Select the circle beside the correct answer.
                        </p>
                        {nestedError(formik, `${base}.correctIndex`) && (
                          <p className={styles.error}>
                            {getIn(formik.errors, `${base}.correctIndex`)}
                          </p>
                        )}
                        {question.options.some((_, oIndex) =>
                          nestedError(formik, `${base}.options.${oIndex}`),
                        ) && <p className={styles.error}>Fill in every option.</p>}
                        <div className={`${styles.field} mt-3 mb-0`}>
                          <label htmlFor={`${base}.points`} className={styles.label}>
                            Points
                          </label>
                          <input
                            id={`${base}.points`}
                            name={`${base}.points`}
                            type="number"
                            min="1"
                            className={`${styles.input} ${nestedError(formik, `${base}.points`) ? styles.inputError : ''}`}
                            value={question.points}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {nestedError(formik, `${base}.points`) && (
                            <p className={styles.error}>
                              {getIn(formik.errors, `${base}.points`)}
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                  <button
                    type="button"
                    className={styles.smallBtn}
                    onClick={() => push(emptyQuestion())}
                  >
                    <i className="fa-solid fa-plus" aria-hidden="true" />
                    Add question
                  </button>
                </>
              )}
            </FieldArray>

            <div className={styles.actions}>
              <button type="submit" className={styles.primaryBtn}>
                {isEdit ? 'Save quiz' : 'Create quiz'}
              </button>
            </div>
          </form>
        </FormikProvider>
      </section>

      <div className={shared.backRow}>
        <BackButton to="/instructor/quizzes" label="Back to quizzes" />
      </div>
    </>
  )
}
