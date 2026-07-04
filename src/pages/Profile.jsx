import { useState } from 'react'
import toast from 'react-hot-toast'
import Icon from '../components/Icon'
import { useAuth } from '../hooks/useAuth'
import { updateUser } from '../services/userService'
import { initials, displayName, capitalise } from '../utils/helpers'

const Profile = () => {
  const { user, logout, patchUser } = useAuth()
  const [form, setForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || ''
  })
  const [saving, setSaving] = useState(false)

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const { data } = await updateUser({ username: user.username, ...form })
      patchUser(data || form)
      toast.success('Profile updated')
    } catch {
      toast.error('Update failed')
    } finally {
      setSaving(false)
    }
  }

  const handleLogout = () => {
    logout()
    toast.success('Signed out')
  }

  const name = displayName(user)

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-sub">Keep your account details up to date.</p>
        </div>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: '340px 1fr' }}>
        <div className="card surface profile-card">
          <div className="profile-avatar-lg">{initials(user?.firstName || user?.username || 'U')}</div>
          <h4 style={{ marginBottom: 4 }}>{name || user?.username}</h4>
          <div className="muted">@{user?.username}</div>
          <span className={`pill ${user?.role === 'admin' ? 'pill-warning' : 'pill-primary'}`} style={{ marginTop: 10 }}>
            {capitalise(user?.role)}
          </span>

          <div className="profile-divider" />

          <div className="profile-meta">
            <div className="meta-row"><Icon name="mail" /> <span>{user?.email}</span></div>
            <div className="meta-row"><Icon name="lock" /> <span>Password: ••••••••</span></div>
          </div>

          <button type="button" className="btn btn-outline-danger" onClick={handleLogout} style={{ width: '100%', marginTop: 18 }}>
            <Icon name="logout" size={16} /> Sign out
          </button>
        </div>

        <div className="card surface">
          <h5 className="card-title">Account details</h5>
          <form onSubmit={handleSave}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="pf-first">First name</label>
                <input type="text" className="form-control" id="pf-first" name="firstName" value={form.firstName} onChange={onChange} />
              </div>
              <div className="field">
                <label htmlFor="pf-last">Last name</label>
                <input type="text" className="form-control" id="pf-last" name="lastName" value={form.lastName} onChange={onChange} />
              </div>
              <div className="field span-2" style={{ marginBottom: 0 }}>
                <label htmlFor="pf-email">Email</label>
                <input type="email" className="form-control" id="pf-email" name="email" value={form.email} onChange={onChange} />
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? <><span className="spinner" /> Saving…</> : 'Save changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Profile
