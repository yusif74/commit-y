import styles from './EmptyState.module.css'

// Calm empty-list card in the unified student style.
function EmptyState({ icon, title, text }) {
  return (
    <section className={styles.empty} role="status">
      <span className={styles.icon} aria-hidden="true">
        <i className={icon} />
      </span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
    </section>
  )
}

export default EmptyState
