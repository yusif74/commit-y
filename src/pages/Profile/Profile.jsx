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
  initials: 'MA',
  fullName: 'Mariam Adel',
  email: 'mariam.adel@example.com',
  phone: '0100 123 4567',
  status: 'Approved · student',
  track: 'Front-end track · Term 1',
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

const accountRows = [
  { label: 'Account status', value: 'Approved' },
  { label: 'Joined', value: '12 Jan 2026' },
  { label: 'Courses this term', value: String(courses.length) },
  { label: 'Lectures watched', value: String(profile.lecturesWatched) },
]

function Profile() {
  const [saved, setSaved] = useState(false)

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

  function handleChange(event) {
    setSaved(false)
    formik.handleChange(event)
  }

  const fields = [
    { name: 'fullName', label: 'Full name', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
    { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel' },
  ]

  return (
    <>
      <div className={shared.pageHead}>
        <h1 className={shared.pageTitle}>Profile</h1>
        <p className={shared.pageSub}>Your account details and progress this term.</p>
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

            <h3 className={`${shared.sectionLabel} ${styles.termLabel}`}>This term</h3>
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
