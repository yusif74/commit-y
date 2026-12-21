import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import {
  instructorAssignments,
  instructorCourses,
  gradingSubmissions,
  gradedSubmissions,
} from '../../data/instructor.js'
import { downloadCsv } from '../../utils/csv.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import shared from '../studentShared.module.css'
import styles from './instructorShared.module.css'

// Assignments grouped by course as small stacked rows, like Students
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

function formatDue(assignment) {
  if (assignment.dueLabel) return assignment.dueLabel
  if (!assignment.dueDate) return 'No due date'
  return new Date(`${assignment.dueDate}T00:00:00`).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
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

export function InstructorAssignments() {
  const location = useLocation()
  const [assignments] = useState(() => mergeItem(instructorAssignments, location))
  const groups = groupByCourse(assignments)

  return (
    <>
      <div className={`${shared.pageHead} ${styles.headRow}`}>
        <div>
          <h1 className={shared.pageTitle}>Assignments</h1>
          <p className={shared.pageSub}>
            {assignments.length} assignments · students see an assignment as
            soon as it is open.
          </p>
        </div>
        <Link to="/instructor/assignments/new" className={styles.primaryBtn}>
          New assignment <span aria-hidden="true">→</span>
        </Link>
      </div>

      {location.state?.notice && (
        <p className={styles.notice} role="status">{location.state.notice}</p>
      )}

      {assignments.length === 0 ? (
        <EmptyState
          icon="fa-solid fa-file-lines"
          title="No assignments yet"
          text="Create your first assignment and it will appear here."
        />
      ) : (
        groups.map((group) => (
          <section key={group.course} className={styles.studentGroup}>
            <div className={styles.groupHead}>
              <h2 className={styles.groupTitle}>{group.course}</h2>
              <span className={shared.badge}>
                {group.items.length}{' '}
                {group.items.length === 1 ? 'assignment' : 'assignments'}
              </span>
            </div>
            <ul className={styles.studentList}>
              {group.items.map((assignment) => (
                <li key={assignment.id}>
                  <Link
                    to={`/instructor/assignments/${assignment.id}`}
                    state={{ item: assignment }}
                    className={styles.studentRow}
                    aria-label={`Open ${assignment.title}`}
                  >
                    <span className={styles.miniAvatar} aria-hidden="true">
                      <i className="fa-solid fa-file-lines" />
                    </span>
                    <span className={styles.studentInfo}>
                      <span className={styles.studentName}>{assignment.title}</span>
                      <span className={styles.studentMeta}>
                        {assignment.courseTitle} · due {formatDue(assignment)}
                      </span>
                    </span>
                    <span className={styles.studentProgress}>
                      {assignment.points} points · {assignment.submissions ?? 0}{' '}
                      submissions
                    </span>
                    <span
                      className={`${shared.badge} ${assignment.status === 'Open' ? shared.badgeDue : ''}`}
                    >
                      {assignment.status}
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

export function InstructorAssignmentDetail() {
  const { assignmentId } = useParams()
  const location = useLocation()
  const assignment =
    location.state?.item ||
    instructorAssignments.find((item) => item.id === assignmentId)

  if (!assignment) {
    return (
      <EmptyState
        icon="fa-solid fa-file-lines"
        title="Assignment not found"
        text="This assignment is not on your list."
      />
    )
  }

  const waiting = gradingSubmissions.filter(
    (item) => item.assignment === assignment.title,
  )
  const graded = gradedSubmissions.filter(
    (item) => item.assignment === assignment.title,
  )
  function exportMarks() {
    // Real CSV download of this assignment's marks from the mock rows;
    // waiting submissions export with an empty score.
    // TODO: fetch marks with axios once the backend is ready, e.g.
    // const { data } = await axios.get(`/instructor/assignments/${assignment.id}/marks`)
    const marks =
      assignment.marks?.length > 0
        ? assignment.marks
        : [
            ...graded.map((item) => ({
              student: item.studentName, email: '', score: item.score,
              status: 'Graded', submittedLabel: item.submittedLabel,
            })),
            ...waiting.map((item) => ({
              student: item.studentName, email: '', score: null,
              status: 'Waiting', submittedLabel: item.submittedLabel,
            })),
          ]
    downloadCsv(
      `${assignment.id}-marks.csv`,
      ['Student', 'Email', 'Assignment', 'Course', 'Score', 'Max score', 'Status', 'Submitted'],
      marks.map((mark) => [
        mark.student,
        mark.email || '',
        assignment.title,
        assignment.courseTitle,
        mark.score ?? '',
        assignment.points,
        mark.status,
        mark.submittedLabel || '',
      ]),
    )
  }

  const requirements = (assignment.requirements || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  return (
    <>
      <div className={`${shared.pageHead} ${styles.headRow}`}>
        <div>
          <h1 className={shared.pageTitle}>{assignment.title}</h1>
          <p className={shared.pageSub}>
            {assignment.courseTitle} · due {formatDue(assignment)} ·{' '}
            {assignment.points} points · {assignment.status}
          </p>
        </div>
        <div className={styles.headActions}>
          <button type="button" className={styles.quietBtn} onClick={exportMarks}>
            <i className="fa-solid fa-download" aria-hidden="true" /> Export marks
          </button>
          <Link
            to={`/instructor/assignments/${assignment.id}/edit`}
            state={{ item: assignment }}
            className={styles.primaryBtn}
          >
            Edit assignment <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {location.state?.notice && (
        <p className={styles.notice} role="status">{location.state.notice}</p>
      )}

      <div className="row g-3 g-md-4">
        <div className="col-12 col-lg-7">
          <section className={`${shared.card} ${styles.panel}`}>
            <h2 className={styles.panelTitle}>Assignment</h2>
            <p className={shared.bodyText}>{assignment.description}</p>
            {requirements.length > 0 && (
              <>
                <p className={shared.sectionLabel}>Requirements</p>
                <ul className={styles.reqList}>
                  {requirements.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </>
            )}
          </section>
        </div>
        <div className="col-12 col-lg-5">
          <section className={`${shared.card} ${styles.panel}`}>
            <h2 className={styles.panelTitle}>Submissions</h2>
            <p className={shared.bodyText}>
              {assignment.submissions ?? 0} submitted · {waiting.length} waiting
              to be graded · {graded.length} graded.
            </p>
            {waiting.length === 0 ? (
              <p className={shared.meta}>Nothing waiting for this assignment.</p>
            ) : (
              <ul className={shared.list}>
                {waiting.map((item) => (
                  <li key={item.id} className={shared.row}>
                    <Link to={`/instructor/grading/${item.id}`}>
                      {item.studentName}
                    </Link>
                    <span className={shared.meta}>
                      submitted {item.submittedLabel}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <div className={styles.actions}>
              <Link to="/instructor/grading" className={styles.quietBtn}>
                Open grading queue
              </Link>
            </div>
          </section>
        </div>
      </div>

      <div className={shared.backRow}>
        <BackButton to="/instructor/assignments" label="Back to assignments" />
        <BackButton to="/instructor/dashboard" label="Back to dashboard" />
      </div>
    </>
  )
}

const assignmentSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(3, 'Give the assignment a title.')
    .required('Give the assignment a title.'),
  courseId: Yup.string().required('Choose a course.'),
  description: Yup.string()
    .trim()
    .min(10, 'Describe what students have to do.')
    .required('Describe what students have to do.'),
  requirements: Yup.string().trim(),
  dueDate: Yup.string().required('Set a due date.'),
  points: Yup.number()
    .typeError('Enter the maximum points.')
    .positive('Points must be above 0.')
    .max(1000, 'That looks too high.')
    .required('Enter the maximum points.'),
  status: Yup.string()
    .oneOf(['Open', 'Closed', 'Draft'])
    .required('Choose a status.'),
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

export function InstructorAssignmentForm() {
  const { assignmentId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const existing = assignmentId
    ? location.state?.item ||
      instructorAssignments.find((item) => item.id === assignmentId)
    : null
  const isEdit = Boolean(assignmentId)

  const formik = useFormik({
    initialValues: {
      title: existing?.title || '',
      courseId: existing?.courseId || instructorCourses[0]?.id || '',
      description: existing?.description || '',
      requirements: existing?.requirements || '',
      dueDate: existing?.dueDate || '',
      points: existing?.points ?? 100,
      status: existing?.status || 'Draft',
    },
    validationSchema: assignmentSchema,
    onSubmit: (values) => {
      const course = instructorCourses.find((item) => item.id === values.courseId)
      const item = {
        ...existing,
        id: existing?.id || `assignment-${Date.now()}`,
        title: values.title.trim(),
        courseId: values.courseId,
        courseTitle: course?.title || '',
        description: values.description.trim(),
        requirements: values.requirements.trim(),
        dueDate: values.dueDate,
        dueLabel: '',
        points: Number(values.points),
        submissions: existing?.submissions ?? 0,
        status: values.status,
      }
      // TODO: save through the API with axios once the backend is ready,
      // e.g. await axios.post('/instructor/assignments', item)
      // or await axios.put(`/instructor/assignments/${item.id}`, item)
      navigate('/instructor/assignments', {
        state: isEdit
          ? { updatedItem: item, notice: `“${item.title}” updated.` }
          : { newItem: item, notice: `“${item.title}” created as ${item.status.toLowerCase()}.` },
      })
    },
  })

  if (isEdit && !existing) {
    return (
      <EmptyState
        icon="fa-solid fa-file-lines"
        title="Assignment not found"
        text="This assignment is not on your list."
      />
    )
  }

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>
          {isEdit ? 'Edit assignment' : 'New assignment'}
        </h1>
        <p className={shared.pageSub}>
          Students see it as soon as its status is open.
        </p>
      </div>

      <section className={`${shared.card} ${styles.panel}`}>
        <form onSubmit={formik.handleSubmit} noValidate>
          <Field formik={formik} name="title" label="Title">
            <input {...inputProps(formik, 'title')} placeholder="Fetch and error states" />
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
          <Field formik={formik} name="description" label="Description">
            <textarea
              {...inputProps(formik, 'description')}
              placeholder="What students have to build or answer."
            />
          </Field>
          <Field
            formik={formik}
            name="requirements"
            label="Requirements (one per line)"
          >
            <textarea
              {...inputProps(formik, 'requirements')}
              placeholder={'All routes working.\nA short README.'}
            />
          </Field>
          <div className="row">
            <div className="col-12 col-md-6">
              <Field formik={formik} name="dueDate" label="Due date">
                <input {...inputProps(formik, 'dueDate')} type="date" />
              </Field>
            </div>
            <div className="col-12 col-md-6">
              <Field formik={formik} name="points" label="Maximum points">
                <input {...inputProps(formik, 'points')} type="number" min="1" />
              </Field>
            </div>
          </div>
          <button type="submit" className={styles.primaryBtn}>
            {isEdit ? 'Save assignment' : 'Create assignment'}
          </button>
        </form>
      </section>

      <div className={shared.backRow}>
        <BackButton to="/instructor/assignments" label="Back to assignments" />
      </div>
    </>
  )
}
