import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container d-flex flex-column flex-md-row gap-2 justify-content-between py-4">
        <span>© 2026 Commit-Y</span>
        <span>Cairo, Egypt</span>
        <span>Student and instructor access</span>
      </div>
    </footer>
  )
}

export default Footer
