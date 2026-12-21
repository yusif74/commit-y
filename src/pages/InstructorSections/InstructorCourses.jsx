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

// Courses are compact stacked rows grouped by track, a touch bigger
// than the student rows, so many courses stay easy to scan. Tracks are
// dynamic: Front-end and Back-end first, then any other track the
// instructor creates (UI/UX, Mobile, ...) in alphabetical order.
const knownTrackOrder = ['Front-end track', 'Back-end track']

function groupCoursesByTrack(courses) {
  const tracks = [...new Set(courses.map((course) => course.track))]
  const ordered = [
    ...knownTrackOrder.filter((track) => tracks.includes(track)),
    ...tracks.filter((track) => !knownTrackOrder.includes(track)).sort(),
  ]
  return ordered
    .map((track) => ({
      track,
      courses: courses.filter((course) => course.track === track),
    }))
    .filter((group) => group.courses.length > 0)
}

function trackIcon(track) {
  const name = track.toLowerCase()
  if (name.includes('front')) return 'fa-solid fa-code'
  if (name.includes('back')) return 'fa-solid fa-server'
  if (name.includes('ui') || name.includes('ux') || name.includes('design')) {
    return 'fa-solid fa-pen-ruler'
  }
  if (name.includes('mobile') || name.includes('android') || name.includes('ios')) {
    return 'fa-solid fa-mobile-screen'
  }
  return 'fa-solid fa-book-open'
}

function formatFileSize(bytes) {
  if (!bytes && bytes !== 0) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function videoSourceLabel(lecture) {
  const source = lecture.videoSource
  if (!source) return 'No video yet'
  if (source.type === 'file') return source.name
  return 'Video link'
}

export function InstructorCourses() {
  const location = useLocation()
  const [courses, setCourses] = useState(() =>
    location.state?.newCourse
      ? [...instructorCourses, location.state.newCourse]
      : instructorCourses,
  )
  void setCourses
  const groups = groupCoursesByTrack(courses)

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
        groups.map((group) => (
          <section key={group.track} className={styles.studentGroup}>
            <div className={styles.groupHead}>
              <h2 className={styles.groupTitle}>{group.track}</h2>
              <span className={shared.badge}>
                {group.courses.length}{' '}
                {group.courses.length === 1 ? 'course' : 'courses'}
              </span>
            </div>
            <ul className={styles.studentList}>
              {group.courses.map((course) => (
                <li key={course.id}>
                  <Link
                    to={`/instructor/courses/${course.id}`}
                    state={course.id.startsWith('course-') ? { course } : undefined}
                    className={styles.courseRow}
                    aria-label={`Open ${course.title}`}
                  >
                    <span className={styles.courseIcon} aria-hidden="true">
                      <i className={trackIcon(course.track)} />
                    </span>
                    <span className={styles.studentInfo}>
                      <span className={styles.courseTitle}>{course.title}</span>
                      <span className={styles.courseMeta}>
                        {course.code} · {course.track}
                      </span>
                    </span>
                    <span className={styles.courseStats}>
                      {course.lectures.length} lectures
                      <span className={styles.courseMeta}>
                        {' '}· {course.students} students ·{' '}
                        {course.lectures.filter((l) => l.status === 'Published').length} published
                      </span>
                    </span>
                    <span
                      className={`${shared.badge} ${course.status === 'Published' ? shared.badgeDue : ''}`}
                    >
                      {course.status}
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
                  <i className="fa-regular fa-circle-play" aria-hidden="true" />{' '}
                  {videoSourceLabel(lecture)} · {lecture.length} · {lecture.status}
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
  track: Yup.string()
    .oneOf(['Front-end track', 'Back-end track', 'UI/UX track', 'Other'])
    .required('Choose a track.'),
  customTrack: Yup.string().when('track', {
    is: 'Other',
    then: (schema) =>
      schema.trim().min(2, 'Name the new track, like Mobile.').required('Name the new track, like Mobile.'),
    otherwise: (schema) => schema.notRequired(),
  }),
  status: Yup.string().oneOf(['Draft', 'Published']).required(),
  summary: Yup.string().trim().min(10, 'Write a short summary.').required('Write a short summary.'),
})

export function InstructorCreateCourse() {
  const navigate = useNavigate()
  const formik = useFormik({
    initialValues: { title: '', code: '', track: 'Front-end track', customTrack: '', status: 'Draft', summary: '' },
    validationSchema: courseSchema,
    onSubmit: (values) => {
      // TODO: create the course through the API with axios once the backend
      // is ready, e.g. await axios.post('/instructor/courses', values)
      const custom = values.customTrack.trim()
      const track =
        values.track === 'Other'
          ? /track$/i.test(custom)
            ? custom
            : `${custom} track`
          : values.track
      const newCourse = {
        id: `course-${Date.now()}`,
        title: values.title.trim(),
        code: values.code.trim().toUpperCase(),
        track,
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
                  <option>UI/UX track</option>
                  <option value="Other">Other…</option>
                </select>
              </Field>
              {formik.values.track === 'Other' && (
                <Field formik={formik} name="customTrack" label="New track name">
                  <input {...inputProps(formik, 'customTrack')} placeholder="Mobile" />
                </Field>
              )}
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
  videoFile: Yup.mixed()
    .nullable()
    .test('is-video', 'Choose a video file (MP4, WebM or MOV).', (file) => {
      if (!file) return true
      return (
        (file.type && file.type.startsWith('video/')) ||
        /\.(mp4|webm|mov|m4v)$/i.test(file.name || '')
      )
    }),
  videoUrl: Yup.string()
    .trim()
    .test('is-url', 'Paste a valid video link, starting with https://', (value) => {
      if (!value) return true
      try {
        const url = new URL(value)
        return url.protocol === 'http:' || url.protocol === 'https:'
      } catch {
        return false
      }
    }),
}).test(
  'has-video',
  'Add the lecture video: upload a file or paste a video link.',
  (values) => Boolean(values.videoFile || values.videoUrl?.trim()),
)

export function InstructorUploadLecture() {
  const { courseId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const course =
    location.state?.course ||
    instructorCourses.find((item) => item.id === courseId)

  const [dragging, setDragging] = useState(false)
  const formik = useFormik({
    initialValues: {
      title: '', description: '', length: '', status: 'Draft',
      videoFile: null, videoUrl: '',
    },
    validationSchema: lectureSchema,
    onSubmit: (values) => {
      // TODO: send the video with the lecture through the API once the
      // backend is ready. For a file, post multipart form data, e.g.
      // const body = new FormData()
      // body.append('video', values.videoFile)
      // await axios.post(`/instructor/courses/${courseId}/lectures`, body)
      // For a link, send values.videoUrl as JSON instead. Nothing is
      // uploaded from the front end yet.
      const newLecture = {
        id: `lecture-${Date.now()}`,
        title: values.title.trim(),
        length: values.length.trim(),
        status: values.status,
        videoSource: values.videoFile
          ? {
              type: 'file',
              name: values.videoFile.name,
              size: values.videoFile.size,
            }
          : { type: 'url', url: values.videoUrl.trim() },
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
              <div className={styles.field}>
                <span className={styles.label}>Lecture video</span>
                <label
                  htmlFor="videoFile"
                  className={`${styles.dropzone} ${dragging ? styles.dropzoneActive : ''}`}
                  onDragOver={(event) => {
                    event.preventDefault()
                    setDragging(true)
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(event) => {
                    event.preventDefault()
                    setDragging(false)
                    const file = event.dataTransfer.files?.[0]
                    if (file) {
                      formik.setFieldValue('videoFile', file)
                      formik.setFieldTouched('videoFile', true)
                    }
                  }}
                >
                  <i className="fa-regular fa-circle-play" aria-hidden="true" />
                  {formik.values.videoFile ? (
                    <span>
                      <strong>{formik.values.videoFile.name}</strong>
                      <small>{formatFileSize(formik.values.videoFile.size)} · tap to choose another</small>
                    </span>
                  ) : (
                    <span>
                      <strong>Drop the video here, or tap to choose</strong>
                      <small>MP4, WebM or MOV from your device</small>
                    </span>
                  )}
                </label>
                <input
                  id="videoFile"
                  name="videoFile"
                  type="file"
                  accept="video/*,.mp4,.webm,.mov,.m4v"
                  className={styles.fileInput}
                  onChange={(event) => {
                    const file = event.currentTarget.files?.[0] || null
                    formik.setFieldValue('videoFile', file)
                    formik.setFieldTouched('videoFile', true)
                  }}
                  onBlur={() => formik.setFieldTouched('videoFile', true)}
                />
                {formik.values.videoFile && (
                  <button
                    type="button"
                    className={styles.removeFile}
                    onClick={() => formik.setFieldValue('videoFile', null)}
                  >
                    Remove file
                  </button>
                )}
                {formik.touched.videoFile && formik.errors.videoFile && (
                  <p className={styles.error}>{formik.errors.videoFile}</p>
                )}
                {formik.submitCount > 0 && formik.errors[''] && (
                  <p className={styles.error}>{formik.errors['']}</p>
                )}
              </div>
              <Field formik={formik} name="videoUrl" label="Or paste a video link">
                <input
                  {...inputProps(formik, 'videoUrl')}
                  type="url"
                  placeholder="https://youtube.com/watch?v=…"
                />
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
