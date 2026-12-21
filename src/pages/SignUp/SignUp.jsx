import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import AuthLayout from '../../components/AuthLayout/AuthLayout.jsx'
import styles from '../../components/AuthLayout/AuthLayout.module.css'

const validationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(3, 'Enter your full name.')
    .required('Enter your full name.'),
  email: Yup.string()
    .trim()
    .email('Enter a valid email address.')
    .required('Enter a valid email address.'),
  password: Yup.string()
    .min(8, 'Use at least 8 characters.')
    .required('Use at least 8 characters.'),
})

function SignUp() {
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    validationSchema,
    onSubmit: (values) => {
      // TODO: send `values` to the sign-up API with axios once the backend
      // is ready, e.g. await axios.post('/auth/signup', values)
      // Until then, show the pending-approval screen.
      navigate('/pending-approval', { state: { email: values.email.trim() } })
    },
  })

  return (
    <AuthLayout
      topRight={<>Already enrolled? <Link to="/signin" className="text-link">Sign in</Link></>}
      footerLeft="Learn to build the web, one commit at a time."
      footerRight="One account, all your courses."
    >
      <p className="eyebrow">Create an account</p>
      <h1 className={styles.title}>Start with your name and email.</h1>
      <p className={styles.subtitle}>Pick a course after you are approved.</p>

      <form onSubmit={formik.handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="name" className={styles.label}>Full name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Mariam Adel"
            className={`${styles.input} ${formik.touched.name && formik.errors.name ? styles.inputError : ''}`}
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.name && formik.errors.name && (
            <p className={styles.error}>{formik.errors.name}</p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="mariam.adel@example.com"
            className={`${styles.input} ${formik.touched.email && formik.errors.email ? styles.inputError : ''}`}
            value={formik.values.email}
            onChange={formik.handleChange}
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
            autoComplete="new-password"
            placeholder="••••••••••"
            className={`${styles.input} ${formik.touched.password && formik.errors.password ? styles.inputError : ''}`}
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.password && formik.errors.password && (
            <p className={styles.error}>{formik.errors.password}</p>
          )}
        </div>

        <button type="submit" className={`btn btn-lime ${styles.submit}`}>
          Create account <span aria-hidden="true">→</span>
        </button>
      </form>

      <p className={styles.underForm}>
        Your instructor approves new accounts before you get access to the platform.
      </p>
    </AuthLayout>
  )
}

export default SignUp
