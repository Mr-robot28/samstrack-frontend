import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Icon from '../Icon'
import { useAuth } from '../../hooks/useAuth'
import { initials, displayName } from '../../utils/helpers'

const Navbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    toast.success('Signed out')
    navigate('/login', { replace: true })
  }

  const goToProfile = () => {
    setMenuOpen(false)
    navigate('/profile')
  }

  useEffect(() => {
    if (!menuOpen) return
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [menuOpen])

  const name = displayName(user)

  return (
    <header className="top-nav">
      <button className="icon-btn menu-toggle" onClick={onToggleSidebar} aria-label="Toggle menu">
        <Icon name="menu" />
      </button>

      <div className="top-nav-title">
        <span className="greeting">Welcome back,</span>
        <span className="user">{name || user?.username} 👋</span>
      </div>

      <div className="top-nav-actions">
        <button className="icon-btn" title="Notifications" type="button">
          <Icon name="bell" />
        </button>

        <div className="dropdown-wrapper" ref={menuRef}>
          <button type="button" className="profile-trigger" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen}>
            <div className="profile-avatar">{initials(user?.firstName || user?.username || 'U')}</div>
            <div className="profile-info">
              <div className="profile-name">{name || user?.username}</div>
              <div className="profile-role">{user?.role}</div>
            </div>
            <Icon name="chevronDown" size={14} className="chev" />
          </button>

          {menuOpen && (
            <ul className="profile-menu">
              <li>
                <button type="button" className="dropdown-item" onClick={goToProfile}>
                  <Icon name="user" size={16} /> My profile
                </button>
              </li>
              <li><hr className="dropdown-divider" /></li>
              <li>
                <button type="button" className="dropdown-item text-danger" onClick={handleLogout}>
                  <Icon name="logout" size={16} /> Sign out
                </button>
              </li>
            </ul>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
