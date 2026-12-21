import styles from './CodeVisual.module.css'

// Hero visual recreated from the UI design: a dark code window
// with a student silhouette wearing headphones in front of it.
const codeLines = [
  { width: '42%', indent: 0 },
  { width: '58%', indent: 6 },
  { width: '30%', indent: 6, lime: true },
  { width: '66%', indent: 10 },
  { width: '38%', indent: 6 },
  { width: '54%', indent: 6 },
  { width: '26%', indent: 10 },
  { width: '60%', indent: 6 },
  { width: '44%', indent: 10 },
  { width: '34%', indent: 6 },
]

function CodeVisual() {
  return (
    <div className={styles.visual} aria-hidden="true">
      <div className={styles.window}>
        <div className={styles.windowBar}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
        <div className={styles.code}>
          {codeLines.map((line, index) => (
            <span
              key={index}
              className={`${styles.line} ${line.lime ? styles.lineLime : ''}`}
              style={{ width: line.width, marginLeft: `${line.indent}%` }}
            />
          ))}
        </div>
      </div>

      <svg className={styles.silhouette} viewBox="0 0 320 240" role="presentation">
        <path
          d="M160 118c-34 0-58 14-78 34-22 22-34 52-38 88h232c-4-36-16-66-38-88-20-20-44-34-78-34Z"
          fill="#141512"
        />
        <circle cx="160" cy="78" r="42" fill="#141512" />
        <path
          d="M112 78a48 48 0 0 1 96 0"
          fill="none"
          stroke="#efede6"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect x="104" y="66" width="18" height="34" rx="8" fill="#efede6" />
        <rect x="198" y="66" width="18" height="34" rx="8" fill="#efede6" />
        <path
          d="M132 112c8 10 18 15 28 15s20-5 28-15"
          fill="none"
          stroke="#efede6"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

export default CodeVisual
