function MemberCard({ member, onToggleStatus, onRemove }) {
  const { id, name, role, isOnline } = member

  return (
    <div className="card member-card">
      <div className="member-header">
        <div>
          <h2>{name}</h2>
          <p className="member-role">{role}</p>
        </div>

        <span className={`status ${isOnline ? 'online' : ''}`}>
          <span className="status-dot" />
          {isOnline ? 'Online' : 'Offline'}
        </span>
      </div>

      <div className="member-actions">
        <button type="button" className="btn" onClick={() => onToggleStatus(id)}>
          Set {isOnline ? 'Offline' : 'Online'}
        </button>
        <button type="button" className="btn btn-danger" onClick={() => onRemove(id)}>
          Remove
        </button>
      </div>
    </div>
  )
}

export default MemberCard