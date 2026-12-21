// Calm loading placeholder shown while a lazy route chunk downloads.
// Keeps the page shell (nav/layout) in place, so there is no layout flash.
function PageFallback({ full = false }) {
  return (
    <div
      className={full ? 'page-fallback page-fallback-full' : 'page-fallback'}
      role="status"
      aria-label="Loading page"
    >
      <span className="page-fallback-spinner" aria-hidden="true" />
      <span>Loading…</span>
    </div>
  )
}

export default PageFallback
