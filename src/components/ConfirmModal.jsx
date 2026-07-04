import Icon from './Icon'

// Reusable confirmation dialog. Renders nothing when closed so callers can
// keep it mounted without juggling lifecycle.
const ConfirmModal = ({
  open,
  title = 'Are you sure?',
  message,
  confirmText = 'Delete',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  variant = 'danger'
}) => {
  if (!open) return null
  return (
    <div className="modal-backdrop-custom" onClick={onCancel}>
      <div className="modal-card sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head center">
          <div className={`modal-icon modal-icon-${variant}`}><Icon name="exclamation" size={22} /></div>
          <h5 className="modal-title">{title}</h5>
          {message && <p className="modal-message">{message}</p>}
        </div>
        <div className="modal-foot">
          <button type="button" className="btn btn-light" onClick={onCancel}>{cancelText}</button>
          <button type="button" className={`btn btn-${variant}`} onClick={onConfirm}>{confirmText}</button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
