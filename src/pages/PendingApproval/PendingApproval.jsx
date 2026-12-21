import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import AuthLayout from '../../components/AuthLayout/AuthLayout.jsx'
import styles from '../../components/AuthLayout/AuthLayout.module.css'
import pageStyles from './PendingApproval.module.css'

function PendingApproval() {
  const location = useLocation()
  const email = location.state?.email || 'mariam.adel@example.com'
  const [checked, setChecked] = useState(false)

  return (
    <AuthLayout
      topRight={<Link to="/signin" className="text-link">Sign out</Link>}
      footerLeft="Learn to build the web, one commit at a time."
      footerRight="You will get an email as soon as you are approved."
    >
      <p className="eyebrow">Account status</p>
      <h1 className={styles.title}>You are waiting on approval.</h1>
      <p className={styles.subtitle}>
        Your instructor reviews new accounts before the course opens. Nothing
        else is needed from you.
      </p>

      {checked && (
        <div className={styles.notice} role="status">
          Still waiting — approval usually lands within a day.
        </div>
      )}

      <dl className={pageStyles.details}>
        <div className={pageStyles.row}>
          <dt>Email</dt>
          <dd>{email}</dd>
        </div>
        <div className={pageStyles.row}>
          <dt>Course requested</dt>
          <dd>JavaScript Fundamentals</dd>
        </div>
        <div className={pageStyles.row}>
          <dt>Requested</dt>
          <dd>Today</dd>
        </div>
      </dl>

      <button
        type="button"
        className={`btn btn-lime ${styles.submit}`}
        onClick={() => setChecked(true)}
      >
        Check again <span aria-hidden="true">→</span>
      </button>
    </AuthLayout>
  )
}

export default PendingApproval
