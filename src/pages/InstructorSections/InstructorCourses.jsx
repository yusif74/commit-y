import { useEffect, useRef, useState } from 'react'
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

function formatScheduled(scheduledAt) {
  if (!scheduledAt) return ''
  const date = new Date(scheduledAt)
  if (Number.isNaN(date.getTime())) return scheduledAt
  return date.toLocaleString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function sortLectures(lectures) {
  return [...lectures].sort(
    (a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER),
  )
}

export function InstructorCourses() {
  const location = useLocation()
  const [courses] = useState(() => {
    let items = instructorCourses
    if (location.state?.newCourse) items = [...items, location.state.newCourse]
    if (location.state?.updatedCourse) {
      const updated = location.state.updatedCourse
      items = items.some((item) => item.id === updated.id)
        ? items.map((item) => (item.id === updated.id ? updated : item))
        : [...items, updated]
    }
    return items
  })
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
                    state={{ course }}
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
    location.state?.updatedCourse ||
    location.state?.course ||
    instructorCourses.find((item) => item.id === courseId)
  const [lectures, setLectures] = useState(() => {
    let items = base?.lectures || []
    if (location.state?.newLecture) {
      const nextOrder =
        Math.max(0, ...items.map((lecture) => lecture.order || 0)) + 1
      items = [...items, { order: nextOrder, ...location.state.newLecture }]
    }
    if (location.state?.updatedLecture) {
      const updated = location.state.updatedLecture
      items = items.some((lecture) => lecture.id === updated.id)
        ? items.map((lecture) => (lecture.id === updated.id ? updated : lecture))
        : [...items, updated]
    }
    return sortLectures(items)
  })
  const [notice, setNotice] = useState(location.state?.notice || '')

  if (!base) {
    return (
      <EmptyState
        icon="fa-solid fa-book-open"
        title="Course not found"
        text="This course is not on your list."
      />
    )
  }

  const courseWithLectures = { ...base, lectures }
  const weights = base.gradeWeights || { assignments: 40, quizzes: 30, finalProject: 30 }
  const coverSrc = base.coverImage?.previewUrl || base.coverImage?.url || ''

  function moveLecture(index, direction) {
    const target = index + direction
    if (target < 0 || target >= lectures.length) return
    const next = [...lectures]
    const [moved] = next.splice(index, 1)
    next.splice(target, 0, moved)
    const renumbered = next.map((lecture, position) => ({
      ...lecture,
      order: position + 1,
    }))
    // TODO: save the new order through the API with axios once the
    // backend is ready, e.g.
    // await axios.put(`/instructor/courses/${base.id}/lectures/order`,
    //   { lectureIds: renumbered.map((lecture) => lecture.id) })
    setLectures(renumbered)
    setNotice(`“${moved.title}” moved to position ${target + 1}.`)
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
        <div className={styles.headActions}>
          <Link
            to={`/instructor/courses/${base.id}/edit`}
            state={{ course: courseWithLectures }}
            className={styles.quietBtn}
          >
            Edit course
          </Link>
          <Link
            to={`/instructor/courses/${base.id}/lectures/new`}
            state={{ course: courseWithLectures }}
            className={styles.primaryBtn}
          >
            Upload lecture <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {notice && <p className={styles.notice} role="status">{notice}</p>}

      <section className={`${shared.card} ${styles.panel} mb-3 mb-md-4`}>
        <p className={`${shared.bodyText} mb-0`}>{base.summary}</p>
      </section>

      <div className="row g-3 g-md-4">
        <div className="col-12 col-lg-8">
          <section className={`${shared.card} ${styles.panel}`}>
            <h2 className={styles.panelTitle}>Lectures</h2>
            <p className={shared.meta}>
              Open a lecture to edit it. Use the arrows to change the order
              students see.
            </p>
            {lectures.length === 0 ? (
              <EmptyState
                icon="fa-solid fa-clapperboard"
                title="No lectures yet"
                text="Upload the first lecture and it will appear here."
              />
            ) : (
              <ul className={styles.studentList}>
                {lectures.map((lecture, index) => (
                  <li key={lecture.id} className={styles.lectureRow}>
                    <Link
                      to={`/instructor/courses/${base.id}/lectures/${lecture.id}/edit`}
                      state={{ course: courseWithLectures, lecture }}
                      className={styles.lectureMain}
                      aria-label={`Edit ${lecture.title}`}
                    >
                      <span className={styles.studentInfo}>
                        <span className={styles.studentName}>
                          {String(index + 1).padStart(2, '0')} · {lecture.title}
                        </span>
                        <span className={styles.studentMeta}>
                          <i className="fa-regular fa-circle-play" aria-hidden="true" />{' '}
                          {videoSourceLabel(lecture)} · {lecture.length}
                          {lecture.resources?.length > 0 &&
                            ` · ${lecture.resources.length} ${lecture.resources.length === 1 ? 'resource' : 'resources'}`}
                          {lecture.status === 'Scheduled' && lecture.scheduledAt &&
                            ` · goes live ${formatScheduled(lecture.scheduledAt)}`}
                        </span>
                      </span>
                      <span
                        className={`${shared.badge} ${lecture.status === 'Scheduled' ? shared.badgeDue : ''}`}
                      >
                        {lecture.status}
                      </span>
                    </Link>
                    <span className={styles.reorderBtns}>
                      <button
                        type="button"
                        className={styles.reorderBtn}
                        aria-label={`Move ${lecture.title} up`}
                        disabled={index === 0}
                        onClick={() => moveLecture(index, -1)}
                      >
                        <i className="fa-solid fa-chevron-up" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className={styles.reorderBtn}
                        aria-label={`Move ${lecture.title} down`}
                        disabled={index === lectures.length - 1}
                        onClick={() => moveLecture(index, 1)}
                      >
                        <i className="fa-solid fa-chevron-down" aria-hidden="true" />
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <div className="col-12 col-lg-4">
          <section className={`${shared.card} ${styles.panel}`}>
            <h2 className={styles.panelTitle}>Course settings</h2>
            {coverSrc ? (
              <img
                src={coverSrc}
                alt={`Cover image for ${base.title}`}
                className={styles.coverThumb}
              />
            ) : (
              <p className={shared.meta}>
                No cover image yet — add one from Edit course.
                {base.coverImage?.name ? ` (${base.coverImage.name})` : ''}
              </p>
            )}
            <p className={shared.sectionLabel}>Grade weights</p>
            <ul className={shared.list}>
              <li className={shared.row}><span>Assignments</span><span className={shared.meta}>{weights.assignments}%</span></li>
              <li className={shared.row}><span>Quizzes</span><span className={shared.meta}>{weights.quizzes}%</span></li>
              <li className={shared.row}><span>Final project</span><span className={shared.meta}>{weights.finalProject}%</span></li>
            </ul>
            <div className={styles.toggleRow}>
              <span className={styles.toggleText}>
                <span className={styles.toggleLabel}>Certificate</span>
                <span className={styles.toggleHint}>
                  {base.certificateEnabled
                    ? 'Students get a certificate when they finish.'
                    : 'No certificate for this course.'}
                </span>
              </span>
              <span className={`${shared.badge} ${base.certificateEnabled ? shared.badgeDue : ''}`}>
                {base.certificateEnabled ? 'On' : 'Off'}
              </span>
            </div>
          </section>
        </div>
      </div>

      <div className={shared.backRow}>
        <BackButton to="/instructor/courses" label="Back to courses" />
        <BackButton to="/instructor/dashboard" label="Back to dashboard" />
      </div>
    </>
  )
}

const weightField = (label) =>
  Yup.number()
    .typeError(`Enter the ${label} weight.`)
    .min(0, 'A weight cannot be below 0.')
    .max(100, 'A weight cannot be above 100.')
    .required(`Enter the ${label} weight.`)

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
  weightAssignments: weightField('assignments'),
  weightQuizzes: weightField('quizzes'),
  weightFinalProject: weightField('final project'),
  coverFile: Yup.mixed()
    .nullable()
    .test('is-image', 'Choose an image file for the cover.', (file) => {
      if (!file) return true
      return (
        (file.type && file.type.startsWith('image/')) ||
        /\.(png|jpe?g|webp|gif|avif)$/i.test(file.name || '')
      )
    }),
}).test(
  'weights-sum-100',
  'Grade weights must add up to 100.',
  (values) =>
    Number(values.weightAssignments || 0) +
      Number(values.weightQuizzes || 0) +
      Number(values.weightFinalProject || 0) ===
    100,
)

function CourseForm({ existing }) {
  const navigate = useNavigate()
  const isEdit = Boolean(existing)
  const knownTrack = existing && knownTrackOrder.concat('UI/UX track').includes(existing.track)
  const [coverPreview, setCoverPreview] = useState(
    existing?.coverImage?.previewUrl || existing?.coverImage?.url || '',
  )
  const previewRef = useRef('')
  const submittedRef = useRef(false)

  useEffect(
    () => () => {
      // Free the local preview unless it was handed to the detail page.
      if (previewRef.current && !submittedRef.current) {
        URL.revokeObjectURL(previewRef.current)
      }
    },
    [],
  )

  const formik = useFormik({
    initialValues: {
      title: existing?.title || '',
      code: existing?.code || '',
      track: existing ? (knownTrack ? existing.track : 'Other') : 'Front-end track',
      customTrack:
        existing && !knownTrack ? existing.track.replace(/\s*track$/i, '') : '',
      status: existing?.status || 'Draft',
      summary: existing?.summary || '',
      weightAssignments: existing?.gradeWeights?.assignments ?? 40,
      weightQuizzes: existing?.gradeWeights?.quizzes ?? 30,
      weightFinalProject: existing?.gradeWeights?.finalProject ?? 30,
      certificateEnabled: existing?.certificateEnabled ?? false,
      coverFile: null,
      removeCover: false,
    },
    validationSchema: courseSchema,
    onSubmit: (values) => {
      // TODO: save the course through the API with axios once the backend
      // is ready, e.g. await axios.post('/instructor/courses', values)
      // or await axios.put(`/instructor/courses/${existing.id}`, values).
      // A chosen cover goes as multipart form data
      // (body.append('cover', values.coverFile)) — nothing is uploaded
      // from the front end yet, the preview is local only.
      const custom = values.customTrack.trim()
      const track =
        values.track === 'Other'
          ? /track$/i.test(custom)
            ? custom
            : `${custom} track`
          : values.track
      submittedRef.current = true
      const course = {
        ...existing,
        id: existing?.id || `course-${Date.now()}`,
        title: values.title.trim(),
        code: values.code.trim().toUpperCase(),
        track,
        status: values.status,
        students: existing?.students ?? 0,
        summary: values.summary.trim(),
        lectures: existing?.lectures || [],
        gradeWeights: {
          assignments: Number(values.weightAssignments),
          quizzes: Number(values.weightQuizzes),
          finalProject: Number(values.weightFinalProject),
        },
        certificateEnabled: values.certificateEnabled,
        coverImage: values.coverFile
          ? {
              name: values.coverFile.name,
              size: values.coverFile.size,
              previewUrl: coverPreview,
            }
          : values.removeCover
            ? null
            : existing?.coverImage || null,
      }
      if (isEdit) {
        navigate(`/instructor/courses/${course.id}`, {
          state: { updatedCourse: course, notice: `“${course.title}” updated.` },
        })
      } else {
        navigate('/instructor/courses', {
          state: {
            newCourse: course,
            notice: `${course.title} created as ${course.status.toLowerCase()}.`,
          },
        })
      }
    },
  })

  const weightTotal =
    Number(formik.values.weightAssignments || 0) +
    Number(formik.values.weightQuizzes || 0) +
    Number(formik.values.weightFinalProject || 0)

  function pickCover(file) {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current)
    previewRef.current = file ? URL.createObjectURL(file) : ''
    setCoverPreview(previewRef.current)
    formik.setFieldValue('coverFile', file)
    formik.setFieldValue('removeCover', false)
    formik.setFieldTouched('coverFile', true)
  }

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>{isEdit ? 'Edit course' : 'New course'}</h1>
        <p className={shared.pageSub}>
          {isEdit
            ? 'Changes show on the course page straight away.'
            : 'Drafts stay hidden until you publish them.'}
        </p>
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
              <div className={styles.field}>
                <span className={styles.label}>Cover image</span>
                {coverPreview && (
                  <img
                    src={coverPreview}
                    alt="Cover preview"
                    className={styles.coverPreview}
                  />
                )}
                <label htmlFor="coverFile" className={styles.dropzone}>
                  <i className="fa-regular fa-image" aria-hidden="true" />
                  <span>
                    <strong>
                      {formik.values.coverFile
                        ? formik.values.coverFile.name
                        : coverPreview
                          ? 'Tap to choose another cover'
                          : 'Tap to choose a cover image'}
                    </strong>
                    <small>
                      {formik.values.coverFile
                        ? `${formatFileSize(formik.values.coverFile.size)} · preview only, uploads with the backend`
                        : 'PNG, JPG or WebP from your device'}
                    </small>
                  </span>
                </label>
                <input
                  id="coverFile"
                  name="coverFile"
                  type="file"
                  accept="image/*,.png,.jpg,.jpeg,.webp,.gif,.avif"
                  className={styles.fileInput}
                  onChange={(event) =>
                    pickCover(event.currentTarget.files?.[0] || null)
                  }
                />
                {(formik.values.coverFile || coverPreview) && (
                  <button
                    type="button"
                    className={styles.removeFile}
                    onClick={() => {
                      pickCover(null)
                      formik.setFieldValue('removeCover', true)
                    }}
                  >
                    Remove cover
                  </button>
                )}
                {formik.touched.coverFile && formik.errors.coverFile && (
                  <p className={styles.error}>{formik.errors.coverFile}</p>
                )}
              </div>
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

              <p className={shared.sectionLabel}>Grade weights</p>
              <div className="row">
                <div className="col-12 col-md-4">
                  <Field formik={formik} name="weightAssignments" label="Assignments %">
                    <input {...inputProps(formik, 'weightAssignments')} type="number" min="0" max="100" />
                  </Field>
                </div>
                <div className="col-12 col-md-4">
                  <Field formik={formik} name="weightQuizzes" label="Quizzes %">
                    <input {...inputProps(formik, 'weightQuizzes')} type="number" min="0" max="100" />
                  </Field>
                </div>
                <div className="col-12 col-md-4">
                  <Field formik={formik} name="weightFinalProject" label="Final project %">
                    <input {...inputProps(formik, 'weightFinalProject')} type="number" min="0" max="100" />
                  </Field>
                </div>
              </div>
              <p
                className={`${styles.weightTotal} ${weightTotal !== 100 ? styles.weightTotalBad : ''}`}
                role={weightTotal !== 100 ? 'alert' : undefined}
              >
                Total {weightTotal}%{weightTotal !== 100 ? ' — weights must add up to 100.' : ' — adds up to 100.'}
              </p>
              {formik.submitCount > 0 && formik.errors[''] && weightTotal === 100 && (
                <p className={styles.error}>{formik.errors['']}</p>
              )}

              <Toggle
                id="certificateEnabled"
                label="Certificate on completion"
                hint="Students get a certificate when they finish the course."
                checked={formik.values.certificateEnabled}
                onChange={(checked) =>
                  formik.setFieldValue('certificateEnabled', checked)
                }
              />

              <div className={styles.actions}>
                <button type="submit" className={styles.primaryBtn}>
                  {isEdit ? 'Save changes' : 'Save course'}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
      <div className={shared.backRow}>
        <BackButton
          to={isEdit ? `/instructor/courses/${existing.id}` : '/instructor/courses'}
          label={isEdit ? 'Back to course' : 'Back to courses'}
        />
      </div>
    </>
  )
}

export function InstructorCreateCourse() {
  return <CourseForm existing={null} />
}

export function InstructorEditCourse() {
  const { courseId } = useParams()
  const location = useLocation()
  const existing =
    location.state?.course ||
    instructorCourses.find((item) => item.id === courseId)
  if (!existing) {
    return (
      <EmptyState
        icon="fa-solid fa-book-open"
        title="Course not found"
        text="This course is not on your list."
      />
    )
  }
  return <CourseForm key={existing.id} existing={existing} />
}

const lectureSchema = Yup.object({
  title: Yup.string().trim().min(3, 'Give the lecture a title.').required('Give the lecture a title.'),
  description: Yup.string().trim().min(10, 'Write a short description.').required('Write a short description.'),
  length: Yup.string().trim().when('status', {
    is: 'Published',
    then: (schema) => schema.required('Add the length, like 45 min.'),
    otherwise: (schema) => schema.notRequired(),
  }),
  status: Yup.string().oneOf(['Draft', 'Scheduled', 'Published']).required(),
  scheduledAt: Yup.string().when('status', {
    is: 'Scheduled',
    then: (schema) => schema.required('Pick when this lecture goes live.'),
    otherwise: (schema) => schema.notRequired(),
  }),
  noteForStudents: Yup.string().trim(),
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
  (values) =>
    Boolean(values.videoFile || values.videoUrl?.trim() || values.keepExistingVideo),
)

function LectureForm({ course, existing, expectExisting = false }) {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(existing)
  const [dragging, setDragging] = useState(false)
  const formik = useFormik({
    initialValues: {
      title: existing?.title || '',
      description: existing?.description || '',
      length: existing?.length && existing.length !== '—' ? existing.length : '',
      status: existing?.status || 'Draft',
      scheduledAt: existing?.scheduledAt || '',
      noteForStudents: existing?.noteForStudents || '',
      notifyStudents: existing?.notifyStudents ?? false,
      resources: existing?.resources || [],
      videoFile: null,
      videoUrl: existing?.videoSource?.type === 'url' ? existing.videoSource.url : '',
      keepExistingVideo: existing?.videoSource?.type === 'file',
    },
    validationSchema: lectureSchema,
    onSubmit: (values) => {
      // TODO: send the lecture through the API once the backend is
      // ready. For files, post multipart form data, e.g.
      // const body = new FormData()
      // body.append('video', values.videoFile)
      // values.resources.forEach((file) => body.append('resources', file))
      // await axios.post(`/instructor/courses/${courseId}/lectures`, body)
      // (or axios.put for an edit). For a link, send values.videoUrl
      // as JSON instead. Nothing is uploaded from the front end yet.
      const lecture = {
        ...existing,
        id: existing?.id || `lecture-${Date.now()}`,
        title: values.title.trim(),
        description: values.description.trim(),
        length: values.length.trim() || '—',
        status: values.status,
        scheduledAt: values.status === 'Scheduled' ? values.scheduledAt : '',
        noteForStudents: values.noteForStudents.trim(),
        notifyStudents: values.notifyStudents,
        resources: values.resources.map(({ id, name, size }) => ({ id, name, size })),
        videoSource: values.videoFile
          ? {
              type: 'file',
              name: values.videoFile.name,
              size: values.videoFile.size,
            }
          : values.videoUrl.trim()
            ? { type: 'url', url: values.videoUrl.trim() }
            : existing?.videoSource,
      }
      const statusText =
        lecture.status === 'Scheduled'
          ? `scheduled for ${formatScheduled(lecture.scheduledAt)}`
          : lecture.status.toLowerCase()
      navigate(`/instructor/courses/${courseId}`, {
        state: {
          course,
          ...(isEdit ? { updatedLecture: lecture } : { newLecture: lecture }),
          notice: `“${lecture.title}” ${isEdit ? 'updated' : 'added'} as ${statusText}.`,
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
  if (expectExisting && !existing) {
    return (
      <EmptyState
        icon="fa-solid fa-clapperboard"
        title="Lecture not found"
        text="This lecture is not in the course."
      />
    )
  }

  const existingFileName =
    formik.values.keepExistingVideo && existing?.videoSource?.type === 'file'
      ? existing.videoSource.name
      : ''

  function addResources(fileList) {
    const added = [...fileList].map((file) => ({
      id: `resource-${Date.now()}-${file.name}`,
      name: file.name,
      size: file.size,
      file,
    }))
    if (added.length > 0) {
      formik.setFieldValue('resources', [...formik.values.resources, ...added])
    }
  }

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>{isEdit ? 'Edit lecture' : 'Upload lecture'}</h1>
        <p className={shared.pageSub}>
          {course.title} · the lecture stays a draft until you publish or
          schedule it.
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
                  ) : existingFileName ? (
                    <span>
                      <strong>{existingFileName}</strong>
                      <small>Current video · tap to replace it</small>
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
                {(formik.values.videoFile || existingFileName) && (
                  <button
                    type="button"
                    className={styles.removeFile}
                    onClick={() => {
                      formik.setFieldValue('videoFile', null)
                      formik.setFieldValue('keepExistingVideo', false)
                    }}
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

              <div className={styles.field}>
                <span className={styles.label}>Resources for students</span>
                <label htmlFor="resourceFiles" className={styles.dropzone}>
                  <i className="fa-solid fa-paperclip" aria-hidden="true" />
                  <span>
                    <strong>Attach files</strong>
                    <small>Slides, worksheets or code — pick as many as you need</small>
                  </span>
                </label>
                <input
                  id="resourceFiles"
                  name="resourceFiles"
                  type="file"
                  multiple
                  className={styles.fileInput}
                  onChange={(event) => {
                    addResources(event.currentTarget.files || [])
                    event.currentTarget.value = ''
                  }}
                />
                {formik.values.resources.length > 0 && (
                  <ul className={styles.fileList}>
                    {formik.values.resources.map((resource) => (
                      <li key={resource.id} className={styles.fileRow}>
                        <i className="fa-regular fa-file" aria-hidden="true" />
                        <span className={styles.fileName}>{resource.name}</span>
                        <span className={styles.fileSize}>{formatFileSize(resource.size)}</span>
                        <button
                          type="button"
                          className={styles.fileRemove}
                          aria-label={`Remove ${resource.name}`}
                          onClick={() =>
                            formik.setFieldValue(
                              'resources',
                              formik.values.resources.filter(
                                (item) => item.id !== resource.id,
                              ),
                            )
                          }
                        >
                          <i className="fa-solid fa-xmark" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <Field formik={formik} name="noteForStudents" label="Note for students (optional)">
                <textarea
                  {...inputProps(formik, 'noteForStudents')}
                  placeholder="Try the worksheet before the next lecture."
                />
              </Field>
              <Field formik={formik} name="length" label="Length">
                <input {...inputProps(formik, 'length')} placeholder="45 min" />
              </Field>
              <div className="row">
                <div className="col-12 col-md-6">
                  <Field formik={formik} name="status" label="Visibility">
                    <select {...inputProps(formik, 'status')}>
                      <option>Draft</option>
                      <option>Scheduled</option>
                      <option>Published</option>
                    </select>
                  </Field>
                </div>
                <div className="col-12 col-md-6">
                  <Field formik={formik} name="scheduledAt" label="Scheduled publish">
                    <input
                      {...inputProps(formik, 'scheduledAt')}
                      type="datetime-local"
                      onChange={(event) => {
                        formik.handleChange(event)
                        if (event.target.value) {
                          formik.setFieldValue('status', 'Scheduled')
                        }
                      }}
                    />
                  </Field>
                </div>
              </div>
              <Toggle
                id="notifyStudents"
                label="Notify students"
                hint="Tell enrolled students when this lecture goes live."
                checked={formik.values.notifyStudents}
                onChange={(checked) =>
                  formik.setFieldValue('notifyStudents', checked)
                }
              />
              <div className={styles.actions}>
                <button type="submit" className={styles.primaryBtn}>
                  {isEdit ? 'Save changes' : 'Save lecture'}
                </button>
              </div>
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

export function InstructorUploadLecture() {
  const { courseId } = useParams()
  const location = useLocation()
  const course =
    location.state?.course ||
    instructorCourses.find((item) => item.id === courseId)
  return <LectureForm course={course} existing={null} />
}

export function InstructorEditLecture() {
  const { courseId, lectureId } = useParams()
  const location = useLocation()
  const course =
    location.state?.course ||
    instructorCourses.find((item) => item.id === courseId)
  const existing =
    location.state?.lecture ||
    course?.lectures?.find((lecture) => lecture.id === lectureId) ||
    null
  return (
    <LectureForm key={lectureId} course={course} existing={existing} expectExisting />
  )
}
