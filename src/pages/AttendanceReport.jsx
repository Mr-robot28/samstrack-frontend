import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'
import { fetchAllAttendance } from '../services/attendanceService'
import { fetchAllSubjects } from '../services/subjectService'
import { displayName, todayISO } from '../utils/helpers'

const AttendanceReport = () => {
  const [records, setRecords] = useState([])
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ subjectId: '', date: '' })

  useEffect(() => {
    Promise.all([fetchAllAttendance(), fetchAllSubjects()])
      .then(([a, s]) => {
        setRecords([...(a.data || [])].reverse())
        setSubjects(s.data || [])
      })
      .catch(() => toast.error('Failed to load reports'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    return records.filter((r) => {
      if (filters.subjectId && r.subject?.id !== Number(filters.subjectId)) return false
      if (filters.date && r.date !== filters.date) return false
      return true
    })
  }, [records, filters])

  const totalMarks = filtered.reduce((sum, r) => sum + (r.numberOfStudents || 0), 0)
  const uniqueSubjects = new Set(filtered.map((r) => r.subject?.id).filter(Boolean)).size
  const uniqueDays = new Set(filtered.map((r) => r.date).filter(Boolean)).size
  const filtersActive = !!(filters.subjectId || filters.date)

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Attendance Reports</h1>
          <p className="page-sub">Browse and filter every attendance session.</p>
        </div>
      </div>

      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="mini-stat"><Icon name="clipboard" style={{ color: 'var(--ink-800)' }} /><div><div className="mini-stat-value">{filtered.length}</div><div className="mini-stat-label">Sessions</div></div></div>
        <div className="mini-stat"><Icon name="people" style={{ color: 'var(--verified-ink)' }} /><div><div className="mini-stat-value">{totalMarks}</div><div className="mini-stat-label">Total marks</div></div></div>
        <div className="mini-stat"><Icon name="book" style={{ color: 'var(--amber)' }} /><div><div className="mini-stat-value">{uniqueSubjects}</div><div className="mini-stat-label">Subjects</div></div></div>
        <div className="mini-stat"><Icon name="calendar" style={{ color: 'var(--ink-700)' }} /><div><div className="mini-stat-value">{uniqueDays}</div><div className="mini-stat-label">Days</div></div></div>
      </div>

      <div className="card surface">
        <div className="toolbar">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <select className="filter-select" value={filters.subjectId} onChange={(e) => setFilters((f) => ({ ...f, subjectId: e.target.value }))}>
              <option value="">All subjects</option>
              {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <input type="date" className="filter-select" value={filters.date} max={todayISO()} onChange={(e) => setFilters((f) => ({ ...f, date: e.target.value }))} />
            {filtersActive && (
              <button type="button" className="btn btn-sm btn-light" onClick={() => setFilters({ subjectId: '', date: '' })}>
                <Icon name="x" size={14} /> Clear
              </button>
            )}
          </div>
          <div className="muted">{filtered.length} record{filtered.length !== 1 && 's'}</div>
        </div>

        {loading ? (
          <Loader />
        ) : filtered.length === 0 ? (
          <EmptyState icon="inbox" title="No records found" description="Try adjusting the filters, or take attendance first." />
        ) : (
          <div className="table-wrap">
            <table className="table-clean">
              <thead>
                <tr><th>Date</th><th>Time</th><th>Subject</th><th>Faculty</th><th>Present</th><th>Students</th></tr>
              </thead>
              <tbody>
                {filtered.map((r) => {
                  const students = r.students || []
                  const shown = students.slice(0, 3)
                  const more = students.length - shown.length
                  return (
                    <tr key={r.id}>
                      <td>{r.date}</td>
                      <td>{r.time}</td>
                      <td><span className="pill pill-primary">{r.subject?.name || '—'}</span></td>
                      <td>{displayName(r.user) || r.user?.username || '—'}</td>
                      <td><span className="pill pill-soft">{r.numberOfStudents}</span></td>
                      <td>
                        {shown.map((s) => <span key={s.id} className="pill pill-soft">{s.name}</span>)}
                        {more > 0 && <span className="pill pill-soft">+{more} more</span>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default AttendanceReport
