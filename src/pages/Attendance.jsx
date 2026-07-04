import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'
import { fetchAllStudents } from '../services/studentService'
import { fetchAllSubjects } from '../services/subjectService'
import { takeAttendance } from '../services/attendanceService'
import { useAuth } from '../hooks/useAuth'
import { todayISO, nowTime } from '../utils/helpers'

const Attendance = () => {
  const { user } = useAuth()
  const [subjects, setSubjects] = useState([])
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [selected, setSelected] = useState(new Set())
  const [search, setSearch] = useState('')

  const [form, setForm] = useState({ subjectId: '', date: todayISO(), time: nowTime() })

  useEffect(() => {
    const load = async () => {
      try {
        const [sRes, subRes] = await Promise.all([fetchAllStudents(), fetchAllSubjects()])
        setStudents(sRes.data || [])
        setSubjects(subRes.data || [])
      } catch {
        toast.error('Failed to load students/subjects')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const filtered = useMemo(
    () => students.filter((s) => s.name?.toLowerCase().includes(search.toLowerCase()) || s.email?.toLowerCase().includes(search.toLowerCase())),
    [students, search]
  )

  const toggle = (id) => {
    setSelected((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleAll = () => {
    setSelected(selected.size === filtered.length ? new Set() : new Set(filtered.map((s) => s.id)))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.subjectId) { toast.error('Choose a subject first'); return }
    if (selected.size === 0) { toast.error('Mark at least one student present'); return }

    setSubmitting(true)
    try {
      await takeAttendance({
        username: user.username,
        subjectId: Number(form.subjectId),
        date: form.date,
        time: form.time,
        studentIds: Array.from(selected)
      })
      toast.success(`Attendance saved for ${selected.size} student${selected.size > 1 ? 's' : ''}`)
      setSelected(new Set())
    } catch {
      toast.error('Could not save attendance')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Loader label="Loading attendance form…" />

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Take Attendance</h1>
          <p className="page-sub">Mark students present for today's session.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="card surface" style={{ marginBottom: 16 }}>
          <div className="form-grid-3">
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="subject">Subject</label>
              <select className="form-select" id="subject" value={form.subjectId} onChange={(e) => setForm((f) => ({ ...f, subjectId: e.target.value }))} required>
                <option value="">-- Choose subject --</option>
                {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="date">Date</label>
              <input type="date" className="form-control" id="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} required />
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="time">Time</label>
              <input type="time" className="form-control" id="time" value={form.time} onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))} required />
            </div>
          </div>
        </div>

        <div className="card surface">
          <div className="toolbar">
            <div className="search-input">
              <Icon name="search" size={16} />
              <input type="text" placeholder="Search students…" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div className="muted">{selected.size} of {filtered.length} selected</div>
              <button type="button" className="btn btn-sm btn-outline-primary" onClick={toggleAll} disabled={filtered.length === 0}>
                {selected.size === filtered.length && filtered.length > 0 ? 'Clear all' : 'Select all'}
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState icon="personX" title="No students" description="Add students before taking attendance." />
          ) : (
            <div className="student-checklist">
              {filtered.map((s) => {
                const isSelected = selected.has(s.id)
                return (
                  <label key={s.id} className={`check-row ${isSelected ? 'checked' : ''}`}>
                    <input type="checkbox" checked={isSelected} onChange={() => toggle(s.id)} />
                    <div className="user-cell">
                      <div className="user-cell-avatar">{s.name?.[0]?.toUpperCase() || '?'}</div>
                      <div>
                        <div className="fw-medium">{s.name}</div>
                        <div className="muted">{s.email}</div>
                      </div>
                    </div>
                    <span className={`badge-status ${isSelected ? 'present' : 'absent'}`}>{isSelected ? 'Present' : 'Absent'}</span>
                  </label>
                )
              })}
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
              {submitting ? <><span className="spinner" /> Saving…</> : <><Icon name="check" size={17} /> Submit attendance</>}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default Attendance
