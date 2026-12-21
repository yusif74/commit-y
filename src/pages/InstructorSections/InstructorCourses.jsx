import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { instructorCourses } from '../../data/instructor.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import shared from '../studentShared.module.css'
import styles from './instructorShared.module.css'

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

export function InstructorCourses() {
  const location = useLocation()
  const [courses, setCourses] = useState(() =>
    location.state?.newCourse
      ? [...instructorCourses, location.state.newCourse]
      : instructorCourses,
  )
  void setCourses

  return (
    <>
      <div className={`${shared.pageHead} ${styles.headRow}`}>
        <div>
          <h1 className={shared.pageTitle}>Courses</h1>
          <p className={shared.pageSub}>
            {courses.length} courses · a course stays hidden from students until
            it is published and has at least one lecture.
          </p>
        </div>
        <Link to="/instructor/courses/new" className={styles.primaryBtn}>
          New course <span aria-hidden="true">→</span>
        </Link>
      </div>

      {location.state?.notice && (
        <p className={styles.notice} role="status">{location.state.notice}</p>
      )}

      {courses.length === 0 ? (
        <EmptyState
          icon="fa-solid fa-book-open"
          title="No courses yet"
          text="Create your first course and it will appear here."
        />
      ) : (
        <div className="row g-3">
          {courses.map((course) => (
            <div className="col-12 col-md-6 col-xl-4" key={course.id}>
              <Link
                to={`/instructor/courses/${course.id}`}
                state={course.id.startsWith('course-') ? { course } : undefined}
                className={`${shared.card} ${shared.clickCard}`}
                aria-label={`Open ${course.title}`}
              >
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <p className={shared.meta}>{course.code} · {course.track}</p>
                  <span className={`${shared.badge} ${course.status === 'Published' ? shared.badgeDue : ''}`}>
                    {course.status}
                  </span>
                </div>
                <h2 className={shared.cardTitle}>{course.title}</h2>
                <p className={shared.gradeScore}>{course.lectures.length} lectures</p>
                <div className={shared.cardFoot}>
                  <p className={shared.meta}>{course.students} students</p>
                  <p className={shared.meta}>
                    {course.lectures.filter((l) => l.status === 'Published').length} published
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}

      <div className={shared.backRow}>
        <BackButton to="/instructor/dashboard" label="Back to dashboard" />
      </div>
    </>
  )
}

export function InstructorCourseDetail() {
  const { courseId } = useParams()
  const location = useLocation()
  const base =
    location.state?.course ||
    instructorCourses.find((item) => item.id === courseId)
  const [lectures, setLectures] = useState(() =>
    location.state?.newLecture
      ? [...(base?.lectures || []), location.state.newLecture]
      : base?.lectures || [],
  )
  void setLectures

  if (!base) {
    return (
      <EmptyState
        icon="fa-solid fa-book-open"
        title="Course not found"
        text="This course is not on your list."
      />
    )
  }

  return (
    <>
      <div className={`${shared.pageHead} ${styles.headRow}`}>
        <div>
          <h1 className={shared.pageTitle}>{base.title}</h1>
          <p className={shared.pageSub}>
            {base.code} · {base.track} · {base.status} · {base.students} students
          </p>
        </div>
        <Link
          to={`/instructor/courses/${base.id}/lectures/new`}
          state={{ course: base }}
          className={styles.primaryBtn}
        >
          Upload lecture <span aria-hidden="true">→</span>
        </Link>
      </div>

      {location.state?.notice && (
        <p className={styles.notice} role="status">{location.state.notice}</p>
      )}

      <section className={`${shared.card} ${styles.panel} mb-3 mb-md-4`}>
        <p className={`${shared.bodyText} mb-0`}>{base.summary}</p>
      </section>

      <section className={`${shared.card} ${styles.panel}`}>
        <h2 className={styles.panelTitle}>Lectures</h2>
        {lectures.length === 0 ? (
          <EmptyState
            icon="fa-solid fa-clapperboard"
            title="No lectures yet"
            text="Upload the first lecture and it will appear here."
          />
        ) : (
          <ul className={shared.list}>
            {lectures.map((lecture, index) => (
              <li key={lecture.id} className={shared.row}>
                <span>
                  {String(index + 1).padStart(2, '0')} · {lecture.title}
                </span>
                <span className={shared.meta}>
                  {lecture.length} · {lecture.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className={shared.backRow}>
        <BackButton to="/instructor/courses" label="Back to courses" />
        <BackButton to="/instructor/dashboard" label="Back to dashboard" />
      </div>
    </>
  )
}

const courseSchema = Yup.object({
  title: Yup.string().trim().min(3, 'Give the course a title.').required('Give the course a title.'),
  code: Yup.string().trim().min(2, 'Add a short code, like JS-101.').required('Add a short code, like JS-101.'),
  track: Yup.string().oneOf(['Front-end track', 'Back-end track']).required(),
  status: Yup.string().oneOf(['Draft', 'Published']).required(),
  summary: Yup.string().trim().min(10, 'Write a short summary.').required('Write a short summary.'),
})

export function InstructorCreateCourse() {
  const navigate = useNavigate()
  const formik = useFormik({
    initialValues: { title: '', code: '', track: 'Front-end track', status: 'Draft', summary: '' },
    validationSchema: courseSchema,
    onSubmit: (values) => {
      // TODO: create the course through the API with axios once the backend
      // is ready, e.g. await axios.post('/instructor/courses', values)
      const newCourse = {
        id: `course-${Date.now()}`,
        title: values.title.trim(),
        code: values.code.trim().toUpperCase(),
        track: values.track,
        status: values.status,
        students: 0,
        summary: values.summary.trim(),
        lectures: [],
      }
      navigate('/instructor/courses', {
        state: { newCourse, notice: `${newCourse.title} created as ${newCourse.status.toLowerCase()}.` },
      })
    },
  })

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>New course</h1>
        <p className={shared.pageSub}>Drafts stay hidden until you publish them.</p>
      </div>
      <div className="row g-3">
        <div className="col-12 col-lg-7">
          <section className={`${shared.card} ${styles.panel}`}>
            <form onSubmit={formik.handleSubmit} noValidate>
              <Field formik={formik} name="title" label="Title">
                <input {...inputProps(formik, 'title')} placeholder="React from zero" />
              </Field>
              <Field formik={formik} name="code" label="Code">
                <input {...inputProps(formik, 'code')} placeholder="JS-101" />
              </Field>
              <Field formik={formik} name="track" label="Track">
                <select {...inputProps(formik, 'track')}>
                  <option>Front-end track</option>
                  <option>Back-end track</option>
                </select>
              </Field>
              <Field formik={formik} name="status" label="Visibility">
                <select {...inputProps(formik, 'status')}>
                  <option>Draft</option>
                  <option>Published</option>
                </select>
              </Field>
              <Field formik={formik} name="summary" label="Summary">
                <textarea {...inputProps(formik, 'summary')} placeholder="What students will build in this course." />
              </Field>
              <button type="submit" className={styles.primaryBtn}>Save course</button>
            </form>
          </section>
        </div>
      </div>
      <div className={shared.backRow}>
        <BackButton to="/instructor/courses" label="Back to courses" />
      </div>
    </>
  )
}

const lectureSchema = Yup.object({
  title: Yup.string().trim().min(3, 'Give the lecture a title.').required('Give the lecture a title.'),
  description: Yup.string().trim().min(10, 'Write a short description.').required('Write a short description.'),
  length: Yup.string().trim().required('Add the length, like 45 min.'),
  status: Yup.string().oneOf(['Draft', 'Published']).required(),
})

export function InstructorUploadLecture() {
  const { courseId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const course =
    location.state?.course ||
    instructorCourses.find((item) => item.id === courseId)

  const formik = useFormik({
    initialValues: { title: '', description: '', length: '', status: 'Draft' },
    validationSchema: lectureSchema,
    onSubmit: (values) => {
      // TODO: upload the video and create the lecture through the API with
      // axios once the backend is ready, e.g.
      // await axios.post(`/instructor/courses/${courseId}/lectures`, values)
      const newLecture = {
        id: `lecture-${Date.now()}`,
        title: values.title.trim(),
        length: values.length.trim(),
        status: values.status,
      }
      navigate(`/instructor/courses/${courseId}`, {
        state: {
          course,
          newLecture,
          notice: `“${newLecture.title}” added as ${newLecture.status.toLowerCase()}.`,
        },
      })
    },
  })

  if (!course) {
    return (
      <EmptyState
        icon="fa-solid fa-book-open"
        title="Course not found"
        text="Open a course first, then upload its lecture."
      />
    )
  }

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>Upload lecture</h1>
        <p className={shared.pageSub}>
          {course.title} · the lecture stays a draft until you publish it.
        </p>
      </div>
      <div className="row g-3">
        <div className="col-12 col-lg-7">
          <section className={`${shared.card} ${styles.panel}`}>
            <form onSubmit={formik.handleSubmit} noValidate>
              <Field formik={formik} name="title" label="Title">
                <input {...inputProps(formik, 'title')} placeholder="Async, promises and await" />
              </Field>
              <Field formik={formik} name="description" label="Description">
                <textarea {...inputProps(formik, 'description')} placeholder="What this lecture covers, in a line or two." />
              </Field>
              <Field formik={formik} name="length" label="Length">
                <input {...inputProps(formik, 'length')} placeholder="45 min" />
              </Field>
              <Field formik={formik} name="status" label="Visibility">
                <select {...inputProps(formik, 'status')}>
                  <option>Draft</option>
                  <option>Published</option>
                </select>
              </Field>
              <button type="submit" className={styles.primaryBtn}>Save lecture</button>
            </form>
          </section>
        </div>
      </div>
      <div className={shared.backRow}>
        <BackButton to={`/instructor/courses/${courseId}`} label="Back to course" />
      </div>
    </>
  )
}
