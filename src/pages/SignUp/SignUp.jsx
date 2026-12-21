import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../../components/AuthLayout/AuthLayout.jsx'
import styles from '../../components/AuthLayout/AuthLayout.module.css'

function SignUp() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (form.name.trim().length < 3) {
      nextErrors.name = 'Enter your full name.'
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (form.password.length < 8) {
      nextErrors.password = 'Use at least 8 characters.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    // Front-end only for now: the account request will be sent to the
    // backend later. Until then, show the pending-approval screen.
    navigate('/pending-approval', { state: { email: form.email.trim() } })
  }

  return (
    <AuthLayout
      topRight={<>Already enrolled? <Link to="/signin" className="text-link">Sign in</Link></>}
      footerLeft="Learn to build the web, one commit at a time."
      footerRight="One account, all your courses."
    >
      <p className="eyebrow">Create an account</p>
      <h1 className={styles.title}>Start with your name and email.</h1>
      <p className={styles.subtitle}>Pick a course after you are approved.</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="name" className={styles.label}>Full name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Mariam Adel"
            className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <p className={styles.error}>{errors.name}</p>}
        </div>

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
            autoComplete="new-password"
            placeholder="••••••••••"
            className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
            value={form.password}
            onChange={handleChange}
          />
          {errors.password && <p className={styles.error}>{errors.password}</p>}
        </div>

        <button type="submit" className={`btn btn-lime ${styles.submit}`}>
          Create account <span aria-hidden="true">→</span>
        </button>
      </form>

      <p className={styles.underForm}>
        Your instructor approves new accounts before you get access to the course.
      </p>
    </AuthLayout>
  )
}

export default SignUp
