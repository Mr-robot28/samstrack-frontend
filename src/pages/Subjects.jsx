import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import ConfirmModal from '../components/ConfirmModal'
import Icon from '../components/Icon'
import { fetchAllSubjects, createSubject, updateSubject, deleteSubject } from '../services/subjectService'

const Subjects = () => {
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)
  const [confirm, setConfirm] = useState(null)

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await fetchAllSubjects()
      setSubjects(data || [])
    } catch {
      toast.error('Failed to load subjects')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const openCreate = () => { setName(''); setEditing(null); setShowForm(true) }
  const openEdit = (s) => { setName(s.name || ''); setEditing(s); setShowForm(true) }
  const closeForm = () => { setShowForm(false); setEditing(null); setName('') }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!name.trim()) { toast.error('Subject name is required'); return }
    setSaving(true)
    try {
      if (editing) {
        await updateSubject({ id: editing.id, name })
        toast.success('Subject updated')
      } else {
        await createSubject({ name })
        toast.success('Subject added')
      }
      closeForm()
      load()
    } catch {
      toast.error('Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm) return
    try {
      await deleteSubject(confirm.id)
      toast.success('Subject deleted')
      setConfirm(null)
      load()
    } catch {
      toast.error('Delete failed')
    }
  }

  const filtered = subjects.filter((s) => s.name?.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Subjects</h1>
          <p className="page-sub">Courses offered at your institution.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openCreate}>
          <Icon name="plus" size={16} /> Add Subject
        </button>
      </div>

      <div className="card surface">
        <div className="toolbar">
          <div className="search-input">
            <Icon name="search" size={16} />
            <input type="text" placeholder="Search subjects…" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="muted">{filtered.length} subject{filtered.length !== 1 && 's'}</div>
        </div>

        {loading ? (
          <Loader />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon="book"
            title={subjects.length === 0 ? 'No subjects yet' : 'No matches'}
            description={subjects.length === 0 ? 'Add your first subject to get started.' : 'Try a different search term.'}
          />
        ) : (
          <div className="grid-cards">
            {filtered.map((s) => (
              <div className="subject-card" key={s.id}>
                <div className="subject-icon"><Icon name="book" size={20} /></div>
                <div className="subject-meta">
                  <div className="subject-name">{s.name}</div>
                  <div className="subject-id">ID #{s.id}</div>
                </div>
                <div className="subject-actions">
                  <button type="button" className="icon-btn ghost" onClick={() => openEdit(s)} title="Edit"><Icon name="pencil" size={15} /></button>
                  <button type="button" className="icon-btn ghost text-danger" onClick={() => setConfirm(s)} title="Delete"><Icon name="trash" size={15} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <div className="modal-backdrop-custom" onClick={closeForm}>
          <div className="modal-card sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head"><h5 className="modal-title">{editing ? 'Edit subject' : 'New subject'}</h5></div>
            <form onSubmit={handleSave}>
              <div className="modal-body">
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="sub-name">Subject name</label>
                  <input type="text" className="form-control" id="sub-name" value={name} onChange={(e) => setName(e.target.value)} required />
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
        title="Delete this subject?"
        message={confirm ? `"${confirm.name}" will be removed.` : ''}
        onCancel={() => setConfirm(null)}
        onConfirm={handleDelete}
      />
    </div>
  )
}

export default Subjects
