const Loader = ({ label = 'Loading…', inline = false }) => (
  <div className={`loader-wrap ${inline ? 'inline' : ''}`} role="status" aria-live="polite">
    <div className="loader-spinner" />
    <div className="loader-label">{label}</div>
  </div>
)

export default Loader
