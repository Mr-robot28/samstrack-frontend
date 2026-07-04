// Small, framework-free helpers shared across pages.

export const todayISO = () => new Date().toISOString().slice(0, 10)

export const nowTime = () => new Date().toTimeString().slice(0, 5)

export const formatDate = (iso) => {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  } catch {
    return iso
  }
}

// Up to 2 uppercase initials from a person's name.
export const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

export const displayName = (user) => {
  if (!user) return ''
  const full = [user.firstName, user.lastName].filter(Boolean).join(' ')
  return full || user.username || ''
}

export const capitalise = (s = '') =>
  s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : ''
