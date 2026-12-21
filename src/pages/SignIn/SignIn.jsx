import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { startSession } from '../../auth/session.js'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import AuthLayout from '../../components/AuthLayout/AuthLayout.jsx'
import styles from '../../components/AuthLayout/AuthLayout.module.css'

const validationSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email('Enter a valid email address.')
    .required('Enter a valid email address.'),
  password: Yup.string()
    .min(8, 'Your password is at least 8 characters.')
    .required('Your password is at least 8 characters.'),
  remember: Yup.boolean(),
})

function SignIn() {
  const [notice, setNotice] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const formik = useFormik({
    initialValues: { email: '', password: '', remember: false },
    validationSchema,
    onSubmit: (values) => {
      // TODO: send `values` to the sign-in API with axios once the backend
      // is ready, e.g. await axios.post('/auth/signin', values)
      void values
      // Front-end preview session until the sign-in API above returns
      // the real token + role. Student sign-in only ever opens the
      // student area — an instructor page typed directly does not
      // become reachable from here.
      startSession('student')
      const from = location.state?.from
      const destination =
        location.state?.intendedRole === 'student' &&
        typeof from === 'string' &&
        from.startsWith('/student')
          ? from
          : '/student/courses'
      navigate(destination, { replace: true })
    },
  })

  function handleChange(event) {
    setNotice('')
    formik.handleChange(event)
  }

  return (
    <AuthLayout
      topRight={<>New here? <Link to="/signup" className="text-link">Create an account</Link></>}
      footerLeft="Learn to build the web, one commit at a time."
      footerRight="Trouble signing in? Ask your instructor."
    >
      <p className="eyebrow">Sign in</p>
      <h1 className={styles.title}>Welcome back.</h1>
      <p className={styles.subtitle}>Use the email you registered with.</p>

      {notice && <div className={styles.notice} role="status">{notice}</div>}

      <form onSubmit={formik.handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="youssef@example.com"
            className={`${styles.input} ${formik.touched.email && formik.errors.email ? styles.inputError : ''}`}
            value={formik.values.email}
            onChange={handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.email && formik.errors.email && (
            <p className={styles.error}>{formik.errors.email}</p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="password" className={styles.label}>Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••••"
            className={`${styles.input} ${formik.touched.password && formik.errors.password ? styles.inputError : ''}`}
            value={formik.values.password}
            onChange={handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.password && formik.errors.password && (
            <p className={styles.error}>{formik.errors.password}</p>
          )}
        </div>

        <div className="d-flex align-items-center justify-content-between mb-4">
          <div className="form-check m-0">
            <input
              id="remember"
              name="remember"
              type="checkbox"
              className="form-check-input"
              checked={formik.values.remember}
              onChange={handleChange}
              onBlur={formik.handleBlur}
            />
            <label htmlFor="remember" className="form-check-label small">
              Keep me signed in
            </label>
          </div>
          <Link to="/reset-password" className="small text-muted">Forgot password?</Link>
        </div>

        <button type="submit" className={`btn btn-lime ${styles.submit}`}>
          Sign in <span aria-hidden="true">→</span>
        </button>
      </form>

      <p className={styles.underForm}>
        No account yet? <Link to="/signup" className="text-link">Create one</Link>
      </p>
      {/* TODO: remove this preview entry once the sign-in API returns the
          user's role and routes instructors to their dashboard itself.
          It sets the front-end instructor session so the route guard
          lets the dashboard open; direct URL access without it is
          redirected back here. */}
      <p className={styles.underForm}>
        Instructor?{' '}
        <Link
          to="/instructor/dashboard"
          className="text-link"
          onClick={() => startSession('instructor')}
        >
          Preview the instructor dashboard
        </Link>
      </p>
    </AuthLayout>
  )
}

export default SignIn
