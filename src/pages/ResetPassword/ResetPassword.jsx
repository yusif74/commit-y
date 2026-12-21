import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../../components/AuthLayout/AuthLayout.jsx'
import styles from '../../components/AuthLayout/AuthLayout.module.css'

function ResetPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Enter a valid email address.')
      setSent(false)
      return
    }
    setError('')
    // Front-end only for now: the reset email arrives with the backend.
    setSent(true)
  }

  return (
    <AuthLayout
      topRight={<>Remembered it? <Link to="/signin" className="text-link">Sign in</Link></>}
      footerLeft="Learn to build the web, one commit at a time."
      footerRight="The link expires in one hour."
    >
      <p className="eyebrow">Reset password</p>
      <h1 className={styles.title}>Send yourself a reset link.</h1>
      <p className={styles.subtitle}>
        We email a link that lets you set a new password.
      </p>

      {sent && (
        <div className={styles.notice} role="status">
          If an account exists for {email.trim()}, a reset link is on its way.
          (Front-end preview — email sending connects with the backend.)
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="mariam.adel@example.com"
            className={`${styles.input} ${error ? styles.inputError : ''}`}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setError('')
              setSent(false)
            }}
          />
          {error && <p className={styles.error}>{error}</p>}
        </div>

        <button type="submit" className={`btn btn-lime ${styles.submit}`}>
          Send reset link <span aria-hidden="true">→</span>
        </button>
      </form>

      <p className={styles.underForm}>
        <Link to="/signin" className="text-link">Back to sign in</Link>
      </p>
    </AuthLayout>
  )
}

export default ResetPassword
