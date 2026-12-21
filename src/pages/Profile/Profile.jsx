import { useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { courses } from '../../data/courses.js'
import BackButton from '../../components/BackButton/BackButton.jsx'
import shared from '../studentShared.module.css'
import styles from './Profile.module.css'

// Mock profile shaped like the future API response.
// TODO: replace with an axios call once the backend is ready,
// e.g. const { data } = await axios.get('/student/profile')
const profile = {
  initials: 'YS',
  fullName: 'Youssef Sameh',
  email: 'youssef@example.com',
  phone: '0100 123 4567',
  status: 'Approved · student',
  track: 'Front-end track',
  joinedLabel: 'Student since 12 Jan 2026',
  lecturesWatched: 11,
}

const validationSchema = Yup.object({
  fullName: Yup.string()
    .trim()
    .min(3, 'Enter your full name.')
    .required('Enter your full name.'),
  email: Yup.string()
    .trim()
    .email('Enter a valid email address.')
    .required('Enter a valid email address.'),
  phone: Yup.string()
    .trim()
    .matches(/^[+\d][\d\s-]{6,}$/, 'Enter a valid phone number.')
    .required('Enter a valid phone number.'),
})

const passwordValidationSchema = Yup.object({
  currentPassword: Yup.string().required('Enter your current password.'),
  newPassword: Yup.string()
    .min(8, 'Use at least 8 characters.')
    .required('Enter a new password.'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'Passwords do not match.')
    .required('Confirm your new password.'),
})

// Mock email notification preferences, shaped like the future API response.
// TODO: load and save these with axios once the backend is ready, e.g.
// const { data } = await axios.get('/student/profile/notification-preferences')
const notificationOptions = [
  {
    key: 'newLecture',
    label: 'New lecture published',
    detail: 'When a new lecture is added to one of your courses.',
  },
  {
    key: 'gradedAssignment',
    label: 'Assignment graded',
    detail: 'When your instructor marks an assignment and leaves feedback.',
  },
  {
    key: 'quizOpens',
    label: 'Quiz opens',
    detail: 'When a quiz becomes available in one of your courses.',
  },
]

const initialNotificationPrefs = {
  newLecture: true,
  gradedAssignment: true,
  quizOpens: false,
}

// Mock current-session info.
// TODO: replace with an axios call once the backend is ready,
// e.g. const { data } = await axios.get('/student/profile/session')
const sessionRows = [
  { label: 'Device', value: 'This device · Chrome on Windows' },
  { label: 'Last active', value: 'Just now' },
  { label: 'Signed in since', value: 'Today, 18:04' },
]

const accountRows = [
  { label: 'Account status', value: 'Approved' },
  { label: 'Joined', value: '12 Jan 2026' },
  { label: 'Courses enrolled', value: String(courses.length) },
  { label: 'Lectures watched', value: String(profile.lecturesWatched) },
]

function Profile() {
  const [saved, setSaved] = useState(false)
  const [passwordSaved, setPasswordSaved] = useState(false)
  const [notificationPrefs, setNotificationPrefs] = useState(
    initialNotificationPrefs,
  )
  const [notificationsSaved, setNotificationsSaved] = useState(false)

  function toggleNotification(key) {
    setNotificationsSaved(false)
    setNotificationPrefs((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  function saveNotifications() {
    // TODO: send `notificationPrefs` to the API with axios once the backend
    // is ready, e.g.
    // await axios.put('/student/profile/notification-preferences', notificationPrefs)
    setNotificationsSaved(true)
  }

  const formik = useFormik({
    initialValues: {
      fullName: profile.fullName,
      email: profile.email,
      phone: profile.phone,
    },
    validationSchema,
    onSubmit: (values) => {
      // TODO: send `values` to the profile API with axios once the backend
      // is ready, e.g. await axios.put('/student/profile', values)
      void values
      setSaved(true)
    },
  })

  const passwordFormik = useFormik({
    initialValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
    validationSchema: passwordValidationSchema,
    onSubmit: (values, { resetForm }) => {
      // TODO: send the password change to the API with axios once the
      // backend is ready, e.g.
      // await axios.put('/student/profile/password', {
      //   currentPassword: values.currentPassword,
      //   newPassword: values.newPassword,
      // })
      void values
      resetForm()
      setPasswordSaved(true)
    },
  })

  function handlePasswordChange(event) {
    setPasswordSaved(false)
    passwordFormik.handleChange(event)
  }

  function handleChange(event) {
    setSaved(false)
    formik.handleChange(event)
  }

  const passwordFields = [
    {
      name: 'currentPassword',
      label: 'Current password',
      autoComplete: 'current-password',
    },
    { name: 'newPassword', label: 'New password', autoComplete: 'new-password' },
    {
      name: 'confirmPassword',
      label: 'Confirm new password',
      autoComplete: 'new-password',
    },
  ]

  const fields = [
    { name: 'fullName', label: 'Full name', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
    { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel' },
  ]

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>Profile</h1>
        <p className={shared.pageSub}>Your account details and course progress.</p>
      </div>

      <div className="row g-3">
        <div className="col-12 col-lg-5">
          <section className={`${shared.card} ${styles.headerCard}`} aria-label="Student">
            <span className={styles.avatar} aria-hidden="true">
              {profile.initials}
            </span>
            <h2 className={styles.name}>{formik.values.fullName || profile.fullName}</h2>
            <p className={styles.email}>{formik.values.email || profile.email}</p>
            <span className={`${shared.badge} ${shared.badgeDue}`}>{profile.status}</span>
            <p className={styles.track}>{profile.track}</p>

            <h3 className={`${shared.sectionLabel} ${styles.coursesLabel}`}>My courses</h3>
            <ul className={shared.list}>
              {courses.map((course) => (
                <li key={course.id} className={shared.row}>
                  <span>{course.title}</span>
                  <span className={shared.meta}>
                    {course.progressPercent > 0
                      ? `${course.progressPercent}%`
                      : 'Not started'}
                  </span>
                </li>
              ))}
            </ul>
            <p className={styles.joined}>{profile.joinedLabel}</p>
          </section>

          <section
            className={`${shared.card} ${styles.panel} mt-3`}
            aria-label="Current session"
          >
            <h2 className={shared.sectionLabel}>Current session</h2>
            <ul className={shared.list}>
              {sessionRows.map((row) => (
                <li key={row.label} className={shared.row}>
                  <span>{row.label}</span>
                  <span className={shared.meta}>{row.value}</span>
                </li>
              ))}
            </ul>
            <p className={styles.sessionNote}>
              You are signed in on this device. Sign out from the menu when you
              finish on a shared computer.
            </p>
          </section>
        </div>

        <div className="col-12 col-lg-7">
          <section className={`${shared.card} ${styles.panel}`} aria-label="Edit profile">
            <h2 className={shared.sectionLabel}>Account</h2>

            {saved && (
              <p className={styles.saved} role="status">
                <i className="fa-solid fa-check" aria-hidden="true" /> Changes saved.
              </p>
            )}

            <form onSubmit={formik.handleSubmit} noValidate>
              {fields.map((field) => (
                <div className={styles.field} key={field.name}>
                  <label htmlFor={field.name} className={styles.label}>
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    className={`${styles.input} ${
                      formik.touched[field.name] && formik.errors[field.name]
                        ? styles.inputError
                        : ''
                    }`}
                    value={formik.values[field.name]}
                    onChange={handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched[field.name] && formik.errors[field.name] && (
                    <p className={styles.error}>{formik.errors[field.name]}</p>
                  )}
                </div>
              ))}

              <button type="submit" className={styles.saveBtn}>
                Save changes
              </button>
            </form>
          </section>

          <section
            className={`${shared.card} ${styles.panel} mt-3`}
            aria-label="Email notifications"
          >
            <h2 className={shared.sectionLabel}>Email notifications</h2>
            <p className={styles.notifyIntro}>
              Choose what we email you about at{' '}
              <strong>{formik.values.email || profile.email}</strong>.
            </p>

            {notificationsSaved && (
              <p className={styles.saved} role="status">
                <i className="fa-solid fa-check" aria-hidden="true" /> Notification
                preferences saved.
              </p>
            )}

            <ul className={shared.list}>
              {notificationOptions.map((option) => {
                const on = notificationPrefs[option.key]
                return (
                  <li key={option.key} className={styles.notifyRow}>
                    <span className={styles.notifyText}>
                      <span className={styles.notifyLabel}>{option.label}</span>
                      <small>{option.detail}</small>
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={on}
                      aria-label={option.label}
                      className={`${styles.toggle} ${on ? styles.toggleOn : ''}`}
                      onClick={() => toggleNotification(option.key)}
                    >
                      <span className={styles.toggleKnob} aria-hidden="true" />
                    </button>
                  </li>
                )
              })}
            </ul>

            <button
              type="button"
              className={`${styles.saveBtn} mt-3`}
              onClick={saveNotifications}
            >
              Save preferences
            </button>
          </section>

          <section className={`${shared.card} ${styles.panel} mt-3`} aria-label="Change password">
            <h2 className={shared.sectionLabel}>Change password</h2>

            {passwordSaved && (
              <p className={styles.saved} role="status">
                <i className="fa-solid fa-check" aria-hidden="true" /> Password updated.
              </p>
            )}

            <form onSubmit={passwordFormik.handleSubmit} noValidate>
              {passwordFields.map((field) => (
                <div className={styles.field} key={field.name}>
                  <label htmlFor={field.name} className={styles.label}>
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type="password"
                    autoComplete={field.autoComplete}
                    className={`${styles.input} ${
                      passwordFormik.touched[field.name] &&
                      passwordFormik.errors[field.name]
                        ? styles.inputError
                        : ''
                    }`}
                    value={passwordFormik.values[field.name]}
                    onChange={handlePasswordChange}
                    onBlur={passwordFormik.handleBlur}
                  />
                  {passwordFormik.touched[field.name] &&
                    passwordFormik.errors[field.name] && (
                      <p className={styles.error}>
                        {passwordFormik.errors[field.name]}
                      </p>
                    )}
                </div>
              ))}

              <button type="submit" className={styles.saveBtn}>
                Update password
              </button>
            </form>
          </section>

          <section className={`${shared.card} ${styles.panel} mt-3`} aria-label="Account info">
            <h2 className={shared.sectionLabel}>Account info</h2>
            <ul className={shared.list}>
              {accountRows.map((row) => (
                <li key={row.label} className={shared.row}>
                  <span>{row.label}</span>
                  <span className={shared.meta}>{row.value}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className={shared.backRow}>
        <BackButton />
      </div>
    </>
  )
}

export default Profile
