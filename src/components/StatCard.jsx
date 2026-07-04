import Icon from './Icon'

const StatCard = ({ icon, label, value, trend, color = 'primary' }) => (
  <div className={`stat-card stat-card-${color}`}>
    <div className="stat-icon"><Icon name={icon} size={22} /></div>
    <div className="stat-body">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {trend && <div className="stat-trend">{trend}</div>}
    </div>
  </div>
)

export default StatCard
