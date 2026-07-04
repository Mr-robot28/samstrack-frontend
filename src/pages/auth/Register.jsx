import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { registerUser } from '../../services/authService'
import { ROLES } from '../../utils/constants'

const Register = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    username: '',
    password: '',
    firstName: '',
    lastName: '',
    email: '',
    role: ROLES.FACULTY
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const next = {}
    if (!form.firstName.trim()) next.firstName = 'First name is required'
    if (!form.username.trim()) next.username = 'Username is required'
    else if (form.username.length < 3) next.username = 'Min 3 characters'
    if (!form.password) next.password = 'Password is required'
    else if (form.password.length < 6) next.password = 'Min 6 characters'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email'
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
    setLoading(true)
    try {
      const { data } = await registerUser(form)
      // Backend contract: 1 = created, 3 = username already taken.
      if (data === 1) {
        toast.success('Account created — please sign in.')
        navigate('/login')
      } else {
        setErrors((er) => ({ ...er, username: 'This username is already taken' }))
        toast.error('That username is already taken')
      }
    } catch {
      toast.error('Could not reach the server. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card-wrap" style={{ margin: '0 auto' }}>
        <div className="auth-card wide">
          <div className="auth-card-head">
            <h2>Create your account</h2>
            <p>Start marking attendance in minutes</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="firstName">First name</label>
                <input
                  type="text"
                  className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                  id="firstName"
                  name="firstName"
                  value={form.firstName}
                  onChange={onChange}
                />
                {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
              </div>

              <div className="field">
                <label htmlFor="lastName">Last name</label>
                <input
                  type="text"
                  className="form-control"
                  id="lastName"
                  name="lastName"
                  value={form.lastName}
                  onChange={onChange}
                />
              </div>

              <div className="field">
                <label htmlFor="reg-username">Username</label>
                <input
                  type="text"
                  className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                  id="reg-username"
                  name="username"
                  value={form.username}
                  onChange={onChange}
                  autoComplete="username"
                />
                {errors.username && <div className="invalid-feedback">{errors.username}</div>}
              </div>

              <div className="field">
                <label htmlFor="reg-email">Email</label>
                <input
                  type="email"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  id="reg-email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="field">
                <label htmlFor="reg-password">Password</label>
                <input
                  type="password"
                  className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                  id="reg-password"
                  name="password"
                  value={form.password}
                  onChange={onChange}
                  autoComplete="new-password"
                />
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>

              <div className="field">
                <label htmlFor="role">Role</label>
                <select className="form-select" id="role" name="role" value={form.role} onChange={onChange}>
                  <option value={ROLES.FACULTY}>Faculty</option>
                  <option value={ROLES.ADMIN}>Admin</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ width: '100%', marginTop: 8 }}>
              {loading ? <><span className="spinner" /> Creating…</> : 'Create account'}
            </button>

            <p className="auth-foot">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Register
