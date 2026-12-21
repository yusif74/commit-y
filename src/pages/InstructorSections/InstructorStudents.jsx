import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { instructorCourses, instructorStudents } from '../../data/instructor.js'
import { downloadCsv } from '../../utils/csv.js'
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

function groupStudentsByCourse(students) {
  const titles = [...new Set(students.map((student) => student.course))]
  const ordered = [
    ...courseOrder.filter((title) => titles.includes(title)),
    ...titles.filter((title) => !courseOrder.includes(title)).sort(),
  ]
  return ordered
    .map((course) => ({
      course,
      students: students.filter((student) => student.course === course),
    }))
    .filter((group) => group.students.length > 0)
}

export function InstructorStudents() {
  const location = useLocation()
  const [students] = useState(() =>
    location.state?.newStudent
      ? [...instructorStudents, location.state.newStudent]
      : instructorStudents,
  )
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const needle = query.trim().toLowerCase()
  const shown = students.filter((student) => {
    if (filter !== 'All' && student.status !== filter) return false
    if (!needle) return true
    return (
      student.name.toLowerCase().includes(needle) ||
      student.email.toLowerCase().includes(needle)
    )
  })
  const groups = groupStudentsByCourse(shown)
  const pendingCount = students.filter((s) => s.status === 'Pending').length

  function exportList() {
    // Real CSV download of the students currently shown (search and
    // status filter applied), built from the mock rows.
    // TODO: fetch the full list with axios once the backend is ready,
    // e.g. const { data } = await axios.get('/instructor/students')
    downloadCsv(
      'students.csv',
      ['Name', 'Email', 'Course', 'Status', 'Progress %', 'Average mark', 'Enrolled', 'Last active'],
      shown.map((student) => [
        student.name,
        student.email,
        student.course,
        student.status,
        student.progressPercent,
        student.averageMark ?? '',
        student.enrolledLabel,
        student.lastActive,
      ]),
    )
  }

  return (
    <>
      <div className={`${shared.pageHead} ${styles.headRow}`}>
        <div>
          <h1 className={shared.pageTitle}>Students</h1>
          <p className={shared.pageSub}>
            {students.length} students · {pendingCount} waiting for approval.
            Approving a student gives them access to the course they picked.
          </p>
        </div>
        <div className={styles.headActions}>
          <button type="button" className={styles.quietBtn} onClick={exportList}>
            <i className="fa-solid fa-download" aria-hidden="true" /> Export list
          </button>
          <Link to="/instructor/students/new" className={styles.primaryBtn}>
            Add student <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {location.state?.notice && (
        <p className={styles.notice} role="status">{location.state.notice}</p>
      )}

      <div className={styles.toolbar}>
        <label className={styles.searchWrap}>
          <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
          <input
            type="search"
            className={styles.searchInput}
            placeholder="Search by name or email"
            aria-label="Search students by name or email"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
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
          title={needle ? 'No students match that search' : 'No students here'}
          text={
            needle
              ? 'Try a different name or email, or clear the search.'
              : 'Students in this group will appear here.'
          }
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
                    state={{ student }}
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

const addStudentSchema = Yup.object({
  name: Yup.string().trim().min(3, 'Give the student a name.').required('Give the student a name.'),
  email: Yup.string().trim().email('Enter a valid email.').required('Enter the student email.'),
  course: Yup.string().required('Choose a course.'),
  status: Yup.string().oneOf(['Approved', 'Pending', 'Paused']).required('Choose a status.'),
})

export function InstructorAddStudent() {
  const navigate = useNavigate()
  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      course: instructorCourses[0]?.title || '',
      status: 'Approved',
    },
    validationSchema: addStudentSchema,
    onSubmit: (values, helpers) => {
      const email = values.email.trim().toLowerCase()
      if (instructorStudents.some((student) => student.email.toLowerCase() === email)) {
        helpers.setFieldError('email', 'A student with this email is already on your list.')
        return
      }
      // TODO: create the student through the API with axios once the
      // backend is ready, e.g. await axios.post('/instructor/students', values)
      // The backend should also email them how to set their password.
      const newStudent = {
        id: `student-${Date.now()}`,
        name: values.name.trim(),
        email,
        course: values.course,
        enrolledLabel: values.status === 'Pending' ? '—' : 'Just added',
        progressPercent: 0,
        status: values.status,
        averageMark: null,
        attendance: '—',
        onTime: '—',
        lastActive: 'Just added',
        progress:
          values.status === 'Pending'
            ? []
            : [{ course: values.course, label: '0 lectures', percent: 0 }],
        recentWork: [],
        note: '',
      }
      navigate('/instructor/students', {
        state: {
          newStudent,
          notice: `${newStudent.name} added to ${newStudent.course} as ${newStudent.status.toLowerCase()}.`,
        },
      })
    },
  })

  const field = (name, label, control) => (
    <div className={styles.field}>
      <label htmlFor={name} className={styles.label}>{label}</label>
      {control}
      {formik.touched[name] && formik.errors[name] && (
        <p className={styles.error}>{formik.errors[name]}</p>
      )}
    </div>
  )
  const inputProps = (name) => ({
    id: name,
    name,
    className: `${styles.input} ${formik.touched[name] && formik.errors[name] ? styles.inputError : ''}`,
    value: formik.values[name],
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
  })

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>Add student</h1>
        <p className={shared.pageSub}>
          Add a student by hand — they join the course you pick here.
        </p>
      </div>
      <div className="row g-3">
        <div className="col-12 col-lg-7">
          <section className={`${shared.card} ${styles.panel}`}>
            <form onSubmit={formik.handleSubmit} noValidate>
              {field('name', 'Name', (
                <input {...inputProps('name')} placeholder="Student name" autoComplete="name" />
              ))}
              {field('email', 'Email', (
                <input {...inputProps('email')} type="email" placeholder="student@example.com" autoComplete="email" />
              ))}
              {field('course', 'Course', (
                <select {...inputProps('course')}>
                  {instructorCourses.map((course) => (
                    <option key={course.id} value={course.title}>{course.title}</option>
                  ))}
                </select>
              ))}
              {field('status', 'Status', (
                <select {...inputProps('status')}>
                  <option value="Approved">Approved</option>
                  <option value="Pending">Pending</option>
                  <option value="Paused">Paused</option>
                </select>
              ))}
              <button type="submit" className={styles.primaryBtn}>Add student</button>
            </form>
          </section>
        </div>
      </div>
      <div className={shared.backRow}>
        <BackButton to="/instructor/students" label="Back to students" />
      </div>
    </>
  )
}

export function InstructorStudentDetail() {
  const { studentId } = useParams()
  const location = useLocation()
  const student =
    location.state?.student ||
    instructorStudents.find((item) => item.id === studentId)
  const [status, setStatus] = useState(student?.status)
  const [notice, setNotice] = useState('')
  const [note, setNote] = useState(student?.note || '')
  const [noteNotice, setNoteNotice] = useState('')
  const [message, setMessage] = useState('')
  const [messageError, setMessageError] = useState('')
  const [messageNotice, setMessageNotice] = useState('')

  if (!student) {
    return (
      <EmptyState
        icon="fa-solid fa-user-group"
        title="Student not found"
        text="This student is not on your list."
      />
    )
  }

  function decide(nextStatus, text) {
    // TODO: send the decision to the API with axios once the backend is
    // ready, e.g. await axios.post(`/instructor/students/${student.id}/status`, { status: nextStatus })
    setStatus(nextStatus)
    setNotice(text)
  }

  function saveNote(event) {
    event.preventDefault()
    // TODO: save the private note through the API with axios once the
    // backend is ready, e.g.
    // await axios.put(`/instructor/students/${student.id}/note`, { note })
    // Only the instructor ever sees this note.
    setNoteNotice('Private note saved. Only you can see it.')
  }

  function sendMessage(event) {
    event.preventDefault()
    if (message.trim().length < 3) {
      setMessageError('Write a short message first.')
      setMessageNotice('')
      return
    }
    // TODO: send the message through the API with axios once the backend
    // is ready, e.g.
    // await axios.post(`/instructor/students/${student.id}/messages`, { body: message })
    setMessageError('')
    setMessage('')
    setMessageNotice(
      `Message for ${student.name} saved here — it will send once the backend is connected.`,
    )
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
          </section>

          <section className={`${shared.card} ${styles.panel} mt-3 mt-md-4`}>
            <h2 className={styles.panelTitle}>Private note</h2>
            <p className={shared.meta}>Only you see this — never the student.</p>
            <form onSubmit={saveNote}>
              <div className={styles.field}>
                <label htmlFor="privateNote" className={styles.label}>Note about {student.name}</label>
                <textarea
                  id="privateNote"
                  className={styles.input}
                  placeholder="What to remember about this student…"
                  value={note}
                  onChange={(event) => {
                    setNote(event.target.value)
                    setNoteNotice('')
                  }}
                />
              </div>
              <button type="submit" className={styles.quietBtn}>Save note</button>
              {noteNotice && <p className={`${shared.meta} mt-2 mb-0`} role="status">{noteNotice}</p>}
            </form>
          </section>

          <section className={`${shared.card} ${styles.panel} mt-3 mt-md-4`}>
            <h2 className={styles.panelTitle}>Message student</h2>
            <form onSubmit={sendMessage} noValidate>
              <div className={styles.field}>
                <label htmlFor="studentMessage" className={styles.label}>Message to {student.name}</label>
                <textarea
                  id="studentMessage"
                  className={`${styles.input} ${messageError ? styles.inputError : ''}`}
                  placeholder="Write a short, kind message…"
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value)
                    setMessageNotice('')
                  }}
                />
                {messageError && <p className={styles.error}>{messageError}</p>}
              </div>
              <button type="submit" className={styles.primaryBtn}>Send message</button>
              {messageNotice && <p className={`${shared.meta} mt-2 mb-0`} role="status">{messageNotice}</p>}
            </form>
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
