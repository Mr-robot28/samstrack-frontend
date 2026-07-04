import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import Icon from '../../components/Icon'
import { useAuth } from '../../hooks/useAuth'
import { APP_NAME } from '../../utils/constants'

const ROLL_PREVIEW = [
  { name: 'A. Deshmukh', subject: 'Operating Systems' },
  { name: 'R. Kulkarni', subject: 'Database Systems' },
  { name: 'S. Patil', subject: 'Computer Networks' },
  { name: 'M. Shaikh', subject: 'Software Engineering' }
]

const Login = () => {
  const { login, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState({ username: '', password: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const next = {}
    if (!form.username.trim()) next.username = 'Username is required'
    if (!form.password) next.password = 'Password is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors((er) => ({ ...er, [e.target.name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    try {
      await login(form)
      toast.success('Welcome back!')
      const dest = location.state?.from?.pathname || '/dashboard'
      navigate(dest, { replace: true })
    } catch (err) {
      const msg =
        err.code === 'INVALID_CREDENTIALS'
          ? 'Invalid username or password'
          : 'Could not reach the server. Is the backend running?'
      toast.error(msg)
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-grid">
        <div className="auth-side">
          <div className="auth-brand">
            <div className="brand-mark lg">ST</div>
            <div className="auth-brand-name">{APP_NAME}</div>
          </div>
          <h1 className="auth-headline">
            Every name, marked.<br />
            <span className="text-grad">Every session, on record.</span>
          </h1>
          <p className="auth-sub">
            A clean register for faculty to mark attendance and for admins
            to keep every session accounted for — no paper, no spreadsheets.
          </p>

          <div className="roll-ledger">
            {ROLL_PREVIEW.map((r) => (
              <div className="roll-row" key={r.name}>
                <span className="tick"><Icon name="check" size={12} /></span>
                <span className="name">{r.name}</span>
                <span className="subject">{r.subject}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="auth-card-wrap">
          <div className="auth-card">
            <div className="auth-card-head">
              <h2>Sign in</h2>
              <p>Enter your credentials to continue</p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                  id="username"
                  name="username"
                  placeholder="e.g. sumedh"
                  value={form.username}
                  onChange={onChange}
                  autoComplete="username"
                />
                {errors.username && <div className="invalid-feedback">{errors.username}</div>}
              </div>

              <div className="field">
                <label htmlFor="password">Password</label>
                <div className="password-field">
                  <input
                    type={showPwd ? 'text' : 'password'}
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={onChange}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="pwd-toggle"
                    onClick={() => setShowPwd((s) => !s)}
                    tabIndex={-1}
                    aria-label={showPwd ? 'Hide password' : 'Show password'}
                  >
                    <Icon name={showPwd ? 'eyeOff' : 'eye'} size={18} />
                  </button>
                </div>
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading} style={{ width: '100%', marginTop: 6 }}>
                {loading ? (
                  <><span className="spinner" /> Signing in…</>
                ) : (
                  <>Sign in <Icon name="arrowRight" size={17} /></>
                )}
              </button>

              <p className="auth-foot">
                New here? <Link to="/register">Create an account</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
