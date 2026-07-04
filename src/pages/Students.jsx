import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import ConfirmModal from '../components/ConfirmModal'
import Icon from '../components/Icon'
import { fetchAllStudents, createStudent, updateStudent, deleteStudent } from '../services/studentService'

const EMPTY = { name: '', email: '' }

const Students = () => {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [confirm, setConfirm] = useState(null)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await fetchAllStudents()
      setStudents(data || [])
    } catch {
      toast.error('Failed to load students')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const openCreate = () => { setForm(EMPTY); setEditing(null); setShowForm(true) }
  const openEdit = (s) => { setForm({ name: s.name || '', email: s.email || '' }); setEditing(s); setShowForm(true) }
  const closeForm = () => { setShowForm(false); setEditing(null); setForm(EMPTY) }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) {
      toast.error('Name and email are required')
      return
    }
    setSaving(true)
    try {
      if (editing) {
        await updateStudent({ id: editing.id, ...form })
        toast.success('Student updated')
      } else {
        await createStudent(form)
        toast.success('Student added')
      }
      closeForm()
      load()
    } catch {
      toast.error('Could not save student')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm) return
    try {
      await deleteStudent(confirm.id)
      toast.success('Student deleted')
      setConfirm(null)
      load()
    } catch {
      toast.error('Delete failed')
    }
  }

  const filtered = students.filter(
    (s) => s.name?.toLowerCase().includes(search.toLowerCase()) || s.email?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Students</h1>
          <p className="page-sub">Manage every registered student in one place.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openCreate}>
          <Icon name="plus" size={16} /> Add Student
        </button>
      </div>

      <div className="card surface">
        <div className="toolbar">
          <div className="search-input">
            <Icon name="search" size={16} />
            <input type="text" placeholder="Search by name or email…" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="muted">{filtered.length} student{filtered.length !== 1 && 's'}</div>
        </div>

        {loading ? (
          <Loader />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon="people"
            title={students.length === 0 ? 'No students yet' : 'No matches'}
            description={students.length === 0 ? 'Add your first student to get started.' : 'Try a different search term.'}
          />
        ) : (
          <div className="table-wrap">
            <table className="table-clean">
              <thead>
                <tr><th style={{ width: 50 }}>#</th><th>Name</th><th>Email</th><th className="text-end" style={{ width: 110 }}>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map((s, i) => (
                  <tr key={s.id}>
                    <td className="muted">{i + 1}</td>
                    <td>
                      <div className="user-cell">
                        <div className="user-cell-avatar">{s.name?.[0]?.toUpperCase() || '?'}</div>
                        <div className="fw-medium">{s.name}</div>
                      </div>
                    </td>
                    <td>{s.email}</td>
                    <td className="text-end">
                      <button type="button" className="icon-btn ghost" title="Edit" onClick={() => openEdit(s)}>
                        <Icon name="pencil" size={16} />
                      </button>
                      <button type="button" className="icon-btn ghost text-danger" title="Delete" onClick={() => setConfirm(s)}>
                        <Icon name="trash" size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <div className="modal-backdrop-custom" onClick={closeForm}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h5 className="modal-title">{editing ? 'Edit student' : 'New student'}</h5>
              <p className="modal-message">Fill in the details below.</p>
            </div>
            <form onSubmit={handleSave}>
              <div className="modal-body">
                <div className="field">
                  <label htmlFor="stu-name">Full name</label>
                  <input type="text" className="form-control" id="stu-name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="stu-email">Email</label>
                  <input type="email" className="form-control" id="stu-email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} required />
                </div>
              </div>
              <div className="modal-foot">
                <button type="button" className="btn btn-light" onClick={closeForm}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : editing ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!confirm}
        title="Delete this student?"
        message={confirm ? `"${confirm.name}" will be removed permanently.` : ''}
        onCancel={() => setConfirm(null)}
        onConfirm={handleDelete}
      />
    </div>
  )
}

export default Students
