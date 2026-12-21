import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../../components/AuthLayout/AuthLayout.jsx'
import styles from '../../components/AuthLayout/AuthLayout.module.css'

function SignIn() {
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setNotice('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (form.password.length < 8) {
      nextErrors.password = 'Your password is at least 8 characters.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    // Front-end only for now: account checking arrives with the backend.
    setNotice('This is the front-end preview — sign-in will connect when the backend is ready.')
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

      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="mariam.adel@example.com"
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <p className={styles.error}>{errors.email}</p>}
        </div>

        <div className={styles.field}>
          <label htmlFor="password" className={styles.label}>Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••••"
            className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
            value={form.password}
            onChange={handleChange}
          />
          {errors.password && <p className={styles.error}>{errors.password}</p>}
        </div>

        <div className="d-flex align-items-center justify-content-between mb-4">
          <div className="form-check m-0">
            <input
              id="remember"
              name="remember"
              type="checkbox"
              className="form-check-input"
              checked={form.remember}
              onChange={handleChange}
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
    </AuthLayout>
  )
}

export default SignIn
