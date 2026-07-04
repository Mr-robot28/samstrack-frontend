import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard'
import Loader from '../components/Loader'
import Icon from '../components/Icon'
import { useAuth } from '../hooks/useAuth'
import { fetchAllStudents } from '../services/studentService'
import { fetchAllSubjects } from '../services/subjectService'
import { fetchAllAttendance } from '../services/attendanceService'
import { todayISO, displayName, capitalise } from '../utils/helpers'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({ students: 0, subjects: 0, attendance: 0, todayAttendance: 0 })
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const [sRes, subRes, aRes] = await Promise.all([
          fetchAllStudents(),
          fetchAllSubjects(),
          fetchAllAttendance()
        ])
        const students = sRes.data || []
        const subjects = subRes.data || []
        const attendance = aRes.data || []
        const today = todayISO()

        setStats({
          students: students.length,
          subjects: subjects.length,
          attendance: attendance.length,
          todayAttendance: attendance.filter((r) => r.date === today).length
        })
        setRecent([...attendance].reverse().slice(0, 5))
      } catch {
        setLoadError(true)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <Loader label="Loading dashboard…" />

  if (loadError) {
    return (
      <div className="page">
        <div className="card surface" style={{ textAlign: 'center', padding: '48px 20px' }}>
          <h3 style={{ marginBottom: 8 }}>Can't reach the backend</h3>
          <p className="muted">Make sure Spring Boot is running on port 8091 and CORS allows this origin, then refresh.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-sub">Here's what's happening today, {user?.firstName || user?.username}.</p>
        </div>
        <Link to="/attendance" className="btn btn-primary">
          <Icon name="plus" size={16} /> Take Attendance
        </Link>
      </div>

      <div className="stat-grid">
        <StatCard icon="people" label="Total Students" value={stats.students} color="primary" />
        <StatCard icon="book" label="Total Subjects" value={stats.subjects} color="success" />
        <StatCard icon="clipboard" label="Attendance Records" value={stats.attendance} color="warning" />
        <StatCard icon="calendar" label="Today's Sessions" value={stats.todayAttendance} color="info" />
      </div>

      <div className="dashboard-grid">
        <div className="card surface">
          <div className="card-head-row">
            <h5 className="card-title">Recent attendance</h5>
            <Link to="/attendance/report" className="link-sm">View all →</Link>
          </div>

          {recent.length === 0 ? (
            <div className="muted-block">No attendance records yet. Take your first session to see it here.</div>
          ) : (
            <div className="table-wrap">
              <table className="table-clean">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Subject</th>
                    <th>Faculty</th>
                    <th>Students</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((r) => (
                    <tr key={r.id}>
                      <td>{r.date}</td>
                      <td>{r.time}</td>
                      <td><span className="pill pill-primary">{r.subject?.name || '—'}</span></td>
                      <td>{displayName(r.user) || r.user?.username || '—'}</td>
                      <td><span className="pill pill-soft">{r.numberOfStudents}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div>
          <div className="card surface" style={{ marginBottom: 14 }}>
            <h5 className="card-title">Quick actions</h5>
            <div className="quick-actions">
              <Link to="/students" className="qa-item">
                <Icon name="people" />
                <div><div className="qa-title">Add Student</div><div className="qa-sub">Register a new student</div></div>
              </Link>
              <Link to="/subjects" className="qa-item">
                <Icon name="book" />
                <div><div className="qa-title">Add Subject</div><div className="qa-sub">Create a new subject</div></div>
              </Link>
              <Link to="/attendance" className="qa-item">
                <Icon name="clipboard" />
                <div><div className="qa-title">Mark Attendance</div><div className="qa-sub">Take today's session</div></div>
              </Link>
              <Link to="/attendance/report" className="qa-item">
                <Icon name="chart" />
                <div><div className="qa-title">View Reports</div><div className="qa-sub">Browse all records</div></div>
              </Link>
            </div>
          </div>

          <div className="card surface">
            <h5 className="card-title">Signed in as</h5>
            <div className="user-cell">
              <div className="user-cell-avatar">{(user?.firstName?.[0] || user?.username?.[0] || 'U').toUpperCase()}</div>
              <div>
                <div className="fw-medium">{displayName(user) || user?.username}</div>
                <div className="muted">{user?.email}</div>
                <span className={`pill ${user?.role === 'admin' ? 'pill-warning' : 'pill-primary'}`} style={{ marginTop: 4 }}>
                  {capitalise(user?.role)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
