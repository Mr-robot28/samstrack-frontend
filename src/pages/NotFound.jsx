import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="not-found">
    <div className="code">ERROR 404</div>
    <h1 style={{ fontSize: '2rem' }}>Page not found</h1>
    <p className="muted">The page you're looking for doesn't exist or moved.</p>
    <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: 8 }}>
      Back to dashboard
    </Link>
  </div>
)

export default NotFound
