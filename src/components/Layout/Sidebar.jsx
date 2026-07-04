import { NavLink, useNavigate } from 'react-router-dom'
import Icon from '../Icon'
import { useAuth } from '../../hooks/useAuth'
import { APP_NAME, APP_TAGLINE, ROLES } from '../../utils/constants'
import { initials, displayName } from '../../utils/helpers'

// Single source of truth for navigation. Admin-only entries are filtered
// out at render time based on the logged-in user's role.
const NAV_ITEMS = [
  { to: '/dashboard', icon: 'grid', label: 'Dashboard' },
  { to: '/students', icon: 'people', label: 'Students' },
  { to: '/subjects', icon: 'book', label: 'Subjects' },
  { to: '/attendance', icon: 'clipboard', label: 'Take Attendance' },
  { to: '/attendance/report', icon: 'chart', label: 'Reports' },
  { to: '/users', icon: 'badge', label: 'Users', adminOnly: true },
  { to: '/profile', icon: 'user', label: 'Profile' }
]

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleNav = () => {
    if (window.innerWidth < 992) onClose?.()
  }

  return (
    <>
      <div className={`sidebar-backdrop ${isOpen ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-brand" onClick={() => navigate('/dashboard')}>
          <div className="brand-mark">ST</div>
          <div>
            <div className="brand-name">{APP_NAME}</div>
            <div className="brand-sub">{APP_TAGLINE}</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Main menu</div>
          {NAV_ITEMS.map((item) => {
            if (item.adminOnly && user?.role !== ROLES.ADMIN) return null
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/attendance'}
                onClick={handleNav}
                className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="user-avatar">{initials(user?.firstName || user?.username || 'User')}</div>
            <div className="user-meta">
              <div className="user-name">{displayName(user) || user?.username}</div>
              <div className="user-role">{user?.role || 'guest'}</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
