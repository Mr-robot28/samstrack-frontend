import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import ConfirmModal from '../components/ConfirmModal'
import Icon from '../components/Icon'
import { fetchAllUsers, updateUser, deleteUser } from '../services/userService'
import { useAuth } from '../hooks/useAuth'
import { ROLES } from '../utils/constants'

const FILTERS = ['all', ROLES.ADMIN, ROLES.FACULTY]

const Users = () => {
  const { user: currentUser, patchUser } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [editing, setEditing] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', role: ROLES.FACULTY })
  const [saving, setSaving] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await fetchAllUsers()
      setUsers(data || [])
    } catch {
      toast.error('Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const filtered = filter === 'all' ? users : users.filter((u) => u.role === filter)
  const counts = {
    all: users.length,
    admin: users.filter((u) => u.role === ROLES.ADMIN).length,
    faculty: users.filter((u) => u.role === ROLES.FACULTY).length
  }

  const openEdit = (u) => {
    setEditing(u)
    setForm({ firstName: u.firstName || '', lastName: u.lastName || '', email: u.email || '', role: u.role || ROLES.FACULTY })
  }
  const closeEdit = () => setEditing(null)

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const { data } = await updateUser({ username: editing.username, ...form })
      toast.success('User updated')
      if (editing.username === currentUser?.username) patchUser(data)
      closeEdit()
      load()
    } catch {
      toast.error('Update failed')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm) return
    if (confirm.username === currentUser?.username) {
      toast.error("You can't delete your own account")
      setConfirm(null)
      return
    }
    try {
      await deleteUser(confirm.username)
      toast.success('User deleted')
      setConfirm(null)
      load()
    } catch {
      toast.error('Delete failed')
    }
  }

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-sub">Manage admin and faculty accounts.</p>
        </div>
      </div>

      <div className="card surface">
        <div className="toolbar">
          <div className="filter-tabs">
            {FILTERS.map((f) => (
              <button key={f} type="button" className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                <span className="count">{counts[f]}</span>
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <Loader />
        ) : filtered.length === 0 ? (
          <EmptyState icon="personX" title="No users" description="Nothing in this category yet." />
        ) : (
          <div className="table-wrap">
            <table className="table-clean">
              <thead>
                <tr><th>User</th><th>Username</th><th>Email</th><th>Role</th><th className="text-end" style={{ width: 110 }}>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map((u) => {
                  const isSelf = u.username === currentUser?.username
                  return (
                    <tr key={u.username}>
                      <td>
                        <div className="user-cell">
                          <div className="user-cell-avatar">{(u.firstName?.[0] || u.username?.[0] || 'U').toUpperCase()}</div>
                          <div className="fw-medium">
                            {u.firstName} {u.lastName}
                            {isSelf && <span className="pill pill-success" style={{ marginLeft: 8 }}>You</span>}
                          </div>
                        </div>
                      </td>
                      <td className="muted">@{u.username}</td>
                      <td>{u.email}</td>
                      <td><span className={`pill ${u.role === ROLES.ADMIN ? 'pill-warning' : 'pill-primary'}`}>{u.role}</span></td>
                      <td className="text-end">
                        <button type="button" className="icon-btn ghost" onClick={() => openEdit(u)} title="Edit"><Icon name="pencil" size={15} /></button>
                        <button type="button" className="icon-btn ghost text-danger" onClick={() => setConfirm(u)} title="Delete" disabled={isSelf}><Icon name="trash" size={15} /></button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {editing && (
        <div className="modal-backdrop-custom" onClick={closeEdit}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h5 className="modal-title">Edit user</h5>
              <p className="modal-message">@{editing.username}</p>
            </div>
            <form onSubmit={handleSave}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="field"><label htmlFor="edit-first">First name</label><input type="text" className="form-control" id="edit-first" value={form.firstName} onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))} /></div>
                  <div className="field"><label htmlFor="edit-last">Last name</label><input type="text" className="form-control" id="edit-last" value={form.lastName} onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))} /></div>
                  <div className="field span-2"><label htmlFor="edit-email">Email</label><input type="email" className="form-control" id="edit-email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} /></div>
                  <div className="field span-2" style={{ marginBottom: 0 }}>
                    <label htmlFor="edit-role">Role</label>
                    <select className="form-select" id="edit-role" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}>
                      <option value={ROLES.FACULTY}>Faculty</option>
                      <option value={ROLES.ADMIN}>Admin</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-foot">
                <button type="button" className="btn btn-light" onClick={closeEdit}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!confirm}
        title="Delete this user?"
        message={confirm ? `@${confirm.username} will lose access to the system.` : ''}
        onCancel={() => setConfirm(null)}
        onConfirm={handleDelete}
      />
    </div>
  )
}

export default Users
