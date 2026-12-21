// Commit-Y mark: a bold black Y on a phosphorescent lime rounded
// square. Same artwork as public/favicon.svg, kept as a component so
// it can sit next to the wordmark in the navbars.
function Logo({ size = 30 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      style={{ flex: 'none', display: 'block' }}
    >
      <rect width="64" height="64" rx="14" fill="#c9f73a" />
      <path fill="#141512" d="M14 12h12l6 12 6-12h12L38 34v18H26V34L14 12z" />
    </svg>
  )
}

export default Logo
