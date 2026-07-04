import Icon from './Icon'

// Friendly zero-data UI — an empty screen should tell people what to do
// next, not just stare back at them.
const EmptyState = ({ icon = 'inbox', title = 'Nothing here yet', description, action }) => (
  <div className="empty-state">
    <div className="empty-icon"><Icon name={icon} size={24} /></div>
    <h4 className="empty-title">{title}</h4>
    {description && <p className="empty-desc">{description}</p>}
    {action}
  </div>
)

export default EmptyState
